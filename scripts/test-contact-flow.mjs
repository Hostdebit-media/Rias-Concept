import assert from 'node:assert/strict';
import worker, { handleContactRequest } from '../worker/index.ts';
import { SERVICE_CHOICES, normalizeService } from '../src/lib/contact-services.ts';

// Contract test only: both Cloudflare Turnstile and Resend are mocked.
// This verifies the Worker request/acceptance path without sending a real email.
const originalFetch = globalThis.fetch;
const originalConsoleLog = console.log;
const providerCalls = [];
const logLines = [];

let turnstileBehavior = 'ok';
let resendBehavior = 'ok';

globalThis.fetch = async (input, init = {}) => {
  const url = String(input);
  providerCalls.push({ url, init });

  if (url === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
    if (turnstileBehavior === 'throw') throw new Error('turnstile network down');
    if (turnstileBehavior === 'http500') {
      return new Response('upstream error', {
        status: 500,
        headers: { 'Content-Type': 'text/plain' },
      });
    }
    const payloads = {
      ok: { success: true, hostname: 'riasconcept.sarl', action: 'contact_form' },
      failed: { success: false, 'error-codes': ['invalid-input-response'] },
      'wrong-hostname': {
        success: true,
        hostname: 'rias.hdmd.workers.dev',
        action: 'contact_form',
      },
      'wrong-action': { success: true, hostname: 'riasconcept.sarl', action: 'other_action' },
    };
    return new Response(JSON.stringify(payloads[turnstileBehavior] ?? payloads.ok), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (url === 'https://api.resend.com/emails') {
    if (resendBehavior === 'throw') throw new Error('resend network down');
    if (resendBehavior === 'reject422') {
      return new Response(JSON.stringify({ name: 'validation_error' }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ id: 'mock-resend-message-id' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  throw new Error(`Unexpected external request in mocked contact test: ${url}`);
};

console.log = (...args) => {
  logLines.push(args.map(String).join(' '));
};

function resetMocks() {
  providerCalls.length = 0;
  logLines.length = 0;
  turnstileBehavior = 'ok';
  resendBehavior = 'ok';
}

const env = {
  RESEND_API_KEY: 're_test_mock_key',
  TURNSTILE_SECRET_KEY: 'turnstile_mock_secret',
  CONTACT_TO_EMAIL: 'contact@example.test',
  CONTACT_FROM_EMAIL: 'no-reply@example.test',
};

const validPayload = {
  name: 'Test QA',
  company: 'Société de test',
  role: 'Responsable HSE',
  email: 'qa@example.test',
  phone: '+212600000000',
  city: 'Casablanca',
  service: 'Marquage au sol industriel',
  message: 'Test automatisé du parcours de demande de devis.',
  consent: true,
  turnstileToken: 'mock-valid-token',
  website_url: '',
};

async function postContact(overrides = {}, envOverrides = {}, headers = {}) {
  return handleContactRequest(
    new Request('https://riasconcept.sarl/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.10', ...headers },
      body: JSON.stringify({ ...validPayload, ...overrides }),
    }),
    { ...env, ...envOverrides },
  );
}

try {
  // --- Service vocabulary stays in sync between form labels and worker codes ---
  assert.deepEqual(
    SERVICE_CHOICES.map((label) => normalizeService(label)),
    ['marquage', 'signaletique', 'plans', 'global', 'autre'],
    'Every client service label must normalize to its intended worker code',
  );
  assert.equal(normalizeService('plans'), 'plans', 'Internal codes pass through unchanged');
  assert.equal(
    normalizeService('Something unforeseen'),
    'autre',
    'Unknown services fall back to autre',
  );

  // --- Malformed JSON is rejected after exactly one body read ---
  resetMocks();
  const malformedResponse = await handleContactRequest(
    new Request('https://riasconcept.sarl/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"name":',
    }),
    env,
  );
  assert.equal(malformedResponse.status, 400);
  assert.equal((await malformedResponse.json()).code, 'INVALID_BODY');
  assert.equal(providerCalls.length, 0, 'Malformed JSON must not call external providers');

  // --- Enforce the byte limit even when Content-Length is absent ---
  resetMocks();
  const oversizedResponse = await handleContactRequest(
    new Request('https://riasconcept.sarl/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: 'x'.repeat(33 * 1024) }),
    }),
    env,
  );
  assert.equal(oversizedResponse.status, 413);
  assert.equal((await oversizedResponse.json()).code, 'PAYLOAD_TOO_LARGE');
  assert.equal(providerCalls.length, 0, 'Oversized body must not call external providers');

  // --- Wrong method / media type ---
  resetMocks();
  const methodResponse = await handleContactRequest(
    new Request('https://riasconcept.sarl/api/contact', { method: 'GET' }),
    env,
  );
  assert.equal(methodResponse.status, 405);
  assert.equal(providerCalls.length, 0, 'Non-POST requests must not call external providers');

  resetMocks();
  const wrongMedia = await postContact({}, {}, { 'Content-Type': 'text/plain' });
  assert.equal(wrongMedia.status, 415, 'Non-JSON media type must be rejected with 415');
  assert.equal((await wrongMedia.json()).code, 'UNSUPPORTED_MEDIA_TYPE');
  assert.equal(providerCalls.length, 0);

  // --- Field validation (fails before any provider call) ---
  for (const [label, overrides, code] of [
    ['missing name', { name: '' }, 'MISSING_FIELDS'],
    ['missing company', { company: '' }, 'MISSING_FIELDS'],
    ['missing email', { email: '' }, 'MISSING_FIELDS'],
    ['invalid email', { email: 'not-an-email' }, 'INVALID_EMAIL'],
    ['invalid phone', { phone: 'abc!!' }, 'INVALID_PHONE'],
    ['too-short phone', { phone: '123' }, 'INVALID_PHONE'],
    ['missing consent', { consent: false }, 'MISSING_CONSENT'],
  ]) {
    resetMocks();
    const response = await postContact(overrides);
    assert.equal(response.status, 400, `${label} must be rejected with 400`);
    assert.equal((await response.json()).code, code, `${label} must return ${code}`);
    assert.equal(providerCalls.length, 0, `${label} must not call external providers`);
  }

  // --- Honeypot: silently dropped, never delivered, never confirmed ---
  resetMocks();
  const honeypot = await postContact({ website_url: 'https://spam.example' });
  assert.equal(honeypot.status, 200);
  const honeypotBody = await honeypot.json();
  assert.equal(honeypotBody.success, true);
  assert.equal(honeypotBody.accepted, false, 'Honeypot submissions must not claim acceptance');
  assert.equal(providerCalls.length, 0, 'Honeypot submissions must not reach providers');

  resetMocks();
  const honeypotAlt = await postContact({ honeypot: 'filled-by-bot' });
  assert.equal(
    (await honeypotAlt.json()).accepted,
    false,
    'Legacy honeypot field name is also honored',
  );
  assert.equal(providerCalls.length, 0);

  // --- Turnstile configuration / token / verdict failures (fail closed) ---
  resetMocks();
  const noSecret = await postContact({}, { TURNSTILE_SECRET_KEY: '' });
  assert.equal(noSecret.status, 503);
  assert.equal((await noSecret.json()).code, 'BOT_PROTECTION_NOT_CONFIGURED');
  assert.equal(
    providerCalls.length,
    0,
    'Missing Turnstile secret must fail before any provider call',
  );

  resetMocks();
  const noToken = await postContact({ turnstileToken: '' });
  assert.equal(noToken.status, 403);
  assert.equal((await noToken.json()).code, 'BOT_VERIFICATION_FAILED');
  assert.equal(providerCalls.length, 0, 'Missing token must not call Turnstile siteverify');

  for (const [behavior, reason] of [
    ['failed', 'rejected'],
    ['wrong-hostname', 'hostname_mismatch'],
    ['wrong-action', 'action_mismatch'],
    ['http500', 'http_error'],
    ['throw', 'network'],
  ]) {
    resetMocks();
    turnstileBehavior = behavior;
    const response = await postContact();
    assert.equal(response.status, 403, `Turnstile behavior ${behavior} must be rejected`);
    assert.equal((await response.json()).code, 'BOT_VERIFICATION_FAILED');
    assert.deepEqual(
      providerCalls.map((call) => call.url),
      ['https://challenges.cloudflare.com/turnstile/v0/siteverify'],
      `Turnstile behavior ${behavior} must never reach Resend`,
    );
    assert.ok(
      logLines.some((line) => line.includes(`"reason":"${reason}"`)),
      `Failed verification (${behavior}) must log reason ${reason} for operators`,
    );
  }
  resetMocks();
  turnstileBehavior = 'failed';
  await postContact();
  assert.ok(
    logLines.some((line) => line.includes('invalid-input-response')),
    'Turnstile error codes must be logged (non-PII diagnostics)',
  );

  // --- Resend configuration / delivery failures ---
  resetMocks();
  const resendNotConfigured = await postContact({}, { RESEND_API_KEY: '' });
  assert.equal(resendNotConfigured.status, 503);
  assert.equal((await resendNotConfigured.json()).code, 'DELIVERY_NOT_CONFIGURED');
  assert.deepEqual(
    providerCalls.map((call) => call.url),
    ['https://challenges.cloudflare.com/turnstile/v0/siteverify'],
    'Unconfigured Resend must fail after Turnstile without calling the provider',
  );

  resetMocks();
  resendBehavior = 'reject422';
  const rejected = await postContact();
  assert.equal(rejected.status, 502);
  assert.equal((await rejected.json()).code, 'DELIVERY_FAILED');
  assert.ok(
    logLines.some((line) => line.includes('"providerStatus":422')),
    'Resend HTTP status must be logged so operators can diagnose rejection causes',
  );

  resetMocks();
  resendBehavior = 'throw';
  const networkFailure = await postContact();
  assert.equal(networkFailure.status, 502);
  assert.equal((await networkFailure.json()).code, 'DELIVERY_FAILED');
  assert.ok(
    logLines.some((line) => line.includes('"failureKind":"network"')),
    'Resend network failure kind must be logged',
  );

  // --- Happy path: Turnstile first, then Resend, human-readable service label ---
  resetMocks();
  const response = await postContact();
  const result = await response.json();

  assert.equal(response.status, 200, 'Contact API should accept the validated request');
  assert.equal(result.success, true, 'Contact API should return success');
  assert.equal(result.accepted, true, 'Contact API should confirm accepted delivery');
  assert.deepEqual(
    providerCalls.map((call) => call.url),
    ['https://challenges.cloudflare.com/turnstile/v0/siteverify', 'https://api.resend.com/emails'],
    'Turnstile must validate before Resend is called',
  );

  const resendRequest = providerCalls[1];
  assert.equal(resendRequest.init.method, 'POST');
  assert.match(resendRequest.init.headers.Authorization, /^Bearer re_test_mock_key$/);
  const email = JSON.parse(resendRequest.init.body);
  assert.deepEqual(email.to, ['contact@example.test']);
  assert.equal(email.reply_to, validPayload.email);
  assert.match(email.text, /Société de test/);
  assert.match(email.text, /Casablanca/);
  assert.match(
    email.text,
    /Service : Marquage au sol industriel/,
    'Lead e-mail must use the French service label, not the internal code',
  );
  assert.match(
    email.subject,
    /Marquage au sol industriel/,
    'Lead e-mail subject must use the French service label',
  );

  // Every form label must survive the round trip into the delivered e-mail.
  for (const label of SERVICE_CHOICES) {
    resetMocks();
    const serviceResponse = await postContact({ service: label });
    assert.equal(serviceResponse.status, 200, `Service label "${label}" must be accepted`);
    const sent = JSON.parse(providerCalls[1].init.body);
    assert.ok(
      sent.text.includes(`Service : ${label}`),
      `Delivered e-mail must name service "${label}"`,
    );
  }

  // --- Default fetch handler: host redirects, retired URL, health, assets ---
  const assetCalls = [];
  const envWithAssets = {
    ...env,
    ASSETS: {
      fetch: async (request) => {
        assetCalls.push(request.url);
        return new Response('asset-ok', { status: 200, headers: { 'Content-Type': 'text/html' } });
      },
    },
  };

  const health = await worker.fetch(
    new Request('https://riasconcept.sarl/api/contact/health'),
    env,
  );
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { success: true, configured: true, provider: 'resend' });

  const healthDown = await worker.fetch(
    new Request('https://riasconcept.sarl/api/contact/health'),
    {},
  );
  assert.deepEqual(await healthDown.json(), { success: true, configured: false, provider: 'none' });

  for (const [requestUrl, expectedLocation] of [
    ['https://www.riasconcept.sarl/contact/?a=1', 'https://riasconcept.sarl/contact/?a=1'],
    ['http://riasconcept.sarl/expertises/', 'https://riasconcept.sarl/expertises/'],
    ['https://rias.hdmd.workers.dev/faq/', 'https://riasconcept.sarl/faq/'],
  ]) {
    const redirect = await worker.fetch(new Request(requestUrl), envWithAssets);
    assert.equal(redirect.status, 301, `${requestUrl} must permanently redirect`);
    assert.equal(redirect.headers.get('Location'), expectedLocation);
  }

  for (const retired of [
    'https://riasconcept.sarl/resources',
    'https://riasconcept.sarl/resources/',
    'https://riasconcept.sarl/resources/old-page/',
  ]) {
    const gone = await worker.fetch(new Request(retired), envWithAssets);
    assert.equal(gone.status, 410, `${retired} must return 410 Gone`);
  }

  const unknownApi = await worker.fetch(new Request('https://riasconcept.sarl/api/nope'), env);
  assert.equal(unknownApi.status, 404);
  assert.equal((await unknownApi.json()).code, 'NOT_FOUND');

  assetCalls.length = 0;
  const noSlash = await worker.fetch(
    new Request('https://riasconcept.sarl/contact'),
    envWithAssets,
  );
  assert.equal(noSlash.status, 200);
  assert.equal(
    new URL(assetCalls[0]).pathname,
    '/contact/',
    'Asset lookup must normalize the trailing slash internally',
  );
  assert.ok(
    noSlash.headers.get('Content-Security-Policy'),
    'Asset responses must carry the CSP header',
  );

  const preview = await worker.fetch(
    new Request('https://rias-abc.preview.workers.dev/contact/'),
    envWithAssets,
  );
  assert.equal(
    preview.headers.get('X-Robots-Tag'),
    'noindex, nofollow',
    'Version/preview hosts must never be indexable',
  );

  process.stdout.write(
    'Contact API contract passed (Turnstile and Resend mocked; no real email sent).\n',
  );
} finally {
  globalThis.fetch = originalFetch;
  console.log = originalConsoleLog;
}

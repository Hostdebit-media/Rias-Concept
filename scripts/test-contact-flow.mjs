import assert from 'node:assert/strict';
import { handleContactRequest } from '../worker/index.ts';

// Contract test only: both Cloudflare Turnstile and Resend are mocked.
// This verifies the Worker request/acceptance path without sending a real email.
const originalFetch = globalThis.fetch;
const providerCalls = [];

globalThis.fetch = async (input, init = {}) => {
  const url = String(input);
  providerCalls.push({ url, init });

  if (url === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
    return new Response(JSON.stringify({
      success: true,
      hostname: 'riasconcept.sarl',
      action: 'contact_form',
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  if (url === 'https://api.resend.com/emails') {
    return new Response(JSON.stringify({ id: 'mock-resend-message-id' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  throw new Error(`Unexpected external request in mocked contact test: ${url}`);
};

try {
  const env = {
    RESEND_API_KEY: 're_test_mock_key',
    TURNSTILE_SECRET_KEY: 'turnstile_mock_secret',
    CONTACT_TO_EMAIL: 'contact@example.test',
    CONTACT_FROM_EMAIL: 'no-reply@example.test',
  };

  // Regression: malformed JSON is rejected after exactly one body read.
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

  // Regression: enforce the byte limit even when Content-Length is absent.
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

  // GET is rejected before any attempt to consume or parse a request body.
  const methodResponse = await handleContactRequest(
    new Request('https://riasconcept.sarl/api/contact', { method: 'GET' }),
    env,
  );
  assert.equal(methodResponse.status, 405);
  assert.equal(providerCalls.length, 0, 'Non-POST requests must not call external providers');

  const payload = {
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

  const request = new Request('https://riasconcept.sarl/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'CF-Connecting-IP': '192.0.2.10',
    },
    body: JSON.stringify(payload),
  });

  const response = await handleContactRequest(request, env);
  const result = await response.json();

  assert.equal(response.status, 200, 'Contact API should accept the validated request');
  assert.equal(result.success, true, 'Contact API should return success');
  assert.equal(result.accepted, true, 'Contact API should confirm accepted delivery');
  assert.deepEqual(
    providerCalls.map((call) => call.url),
    [
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      'https://api.resend.com/emails',
    ],
    'Turnstile must validate before Resend is called',
  );

  const resendRequest = providerCalls[1];
  assert.equal(resendRequest.init.method, 'POST');
  assert.match(resendRequest.init.headers.Authorization, /^Bearer re_test_mock_key$/);
  const email = JSON.parse(resendRequest.init.body);
  assert.deepEqual(email.to, ['contact@example.test']);
  assert.equal(email.reply_to, payload.email);
  assert.match(email.text, /Société de test/);
  assert.match(email.text, /Casablanca/);

  process.stdout.write('Contact API flow contract passed (Turnstile and Resend mocked; no real email sent).\\n');
} finally {
  globalThis.fetch = originalFetch;
}

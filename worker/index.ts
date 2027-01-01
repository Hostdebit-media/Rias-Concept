/**
 * Public Cloudflare Worker for RIAS Concept.
 * Handles only contact API requests; Cloudflare serves static assets directly.
 * Secrets are stored in Cloudflare Worker settings, never in source control.
 */
import {
  CONTACT_EMAIL_RE,
  isValidOptionalPhone,
  normalizeService,
  serviceLabelForCode,
} from '../src/lib/contact-services';

export interface WorkerEnv {
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  ASSETS?: { fetch(request: Request): Promise<Response> };
}

const MAX_BODY_BYTES = 32 * 1024;
const EMAIL_REGEX = CONTACT_EMAIL_RE;

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-DNS-Prefetch-Options': 'off',
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000',
  'Content-Security-Policy':
    "default-src 'self'; object-src 'none'; script-src 'self' https://static.cloudflareinsights.com https://challenges.cloudflare.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com https://www.google.co.ma https://www.google.com; connect-src 'self' https://cloudflareinsights.com https://challenges.cloudflare.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://stats.g.doubleclick.net; frame-src 'self' https://challenges.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...SECURITY_HEADERS,
      ...(extraHeaders || {}),
    },
  });
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  // Intentional: strip ASCII control characters from untrusted lead input.
  const cleaned =
    // eslint-disable-next-line no-control-regex
    value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  return cleaned.trim().slice(0, maxLen);
}

function sanitizeSingleLine(value: unknown, maxLen: number): string {
  return sanitizeText(value, maxLen).replace(/[\r\n]+/g, ' ');
}

export function isResendConfigured(env: WorkerEnv): boolean {
  const resendKey = (env.RESEND_API_KEY || '').trim();
  const toEmail = (env.CONTACT_TO_EMAIL || '').trim();
  const fromEmail = (env.CONTACT_FROM_EMAIL || '').trim();
  return Boolean(resendKey && EMAIL_REGEX.test(toEmail) && EMAIL_REGEX.test(fromEmail));
}

/**
 * Reads the request body while enforcing MAX_BODY_BYTES during the
 * transfer, instead of buffering an arbitrarily large body in memory
 * first and measuring it afterwards. A lying/absent Content-Length
 * therefore cannot be used to force unbounded buffering.
 */
async function readBodyWithLimit(request: Request): Promise<{ text: string } | { tooLarge: true }> {
  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return { tooLarge: true };
  }
  if (!request.body) return { text: '' };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      return { tooLarge: true };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { text: new TextDecoder().decode(bytes) };
}

type DeliveryOutcome = {
  delivered: boolean;
  notConfigured?: boolean;
  /** Non-PII provider diagnostics: HTTP status only, never the response body. */
  providerStatus?: number;
  failureKind?: 'provider_rejected' | 'timeout' | 'network';
};

async function deliverLead(
  env: WorkerEnv,
  payload: {
    name: string;
    company: string;
    role: string;
    email: string;
    phone: string;
    city: string;
    service: string;
    message: string;
  },
): Promise<DeliveryOutcome> {
  if (!isResendConfigured(env)) return { delivered: false, notConfigured: true };

  const serviceLabel = serviceLabelForCode(payload.service);
  const textBody = [
    'Nouvelle demande de projet — RIAS Concept',
    `Nom : ${payload.name}`,
    `Société : ${payload.company}`,
    `Fonction : ${payload.role || 'Non renseignée'}`,
    `Email : ${payload.email}`,
    `Téléphone : ${payload.phone || 'Non renseigné'}`,
    `Ville : ${payload.city || 'Non renseignée'}`,
    `Service : ${serviceLabel}`,
    '',
    'Description du projet :',
    payload.message || 'Non précisée',
  ].join('\n');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${(env.RESEND_API_KEY || '').trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: (env.CONTACT_FROM_EMAIL || '').trim(),
        to: [(env.CONTACT_TO_EMAIL || '').trim()],
        reply_to: payload.email,
        subject: `[RIAS Concept] Nouvelle demande — ${serviceLabel}`,
        text: textBody,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        delivered: false,
        providerStatus: response.status,
        failureKind: 'provider_rejected',
      };
    }
    return { delivered: true, providerStatus: response.status };
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'AbortError';
    return { delivered: false, failureKind: timedOut ? 'timeout' : 'network' };
  } finally {
    clearTimeout(timer);
  }
}

type TurnstileOutcome = {
  ok: boolean;
  reason?:
    | 'missing_token'
    | 'http_error'
    | 'rejected'
    | 'hostname_mismatch'
    | 'action_mismatch'
    | 'network';
  providerStatus?: number;
  /** Cloudflare error-code enums only; they never contain user data. */
  errorCodes?: string[];
};

async function verifyTurnstile(
  token: string,
  env: WorkerEnv,
  ip: string,
): Promise<TurnstileOutcome> {
  const secret = (env.TURNSTILE_SECRET_KEY || '').trim();
  if (!secret || !token) return { ok: false, reason: 'missing_token' };

  const form = new URLSearchParams({ secret, response: token });
  if (ip !== 'unknown') form.set('remoteip', ip);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString(),
      signal: controller.signal,
    });
    if (!response.ok) {
      return { ok: false, reason: 'http_error', providerStatus: response.status };
    }

    const result = (await response.json()) as {
      success?: boolean;
      hostname?: string;
      action?: string;
      'error-codes'?: unknown;
    };
    const errorCodes = Array.isArray(result['error-codes'])
      ? result['error-codes']
          .filter((code): code is string => typeof code === 'string')
          .map((code) => sanitizeSingleLine(code, 60))
          .slice(0, 5)
      : undefined;

    if (result.success !== true) {
      return { ok: false, reason: 'rejected', providerStatus: response.status, errorCodes };
    }
    // Only the production hostname may submit. The workers.dev hostname is
    // 301-redirected to production by the fetch handler below before /api
    // routing, so accepting it here would be dead (and misleading) config.
    if (!['riasconcept.sarl'].includes((result.hostname || '').toLowerCase())) {
      return {
        ok: false,
        reason: 'hostname_mismatch',
        providerStatus: response.status,
        errorCodes,
      };
    }
    if (result.action !== 'contact_form') {
      return { ok: false, reason: 'action_mismatch', providerStatus: response.status, errorCodes };
    }
    return { ok: true, providerStatus: response.status };
  } catch {
    return { ok: false, reason: 'network' };
  } finally {
    clearTimeout(timer);
  }
}

export async function handleContactRequest(request: Request, env: WorkerEnv): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse(
      {
        success: false,
        code: 'METHOD_NOT_ALLOWED',
        error: 'Méthode non autorisée. Utilisez POST pour soumettre le formulaire.',
      },
      405,
      { Allow: 'POST' },
    );
  }

  // CF-Connecting-IP is set by Cloudflare at the edge and cannot be spoofed
  // by the client on the production zone. Do not fall back to the
  // client-controllable X-Forwarded-For header.
  const clientIp = request.headers.get('CF-Connecting-IP')?.trim() || 'unknown';

  const contentType = (
    (request.headers.get('Content-Type') || '').toLowerCase().split(';')[0] ?? ''
  ).trim();
  if (contentType !== 'application/json') {
    return jsonResponse(
      {
        success: false,
        code: 'UNSUPPORTED_MEDIA_TYPE',
        error: 'Format de requête non pris en charge (application/json attendu).',
      },
      415,
    );
  }

  let body: Record<string, unknown>;
  try {
    const read = await readBodyWithLimit(request);
    if ('tooLarge' in read) {
      return jsonResponse(
        {
          success: false,
          code: 'PAYLOAD_TOO_LARGE',
          error: 'Le message envoyé dépasse la taille maximale autorisée.',
        },
        413,
      );
    }
    const parsed: unknown = JSON.parse(read.text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Invalid JSON object');
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse(
      {
        success: false,
        code: 'INVALID_BODY',
        error: 'Requête JSON invalide.',
      },
      400,
    );
  }

  // Silent drop for honeypot bots (supports both website_url and honeypot field names)
  const honeypotVal =
    typeof body.website_url === 'string' && body.website_url.trim().length > 0
      ? body.website_url
      : typeof body.honeypot === 'string' && body.honeypot.trim().length > 0
        ? body.honeypot
        : '';
  if (honeypotVal) {
    return jsonResponse(
      {
        success: true,
        accepted: false,
        message: 'Demande traitée.',
      },
      200,
    );
  }

  const name = sanitizeSingleLine(body.name, 120);
  const company = sanitizeSingleLine(body.company, 140);
  const role = sanitizeSingleLine(body.role, 120);
  const email = sanitizeSingleLine(body.email, 254).toLowerCase();
  const phone = sanitizeSingleLine(body.phone, 40);
  const city = sanitizeSingleLine(body.city, 100);
  const rawService = sanitizeSingleLine(body.service, 120);
  const service = normalizeService(rawService);
  const message = sanitizeText(body.message, 2500);
  const consent = body.consent === true;

  if (!name || !company || !email) {
    return jsonResponse(
      {
        success: false,
        code: 'MISSING_FIELDS',
        error: 'Veuillez renseigner les champs obligatoires : nom, société et adresse e-mail.',
      },
      400,
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return jsonResponse(
      {
        success: false,
        code: 'INVALID_EMAIL',
        error: 'Veuillez saisir une adresse e-mail valide.',
      },
      400,
    );
  }

  if (phone && !isValidOptionalPhone(phone)) {
    return jsonResponse(
      {
        success: false,
        code: 'INVALID_PHONE',
        error: 'Veuillez saisir un numéro de téléphone valide, ou laissez le champ vide.',
      },
      400,
    );
  }

  if (!consent) {
    return jsonResponse(
      {
        success: false,
        code: 'MISSING_CONSENT',
        error: 'Veuillez accepter le traitement de vos données pour répondre à votre demande.',
      },
      400,
    );
  }

  const turnstileSecretConfigured = Boolean((env.TURNSTILE_SECRET_KEY || '').trim());
  if (!turnstileSecretConfigured) {
    return jsonResponse(
      {
        success: false,
        code: 'BOT_PROTECTION_NOT_CONFIGURED',
        error: "La protection anti-robot du formulaire n'est pas encore configurée.",
      },
      503,
    );
  }

  const turnstileToken = sanitizeSingleLine(body.turnstileToken, 2048);
  const turnstile = turnstileToken
    ? await verifyTurnstile(turnstileToken, env, clientIp)
    : { ok: false, reason: 'missing_token' as const };
  if (!turnstile.ok) {
    // Non-PII operational diagnostics: reason/status/error-code enums only.
    console.log(
      JSON.stringify({
        event: 'contact_api',
        service,
        status: 'bot_verification_failed',
        reason: turnstile.reason,
        ...(turnstile.providerStatus !== undefined
          ? { providerStatus: turnstile.providerStatus }
          : {}),
        ...(turnstile.errorCodes && turnstile.errorCodes.length > 0
          ? { providerErrorCodes: turnstile.errorCodes }
          : {}),
        at: new Date().toISOString(),
      }),
    );
    return jsonResponse(
      {
        success: false,
        code: 'BOT_VERIFICATION_FAILED',
        error: 'La vérification de sécurité a échoué ou a expiré. Veuillez réessayer.',
      },
      403,
    );
  }

  try {
    const outcome = await deliverLead(env, {
      name,
      company,
      role,
      email,
      phone,
      city,
      service,
      message,
    });

    // Strictly non-PII operational metadata, including the provider HTTP
    // status so an operator can tell a bad API key (401) from an
    // unverified sending domain (422) without seeing any lead data.
    console.log(
      JSON.stringify({
        event: 'contact_api',
        service,
        status: outcome.notConfigured
          ? 'not_configured'
          : outcome.delivered
            ? 'delivered'
            : 'failed',
        provider: 'resend',
        ...(outcome.providerStatus !== undefined ? { providerStatus: outcome.providerStatus } : {}),
        ...(outcome.failureKind ? { failureKind: outcome.failureKind } : {}),
        at: new Date().toISOString(),
      }),
    );

    if (outcome.notConfigured) {
      return jsonResponse(
        {
          success: false,
          code: 'DELIVERY_NOT_CONFIGURED',
          error:
            "Le service d'envoi automatique du formulaire n'est pas encore configuré. Merci d'utiliser l'e-mail, le téléphone ou WhatsApp ci-dessous pour transmettre votre demande.",
        },
        503,
      );
    }

    if (!outcome.delivered) {
      return jsonResponse(
        {
          success: false,
          code: 'DELIVERY_FAILED',
          error:
            "L'envoi automatique n'a pas abouti pour le moment. Merci de réessayer ou de nous contacter directement par e-mail ou téléphone.",
        },
        502,
      );
    }

    return jsonResponse(
      {
        success: true,
        accepted: true,
        message: 'Votre demande a bien été transmise à RIAS Concept.',
      },
      200,
    );
  } catch {
    console.log(
      JSON.stringify({
        event: 'contact_api',
        service,
        status: 'error',
        at: new Date().toISOString(),
      }),
    );
    return jsonResponse(
      {
        success: false,
        code: 'DELIVERY_ERROR',
        error:
          "Une erreur technique est survenue lors de l'envoi. Merci de réessayer ou d'utiliser nos coordonnées directes.",
      },
      502,
    );
  }
}

const PRIMARY_HOST = 'riasconcept.sarl';
const SECONDARY_HOSTS = new Set(['www.riasconcept.sarl', 'rias.hdmd.workers.dev']);

function withPublicResponseHeaders(response: Response, url: URL): Response {
  const headers = new Headers(response.headers);

  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    if (!headers.has(name)) headers.set(name, value);
  }

  if (url.pathname === '/robots.txt') {
    headers.set('Content-Type', 'text/plain; charset=utf-8');
    headers.set('Cache-Control', 'public, max-age=3600');
  } else if (url.pathname === '/sitemap.xml') {
    headers.set('Content-Type', 'application/xml; charset=utf-8');
    headers.set('Cache-Control', 'public, max-age=3600');
  } else if (url.pathname === '/llms.txt') {
    headers.set('Content-Type', 'text/plain; charset=utf-8');
    headers.set('Cache-Control', 'public, max-age=3600');
  }

  // Version and preview workers.dev URLs must never become indexable.
  if (url.hostname.endsWith('.workers.dev') && url.hostname !== 'rias.hdmd.workers.dev') {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const hostname = url.hostname.toLowerCase();

    // Consolidate all public host variants in one hop while preserving path and query.
    if (SECONDARY_HOSTS.has(hostname) || (hostname === PRIMARY_HOST && url.protocol !== 'https:')) {
      const destination = new URL(url);
      destination.protocol = 'https:';
      destination.hostname = PRIMARY_HOST;
      destination.port = '';
      return new Response(null, {
        status: 301,
        headers: {
          Location: destination.toString(),
          'Cache-Control': 'public, max-age=3600',
          ...SECURITY_HEADERS,
        },
      });
    }

    // Retire the obsolete English URL without redirecting it to the French canonical route.
    // Both slash variants and any stale descendants return Gone; /ressources/ remains the only valid route.
    if (
      url.pathname === '/resources' ||
      url.pathname === '/resources/' ||
      url.pathname.startsWith('/resources/')
    ) {
      return new Response('Cette URL a été définitivement retirée. Consultez /ressources/.', {
        status: 410,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          'X-Robots-Tag': 'noindex, nofollow',
          ...SECURITY_HEADERS,
        },
      });
    }

    if (url.pathname === '/api/contact/health' && request.method === 'GET') {
      const configured = isResendConfigured(env);
      return jsonResponse(
        { success: true, configured, provider: configured ? 'resend' : 'none' },
        200,
      );
    }

    if (url.pathname === '/api/contact') {
      return handleContactRequest(request, env);
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse(
        {
          success: false,
          code: 'NOT_FOUND',
          error: 'Endpoint introuvable.',
        },
        404,
      );
    }

    if (!env.ASSETS) {
      return jsonResponse(
        {
          success: false,
          code: 'ASSETS_NOT_CONFIGURED',
          error: 'Service de fichiers statiques indisponible.',
        },
        503,
      );
    }

    // Serve both /path and /path/ without an HTTP redirect. Cloudflare's HTML
    // auto-trailing-slash handling is disabled; normalize only the internal asset
    // lookup while preserving the visitor-visible URL and query string.
    const assetUrl = new URL(request.url);
    const finalSegment = assetUrl.pathname.split('/').pop() || '';
    if (request.method === 'GET' || request.method === 'HEAD') {
      if (!assetUrl.pathname.endsWith('/') && !finalSegment.includes('.')) {
        assetUrl.pathname = `${assetUrl.pathname}/`;
      }
    }
    const assetRequest =
      assetUrl.href === request.url ? request : new Request(assetUrl.toString(), request);
    const assetResponse = await env.ASSETS.fetch(assetRequest);
    return withPublicResponseHeaders(assetResponse, url);
  },
};

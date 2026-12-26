/**
 * Public Cloudflare Worker for RIAS Concept.
 * Serves prerendered site assets and securely handles the contact form.
 * Secrets are stored in Cloudflare Worker settings, never in source control.
 */

import { ROUTE_ALIASES } from '../src/data/routes';
import { ROUTE_META } from '../src/data/seo-meta';

export interface WorkerEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

const MAX_BODY_BYTES = 32 * 1024;
const KNOWN_PAGE_PATHS = new Set(Object.keys(ROUTE_META));

const STATIC_REDIRECTS: Record<string, string> = {
  '/sitemap-index.xml': '/sitemap.xml',
  '/sitemap-0.xml': '/sitemap.xml',
};

function getLegacyRedirect(pathname: string): string | null {
  const lower = pathname.toLowerCase();
  const withTrailing = lower === '/' ? '/' : lower.endsWith('/') ? lower : `${lower}/`;
  return ROUTE_ALIASES[lower] || ROUTE_ALIASES[withTrailing] || STATIC_REDIRECTS[lower] || STATIC_REDIRECTS[withTrailing] || null;
}

const ALLOWED_SERVICES = new Set(['marquage', 'signaletique', 'plans', 'global', 'autre']);
const EMAIL_REGEX = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'X-DNS-Prefetch-Options': 'off',
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000',
  'Content-Security-Policy-Report-Only':
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
};

function jsonResponse(body: Record<string, unknown>, status: number, extraHeaders?: Record<string, string>): Response {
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

function normalizeService(raw: string): string {
  const lower = raw.toLowerCase();
  if (ALLOWED_SERVICES.has(lower)) return lower;
  if (lower.includes('globale') || lower.includes('combinée')) return 'global';
  if (lower.includes('signal')) return 'signaletique';
  if (lower.includes('plan') || lower.includes('circulation') || lower.includes('flux')) return 'plans';
  if (lower.includes('marquage')) return 'marquage';
  return 'autre';
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, maxLen);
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
  }
): Promise<{ delivered: boolean; notConfigured?: boolean }> {
  if (!isResendConfigured(env)) return { delivered: false, notConfigured: true };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const textBody = [
      'Nouvelle demande de projet — RIAS Concept',
      `Nom : ${payload.name}`,
      `Société : ${payload.company}`,
      `Fonction : ${payload.role || 'Non renseignée'}`,
      `Email : ${payload.email}`,
      `Téléphone : ${payload.phone || 'Non renseigné'}`,
      `Ville : ${payload.city || 'Non renseignée'}`,
      `Service : ${payload.service}`,
      '',
      'Description du projet :',
      payload.message || 'Non précisée',
    ].join('\n');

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
        subject: `[RIAS Concept] Nouvelle demande — ${payload.service}`,
        text: textBody,
      }),
      signal: controller.signal,
    });

    return { delivered: response.ok };
  } finally {
    clearTimeout(timer);
  }
}


async function verifyTurnstile(token: string, env: WorkerEnv, ip: string): Promise<boolean> {
  const secret = (env.TURNSTILE_SECRET_KEY || '').trim();
  if (!secret || !token) return false;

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
    if (!response.ok) return false;

    const result = await response.json() as {
      success?: boolean;
      hostname?: string;
      action?: string;
    };
    return result.success === true
      && ['riasconcept.sarl', 'rias.hdmd.workers.dev'].includes((result.hostname || '').toLowerCase())
      && result.action === 'contact_form';
  } catch {
    return false;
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
      { Allow: 'POST' }
    );
  }

  const clientIp =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';
  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse(
      {
        success: false,
        code: 'PAYLOAD_TOO_LARGE',
        error: 'Le message envoyé dépasse la taille maximale autorisée.',
      },
      413
    );
  }

  const contentType = (request.headers.get('Content-Type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return jsonResponse(
      {
        success: false,
        code: 'UNSUPPORTED_MEDIA_TYPE',
        error: 'Format de requête non pris en charge (application/json attendu).',
      },
      415
    );
  }

  let body: Record<string, unknown>;
  try {
    const rawText = await request.text();
    if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
      return jsonResponse(
        {
          success: false,
          code: 'PAYLOAD_TOO_LARGE',
          error: 'Le message envoyé dépasse la taille maximale autorisée.',
        },
        413
      );
    }
    const parsed: unknown = JSON.parse(rawText);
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
      400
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
      200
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
        error: 'Veuillez renseigner les champs obligatoires : nom, société et e-mail professionnel.',
      },
      400
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return jsonResponse(
      {
        success: false,
        code: 'INVALID_EMAIL',
        error: 'Veuillez saisir une adresse e-mail professionnelle valide.',
      },
      400
    );
  }

  if (!consent) {
    return jsonResponse(
      {
        success: false,
        code: 'MISSING_CONSENT',
        error: 'Veuillez accepter le traitement de vos données pour répondre à votre demande.',
      },
      400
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
      503
    );
  }

  const turnstileToken = sanitizeSingleLine(body.turnstileToken, 2048);
  if (!turnstileToken || !(await verifyTurnstile(turnstileToken, env, clientIp))) {
    return jsonResponse(
      {
        success: false,
        code: 'BOT_VERIFICATION_FAILED',
        error: "La vérification de sécurité a échoué ou a expiré. Veuillez réessayer.",
      },
      403
    );
  }

  try {
    const outcome = await deliverLead(env, { name, company, role, email, phone, city, service, message });

    // Strictly non-PII operational metadata
    console.log(
      JSON.stringify({
        event: 'contact_api',
        service,
        status: outcome.notConfigured ? 'not_configured' : outcome.delivered ? 'delivered' : 'failed',
        provider: 'resend',
        at: new Date().toISOString(),
      })
    );

    if (outcome.notConfigured) {
      return jsonResponse(
        {
          success: false,
          code: 'DELIVERY_NOT_CONFIGURED',
          error:
            "Le service d'envoi automatique du formulaire n'est pas encore configuré. Merci d'utiliser l'e-mail, le téléphone ou WhatsApp ci-dessous pour transmettre votre demande.",
        },
        503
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
        502
      );
    }

    return jsonResponse(
      {
        success: true,
        accepted: true,
        message: 'Votre demande a bien été transmise à RIAS Concept.',
      },
      200
    );
  } catch {
    console.log(
      JSON.stringify({
        event: 'contact_api',
        service,
        status: 'error',
        at: new Date().toISOString(),
      })
    );
    return jsonResponse(
      {
        success: false,
        code: 'DELIVERY_ERROR',
        error:
          "Une erreur technique est survenue lors de l'envoi. Merci de réessayer ou d'utiliser nos coordonnées directes.",
      },
      502
    );
  }
}


export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    // Enforce HTTPS redirect at Worker level (backup to Cloudflare Always Use HTTPS)
    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/api/contact/health' && request.method === 'GET') {
      const configured = isResendConfigured(env);
      return jsonResponse({ success: true, configured, provider: configured ? 'resend' : 'none' }, 200);
    }

    if (url.pathname === '/api/contact' || url.pathname === '/api/contact/') {
      return handleContactRequest(request, env);
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse(
        {
          success: false,
          code: 'NOT_FOUND',
          error: 'Endpoint introuvable.',
        },
        404
      );
    }

    const legacyRedirect = getLegacyRedirect(url.pathname);
    if (legacyRedirect) {
      const redirectUrl = new URL(legacyRedirect, url.origin);
      redirectUrl.search = url.search;
      return Response.redirect(redirectUrl.toString(), 301);
    }

    const lowerPath = url.pathname.toLowerCase();
    const canonicalPagePath = lowerPath === '/' ? '/' : lowerPath.endsWith('/') ? lowerPath : `${lowerPath}/`;
    if (KNOWN_PAGE_PATHS.has(canonicalPagePath) && url.pathname !== canonicalPagePath) {
      const redirectUrl = new URL(url);
      redirectUrl.pathname = canonicalPagePath;
      return Response.redirect(redirectUrl.toString(), 301);
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const isHtmlFallback =
      !KNOWN_PAGE_PATHS.has(url.pathname.toLowerCase()) &&
      assetResponse.status === 200 &&
      (assetResponse.headers.get('Content-Type') || '').toLowerCase().includes('text/html');

    if (isHtmlFallback) {
      const notFoundAsset = await env.ASSETS.fetch(
        new Request(new URL('/404.html', url.origin), { method: 'GET' })
      );
      const notFoundResponse = notFoundAsset.status === 200 ? notFoundAsset : assetResponse;
      const headers = new Headers(notFoundResponse.headers);
      headers.set('Cache-Control', 'no-store');
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(notFoundResponse.body, { status: 404, statusText: 'Not Found', headers });
    }

    return assetResponse;
  },


};

/**
 * Cloudflare Worker entrypoint for RIAS Concept.
 * Handles /api/contact (POST only, JSON responses, zero-PII logging, Resend or HTTPS webhook)
 * and forwards all non-API traffic to Cloudflare Static Assets (env.ASSETS).
 *
 * NOTE: Not deployed automatically. Keep secrets server-side via `wrangler secret put`:
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL (or LEAD_WEBHOOK_URL).
 */

import { COMPANY } from '../src/data/company';
import { ROUTE_ALIASES } from '../src/data/routes';
import { DEFAULT_SITE_URL, ROUTE_META } from '../src/data/seo-meta';
import { getRouteJsonLd } from '../src/lib/structured-data';

export interface WorkerEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  LEAD_WEBHOOK_URL?: string;
  SEO_INTELLIGENCE?: { fetch(request: Request): Promise<Response> };
}

declare class HTMLRewriter {
  on(
    selector: string,
    handlers: {
      element?: (element: {
        setAttribute(name: string, value: string): void;
        setInnerContent(value: string, options?: { html?: boolean }): void;
        append(content: string, options?: { html?: boolean }): void;
      }) => void;
    }
  ): HTMLRewriter;
  transform(response: Response): Response;
}

const MAX_BODY_BYTES = 32 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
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

function withRouteSeo(response: Response, pathname: string): Response {
  const path = pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;
  const meta = ROUTE_META[path as keyof typeof ROUTE_META];
  if (!meta || !(response.headers.get('Content-Type') || '').toLowerCase().includes('text/html')) return response;

  const canonical = `${DEFAULT_SITE_URL}${path}`;
  const image = `${DEFAULT_SITE_URL}${meta.ogImage || '/images/organisation-industrielle-entrepot-maroc.webp'}`;
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': getRouteJsonLd(path as keyof typeof ROUTE_META, DEFAULT_SITE_URL),
  }).replace(/</g, '\\u003c');
  const setMeta = (attribute: string, value: string) => ({
    element(element: { setAttribute(name: string, value: string): void }) {
      element.setAttribute(attribute, value);
    },
  });

  return new HTMLRewriter()
    .on('title', {
      element(element: { setInnerContent(value: string): void }) { element.setInnerContent(meta.title); },
    })
    .on('meta[name="description"]', setMeta('content', meta.description))
    .on('meta[name="robots"]', setMeta('content', meta.indexable ? 'index,follow' : 'noindex,nofollow'))
    .on('meta[property="og:title"]', setMeta('content', meta.title))
    .on('meta[property="og:description"]', setMeta('content', meta.description))
    .on('meta[property="og:url"]', setMeta('content', canonical))
    .on('meta[property="og:image"]', setMeta('content', image))
    .on('meta[property="og:image:alt"]', setMeta('content', 'Illustration d’organisation des circulations et du marquage au sol industriel'))
    .on('meta[property="og:image:type"]', setMeta('content', 'image/webp'))
    .on('meta[property="og:image:width"]', setMeta('content', meta.ogImage?.includes('organisation-industrielle-entrepot-maroc') ? '1376' : '1200'))
    .on('meta[property="og:image:height"]', setMeta('content', meta.ogImage?.includes('organisation-industrielle-entrepot-maroc') ? '768' : '670'))
    .on('meta[name="twitter:title"]', setMeta('content', meta.title))
    .on('meta[name="twitter:description"]', setMeta('content', meta.description))
    .on('meta[name="twitter:image"]', setMeta('content', image))
    .on('meta[name="twitter:image:alt"]', setMeta('content', 'Illustration d’organisation des circulations et du marquage au sol industriel'))
    .on('link[rel="canonical"]', setMeta('href', canonical))
    .on('script#rias-jsonld', {
      element(element: { setInnerContent(value: string, options?: { html?: boolean }): void }) {
        element.setInnerContent(jsonLd, { html: true });
      },
    })
    .transform(response);
}
// Best-effort isolate-local rate limiter. Pair with Cloudflare Rate Limiting / Turnstile in production.
const ipRequests = new Map<string, number[]>();

const ALLOWED_SERVICES = new Set(['marquage', 'signaletique', 'plans', 'global', 'autre']);
const EMAIL_REGEX = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
type ContactProvider = 'resend' | 'webhook';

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

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  if (ipRequests.size > 5000) {
    for (const [key, list] of ipRequests.entries()) {
      const fresh = list.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) ipRequests.delete(key);
      else ipRequests.set(key, fresh);
    }
  }
  return false;
}

function isSafeWebhookUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:') return false;
    const host = u.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host === '169.254.169.254' ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function getConfiguredProvider(env: WorkerEnv): ContactProvider | null {
  const resendKey = (env.RESEND_API_KEY || '').trim();
  const toEmail = (env.CONTACT_TO_EMAIL || '').trim();
  const fromEmail = (env.CONTACT_FROM_EMAIL || '').trim();
  if (resendKey && EMAIL_REGEX.test(toEmail) && EMAIL_REGEX.test(fromEmail)) return 'resend';

  const webhookUrl = (env.LEAD_WEBHOOK_URL || '').trim();
  if (webhookUrl && isSafeWebhookUrl(webhookUrl)) return 'webhook';
  return null;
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
): Promise<{ delivered: boolean; provider?: string; notConfigured?: boolean }> {
  const provider = getConfiguredProvider(env);
  if (!provider) return { delivered: false, notConfigured: true };

  const resendKey = (env.RESEND_API_KEY || '').trim();
  const toEmail = (env.CONTACT_TO_EMAIL || '').trim();
  const fromEmail = (env.CONTACT_FROM_EMAIL || '').trim();

  if (provider === 'resend') {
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

      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: payload.email,
          subject: `[RIAS Concept] Nouvelle demande — ${payload.service}`,
          text: textBody,
        }),
        signal: controller.signal,
      });

      return { delivered: resp.ok, provider: 'resend' };
    } finally {
      clearTimeout(timer);
    }
  }

  const webhookUrl = (env.LEAD_WEBHOOK_URL || '').trim();
  if (provider === 'webhook' && webhookUrl && isSafeWebhookUrl(webhookUrl)) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'rias-concept-web',
          submittedAt: new Date().toISOString(),
          ...payload,
        }),
        signal: controller.signal,
      });
      return { delivered: resp.ok, provider: 'webhook' };
    } finally {
      clearTimeout(timer);
    }
  }

  return { delivered: false, provider };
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
  if (isRateLimited(clientIp)) {
    return jsonResponse(
      {
        success: false,
        code: 'RATE_LIMITED',
        error: 'Trop de tentatives récentes. Merci de patienter quelques minutes ou de nous joindre par téléphone.',
      },
      429
    );
  }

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

  try {
    const outcome = await deliverLead(env, { name, company, role, email, phone, city, service, message });

    // Strictly non-PII operational metadata
    console.log(
      JSON.stringify({
        event: 'contact_api',
        service,
        status: outcome.notConfigured ? 'not_configured' : outcome.delivered ? 'delivered' : 'failed',
        provider: outcome.provider || 'none',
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


const ADMIN_HEADERS: Record<string, string> = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};

function adminHomeResponse(): Response {
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#142737">
<title>RIAS Concept · Administration</title>
<style>
:root{color-scheme:light;--navy:#142737;--rust:#A64A1D;--copper:#D98148;--warm:#F7F6F1;--paper:#FFFEFA;--muted:#68757c;--line:rgba(20,39,55,.14)}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:var(--warm);color:#111820;font:15px/1.65 Inter,system-ui,sans-serif}
header{height:68px;background:var(--navy);color:var(--warm);display:flex;align-items:center;padding:0 clamp(20px,5vw,64px);gap:13px}
.mark{width:34px;height:34px;border-radius:7px;background:var(--copper);color:var(--navy);display:grid;place-items:center;font-weight:900}
.brand{font-size:16px;font-weight:800;letter-spacing:.02em}.sub{font-size:11px;color:#c6c9c6;letter-spacing:.12em;text-transform:uppercase}
main{max-width:1080px;margin:0 auto;padding:64px 24px}.eyebrow{font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--rust)}
h1{margin:10px 0 8px;color:var(--navy);font-size:clamp(30px,5vw,44px);line-height:1.12;letter-spacing:-.04em}
.lead{max-width:650px;color:var(--muted);font-size:16px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:34px}
.card{display:block;padding:25px;background:var(--paper);border:1px solid var(--line);border-radius:8px;text-decoration:none;color:inherit;transition:transform .18s,border-color .18s,box-shadow .18s}
.card:hover{transform:translateY(-2px);border-color:rgba(166,74,29,.4);box-shadow:0 14px 34px rgba(20,39,55,.07)}
.icon{width:42px;height:42px;border-radius:7px;background:#f1e7de;color:var(--rust);display:grid;place-items:center;font-size:21px}
h2{margin:18px 0 5px;color:var(--navy);font-size:20px}.card p{margin:0;color:var(--muted)}.link{display:inline-block;margin-top:18px;color:var(--rust);font-size:13px;font-weight:800}
footer{margin-top:48px;padding-top:18px;border-top:1px solid var(--line);color:#899197;font-size:12px}
@media(max-width:640px){main{padding:42px 20px}.grid{grid-template-columns:1fr;gap:12px}.card{padding:21px}}
</style></head><body><header><div class="mark">R</div><div><div class="brand">RIAS CONCEPT</div><div class="sub">Administration</div></div></header>
<main><div class="eyebrow">Private workspace</div><h1>Administration</h1>
<p class="lead">Accès centralisé aux outils internes de pilotage et de suivi de RIAS Concept.</p>
<div class="grid"><a class="card" href="/admin/seo-intelligence/"><div class="icon" aria-hidden="true">↗</div>
<h2>SEO Intelligence</h2><p>Suivi technique du site, visibilité organique, AI visibility et état des intégrations.</p><span class="link">Ouvrir le tableau de bord →</span></a>
</div><footer>RIAS CONCEPT · Espace privé · Données non indexables</footer></main></body></html>`;
  return new Response(html, { status: 200, headers: ADMIN_HEADERS });
}

async function proxySeoDashboard(env: WorkerEnv): Promise<Response> {
  if (!env.SEO_INTELLIGENCE) {
    return jsonResponse({ success: false, code: 'SEO_SERVICE_UNAVAILABLE', error: 'Le service SEO Intelligence n’est pas encore relié.' }, 503);
  }
  const upstream = await env.SEO_INTELLIGENCE.fetch(new Request('https://seo-intelligence.internal/'));
  if (!upstream.ok) {
    return jsonResponse({ success: false, code: 'SEO_DASHBOARD_UNAVAILABLE', error: 'Le tableau de bord SEO est temporairement indisponible.' }, 502);
  }
  let html = await upstream.text();
  const originalFetch = "async function get(path){const response=await fetch(path,";
  if (!html.includes(originalFetch)) {
    return jsonResponse({ success: false, code: 'SEO_DASHBOARD_PROXY_MISMATCH', error: 'La version du tableau de bord SEO ne correspond pas au proxy attendu.' }, 502);
  }
  html = html.replace(originalFetch, "async function get(path){const response=await fetch('/api/admin/seo'+path.replace('/api',''),");
  html = html.replace(
    '<div class="topbar">',
    '<div class="topbar"><a href="/admin/" aria-label="Retour à l’administration" style="color:#A64A1D;font-size:13px;font-weight:800;text-decoration:none">← RIAS Admin</a>'
  );
  html = html.replace('<title>RIAS Concept — SEO Intelligence</title>', '<title>RIAS Concept · Admin · SEO Intelligence</title>');
  const headers = new Headers(ADMIN_HEADERS);
  headers.set('Content-Length', String(new TextEncoder().encode(html).byteLength));
  return new Response(html, { status: 200, headers });
}

async function proxySeoApi(request: Request, url: URL, env: WorkerEnv): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return jsonResponse({ success: false, code: 'METHOD_NOT_ALLOWED', error: 'Méthode non autorisée.' }, 405, { Allow: 'GET, HEAD' });
  }
  if (!env.SEO_INTELLIGENCE) {
    return jsonResponse({ success: false, code: 'SEO_SERVICE_UNAVAILABLE', error: 'Le service SEO Intelligence n’est pas encore relié.' }, 503);
  }
  const suffix = url.pathname.slice('/api/admin/seo'.length);
  const target = new URL(`/api${suffix}${url.search}`, 'https://seo-intelligence.internal');
  const upstream = await env.SEO_INTELLIGENCE.fetch(new Request(target.toString(), {
    method: request.method,
    headers: { Accept: 'application/json' },
  }));
  const headers = new Headers(upstream.headers);
  headers.set('Cache-Control', 'private, no-store, max-age=0');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('X-Content-Type-Options', 'nosniff');
  return new Response(upstream.body, { status: upstream.status, statusText: upstream.statusText, headers });
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    // Enforce HTTPS redirect at Worker level (backup to Cloudflare Always Use HTTPS)
    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/admin' || url.pathname === '/admin/') {
      return adminHomeResponse();
    }

    if (url.pathname === '/admin/seo-intelligence' || url.pathname === '/admin/seo-intelligence/') {
      return proxySeoDashboard(env);
    }

    if (url.pathname.startsWith('/api/admin/seo/')) {
      return proxySeoApi(request, url, env);
    }

    if (url.pathname === '/api/contact/health' && request.method === 'GET') {
      const provider = getConfiguredProvider(env);
      return jsonResponse({ success: true, configured: Boolean(provider), provider: provider || 'none' }, 200);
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

    return withRouteSeo(assetResponse, url.pathname.toLowerCase());
  },
};

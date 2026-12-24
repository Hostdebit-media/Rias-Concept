/**
 * Cloudflare Worker entrypoint for RIAS Concept.
 * Handles /api/contact (POST only, JSON responses, zero-PII logging, Resend or HTTPS webhook)
 * and forwards all non-API traffic to Cloudflare Static Assets (env.ASSETS).
 *
 * NOTE: Not deployed automatically. Keep secrets server-side via `wrangler secret put`:
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL (or LEAD_WEBHOOK_URL).
 */

import { COMPANY } from '../src/data/company';
import { FAQ_GROUPS, SERVICE_FAQS } from '../src/data/faq';
import { GUIDES } from '../src/data/guides';
import { ROUTE_ALIASES } from '../src/data/routes';
import { DEFAULT_SITE_URL, ROUTE_META } from '../src/data/seo-meta';

export interface WorkerEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  LEAD_WEBHOOK_URL?: string;
}

declare class HTMLRewriter {
  on(
    selector: string,
    handlers: {
      element?: (element: {
        setAttribute(name: string, value: string): void;
        setInnerContent(value: string): void;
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

function organizationSchema(siteUrl: string): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: COMPANY.brandName,
    legalName: `${COMPANY.brandName} ${COMPANY.legalForm}`,
    url: `${siteUrl}/`,
    foundingDate: String(COMPANY.foundedYear),
    email: COMPANY.email,
    telephone: COMPANY.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lotissement El Azhar, partie 1-4, rue 3, n°150, 2e étage, appartement n°3, Hay Sidi Moumen',
      postalCode: '20400',
      addressLocality: 'Casablanca',
      addressCountry: 'MA',
    },
    areaServed: { '@type': 'AdministrativeArea', name: 'Casablanca-Settat' },
  };
}

function getRouteJsonLd(path: string, canonical: string, siteUrl: string): Record<string, unknown>[] {
  const meta = ROUTE_META[path as keyof typeof ROUTE_META];
  if (!meta) return [];

  const organization = organizationSchema(siteUrl);
  const graph: Record<string, unknown>[] = [
    organization,
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: COMPANY.brandName,
      inLanguage: 'fr-MA',
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: meta.title,
      description: meta.description,
      inLanguage: 'fr-MA',
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
  ];

  if (path !== '/') {
    const isService =
      path === '/marquage-au-sol-industriel/' ||
      path === '/signaletique-industrielle/' ||
      path === '/plans-circulation-industrielle/';
    const isResourceArticle = path.startsWith('/ressources/') && path !== '/ressources/';
    const items = [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${siteUrl}/` },
      ...(isService
        ? [
            { '@type': 'ListItem', position: 2, name: 'Expertises', item: `${siteUrl}/expertises/` },
            { '@type': 'ListItem', position: 3, name: meta.breadcrumbLabel, item: canonical },
          ]
        : isResourceArticle
          ? [
              { '@type': 'ListItem', position: 2, name: 'Ressources', item: `${siteUrl}/ressources/` },
              { '@type': 'ListItem', position: 3, name: meta.breadcrumbLabel, item: canonical },
            ]
        : [{ '@type': 'ListItem', position: 2, name: meta.breadcrumbLabel, item: canonical }]),
    ];
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items });
  }

  if (path === '/contact/') {
    graph.push({
      '@type': 'ContactPage',
      name: meta.title,
      url: canonical,
      mainEntity: { '@id': `${siteUrl}/#organization` },
    });
  }

  if (
    path === '/marquage-au-sol-industriel/' ||
    path === '/signaletique-industrielle/' ||
    path === '/plans-circulation-industrielle/'
  ) {
    graph.push({
      '@type': 'Service',
      name: meta.h1,
      description: meta.description,
      url: canonical,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: { '@type': 'AdministrativeArea', name: 'Casablanca-Settat' },
      serviceType: meta.primaryKeyword,
    });
    const serviceId =
      path === '/marquage-au-sol-industriel/'
        ? 'marquage'
        : path === '/signaletique-industrielle/'
          ? 'signaletique'
          : 'plans';
    graph.push({
      '@type': 'FAQPage',
      mainEntity: SERVICE_FAQS[serviceId].map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  if (path === '/faq/') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_GROUPS.flatMap((group) =>
        group.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        }))
      ),
    });
  }

  const guide = GUIDES.find((item) => item.route === path);
  if (guide) {
    graph.push({
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: guide.title,
      description: guide.excerpt,
      image: [`${siteUrl}${meta.ogImage || '/images/organisation-industrielle-entrepot-maroc.webp'}`],
      mainEntityOfPage: { '@id': `${canonical}#webpage` },
      articleSection: guide.category,
      inLanguage: 'fr-MA',
      author: { '@id': `${siteUrl}/#organization` },
      publisher: { '@id': `${siteUrl}/#organization` },
    });
  }

  return graph;
}

function withRouteSeo(response: Response, pathname: string): Response {
  const path = pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;
  const meta = ROUTE_META[path as keyof typeof ROUTE_META];
  if (!meta || !(response.headers.get('Content-Type') || '').toLowerCase().includes('text/html')) return response;

  const canonical = `${DEFAULT_SITE_URL}${path}`;
  const image = `${DEFAULT_SITE_URL}${meta.ogImage || '/images/organisation-industrielle-entrepot-maroc.webp'}`;
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': getRouteJsonLd(path, canonical, DEFAULT_SITE_URL),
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
    .on('meta[property="og:title"]', setMeta('content', meta.title))
    .on('meta[property="og:description"]', setMeta('content', meta.description))
    .on('meta[property="og:url"]', setMeta('content', canonical))
    .on('meta[property="og:image"]', setMeta('content', image))
    .on('meta[name="twitter:title"]', setMeta('content', meta.title))
    .on('meta[name="twitter:description"]', setMeta('content', meta.description))
    .on('meta[name="twitter:image"]', setMeta('content', image))
    .on('link[rel="canonical"]', setMeta('href', canonical))
    .on('head', {
      element(element: { append(content: string, options?: { html?: boolean }): void }) {
        element.append(
          `<script id="rias-jsonld" type="application/ld+json">${jsonLd}</script>`,
          { html: true }
        );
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

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    // Enforce HTTPS redirect at Worker level (backup to Cloudflare Always Use HTTPS)
    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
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

    const assetResponse = await env.ASSETS.fetch(request);
    const isHtmlFallback =
      !KNOWN_PAGE_PATHS.has(url.pathname.toLowerCase()) &&
      assetResponse.status === 200 &&
      (assetResponse.headers.get('Content-Type') || '').toLowerCase().includes('text/html');

    if (isHtmlFallback) {
      const headers = new Headers(assetResponse.headers);
      headers.set('Cache-Control', 'no-store');
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(assetResponse.body, { status: 404, statusText: 'Not Found', headers });
    }

    return withRouteSeo(assetResponse, url.pathname.toLowerCase());
  },
};

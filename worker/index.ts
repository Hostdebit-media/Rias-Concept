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
import { handleSeoRequest, handleSeoScheduled } from './seo-intelligence';
import { handleAiSeoRequest } from './ai-seo';

export interface WorkerEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  LEAD_WEBHOOK_URL?: string;
  SEO_DB?: { prepare(query: string): any };
  SEO_SITE_URL?: string;
  AI?: { run(model: string, input: Record<string, unknown>): Promise<unknown> };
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

async function adminDashboardResponse(env: WorkerEnv, pathname = '/admin/'): Promise<Response> {
  if (!env.SEO_DB) {
    return jsonResponse({ success: false, code: 'SEO_DATABASE_UNAVAILABLE', error: 'Le stockage SEO Intelligence est indisponible.' }, 503);
  }
  const seoEnv = { ...env, DB: env.SEO_DB, SITE_URL: env.SEO_SITE_URL || 'https://riasconcept.sarl' };
  const internalPath = pathname.slice('/admin'.length).replace(/\/$/, '') || '/';
  const upstream = await handleSeoRequest(new Request(new URL(internalPath, 'https://seo.internal')), seoEnv);
  if (!upstream.ok) return jsonResponse({ success: false, code: 'SEO_DASHBOARD_UNAVAILABLE', error: 'Le tableau de bord SEO est temporairement indisponible.' }, 502);
  let html = await upstream.text();
  html = html.replace(/(['"])\/api\//g, '$1/api/admin/seo/');
  const aiStyles = ".ai-workspace{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(260px,.75fr);gap:12px}.ai-panel{padding:20px}.ai-question{display:block;width:100%;min-height:145px;padding:13px;border:1px solid var(--line);border-radius:4px;background:var(--paper);color:var(--ink);font-family:inherit;font-size:14px;line-height:1.65;resize:vertical}.ai-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px}.ai-button{min-height:39px;padding:0 16px;border:0;border-radius:3px;background:var(--navy);color:#fff;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer}.ai-button:disabled{opacity:.55;cursor:wait}.ai-status{min-height:22px;margin-top:10px;color:var(--muted);font-size:13px}.ai-status.error{color:var(--red)}.ai-result{margin-top:17px;padding-top:15px;border-top:1px solid var(--line)}.ai-result pre{margin:9px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;color:#344653;font-family:inherit;font-size:14px;line-height:1.75}.ai-history-item{padding:12px 0;border-top:1px solid var(--softline)}.ai-history-question{color:var(--navy);font-weight:700}.ai-history-meta{margin-top:4px;color:#89918f;font-size:12px}.ai-history-answer{margin-top:5px;color:var(--muted);font-size:13px;white-space:pre-wrap;max-height:76px;overflow:hidden}.ai-usage-value{margin-top:4px;color:var(--navy);font:750 23px Manrope,system-ui,sans-serif}.ai-meter{height:7px;margin:9px 0 5px;background:#e8e6df;border-radius:10px;overflow:hidden}.ai-meter span{display:block;width:0;height:100%;background:var(--copper)}.ai-quick{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}.ai-quick button{padding:6px 9px;border:1px solid var(--line);border-radius:3px;background:var(--warm);color:var(--navy);font-size:12px;cursor:pointer}@media(max-width:820px){.ai-workspace{grid-template-columns:1fr}.ai-panel{padding:17px}}";
  const aiSection = "<section class=\"section\" id=\"ai-analyst\"><div class=\"section-head\"><div><h2 class=\"section-title\">AI SEO Analyst</h2><p class=\"section-desc\">An operational assistant connected to RIAS Concept's collected SEO evidence.</p></div><span class=\"badge\" id=\"ai-connection\">Checking AI service…</span></div><div class=\"ai-workspace\"><div><section class=\"panel ai-panel\"><div class=\"panel-label\">Ask the SEO analyst</div><p class=\"section-desc\">Analyse technical health, search performance, AI visibility and data quality. Facts, missing data and hypotheses must remain distinct.</p><div class=\"ai-quick\"><button type=\"button\" data-ai-prompt=\"Analyse the latest technical SEO checks. Identify failures, likely causes and corrective actions.\">Technical priorities</button><button type=\"button\" data-ai-prompt=\"Review available Google Search Console and Analytics evidence. State what can be concluded and which metrics are missing.\">Search performance</button><button type=\"button\" data-ai-prompt=\"Evaluate current AI visibility observations and prompt coverage. Recommend a measurable GEO monitoring plan for Morocco.\">AI visibility</button><button type=\"button\" data-ai-prompt=\"Create a prioritised 30-day SEO action plan based only on RIAS Concept evidence currently stored.\">30-day action plan</button></div><textarea class=\"ai-question\" id=\"ai-question\" maxlength=\"4000\" aria-label=\"Question for AI SEO Analyst\">Review the current SEO health of RIAS Concept. Identify the three highest-priority actions, explain the evidence behind each, and state which metrics are missing.</textarea><div class=\"ai-actions\"><button class=\"ai-button\" id=\"ai-run\" type=\"button\">Run analysis</button><span class=\"hint\">French or English · max 4,000 characters</span></div><div class=\"ai-status\" id=\"ai-message\" role=\"status\" aria-live=\"polite\"></div><div class=\"ai-result\" id=\"ai-result\" hidden><div class=\"panel-label\">Analysis result</div><pre id=\"ai-answer\"></pre></div></section><section class=\"panel ai-panel\" style=\"margin-top:12px\"><div class=\"panel-label\">Analysis history</div><p class=\"section-desc\">Recent AI reports saved in SEO D1.</p><div id=\"ai-history\"><div class=\"panel-empty\">Loading history…</div></div></section></div><aside class=\"panel status-panel\"><div class=\"status-title\">AI service &amp; usage</div><div class=\"status-list\"><div class=\"status-row\"><span class=\"status-name\">Provider</span><span class=\"status-value\">Cloudflare Workers AI</span></div><div class=\"status-row\"><span class=\"status-name\">Model</span><span class=\"status-value\" id=\"ai-model\">—</span></div><div class=\"status-row\"><span class=\"status-name\">Connection</span><span class=\"status-value\" id=\"ai-state\">Checking…</span></div></div><div class=\"section\" style=\"margin-top:17px\"><div class=\"metric-label\">Evidence readiness</div><div class=\"status-list\"><div class=\"status-row\"><span class=\"status-name\">Monitoring runs</span><span class=\"status-value\" id=\"ai-monitoring-count\">—</span></div><div class=\"status-row\"><span class=\"status-name\">Technical checks</span><span class=\"status-value\" id=\"ai-technical-count\">—</span></div><div class=\"status-row\"><span class=\"status-name\">Search data snapshots</span><span class=\"status-value\" id=\"ai-search-count\">—</span></div><div class=\"status-row\"><span class=\"status-name\">AI visibility observations</span><span class=\"status-value\" id=\"ai-visibility-count\">—</span></div><div class=\"status-row\"><span class=\"status-name\">GSC / GA4</span><span class=\"status-value\" id=\"ai-source-states\">—</span></div><div class=\"status-row\"><span class=\"status-name\">Failed analyses</span><span class=\"status-value\" id=\"ai-failure-count\">—</span></div></div></div><div class=\"section\" style=\"margin-top:17px\"><div class=\"metric-label\">Estimated Neurons today</div><div class=\"ai-usage-value\" id=\"ai-neurons\">—</div><div class=\"ai-meter\"><span id=\"ai-meter\"></span></div><div class=\"metric-note\" id=\"ai-neurons-note\">Usage estimate · UTC</div></div><div class=\"section\" style=\"margin-top:17px\"><div class=\"metric-label\">Requests today</div><div class=\"ai-usage-value\" id=\"ai-requests\">—</div><div class=\"metric-note\" id=\"ai-requests-note\">Application safety limit</div></div><div class=\"note\">Usage figures are application-side estimates. Cloudflare's dashboard remains authoritative for actual Neuron consumption.</div><div class=\"note\">Evidence: monitoring runs, technical checks, integration status, GSC/GA4 snapshots and AI visibility observations. Missing sources are disclosed; no SEO metrics are invented.</div></aside></div></section>";
  const aiScript = "<script>(()=>{const el=id=>document.getElementById(id);const req=async(path,options={})=>{const r=await fetch(path,{cache:'no-store',credentials:'same-origin',...options});const d=await r.json();if(!r.ok)throw Error(d.error||('HTTP '+r.status));return d};const message=(s,e=false)=>{el('ai-message').textContent=s;el('ai-message').className='ai-status'+(e?' error':'')};const history=items=>{const root=el('ai-history');root.replaceChildren();if(!items.length){root.textContent='No AI analyses recorded yet.';return}for(const x of items){const a=document.createElement('article');a.className='ai-history-item';const q=document.createElement('div');q.className='ai-history-question';q.textContent=x.question||'Analysis';const meta=document.createElement('div');meta.className='ai-history-meta';meta.textContent=(x.created_at?new Date(x.created_at).toLocaleString():'Date unavailable')+' · '+(x.model||'Cloudflare AI')+' · '+(x.status==='failed'?'FAILED · '+(x.error_code||'Unknown error'):'SUCCESS · est. '+(x.estimated_neurons??'—')+' Neurons');const answer=document.createElement('div');answer.className='ai-history-answer';answer.textContent=x.status==='failed'?'This analysis failed. Diagnostic code: '+(x.error_code||'Unknown'):(x.answer||'');a.append(q,meta,answer);root.append(a)}};async function refresh(){try{const d=await req('/api/admin/seo/ai/status'),u=d.usage||{};el('ai-kpi').textContent=d.available?'Ready':'Unavailable';el('ai-kpi-note').textContent=d.available?'Cloudflare Workers AI is available':'Workers AI binding unavailable';el('ai-connection').textContent=d.available?'AI connected':'AI binding unavailable';el('ai-connection').className='badge '+(d.available?'ok':'warn');el('ai-model').textContent=d.model||'—';el('ai-state').textContent=d.available?'Binding present':'Binding unavailable';const h=d.dataHealth||{};const t=d.totals||{};el('ai-monitoring-count').textContent=h.monitoringRuns??0;el('ai-technical-count').textContent=h.technicalChecks??0;el('ai-search-count').textContent=h.searchSnapshots??0;el('ai-visibility-count').textContent=h.visibilityObservations??0;el('ai-source-states').textContent='GSC: '+(h.gscState||'unknown')+' · GA4: '+(h.ga4State||'unknown');el('ai-failure-count').textContent=t.failed??0;el('ai-neurons').textContent=(u.estimatedNeurons??0)+' / '+(u.estimatedNeuronLimit??'—');el('ai-requests').textContent=(u.requests??0)+' / '+(u.requestLimit??'—');el('ai-meter').style.width=Math.min(100,100*(u.estimatedNeurons||0)/Math.max(1,u.estimatedNeuronLimit||1))+'%';el('ai-neurons-note').textContent=(u.remainingEstimatedNeurons??'—')+' estimated remaining · UTC '+(u.dateUtc||'');el('ai-requests-note').textContent=Math.max(0,(u.requestLimit||0)-(u.requests||0))+' requests remaining';history(d.recent||[])}catch(e){el('ai-kpi').textContent='Unknown';el('ai-kpi-note').textContent='Could not verify AI service status';el('ai-connection').textContent='Status unavailable';el('ai-connection').className='badge warn';el('ai-state').textContent='Unavailable';message(e.message,true)}}el('ai-run').addEventListener('click',async()=>{const question=el('ai-question').value.trim();if(question.length<8){message('Enter a more specific question (at least 8 characters).',true);return}const b=el('ai-run');b.disabled=true;b.textContent='Analysing…';el('ai-result').hidden=true;message('Collecting SEO evidence and running the analysis…');try{const d=await req('/api/admin/seo/ai/analyze',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({question})});el('ai-answer').textContent=d.answer||'No analysis returned.';el('ai-result').hidden=false;message('Completed · '+(d.usage?.estimatedNeurons??'—')+' estimated Neurons · '+(d.usage?.latencyMs??'—')+' ms');await refresh()}catch(e){message(e.message,true)}finally{b.disabled=false;b.textContent='Run analysis'}});document.querySelectorAll('[data-ai-prompt]').forEach(b=>b.addEventListener('click',()=>{el('ai-question').value=b.getAttribute('data-ai-prompt')||'';el('ai-question').focus()}));el('refresh').addEventListener('click',refresh);refresh()})();</script>";
  html = html.replace('</style>', aiStyles + '</style>');
  html = html.replace('<section class="section" id="activity">', aiSection + '<section class="section" id="activity">');
  html = html.replace('</body>', aiScript + '</body>');
  return new Response(html, { status: 200, headers: new Headers(ADMIN_HEADERS) });
}

async function handleAdminSeoApi(request: Request, url: URL, env: WorkerEnv): Promise<Response> {
  if (!env.SEO_DB) return jsonResponse({ success: false, code: 'SEO_DATABASE_UNAVAILABLE', error: 'Le stockage SEO Intelligence est indisponible.' }, 503);
  const suffix = url.pathname.slice('/api/admin/seo'.length);
  const target = new URL(`/api${suffix}${url.search}`, 'https://seo.internal');
  const seoEnv = { ...env, DB: env.SEO_DB, SITE_URL: env.SEO_SITE_URL || 'https://riasconcept.sarl' };
  const upstream = await handleSeoRequest(new Request(target.toString(), { method: request.method, headers: { Accept: 'application/json' } }), seoEnv);
  const headers = new Headers(upstream.headers);
  headers.set('Cache-Control', 'private, no-store, max-age=0');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'no-referrer');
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

    if (url.pathname === '/admin/ai' || url.pathname === '/admin/ai/') return Response.redirect(new URL('/admin/ai-analyst/', url.origin).toString(), 301);
    if (url.pathname === '/admin') return Response.redirect(new URL('/admin/', url.origin).toString(), 301);
    const adminFeatureMatch = url.pathname.match(/^\/admin\/(search|technical|visibility|ai-analyst|activity|integrations|prompts)(\/)?$/);
    if (url.pathname === '/admin/' || url.pathname === '/admin/seo-intelligence' || url.pathname === '/admin/seo-intelligence/' || adminFeatureMatch) {
      if (url.pathname === '/admin/seo-intelligence' || url.pathname === '/admin/seo-intelligence/') {
        return Response.redirect(new URL('/admin/', url.origin).toString(), 301);
      }
      if (adminFeatureMatch && !adminFeatureMatch[2]) {
        return Response.redirect(new URL(url.pathname + '/', url.origin).toString(), 301);
      }
      return adminDashboardResponse(env, url.pathname);
    }
    if (url.pathname.startsWith('/api/admin/seo/ai/')) return handleAiSeoRequest(request, url, env);
    if (url.pathname.startsWith('/api/admin/seo/')) return handleAdminSeoApi(request, url, env);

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

  async scheduled(controller: { cron?: string }, env: WorkerEnv): Promise<void> {
    if (!env.SEO_DB) {
      console.error('SEO Intelligence scheduled run skipped: SEO_DB binding is unavailable.');
      return;
    }
    await handleSeoScheduled(controller, {
      ...env,
      DB: env.SEO_DB,
      SITE_URL: env.SEO_SITE_URL || 'https://riasconcept.sarl',
    });
  },
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { ROUTE_META } from './src/data/seo-meta';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const ipRequests = new Map<string, number[]>();

const ALLOWED_SERVICES = new Set(['marquage', 'signaletique', 'plans', 'global', 'autre']);
const EMAIL_REGEX = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
type ContactProvider = 'resend' | 'webhook';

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
  // Remove control characters except standard newlines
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
  // Occasional cleanup to prevent unbounded growth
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

function getConfiguredProvider(): ContactProvider | null {
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  const toEmail = (process.env.CONTACT_TO_EMAIL || '').trim();
  const fromEmail = (process.env.CONTACT_FROM_EMAIL || '').trim();
  if (resendKey && EMAIL_REGEX.test(toEmail) && EMAIL_REGEX.test(fromEmail)) return 'resend';

  const webhookUrl = (process.env.LEAD_WEBHOOK_URL || '').trim();
  if (webhookUrl && isSafeWebhookUrl(webhookUrl)) return 'webhook';
  return null;
}

async function deliverLead(payload: {
  name: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  message: string;
}): Promise<{ delivered: boolean; provider?: string; notConfigured?: boolean }> {
  const provider = getConfiguredProvider();
  if (!provider) return { delivered: false, notConfigured: true };

  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  const toEmail = (process.env.CONTACT_TO_EMAIL || '').trim();
  const fromEmail = (process.env.CONTACT_FROM_EMAIL || '').trim();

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

  const webhookUrl = (process.env.LEAD_WEBHOOK_URL || '').trim();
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

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
    res.setHeader('X-DNS-Prefetch-Options', 'off');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader(
      'Content-Security-Policy-Report-Only',
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
    );
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  // Handle oversized JSON payloads and malformed JSON cleanly
  app.use((err: { status?: number; type?: string }, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err?.type === 'entity.too.large' || err?.status === 413) {
      return res.status(413).json({
        success: false,
        code: 'PAYLOAD_TOO_LARGE',
        error: 'Le message envoyé dépasse la taille maximale autorisée.',
      });
    }
    if (err?.status === 400) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_BODY',
        error: 'Requête JSON invalide.',
      });
    }
    next(err);
  });

  app.get('/api/contact/health', (_req, res) => {
    const provider = getConfiguredProvider();
    return res.status(200).json({ success: true, configured: Boolean(provider), provider: provider || 'none' });
  });

  // Non-POST methods on /api/contact return real 405 JSON instead of SPA HTML
  app.all('/api/contact', (req, res, next) => {
    if (req.method === 'POST') return next();
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      success: false,
      code: 'METHOD_NOT_ALLOWED',
      error: 'Méthode non autorisée. Utilisez POST pour soumettre le formulaire.',
    });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      return res.status(429).json({
        success: false,
        code: 'RATE_LIMITED',
        error: 'Trop de tentatives récentes. Merci de patienter quelques minutes ou de nous joindre par téléphone.',
      });
    }

    if (!req.body || typeof req.body !== 'object') {
      return res.status(400).json({
        success: false,
        code: 'INVALID_BODY',
        error: 'Requête invalide.',
      });
    }

    // Silent drop for honeypot bots (supports both website_url and honeypot field names)
    const honeypotVal =
      typeof req.body.website_url === 'string' && req.body.website_url.trim().length > 0
        ? req.body.website_url
        : typeof req.body.honeypot === 'string' && req.body.honeypot.trim().length > 0
          ? req.body.honeypot
          : '';
    if (honeypotVal) {
      return res.status(200).json({
        success: true,
        accepted: false,
        message: 'Demande traitée.',
      });
    }

    const name = sanitizeSingleLine(req.body.name, 120);
    const company = sanitizeSingleLine(req.body.company, 140);
    const role = sanitizeSingleLine(req.body.role, 120);
    const email = sanitizeSingleLine(req.body.email, 254).toLowerCase();
    const phone = sanitizeSingleLine(req.body.phone, 40);
    const city = sanitizeSingleLine(req.body.city, 100);
    const rawService = sanitizeSingleLine(req.body.service, 120);
    const service = normalizeService(rawService);
    const message = sanitizeText(req.body.message, 2500);
    const consent = req.body.consent === true;

    if (!name || !company || !email) {
      return res.status(400).json({
        success: false,
        code: 'MISSING_FIELDS',
        error: 'Veuillez renseigner les champs obligatoires : nom, société et e-mail professionnel.',
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_EMAIL',
        error: 'Veuillez saisir une adresse e-mail professionnelle valide.',
      });
    }

    if (!consent) {
      return res.status(400).json({
        success: false,
        code: 'MISSING_CONSENT',
        error: 'Veuillez accepter le traitement de vos données pour répondre à votre demande.',
      });
    }

    try {
      const outcome = await deliverLead({ name, company, role, email, phone, city, service, message });

      // Log strictly non-PII operational metadata
      console.log('[contact_api]', {
        service,
        status: outcome.notConfigured ? 'not_configured' : outcome.delivered ? 'delivered' : 'failed',
        provider: outcome.provider || 'none',
        at: new Date().toISOString(),
      });

      if (outcome.notConfigured) {
        return res.status(503).json({
          success: false,
          code: 'DELIVERY_NOT_CONFIGURED',
          error:
            "Le service d'envoi automatique du formulaire n'est pas encore configuré. Merci d'utiliser l'e-mail, le téléphone ou WhatsApp ci-dessous pour transmettre votre demande.",
        });
      }

      if (!outcome.delivered) {
        return res.status(502).json({
          success: false,
          code: 'DELIVERY_FAILED',
          error:
            "L'envoi automatique n'a pas abouti pour le moment. Merci de réessayer ou de nous contacter directement par e-mail ou téléphone.",
        });
      }

      return res.status(200).json({
        success: true,
        accepted: true,
        message: 'Votre demande a bien été transmise à RIAS Concept.',
      });
    } catch {
      console.log('[contact_api]', {
        service,
        status: 'error',
        at: new Date().toISOString(),
      });
      return res.status(502).json({
        success: false,
        code: 'DELIVERY_ERROR',
        error:
          "Une erreur technique est survenue lors de l'envoi. Merci de réessayer ou d'utiliser nos coordonnées directes.",
      });
    }
  });

  // Unknown API routes return real 404 JSON
  app.use('/api', (_req, res) => {
    res.status(404).json({ success: false, code: 'NOT_FOUND', error: 'Endpoint introuvable.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.get('/404.html', (_req, res) => {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      return res.status(404).sendFile(path.resolve(distPath, '404.html'));
    });
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      const normalizedPath = req.path === '/' ? '/' : req.path.endsWith('/') ? req.path : `${req.path}/`;
      if (!Object.prototype.hasOwnProperty.call(ROUTE_META, normalizedPath)) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        return res.status(404).sendFile(path.resolve(distPath, '404.html'));
      }
      if (req.path !== normalizedPath) {
        return res.redirect(301, `${normalizedPath}${req.url.slice(req.path.length)}`);
      }
      return res.sendFile(path.join(distPath, normalizedPath.slice(1), 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RIAS Concept server listening on port ${PORT}`);
  });
}

startServer();

/**
 * Local development server.
 *
 * Production traffic is handled by Cloudflare Workers (worker/index.ts).
 * This server reuses the same contact handler; it does not duplicate validation,
 * Turnstile verification, or Resend delivery logic.
 *
 * The raw request body is forwarded untouched so that status codes and
 * error payloads in local development match production exactly (the worker
 * enforces Content-Type, the 32 KB streaming limit, and JSON shape itself).
 */
import 'dotenv/config';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { handleContactRequest, isResendConfigured, type WorkerEnv } from './worker/index';

const app = express();
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '0.0.0.0';

const env: WorkerEnv = {
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
  CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
  CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
};

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((_request, response, next) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/api/contact/health', (_request, response) => {
  const configured = isResendConfigured(env);
  return response
    .status(200)
    .json({ success: true, configured, provider: configured ? 'resend' : 'none' });
});

// Parse the body as raw bytes (capped) and rebuild a Fetch Request, so the
// shared worker handler sees exactly what Cloudflare would see.
app.post(
  '/api/contact',
  express.raw({ type: '*/*', limit: '32kb' }),
  async (request, response, next) => {
    try {
      const rawBody = Buffer.isBuffer(request.body) ? request.body : Buffer.alloc(0);
      const forwarded = new Request('https://riasconcept.sarl/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': request.headers['content-type'] || 'application/json',
          'CF-Connecting-IP': request.ip || 'unknown',
          ...(rawBody.byteLength > 0 ? { 'Content-Length': String(rawBody.byteLength) } : {}),
        },
        body: rawBody.byteLength > 0 ? new Uint8Array(rawBody) : undefined,
      });
      const result = await handleContactRequest(forwarded, env);
      result.headers.forEach((value, name) => response.setHeader(name, value));
      return response.status(result.status).send(Buffer.from(await result.arrayBuffer()));
    } catch (error) {
      return next(error);
    }
  },
);

app.all('/api/contact', (_request, response) => {
  response.setHeader('Allow', 'POST');
  return response.status(405).json({
    success: false,
    code: 'METHOD_NOT_ALLOWED',
    error: 'Méthode non autorisée. Utilisez POST pour soumettre le formulaire.',
  });
});

app.use('/api', (_request, response) => {
  return response.status(404).json({
    success: false,
    code: 'NOT_FOUND',
    error: 'Endpoint introuvable.',
  });
});

// Body-parser failures (only reachable if the raw parser cap is hit before
// the worker handler runs) must use the same payload shape as production.
app.use(
  (
    error: { status?: number; type?: string },
    _request: express.Request,
    response: express.Response,
    next: express.NextFunction,
  ) => {
    if (error?.type === 'entity.too.large' || error?.status === 413) {
      return response.status(413).json({
        success: false,
        code: 'PAYLOAD_TOO_LARGE',
        error: 'Le message envoyé dépasse la taille maximale autorisée.',
      });
    }
    if (error?.status === 400) {
      return response.status(400).json({
        success: false,
        code: 'INVALID_BODY',
        error: 'Requête JSON invalide.',
      });
    }
    return next(error);
  },
);

const vite = await createViteServer({
  server: { middlewareMode: true },
  appType: 'spa',
});

app.use(vite.middlewares);

app.listen(port, host, () => {
  console.log(`RIAS Concept development server listening at http://${host}:${port}`);
});

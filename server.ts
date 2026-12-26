/**
 * Local development server.
 *
 * Production traffic is handled by Cloudflare Workers (worker/index.ts).
 * This server reuses the same contact handler; it does not duplicate validation,
 * Turnstile verification, or Resend delivery logic.
 */
import 'dotenv/config';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { handleContactRequest, isResendConfigured, type WorkerEnv } from './worker/index';

const app = express();
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';

const env: WorkerEnv = {
  ASSETS: {
    fetch: async () => new Response('Static assets are served by Vite in local development.', { status: 404 }),
  },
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
  response.setHeader('X-Frame-Options', 'DENY');
  next();
});

app.use(express.json({ limit: '32kb' }));

app.use((error: { status?: number; type?: string }, _request: express.Request, response: express.Response, next: express.NextFunction) => {
  if (error?.type === 'entity.too.large' || error?.status === 413) {
    return response.status(413).json({ success: false, code: 'PAYLOAD_TOO_LARGE' });
  }
  if (error?.status === 400) {
    return response.status(400).json({ success: false, code: 'INVALID_BODY' });
  }
  return next(error);
});

app.get('/api/contact/health', (_request, response) => {
  const configured = isResendConfigured(env);
  return response.status(200).json({ success: true, configured, provider: configured ? 'resend' : 'none' });
});

app.post('/api/contact', async (request, response, next) => {
  try {
    const forwarded = new Request('https://riasconcept.sarl/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'CF-Connecting-IP': request.ip || 'unknown',
      },
      body: JSON.stringify(request.body ?? {}),
    });
    const result = await handleContactRequest(forwarded, env);
    result.headers.forEach((value, name) => response.setHeader(name, value));
    return response.status(result.status).send(Buffer.from(await result.arrayBuffer()));
  } catch (error) {
    return next(error);
  }
});

app.all('/api/contact', (_request, response) => {
  response.setHeader('Allow', 'POST');
  return response.status(405).json({ success: false, code: 'METHOD_NOT_ALLOWED' });
});

app.use('/api', (_request, response) => {
  return response.status(404).json({ success: false, code: 'NOT_FOUND' });
});

const vite = await createViteServer({
  server: { middlewareMode: true },
  appType: 'spa',
});

app.use(vite.middlewares);

app.listen(port, host, () => {
  console.log(`RIAS Concept development server listening at http://${host}:${port}`);
});

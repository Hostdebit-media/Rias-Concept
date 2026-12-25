import assert from 'node:assert/strict';
import worker from '../worker/index.ts';

let writes = 0;
const promptRows = [{ id: 1, prompt: 'Test prompt', locale: 'fr-MA', topic: 'test', active: 1, created_at: '2026-12-25' }];
const db = {
  prepare(sql) {
    const statement = {
      bind() { return statement; },
      async all() {
        if (sql.includes('FROM geo_prompts')) return { results: promptRows };
        if (sql.includes('FROM ai_provider_registry')) return { results: [{ provider: 'gemini', display_name: 'Google Gemini API', status: 'awaiting_api_key' }] };
        if (sql.includes('FROM integration_registry')) return { results: [] };
        return { results: [] };
      },
      async first() { return { total: 1, active: 1 }; },
      async run() { writes += 1; return { success: true }; },
    };
    return statement;
  },
};
const env = { ASSETS: { fetch: async () => new Response('asset') }, SEO_DB: db, SEO_SITE_URL: 'https://rias.hdmd.workers.dev' };

const home = await worker.fetch(new Request('https://rias.hdmd.workers.dev/admin/'), env);
assert.equal(home.status, 200);
assert.match(home.headers.get('cache-control'), /no-store/);
assert.match(home.headers.get('x-robots-tag'), /noindex/);
const html = await home.text();
assert.match(html, /SEO Intelligence/);
assert.match(html, /\/api\/admin\/seo\/status/);
assert.doesNotMatch(html, /href=["']\/admin\/seo-intelligence/);

const status = await worker.fetch(new Request('https://rias.hdmd.workers.dev/api/admin/seo/status'), env);
assert.equal(status.status, 200);
const statusBody = await status.json();
assert.equal(statusBody.service, 'rias-concept-seo-intelligence');
assert.ok(Array.isArray(statusBody.latest_runs));

const prompts = await worker.fetch(new Request('https://rias.hdmd.workers.dev/api/admin/seo/geo/prompts?locale=fr-MA'), env);
assert.equal(prompts.status, 200);
assert.equal((await prompts.json()).prompts.length, 1);

const oldRoute = await worker.fetch(new Request('https://rias.hdmd.workers.dev/admin/seo-intelligence/'), env);
assert.equal(oldRoute.status, 301);
assert.equal(new URL(oldRoute.headers.get('location')).pathname, '/admin/');

const missingDb = await worker.fetch(new Request('https://rias.hdmd.workers.dev/admin/'), { ASSETS: env.ASSETS });
assert.equal(missingDb.status, 503);

const originalFetch = globalThis.fetch;
globalThis.fetch = async () => new Response('ok', { status: 200 });
try {
  await worker.scheduled({ cron: '0 8 * * *' }, env);
} finally {
  globalThis.fetch = originalFetch;
}
assert.equal(writes, 5, 'scheduled monitoring should write a run, three checks, and a completion update');

console.log('Integrated RIAS admin, SEO API, redirects and scheduled monitoring tests passed.');

import assert from 'node:assert/strict';
import worker from '../worker/index.ts';

const calls = [];
const seoBinding = {
  async fetch(request) {
    const url = new URL(request.url);
    calls.push({ pathname: url.pathname, search: url.search });
    if (url.pathname === '/') {
      return new Response('<title>RIAS Concept — SEO Intelligence</title><div class="topbar"></div><script>async function get(path){const response=await fetch(path,{cache:"no-store"});return response.json()}const x=get("/api/status");</script>', {
        headers: { 'content-type': 'text/html; charset=utf-8' },
      });
    }
    return Response.json({ ok: true, path: url.pathname, search: url.search });
  },
};

const env = {
  ASSETS: { fetch: async () => new Response('asset') },
  SEO_INTELLIGENCE: seoBinding,
};

const home = await worker.fetch(new Request('https://rias.hdmd.workers.dev/admin/'), env);
assert.equal(home.status, 200);
assert.match(await home.text(), /Administration/);
assert.match(home.headers.get('cache-control'), /no-store/);

const dashboard = await worker.fetch(new Request('https://rias.hdmd.workers.dev/admin/seo-intelligence/'), env);
assert.equal(dashboard.status, 200);
const dashboardHtml = await dashboard.text();
assert.match(dashboardHtml, /\/api\/admin\/seo/);
assert.match(dashboardHtml, /RIAS Admin/);
assert.equal(calls[0].pathname, '/');

const api = await worker.fetch(new Request('https://rias.hdmd.workers.dev/api/admin/seo/geo/prompts?locale=fr-MA'), env);
assert.equal(api.status, 200);
assert.deepEqual(await api.json(), { ok: true, path: '/api/geo/prompts', search: '?locale=fr-MA' });
assert.deepEqual(calls[1], { pathname: '/api/geo/prompts', search: '?locale=fr-MA' });

const unavailable = await worker.fetch(new Request('https://rias.hdmd.workers.dev/admin/seo-intelligence/'), {
  ASSETS: env.ASSETS,
});
assert.equal(unavailable.status, 503);

console.log('RIAS admin / SEO proxy tests passed.');

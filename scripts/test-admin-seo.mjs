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
        if (sql.includes('FROM integration_registry')) return { results: [] };
        if (sql.includes('FROM monitor_runs')) return { results: [{ id: 'run-1', started_at: '2026-12-25T10:00:00.000Z', occurred_at: '2026-12-25T10:00:00.000Z', status: 'success', trigger_source: 'scheduled', source: 'scheduled', error_summary: null, summary: 'Monitoring run completed' }] };
        if (sql.includes('FROM ai_seo_analyses')) return { results: [{ id: 'analysis-1', request_id: 'analysis-1', created_at: '2026-12-25T11:00:00.000Z', occurred_at: '2026-12-25T11:00:00.000Z', status: 'success', model: 'test-model', source: 'test-model', question: 'Review technical SEO', summary: 'Review technical SEO', answer: 'Test analysis', estimated_neurons: 10 }] };
        if (sql.includes('FROM geo_observations')) return { results: [{ id: 1, occurred_at: '2026-12-25T12:00:00.000Z', observed_at: '2026-12-25T12:00:00.000Z', status: 'observed', provider: 'gemini', source: 'gemini', summary: 'Brand mentioned in observation', brand_mentioned: 1, observations: 1, latest_observation: '2026-12-25T12:00:00.000Z' }] };
        return { results: [] };
      },
      async first() { return { total: 1, active: 1 }; },
      async run() { writes += 1; return { success: true }; },
    };
    return statement;
  },
};
const env = { ASSETS: { fetch: async () => new Response('asset') }, SEO_DB: db, SEO_SITE_URL: 'https://riasconcept.sarl' };

const home = await worker.fetch(new Request('https://riasconcept.sarl/admin/'), env);
assert.equal(home.status, 200);
assert.match(home.headers.get('cache-control'), /no-store/);
assert.match(home.headers.get('x-robots-tag'), /noindex/);
const html = await home.text();
assert.match(html, /SEO Intelligence/);
assert.match(html, /id="ai-analyst"/);
assert.match(html, /href="#ai-analyst"/);
assert.match(html, /AI SEO Analyst/);
assert.match(html, /id="ai-kpi"/);
assert.doesNotMatch(html, /AI API spend|\$0\.00|Google Gemini API|OpenAI API|Anthropic API|Perplexity API/);
assert.match(html, /Prompt Library/);
assert.match(html, /Integrations/);
assert.match(html, /Historical connection changes are not yet stored/);
assert.match(html, /SEO Intelligence navigation/);
assert.match(html, /Workspace Settings/);
const navOrder = ['#overview', '#search', '#technical', '#visibility', '#ai-analyst', '#activity', '#integrations', '#prompts'];
const navPositions = navOrder.map((href) => html.indexOf('href="' + href + '"'));
assert.ok(navPositions.every((position) => position >= 0), 'all eight navigation destinations must exist');
assert.ok(navPositions.every((position, index) => index === 0 || position > navPositions[index - 1]), 'navigation must follow the approved operational and settings chronology');
const sectionOrder = ['id="overview"', 'id="search"', 'id="technical"', 'id="visibility"', 'id="ai-analyst"', 'id="activity"', 'id="integrations"', 'id="prompts"'];
const sectionPositions = sectionOrder.map((marker) => html.indexOf(marker));
assert.ok(sectionPositions.every((position) => position >= 0), 'all dashboard sections must exist');
assert.ok(sectionPositions.every((position, index) => index === 0 || position > sectionPositions[index - 1]), 'dashboard content must follow the approved module chronology');
assert.ok(html.includes('/api/admin/seo/ai/status'));
assert.ok(html.includes('/api/admin/seo/ai/analyze'));
assert.ok(html.includes('/api/admin/seo/ai/test'));
assert.match(html, /Test Cloudflare AI/);
assert.doesNotMatch(html, /ai_provider_registry|Google Gemini API|OpenAI API|Anthropic API|Perplexity API/);

const aiPage = await worker.fetch(new Request('https://riasconcept.sarl/admin/ai/'), env);
assert.equal(aiPage.status, 301);
assert.equal(new URL(aiPage.headers.get('location')).hash, '#ai-analyst');

const activity = await worker.fetch(new Request('https://riasconcept.sarl/api/admin/seo/activity'), env);
assert.equal(activity.status, 200);
const activityBody = await activity.json();
assert.ok(Array.isArray(activityBody.events));
assert.equal(activityBody.events.length, 3);
assert.deepEqual(activityBody.events.map((event) => event.category), ['AI visibility', 'AI analysis', 'Monitoring']);
assert.equal(activityBody.coverage.integration_history, false);

const aiStatus = await worker.fetch(new Request('https://riasconcept.sarl/api/admin/seo/ai/status'), env);
assert.equal(aiStatus.status, 200);
const aiStatusBody = await aiStatus.json();
assert.equal(aiStatusBody.available, false);
assert.equal(aiStatusBody.model, '@cf/zai-org/glm-4.7-flash');
assert.equal(aiStatusBody.available, false);
assert.equal(aiStatusBody.success, true);

const legacyProviders = await worker.fetch(new Request('https://riasconcept.sarl/api/admin/seo/geo/providers'), env);
assert.equal(legacyProviders.status, 410);
assert.match(html, /\/api\/admin\/seo\/status/);
assert.doesNotMatch(html, /href=["']\/admin\/seo-intelligence/);


const aiEnv = { ...env, AI: { run: async (model, input) => ({ response: 'READY', usage: { prompt_tokens: 10, completion_tokens: 1 } }) } };
const aiTestResponse = await worker.fetch(new Request('https://riasconcept.sarl/api/admin/seo/ai/test', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }), aiEnv);
assert.equal(aiTestResponse.status, 200);
const aiTestBody = await aiTestResponse.json();
assert.equal(aiTestBody.success, true);
assert.equal(aiTestBody.test, 'passed');
assert.equal(aiTestBody.provider, 'Cloudflare Workers AI');
assert.equal(aiTestBody.model, '@cf/zai-org/glm-4.7-flash');

const status = await worker.fetch(new Request('https://riasconcept.sarl/api/admin/seo/status'), env);
assert.equal(status.status, 200);
const statusBody = await status.json();
assert.equal(statusBody.service, 'rias-concept-seo-intelligence');
assert.equal(statusBody.cloudflare_ai.binding_available, false);
const statusWithAi = await worker.fetch(new Request('https://riasconcept.sarl/api/admin/seo/status'), aiEnv);
assert.equal((await statusWithAi.json()).cloudflare_ai.binding_available, true);
assert.ok(Array.isArray(statusBody.latest_runs));

const prompts = await worker.fetch(new Request('https://riasconcept.sarl/api/admin/seo/geo/prompts?locale=fr-MA'), env);
assert.equal(prompts.status, 200);
assert.equal((await prompts.json()).prompts.length, 1);

const oldRoute = await worker.fetch(new Request('https://riasconcept.sarl/admin/seo-intelligence/'), env);
assert.equal(oldRoute.status, 301);
assert.equal(new URL(oldRoute.headers.get('location')).pathname, '/admin/');

const missingDb = await worker.fetch(new Request('https://riasconcept.sarl/admin/'), { ASSETS: env.ASSETS });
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

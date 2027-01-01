import { readFile } from 'node:fs/promises';

const baseUrl = (process.env.CLOUDFLARE_TEST_BASE_URL || 'http://127.0.0.1:8787').replace(/\/$/, '');
const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(https:\/\/riasconcept\.sarl\/[^<]*)<\/loc>/g)].map((match) => new URL(match[1]));

if (urls.length !== 17) {
  throw new Error(`Expected 17 canonical sitemap URLs, found ${urls.length}.`);
}

async function expectStatus(path, expectedStatus, label) {
  const response = await fetch(`${baseUrl}${path}`, { redirect: 'manual', headers: { Host: 'riasconcept.sarl' }, signal: AbortSignal.timeout(15000) });
  if (response.status !== expectedStatus) {
    const body = (await response.text()).slice(0, 300);
    throw new Error(`${label}: expected HTTP ${expectedStatus}, received ${response.status}. Location: ${response.headers.get('location') || '(none)'}. Body: ${body}`);
  }
  console.log(`PASS HTTP ${response.status} ${path}`);
}

for (const url of urls) {
  await expectStatus(`${url.pathname}${url.search}`, 200, 'Canonical route');
}

const unknownPath = '/__cloudflare-routing-probe-that-must-404__/';
await expectStatus(unknownPath, 404, 'Unknown route');

console.log(`Cloudflare routing smoke test passed: ${urls.length} canonical URLs return 200; unknown URL returns 404.`);

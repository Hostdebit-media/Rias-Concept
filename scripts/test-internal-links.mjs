import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const dist = path.join(root, 'dist');
const args = new Map(process.argv.slice(2).map((arg) => {
  const parts = arg.replace(/^--/u, '').split('=');
  return [parts[0], parts.slice(1).join('=') || true];
}));
const baseUrl = new URL(String(args.get('base-url') || 'https://riasconcept.sarl'));
const live = args.has('base-url');
const checkExternal = args.has('check-external');
const failures = [];
const warnings = [];
const stats = { pages: 0, links: 0, internal: 0, assets: 0, fragments: 0, external: 0, redirects: 0 };
const routesText = fs.readFileSync(path.join(root, 'src/data/routes.ts'), 'utf8');
const routeBlock = routesText.match(/export type CanonicalRoute =([\s\S]*?);/u)?.[1] || '';
const routes = [...routeBlock.matchAll(/'([^']+)'/gu)].map((m) => m[1]);
const sitemapText = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
const sitemapRoutes = [...sitemapText.matchAll(/<loc>https:\/\/riasconcept\.sarl([^<]*)<\/loc>/gu)].map((m) => m[1]);
const routeSet = new Set(routes);
const fail = (message) => failures.push(message);
const warn = (message) => warnings.push(message);

function decode(value) {
  return value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>');
}
function attrs(tag) {
  const result = {};
  for (const m of tag.matchAll(/([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gu)) result[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  return result;
}
function pageFile(route) {
  return path.join(dist, route === '/' ? 'index.html' : route.replace(/^\/+|\/+$/gu, '') + '/index.html');
}
function localFile(pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch { return null; }
  const file = path.resolve(dist, '.' + decoded);
  return file.startsWith(dist + path.sep) ? file : null;
}
function normalizedRoute(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : pathname + '/';
}
function extract(html) {
  const links = [];
  const assets = [];
  for (const m of html.matchAll(/<(?:a|area)\b[^>]*>/giu)) {
    const a = attrs(m[0]);
    if (Object.hasOwn(a, 'href')) links.push(a.href);
  }
  for (const m of html.matchAll(/<(?:img|source|script|link)\b[^>]*>/giu)) {
    const a = attrs(m[0]);
    for (const name of ['src', 'poster']) if (a[name]) assets.push(a[name]);
    if (a.href && /\.(?:css|js|woff2?|ttf|svg|png|jpe?g|webp|avif|ico)(?:$|[?#])/iu.test(a.href)) assets.push(a.href);
    if (a.srcset) for (const candidate of a.srcset.split(',')) {
      const value = candidate.trim().split(/\s+/u)[0];
      if (value) assets.push(value);
    }
  }
  return { links, assets };
}
async function fetchUrl(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    return await fetch(url, { redirect: 'follow', signal: controller.signal, headers: { 'User-Agent': 'RIAS-Concept-Link-Audit/1.0' } });
  } finally { clearTimeout(timeout); }
}
async function checkRemote(url, source, external) {
  try {
    const response = await fetchUrl(url);
    if (response.redirected) stats.redirects++;
    if (!response.ok) fail((external ? 'External' : 'Internal') + ' HTTP ' + response.status + ': ' + url.href + ' (from ' + source + ')');
    if (!external && new URL(response.url).origin !== baseUrl.origin) fail('Internal URL redirected outside canonical origin: ' + url.href + ' -> ' + response.url);
    if (url.hash && (response.headers.get('content-type') || '').includes('text/html')) {
      const html = await response.text();
      const ids = new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/giu)].map((m) => decode(m[1])));
      let fragment = url.hash.slice(1);
      try { fragment = decodeURIComponent(fragment); } catch { /* keep the raw fragment when it is not valid URI encoding */ }
      if (!ids.has(fragment)) fail('Broken live fragment ' + url.href + ' (from ' + source + ')');
      else stats.fragments++;
    }
    if (external) stats.external++;
  } catch (error) { fail('Request failed: ' + url.href + ' (from ' + source + '): ' + error.message); }
}
async function runLocal() {
  if (!fs.existsSync(dist)) { fail('dist/ is missing. Run npm run build first.'); return; }
  for (const route of routes) {
    const file = pageFile(route);
    if (!fs.existsSync(file)) { fail('Missing prerendered page: ' + route); continue; }
    stats.pages++;
    const extracted = extract(fs.readFileSync(file, 'utf8'));
    const source = new URL(route, baseUrl);
    for (const raw of extracted.links) {
      stats.links++;
      if (!raw) { fail('Empty href on ' + route); continue; }
      if (raw.trim() === '#' || /^(?:mailto:|tel:|sms:|javascript:|data:)/iu.test(raw)) continue;
      let target;
      try { target = new URL(raw, source); } catch { fail('Invalid href "' + raw + '" on ' + route); continue; }
      if (target.origin !== baseUrl.origin) {
        if (checkExternal) await checkRemote(target, route, true);
        else stats.external++;
        continue;
      }
      stats.internal++;
      const normalized = normalizedRoute(target.pathname);
      if (routeSet.has(normalized)) {
        if (target.pathname !== normalized) warn('Missing trailing slash on ' + route + ': ' + raw);
        if (target.hash) {
          const targetPage = pageFile(normalized);
          const targetHtml = fs.readFileSync(targetPage, 'utf8');
          const ids = new Set([...targetHtml.matchAll(/\bid\s*=\s*["']([^"']+)["']/giu)].map((m) => decode(m[1])));
          let fragment = target.hash.slice(1);
          try { fragment = decodeURIComponent(fragment); } catch { /* keep the raw fragment when it is not valid URI encoding */ }
          if (!ids.has(fragment)) fail('Broken fragment ' + raw + ' linked from ' + route);
          else stats.fragments++;
        }
      } else {
        const filePath = localFile(target.pathname);
        if (!filePath || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) fail('Missing internal target ' + raw + ' (from ' + route + ')');
        else stats.assets++;
      }
    }
    for (const raw of extracted.assets) {
      if (!raw || /^(?:data:|blob:)/iu.test(raw)) continue;
      let target;
      try { target = new URL(raw, source); } catch { fail('Invalid asset URL ' + raw + ' on ' + route); continue; }
      if (target.origin !== baseUrl.origin) continue;
      if (routeSet.has(normalizedRoute(target.pathname))) continue;
      const filePath = localFile(target.pathname);
      if (!filePath || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) fail('Missing local asset ' + raw + ' (from ' + route + ')');
      else stats.assets++;
    }
  }
}
async function runLive() {
  for (const route of routes) {
    const pageUrl = new URL(route, baseUrl);
    let response;
    try { response = await fetchUrl(pageUrl); } catch (error) { fail('Page request failed ' + pageUrl.href + ': ' + error.message); continue; }
    if (response.redirected) stats.redirects++;
    if (!response.ok) { fail('Canonical page HTTP ' + response.status + ': ' + pageUrl.href); continue; }
    if (new URL(response.url).origin !== baseUrl.origin) { fail('Page redirected outside requested origin: ' + pageUrl.href); continue; }
    stats.pages++;
    const extracted = extract(await response.text());
    for (const raw of extracted.links) {
      stats.links++;
      if (!raw) { fail('Empty href on ' + route); continue; }
      if (raw.trim() === '#' || /^(?:mailto:|tel:|sms:|javascript:|data:)/iu.test(raw)) continue;
      let target;
      try { target = new URL(raw, pageUrl); } catch { fail('Invalid href "' + raw + '" on ' + route); continue; }
      if (target.origin !== baseUrl.origin) {
        if (checkExternal) await checkRemote(target, route, true);
        else stats.external++;
      } else {
        stats.internal++;
        if (routeSet.has(normalizedRoute(target.pathname)) && target.pathname !== normalizedRoute(target.pathname)) warn('Missing trailing slash on ' + route + ': ' + raw);
        await checkRemote(target, route, false);
        if (!routeSet.has(normalizedRoute(target.pathname))) stats.assets++;
      }
    }
    for (const raw of extracted.assets) {
      if (!raw || /^(?:data:|blob:)/iu.test(raw)) continue;
      let target;
      try { target = new URL(raw, pageUrl); } catch { fail('Invalid asset URL ' + raw + ' on ' + route); continue; }
      if (target.origin === baseUrl.origin) { await checkRemote(target, route, false); stats.assets++; }
    }
  }
}
if (!routes.length) fail('Unable to read canonical routes from src/data/routes.ts.');
if (new Set(routes).size !== routes.length) fail('Duplicate canonical routes.');
if (new Set(sitemapRoutes).size !== sitemapRoutes.length) fail('Duplicate sitemap URLs.');
for (const route of routes) if (!sitemapRoutes.includes(route)) fail('Route missing from sitemap: ' + route);
for (const route of sitemapRoutes) if (!routeSet.has(route)) fail('Unknown route in sitemap: ' + route);
if (live) await runLive(); else await runLocal();
console.log('\nRIAS Concept link audit');
console.log('Mode: ' + (live ? 'HTTP ' + baseUrl.origin : 'built HTML (dist/)'));
console.log('Pages: ' + stats.pages + '/' + routes.length);
console.log('Links: ' + stats.links + ' | Internal: ' + stats.internal + ' | External skipped/seen: ' + stats.external);
console.log('Assets: ' + stats.assets + ' | Fragments: ' + stats.fragments + ' | Redirects followed: ' + stats.redirects);
console.log('Warnings: ' + warnings.length + ' | Failures: ' + failures.length);
for (const message of warnings) console.warn('WARN  ' + message);
for (const message of failures) console.error('FAIL  ' + message);
if (failures.length) process.exitCode = 1;
else console.log('PASS  No broken links or missing local assets detected.');

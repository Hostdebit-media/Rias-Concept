// Regression guard for prerender output quality (run after `npm run build`).
//
// The prerender must emit plain markup: React's streaming inline scripts
// ($RB/$RV …) are blocked by our CSP (no 'unsafe-inline'), which hides
// Suspense content, breaks hydration (React error #419) and tanks CLS.
// renderPageMarkup therefore warms lazy chunks via a stream pass and then
// renders synchronously with renderToString. This test fails loudly if an
// inline executable script or the "Chargement…" fallback ever leaks back
// into dist/, and pins the self-hosted font assets.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const distDir = join(process.cwd(), 'dist');
const failures = [];
const fail = (msg) => failures.push(msg);

function collectHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full, out);
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

if (!existsSync(distDir)) {
  fail('dist/ missing — run `npm run build` before this test.');
} else {
  const pages = collectHtml(distDir);
  if (pages.length < 18) fail(`Expected at least 18 prerendered HTML pages, found ${pages.length}.`);
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    const rel = file.slice(distDir.length + 1);
    // Inline executable scripts (ld+json data blocks are allowed).
    const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
    for (const [, body] of inlineScripts) {
      const trimmed = body.trim();
      if (trimmed.startsWith('{') || trimmed.startsWith('[')) continue; // JSON-LD
      fail(`${rel}: inline executable script found (${trimmed.slice(0, 60)}…).`);
    }
    if (html.includes('Chargement…')) {
      fail(`${rel}: Suspense fallback "Chargement…" leaked into prerendered HTML.`);
    }
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(html)) {
      fail(`${rel}: still references Google Fonts (fonts must be self-hosted).`);
    }
  }
  for (const font of [
    'dm-sans-latin-400-normal.woff2',
    'dm-sans-latin-700-normal.woff2',
    'manrope-latin-700-normal.woff2',
  ]) {
    if (!existsSync(join(distDir, 'fonts', font))) fail(`dist/fonts/${font} missing.`);
  }
}

if (failures.length > 0) {
  console.error('Prerender output regression(s):');
  for (const f of failures) console.error(` - ${f}`);
  process.exit(1);
}
console.log('Prerender output checks passed: no inline executable scripts, no Suspense fallback, self-hosted fonts present.');

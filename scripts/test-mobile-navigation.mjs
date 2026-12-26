import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const html = renderToString(createElement(App, { initialRoute: '/' }));

  const details = html.match(/<details[^>]*>/i)?.[0];
  assert.ok(details, 'Mobile navigation must use a native details disclosure.');
  assert.match(details, /class="[^"]*mobile-menu/, 'Disclosure must have its mobile-menu class.');
  assert.doesNotMatch(details, /\sopen(?:=|\s|>)/i, 'Mobile navigation must start closed.');
  assert.match(html, /<summary[^>]*aria-label="Navigation mobile"/i,
    'The native disclosure summary must have an accessible label.');
  assert.ok(html.includes('id="mobile-navigation"'),
    'The mobile navigation panel must be present in the server-rendered document.');
  assert.ok(html.indexOf('aria-label="Navigation mobile"') < html.indexOf('id="mobile-navigation"'),
    'The disclosure trigger must precede its navigation panel.');
  assert.ok(html.includes('href="/expertises/"'),
    'The mobile navigation must include the expertise route.');
  assert.ok(html.includes('href="/contact/"'),
    'The mobile navigation must include the contact route.');

  process.stdout.write('Mobile navigation regression checks passed.\n');
} finally {
  await vite.close();
}

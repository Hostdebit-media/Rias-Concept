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

  const trigger = html.match(/<button[^>]*class="[^"]*mobile-menu-trigger[^"]*"[^>]*>/i)?.[0];
  assert.ok(trigger, 'Mobile navigation must use a native button trigger.');
  assert.match(trigger, /aria-expanded="false"/,
    'The mobile navigation button must expose its closed state.');
  assert.match(trigger, /aria-controls="mobile-navigation"/,
    'The mobile navigation button must identify the controlled panel.');
  assert.match(trigger, /aria-label="Ouvrir le menu de navigation"/,
    'The mobile navigation button must have an explicit accessible name.');
  assert.ok(html.includes('id="mobile-navigation"'),
    'The mobile navigation panel must be present in the server-rendered document.');
  assert.match(html, /id="mobile-navigation"[^>]*hidden/,
    'The mobile navigation panel must start hidden.');
  assert.ok(html.indexOf('mobile-menu-trigger') < html.indexOf('id="mobile-navigation"'),
    'The trigger must precede its navigation panel.');
  assert.ok(html.includes('href="/expertises/"'),
    'The mobile navigation must include the expertise route.');
  assert.ok(html.includes('href="/contact/"'),
    'The mobile navigation must include the contact route.');

  process.stdout.write('Mobile navigation regression checks passed.\n');
} finally {
  await vite.close();
}

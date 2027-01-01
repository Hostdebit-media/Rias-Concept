import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
  assert.match(
    trigger,
    /aria-expanded="false"/,
    'The mobile navigation button must expose its closed state.',
  );
  assert.match(
    trigger,
    /aria-controls="mobile-navigation"/,
    'The mobile navigation button must identify the controlled panel.',
  );
  assert.match(
    trigger,
    /aria-label="Ouvrir le menu de navigation"/,
    'The mobile navigation button must have an explicit accessible name.',
  );
  assert.ok(
    html.includes('id="mobile-navigation"'),
    'The mobile navigation panel must be present in the server-rendered document.',
  );
  assert.match(
    html,
    /id="mobile-navigation"[^>]*hidden/,
    'The mobile navigation panel must start hidden.',
  );
  assert.ok(
    html.indexOf('mobile-menu-trigger') < html.indexOf('id="mobile-navigation"'),
    'The trigger must precede its navigation panel.',
  );
  assert.ok(
    html.includes('href="/expertises/"'),
    'The mobile navigation must include the expertise route.',
  );
  assert.ok(
    html.includes('href="/contact/"'),
    'The mobile navigation must include the contact route.',
  );

  const layout = readFileSync(new URL('../src/components/Layout.tsx', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8');
  assert.ok(
    layout.includes('<span className="sm:hidden">Devis</span>'),
    'The compact quote CTA must remain visible in the mobile header.',
  );
  assert.ok(
    css.includes('#mobile-navigation:not([hidden])') && css.includes('display: block !important'),
    'The React-controlled mobile navigation panel must become visible when unhidden.',
  );
  assert.ok(
    css.includes('#accueil .home-hero-actions .home-hero-cta + .home-hero-cta'),
    'The secondary hero action must use a quieter mobile treatment.',
  );
  assert.ok(
    css.includes('#contact-accueil form.contact-form input:not([type="checkbox"])') ||
      css.includes("#contact-accueil form.contact-form input:not([type='checkbox'])"),
    'Mobile form controls must receive a comfortable touch size.',
  );

  process.stdout.write('Mobile navigation and conversion regression checks passed.\n');
} finally {
  await vite.close();
}

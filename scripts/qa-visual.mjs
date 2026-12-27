import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const baseUrl = process.env.QA_BASE_URL || 'http://127.0.0.1:4173';
const output = path.resolve('artifacts/visual-qa');
await fs.mkdir(output, { recursive: true });

const routes = [
  '/',
  '/marquage-au-sol-industriel/',
  '/signaletique-industrielle/',
  '/plans-circulation-industrielle/',
  '/ressources/',
  '/contact/',
];
const viewports = [
  { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: 'desktop', width: 1440, height: 900, isMobile: false, hasTouch: false },
];

const browser = await chromium.launch({ headless: true });
const failures = [];
try {
  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      isMobile: viewport.isMobile,
      hasTouch: viewport.hasTouch,
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    page.on('pageerror', (error) => failures.push(`${viewport.name}: uncaught page error: ${error.message}`));

    for (const route of routes) {
      const response = await page.goto(new URL(route, baseUrl).toString(), { waitUntil: 'domcontentloaded' });
      assert.ok(response && response.ok(), `${viewport.name} ${route}: expected successful page response`);
      await page.locator('h1').first().waitFor({ state: 'visible' });
      await page.waitForTimeout(350);

      const state = await page.evaluate(() => ({
        title: document.title,
        h1Count: document.querySelectorAll('h1').length,
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
      }));
      assert.equal(state.h1Count, 1, `${viewport.name} ${route}: expected exactly one visible page H1`);
      assert.ok(
        Math.max(state.documentWidth, state.bodyWidth) <= state.viewportWidth + 1,
        `${viewport.name} ${route}: horizontal overflow (${state.documentWidth}px > ${state.viewportWidth}px)`,
      );

      const file = path.join(output, `${viewport.name}-${route === '/' ? 'home' : route.replaceAll('/', '_').replace(/^_+|_+$/gu, '')}.png`);
      await page.screenshot({ path: file, fullPage: true, animations: 'disabled' });
      process.stdout.write(`Visual QA passed: ${viewport.name} ${route} — ${state.title}\n`);
    }
    await context.close();
  }
} finally {
  await browser.close();
}
assert.deepEqual(failures, [], 'Browser runtime errors detected');

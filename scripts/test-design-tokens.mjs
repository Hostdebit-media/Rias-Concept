import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

// Design-token enforcement: components must use the @theme utilities generated
// from the design tokens (bg-midnight, text-terracotta, font-display, …)
// instead of arbitrary hex values or font-family literals that bypass them.
const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function parseVars(source, propertyPattern) {
  const vars = new Map();
  for (const match of source.matchAll(propertyPattern)) {
    vars.set(match[1], match[2].trim().toUpperCase());
  }
  return vars;
}

const indexCss = read('src/index.css');
const themeBlock = indexCss.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] || '';
assert.ok(themeBlock, 'src/index.css must declare a Tailwind @theme block for design tokens');
const themeColors = parseVars(themeBlock, /(--color-[\w-]+):\s*(#[0-9A-Fa-f]{6})\s*;/g);
assert.ok(themeColors.size >= 12, 'Expected the brand palette to be generated as @theme colors');

const tokens = parseVars(
  read('src/styles/tokens.css'),
  /(--color-[\w-]+):\s*(#[0-9A-Fa-f]{6})\s*;/g,
);
// Theme utility name -> canonical token name in tokens.css
const pairs = [
  ['--color-midnight', '--color-midnight'],
  ['--color-midnight-deep', '--color-midnight-deep'],
  ['--color-midnight-elevated', '--color-midnight-elevated'],
  ['--color-terracotta', '--color-terracotta'],
  ['--color-terracotta-deep', '--color-terracotta-deep'],
  ['--color-copper', '--color-copper'],
  ['--color-copper-soft', '--color-copper-soft'],
  ['--color-paper', '--color-paper'],
  ['--color-paper-pure', '--color-paper-pure'],
  ['--color-mineral', '--color-mineral'],
  ['--color-mineral-strong', '--color-mineral-strong'],
  ['--color-ink', '--color-text'],
  ['--color-ink-secondary', '--color-text-secondary'],
  ['--color-ink-muted', '--color-text-muted'],
  ['--color-on-dark-muted', '--color-text-on-dark-muted'],
];
for (const [themeName, tokenName] of pairs) {
  assert.equal(
    themeColors.get(themeName),
    tokens.get(tokenName),
    `${themeName} in @theme must match ${tokenName} in src/styles/tokens.css`,
  );
}

function walk(dir) {
  const entries = fs.readdirSync(path.join(root, dir), { withFileTypes: true });
  return entries.flatMap((entry) => {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) return walk(rel);
    return /\.(tsx?|html)$/.test(entry.name) ? [rel] : [];
  });
}

const bracketHexRe = /\[#[0-9A-Fa-f]{6}\]/;
const bareHexRe = /#[0-9A-Fa-f]{6}\b/;
const offenders = [];
for (const file of [...walk('src'), 'index.html']) {
  const source = read(file);
  // Arbitrary-value hex classes are forbidden everywhere. Bare hex strings
  // are also forbidden in components; index.html keeps only its
  // <meta name="theme-color" content="#…"> declaration.
  const hasHex = bracketHexRe.test(source) || (!file.endsWith('.html') && bareHexRe.test(source));
  if (hasHex) offenders.push(`${file}: hard-coded hex color (use @theme token utilities)`);
  if (source.includes("font-['"))
    offenders.push(`${file}: arbitrary font family (use font-display/font-serif utilities)`);
}
assert.deepEqual(offenders, [], `Design-token violations:\n${offenders.join('\n')}`);

process.stdout.write(
  `Design tokens passed: ${themeColors.size} @theme colors in sync, no hard-coded hex in components.\n`,
);

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

const routesSource = read('src/data/routes.ts');
const metaSource = read('src/data/seo-meta.ts');
const canonicalType = routesSource.match(/export type CanonicalRoute =([\s\S]*?);/u)?.[1] || '';
const routes = [...canonicalType.matchAll(/\|\s*'([^']+)'/gu)].map((match) => match[1]);
const metaRoutes = [...metaSource.matchAll(/^\s*'([^']+)':\s*\{/gmu)].map((match) => match[1]);
const titles = [...metaSource.matchAll(/^\s*title:\s*'([^']+)'/gmu)].map((match) => match[1]);
const descriptions = [...metaSource.matchAll(/^\s*description:\s*'([^']*)'/gmu)].map(
  (match) => match[1],
);
const h1s = [...metaSource.matchAll(/^\s*h1:\s*'([^']+)'/gmu)].map((match) => match[1]);
const sitemap = read('public/sitemap.xml');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)].map(
  (match) => new URL(match[1]),
);
const knownRoutes = new Set(routes);

check(routes.length > 0, 'CanonicalRoute must contain at least one route.');
check(
  routes.length === metaRoutes.length,
  `Route metadata mismatch: ${routes.length} routes vs ${metaRoutes.length} metadata entries.`,
);
for (const route of routes)
  check(metaRoutes.includes(route), `Missing route metadata for ${route}`);
check(new Set(titles).size === titles.length, 'Duplicate SEO titles found in seo-meta.ts.');
check(
  titles.every((title) => title.length <= 60),
  'An SEO title exceeds 60 characters.',
);
check(descriptions.length === routes.length, 'Every canonical route must have a meta description.');
check(
  descriptions.every((description) => description.length <= 160),
  'A meta description exceeds 160 characters.',
);
check(new Set(h1s).size === h1s.length, 'Duplicate H1 values found in seo-meta.ts.');
const homepageMeta = metaSource.match(/^\s*'\/':\s*\{([\s\S]*?)^\s*\},/mu)?.[1] || '';
const marquageMeta =
  metaSource.match(/^\s*'\/marquage-au-sol-industriel\/':\s*\{([\s\S]*?)^\s*\},/mu)?.[1] || '';
check(
  homepageMeta.includes(
    'primaryKeyword: ' + "'" + 'organisation visuelle industrielle Maroc' + "'",
  ),
  'Homepage must own the broad industrial visual-organisation keyword.',
);
check(
  !homepageMeta.includes('primaryKeyword: ' + "'" + 'marquage au sol industriel Maroc' + "'"),
  'Homepage must not target the marquage service page primary keyword.',
);
check(
  marquageMeta.includes('primaryKeyword: ' + "'" + 'marquage au sol industriel Maroc' + "'"),
  'Marquage service page must own the marquage au sol primary keyword.',
);
check(
  marquageMeta.includes("h1: 'Marquage au sol industriel pour usines et entrepôts au Maroc'"),
  'Marquage H1 must target factory and warehouse service intent.',
);
check(
  marquageMeta.includes("'rénovation marquage au sol industriel'"),
  'Marquage metadata must cover renovation intent.',
);
check(
  marquageMeta.includes("'marquage au sol industriel Casablanca'"),
  'Marquage metadata must cover local Casablanca intent.',
);

const signaletiqueMeta =
  metaSource
    .split("  '/signaletique-industrielle/': {")[1]
    ?.split("  '/plans-circulation-industrielle/': {")[0] || '';
const plansMeta =
  metaSource.split("  '/plans-circulation-industrielle/': {")[1]?.split("  '/secteurs/': {")[0] ||
  '';
check(
  signaletiqueMeta.includes("primaryKeyword: 'signalétique industrielle Maroc'"),
  'Signalétique service page must own the signalétique industrial primary keyword.',
);
check(
  signaletiqueMeta.includes("'signalétique industrielle Casablanca'"),
  'Signalétique metadata must include the local Casablanca cluster.',
);
check(
  plansMeta.includes("primaryKeyword: 'plan de circulation usine Maroc'"),
  'Plans service page must own the Morocco-specific circulation-plan primary keyword.',
);
check(
  plansMeta.includes("'séparation piétons chariots élévateurs'"),
  'Plans metadata must include the pedestrian/industrial-vehicle cluster.',
);
check(
  signaletiqueMeta.includes("h1: 'Signalétique industrielle pour usines et entrepôts au Maroc'"),
  'Signalétique H1 must clearly match its industrial Morocco service intent.',
);
check(
  signaletiqueMeta.includes("'signalétique en arabe et français usine'"),
  'Signalétique metadata must cover multilingual signage intent.',
);
check(
  signaletiqueMeta.includes("'signalétique logistique'"),
  'Signalétique metadata must cover logistics signage intent.',
);
check(
  plansMeta.includes("h1: 'Plan de circulation d’usine et d’entrepôt au Maroc'"),
  'Plans H1 must explicitly match the factory/warehouse circulation-plan intent.',
);
check(
  plansMeta.includes("primaryKeyword: 'plan de circulation usine Maroc'"),
  'Plans page must own the Morocco-specific factory circulation-plan keyword.',
);
check(
  plansMeta.includes("'diagnostic flux entrepôt'") &&
    plansMeta.includes("'plan de circulation Casablanca'"),
  'Plans metadata must cover warehouse diagnosis and local Casablanca intent.',
);
const methodologyMeta =
  metaSource.split("  '/methodologie/': {")[1]?.split("  '/a-propos/': {")[0] || '';
check(
  methodologyMeta.includes("primaryKeyword: 'méthodologie organisation industrielle Maroc'"),
  'Methodology page must own the industrial-methodology Morocco keyword.',
);
check(
  methodologyMeta.includes("'diagnostic organisation site industriel'"),
  'Methodology metadata must cover site-diagnosis intent.',
);
check(
  methodologyMeta.includes("h1: 'Notre méthodologie pour organiser un site industriel'"),
  'Methodology H1 must clearly explain the page subject.',
);
const sectorsMeta =
  metaSource.split("  '/secteurs/': {")[1]?.split("  '/methodologie/': {")[0] || '';
check(
  sectorsMeta.includes("primaryKeyword: 'organisation visuelle par secteur industriel Maroc'"),
  'Sectors page must own the sector-specific industrial-organisation keyword.',
);
check(
  sectorsMeta.includes("'organisation entrepôt logistique'") &&
    sectorsMeta.includes("'organisation flux atelier production'"),
  'Sectors metadata must cover logistics and production environments.',
);
check(
  sectorsMeta.includes("h1: 'Des solutions d’organisation adaptées à chaque secteur'"),
  'Sectors H1 must express the page value proposition.',
);

// Editorial planning documents are archived under archive/seo-geo-2027/ and
// deliberately do not gate deploys; only shipped SEO surface is asserted below.

check(
  sitemapUrls.length === new Set(sitemapUrls.map((url) => url.href)).size,
  'Duplicate sitemap URLs found.',
);

for (const url of sitemapUrls) {
  check(url.protocol === 'https:', `Sitemap URL is not HTTPS: ${url.href}`);
  check(url.hostname === 'riasconcept.sarl', `Sitemap URL uses an unexpected host: ${url.href}`);
  check(
    !url.search && !url.hash,
    `Sitemap URL must not contain query strings or fragments: ${url.href}`,
  );
  check(
    knownRoutes.has(url.pathname),
    `Sitemap contains a route missing from CanonicalRoute: ${url.pathname}`,
  );
}
for (const route of routes) {
  check(
    sitemapUrls.some((url) => url.pathname === route),
    `Canonical route is missing from sitemap.xml: ${route}`,
  );
}
const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/gu)].map((match) => match[1]);
const sitemapEntryFor = (route) =>
  sitemapEntries.find((entry) => entry.includes(`<loc>https://riasconcept.sarl${route}</loc>`)) ||
  '';
check(
  sitemapEntryFor('/').includes('<priority>1.0</priority>'),
  'Homepage sitemap priority must be 1.0.',
);
for (const route of [
  '/marquage-au-sol-industriel/',
  '/signaletique-industrielle/',
  '/plans-circulation-industrielle/',
]) {
  check(
    sitemapEntryFor(route).includes('<priority>0.9</priority>'),
    `Service sitemap priority must be 0.9: ${route}`,
  );
}
for (const route of [
  '/ressources/organiser-allees-entrepot/',
  '/ressources/signaletique-site-industriel/',
  '/ressources/separer-flux-pietons-engins/',
  '/ressources/prix-marquage-au-sol-industriel-maroc/',
]) {
  check(
    sitemapEntryFor(route).includes('<priority>0.7</priority>'),
    `Resource sitemap priority must be 0.7: ${route}`,
  );
  check(
    sitemapEntryFor(route).includes('<lastmod>2026-12-27</lastmod>'),
    `Resource sitemap lastmod must match the updated guide date: ${route}`,
  );
}

const robots = read('public/robots.txt');
for (const agent of [
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'Googlebot',
  'Google-Extended',
  'ClaudeBot',
  'PerplexityBot',
  'Bingbot',
]) {
  check(
    robots.includes(`User-agent: ${agent}`),
    `robots.txt is missing an explicit ${agent} group.`,
  );
}
check(
  robots.includes('Disallow: /api/'),
  'robots.txt must keep the API path out of crawler discovery.',
);
check(
  robots.includes('Sitemap: https://riasconcept.sarl/sitemap.xml'),
  'robots.txt must reference the canonical sitemap.',
);

const responseHeaders = read('public/_headers');
const cspLine =
  responseHeaders
    .split(String.fromCharCode(10))
    .find((line) => line.includes('Content-Security-Policy:')) || '';
check(cspLine.length > 0, 'The site must ship an enforced Content-Security-Policy header.');
check(
  !responseHeaders.includes('Content-Security-Policy-Report-Only'),
  'Legacy report-only CSP header must not remain once policy is enforced.',
);
const cspHeader = cspLine.slice(cspLine.indexOf(':') + 1).trim();
const cspDirectives = new Map(
  cspHeader.split(';').map((part) => {
    const tokens = part.trim().split(' ').filter(Boolean);
    return [tokens.shift(), tokens];
  }),
);
const cspAllows = (directive, source) => cspDirectives.get(directive)?.includes(source) === true;
for (const source of [
  'https://static.cloudflareinsights.com',
  'https://challenges.cloudflare.com',
  'https://www.googletagmanager.com',
]) {
  check(cspAllows('script-src', source), `CSP script-src is missing ${source}.`);
}
check(
  cspAllows('frame-src', 'https://challenges.cloudflare.com'),
  'CSP frame-src must allow Cloudflare Turnstile.',
);
for (const source of [
  'https://cloudflareinsights.com',
  'https://challenges.cloudflare.com',
  'https://www.google-analytics.com',
  'https://analytics.google.com',
  'https://region1.google-analytics.com',
  'https://stats.g.doubleclick.net',
]) {
  check(cspAllows('connect-src', source), `CSP connect-src is missing ${source}.`);
}
check(
  cspAllows('img-src', 'https://www.google-analytics.com'),
  'CSP img-src must allow Google Analytics collection pixels.',
);
check(
  cspAllows('img-src', 'https://www.google.co.ma') &&
    cspAllows('img-src', 'https://www.google.com'),
  'CSP img-src must allow Google remarketing pixels used by the GTM container.',
);
check(!cspHeader.includes('*'), 'CSP must not use wildcard sources.');
const workerHeaders = read('worker/index.ts');
const workerCsp =
  workerHeaders.includes("'Content-Security-Policy':") &&
  !workerHeaders.includes('Content-Security-Policy-Report-Only');
check(workerCsp, 'Worker response headers must mirror the enforced CSP for API responses.');
const workerCspValue = workerHeaders.match(/'Content-Security-Policy':\s*"([^"]+)"/s)?.[1] || '';
check(workerCspValue.length > 0, 'Worker CSP value must be extractable for parity checking.');
check(
  workerCspValue === cspHeader,
  'Worker CSP and public/_headers CSP must be byte-identical so API and page responses cannot drift apart.',
);
check(
  responseHeaders.includes('/images/*') &&
    !responseHeaders.split('/assets/*')[0].split('/images/*')[1].includes('immutable'),
  'Unhashed /images/* filenames must not use immutable caching.',
);

const siteSource = read('src/data/site.ts');
check(
  siteSource.includes('export const SITE_URL = DEFAULT_SITE_URL;'),
  'Generated canonicals and JSON-LD must use the fixed primary domain.',
);

const html = read('index.html');
check(html.includes('<html lang="fr-MA">'), 'index.html must declare fr-MA.');
check(html.includes('rel="canonical"'), 'index.html must include a canonical link.');
check(html.includes('og:image:alt'), 'index.html must include accessible Open Graph image text.');
const analytics = read('src/lib/analytics.ts');
const layout = read('src/components/Layout.tsx');
check(analytics.includes('GTM-PCM8F7NJ'), 'Analytics module must use the approved GTM container.');
check(
  analytics.includes('if (!getAnalyticsConsent()) return;'),
  'GTM loader must remain consent-gated.',
);
check(
  analytics.includes('https://www.googletagmanager.com/gtm.js'),
  'Analytics module must load the GTM JavaScript loader.',
);
check(
  layout.includes('setAnalyticsConsent(granted)'),
  'Shared layout must persist the visitor analytics choice.',
);
check(
  layout.includes('getAnalyticsConsent()'),
  'Shared layout must respect saved analytics consent.',
);
check(
  layout.includes('initGTMIfConfigured()'),
  'Shared layout must initialize GTM for returning consented visitors.',
);
check(
  layout.includes("trackEvent('page_view'"),
  'Shared layout must track page views on initial load and route changes.',
);
const worker = read('worker/index.ts');
check(
  !routes.includes('/resources/') && routes.includes('/ressources/'),
  'Only the French resources route may be canonical.',
);
check(
  !read('public/sitemap.xml').includes('https://riasconcept.sarl/resources/'),
  'Sitemap must not contain the obsolete English resources URL.',
);
check(
  !read('public/_redirects')
    .split(String.fromCharCode(10))
    .some(
      (line) => line.trim().startsWith('/resources ') || line.trim().startsWith('/resources/ '),
    ),
  'Obsolete English resources URL must not be redirected by the static redirect map.',
);
check(
  worker.includes("url.pathname === '/resources'") &&
    worker.includes("url.pathname === '/resources/'") &&
    worker.includes("url.pathname.startsWith('/resources/')"),
  'Obsolete English resources URL and descendants must return Gone.',
);
check(
  worker.includes('status: 410'),
  'Obsolete English resources URL must return HTTP 410, not a redirect.',
);

const localServer = read('server.ts');
check(
  localServer.includes('handleContactRequest'),
  'Local development must reuse the production contact handler.',
);
check(
  !localServer.includes('api.resend.com'),
  'Local server must not maintain a second Resend implementation.',
);
const wrangler = read('wrangler.jsonc');
check(!worker.includes('/admin'), 'Public Worker must not expose admin routes.');
check(!worker.includes('/api/admin/seo'), 'Public Worker must not expose admin SEO APIs.');
check(
  !worker.includes('SEO_DB') && !worker.includes('handleSeoRequest'),
  'Public Worker must not depend on SEO Intelligence.',
);
check(
  worker.includes('https://challenges.cloudflare.com/turnstile/v0/siteverify'),
  'Contact Worker must verify Turnstile tokens server-side.',
);
check(
  !worker.includes("url.pathname === '/api/contact/'"),
  'Contact Worker must not expose a trailing-slash endpoint outside the exact rate-limit match.',
);
check(
  worker.includes('TURNSTILE_SECRET_KEY') && worker.includes('BOT_VERIFICATION_FAILED'),
  'Contact Worker must fail closed when Turnstile verification is missing or invalid.',
);
check(
  !worker.includes('LEAD_WEBHOOK_URL') &&
    !worker.includes('withRouteSeo') &&
    !worker.includes('HTMLRewriter'),
  'Worker must not retain obsolete webhook or duplicate edge SEO logic.',
);
check(
  !worker.includes('withRouteSeo') && !worker.includes('HTMLRewriter'),
  'Worker must not rewrite static SEO metadata at the edge.',
);
check(
  !worker.includes('ROUTE_META') && !worker.includes('ROUTE_ALIASES'),
  'Worker must not bundle page routing or SEO content.',
);
check(
  worker.includes('env.ASSETS.fetch(assetRequest)'),
  'Worker must forward internally normalized public requests to the static asset binding.',
);
check(
  worker.includes('SECONDARY_HOSTS.has(hostname)'),
  'Worker must redirect secondary hostnames to the canonical host.',
);
check(
  worker.includes("destination.protocol = 'https:'") &&
    worker.includes('destination.hostname = PRIMARY_HOST'),
  'Worker must consolidate HTTP and host variants in a single redirect.',
);
check(
  worker.includes('status: 301') && worker.includes('Location: destination.toString()'),
  'Canonical host redirects must use permanent 301 responses.',
);
check(
  wrangler.includes('"not_found_handling": "404-page"'),
  'Static Assets must serve the generated custom 404 page.',
);
check(
  wrangler.includes('"binding": "ASSETS"') && wrangler.includes('"run_worker_first": true'),
  'Worker must run before assets and use the configured ASSETS binding.',
);
check(
  wrangler.includes('"workers_dev": true'),
  'The production workers.dev hostname must remain enabled for canonical redirects.',
);
check(
  wrangler.includes('"pattern": "riasconcept.sarl"') &&
    wrangler.includes('"pattern": "www.riasconcept.sarl"'),
  'Wrangler must declare both custom domains.',
);
check(
  wrangler.includes('"previews"') && !wrangler.includes('preview-disabled@invalid.example'),
  'Wrangler previews must be enabled without embedding a non-production recipient; previews fail closed without explicit secrets.',
);
const redirects = read('public/_redirects');
check(
  !routesSource.includes('ROUTE_ALIASES'),
  'Legacy route aliases must not exist; canonical routes are the only supported page paths.',
);
const redirectRules = redirects
  .split(String.fromCharCode(10))
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'));
check(redirectRules.length === 0, `No page redirects may remain; found ${redirectRules.length}.`);
check(
  wrangler.includes('"html_handling": "none"'),
  'Cloudflare HTML handling must not create automatic trailing-slash redirects.',
);
check(
  worker.includes('assetUrl.pathname = `${assetUrl.pathname}/`') &&
    worker.includes('env.ASSETS.fetch(assetRequest)'),
  'Worker must internally resolve slash and non-slash page requests without redirecting the browser.',
);
check(
  !redirects.includes('/services') &&
    !redirects.includes('/blog') &&
    !redirects.includes('/plan-de-circulation'),
  'Legacy page aliases must not remain in the static redirect map.',
);
check(
  !routesSource.includes("'/services'") &&
    !routesSource.includes("'/blog'") &&
    !routesSource.includes("'/plan-de-circulation'"),
  'Legacy page aliases must not remain in the client route resolver.',
);
check(
  !worker.includes('isRateLimited'),
  'Worker must rely on the active Cloudflare zone rate-limit rule, not isolate-local memory.',
);
check(
  read('src/components/ContactForm.tsx').includes('turnstileToken'),
  'Contact form must submit the Cloudflare Turnstile token.',
);
check(
  !wrangler.includes('CONTACT_TO_EMAIL') && !wrangler.includes('riasconceptmaroc@gmail.com'),
  'Private lead recipient must be configured as a Cloudflare secret, never in wrangler.jsonc.',
);
const company = read('src/data/company.ts');
check(
  company.includes("email: 'contact@riasconcept.sarl'"),
  'Public company contact email must use the official domain address.',
);
check(
  !wrangler.includes('d1_databases') && !wrangler.includes('"ai"') && !wrangler.includes('"crons"'),
  'Wrangler must not configure admin-only D1, AI or cron bindings.',
);

// Responsive regression guards: verify mobile viewport, shrink-safe layout,
// usable navigation and mobile form/table safeguards remain in the source.
const responsiveCss = read('src/index.css');
const viewportMeta = html.match(/<meta\s+name=["']viewport["'][^>]*>/iu)?.[0] || '';
check(viewportMeta.includes('width=device-width'), 'Viewport must use the device width.');
check(
  responsiveCss.includes('@media (max-width: 639px)'),
  'Mobile breakpoint styles are required.',
);
check(
  responsiveCss.includes('max-height: calc(100dvh - 4.25rem)'),
  'Mobile navigation must fit the dynamic viewport.',
);
check(
  responsiveCss.includes('font-size: 16px'),
  'Mobile form controls must use 16px text to avoid iOS zoom.',
);
check(
  responsiveCss.includes('overflow-x: auto'),
  'Wide content and tables must scroll within their own region.',
);
check(
  responsiveCss.includes('env(safe-area-inset-bottom)'),
  'Mobile layout must respect device safe areas.',
);
check(
  responsiveCss.includes('min-width: 0'),
  'Responsive grid and flex children must be allowed to shrink.',
);

// Page components live in src/pages/* (lazy route chunks) with shared
// primitives in src/components/page-shared.tsx; content assertions scan
// the shell and page modules together.
const pagesDir = path.join(root, 'src/pages');
const appSource = [
  read('src/App.tsx'),
  ...fs
    .readdirSync(pagesDir)
    .filter((file) => file.endsWith('.tsx'))
    .sort()
    .map((file) => read(`src/pages/${file}`)),
  read('src/components/page-shared.tsx'),
].join('\n');
// Whitespace-normalized copy for phrase checks that may wrap across lines.
const appSourceFlat = appSource.replace(/\s+/g, ' ');
const homepageHero = appSource.match(/<section\s+id="accueil"[\s\S]*?<\/section>/u)?.[0] || '';
const homepageHeroFlat = homepageHero.replace(/\s+/g, ' ');
check(
  homepageHeroFlat.includes('Organisation visuelle') &&
    homepageHeroFlat.includes('des sites industriels au Maroc'),
  'Visible homepage H1 must match the broad industrial visual-organisation intent.',
);
check(
  homepageHeroFlat.includes('Des espaces lisibles. Des flux piétons et engins mieux organisés.'),
  'Homepage hero must retain the supporting editorial promise.',
);
check(
  homepageHeroFlat.includes(
    'RIAS Concept accompagne les usines, entrepôts et plateformes logistiques au Maroc',
  ),
  'Homepage introduction must identify the target sites and country.',
);
check(
  homepageHeroFlat.includes(
    'diagnostic des flux, plans de circulation, marquage au sol industriel et signalétique',
  ),
  'Homepage introduction must explain the integrated service offer and upstream diagnostic.',
);
check(
  homepageMeta.includes("title: 'Organisation des sites industriels au Maroc | RIAS Concept'"),
  'Homepage title must align with the broad positioning.',
);
check(
  homepageMeta.includes("h1: 'Organisation visuelle des sites industriels au Maroc'"),
  'Homepage metadata H1 must match the visible H1.',
);
check(
  html.includes('<title>Organisation des sites industriels au Maroc | RIAS Concept</title>'),
  'Initial HTML title must match homepage route metadata.',
);
const homepageDescription =
  'RIAS Concept aide les usines et entrepôts au Maroc à organiser leurs flux : diagnostic, plans de circulation, marquage au sol industriel et signalétique.';
check(
  html.includes(`<meta name="description" content="${homepageDescription}" />`),
  'Initial HTML meta description must match homepage route metadata.',
);
check(
  html.includes(`<meta property="og:description" content="${homepageDescription}" />`),
  'Initial Open Graph description must match homepage route metadata.',
);
check(
  html.includes(`<meta name="twitter:description" content="${homepageDescription}" />`),
  'Initial Twitter description must match homepage route metadata.',
);
check(
  html.includes(
    'property="og:title" content="Organisation des sites industriels au Maroc | RIAS Concept"',
  ),
  'Initial Open Graph title must match homepage route metadata.',
);
check(
  html.includes(
    'name="twitter:title" content="Organisation des sites industriels au Maroc | RIAS Concept"',
  ),
  'Initial Twitter title must match homepage route metadata.',
);
check(
  appSource.includes('href={guide.relatedService.route}'),
  'Guide articles must link contextually to their primary related service.',
);
check(
  appSource.includes('guide.relatedService.label.toLowerCase()'),
  'Contextual guide-to-service links must use descriptive service anchor text.',
);
const serviceSource = read('src/data/site.ts');
const guideSource = read('src/data/guides.ts');
const faqSource = read('src/data/faq.ts');
check(
  serviceSource.includes('preparationChecklist: string[]'),
  'Service pages must define a project-preparation checklist.',
);
check(
  (serviceSource.match(/preparationChecklist: \[/gu) || []).length === 3,
  'Each of the three service pages must define its own preparation checklist.',
);
check(
  appSource.includes('service.preparationChecklist.map'),
  'Service template must render the project-preparation checklist.',
);
check(
  appSource.includes('service_checklist'),
  'Service checklist CTA must be tracked as a conversion event.',
);
check(
  faqSource.includes('Que transmettre pour obtenir un devis de marquage au sol au Maroc ?'),
  'Marquage FAQ must explain what to provide for a quote.',
);
check(
  faqSource.includes('Quand faut-il rénover un marquage au sol industriel ?'),
  'Marquage FAQ must cover renovation intent.',
);
check(
  faqSource.includes('Comment choisir un système de marquage adapté au sol d’une usine ?'),
  'Marquage FAQ must explain system-selection criteria.',
);
check(
  serviceSource.includes('renovation?: { intro: string; items: string[] }'),
  'Service model must support an optional service-specific content section.',
);
check(
  serviceSource.includes('Un marquage effacé, endommagé'),
  'Marquage service data must describe renovation scope.',
);
check(
  appSource.includes('Rénover un marquage au sol industriel') &&
    appSource.includes('service.renovation.items.map'),
  'Service template must render the marquage-specific renovation section.',
);
check(
  faqSource.includes('Comment préparer un projet de signalétique pour plusieurs bâtiments ?'),
  'Signalétique FAQ must cover multi-building projects.',
);
check(
  faqSource.includes('Peut-on créer des panneaux en français et en arabe ?'),
  'Signalétique FAQ must cover French/Arabic signage intent.',
);
check(
  faqSource.includes('Comment vérifier la lisibilité d’un panneau avant son installation ?'),
  'Signalétique FAQ must cover real-world sign legibility.',
);
check(
  serviceSource.includes(
    'RIAS Concept accompagne les sites industriels et logistiques au Maroc dans la structuration de leur signalétique',
  ),
  'Signalétique service introduction must explain its industrial/logistics scope.',
);
check(
  serviceSource.includes('Hiérarchie des informations et proposition de libellés'),
  'Signalétique deliverables must cover message hierarchy and wording.',
);
check(
  faqSource.includes('Comment analysez-vous les flux de piétons et de chariots élévateurs ?'),
  'Plans FAQ must explain pedestrian and forklift flow analysis.',
);
check(
  faqSource.includes('L’étude peut-elle concerner un entrepôt en extension ou en réorganisation ?'),
  'Plans FAQ must cover warehouse extension and reorganization intent.',
);
check(
  faqSource.includes('Le plan inclut-il automatiquement le marquage au sol et les panneaux ?'),
  'Plans FAQ must clarify scope boundaries with marking and signage.',
);
check(
  serviceSource.includes('origines et destinations') &&
    serviceSource.includes('zones de congestion'),
  'Plans service content must describe the flow diagnosis.',
);
check(
  serviceSource.includes('Liste des points à arbitrer'),
  'Plans deliverables must include points for client review.',
);
check(
  faqSource.includes('Quels formats de plans pouvez-vous utiliser pour commencer l’étude ?'),
  'Plans FAQ must explain the information needed to scope a study.',
);
check(faqSource.includes('export const METHODOLOGY_FAQS'), 'Methodology FAQ data must be defined.');
check(
  faqSource.includes('Qui valide les plans, les règles et les choix proposés ?'),
  'Methodology FAQ must clarify client-side validation responsibilities.',
);
check(
  faqSource.includes(
    'La méthodologie comprend-elle automatiquement le marquage et la pose des panneaux ?',
  ),
  'Methodology FAQ must clarify service scope boundaries.',
);
check(
  siteSource.includes('Diagnostiquer le site et ses usages') &&
    siteSource.includes('Contrôler et transmettre les éléments de clôture'),
  'Methodology steps must cover diagnosis through project close-out.',
);
check(
  appSource.includes('AccordionList items={METHODOLOGY_FAQS}'),
  'Methodology page must render its dedicated FAQ.',
);
check(faqSource.includes('export const SECTORS_FAQS'), 'Sectors FAQ data must be defined.');
check(
  faqSource.includes('Quels secteurs accompagne RIAS Concept au Maroc ?'),
  'Sectors FAQ must identify the environments covered.',
);
check(
  faqSource.includes(
    'Quelles précautions prévoir pour un site agroalimentaire, pharmaceutique ou chimique ?',
  ),
  'Sectors FAQ must address specialist-environment constraints without making blanket claims.',
);
check(
  appSource.includes('AccordionList items={SECTORS_FAQS}'),
  'Sectors page must render its dedicated FAQ.',
);
check(
  appSource.includes('Partir des usages réels du site') &&
    appSource.includes('Les paramètres qui orientent la réponse'),
  'Sectors page must explain environment-specific assessment criteria.',
);
check(
  appSource.includes('Éléments utiles au cadrage') &&
    appSource.includes('Ce qui est précisé dans la proposition'),
  'Methodology page must explain project inputs and proposal scope.',
);
check(
  guideSource.includes("dateModified: '2026-12-27'"),
  'Updated resource guides must carry the content revision date.',
);
check(
  guideSource.includes('responsables logistique, production et HSE'),
  'Priority warehouse guide must identify its professional audience.',
);
const warehouseGuideMeta =
  metaSource
    .split("  '/ressources/organiser-allees-entrepot/': {")[1]
    ?.split("  '/ressources/signaletique-site-industriel/': {")[0] || '';
check(
  warehouseGuideMeta.includes("primaryKeyword: 'organiser allées entrepôt Maroc'"),
  'Warehouse guide must target its localized editorial keyword.',
);
check(
  warehouseGuideMeta.includes("title: 'Organiser les allées d’un entrepôt au Maroc | Guide RIAS'"),
  'Warehouse guide title must include its local context.',
);
check(
  guideSource.includes(
    'Comment adapter le plan des allées à une extension ou à un nouvel agencement ?',
  ),
  'Warehouse guide FAQ must address layout changes and extensions.',
);
check(
  guideSource.includes('Qui doit valider l’organisation des allées et des zones de stockage ?'),
  'Warehouse guide FAQ must clarify operational validation responsibilities.',
);

const signageGuideMeta =
  metaSource
    .split("  '/ressources/signaletique-site-industriel/': {")[1]
    ?.split("  '/ressources/separer-flux-pietons-engins/': {")[0] || '';
check(
  signageGuideMeta.includes("primaryKeyword: 'concevoir signalétique site industriel'"),
  'Signage guide must own an informational design keyword distinct from the commercial service page.',
);
check(
  signageGuideMeta.includes("title: 'Concevoir la signalétique d’un site industriel | Guide RIAS'"),
  'Signage guide title must express practical editorial intent.',
);
check(
  signageGuideMeta.includes("'plan de signalétique usine'"),
  'Signage guide metadata must cover planning intent.',
);
check(
  signageGuideMeta.includes("'inventaire panneaux site industriel'"),
  'Signage guide metadata must cover signage inventory intent.',
);
check(
  signageGuideMeta.includes("primaryKeyword: 'concevoir signalétique site industriel'") &&
    !signageGuideMeta.includes("primaryKeyword: 'signalétique industrielle Maroc'"),
  'Signage guide must not take the commercial service primary keyword.',
);
check(
  guideSource.includes('construire-plan-signaletique') &&
    guideSource.includes('Champs utiles pour suivre chaque panneau dans le plan'),
  'Signage guide must explain how to create a usable signage plan.',
);
check(
  guideSource.includes(
    'Comment préparer un plan de signalétique avant de commander les panneaux ?',
  ),
  'Signage guide FAQ must cover preparation of a signage plan.',
);
check(
  guideSource.includes('Comment vérifier qu’un panneau sera compris par ses utilisateurs ?'),
  'Signage guide FAQ must cover user-based legibility checks.',
);
check(
  guideSource.includes('Quels panneaux prévoir pour les visiteurs et les chauffeurs ?'),
  'Signage guide FAQ must cover visitor and driver wayfinding.',
);

const separationGuideMeta =
  metaSource
    .split("  '/ressources/separer-flux-pietons-engins/': {")[1]
    ?.split("  '/ressources/prix-marquage-au-sol-industriel-maroc/': {")[0] || '';
check(
  separationGuideMeta.includes("primaryKeyword: 'séparer piétons et engins en entrepôt'"),
  'Pedestrian/vehicle guide must target informational separation intent.',
);
check(
  separationGuideMeta.includes("title: 'Séparer piétons et engins en entrepôt | Guide RIAS'"),
  'Pedestrian/vehicle guide title must distinguish its editorial intent.',
);
check(
  separationGuideMeta.includes("'analyse coactivité piétons chariots'") &&
    separationGuideMeta.includes("'points de croisement piétons engins'"),
  'Pedestrian/vehicle guide metadata must cover coactivity and crossing analysis.',
);
check(
  !separationGuideMeta.includes("primaryKeyword: 'plan de circulation usine Maroc'"),
  'Pedestrian/vehicle guide must not take the commercial circulation-plan primary keyword.',
);
check(
  guideSource.includes('documenter-points-conflit') &&
    guideSource.includes('Fiche de revue à compléter pendant l’observation terrain'),
  'Pedestrian/vehicle guide must provide a practical conflict-review worksheet.',
);
check(
  guideSource.includes('Quels éléments faut-il observer avant de séparer les flux ?'),
  'Pedestrian/vehicle guide FAQ must cover site observation.',
);
check(
  guideSource.includes('Qui doit valider les mesures de séparation piétons-engins ?'),
  'Pedestrian/vehicle guide FAQ must clarify validation responsibilities.',
);

const priceGuideMeta =
  metaSource
    .split("  '/ressources/prix-marquage-au-sol-industriel-maroc/': {")[1]
    ?.split('  }')[0] || '';
check(
  priceGuideMeta.includes("primaryKeyword: 'prix marquage au sol industriel Maroc'"),
  'Price guide must own the pricing-specific informational keyword.',
);
check(
  priceGuideMeta.includes("title: 'Prix du marquage au sol industriel au Maroc | Guide RIAS'"),
  'Price guide title must include Morocco and editorial intent.',
);
check(
  priceGuideMeta.includes("'devis marquage au sol industriel Maroc'") &&
    priceGuideMeta.includes("'comparaison devis marquage industriel'"),
  'Price guide metadata must cover quote comparison intent.',
);
check(
  guideSource.includes('grille-comparaison-devis') &&
    guideSource.includes('Grille de lecture pour rapprocher plusieurs offres'),
  'Price guide must provide a practical quote-comparison grid.',
);
check(
  guideSource.includes('Que doit contenir un devis de marquage au sol industriel ?'),
  'Price guide FAQ must explain quote contents.',
);
check(
  guideSource.includes('Peut-on comparer les tarifs au mètre carré entre prestataires ?'),
  'Price guide FAQ must qualify per-square-metre comparisons.',
);
check(
  guideSource.includes('Aucun prix moyen non vérifié') ||
    guideSource.includes('Un tarif au mètre carré isolé'),
  'Price guide must avoid unsupported price claims.',
);

const faqMeta = metaSource.split("  '/faq/': {")[1]?.split("  '/contact/': {")[0] || '';
check(
  faqMeta.includes("primaryKeyword: 'FAQ organisation industrielle Maroc'"),
  'FAQ page must own the broad informational FAQ keyword.',
);
check(
  faqMeta.includes("title: 'FAQ organisation industrielle au Maroc | RIAS Concept'"),
  'FAQ title must identify its subject and Morocco.',
);
check(
  faqMeta.includes("'différence plan circulation marquage signalétique'") &&
    faqMeta.includes("'étude flux usine entrepôt Maroc'"),
  'FAQ metadata must cover the main comparison and project-preparation intents.',
);
check(
  faqSource.includes(
    'Quelle est la différence entre un plan de circulation, le marquage au sol et la signalétique ?',
  ),
  'FAQ must clearly distinguish the three complementary services.',
);
check(
  faqSource.includes(
    'Peut-on regrouper l’étude des flux, le marquage au sol et la signalétique dans un même projet ?',
  ),
  'FAQ must explain when services can be coordinated.',
);
check(
  faqSource.includes('Faut-il déjà disposer d’un plan technique pour demander une étude ?'),
  'FAQ must clarify the documents needed for a first exchange.',
);
check(
  faqSource.includes(
    'Quels interlocuteurs doivent participer à la validation d’un projet industriel ?',
  ),
  'FAQ must identify the stakeholders involved in project validation.',
);
check(
  faqSource.includes(
    'Comment préparer une intervention lorsque l’usine ou l’entrepôt reste en activité ?',
  ),
  'FAQ must cover intervention planning at an active site.',
);
check(
  faqSource.includes(
    'Quels formats de plans pouvez-vous utiliser pour commencer l’étude ? Un plan PDF',
  ) === false,
  'Plans FAQ must not contain a duplicated question inside its answer.',
);

const expertisesMeta =
  metaSource.split("  '/expertises/': {")[1]?.split("  '/marquage-au-sol-industriel/': {")[0] || '';
check(
  expertisesMeta.includes("primaryKeyword: 'organisation industrielle Maroc'"),
  'Expertises hub must own the broad organisation-industrielle keyword.',
);
check(
  expertisesMeta.includes("title: 'Expertises en organisation industrielle au Maroc | RIAS'"),
  'Expertises hub title must express its broad hub intent and Morocco.',
);
check(
  expertisesMeta.includes("'organisation flux usine entrepôt'") &&
    expertisesMeta.includes("'expertises industrielles Casablanca'"),
  'Expertises hub must cover the cross-service and local semantic cluster.',
);
check(
  appSource.includes('Quelle expertise correspond à votre besoin actuel ?'),
  'Expertises hub must help visitors identify the right service starting point.',
);
check(
  appSource.includes('Les déplacements sont à clarifier') &&
    appSource.includes('Les parcours doivent être matérialisés') &&
    appSource.includes('Les espaces doivent être identifiés'),
  'Expertises hub must distinguish the three user needs.',
);
check(
  appSource.includes('Le plan, le marquage et la signalétique sont complémentaires'),
  'Expertises hub must explain the complementary but distinct scope of each service.',
);

const legalNoticeMeta =
  metaSource.split("  '/mentions-legales/': {")[1]?.split("  '/confidentialite/': {")[0] || '';
check(
  legalNoticeMeta.includes("primaryKeyword: 'mentions légales RIAS Concept'"),
  'Legal notice page must retain its brand/legal-information intent.',
);
check(
  appSource.includes('5. Objet du site') && appSource.includes('{COMPANY.descriptionFr}'),
  'Legal notice must explain the website purpose using the maintained company description, not duplicated claims.',
);
check(
  appSource.includes('Registre de Commerce (RC)') &&
    appSource.includes('Identifiant Commun de l’Entreprise (ICE)'),
  'Legal notice must keep the company registration identifiers visible.',
);
check(
  appSource.includes('Directeur de la publication') &&
    appSource.includes('{COMPANY.hostingProvider}'),
  'Legal notice must keep the publication director and hosting provider visible.',
);

const privacyMeta = metaSource.split("  '/confidentialite/': {")[1]?.split('  },')[0] || '';
check(
  privacyMeta.includes("primaryKeyword: 'politique de confidentialité RIAS Concept'"),
  'Privacy page must retain its brand/legal-information intent.',
);
check(
  privacyMeta.includes("'protection données personnelles entreprise Maroc'") &&
    privacyMeta.includes("'cookies mesure audience consentement'"),
  'Privacy metadata must cover personal-data and consent topics.',
);
check(
  appSource.includes('8. Mise à jour de cette politique') &&
    appSource.includes('7. Vos droits et contact'),
  'Privacy page must explain rights/contact and policy updates.',
);
check(
  appSource.includes('Les catégories exactes de traceurs') &&
    appSource.includes('Aucune durée chiffrée n’est annoncée ici'),
  'Privacy page must disclose that cookie inventory and retention periods require operational confirmation.',
);
check(
  appSource.includes('Resend, prestataire d’acheminement des e-mails') &&
    appSource.includes('Cloudflare fournit l’hébergement'),
  'Privacy page must identify the stated technical service providers.',
);
check(
  appSource.includes('Google Tag Manager est conditionnée à votre acceptation'),
  'Privacy page must explain the consent condition for audience measurement.',
);

const contactMeta =
  metaSource.split("  '/contact/': {")[1]?.split("  '/mentions-legales/': {")[0] || '';
check(
  contactMeta.includes("primaryKeyword: 'devis marquage signalétique industrielle Maroc'"),
  'Contact page must own the commercial quote/contact intent.',
);
check(
  contactMeta.includes("title: 'Contact & devis industriel au Maroc | RIAS Concept'"),
  'Contact title must state quote intent and Morocco.',
);
check(
  contactMeta.includes("'devis marquage au sol industriel Maroc'") &&
    contactMeta.includes("'devis signalétique industrielle Maroc'"),
  'Contact metadata must cover quote intent for the main service families.',
);
check(
  appSource.includes(
    'Vous recherchez un devis de marquage au sol industriel, de signalétique ou de plan de circulation au Maroc ?',
  ),
  'Contact hero must state the three commercial request types and Moroccan scope.',
);
check(
  appSource.includes('Décrivez votre besoin pour préparer l’étude'),
  'Contact page must provide a clear form introduction.',
);
check(
  appSourceFlat.includes('Les informations facultatives peuvent être précisées plus tard'),
  'Contact page must clarify that optional project details can be supplied later.',
);

const aboutMeta = metaSource.split("  '/a-propos/': {")[1]?.split("  '/ressources/': {")[0] || '';
check(
  aboutMeta.includes("primaryKeyword: 'RIAS Concept Casablanca'"),
  'About page must own the brand and local entity query.',
);
check(
  aboutMeta.includes("title: 'RIAS Concept Casablanca | Organisation industrielle'"),
  'About page title must identify the company and its location.',
);
check(
  aboutMeta.includes("'entreprise marquage au sol industriel Casablanca'") &&
    aboutMeta.includes("'entreprise signalétique industrielle Maroc'"),
  'About metadata must cover the company and its two principal service areas.',
);
check(
  appSource.includes('Du diagnostic des flux à leur matérialisation sur le site'),
  'About page must explain how the three expertise areas relate.',
);
check(
  appSource.includes('La zone prioritaire annoncée est {COMPANY.serviceArea}'),
  'About page must state the declared service area without implying nationwide coverage.',
);
check(
  appSource.includes('Découvrir les plans de circulation') &&
    appSource.includes('Découvrir le marquage au sol') &&
    appSource.includes('Découvrir la signalétique'),
  'About page must link to all three dedicated service pages.',
);

const resourcesMeta =
  metaSource
    .split("  '/ressources/': {")[1]
    ?.split("  '/ressources/organiser-allees-entrepot/': {")[0] || '';
check(
  resourcesMeta.includes("primaryKeyword: 'guides pratiques site industriel Maroc'"),
  'Resources hub must target broad practical-guide intent, not a commercial service keyword.',
);
check(
  resourcesMeta.includes("title: 'Guides pratiques industriels au Maroc | RIAS Concept'"),
  'Resources hub title must reflect editorial intent.',
);
check(
  appSource.includes('Des guides pour comprendre, des expertises pour passer à l’action'),
  'Resources hub must distinguish educational guides from service pages.',
);
check(
  appSource.includes('Questions fréquentes sur les guides RIAS Concept'),
  'Resources hub must provide a dedicated FAQ.',
);
check(
  appSource.includes('Les guides remplacent-ils une étude sur site ou les consignes HSE ?'),
  'Resources FAQ must clarify that guides do not replace site-specific validation.',
);
check(
  appSource.includes('Choisissez selon la question opérationnelle à traiter'),
  'Resources hub must help users select a relevant guide.',
);
check(
  appSource.includes('href="/plans-circulation-industrielle/"') &&
    appSource.includes('href="/signaletique-industrielle/"'),
  'Resources hub must link to the relevant commercial service pages.',
);

const llms = read('public/llms.txt');
const llmsUrls = [...llms.matchAll(/https:\/\/riasconcept\.sarl(\/[^\s)]+)/gu)].map(
  (match) => match[1],
);
for (const route of llmsUrls)
  check(knownRoutes.has(route), `llms.txt links to an unknown route: ${route}`);

check(
  read('src/lib/structured-data.ts').includes("'@id': `${base}/#organization`"),
  'Structured data must expose a stable organization @id.',
);
check(
  read('src/lib/structured-data.ts').includes("'@type': 'Service'"),
  'Service structured data is missing.',
);
check(
  read('src/lib/structured-data.ts').includes('serviceType: meta.h1'),
  'Service schema type must use the visible French service heading.',
);
const structuredDataSource = read('src/lib/structured-data.ts');
check(
  (structuredDataSource.match(/areaServed: COMPANY\.serviceArea/g) || []).length >= 3,
  'Organization, contact point and service schema must use the maintained service-area statement.',
);
check(
  !structuredDataSource.includes("'@type': 'Country', name: 'Maroc'"),
  'Structured data must not imply nationwide service coverage when the declared service area is regional.',
);
check(
  read('src/lib/structured-data.ts').includes("'@type': 'BreadcrumbList'"),
  'Breadcrumb structured data is missing.',
);

if (failures.length) {
  console.error(`SEO tests failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    `SEO tests passed: ${routes.length} canonical routes, ${sitemapUrls.length} sitemap URLs, unique titles, crawler groups, llms.txt links and structured-data markers validated.`,
  );
}

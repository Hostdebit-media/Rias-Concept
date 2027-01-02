import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { Writable } from 'node:stream';
import { createServer } from 'vite';

const root = process.cwd();
const distDir = path.join(root, 'dist');
let vite;

function escapeAttribute(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

function updateTag(html, pattern, attributes) {
  let found = false;
  const updated = html.replace(pattern, (tag) => {
    found = true;
    let nextTag = tag;
    for (const [name, value] of Object.entries(attributes)) {
      const escaped = escapeAttribute(value);
      const attribute = new RegExp(`\\b${name}="[^"]*"`, 'i');
      if (attribute.test(nextTag)) {
        nextTag = nextTag.replace(attribute, `${name}="${escaped}"`);
      } else {
        nextTag = nextTag.replace(/>$/, ` ${name}="${escaped}">`);
      }
    }
    return nextTag;
  });
  if (!found) throw new Error(`Could not find an HTML tag matching ${pattern}.`);
  return updated;
}

function updateMeta(html, attribute, name, content) {
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}="${name}")[^>]*>`, 'i');
  return updateTag(html, pattern, { content });
}

function setRouteHead(template, route, meta, siteUrl, getRouteJsonLd) {
  const canonical = `${siteUrl}${route}`;
  const imagePath = meta.ogImage || '/images/organisation-industrielle-entrepot-maroc.webp';
  const imageUrl = `${siteUrl}${imagePath}`;
  const imageWidth = meta.ogImageWidth;
  const imageHeight = meta.ogImageHeight;
  const imageAlt =
    meta.ogImageAlt ||
    'Illustration d’organisation des circulations et du marquage au sol industriel';
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeAttribute(meta.title)}</title>`,
  );
  html = updateMeta(html, 'name', 'description', meta.description);
  html = updateMeta(html, 'name', 'robots', meta.indexable ? 'index,follow' : 'noindex,nofollow');
  html = updateMeta(html, 'property', 'og:locale', 'fr_MA');
  html = updateMeta(html, 'property', 'og:site_name', 'RIAS Concept');
  html = updateMeta(html, 'property', 'og:type', 'website');
  html = updateMeta(html, 'property', 'og:title', meta.title);
  html = updateMeta(html, 'property', 'og:description', meta.description);
  html = updateMeta(html, 'property', 'og:url', canonical);
  html = updateMeta(html, 'property', 'og:image', imageUrl);
  html = updateMeta(html, 'property', 'og:image:alt', imageAlt);
  html = updateMeta(html, 'property', 'og:image:type', 'image/webp');
  html = updateMeta(html, 'property', 'og:image:width', String(imageWidth));
  html = updateMeta(html, 'property', 'og:image:height', String(imageHeight));
  html = updateMeta(html, 'name', 'twitter:title', meta.title);
  html = updateMeta(html, 'name', 'twitter:description', meta.description);
  html = updateMeta(html, 'name', 'twitter:image', imageUrl);
  html = updateMeta(html, 'name', 'twitter:image:alt', imageAlt);
  html = updateTag(html, /<link\b(?=[^>]*\brel="canonical")[^>]*>/i, { href: canonical });

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': getRouteJsonLd(route, siteUrl),
  }).replace(/</g, '\\u003c');
  return html.replace(
    '</head>',
    `<script id="rias-jsonld" type="application/ld+json">${jsonLd}</script>\n  </head>`,
  );
}

function setNotFoundHead(template) {
  const title = 'Page introuvable | RIAS Concept';
  const description =
    'Cette page RIAS Concept est introuvable. Revenez à l’accueil pour explorer nos expertises.';
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeAttribute(title)}</title>`,
  );
  html = updateMeta(html, 'name', 'description', description);
  html = updateMeta(html, 'name', 'robots', 'noindex,nofollow');
  html = updateMeta(html, 'property', 'og:title', title);
  html = updateMeta(html, 'property', 'og:description', description);
  html = updateMeta(html, 'name', 'twitter:title', title);
  html = updateMeta(html, 'name', 'twitter:description', description);
  html = html.replace(/<link\b(?=[^>]*\brel="canonical")[^>]*>\s*/i, '');
  html = html.replace(/<meta\b(?=[^>]*\bproperty="og:url")[^>]*>\s*/i, '');
  return html;
}

async function renderPageMarkup(App, initialRoute) {
  // Route pages are lazy chunks. Streaming emits inline scripts ($RB/$RV)
  // that our CSP blocks (no 'unsafe-inline'), which leaves Suspense content
  // hidden and breaks hydration (React error #419). First pass streams until
  // every lazy chunk is resolved, then a second synchronous pass produces
  // plain markup with no inline scripts.
  const { renderToPipeableStream, renderToString } = await import('react-dom/server');
  const element = createElement(App, { initialRoute });
  const streamReady = new Promise((resolveStream, rejectStream) => {
    const sink = new Writable({
      write(_chunk, _encoding, callback) {
        callback();
      },
    });
    sink.on('finish', resolveStream);
    sink.on('error', rejectStream);
    const { pipe } = renderToPipeableStream(element, {
      onAllReady() {
        pipe(sink);
      },
      onError(error) {
        rejectStream(error);
      },
    });
  });
  await streamReady;
  const fullMarkup = renderToString(element);
  const preloadPattern = /<link\b(?=[^>]*\brel="preload")[^>]*>/gi;
  const preloadLinks = [...fullMarkup.matchAll(preloadPattern)].map(([tag]) => tag);
  const markup = fullMarkup.replace(preloadPattern, '');
  if (/<script[^>]*>(?!$)/i.test(markup)) {
    throw new Error(`Prerender produced an inline executable script for route ${initialRoute}.`);
  }
  return { markup, preloadLinks };
}

function addPreloadLinks(html, preloadLinks) {
  if (preloadLinks.length === 0) return html;
  return html.replace('</head>', `${preloadLinks.join('\n')}\n  </head>`);
}

try {
  vite = await createServer({
    mode: 'production',
    server: { middlewareMode: true },
    appType: 'custom',
  });

  const [{ default: App }, site, structuredData] = await Promise.all([
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/data/site.ts'),
    vite.ssrLoadModule('/src/lib/structured-data.ts'),
  ]);
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
  const rootPattern = /<div id="root"><\/div>/;
  if (!rootPattern.test(template))
    throw new Error('Built index.html is missing the empty app root.');

  for (const [route, meta] of Object.entries(site.ROUTE_META)) {
    const rendered = await renderPageMarkup(App, route);
    const page = addPreloadLinks(
      setRouteHead(template, route, meta, site.SITE_URL, structuredData.getRouteJsonLd),
      rendered.preloadLinks,
    ).replace(rootPattern, `<div id="root">${rendered.markup}</div>`);
    const relativeDir = route === '/' ? '' : route.replace(/^\/+|\/+$/g, '');
    const outputPath = path.join(distDir, relativeDir, 'index.html');
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, page);
  }

  const notFoundMarkup = (await renderPageMarkup(App, null)).markup;
  const notFound = setNotFoundHead(template).replace(
    rootPattern,
    `<div id="root">${notFoundMarkup}</div>`,
  );
  await writeFile(path.join(distDir, '404.html'), notFound);
  process.stdout.write(
    `Prerendered ${Object.keys(site.ROUTE_META).length} routes and a 404 page.\n`,
  );
} finally {
  if (vite) await vite.close();
}

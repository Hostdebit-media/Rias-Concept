import { COMPANY, ROUTE_META, SITE_URL, type CanonicalRoute } from '../data/site';

function upsertMeta(selector: string, attrs: Record<string, string>): void {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

function upsertLink(rel: string, href: string): void {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function removeLink(rel: string): void {
  document.head.querySelector(`link[rel="${rel}"]`)?.remove();
}

function setJsonLd(data: Record<string, unknown>[]): void {
  const existing = document.head.querySelector('#rias-jsonld');
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.id = 'rias-jsonld';
  script.type = 'application/ld+json';
  script.text = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': data,
  });
  document.head.appendChild(script);
}

export function applySEO(route: CanonicalRoute | null): void {
  const isNotFound = route === null;
  const meta = route
    ? ROUTE_META[route]
    : {
        title: 'Page introuvable | RIAS Concept',
        description:
          'Cette page RIAS Concept est introuvable. Revenez à l’accueil pour explorer nos expertises.',
        h1: 'Page introuvable',
        breadcrumbLabel: '404',
        indexable: false,
        pageType: 'error' as const,
        ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
        ogImageWidth: 1376,
        ogImageHeight: 768,
      };

  const canonicalUrl = route ? `${SITE_URL}${route}` : '';
  const ogImageUrl = `${SITE_URL}${meta.ogImage}`;

  document.title = meta.title;
  upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });
  upsertMeta('meta[name="robots"]', {
    name: 'robots',
    content: isNotFound || !meta.indexable ? 'noindex,nofollow' : 'index,follow',
  });
  if (isNotFound) removeLink('canonical');
  else upsertLink('canonical', canonicalUrl);

  upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'fr_MA' });
  upsertMeta('meta[property="og:site_name"]', {
    property: 'og:site_name',
    content: COMPANY.brandName,
  });
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: meta.description,
  });
  if (!isNotFound) {
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
  }
  const defaultImageAlt =
    'Illustration d’organisation des circulations et du marquage au sol industriel';
  const imageAlt = ('ogImageAlt' in meta && meta.ogImageAlt) || defaultImageAlt;
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImageUrl });
  upsertMeta('meta[property="og:image:alt"]', {
    property: 'og:image:alt',
    content: imageAlt,
  });
  upsertMeta('meta[property="og:image:type"]', {
    property: 'og:image:type',
    content: 'image/webp',
  });
  upsertMeta('meta[property="og:image:width"]', {
    property: 'og:image:width',
    content: String(meta.ogImageWidth),
  });
  upsertMeta('meta[property="og:image:height"]', {
    property: 'og:image:height',
    content: String(meta.ogImageHeight),
  });
  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: meta.description,
  });
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImageUrl });
  upsertMeta('meta[name="twitter:image:alt"]', {
    name: 'twitter:image:alt',
    content: imageAlt,
  });

  if (isNotFound) {
    setJsonLd([]);
    return;
  }

  // Structured-data builders pull every guide/FAQ payload; load that chunk
  // lazily instead of forcing it into the entry bundle. The prerendered
  // HTML already carries the correct JSON-LD for crawlers and first paint.
  void import('./structured-data')
    .then(({ getRouteJsonLd }) => {
      setJsonLd(getRouteJsonLd(route, SITE_URL));
    })
    .catch(() => {
      // Keep the prerendered JSON-LD already in the DOM.
    });
}

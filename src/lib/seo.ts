import { COMPANY, CanonicalRoute, FAQ_GROUPS, GUIDES, ROUTE_META, SERVICES, SERVICE_FAQS, SITE_URL } from '../data/site';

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
        description: 'Cette page RIAS Concept est introuvable. Revenez à l’accueil pour explorer nos expertises.',
        h1: 'Page introuvable',
        breadcrumbLabel: '404',
        indexable: false,
        pageType: 'error' as const,
        ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
      };

  const canonicalUrl = route ? `${SITE_URL}${route}` : `${SITE_URL}/404`;
  const ogImageUrl = `${SITE_URL}${meta.ogImage || '/images/organisation-industrielle-entrepot-maroc.webp'}`;

  document.title = meta.title;
  upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });
  upsertMeta('meta[name="robots"]', {
    name: 'robots',
    content: isNotFound || !meta.indexable ? 'noindex,nofollow' : 'index,follow',
  });
  upsertLink('canonical', canonicalUrl);

  upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'fr_MA' });
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: COMPANY.brandName });
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: meta.description });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImageUrl });
  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: meta.description });
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImageUrl });

  if (isNotFound) {
    setJsonLd([]);
    return;
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: COMPANY.brandName,
      legalName: `${COMPANY.brandName} ${COMPANY.legalForm}`,
      url: `${SITE_URL}/`,
      foundingDate: String(COMPANY.foundedYear),
      email: COMPANY.email,
      telephone: COMPANY.phoneE164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Lotissement El Azhar, partie 1-4, rue 3, n°150, 2e étage, appartement n°3, Hay Sidi Moumen',
        postalCode: '20400',
        addressLocality: 'Casablanca',
        addressCountry: 'MA',
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Casablanca-Settat',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: COMPANY.brandName,
      inLanguage: 'fr-MA',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'fr-MA',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  ];

  // Breadcrumbs for non-home pages
  if (route !== '/') {
    const items: { '@type': string; position: number; name: string; item: string }[] = [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
    ];
    const isService =
      route === '/marquage-au-sol-industriel/' ||
      route === '/signaletique-industrielle/' ||
      route === '/plans-circulation-industrielle/';
    if (isService) {
      items.push({ '@type': 'ListItem', position: 2, name: 'Expertises', item: `${SITE_URL}/expertises/` });
      items.push({ '@type': 'ListItem', position: 3, name: meta.breadcrumbLabel, item: canonicalUrl });
    } else if (route.startsWith('/ressources/') && route !== '/ressources/') {
      items.push({ '@type': 'ListItem', position: 2, name: 'Ressources', item: `${SITE_URL}/ressources/` });
      items.push({ '@type': 'ListItem', position: 3, name: meta.breadcrumbLabel, item: canonicalUrl });
    } else {
      items.push({ '@type': 'ListItem', position: 2, name: meta.breadcrumbLabel, item: canonicalUrl });
    }
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items });
  }

  if (route === '/contact/') {
    graph.push({
      '@type': 'ContactPage',
      name: meta.title,
      url: canonicalUrl,
      mainEntity: { '@id': `${SITE_URL}/#organization` },
    });
  }

  // Service schema strictly on service pages
  const matchedService = SERVICES.find((s) => s.route === route);
  if (matchedService) {
    graph.push({
      '@type': 'Service',
      name: matchedService.title,
      description: matchedService.summary,
      url: canonicalUrl,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'AdministrativeArea', name: 'Casablanca-Settat' },
      serviceType: matchedService.shortTitle,
    });
    graph.push({
      '@type': 'FAQPage',
      mainEntity: SERVICE_FAQS[matchedService.id].map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  if (route === '/faq/') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_GROUPS.flatMap((group) =>
        group.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        }))
      ),
    });
  }

  const guide = GUIDES.find((item) => item.route === route);
  if (guide) {
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: guide.title,
      description: guide.excerpt,
      image: [`${SITE_URL}${meta.ogImage || '/images/organisation-industrielle-entrepot-maroc.webp'}`],
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      articleSection: guide.category,
      inLanguage: 'fr-MA',
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    });
  }

  setJsonLd(graph);
}

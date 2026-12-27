import { COMPANY } from '../data/company';
import { FAQ_GROUPS, SERVICE_FAQS } from '../data/faq';
import { GUIDES } from '../data/guides';
import { ROUTE_META, type RouteMeta } from '../data/seo-meta';
import type { CanonicalRoute } from '../data/routes';

export type JsonLdNode = Record<string, unknown>;

const SERVICE_ROUTES = new Set<CanonicalRoute>([
  '/marquage-au-sol-industriel/',
  '/signaletique-industrielle/',
  '/plans-circulation-industrielle/',
]);

const SERVICE_FAQS_BY_ROUTE: Partial<Record<CanonicalRoute, (typeof SERVICE_FAQS)[keyof typeof SERVICE_FAQS]>> = {
  '/marquage-au-sol-industriel/': SERVICE_FAQS.marquage,
  '/signaletique-industrielle/': SERVICE_FAQS.signaletique,
  '/plans-circulation-industrielle/': SERVICE_FAQS.plans,
};

function siteBase(siteUrl: string): string {
  return siteUrl.replace(/\/+$/, '');
}

function absoluteUrl(siteUrl: string, path: string): string {
  return `${siteBase(siteUrl)}${path.startsWith('/') ? path : `/${path}`}`;
}

function imageObject(
  siteUrl: string,
  path: string,
  width?: number,
  height?: number,
  caption?: string
): JsonLdNode {
  const image: JsonLdNode = {
    '@type': 'ImageObject',
    url: absoluteUrl(siteUrl, path),
    contentUrl: absoluteUrl(siteUrl, path),
  };
  if (width !== undefined) image.width = width;
  if (height !== undefined) image.height = height;
  if (caption) image.caption = caption;
  return image;
}

export function organizationSchema(siteUrl: string): JsonLdNode {
  const base = siteBase(siteUrl);
  return {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: COMPANY.brandName,
    legalName: `${COMPANY.brandName} ${COMPANY.legalForm}`,
    description: COMPANY.descriptionFr,
    foundingDate: String(COMPANY.foundedYear),
    url: `${base}/`,
    logo: imageObject(base, COMPANY.logoPath, 512, 512),
    image: imageObject(base, COMPANY.primaryImagePath, 1376, 768),
    email: COMPANY.email,
    telephone: COMPANY.phoneE164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY.streetAddress,
      postalCode: COMPANY.postalCode,
      addressLocality: COMPANY.addressLocality,
      addressRegion: COMPANY.addressRegion,
      addressCountry: COMPANY.addressCountry,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Casablanca-Settat' },
      { '@type': 'AdministrativeArea', name: 'Régions voisines du Maroc' },
      { '@type': 'Country', name: 'Maroc' },
    ],
    knowsAbout: COMPANY.knowsAbout,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: COMPANY.phoneE164,
      email: COMPANY.email,
      areaServed: 'MA',
    },
  };
}

function getPageType(route: CanonicalRoute): string {
  if (route === '/ressources/') return 'CollectionPage';
  return 'WebPage';
}

function breadcrumbNodes(route: CanonicalRoute, meta: RouteMeta, canonical: string, siteUrl: string): JsonLdNode[] {
  if (route === '/') return [];

  const base = siteBase(siteUrl);
  const items: JsonLdNode[] = [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${base}/` },
  ];
  const guide = GUIDES.find((item) => item.route === route);

  if (SERVICE_ROUTES.has(route)) {
    items.push({ '@type': 'ListItem', position: 2, name: 'Expertises', item: `${base}/expertises/` });
    items.push({ '@type': 'ListItem', position: 3, name: meta.breadcrumbLabel, item: canonical });
  } else if (guide) {
    items.push({ '@type': 'ListItem', position: 2, name: 'Ressources', item: `${base}/ressources/` });
    items.push({ '@type': 'ListItem', position: 3, name: meta.breadcrumbLabel, item: canonical });
  } else {
    items.push({ '@type': 'ListItem', position: 2, name: meta.breadcrumbLabel, item: canonical });
  }

  return [{ '@type': 'BreadcrumbList', itemListElement: items }];
}

export function getRouteJsonLd(route: CanonicalRoute, siteUrl: string): JsonLdNode[] {
  const base = siteBase(siteUrl);
  const meta = ROUTE_META[route];
  const canonical = `${base}${route}`;
  const imagePath = meta.ogImage || COMPANY.primaryImagePath;
  const guide = GUIDES.find((item) => item.route === route);
  const serviceFaqs = SERVICE_FAQS_BY_ROUTE[route];
  const graph: JsonLdNode[] = [
    organizationSchema(base),
    {
      '@type': 'WebSite',
      '@id': `${base}/#website`,
      url: `${base}/`,
      name: COMPANY.brandName,
      description: COMPANY.descriptionFr,
      inLanguage: 'fr-MA',
      publisher: { '@id': `${base}/#organization` },
    },
    {
      '@type': getPageType(route),
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: meta.title,
      description: meta.description,
      inLanguage: 'fr-MA',
      isPartOf: { '@id': `${base}/#website` },
      about: { '@id': `${base}/#organization` },
      primaryImageOfPage: guide
        ? imageObject(base, imagePath, 1376, 768, meta.ogImageAlt)
        : imageObject(base, imagePath),
    },
    ...breadcrumbNodes(route, meta, canonical, base),
  ];

  if (route === '/a-propos/') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${canonical}#about`,
      url: canonical,
      mainEntity: { '@id': `${base}/#organization` },
      isPartOf: { '@id': `${base}/#website` },
    });
  }

  if (route === '/contact/') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonical}#contact`,
      url: canonical,
      mainEntity: { '@id': `${base}/#organization` },
    });
  }

  if (SERVICE_ROUTES.has(route) && serviceFaqs) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: meta.h1,
      description: meta.description,
      url: canonical,
      provider: { '@id': `${base}/#organization` },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Casablanca-Settat' },
        { '@type': 'Country', name: 'Maroc' },
      ],
      serviceType: meta.h1,
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: serviceFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  if (route === '/faq/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: FAQ_GROUPS.flatMap((group) =>
        group.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        }))
      ),
    });
  }

  if (guide) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${canonical}#article`,
      headline: guide.title,
      description: guide.excerpt,
      image: [imageObject(base, imagePath, 1376, 768, meta.ogImageAlt)],
      mainEntityOfPage: { '@id': `${canonical}#webpage` },
      articleSection: guide.category,
      inLanguage: 'fr-MA',
      isAccessibleForFree: true,
      dateModified: guide.dateModified,
      author: { '@id': `${base}/#organization` },
      publisher: { '@id': `${base}/#organization` },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: guide.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  return graph;
}

import assert from 'node:assert/strict';
import { ROUTE_META } from '../src/data/seo-meta.ts';
import { FAQ_GROUPS, GUIDES, SITE_URL } from '../src/data/site.ts';
import { GUIDE_ROUTES } from '../src/data/routes.ts';
import { getRouteJsonLd } from '../src/lib/structured-data.ts';

// Behavior test: execute the JSON-LD builder for every canonical route and
// assert on the generated graph, instead of grepping the builder source.
const SERVICE_ROUTES = new Set([
  '/marquage-au-sol-industriel/',
  '/signaletique-industrielle/',
  '/plans-circulation-industrielle/',
]);

for (const [route, meta] of Object.entries(ROUTE_META)) {
  const graph = getRouteJsonLd(route, SITE_URL);
  const canonical = `${SITE_URL}${route}`;
  const byType = (type) => graph.filter((node) => node['@type'] === type);

  const organization = byType('Organization')[0];
  assert.ok(organization, `${route}: Organization node must be present`);
  assert.equal(
    organization['@id'],
    `${SITE_URL}/#organization`,
    `${route}: stable Organization @id`,
  );
  assert.ok(organization.email && organization.telephone, `${route}: Organization contact data`);

  const website = byType('WebSite')[0];
  assert.equal(website?.['@id'], `${SITE_URL}/#website`, `${route}: WebSite @id`);

  const page = graph.find(
    (node) => node.url === canonical && ['WebPage', 'CollectionPage'].includes(node['@type']),
  );
  assert.ok(page, `${route}: page node with canonical URL must exist`);
  assert.equal(page.name, meta.title, `${route}: page name must be the SEO title`);
  assert.equal(page.description, meta.description, `${route}: page description must match meta`);
  assert.equal(
    page.primaryImageOfPage.width,
    meta.ogImageWidth,
    `${route}: primary image width must come from route meta`,
  );
  assert.equal(
    page.primaryImageOfPage.height,
    meta.ogImageHeight,
    `${route}: primary image height must come from route meta`,
  );
  assert.equal(
    page.primaryImageOfPage.url,
    `${SITE_URL}${meta.ogImage}`,
    `${route}: primary image URL`,
  );

  const breadcrumbs = byType('BreadcrumbList');
  if (route === '/') {
    assert.equal(breadcrumbs.length, 0, 'Homepage must not emit a breadcrumb list');
  } else {
    assert.equal(breadcrumbs.length, 1, `${route}: breadcrumb list must exist`);
    const items = breadcrumbs[0].itemListElement;
    assert.equal(items[0].item, `${SITE_URL}/`, `${route}: breadcrumb must start at home`);
    assert.equal(
      items.at(-1).item,
      canonical,
      `${route}: breadcrumb must end at the canonical URL`,
    );
  }

  if (SERVICE_ROUTES.has(route)) {
    const service = byType('Service')[0];
    assert.ok(service, `${route}: Service node must exist`);
    assert.equal(service.serviceType, meta.h1, `${route}: Service type must use the visible H1`);
    const faq = byType('FAQPage')[0];
    assert.ok(faq && faq.mainEntity.length > 0, `${route}: FAQPage must contain Q&A nodes`);
  }

  if (route === '/faq/') {
    const faq = byType('FAQPage')[0];
    const expected = FAQ_GROUPS.flatMap((group) => group.items).length;
    assert.equal(faq.mainEntity.length, expected, '/faq/: FAQPage must cover every FAQ group item');
  }

  if (route === '/a-propos/')
    assert.ok(byType('AboutPage')[0], '/a-propos/: AboutPage node must exist');
  if (route === '/contact/')
    assert.ok(byType('ContactPage')[0], '/contact/: ContactPage node must exist');

  const guide = GUIDES.find((item) => item.route === route);
  if (guide) {
    const posting = byType('BlogPosting')[0];
    assert.ok(posting, `${route}: BlogPosting node must exist`);
    assert.equal(posting.headline, guide.title, `${route}: BlogPosting headline`);
    assert.equal(posting.dateModified, guide.dateModified, `${route}: BlogPosting dateModified`);
    assert.equal(posting.image[0].width, meta.ogImageWidth, `${route}: BlogPosting image width`);
    assert.equal(posting.image[0].height, meta.ogImageHeight, `${route}: BlogPosting image height`);
    const faq = byType('FAQPage')[0];
    assert.equal(
      faq.mainEntity.length,
      guide.faqs.length,
      `${route}: FAQPage must mirror guide FAQs`,
    );
  }
}

assert.deepEqual(
  [...GUIDE_ROUTES].sort(),
  GUIDES.map((guide) => guide.route).sort(),
  'GUIDE_ROUTES in the app shell must stay in sync with GUIDES data',
);

process.stdout.write(
  `Structured-data behavior passed: ${Object.keys(ROUTE_META).length} routes validated.\\n`,
);

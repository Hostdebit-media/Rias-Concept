# RIAS Concept — Schema.org architecture

## Implementation

`src/lib/structured-data.ts` is the single source for browser and Cloudflare Worker JSON-LD. Each graph uses stable IDs based on the canonical site URL:

- `/#organization`
- `/#website`
- `{canonical}#webpage`
- `{canonical}#service`, `{canonical}#faq` or `{canonical}#article` where applicable

## Graph by page type

| Page | JSON-LD |
|---|---|
| Homepage | Organization, WebSite, WebPage, Breadcrumb omitted for root |
| About | Organization, WebSite, AboutPage, WebPage, BreadcrumbList |
| Contact | Organization, WebSite, ContactPage, WebPage, BreadcrumbList |
| Service | Organization, WebSite, WebPage, Service, visible FAQPage, BreadcrumbList |
| Resources hub | Organization, WebSite, CollectionPage, WebPage, BreadcrumbList |
| Guide | Organization, WebSite, WebPage, Article, BreadcrumbList |
| FAQ | Organization, WebSite, WebPage, visible FAQPage, BreadcrumbList |

## Truth and visibility rules

- No ratings, reviews, employees, certifications, awards, client results or social URLs are marked up.
- RC/ICE/tax identifiers are omitted from JSON-LD until the entity conflict is resolved.
- FAQPage is emitted only where the same questions and answers are visible in the page UI.
- The article author is the organization because the visible byline is “Par RIAS Concept”; no person is invented.
- `sameAs` is omitted until official profile URLs are verified.
- Logo and image URLs are local, crawlable public assets.

## Validation

The static SEO test checks route coverage and structured-data source markers. Runtime validation with Google Rich Results Test, Schema Markup Validator and URL Inspection remains required after deployment. Valid JSON-LD does not guarantee a rich result or AI citation.

References: [Google Organization markup](https://developers.google.com/search/docs/appearance/structured-data/organization), [Google structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [Google supported structured data](https://developers.google.com/search/docs/appearance/structured-data/search-gallery).

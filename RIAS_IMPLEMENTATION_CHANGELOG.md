# RIAS Concept — implementation changelog

Date: 2026-12-24

## Implemented

- Created shared `src/lib/structured-data.ts` for browser and Worker JSON-LD.
- Added stable Organization, WebSite, WebPage, AboutPage, ContactPage, Service, BreadcrumbList, CollectionPage, Article and visible FAQ graphs where applicable.
- Added a 512px public logo asset and richer Open Graph/Twitter image metadata.
- Changed root language declaration to `fr-MA`.
- Made the homepage title unique from the marquage service title.
- Removed the synthetic client-side 404 canonical.
- Added `/ressources/prix-marquage-au-sol-industriel-maroc/` with a no-fabrication quotation methodology guide.
- Added explicit crawler groups, private/API disallows and sitemap reference in `public/robots.txt`.
- Added optional `public/llms.txt` with canonical links and limitations.
- Added the new guide to the sitemap.
- Made the local production server return HTTP 404 for unknown paths.
- Added `npm run test:seo` for dependency-free route, sitemap, robots, metadata and structured-data checks.
- Added all requested audit, strategy, protocol and final documentation files.

## Deliberately not implemented

- No fictional prices, clients, case studies, reviews, ratings, certifications, awards, social URLs or competitor superiority claims.
- No `sameAs`, RC/ICE/tax identifier or Person schema was added without verification.
- No custom MCP server, agent card, `/.well-known/search`, Markdown negotiation or Content-Signal directive was invented.
- No external profile, Search Console property or Cloudflare rule was created without authorization/access.

## Deployment follow-up

- Removed the browser-only `import.meta.env` dependency from the Worker’s structured-data import graph after Cloudflare validation reported `VITE_SITE_URL` as undefined.
- Aligned `wrangler.jsonc` Worker name with the connected CI deployment target: `rias`.

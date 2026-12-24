# RIAS Concept — final SEO/GEO/AEO report

Date: 2026-12-24

## Executive result

The existing website architecture was preserved and its SEO/AI-discovery foundations were strengthened. The changes are locally implemented but cannot be declared production-validated because dependencies were unavailable, the deployed hostname was not reachable from this environment, and no live AI responses were collected.

## Audited

- Repository, Git branch, remote and previous SEO materials
- React/Vite routes, metadata, navigation, visible content and image assets
- Browser SEO helper and Cloudflare Worker SEO rewriting
- robots.txt, sitemap.xml, redirects, headers and local server fallback
- Entity/company data and identifier conflicts
- Existing guides, FAQs, internal linking and contact pathways
- AI crawler guidance and current official search/structured-data guidance

## Fixed or created

- Centralized JSON-LD architecture used by browser and Worker
- Entity description and Morocco/Casablanca disambiguation language
- Unique homepage title and `fr-MA` document language
- Explicit crawler groups and public/private path policy
- Optional llms.txt with non-guarantee caveat
- New pricing methodology guide without invented rates
- Sitemap and route validation test
- Local production HTTP 404 behavior
- Logo and social image metadata
- 12 requested project reports
- Cloudflare Worker import graph fixed to avoid browser-only Vite environment access; Worker name aligned with the CI target.

## Tests

- `npm run test:seo`: passed
- `node --check scripts/test-seo.mjs`: passed
- `git diff --check`: passed
- Local `npm run lint`: not run successfully; `tsc` unavailable because dependencies are not installed
- Local `npm run build`: not run successfully; `vite` unavailable because dependencies are not installed
- CI `npm run build`: passed according to the supplied Cloudflare log; Vite transformed 1,673 modules and produced the production bundle
- CI deployment: failed at Worker validation because the Worker imported browser-only `import.meta.env`; the import graph and Worker name have now been corrected locally
- Live URL/crawler checks: not available from this environment
- AI visibility: `NOT SCORED — NO LIVE AI RESPONSES COLLECTED`

## Remaining limitations

- Cloudflare WAF/bot controls, DNSSEC, redirects and headers need live verification.
- Production domain is still the Worker hostname until the official domain is confirmed.
- RC/ICE conflict remains unresolved; structured-data identifiers remain omitted.
- Search Console, Bing Webmaster Tools, Business Profile and external entity consistency are not configured from this repository.
- Performance and accessibility need browser/Lighthouse measurement after a successful install/build.

## Company input required

Confirm legal name, RC, ICE, IF/TP, founding details, capital, address, service area, official profiles, consent/privacy retention policy, contact-delivery provider, real case studies and authorized photography.

# RIAS Concept — technical SEO audit

## Verified findings and corrections

| Area | Finding | Action/status |
|---|---|---|
| Architecture | React/Vite SPA with Cloudflare Worker HTML rewriting | Preserved; Worker and browser JSON-LD now share one generator |
| URLs | Canonical routes use trailing slashes; legacy routes have 301 mappings | Preserved and extended with the pricing guide route |
| Metadata | Duplicate homepage/service title existed | Homepage title made unique; route metadata remains centralized |
| Language | Root HTML declared `fr` while content and JSON-LD use `fr-MA` | Root changed to `fr-MA` |
| Canonical | Client 404 used a synthetic `/404` canonical | 404 client state now removes the canonical link |
| Sitemap | Static sitemap had only existing pages | Added the pricing guide; dependency-free test checks route membership and duplicates |
| Robots | Wildcard allow only | Added explicit named crawler groups and private/API disallows |
| 404 | Worker returned HTTP 404 for unknown SPA fallbacks; local production server did not | Local production fallback now returns HTTP 404 and `X-Robots-Tag` |
| Structured data | Browser and Worker implementations could drift | Centralized in `src/lib/structured-data.ts` |
| Images | Static OG metadata lacked alt/type/dimensions | Added static and route-level image metadata; logo asset added |

## Route and crawl inventory

The canonical set is defined in `src/data/routes.ts` and metadata in `src/data/seo-meta.ts`. The sitemap contains only canonical routes currently represented in that set. Legacy aliases remain redirect targets and are not included in the sitemap.

## External verification required

- Fetch every canonical URL with `curl -I`, Googlebot, Bingbot, OAI-SearchBot and PerplexityBot user agents.
- Confirm HTTP 200 for canonical pages, 404 for unknown pages and one-hop 301 for legacy aliases.
- Confirm `Content-Type: text/html`, canonical tags, `X-Robots-Tag`, cache headers and compression.
- Verify the actual deployment host and replace the Worker hostname if a company domain is confirmed.
- Run Google Search Console URL Inspection and sitemap processing checks.

## Standards used

- [Google robots.txt guidance](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google canonicalization guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google generative AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Remaining technical work

The production server should be tested after dependencies are installed. Cloudflare WAF and bot verification cannot be audited from repository files alone.

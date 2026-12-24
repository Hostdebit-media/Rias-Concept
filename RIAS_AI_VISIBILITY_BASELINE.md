# RIAS Concept — AI visibility baseline

Date: 2026-12-24

## Scope and evidence

This baseline covers the local repository at `/Users/mac/Documents/My Projects/Rias-Concept/Github Rias-Concept`, its source, static public files, Cloudflare Worker, and local server. It does not claim live search rankings, AI answers, indexation, Core Web Vitals or WAF behavior because the deployed hostname could not be fetched from the available environment.

## Repository baseline

- Branch: `main`
- Initial working tree: clean
- Initial commit: `256cd399bb7f7ad74f2185c411b64d377e326d24` (`fix(seo): complete technical SEO remediation`)
- Remote: `https://github.com/Hostdebit-media/Rias-Concept.git`
- Framework: React 19 + TypeScript + Vite 8
- Runtime paths: Cloudflare Worker for deployment; Express/Vite server for local operation
- Initial canonical routes: 16
- Initial sitemap URLs: 16
- Initial dependency state: `node_modules` absent

A recoverable pre-change archive was created at `/private/tmp/rias-concept-pre-seo-20261224.tar`.

## Initial findings

### Verified locally

- Existing visual identity, navigation, service pages, guides, contact form, redirects, sitemap and metadata infrastructure were present.
- The site had route-level client SEO and Cloudflare Worker HTML rewriting.
- The Worker already converted unknown SPA HTML fallbacks to HTTP 404 with `X-Robots-Tag: noindex, nofollow`.
- JSON-LD generation was duplicated between the browser and Worker.
- The public robots file allowed all crawlers but did not document named AI/search crawler policies.
- The homepage and the marquage service page used the same title.
- No pricing methodology page existed.
- The repository contained company identifiers, but no independent authoritative company record was available locally to resolve the conflict with the identifiers supplied in the task brief.

### Not measured or externally verified

- HTTP status behavior on the deployed hostname
- DNSSEC, Cloudflare WAF rules, rate limiting and bot verification
- robots responses by real crawler user agents
- Search Console coverage, rankings, AI Overviews, ChatGPT Search or other live AI responses
- LCP, INP, CLS, FCP, total transfer size and production bundle size
- Schema validation against the deployed HTML

## Post-implementation static baseline

- Canonical routes: 17
- Sitemap URLs: 17
- SEO test command: passed
- Git whitespace check: passed
- Build and TypeScript checks: blocked because dependencies could not be installed in the restricted environment
- Live AI visibility score: `NOT SCORED — NO LIVE AI RESPONSES COLLECTED`

## Main limitations

The deployment hostname is currently `https://rias.hdmd.workers.dev/`. A confirmed production domain, Search Console access, Cloudflare access and authoritative company records are still required for a complete external audit.

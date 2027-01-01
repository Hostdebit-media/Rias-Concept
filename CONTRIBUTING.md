# Contributing

## Prerequisites

- Node.js 22 (see `.nvmrc`; `package.json` also declares `engines`)
- npm (dependencies are locked in `package-lock.json`; always use `npm ci`)

## Setup

```bash
npm ci
cp .env.example .env   # fill in local values; never commit .env
npm run dev            # http://127.0.0.1:3000
```

For `wrangler dev`, copy `.dev.vars.example` to `.dev.vars` instead.

## Validation (run before pushing)

```bash
npm run lint                   # strict TypeScript + ESLint
npm run test:seo               # canonical routes, sitemap, headers, crawlers
npm run test:structured-data   # executes the JSON-LD builder for every route
npm run test:tokens            # design-token enforcement (no hard-coded hex)
npm run test:contact:flow      # worker contract (Turnstile/Resend mocked)
npm run test:mobile-navigation # SSR-rendered mobile nav regression checks
npm run test:commercial        # homepage/contact conversion copy checks
npm run build                  # prerenders every route + 404 into dist/
npm run test:links             # internal links/fragments/assets in dist/
npm run test:visual            # Playwright smoke over all routes (needs the
                               # production preview running; CI does this)
```

CI (`.github/workflows/ci.yml`) runs all of the above on every pull request
to `main`. Production deployment is handled by Cloudflare Workers Builds
from `main`; see `README.md` for the architecture and the Cloudflare
configuration checklist that must be preserved.

## Rules worth knowing

- Canonical routes live in `src/data/routes.ts`, per-route SEO metadata in
  `src/data/seo-meta.ts` (including explicit `ogImageWidth/Height`).
  `public/sitemap.xml`, `robots.txt` and `llms.txt` must stay aligned.
- Contact-form vocabulary is shared: `src/lib/contact-services.ts` is used
  by both `src/components/ContactForm.tsx` and `worker/index.ts`.
- Secrets live only in Cloudflare Worker settings / local `.env`. Never
  commit them and never expose them through `VITE_*` variables.
- Historical SEO strategy/audit documents live in `archive/`; they are not
  a source of truth and do not gate deploys.

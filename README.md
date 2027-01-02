# RIAS Concept

Public website for RIAS Concept, deployed on Cloudflare Workers with Static Assets.

## Runtime architecture

- `src/`: React website, page content, route metadata, SEO and structured data.
- `scripts/prerender.mjs`: generates a complete HTML page for each canonical route and a dedicated `404.html`.
- `worker/index.ts`: Cloudflare Worker entry point. It handles host consolidation redirects, the retired `/resources` URL (410), the contact API (`/api/contact`, `/api/contact/health`: Turnstile verification and Resend delivery), and proxies every other request to Static Assets.
- `public/`: static images, crawler files, headers, favicon and sitemap.
- `wrangler.jsonc`: production Worker and Static Assets configuration (`run_worker_first: true` with the `ASSETS` binding — the Worker runs before asset serving, normalizes the internal asset lookup for slash-less page URLs, and adds security headers).
- `server.ts`: local-only development server. It delegates contact requests to the same handler used by the production Worker and forwards the raw request body, so local error shapes match production.

In production the Worker sees every request first (see `run_worker_first`), but page bodies are always served by the Static Assets layer from the prerendered `dist/` output; only `/api/*` requests are answered by Worker code proper. Missing paths serve the generated `404.html` (`not_found_handling: "404-page"`). Admin dashboards, SEO monitoring endpoints, D1 runtime bindings and Workers AI bindings are not part of this public website.

URL behavior (see `docs/redirects.md` for the full map):

- Host variants (`www`, `http`, `rias.hdmd.workers.dev`) 301 to `https://riasconcept.sarl` in one hop, preserving path and query.
- `/resources`, `/resources/` and descendants return `410 Gone`.
- Page URLs are served with or without a trailing slash **without** an HTTP redirect: the Worker only normalizes the internal asset lookup. The canonical URL (trailing slash) is declared in page metadata and enforced client-side via `history.replaceState`. `public/_redirects` therefore intentionally contains no page redirects.

## Development

Requirements: Node.js 22 (see `.nvmrc`) and npm. Dependencies are locked in `package-lock.json`.

```bash
npm ci
cp .env.example .env
npm run dev
```

Open `http://127.0.0.1:3000`.

For `wrangler dev`, copy `.dev.vars.example` to `.dev.vars` instead of `.env`.

The local contact health endpoint is `/api/contact/health`. A successful health check confirms that Resend credentials are configured; it does not send a message. Production Turnstile verification accepts only the production hostname (`riasconcept.sarl`), so test actual form submissions on the deployed site rather than bypassing bot verification locally.

## Validation and production build

```bash
npm run lint                   # strict TypeScript (tsc --noEmit) + ESLint
npm run test:seo               # canonical routes, sitemap, robots, headers/CSP parity
npm run test:structured-data   # executes the JSON-LD builder for every route
npm run test:contact:flow      # worker contract tests (Turnstile/Resend mocked)
npm run test:mobile-navigation # SSR-rendered mobile navigation checks
npm run test:commercial        # homepage/contact conversion regression checks
npm run build                  # prerenders all canonical pages + 404 into dist/
npm run test:links             # internal links, fragments and assets in dist/
npm run test:contact -- --url=https://riasconcept.sarl   # live provider health check
```

`npm run test:visual` runs Playwright smoke tests over every canonical route (mobile + desktop) against a production preview (`npm run build && npm run preview`). Playwright is a declared devDependency; CI installs its Chromium build automatically.

The build prerenders all canonical pages and the 404 page into `dist/`. Do not edit generated `dist/` files manually.

## Cloudflare configuration

The Worker is deployed as `rias` using `wrangler.jsonc`.

Required Worker settings:

- `RESEND_API_KEY`: Cloudflare Worker secret.
- `TURNSTILE_SECRET_KEY`: Cloudflare Worker secret.
- `CONTACT_FROM_EMAIL`: Cloudflare Worker secret, set to `contact@riasconcept.sarl` (the sending domain must be verified in Resend).
- `CONTACT_TO_EMAIL`: Cloudflare Worker secret containing the private lead destination. Set it with `npx wrangler secret put CONTACT_TO_EMAIL`.

Static assets are deployed from `dist/` and served by the Workers Static Assets layer through the `ASSETS` binding (`run_worker_first: true`). Preview deployments do not inherit production secrets, and Turnstile siteverify only accepts the production hostname, so contact submissions in Preview fail closed by design until separate Preview secrets and a preview-capable Turnstile widget are deliberately configured.

Turnstile is validated server-side against the production hostname and the `contact_form` action. Cloudflare's zone rate-limit ruleset protects POST requests to `/api/contact`. Do not remove or weaken that ruleset as part of source cleanup.

Secrets must never be committed to this repository or exposed through `VITE_*` variables. The public contact address is `contact@riasconcept.sarl`; the private lead destination is configured separately in the Worker.

### Contact-form operations

The Worker logs one strictly non-PII JSON line per attempt (`event: "contact_api"`), including the provider HTTP status (`providerStatus`), Resend `failureKind` (`provider_rejected` | `timeout` | `network`), or Turnstile rejection `reason`/`providerErrorCodes`. No lead data is ever logged. To watch them:

```bash
npx wrangler tail rias
curl https://riasconcept.sarl/api/contact/health
```

A rising `failed` count with `providerStatus: 401` points to the Resend API key, `422` to an unverified sending domain or invalid sender, and `bot_verification_failed` reasons to the Turnstile widget/secret configuration.

## SEO and public routes

- Canonical routes are declared in `src/data/routes.ts`.
- Per-route title, description, canonical, social metadata and explicit Open Graph image dimensions are maintained in `src/data/seo-meta.ts`.
- JSON-LD is generated by `src/lib/structured-data.ts`.
- `public/sitemap.xml`, `public/robots.txt` and `public/llms.txt` must stay aligned with canonical routes.
- Host consolidation and the retired `/resources` URL are handled in `worker/index.ts` (see `docs/redirects.md`); `public/_redirects` intentionally has no page rules.

Historical SEO/GEO strategy and audit documents live in `archive/`; they are not a source of truth and do not gate deploys.

## Deployment

GitHub Actions (`.github/workflows/ci.yml`) validates pull requests to `main` with TypeScript/ESLint, the SEO, structured-data, contact, navigation and commercial regression suites, a production build, the link audit, and Playwright visual QA. Production deployment is managed by the connected Cloudflare Workers Builds configuration for the `main` branch.

Build command:

```bash
npm run lint && npm run test:seo && npm run test:structured-data && npm run test:contact:flow && npm run build
```

Deploy command:

```bash
npx wrangler deploy
```

To roll back, use the deployment history in the Cloudflare dashboard (or `npx wrangler rollback`) to return to the previous Worker version, then redeploy the matching `dist/` assets.

If the **Workers Builds: rias** production check fails on a merge commit while the pull-request preview build and GitHub Actions CI pass, treat it as a build/deploy retry case rather than a code failure: open the failed production build from the check’s dashboard link to read the log, retry the build there (or merge a follow-up change to `main` to retrigger it), and confirm the result with the **Production Routing Verification** workflow (`deploy-production.yml`, manual dispatch on `main`), which probes all 17 live routes and the unknown-route 404. This intermittent pattern was observed on commits `ca5e484` (2027-01-01), `a858035` and `0b53a03` (2027-01-02) while lint, tests, build and the Workers Builds preview all succeeded; a local `npx wrangler deploy --dry-run` against the built `dist/` validates the bundle and assets without deploying. In the `a858035` case, a follow-up docs merge (`a155513`) retriggered the production build successfully; the `0b53a03` failure needed a second retrigger after `25ccc3b` also failed at the deploy stage while CI and the preview build passed. When failures repeat, the Cloudflare build log linked from the check is the authoritative diagnostic.

Production deployment confirmed on 2027-01-02 at merge commit `49f94d4` (PR #103): the Workers Builds production check succeeded and the **Production Routing Verification** workflow passed against the live site. That release includes the typography tokenization (`1ee7c03`), the dead-CSS purge (`aad79e9`) and the Lighthouse fixes (`a764b61`: two-pass prerender with no CSP-blocked inline scripts, no Suspense fallback in the HTML, self-hosted fonts, hero `<picture media>`). Re-run Lighthouse on the homepage after deployment to confirm the CLS/hydration improvements.

Preserve the existing Cloudflare contact rate-limit ruleset, Turnstile widget, contact-provider secrets and production domain routing when deploying changes.

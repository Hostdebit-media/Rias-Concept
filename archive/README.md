# Archive — historical planning documents

This folder contains dated SEO/GEO strategy and redesign audit documents
that were previously kept under `docs/seo-geo-2027/` and `audit/`.

They are retained for historical reference only:

- They are **not** a source of truth for the shipped site. The code in
  `src/`, `worker/` and `wrangler.jsonc` is.
- They do **not** gate deploys. CI asserts only shipped surface
  (`npm run test:seo`, `npm run test:structured-data`, link audit).
- Dates and metrics inside are point-in-time snapshots (December 2026).

Current operational documentation lives in `README.md` (architecture,
validation, Cloudflare configuration) and `docs/redirects.md`
(host/URL redirect map).

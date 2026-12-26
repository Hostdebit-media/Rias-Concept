# Redirect map — canonical host consolidation

Primary host: `https://riasconcept.sarl`

| Source | Destination | Status | Reason |
|---|---|---:|---|
| `http://riasconcept.sarl/{path}?{query}` | `https://riasconcept.sarl/{path}?{query}` | 301 | Enforce HTTPS on the primary host. |
| `https://www.riasconcept.sarl/{path}?{query}` | `https://riasconcept.sarl/{path}?{query}` | 301 | Consolidate the www hostname on the apex host. |
| `http://www.riasconcept.sarl/{path}?{query}` | `https://riasconcept.sarl/{path}?{query}` | 301 | Consolidate hostname and protocol in one hop. |
| `http(s)://rias.hdmd.workers.dev/{path}?{query}` | `https://riasconcept.sarl/{path}?{query}` | 301 | Prevent the secondary workers.dev hostname from serving indexable duplicate content. |

The Worker constructs each destination directly from the incoming URL, preserving the pathname and query string. Redirects are emitted in one response; no intermediate www-to-https or workers.dev-to-www hop is intended.

The primary and www custom domains are declared in `wrangler.jsonc`. The production workers.dev hostname remains enabled so the Worker can issue the redirect. Cloudflare preview/version URLs are not production aliases and receive `X-Robots-Tag: noindex, nofollow` instead.


## Retired URL — no redirect

| Source | Destination | Status | Reason |
|---|---|---:|---|
| `https://riasconcept.sarl/resources` and `/resources/` (including descendants) | None | 410 Gone | Obsolete English path is not a canonical route; the French `/ressources/` route is the only supported resource hub. |

The Worker returns HTTP 410 for this retired path. It is deliberately not redirected to `/ressources/`; the canonical route remains in the route registry, sitemap, internal navigation and `llms.txt`.

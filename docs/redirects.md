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

## Diagnostic observé le 27 décembre 2026 — http://www (2 sauts)

| Requête testée | Réponse observée |
|---|---|
| `http://riasconcept.sarl/{path}` | `301 https://riasconcept.sarl/{path}` en 1 saut (Worker) |
| `https://www.riasconcept.sarl/{path}` | `301 https://riasconcept.sarl/{path}` en 1 saut (Worker) |
| `http://www.riasconcept.sarl/{path}` | `301 https://www.riasconcept.sarl/{path}` (edge Cloudflare, sans les en-têtes du Worker), puis `301 https://riasconcept.sarl/{path}` (Worker) — 2 sauts |

Le premier saut de `http://www` est émis par le réglage de zone Cloudflare **Always Use HTTPS** avant l’exécution du Worker. Le Worker ne peut pas supprimer ce saut depuis le code : le jeton OAuth Wrangler disponible donne `zone:read` mais pas `Zone Settings:Edit`.

**Correctif recommandé (dashboard Cloudflare, zone `riasconcept.sarl`)** : désactiver **SSL/TLS → Edge Certificates → Always Use HTTPS** (le Worker gère déjà `http→https` et `www→apex` en un seul 301 pour les domaines personnalisés apex et www), ou ajouter une règle de redirection unique `http://www.riasconcept.sarl/* → https://riasconcept.sarl/$1` si le réglage de zone doit rester actif. Rejouer ensuite le test `curl -sSI http://www.riasconcept.sarl/contact/` : un seul `301` vers l’apex est attendu. Une chaîne de deux 301 reste suivie par les moteurs de recherche, mais le saut unique est préférable.


## Retired URL — no redirect

| Source | Destination | Status | Reason |
|---|---|---:|---|
| `https://riasconcept.sarl/resources` and `/resources/` (including descendants) | None | 410 Gone | Obsolete English path is not a canonical route; the French `/ressources/` route is the only supported resource hub. |

The Worker returns HTTP 410 for this retired path. It is deliberately not redirected to `/ressources/`; the canonical route remains in the route registry, sitemap, internal navigation and `llms.txt`.

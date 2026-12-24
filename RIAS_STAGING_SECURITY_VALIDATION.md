# RIAS Concept — Validation Sécurité Staging

- **Date et heure** : 2026-12-24 10:00 UTC (`02:00 PST`)
- **Environnement testé** : Code local + `dist/` + `worker/index.ts` *(staging Cloudflare non déployé)*
- **Méthode** : Audit statique, `bun audit`, scan de secrets, inspection `public/_headers` et tests `worker.fetch`.
- **Résultat global** : **`PASS` (local) / `NOT TESTABLE` (edge Cloudflare staging live)**

---

## 1. Contrôles exécutés et preuves

| Contrôle | Statut local | Statut staging live | Preuve |
|---|---|---|---|
| En-têtes `public/_headers` (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Options`, `X-Frame-Options: DENY`, `Strict-Transport-Security: max-age=31536000`, `CSP-Report-Only`) | **`PASS`** | `NOT TESTABLE` | Présents dans `public/_headers` et `dist/_headers` (sans `includeSubDomains`/`preload`, sans `unsafe-eval`) |
| Redirection `http://` → `https://` (`301`) | **`PASS`** (Worker) | `NOT TESTABLE` | `worker.fetch('http://rias-concept.test/contact/?x=1')` → `301 https://rias-concept.test/contact/?x=1` |
| Secrets dans JS / assets / rapports | **`PASS`** | `NOT TESTABLE` | `0 secret` dans `src/`, `public/`, `dist/assets/`, `index.html` |
| Source maps publiques (`.map`) | **`PASS`** | `NOT TESTABLE` | `find dist -name '*.map'` = `0` |
| Dépendances (`bun.lock`) | **`PASS`** | N/A | `bun audit` : `0 vulnérabilité` sur 258 paquets |
| Protection honeypot, limite `32 Ko`, validation CRLF, anti-SSRF webhook, logs zéro PII | **`PASS`** (Worker) | `NOT TESTABLE` | Tests `worker.fetch` (`415`, `400`, `413`, `200` honeypot, `503` sans PII) |

---

## 2. Limites & actions requises

- **Always Use HTTPS** doit être activé manuellement dans Cloudflare Dashboard (car `run_worker_first: ["/api/*"]` ne passe pas les pages statiques par `worker/index.ts`).
- **Rate limiting distribué / Turnstile** : le limiteur en mémoire d’isolat dans `worker/index.ts` doit être complété par une règle Cloudflare Rate Limiting en production.
- **Vérification edge réelle** : relancer `curl -sI` sur `http://` et `https://` de l’URL staging une fois `rias-concept` déployé.

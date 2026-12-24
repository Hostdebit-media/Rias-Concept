# RIAS Concept — Validation API Contact Staging

- **Date et heure** : 2026-12-24 10:00 UTC (`02:00 PST`)
- **Environnement testé** : `worker/index.ts` exécuté directement en local via Node `v22.24.0` *(staging Cloudflare non déployé)*
- **Méthode** : 12 appels `worker.fetch(new Request(...), mockEnv)` sans aucune donnée personnelle réelle.
- **Résultat global** : **`PASS` (local) / `NOT TESTABLE` (staging Cloudflare live)**

---

## 1. Matrice de résultats (exécutée localement)

| Cas testé | Statut HTTP | Code JSON / Comportement | Résultat |
|---|---|---|---|
| `http://.../contact/?x=1` | **`301`** | `Location: https://rias-concept.test/contact/?x=1` | **`PASS`** |
| `GET /api/contact` | **`405`** | `METHOD_NOT_ALLOWED`, `Allow: POST` (jamais HTML SPA) | **`PASS`** |
| `GET /api/foo` | **`404`** | `NOT_FOUND` | **`PASS`** |
| `POST` `Content-Type: text/plain` | **`415`** | `UNSUPPORTED_MEDIA_TYPE` | **`PASS`** |
| `POST` JSON malformé (`{`) | **`400`** | `INVALID_BODY` | **`PASS`** |
| `POST` payload `> 32 Ko` | **`413`** | `PAYLOAD_TOO_LARGE` | **`PASS`** |
| `POST` champs requis absents (`{}`) | **`400`** | `MISSING_FIELDS` | **`PASS`** |
| `POST` e-mail invalide (`bad`) | **`400`** | `INVALID_EMAIL` | **`PASS`** |
| `POST` consentement absent (`false`) | **`400`** | `MISSING_CONSENT` | **`PASS`** |
| `POST` honeypot rempli (`website_url`) | **`200`** | `{ success: true, accepted: false }` (rejet silencieux) | **`PASS`** |
| `POST` service inconnu (`CustomXYZ`), secrets absents | **`503`** | `DELIVERY_NOT_CONFIGURED` ; log JSON `{"event":"contact_api","service":"autre","status":"not_configured","provider":"none"}` (**0 PII**) | **`PASS`** |
| `GET /` (route statique) | **`200`** | Transféré à `env.ASSETS.fetch` | **`PASS`** |

---

## 2. Limites & actions nécessaires

- Le Worker `rias-concept` n’étant pas encore déployé, aucune requête HTTP réelle n’a pu être envoyée vers le staging Cloudflare.
- Une fois déployé, vérifier d’abord `GET https://<staging-url>/api/contact` → `405` JSON, puis `POST` de test sans données personnelles pour confirmer le `503` honnête tant que les secrets ne sont pas définis.

# RIAS Concept — Implémentation Backend API Contact (`worker/index.ts` & `server.ts`)

**Date** : 24 décembre 2026  
**Statut** : **Implémenté et testé en local — secrets non configurés (`HTTP 503` honnête) — non déployé.**

---

## 1. Architecture cible compatible Cloudflare Workers Static Assets

```text
Frontend React + Vite (dist/)
        │
        ▼
POST /api/contact  ──►  run_worker_first: ["/api/*"]  ──►  worker/index.ts
                                                               ├── Vérification méthode (405 si non-POST)
                                                               ├── Limite taille 32 Ko (413) & JSON (415/400)
                                                               ├── Rate limiting par IP (429)*
                                                               ├── Honeypot silencieux (website_url / honeypot)
                                                               ├── Validation champs + e-mail + consentement (400)
                                                               ├── Nettoyage CRLF / mapping service
                                                               ├── Envoi Resend API OU webhook HTTPS anti-SSRF
                                                               ├── 503 honnête si secrets absents
                                                               └── Logs JSON zéro PII
```

*Note : le rate limiter en mémoire d’isolat complète (mais ne remplace pas) **Cloudflare Rate Limiting** / **Cloudflare Turnstile** en production distribuée.*

---

## 2. Contrats HTTP vérifiés localement (`worker/index.ts` & `server.ts`)

| Requête | Statut HTTP | Réponse JSON |
|---|---|---|
| `http://rias.hdmd.workers.dev/contact/?ref=test` *(Worker)* | **`301`** | Redirection vers `https://rias.hdmd.workers.dev/contact/?ref=test` |
| `GET /api/contact` | **`405`** | `{ success: false, code: "METHOD_NOT_ALLOWED" }` + `Allow: POST` (jamais de HTML SPA) |
| `GET /api/unknown` | **`404`** | `{ success: false, code: "NOT_FOUND" }` |
| `POST /api/contact` (mauvais `Content-Type`) | **`415`** | `{ success: false, code: "UNSUPPORTED_MEDIA_TYPE" }` |
| `POST /api/contact` (`> 32 Ko`) | **`413`** | `{ success: false, code: "PAYLOAD_TOO_LARGE" }` |
| `POST /api/contact` (champs / e-mail / consentement invalides) | **`400`** | `MISSING_FIELDS` / `INVALID_EMAIL` / `MISSING_CONSENT` |
| `POST /api/contact` (honeypot rempli) | **`200`** | `{ success: true, accepted: false }` (rejet silencieux) |
| `POST /api/contact` (valide, sans secrets) | **`503`** | `{ success: false, code: "DELIVERY_NOT_CONFIGURED" }` |
| `POST /api/contact` (> 8 req / 15 min) | **`429`** | `{ success: false, code: "RATE_LIMITED" }` |
| `POST /api/contact` (Resend / webhook OK) | **`200`** | `{ success: true, accepted: true }` *(non testable sans clés)* |
| `GET /` *(route statique)* | **`env.ASSETS.fetch`** | Assets statiques Cloudflare + `_headers` + `_redirects` |

---

## 3. Secrets requis (serveur uniquement via `wrangler secret put`)

- **Option Resend (recommandée)** :
  - `RESEND_API_KEY` (clé privée)
  - `CONTACT_TO_EMAIL` (destinataire confirmé par le propriétaire)
  - `CONTACT_FROM_EMAIL` (**adresse sur domaine vérifié SPF/DKIM chez Resend** — `worker/index.ts` exige explicitement une adresse valide et ne recourt plus à `onboarding@resend.dev`)
- **Option Webhook CRM alternative** :
  - `LEAD_WEBHOOK_URL` (HTTPS public uniquement, adresses locales/privées/metadata bloquées)
- **Mode alternatif sans backend** :
  - Sans secrets configurés, l’API renvoie `503` et `ContactForm.tsx` bascule proprement vers les boutons directs préremplis (**e-mail `mailto:`**, **téléphone**, **WhatsApp**).

Aucun secret n’est présent dans le dépôt ni dans `dist/`.

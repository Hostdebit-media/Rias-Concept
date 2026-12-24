# RIAS Concept — Audit de Sécurité en Production (Non Destructif)

**URL auditée** : `https://rias.hdmd.workers.dev/`  
**Date** : 24 décembre 2026  
**Méthode** : contrôles passifs et non destructifs uniquement (`GET` / `HEAD`, lecture du bundle public, audit de dépendances local `bun audit`). Aucun fuzzing, aucun `POST`, aucun test de rate limiting sur la production.

---

## 1. En-têtes HTTP de sécurité observés en production

| En-tête | Valeur observée en production | Statut |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | `PASS` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | `PASS` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), interest-cohort=()` | `PASS` |
| `X-DNS-Prefetch-Options` | `off` | `PASS` |
| `Strict-Transport-Security` (HSTS) | **Absent** | `FAIL` (**P1**) |
| `Content-Security-Policy` (CSP) | **Absent** | `FAIL` (**P2**) |
| `X-Frame-Options` / `frame-ancestors` | **Absent** (protection clickjacking non déclarée) | `FAIL` (**P2**) |
| `Set-Cookie` | Aucun cookie posé | `PASS` |
| `X-Powered-By` | Absent | `PASS` |
| `Server` | `cloudflare` | `PASS` |

---

## 2. Transport HTTPS

- **`https://rias.hdmd.workers.dev/`** : accessible (`HTTP 200`, HTTP/3 `alt-svc: h3=":443"`).
- **`http://rias.hdmd.workers.dev/`** : **répond `HTTP 200` en clair sans redirection vers HTTPS** (`final URL: http://rias.hdmd.workers.dev/`).  
  **Anomalie `POST-P1-04` (P1)** : risque d’interception ou de dégradation sur des liens saisis sans `https://`. Correction : activer **Always Use HTTPS** dans Cloudflare + ajouter `Strict-Transport-Security`.

---

## 3. Exposition de secrets, source maps & injections DOM

| Contrôle | Preuve | Statut |
|---|---|---|
| Clés `RESEND_API_KEY` / `re_*` / `LEAD_WEBHOOK` dans le JS prod | Absence totale dans `index-7Xi8VMAT.js` | `PASS` |
| Secrets dans `src/`, `public/`, `index.html` locaux | Grep : 0 occurrence | `PASS` |
| Source maps publiques (`.js.map`, `.css.map`) | `sourceMappingURL: False` ; requêtes `.map` renvoient le shell HTML `200`, aucune carte source JSON exposée | `PASS` |
| `dangerouslySetInnerHTML` dans le JS minifié | 13 occurrences — **toutes confirmées dans le runtime interne de React 19** (`case 'dangerouslySetInnerHTML'`), **0 occurrence** dans `src/` | `PASS` |
| Identifiants GTM / trackers tiers | `GTM-` absent du bundle prod ; aucun cookie ni tracker chargé | `PASS` |
| Vulnérabilités des dépendances (`bun.lock`) | `bun audit` : **0 vulnérabilité sur 258 paquets** | `PASS` |
| Fichiers internes `/_headers` et `/_redirects` | Non téléchargeables en clair (retournent shell SPA) | `PASS` |
| Anciens JPG sous `/src/assets/images/` | **Exposés publiquement (`HTTP 200`)** — sans secret, mais exposition inutile de `5,5 Mo` d’assets non utilisés | `P2` |

---

## 4. Points non testables sans autorisation / déploiement API

- Limitation de débit réelle et comportements `POST /api/contact` en production : **non testables / non exécutés** (aucun Worker API déployé et interdiction d’envoyer des requêtes mutatives en production).
- Journaux Cloudflare Workers en lecture seule : **non accessibles** depuis cet environnement (absence de session `wrangler`).

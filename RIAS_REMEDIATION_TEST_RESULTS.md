# RIAS Concept — Résultats des Tests Locaux de Remédiation

**Date** : 24 décembre 2026  
**Périmètre** : tests locaux non destructifs uniquement. **Aucun déploiement et aucun `POST` réel en production.**

---

## 1. Résultats réellement exécutés

| Catégorie | Test | Résultat observé | Statut |
|---|---|---|---|
| TypeScript | `tsc --noEmit` (`lint_applet`) — inclut `src/`, `server.ts`, `worker/index.ts` | `0 erreur` | **`PASS`** |
| Build Vite | `vite build` (`compile_applet`) | Build réussi (`dist/` généré avec `_headers`, `_redirects`, `robots.txt`, `sitemap.xml`, `favicon.svg`, 6 WebP) | **`PASS`** |
| Nettoyage JPG | `find dist -iname '*.jpg' -o -iname '*.jpeg'` | `0` fichier JPG dans `dist/` (`6` originaux sauvegardés dans `.aistudio/remediation_backup/src_assets_images/`) | **`PASS`** |
| Redirections `_redirects` | Script Python (44 règles) | `44 règles 301 \| 0 boucle \| 0 chaîne \| 0 URL Astro manquante` | **`PASS`** |
| Worker `http://` → `https://` | `worker.fetch('http://rias.hdmd.workers.dev/contact/?ref=test')` | `HTTP 301`, `Location: https://rias.hdmd.workers.dev/contact/?ref=test` | **`PASS`** |
| Worker `GET /api/contact` | `worker.fetch(..., GET)` | `HTTP 405`, `Allow: POST`, JSON `METHOD_NOT_ALLOWED`, `HSTS`, `X-Frame-Options: DENY` | **`PASS`** |
| Worker `GET /api/unknown` | `worker.fetch(..., GET)` | `HTTP 404`, JSON `NOT_FOUND` | **`PASS`** |
| Worker `POST` mauvais `Content-Type` | `text/plain` | `HTTP 415`, JSON `UNSUPPORTED_MEDIA_TYPE` | **`PASS`** |
| Worker `POST > 32 Ko` | Payload `34 000` octets | `HTTP 413`, JSON `PAYLOAD_TOO_LARGE` | **`PASS`** |
| Worker `POST` e-mail invalide | `email: "bad"` | `HTTP 400`, JSON `INVALID_EMAIL` | **`PASS`** |
| Worker `POST` sans consentement | `consent: false` | `HTTP 400`, JSON `MISSING_CONSENT` | **`PASS`** |
| Worker `POST` honeypot | `website_url: "http://spam"` | `HTTP 200`, `{ success: true, accepted: false }` | **`PASS`** |
| Worker `POST` valide sans secrets | Libellé long `Plans de circulation...` | `HTTP 503`, `DELIVERY_NOT_CONFIGURED` ; log JSON `{"event":"contact_api","service":"plans","status":"not_configured","provider":"none"}` (**0 PII**) | **`PASS`** |
| Worker route statique `/` | `worker.fetch('https://rias.hdmd.workers.dev/')` | Transféré à `env.ASSETS.fetch` (`HTTP 200`) | **`PASS`** |
| Express `server.ts` headers | `curl -sI http://127.0.0.1:3997/` | `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: DENY`, `CSP-Report-Only`, pas de `X-Powered-By` | **`PASS`** |
| Express `GET /api/contact` | `curl http://127.0.0.1:3997/api/contact` | `HTTP 405`, JSON `METHOD_NOT_ALLOWED` | **`PASS`** |
| Express `POST > 32 Ko` | Payload `34 000` octets | `HTTP 413`, JSON `PAYLOAD_TOO_LARGE` | **`PASS`** |
| Express `POST` valide sans secrets | Libellé `Signalétique industrielle...` | `HTTP 503`, `DELIVERY_NOT_CONFIGURED` ; log `service: 'signaletique'` (**0 PII**) | **`PASS`** |
| Dépendances | `bun audit` | `No vulnerabilities found (checked 258 packages)` | **`PASS`** |
| Secrets publics | Grep `src/`, `public/`, `dist/assets/`, `index.html` | `0 secret détecté` | **`PASS`** |

---

## 2. Tests non exécutables / réservés au staging

- Exécution réelle de `public/_redirects`, `Always Use HTTPS`, `HSTS` et `CSP-Report-Only` sur Cloudflare Workers : **en attente de déploiement staging**.
- Livraison réelle d’un e-mail Resend / webhook CRM : **en attente des secrets et domaine expéditeur vérifié**.
- Audit Lighthouse réel (`LCP`, `INP`, `CLS`), captures multi-écrans (`375 / 390 / 768 / 1366 / 1920 px`) et lecteur d’écran : **aucun navigateur headless installé dans ce conteneur**.
- Contrôle `dist/src` : `dist/src` existe encore en dossier vide (0 fichier JPG à l’intérieur ; vérifier `find dist -iname '*.jpg'` = 0).

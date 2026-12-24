# RIAS Concept — QA Test Results

**Date** : 24 décembre 2026  
**Méthodologie** : Seuls les tests réellement exécutés sont marqués `PASS` ou `FAIL`. Tout test impossible sans identifiants externes, déploiement ou navigateur interactif est honnêtement marqué `NOT TESTABLE`.

| # | Test | Résultat attendu | Résultat observé | Statut | Preuve |
|---|------|------------------|------------------|--------|--------|
| 1 | Crawl lecture seule de la production (`https://rias.hdmd.workers.dev/`) | Lister les URLs actives et statuts HTTP | 25 URLs `sitemap-0.xml` en HTTP `200` (site Astro v7.5.3, 0 image, pas de formulaire). Anciennes routes React (`/expertises/`, `/faq/`, etc.) en `404` sur la prod actuelle. | `PASS` (constat) | Crawl Python avec `User-Agent` |
| 2 | Compilation TypeScript (`tsc --noEmit`) | 0 erreur | 0 erreur | `PASS` | `lint_applet` |
| 3 | Build production Vite (`vite build`) | Build réussi + assets dans `dist/` | Build réussi (`dist/index.html`, `dist/images/*.webp`, `dist/sitemap.xml`, `dist/robots.txt`, `dist/_headers`, `dist/favicon.svg`) | `PASS` | `compile_applet` + `ls -lh dist/` |
| 4 | Optimisation des 6 visuels | WebP légers dans `public/images/` et `dist/images/` | `5,5 Mo` JPG → `898 Ko` WebP (−84 %), dimensions explicites, légendes *« Illustration visuelle »* | `PASS` | `ls -lh dist/images/` |
| 5 | Audit statique sécurité & hygiène code | 0 `rias-concept.ma`, 0 `animate-pulse`, 0 `dangerouslySetInnerHTML`, 0 `innerHTML`, 0 `window.alert`, 0 `href="#"` | 0 occurrence | `PASS` | `grep -rnIE` sur `src/` et `index.html` |
| 6 | Audit vulnérabilités dépendances | 0 vulnérabilité critique/connue | 0 vulnérabilité (258 paquets analysés) | `PASS` | `bun audit` |
| 7 | En-têtes de sécurité serveur Express | `nosniff`, `Referrer-Policy`, `Permissions-Policy`, pas de `X-Powered-By` | Tous présents, `X-Powered-By` absent | `PASS` | `curl -sI http://127.0.0.1:3999/` |
| 8 | Route API inconnue (`/api/unknown`) | HTTP `404` JSON | HTTP `404` | `PASS` | `curl` port `3999` |
| 9 | Validation formulaire API : champs manquants | HTTP `400` (`MISSING_FIELDS`) | HTTP `400` (`MISSING_FIELDS`) | `PASS` | `curl` port `3999` |
| 10 | Validation formulaire API : e-mail invalide | HTTP `400` (`INVALID_EMAIL`) | HTTP `400` (`INVALID_EMAIL`) | `PASS` | `curl` port `3999` |
| 11 | Validation formulaire API : consentement absent | HTTP `400` (`MISSING_CONSENT`) | HTTP `400` (`MISSING_CONSENT`) | `PASS` | `curl` port `3999` |
| 12 | Protection honeypot (`website_url`) | HTTP `200` silencieux (`accepted: false`) | Corrigé puis validé : HTTP `200` (`accepted: false`) | `PASS` | `curl` port `3999` |
| 13 | Mapping service libellé long → clé log | `service: 'plans'` sans PII | Corrigé puis validé : `{ service: 'plans', status: 'not_configured', provider: 'none' }` | `PASS` | Journal serveur test |
| 14 | Formulaire sans fournisseur e-mail configuré | HTTP `503` honnête (pas de faux succès) | HTTP `503` (`DELIVERY_NOT_CONFIGURED`) | `PASS` | `curl` port `3999` |
| 15 | Limitation de débit par IP | HTTP `429` après 8 req / 15 min | `req1-3=503`, `req4-5=429` | `PASS` | `curl` port `3999` |
| 16 | Script `"start": "node server.ts"` (Node v22.24.0) | Démarrage propre sans `tsx` | `node server.ts` échoue (exit code `1`) sans `tsx` ; `tsx server.ts` fonctionne | `FAIL` | Test `node server.ts` |
| 17 | Livraison réelle d’un e-mail (`RESEND_API_KEY` / webhook) | Réception dans la boîte `CONTACT_TO_EMAIL` | Aucun identifiant fournisseur configuré | `NOT TESTABLE` | Clés manquantes |
| 18 | Déploiement Cloudflare Workers & test en staging | URL staging + `_headers` + SPA fallback live | Déploiement volontairement suspendu (autorisation requise) | `NOT TESTABLE` | Hors périmètre autorisé |
| 19 | Audit navigateur réel (captures desktop/mobile, Lighthouse, lecteur d’écran) | Scores CWV réels + navigation clavier/SR | Non exécuté (pas de navigateur headless automatisé dans ce conteneur) | `NOT TESTABLE` | Environnement |

## Bilan chiffré QA

- **Tests passés (`PASS`)** : 15 (dont 1 constat de crawl production)
- **Tests échoués (`FAIL`)** : 1 (`node server.ts` direct sous Node v22.24.0 sans `tsx` ni build JS serveur)
- **Non testables (`NOT TESTABLE`)** : 3 (livraison e-mail réelle, déploiement/staging Cloudflare, audit navigateur réel / Lighthouse / lecteur d’écran)

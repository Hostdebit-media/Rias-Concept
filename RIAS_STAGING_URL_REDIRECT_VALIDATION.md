# RIAS Concept — Validation des 44 Redirections Staging

- **Date et heure** : 2026-12-24 10:00 UTC (`02:00 PST`)
- **Environnement testé** : Fichier local `public/_redirects` et `dist/_redirects` *(staging Cloudflare non déployé)*
- **URL testée** : Validation locale statique *(URL staging indisponible)*
- **Méthode** : Parseur Python vérifiant code HTTP `301`, absence de boucles, absence de chaînes et couverture des 25 anciennes URLs Astro.
- **Résultat global** : **`PASS` (local) / `NOT TESTABLE` (Cloudflare staging live)**

---

## 1. Bilan local

- **Nombre total de règles** : **`44 règles 301`** (couvrant les 19 URLs Astro non exactes, 2 alias courts historiques, et 2 anciens sitemaps Astro, avec et sans `/` final).
- **Boucles détectées** : `0`
- **Chaînes détectées** : `0`
- **URLs Astro manquantes** : `0`
- **Redirections abusives vers `/`** : `0` (chaque URL pointe vers sa destination thématique équivalente : `/expertises/`, `/marquage-au-sol-industriel/`, `/signaletique-industrielle/`, `/plans-circulation-industrielle/`, `/secteurs/`, `/ressources/`, `/confidentialite/`, `/sitemap.xml`).

---

## 2. Limite connue & anomalie à vérifier sur staging

- **Comportement `404` réel sur ressources absentes** : `wrangler.jsonc` conserve `not_found_handling: "single-page-application"`, ce qui fait répondre `HTTP 200` (shell SPA affichant une page 404 `noindex`) aux URLs inexistantes non listées dans `_redirects`.
- **Action nécessaire après déploiement staging** : exécuter `curl -sI` sur les 44 règles depuis l’URL réelle du Worker `rias-concept` pour confirmer le code HTTP `301`, le header `Location` et le nombre de sauts (`1`).

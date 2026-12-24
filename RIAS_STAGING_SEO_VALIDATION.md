# RIAS Concept — Validation SEO Staging

- **Date et heure** : 2026-12-24 10:00 UTC (`02:00 PST`)
- **Environnement testé** : Artefacts locaux `dist/` (`sitemap.xml`, `robots.txt`, `_redirects`, `index.html`, `src/lib/seo.ts`, `src/data/site.ts`)
- **URL staging** : Non déployée (`NOT TESTABLE` en ligne)
- **Résultat global** : **`PASS` (artefacts locaux) / `WARNING` (métadonnées HTML initiales identiques avant JS sur les sous-pages SPA)**

---

## 1. Contrôles validés localement

- `dist/sitemap.xml` présent (`2,0 Ko`), **13 URLs canoniques** alignées sur `SITE_URL`.
- `dist/robots.txt` présent (`75 o`), autorise `/` et référence `sitemap.xml`.
- `dist/_redirects` présent (`2,6 Ko`), **44 règles `301`**, `0 boucle`, `0 chaîne`, `0` redirection abusive vers `/`.
- `ROUTE_ALIASES` (`src/data/site.ts`) inclut désormais les **11 anciennes URLs Astro** qui étaient manquantes.
- `src/lib/seo.ts` injecte dynamiquement `<title>`, `<meta name="description">`, `<meta name="robots">` (`noindex,nofollow` sur 404), `<link rel="canonical">`, `og:*`, `twitter:*` et JSON-LD `@graph` (`Organization`, `WebSite`, `BreadcrumbList`, `Service`).

---

## 2. Limite connue & action recommandée

- **HTML initial identique sans JS** : en SPA React + Vite, les crawlers/aperçus sociaux qui n’exécutent pas JS reçoivent les balises de `/` sur toutes les routes. Option légère documentée : ajouter `HTMLRewriter` dans `worker/index.ts` (sans migrer vers Astro) après validation du staging.
- Aucune soumission automatique à Google Search Console n’a été effectuée.

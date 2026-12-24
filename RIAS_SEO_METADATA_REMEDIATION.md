# RIAS Concept — Remédiation SEO & Métadonnées par Page

**Date** : 24 décembre 2026  
**Statut** : **Redirections et alias corrigés en local / Pré-rendu HTML statique par route recommandé (non implémenté afin de ne pas modifier le pipeline Vite).**

---

## 1. Ce qui a été corrigé dès maintenant

1. **`public/_redirects`** : 44 règles HTTP `301` couvrant les 19 anciennes URLs Astro non exactes, les anciens sitemaps (`sitemap-index.xml`, `sitemap-0.xml` → `/sitemap.xml`) et les alias courts (avec/sans `/` final). Zéro boucle, zéro chaîne.
2. **`src/data/site.ts` (`ROUTE_ALIASES`)** : ajout des **11 anciennes URLs Astro manquantes** (les 5 articles `/blog/*`, les 4 pages `/secteurs/*`, `/services/panneaux-securite-industrielle/` et `/services/signalisation-parking/`). Plus aucune route historique ne provoque de 404 client lors de la navigation interne.
3. **`public/sitemap.xml` & `public/robots.txt`** : alignés sur les 13 routes canoniques de `https://rias.hdmd.workers.dev/`.
4. **Métadonnées dynamiques (`src/lib/seo.ts`)** : `<title>`, `<meta name="description">`, `<meta name="robots">`, `<link rel="canonical">`, `og:*`, `twitter:*` et JSON-LD `@graph` (`Organization`, `WebSite`, `BreadcrumbList`, `Service`) injectés à chaque changement de route.

---

## 2. Limite restante sur les crawlers sans JavaScript (`P2-02`)

La SPA React + Vite sert un seul `index.html` initial (`2 547 B`) dont les balises statiques correspondent à la page d’accueil (`/`). Les bots sociaux qui n’exécutent pas JS (LinkedIn, WhatsApp, X, Slack) voient donc le titre, la description, le `canonical` et l’image `og:image` de l’accueil lorsqu’on partage `/marquage-au-sol-industriel/` ou `/contact/`.

### Solution recommandée sans migrer vers Astro
**Option 1 (la plus légère — zéro dépendance)** : Étendre `worker/index.ts` avec **`HTMLRewriter` natif Cloudflare** pour injecter dynamiquement `<title>`, `description`, `canonical`, `og:title`, `og:description`, `og:url` et `og:image` à la volée à partir d’une table des 13 routes avant de renvoyer la réponse HTML (`env.ASSETS.fetch`).
- Avantage : **zero changement au build Vite**, **0 ms de surcharge notable**, compatible à 100 % avec le routage React SPA et Cloudflare Workers.
- Option 2 : script post-build Node générant `dist/<route>/index.html` pour les 13 routes canoniques avec leurs métadonnées statiques pré-remplies.

---

## 3. Autres recommandations SEO à valider

- Confirmer un **nom de domaine de marque propre** en remplacement du sous-domaine technique `*.workers.dev`.
- Activer **Always Use HTTPS** dans Cloudflare (en complément de la redirection `301` dans `worker/index.ts`).
- Vérifier en staging la prise en charge native de `public/_redirects` et soumettre `sitemap.xml` dans Google Search Console après déploiement.

# RIAS Concept — SEO Final Report

**Date** : 24 décembre 2026  
**Langue / Marché** : Français (`fr-MA`) — Maroc (zone prioritaire déclarée : Casablanca-Settat et régions voisines)  
**Domaine canonique configuré** : `https://rias.hdmd.workers.dev` *(à confirmer si un domaine personnalisé remplace `workers.dev`)*

---

## 1. Architecture des 13 URLs canoniques (`public/sitemap.xml`)

| URL canonique | Intention principale | Type | Indexable | JSON-LD |
|---------------|----------------------|------|-----------|---------|
| `/` | Marque + promesse principale | Accueil | `index,follow` | `Organization`, `WebSite` |
| `/expertises/` | Hub des 3 services | Hub | `index,follow` | `Organization`, `WebSite`, `BreadcrumbList` |
| `/marquage-au-sol-industriel/` | Marquage au sol industriel Maroc | Service | `index,follow` | + `Service` |
| `/signaletique-industrielle/` | Signalétique industrielle Maroc | Service | `index,follow` | + `Service` |
| `/plans-circulation-industrielle/` | Plan de circulation usine / entrepôt | Service | `index,follow` | + `Service` |
| `/secteurs/` | Environnements ciblés | Hub | `index,follow` | + `BreadcrumbList` |
| `/methodologie/` | Méthode en 4 étapes | Hub | `index,follow` | + `BreadcrumbList` |
| `/a-propos/` | Identité vérifiée (SARL, 2014, Casablanca) | Éditorial | `index,follow` | + `BreadcrumbList` |
| `/ressources/` | Guides techniques (modale accessible) | Éditorial | `index,follow` | + `BreadcrumbList` |
| `/faq/` | Questions fréquentes | Éditorial | `index,follow` | + `BreadcrumbList` |
| `/contact/` | Demande d’étude / devis | Conversion | `index,follow` | + `BreadcrumbList` |
| `/mentions-legales/` | Informations légales | Légal | `index,follow` | + `BreadcrumbList` |
| `/confidentialite/` | Protection des données | Légal | `index,follow` | + `BreadcrumbList` |
| *(toute autre route)* | Page 404 personnalisée | Erreur | `noindex,nofollow` | Aucun |

*Note* : les anciens chemins du site Astro en production (`/services/*`, `/politique-confidentialite/`, `/blog/`, `/signaletique-professionnelle/`, `/plans-circulation/`) sont mappés via `ROUTE_ALIASES` dans `src/data/site.ts`. Pour des redirections HTTP `301` côté serveur sur Cloudflare Workers, il faudra ajouter un fichier `_redirects` ou un Worker léger lors de la bascule officielle.

---

## 2. Balisage technique implémenté

- **Titles & meta descriptions** : uniques et orientés intention B2B sur chacune des 13 routes (`src/data/site.ts` + `src/lib/seo.ts`).
- **H1 unique par page** : hiérarchie `H1 > H2 > H3` respectée, avec la promesse officielle *« L’organisation industrielle rendue visible. »* sur `/`.
- **Canonical dynamique** : auto-référentielle sans paramètres superflus (`${SITE_URL}${route}`).
- **OpenGraph & Twitter Card** : `og:locale` `fr_MA`, `og:title`, `og:description`, `og:url`, `og:image` pointant vers les WebP locaux.
- **Robots & Sitemap** : `public/robots.txt` référence `https://rias.hdmd.workers.dev/sitemap.xml`.
- **Images SEO** : formats WebP (`898 Ko` cumulés pour 6 visuels), attributs `alt` descriptifs en français, `width`/`height` explicites, légendes honnêtes *« Illustration visuelle »*, préchargement `fetchPriority="high"` sur l’image héro.

---

## 3. SEO local & prudence éditoriale

- Coordonnées NAP unifiées dans le pied de page, `/contact/`, `/a-propos/`, `/mentions-legales/` et JSON-LD `Organization` (exactement alignées sur les faits vérifiés de production).
- **Aucune donnée non vérifiée** : pas de volume de recherche inventé, pas de promesse de positionnement, pas de faux avis clients, pas de fausses références sectorielles, pas de prétention normative non validée (ex. ISO 7010 signalée comme à valider avec le responsable HSE).
- **Limite SPA à noter** : côté moteur de recherche, le rendu côté client (React SPA) fonctionne avec les moteurs exécutant JavaScript, mais un **pré-rendu HTML statique** (SSG/SSR, comme Astro en production actuelle) reste recommandé à terme pour garantir une indexation immédiate par tous les robots et aperçus sociaux (`og:*` spécifiques par page sans JS).

---

## 4. Prochaines étapes SEO (après validation propriétaire)

1. Confirmer le domaine définitif et mettre à jour `VITE_SITE_URL`, `public/robots.txt` et `public/sitemap.xml` si nécessaire.
2. Connecter Google Search Console et soumettre le sitemap.
3. Créer/revendiquer la fiche Google Business Profile uniquement avec des informations et photos réelles vérifiables.
4. Enrichir les preuves authentiques (photos de chantiers autorisées, études de cas réelles anonymisées ou validées).
5. Ajouter des redirections HTTP `301` (`_redirects`) si le site React remplace le site Astro en production.

# RIAS Concept — Audit SEO Technique & Local (Production)

**URL auditée** : `https://rias.hdmd.workers.dev/`  
**Date** : 24 décembre 2026  

---

## 1. Métadonnées & HTML initial servi au robot

Dans la SPA React déployée, le **HTML brut initial** est identique pour toutes les routes (`2 547 B`) et contient déjà les balises de la page d’accueil :
- `<title>` : `RIAS Concept | Signalisation industrielle et marquage au sol au Maroc`
- `<meta name="description">` : présente (`137` caractères)
- `<link rel="canonical" href="https://rias.hdmd.workers.dev/" />`
- `<meta name="robots" content="index,follow" />`
- `og:locale` = `fr_MA`, `og:site_name`, `og:title`, `og:description`, `og:type`, `og:url`, `og:image` (WebP héro)
- `twitter:card` = `summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`

**Risque SEO structurel (P2 — `POST-P2-03`)** :
- Les robots ou aperçus sociaux qui **n’exécutent pas JavaScript** (LinkedIn, WhatsApp, X, Slack, certains crawlers) verront le **canonical `/`**, le **titre de l’accueil** et **l’image héro** même lorsqu’on partage `/marquage-au-sol-industriel/` ou `/contact/`.
- Après exécution JS, `src/lib/seo.ts` met bien à jour `<title>`, `description`, `robots`, `canonical`, `og:*`, `twitter:*` et le JSON-LD `@graph` (`Organization`, `WebSite`, `BreadcrumbList`, `Service`).

---

## 2. Indexation, Sitemap, Robots & Redirections

| Contrôle | Observation réelle | Statut |
|---|---|---|
| `robots.txt` | `HTTP 200`, autorise `/`, pointe vers `https://rias.hdmd.workers.dev/sitemap.xml` | `PASS` |
| `sitemap.xml` | `HTTP 200`, `application/xml`, 13 URLs canoniques valides | `PASS` |
| Ancien `sitemap-index.xml` / `sitemap-0.xml` | Retournent `HTTP 200 text/html` (shell SPA) | `FAIL` (soft-404) |
| Redirections `301` depuis les 25 URLs Astro | **0 redirection `301`** ; 11 URLs affichent une 404 client dans du `HTTP 200` | `FAIL` (**P1**) |
| Pages 404 réelles | `/page-inexistante-audit-rias-2026/` renvoie `HTTP 200 text/html` | `FAIL` (soft-404) |
| Duplication HTTP vs HTTPS | `http://rias.hdmd.workers.dev/` sert `HTTP 200` sans redirection `301` vers `https://` | `FAIL` (**P1**) |
| Données structurées | Injectées côté client (`Organization`, `WebSite`, `BreadcrumbList`, `Service`) — **aucune donnée fictive** (`0` fausse note, `0` certification inventée) | `PASS` (JS requis) |

---

## 3. SEO sémantique Maroc & contenu vérifié

- Les requêtes cibles (`marquage au sol industriel Maroc`, `signalétique industrielle Maroc`, `plan de circulation usine`, `organisation des flux industriels`, `marquage entrepôt logistique`) sont intégrées naturellement dans les titres, H1, descriptions et pages dédiées (vérifié dans `src/data/site.ts` et le bundle déployé `index-7Xi8VMAT.js`).
- **Zéro promesse non vérifiée** trouvée dans le bundle JS en production :
  - `ISO 7010` : `False` (aucune revendication abusive)
  - `époxy` / `epoxy` : `False`
  - `polyuréthane` : `False`
  - `contact@rias-concept.ma` : `False` (ancien placeholder éliminé)
  - `Illustration visuelle` : `True` (honnêteté sur les visuels)
  - `À confirmer` : `True` (marqueurs légaux explicites)
- **SEO local** : NAP cohérent (`RIAS Concept SARL`, `RC n° 307127 – Casablanca`, `ICE 000083604000076`, Hay Sidi Moumen, `riasconceptmaroc@gmail.com`, `06 68 80 20 96`). Fiche Google Business Profile **non vérifiée** (hors périmètre en lecture seule).
- **Point d’attention domaine** : l’URL publique utilise encore le sous-domaine technique `*.workers.dev` plutôt qu’un nom de domaine propre de marque.

---

## 4. Actions SEO prioritaires

1. **P1** : Ajouter `public/_redirects` en HTTP `301` pour les **19 URLs Astro non exactes** (en particulier les 11 manquantes).
2. **P1** : Activer **Always Use HTTPS** dans Cloudflare (`http://` → `301 https://`).
3. **P2** : Ajouter un pré-rendu HTML statique par route (ou revenir à un build SSG) pour des métadonnées et aperçus sociaux natifs sans JS.
4. **P2** : Confirmer le domaine de marque définitif et soumettre `sitemap.xml` dans Google Search Console (avec retrait éventuel de l’ancien `sitemap-index.xml`).

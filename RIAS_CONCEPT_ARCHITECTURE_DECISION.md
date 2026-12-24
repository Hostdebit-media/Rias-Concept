# RIAS Concept — Architecture Decision & Arbitration

**Date** : 24 décembre 2026  
**Statut** : **Recommandation soumise à validation propriétaire** (aucune migration ni suppression effectuée).

---

## 1. Preuves relevées sur les deux implémentations

| Critère | Production actuelle (`https://rias.hdmd.workers.dev/`) | Dépôt local (`/app/applet`) |
|---------|---------------------------------------------------------|------------------------------|
| Stack technique | **Astro v7.5.3** (`<meta name="generator" content="Astro v7.5.3">`) | **React 19.0.1 + Vite 8.3.0 + Tailwind CSS 4.3.3 + Express 4.21.2** |
| Mode de rendu | **SSG (HTML statique pré-rendu)** — SEO natif sans JavaScript | **SPA (rendu client)** + métadonnées/JSON-LD dynamiques côté navigateur |
| Nombre d’URLs indexables | **25 URLs** dans `sitemap-0.xml` (accueil, services, sous-services, secteurs, 5 articles de blog, méthodologie, à propos, contact, légal) | **13 URLs canoniques** + **12 alias** dans `ROUTE_ALIASES` (dont les anciens chemins Astro en navigation interne) |
| Pages de services | **7 pages granulaires** : hub `/services/`, marquage sol, signalisation industrielle, plan de circulation, panneaux sécurité, signalisation entrepôt, signalisation parking, maintenance | **3 pages piliers approfondies** + hub `/expertises/` (marquage au sol, signalétique industrielle, plans de circulation) |
| Pages secteurs | **4 pages dédiées** (industrie, logistique-entrepôts, bâtiments tertiaires, parkings professionnels) | **1 hub `/secteurs/`** couvrant **6 secteurs ciblés** (industrie, logistique, automobile, agroalimentaire, pharma/chimie, bâtiments pro) |
| Articles / guides | **5 articles dédiés** avec URL propre sous `/blog/` | **3 guides complets** lus en modale accessible sur `/ressources/` (sans URL dédiée) |
| Visuels | **0 image** (`<img>` = 0 sur l’accueil) | **6 illustrations WebP optimisées** (`898 Ko`, légendées *« Illustration visuelle »*) |
| Simulateur de projet | **Absent** | **Présent & fonctionnel** (orientation indicative, zéro prix/délai inventé, préremplissage du formulaire) |
| Formulaire de contact | **Absent** (explicitement déclaré sur `/contact/` et `/politique-confidentialite/`) | **Présent & validé** (validation client/serveur, consentement, repli `mailto:`/`tel:`/WhatsApp honnête) |
| API sécurisée (`/api/contact`) | **Absente** (`HTTP 404`) | **Présente & durcie** (`server.ts` : rate-limit, dual honeypot, CRLF stripping, anti-SSRF webhook, logs zéro PII, HTTP `503` honnête) |
| En-têtes de sécurité | **Défaut Cloudflare uniquement** (`Server`, `Cache-Control`, `Cf-Ray`) | **`public/_headers` + middleware Express** (`nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Options: off`, cache immuable) |
| Données légales | Contient les faits vérifiés de `RIAS Concept SARL` (`RC`, `ICE`, `100 000 DH`, Hay Sidi Moumen, `J.mellal`, `riasconceptmaroc@gmail.com`, `06 68 80 20 96`) | **Synchronisées exactement** avec la production vérifiée |
| Compatibilité Cloudflare Workers | Déjà déployé et actif sur `rias.hdmd.workers.dev` | Compatible **Cloudflare Workers Static Assets** via `wrangler.jsonc` (`assets.directory = ./dist`), **sauf `/api/contact`** qui nécessite un portage vers un Worker `main` |

---

## 2. Évaluation des 7 questions clés

1. **Contenu métier complet et validé** : **Partagé.** L’Astro en production possède davantage de pages granulaires SEO (8 URLs supplémentaires dont 5 articles `/blog/` et des pages parking/maintenance/panneaux). Le dépôt React local possède une structuration commerciale plus aboutie (FAQ groupée, simulateur, guides en modale, visuels WebP, identité de marque premium alignée sur les deux PDF stratégiques).
2. **Dernières corrections de sécurité** : **Dépôt React local** (en-têtes de sécurité, consentement GTM strict, `server.ts` durci, hygiène DOM vérifiée, `bun audit` 0 vulnérabilité).
3. **Pages de services complètes** : **Complémentaires** — Astro a plus de URLs de services (7) mais sans formulaire ni visuels ; React a 3 pages piliers très riches orientées conversion B2B.
4. **Simulateur fonctionnel** : **Dépôt React local uniquement**.
5. **API contact sécurisée** : **Dépôt React local uniquement** (Express `server.ts`, à porter en Worker Cloudflare si hébergé sur Workers).
6. **Compatibilité Cloudflare Worker actuelle** : **Astro est déjà en ligne** ; le dépôt React local est prêt en mode Static Assets (`dist/`), mais `wrangler.jsonc` pointe vers un autre nom de Worker (`rias-concept`) et n’embarque pas encore de handler Worker pour `/api/contact`.
7. **Source unique de vérité recommandée** : **Conserver le dépôt local React + Vite comme socle fonctionnel/design/sécurité principal UNIQUEMENT si le propriétaire accepte d’y ajouter (a) un Worker Cloudflare léger pour `/api/contact` et (b) des redirections HTTP `301` (`_redirects`) + récupération des sujets SEO utiles d’Astro.**

---

## 3. Recommandation argumentée

### Option recommandée : **Consolidation vers le dépôt React + Vite (avec préservation SEO)**
Pourquoi :
- C’est le **seul** dépôt présent dans cet espace de travail contenant le design premium validé, les 6 visuels WebP, le simulateur d’orientation, le formulaire de contact, l’API sécurisée et les en-têtes `_headers`.
- L’application est compilée, typée (`tsc --noEmit` = 0), auditée (`bun audit` = 0 vulnérabilité) et testée localement.
- Avant de remplacer `rias.hdmd.workers.dev`, deux prérequis simples évitent toute perte SEO :
  1. Ajouter un fichier `public/_redirects` en HTTP `301` mappant les **25 URLs Astro** vers les **13 routes canoniques React** (et idéalement créer de vraies URLs statiques ou pages dédiées pour les 5 guides `/blog/*` si le propriétaire souhaite conserver ce trafic organique).
  2. Porter `/api/contact` (environ 100 lignes TypeScript sans dépendance Express) dans un script Worker `main` Cloudflare.

### Alternative viable : **Conserver Astro en production et y porter les améliorations**
À privilégier **uniquement** si le propriétaire dispose du dépôt source Astro (absent de cet espace de travail) et souhaite maximiser le **SEO HTML pur (SSG)** sans gérer de pré-rendu React.

**Décision requise du propriétaire** : valider entre **Option A (React + Vite + Worker `/api/contact` + `_redirects`)** ou **Option B (conserver Astro — fournir son dépôt source)**. Aucune suppression ni migration ne sera effectuée avant approbation.

# RIAS Concept — Matrice de Redirection des 25 Anciennes URLs Astro

**Mécanisme configuré** : `public/_redirects` (HTTP **`301`**) + synchronisation complète de `ROUTE_ALIASES` (`src/data/site.ts`).  
**Validation algorithmique locale** : **44 règles `301` | 0 boucle | 0 chaîne | 0 URL Astro manquante**.  
**Statut production** : *Non encore déployé — à tester sur staging via `curl -sI` après autorisation.*

| # | Ancienne URL Astro | Destination cible | Action | Intention préservée | Statut local |
|---|---|---|---|---|---|
| 1 | `/` | `/` | Route exacte | Accueil / marque | **Exact** |
| 2 | `/a-propos/` | `/a-propos/` | Route exacte | Identité société | **Exact** |
| 3 | `/contact/` | `/contact/` | Route exacte | Conversion devis | **Exact** |
| 4 | `/mentions-legales/` | `/mentions-legales/` | Route exacte | Légal | **Exact** |
| 5 | `/methodologie/` | `/methodologie/` | Route exacte | Méthode 4 étapes | **Exact** |
| 6 | `/secteurs/` | `/secteurs/` | Route exacte | Hub secteurs | **Exact** |
| 7 | `/services/` | `/expertises/` | **`301`** (`_redirects` + alias) | Hub services | **Corrigé (local)** |
| 8 | `/services/marquage-sol-industriel/` | `/marquage-au-sol-industriel/` | **`301`** | Marquage au sol | **Corrigé (local)** |
| 9 | `/services/maintenance-marquage-sol/` | `/marquage-au-sol-industriel/` | **`301`** | Marquage / entretien | **Corrigé (local)** |
| 10 | `/services/signalisation-industrielle/` | `/signaletique-industrielle/` | **`301`** | Signalétique industrielle | **Corrigé (local)** |
| 11 | `/services/panneaux-securite-industrielle/` | `/signaletique-industrielle/` | **`301`** | Panneaux sécurité *(anciennement 404)* | **Corrigé (local)** |
| 12 | `/services/plan-circulation-usine-entrepot/` | `/plans-circulation-industrielle/` | **`301`** | Plan de circulation | **Corrigé (local)** |
| 13 | `/services/signalisation-entrepot-logistique/` | `/expertises/` | **`301`** | Hub expertises | **Corrigé (local)** |
| 14 | `/services/signalisation-parking/` | `/expertises/` | **`301`** | Hub expertises *(anciennement 404)* | **Corrigé (local)** |
| 15 | `/secteurs/batiments-tertiaires/` | `/secteurs/` | **`301`** | Hub secteurs *(anciennement 404)* | **Corrigé (local)** |
| 16 | `/secteurs/industrie/` | `/secteurs/` | **`301`** | Hub secteurs *(anciennement 404)* | **Corrigé (local)** |
| 17 | `/secteurs/logistique-entrepots/` | `/secteurs/` | **`301`** | Hub secteurs *(anciennement 404)* | **Corrigé (local)** |
| 18 | `/secteurs/parkings-professionnels/` | `/secteurs/` | **`301`** | Hub secteurs *(anciennement 404)* | **Corrigé (local)** |
| 19 | `/blog/` | `/ressources/` | **`301`** | Guides techniques | **Corrigé (local)** |
| 20 | `/blog/audit-signalisation-industrielle/` | `/ressources/` | **`301`** | Guides *(anciennement 404)* | **Corrigé (local)** |
| 21 | `/blog/guide-marquage-sol-industriel/` | `/ressources/` | **`301`** | Guides *(anciennement 404)* | **Corrigé (local)** |
| 22 | `/blog/organiser-allees-entrepot/` | `/ressources/` | **`301`** | Guides *(anciennement 404)* | **Corrigé (local)** |
| 23 | `/blog/peinture-ou-adhesif-marquage/` | `/ressources/` | **`301`** | Guides *(anciennement 404)* | **Corrigé (local)** |
| 24 | `/blog/separer-flux-pietons-chariots/` | `/ressources/` | **`301`** | Guides *(anciennement 404)* | **Corrigé (local)** |
| 25 | `/politique-confidentialite/` | `/confidentialite/` | **`301`** | Confidentialité | **Corrigé (local)** |

*Bonus ajoutés dans `public/_redirects`* : `/sitemap-index.xml` → `/sitemap.xml` (`301`), `/sitemap-0.xml` → `/sitemap.xml` (`301`), `/signaletique-professionnelle/` → `/signaletique-industrielle/` (`301`), `/plans-circulation/` → `/plans-circulation-industrielle/` (`301`). Toutes les variantes avec et sans `/` final sont incluses.

**Note Cloudflare Workers Static Assets** : la prise en charge native de `_redirects` doit être confirmée en staging (`curl -sI https://<staging>/blog/guide-marquage-sol-industriel/`) car le déploiement n’est pas autorisé dans cette mission.

# RIAS Concept — audit de mise en production et conformité plan 2027

> Date : 27 décembre 2026 · Périmètre : site public complet (`https://riasconcept.sarl/`), dépôt `Hostdebit-media/Rias-Concept` (`main`), document `STRATEGY.md` et `docs/RIAS_HOMEPAGE_IMAGE_REVIEW.md`.

## 1. État vérifié du site en ligne

| Contrôle | Résultat |
|---|---|
| 17 routes canoniques | 200 OK, `<h1>` unique, `<title>`/description/canonical/OG présents, JSON-LD valide, aucune image sans `alt`, aucun lien interne cassé |
| Assets référencés | Tous 200 OK, types MIME corrects, `Cache-Control` immutable sur `/images/*` et `/assets/*` |
| Redirections | 301 vers le canonique (aliases, slash final, `www`, `workers.dev`), 410 sur `/resources*` |
| 404 | Page personnalisée `noindex,nofollow`, sans canonical |
| API contact | `/api/contact/health` → `{"success":true,"configured":true,"provider":"resend"}` ; `/api/contact` rejette les requêtes non JSON (415) |
| En-têtes | HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options, CSP en mode `report-only` |
| robots.txt / sitemap.xml / llms.txt | Cohérents avec les routes canoniques ; sitemap complet (17 URL), agents IA explicitement déclarés |

## 2. Correctifs appliqués

1. **Alignement SEO de l’accueil (intention P1 du plan 2027)** — reprise de la PR #67 (CI verte) :
   - H1 visible : « Organisation visuelle industrielle au Maroc » (aligné sur `primaryKeyword: organisation visuelle industrielle Maroc`) ; accroche éditoriale conservée en sous-titre.
   - `ROUTE_META['/']` et `index.html` (title, description, OG et Twitter) synchronisés.
   - Introduction réécrite pour expliciter usines/entrepôts/plateformes et l’offre intégrée plans + marquage au sol + signalétique.
   - Assertions de non-régression ajoutées dans `scripts/test-seo.mjs`.
2. **Erreurs console** :
   - Suppression du paramètre `hl=fr` non pris en charge dans l’URL `api.js` de Turnstile (`src/components/ContactForm.tsx`).
   - Suppression de `interest-cohort=()` obsolète dans `Permissions-Policy` (`public/_headers`, `worker/index.ts`).
3. **Mesure d’audience** : suppression du double déclenchement de `page_view` dans `src/App.tsx` (un seul envoi depuis `Layout.tsx`).
4. **Terminologie (règle éditoriale n°4)** : « marquage industriel » remplacé par « marquage au sol industriel » dans les titres/catégories/FAQ de `src/data/guides.ts`.

### Validation locale

`npm run lint`, `npm run test:seo` (17 routes), `npm run test:contact:flow`, `npm run test:mobile-navigation`, `npm run test:commercial` et `npm run build` (17 pages + `404.html` prérendues) : **tous réussis**.

## 3. Écarts et actions restantes (non corrigés)

### Blocants avant « site final sans erreurs »
- **Images non conformes** — signalés dans `docs/RIAS_HOMEPAGE_IMAGE_REVIEW.md` et non encore remplacés :
  - `public/images/signaletique-industrielle-usine-maroc.webp` : panneaux anglais (« SAFETY FIRST », « MANDATORY PPE », « EMERGENCY EXIT », « FORKLIFT TRAFFIC »). Action documentée : *« Replace this asset before publication »*. Utilisé sur l’accueil, `/signaletique-industrielle/`, le guide signalétique et les OG associés.
  - `public/images/cheminement-pieton-zone-industrielle.webp` : panneaux anglais (« ROBOTIC ASSEMBLY », « QC STATION », « RACK 04 ») ; utilisé sur `/secteurs/`.
  - `public/images/plan-circulation-entrepot-logistique.webp` : intitulé anglais « CASABLANCA INDUSTRIAL HUB - TRAFFIC FLOW PLAN - PHASE 1 » et mention « ZONE INDUSTRIELLE AIN SEBAA » pouvant suggérer un site client fictif, en contradiction avec les mentions « illustration non issue d’un site client ».
  - À régénérer en visuels français/arabe neutres sans texte anglais ni identifiant client (ou remplacer par des photographies autorisées), puis mettre à jour `src/data/site.ts` (src/srcSet/alt), `src/data/seo-meta.ts` (ogImage) et `docs/RIAS_HOMEPAGE_IMAGE_REVIEW.md`.
  - *Tentative de régénération photoréaliste suspendue : solde OpenCode insuffisant.*
- **Publication / déploiement — TERMINÉ le 27 décembre 2026** : correctifs complémentaires poussés sur la branche PR #67 (`ea5631f`), PR #67 fusionnée dans `main` (`c53f12d`), tous les check-runs verts (`Workers Builds: rias` et les deux `validate`), et déploiement production vérifié sur `https://riasconcept.sarl/` (H1, title, en-têtes et console sans erreur).

### À confirmer avec le propriétaire / hors périmètre code
- **Redirection `http://www.riasconcept.sarl/*`** : 2 sauts observés (`http://www` → `https://www` par Cloudflare edge, puis `https://www` → apex par le Worker), alors que `docs/redirects.md` documente un saut unique. Vérifier l’ordre des règles Cloudflare (Always Use HTTPS / Bulk Redirects).
- **Formulaire de bout en bout** : `/api/contact/health` confirme Resend configuré, mais aucun envoi réel avec Turnstile valide n’a été effectué (nécessite l’accord du propriétaire).
- **Données légales** : confirmer RC n° 307127, ICE 000083604000076, capital 100 000 DH, adresse et directeur de publication sur les documents officiels.
- **Sécurité / confidentialité** : analyser les rapports CSP `report-only` avant tout passage en enforcement ; faire relire la politique de confidentialité (Loi 09-08, CNDP, transferts).
- **QA manuelle (issue #58)** : captures 320/390/768/1440/1920 px, zoom 200 %, clavier, contraste, `prefers-reduced-motion`, axe, Lighthouse throttlé (LCP/CLS/TBT/INP).
- **Plan éditorial 2027** : 4 guides publiés sur 18 sujets programmés dans `editorial-calendar-2027.csv` ; publier les sujets P1 après les validations métier/HSE prévues dans la colonne « Gate avant publication ».
- **Mesure SEO/GEO (Jours 1–15 et 61–90)** : baseline Search Console / Keyword Planner, puis protocole des 20 prompts `geo-prompts.md`.

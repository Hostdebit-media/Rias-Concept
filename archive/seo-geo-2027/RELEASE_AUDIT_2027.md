# RIAS Concept — audit de mise en production et conformité plan 2027

> Mise à jour : 27 décembre 2026 (release `832a632`, en ligne) · Périmètre : site public `https://riasconcept.sarl/`, dépôt `Hostdebit-media/Rias-Concept` (`main`), document `STRATEGY.md`, `docs/RIAS_HOMEPAGE_IMAGE_REVIEW.md`. Détail QA/perf dans `QA_RELEASE_2027.md`.

## 1. État vérifié du site en ligne

| Contrôle | Résultat |
|---|---|
| 17 routes canoniques | 200 OK, `<h1>` unique, `<title>`/description/canonical/OG présents, JSON-LD valide, aucune image sans `alt`, aucun lien interne cassé |
| Assets référencés | Tous 200 OK, types MIME corrects, `Cache-Control` immutable sur `/images/*` et `/assets/*` |
| Redirections | 301 vers le canonique (aliases, slash final, `www`, `workers.dev`), 410 sur `/resources*` ; `http://www` encore en 2 sauts (voir §3) |
| 404 | Page personnalisée `noindex,nofollow`, sans canonical |
| API contact | `/api/contact/health` → `{"success":true,"configured":true,"provider":"resend"}` ; `/api/contact` en GET → 405 JSON ; requêtes non JSON rejetées (415) |
| En-têtes | HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options, **CSP en mode enforce** (plus de Report-Only) |
| robots.txt / sitemap.xml / llms.txt | Cohérents avec les routes canoniques ; sitemap complet (17 URL), agents IA explicitement déclarés |
| Formulaire réel | 2 envois `[TEST TECHNIQUE]` acceptés le 27/12/2026 (Turnstile valide, API 200, message de succès affiché) ; réception dans la boîte destinataire à confirmer par le propriétaire |

## 2. Correctifs appliqués

### Vague 1 — PR #67 (`ea5631f`, fusion `c53f12d`) + documentation (`97b2f42`, `940b321`)

1. **Alignement SEO de l’accueil (intention P1 du plan 2027)** :
   - H1 visible : « Organisation visuelle industrielle au Maroc » ; accroche éditoriale conservée en sous-titre.
   - `ROUTE_META['/']` et `index.html` (title, description, OG et Twitter) synchronisés.
   - Introduction réécrite pour expliciter usines/entrepôts/plateformes et l’offre intégrée plans + marquage au sol + signalétique.
   - Assertions de non-régression ajoutées dans `scripts/test-seo.mjs`.
2. **Erreurs console / en-têtes** : suppression du paramètre `hl=fr` Turnstile et de `interest-cohort=()`.
3. **Mesure d’audience** : suppression du double `page_view` (un seul envoi depuis `Layout.tsx`, y compris en navigation SPA).
4. **Terminologie** : « marquage au sol industriel » harmonisé dans les titres, catégories et FAQ des guides.

### Vague 2 — QA, accessibilité, performance et CSP (`832a632`, 27 décembre 2026)

5. **Accessibilité (axe-core)** :
   - `label-content-name-mismatch` : suppression de l’`aria-label` du logo header, ajout d’un texte `sr-only` « — Accueil » ; sélecteurs CSS migrés vers `a.header-logo`.
   - `aria-prohibited-attr` : `role="group"` ajouté au conteneur Turnstile.
   - `scrollable-region-focusable` : les conteneurs de tableaux des guides reçoivent `role="region"`, un `aria-label` et `tabIndex={0}`.
   - Résultat : **0 violation axe** sur 34 analyses (17 routes × 390/1440 px).
6. **Performance (Lighthouse mobile accueil)** : chargement différé du widget Turnstile (`IntersectionObserver`, marge 320 px) pour ne plus charger l’iframe de défi (~300 Ko) sur l’accueil avant d’arriver au formulaire. Performance **63 → 97**, TBT **1 940 ms → 60 ms**, LCP **2,4 s → 2,0 s**, CLS 0. Desktop 98 ; `/contact/` et `/marquage-au-sol-industriel/` 98 en mobile.
7. **CSP en mode enforce** : `Content-Security-Policy` active dans `public/_headers` et `worker/index.ts` (les en-têtes `Report-Only` ont disparu). Ajout des seules sources observées pour GTM/GA4 (`stats.g.doubleclick.net` en `connect-src`, pixels `www.google.co.ma`/`www.google.com` en `img-src`). `test-seo.mjs` vérifie l’absence de Report-Only et la présence des sources. **0 violation** relevée en production sur les routes instrumentées et le parcours Turnstile.
8. **Documentation et pilotage 2027** :
   - `archive/seo-geo-2027/QA_RELEASE_2027.md` : résultats QA, clavier, reduced-motion, zoom 200 %, consentement, CSP, Lighthouse, tests réels du formulaire.
   - `archive/seo-geo-2027/EDITORIAL_TRACKER_2027.csv` : suivi des 18 sujets avec gates et statut.
   - `archive/seo-geo-2027/MEASUREMENT_BASELINE.md` + `templates/` (GSC, Keyword Planner, prompts GEO, KPI).
   - `archive/seo-geo-2027/IMAGE_BRIEF_PENDING.md` : brief de régénération des visuels non conformes.
   - `docs/redirects.md` : diagnostic `http://www` (2 sauts) et correctif recommandé côté zone Cloudflare.
   - `docs/RIAS_HOMEPAGE_IMAGE_REVIEW.md` : revue corrigée (l’illustration « plan de circulation » contient bien un titre anglais et un nom de zone fictif ; `cheminement-pieton-zone-industrielle.webp` est également signalée).

### Validation locale et production

- `npm run lint`, `npm run test:seo` (17 routes), `npm run test:contact:flow`, `npm run test:mobile-navigation`, `npm run test:commercial`, `npm run build` (17 pages + `404.html` prérendues) : **tous réussis** avant push.
- `main` poussé à `832a632` (rebasé sur `940b321`, commit parallèle serveur/Vite conservé). Check-runs : `Workers Builds: rias` et les deux `validate` **verts**.
- **Vérification production** : en-têtes enforce servis sur `/` et `/api/contact/health`, 17 routes QA en 200, axe 0 violation, aucune violation CSP, Turnstile généré après défilement (jeton 794 car.), formulaire réel accepté. Les messages de console résiduels du défi Turnstile proviennent du widget tiers Cloudflare (voir `QA_RELEASE_2027.md`).

## 3. Écarts et actions restantes (non corrigés)

### En attente de décision / d’accès propriétaire
- **Images non conformes** (brief prêt : `IMAGE_BRIEF_PENDING.md`) :
  - `public/images/signaletique-industrielle-usine-maroc.webp` : panneaux anglais (« SAFETY FIRST », « MANDATORY PPE », « EMERGENCY EXIT », « FORKLIFT TRAFFIC », etc.).
  - `public/images/cheminement-pieton-zone-industrielle.webp` : panneaux anglais (« ZONE 3 ROBOTIC ASSEMBLY », « QC STATION », « RACK 04 »).
  - `public/images/plan-circulation-entrepot-logistique.webp` : titre anglais « CASABLANCA INDUSTRIAL HUB - TRAFFIC FLOW PLAN - PHASE 1 » et mention « ZONE INDUSTRIELLE AÏN SEBAÂ » suggérant un site client fictif.
  - Décision utilisateur : régénérer des visuels photoréalistes neutres, **pas** de remplacement par des SVG ; opération laissée en attente (échec de génération pour solde insuffisant). Après validation visuelle : remplacer aux mêmes chemins + variantes `-640`/`-960`, mettre à jour `src/data/site.ts` et `src/data/seo-meta.ts` (OG), puis rejouer QA/build.
- **Redirection `http://www.riasconcept.sarl/*`** : 2 sauts observés (`http://www` → `https://www` par l’edge Cloudflare, puis `https://www` → apex par le Worker). Le jeton Wrangler actuel n’a pas les droits `Zone Settings:Edit`. Correctif recommandé dans `docs/redirects.md` : désactiver **Always Use HTTPS** pour la zone (le Worker gère déjà `http→https` et `www→apex` en un saut) ou ajouter une règle de redirection unique ; rejouer `curl -sSI http://www.riasconcept.sarl/contact/`.
- **Données légales** : confirmer sur documents officiels RC n° 307127, ICE 000083604000076, capital 100 000 DH, siège et directeur de publication.
- **Réception des e-mails de test** : confirmer que les deux messages `[TEST TECHNIQUE]` envoyés à `riasconceptmaroc@gmail.com` sont bien arrivés (hors spam) ; vérifier les logs Resend si besoin.
- **Formulaire / Turnstile en navigateur automatisé** : le poste d’audit Playwright headless ne résout pas `brunhild.challenges.cloudflare.com` (DNS local) ; les tests réels ont été validés dans un navigateur avec interface. Aucun impact utilisateur constaté côté production.

### Suivi plan 2027 (données et contenus)
- **Contenus éditoriaux** : 4 guides publiés sur 18 sujets programmés. Les deux sujets de janvier (plan de circulation d’entrepôt, couleurs du marquage au sol) restent bloqués par leurs gates respectifs (validation opérationnelle, relecture HSE/juridique) — voir `EDITORIAL_TRACKER_2027.csv`. Ne rien publier de normatif sans validation.
- **Mesure SEO/GEO** : baseline Search Console (16 mois), Keyword Planner (Maroc, FR/AR séparément), Bing AI Performance et exécution des 20 prompts `geo-prompts.md` non réalisés (accès propriétaire requis). Modèles prêts dans `MEASUREMENT_BASELINE.md` et `templates/`.
- **INP terrain** : non mesurable en laboratoire sans données CrUX ; TBT 60 ms comme proxy. Activer le suivi terrain (Search Console/CrUX ou RUM) après quelques semaines de trafic.
- **Politique de confidentialité** : faire relire la mention Cloudflare Web Analytics (beacon anonyme) et les transferts éventuels (Loi 09-08 / CNDP) par le propriétaire ou son conseil.

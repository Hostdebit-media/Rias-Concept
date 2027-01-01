# Audit SEO technique — RIAS Concept

Date de l'audit : 31 décembre 2026
Branche : `seo/audit`
Dépôt de référence : `Hostdebit-media/Rias-Concept`
Site cible : https://riasconcept.sarl/

## Périmètre et limites

Audit du code source GitHub et de la configuration déclarative. Le site public n'a pas pu être interrogé de façon fiable depuis l'environnement de travail. Aucun crawl HTTP de production, test Lighthouse/PageSpeed, inspection d'URL Search Console ni test réel de formulaire n'a été exécuté. Le workflow GitHub Actions CI #4 associé à la PR a toutefois réussi : TypeScript/ESLint, tests SEO, données structurées, contrat API contact, navigation mobile, conversion, build, audit des liens locaux et tests visuels mobile/desktop sur les 17 routes. Limite importante : les tests visuels utilisent `vite preview`, pas le runtime Cloudflare Workers/Static Assets ; ils ne valident donc pas à eux seuls la résolution réelle `ASSETS.fetch` ni les réponses HTTP Cloudflare.

Aucun changement d’URL, suppression de page, changement de framework ou ajout d’outil de suivi n’a été effectué. Une modification déclarative de la configuration Cloudflare du dépôt (`html_handling: none` → `auto-trailing-slash`) a été apportée sur la branche de correction ; elle ne prend effet en production qu’après déploiement. Aucune valeur de secret ni configuration active du compte Cloudflare n’a été modifiée.

## Architecture découverte

| Élément | Constat et preuve |
|---|---|
| Framework | React 19 + TypeScript ; `package.json` |
| Bundler | Vite 8 ; `vite.config.ts`, `package.json` |
| Rendu | Prérendu HTML côté build via React `renderToPipeableStream` (attente de `onAllReady`) ; pages chargées par route avec `React.lazy`/`Suspense`, puis hydratation ; `scripts/prerender.mjs`, `src/App.tsx` |
| Routage | Routes canoniques centralisées et typées ; `src/data/routes.ts`. Le rendu applicatif sélectionne les pages dans `src/App.tsx`. |
| SEO par page | `src/data/seo-meta.ts` ; application dynamique via `src/lib/seo.ts` et injection du head pendant le prérendu dans `scripts/prerender.mjs`. |
| Données structurées | JSON-LD généré dans `src/lib/structured-data.ts` |
| Hébergement | Cloudflare Workers Static Assets, répertoire `dist/` ; Worker exécuté en premier (`run_worker_first`) pour consolider les hôtes, retirer `/resources/`, traiter `/api/*`, normaliser la recherche interne des assets et ajouter les en-têtes ; `wrangler.jsonc`, `worker/index.ts` |
| Erreur 404 | `not_found_handling: "404-page"` dans `wrangler.jsonc` ; page `404.html` prérendue et noindex dans `scripts/prerender.mjs`. Le mode `html_handling` détermine la résolution des pages `dossier/index.html`. |

`AGENTS.md` n'existe pas à la racine (réponse GitHub 404). Le README a été lu. Les documents existants de stratégie SEO/GEO sont présents sous `docs/seo-geo-2027/` ; aucun document préexistant `docs/seo/` n'a été trouvé.

## Inventaire des routes canoniques

Les 17 routes de `src/data/routes.ts` correspondent aux 17 entrées de `src/data/seo-meta.ts` et aux 17 URL de `public/sitemap.xml`. L'alignement est contrôlé par le script existant `scripts/test-seo.mjs`, mais ce script n'a pas été exécuté dans cet audit.

- `/`
- `/expertises/`
- `/marquage-au-sol-industriel/`
- `/signaletique-industrielle/`
- `/plans-circulation-industrielle/`
- `/secteurs/`
- `/methodologie/`
- `/a-propos/`
- `/ressources/`
- `/ressources/organiser-allees-entrepot/`
- `/ressources/signaletique-site-industriel/`
- `/ressources/separer-flux-pietons-engins/`
- `/ressources/prix-marquage-au-sol-industriel-maroc/`
- `/faq/`
- `/contact/`
- `/mentions-legales/`
- `/confidentialite/`

## Constats, preuves et actions

| ID | Priorité | Sujet / preuve | Correction ou action | Statut |
|---|---|---|---|---|
| SEO-00 | P0 | Le rapport Ubersuggest fourni le 1er janvier 2027 signale un HTTP 404 sur les 17 URL canoniques, y compris `/`. Le build produit `dist/<route>/index.html` (`scripts/prerender.mjs`), alors que `wrangler.jsonc` configurait `html_handling: "none"`. La documentation Cloudflare confirme que ce mode ne résout pas `/dossier/` vers `/dossier/index.html`, ce qui correspond aux URL canoniques du site. | Passage à `html_handling: "auto-trailing-slash"` pour activer la résolution native des pages prérendues en dossier. Le Worker continue de normaliser les URL sans slash en interne ; aucune URL canonique ni règle de redirection n’est changée. | CORRECTION APPLIQUÉE SUR `seo/audit` ; build, déploiement et vérification HTTP en production encore requis. |
| SEO-01 | P1 | `public/robots.txt` avait des groupes explicites OAI-SearchBot et PerplexityBot, mais pas Claude-SearchBot. | Ajout d'un groupe explicite `Claude-SearchBot` avec `Allow: /` et `Disallow: /api/`. | CORRIGÉ dans cette branche ; commit dédié. |
| SEO-02 | P1 | `src/data/routes.ts`, `src/data/seo-meta.ts` et `public/sitemap.xml` contiennent chacun les 17 routes attendues. | Conserver l'alignement ; exécuter `npm run test:seo` et vérifier les URL en HTTP 200/indexables avant clôture. | EN ATTENTE de tests d'exécution. |
| SEO-03 | P1 | `scripts/prerender.mjs` génère le HTML des routes avec title, description, robots et canonical ; il génère aussi `404.html` avec noindex et sans canonical. Le build CI #4 a réussi. | Confirmer sur le site publié que le HTML livré aux robots contient les contenus, H1, liens et balises attendus. | BUILD CI RÉUSSI ; vérification HTTP de production en attente. |
| SEO-04 | P1 | `worker/index.ts` ajoute `X-Robots-Tag: noindex, nofollow` aux hôtes workers.dev non retenus ; les réponses de prévisualisation doivent rester non indexables. | Tester les URL de preview et les réponses de production ; confirmer qu'aucun header noindex involontaire ne touche le domaine canonique. | EN ATTENTE : aucun test HTTP. |
| SEO-05 | P1 | `worker/index.ts` centralise HTTPS et les hôtes secondaires ; `wrangler.jsonc` déclare les domaines de production. | Tester les variantes HTTP, www et workers.dev, y compris le nombre de sauts et la conservation des chemins. | EN ATTENTE : aucun test HTTP. |
| SEO-06 | P1 | `public/_redirects` ne contient aucune redirection. `worker/index.ts` renvoie 410 sur l'ancien préfixe anglais `/resources/`. Le responsable a confirmé le principe de traitement des URL historiques. | Conserver les URL canoniques. Pour chaque ancienne URL réellement observée : 301 uniquement vers un équivalent pertinent ; conserver 404/410 sans équivalent. L'implémentation reste suspendue à l'export GSC des URL historiques et à la validation de la table source → destination. | EN ATTENTE : règle métier confirmée ; inventaire GSC manquant. |
| SEO-07 | P1 | `scripts/test-internal-links.mjs` et le script `test:links:production` existent dans `package.json`. | Exécuter le contrôle interne local et contre le domaine public ; corriger les liens cassés et chaînes de redirection après obtention des résultats. | EN ATTENTE : scripts non exécutés. |
| SEO-08 | P1 | Le formulaire utilise un Worker, Turnstile et Resend ; README et `worker/index.ts`. | Tester le parcours réel sur mobile et desktop, sans contourner Turnstile ; confirmer la réception par le destinataire métier. | BLOQUÉ sans test réel autorisé et accès au système de réception. |
| SEO-09 | P2 | Les 17 entrées de `ROUTE_META` définissent title, description et H1 ; les canonicals sont dérivés des routes. | Vérifier les H1 réellement rendus, les doublons inter-pages, les longueurs, les images et les liens internes dans le HTML compilé. | EN ATTENTE : tests automatisés et inspection navigateur non exécutés. |
| SEO-10 | P2 | `src/lib/structured-data.ts` produit Organization, WebSite, WebPage, Service sur les pages de service et BreadcrumbList selon les routes. | Valider les propriétés et la cohérence avec les informations visibles/réelles. Ne pas ajouter LocalBusiness avant confirmation de toutes les données et du statut d'établissement. | EN ATTENTE : validation métier et test de résultats enrichis. |
| SEO-11 | P2 | `src/data/company.ts` centralise adresse, téléphone, e-mail, année de création et identifiants juridiques. Le responsable a confirmé les informations métier/légales actuellement utilisées. | Conserver les valeurs existantes ; effectuer encore le contrôle de cohérence documentaire entre code, mentions légales et justificatifs/profils officiels. Ne pas extrapoler ni ajouter de nouvelles données. | CONFIRMATION DU RESPONSABLE REÇUE ; vérification documentaire indépendante non réalisée. |
| SEO-12 | P2 | `index.html` déclare `lang="fr-MA"`. Aucun hreflang n'est nécessaire pour le site français seul. | Garder l'absence de hreflang tant qu'aucune version linguistique alternative n'existe. | CONFORME au code source ; contrôle du rendu en attente. |
| SEO-13 | P2 | `public/_headers` et `worker/index.ts` définissent CSP et en-têtes de sécurité. | Vérifier les en-têtes réellement servis et les erreurs CSP en navigateur ; ne pas assouplir la politique sans diagnostic. | EN ATTENTE : contrôle HTTP/navigateur. |
| SEO-14 | P2 | `package.json` prévoit lint, build, tests SEO, liens, navigation mobile et conversion. | Conserver les résultats CI et compléter par un contrôle HTTP via le runtime Cloudflare puis sur le domaine public. | CI #4 RÉUSSIE pour lint, tests, build, liens locaux et QA visuelle ; runtime Cloudflare et production non vérifiés. |
| SEO-15 | P2 | Aucun rapport Lighthouse exploitable n'a été obtenu. | Mesurer Lighthouse mobile/desktop et PageSpeed Insights sur les URL stratégiques ; enregistrer LCP, INP, CLS et TBT local. | BLOQUÉ : accès navigateur/mesure réelle indisponible. |
| SEO-16 | P2 | Aucun texte commercial n'a été réécrit pendant cet audit. Certaines données d'identité et de présentation sont déclaratives dans `src/data/company.ts`. | Soumettre toute réécriture éditoriale et toute affirmation métier au responsable avant publication. | EN ATTENTE d'approbation métier. |
| SEO-17 | P0 | La CI #4 utilise `vite preview` pour les tests visuels ; ce serveur ne reproduit pas le routage Cloudflare Workers Static Assets. | Ajouter/faire un test HTTP via `wrangler dev` ou équivalent pour les 17 routes, un chemin inconnu (404), les headers et les variantes slash/no-slash. | À FAIRE avant de considérer SEO-00 clos ; aucun déploiement. |

## Robots IA

Dans `public/robots.txt` :
- OAI-SearchBot : autorisé explicitement.
- PerplexityBot : autorisé explicitement.
- Claude-SearchBot : autorisé explicitement par cette branche.
- GPTBot, ClaudeBot et Google-Extended : règles existantes conservées sans changement, conformément à la consigne.
- Les chemins `/api/` restent exclus pour ces groupes.

Ces directives sont des règles de crawl, pas une garantie d'indexation ou de citation. Les permissions effectives doivent être contrôlées sur le fichier servi en production.

## Changements réalisés dans cette branche

1. `public/robots.txt` : ajout explicite du groupe Claude-SearchBot. Aucun changement des règles GPTBot, ClaudeBot ou Google-Extended.
2. `wrangler.jsonc` : correction de `html_handling` pour résoudre les pages prérendues `dossier/index.html`.
3. `scripts/test-seo.mjs` : test de non-régression adapté au mode Cloudflare attendu.
4. Ce rapport et le document d’actions manuelles sont ajoutés sous `docs/seo/`.

Aucune modification du framework, du routage applicatif, du mode de rendu React, des URL, des secrets, du domaine ou des outils de suivi. La configuration versionnée de résolution HTML des Cloudflare Static Assets a été corrigée dans cette branche ; aucun déploiement Cloudflare n’a été déclenché. Le responsable a confirmé les données métier/légales actuellement présentes et le principe de traitement des anciennes URL ; cela ne remplace pas les contrôles documentaires ni l'export des anciennes URL depuis Search Console.

## Mesures avant / après

| Mesure | Avant | Après |
|---|---|---|
| Routes déclarées / sitemap / metadata | 17 / 17 / 17 dans le code source | Inchangé ; aucun changement de route |
| Claude-SearchBot dans robots.txt | Groupe explicite absent | Groupe explicite présent dans la branche |
| Résolution des 17 routes prérendues | `html_handling: none`, incompatible avec les dossiers `index.html` | `auto-trailing-slash` configuré dans la branche ; CI statique réussie, runtime Cloudflare et statut HTTP réel à confirmer |
| GPTBot / ClaudeBot / Google-Extended | Allow / inchangé | Inchangé |
| Build / lint / tests SEO / liens / QA visuelle | Non exécutés au premier audit | CI #4 réussie ; le runtime Cloudflare et la production restent à vérifier |
| HTTP 200, canonicals, redirects et headers | Non mesurés | Non mesurés |
| Lighthouse mobile / desktop | Non mesuré | Non mesuré |

## Critères de clôture

La tâche n'est pas déclarée terminée tant que le build, lint, tests SEO, contrôle des liens internes, vérification HTTP de toutes les routes et tests Lighthouse n'ont pas été exécutés et analysés. Les données métier et les textes nécessitant validation restent en attente. La PR ne doit pas être fusionnée ni déployée avant revue et approbation.

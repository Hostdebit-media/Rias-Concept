# Audit complet du site RIAS Concept

## Référence avant intervention

- Branche initiale : `main` ; état Git propre.
- Commit initial : `f7039494626018d98c0f5bc43e00ed13221e66a6` (`feat: enhance UI with editorial layout and SEO assets`).
- Branche de travail : `codex/rias-premium-refinement`.
- Technologies lues dans le dépôt : React 19, TypeScript, Vite 8, Tailwind CSS 4, Express 4 et Cloudflare Workers Static Assets.
- Dépendances absentes à l’ouverture : les commandes `lint` et `build` échouaient car `tsc` et `vite` n’étaient pas installés. L’installation en ligne est restée bloquée sans sortie; l’installation hors ligne a confirmé que le cache ne contient pas `@google/genai`.
- Images réellement présentes : 6 WebP locales, environ 917 Ko au total. Les données les identifient explicitement comme illustrations.

## Architecture observée

Le routeur est une petite SPA React dans `src/App.tsx`, alimentée par les routes et contenus de `src/data/site.ts`. `Layout.tsx` porte l’en-tête, la navigation responsive, le pied de page et le consentement de mesure d’audience. Les composants partagés comprennent le formulaire, le simulateur et l’image optimisée. Le SEO est mis à jour côté navigateur dans `src/lib/seo.ts`.

Le projet possède deux voies serveur distinctes : `server.ts` (Express, utilisé en développement et comme option Node) et `worker/index.ts` (cible Cloudflare configurée par `wrangler.jsonc`). Le formulaire appelle `/api/contact`; les secrets de livraison Resend ou webhook ne sont pas dans le dépôt.

## Inventaire des routes réelles

| Route | Page / fonction | État initial | Traitement de cette refonte |
|---|---|---|---|
| `/` | Accueil, expertises, méthode, simulateur, contact, FAQ et ressources | Page éditoriale déjà riche; CTA principal mettait l’exploration des services en avant; H1 visible distinct de la donnée SEO | CTA projet mis en premier, texte d’introduction harmonisé et H1 SEO aligné avec le H1 affiché; barre de progression sans rendu React à chaque frame |
| `/expertises/` | Vue d’ensemble des trois services | Hero sombre et cartes éditoriales | Traitement visuel partagé des héros de pages |
| `/marquage-au-sol-industriel/` | Détail marquage au sol | Page service, FAQ, solutions et CTA | Héros partagé; contenu et parcours conservés |
| `/signaletique-industrielle/` | Détail signalétique | Page service, FAQ, solutions et CTA | Héros partagé; contenu et parcours conservés |
| `/plans-circulation-industrielle/` | Détail plans et flux | Page service, FAQ, solutions et CTA | Héros partagé; contenu et parcours conservés |
| `/secteurs/` | Environnements professionnels ciblés | Grille de secteurs et précision sur les références | Héros partagé; pas de témoignage ou référence ajouté |
| `/methodologie/` | Processus en quatre étapes | Étapes détaillées et CTA | Héros partagé; contenu conservé |
| `/a-propos/` | Présentation et faits d’entreprise | Informations issues des données de l’entreprise | Héros partagé; aucun fait nouveau ajouté |
| `/ressources/` | Guides ouverts dans une fenêtre | Guides locaux, dialogue avec fermeture Échap | Héros partagé; guides conservés |
| `/faq/` | Questions groupées en accordéons | Accordéons accessibles et CTA | Héros partagé; contenu conservé |
| `/contact/` | Coordonnées vérifiées et formulaire | Formulaire avec validation, consentement, honeypot et repli direct | Héros partagé; formulaire et règles de livraison conservés |
| `/mentions-legales/` | Informations légales | Champs inconnus signalés explicitement | Contenu conservé, informations manquantes toujours à confirmer |
| `/confidentialite/` | Traitement des demandes et droits | Durée, prestataire mail et formalités à confirmer | Contenu conservé; aucune conformité juridique revendiquée |
| Route inconnue | Page de repli 404 de la SPA | Le fallback SPA pouvait renvoyer le document d’accueil en HTTP 200 | Worker local modifié pour convertir un fallback HTML inconnu en vraie réponse 404 avec `X-Robots-Tag` |

## Parcours et ressources

- Menu de bureau et menu mobile partagent les mêmes destinations; le menu mobile ferme sur Échap et rend le focus au bouton.
- Les CTA de service conduisent au formulaire; le simulateur peut préremplir le service et le message.
- Le formulaire n’affiche un succès qu’avec une réponse JSON positive confirmant `accepted: true`.
- `public/_redirects` contient 44 règles. Elles ont été conservées.
- `public/sitemap.xml` contient les 13 routes canoniques.
- `public/robots.txt`, `public/_headers`, les métadonnées et les images locales sont présents.

## Points de vigilance documentés

1. L’interface est une SPA sans pré-rendu par URL : les balises par page arrivent après JavaScript et les aperçus sociaux peuvent voir les valeurs initiales de `index.html`.
2. Une route 404 produite côté Worker peut afficher le composant React de 404 après exécution JavaScript, mais l’audit visuel automatisé n’a pas pu être fait ici.
3. `wrangler.jsonc` cible `rias-concept`; les rapports historiques parlent aussi de `rias.hdmd.workers.dev`. Aucun déploiement n’a été tenté.
4. Le formulaire, les clés de livraison et l’envoi réel ne sont pas testés contre un fournisseur externe.
5. Les valeurs de conservation des données, identifiants IF/TP et formalités CNDP restent à confirmer par le responsable.

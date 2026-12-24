# Audit SEO maître — RIAS Concept

**État :** audit du code et corrections locales, branche `codex/rias-premium-refinement`
**Date :** 2026-12-24
**Domaine de travail configuré :** `https://rias.hdmd.workers.dev` (à confirmer par le responsable)

## Synthèse

Le projet possède 13 routes canoniques, un sitemap cohérent avec celles-ci, 44 redirections historiques, des métadonnées centralisées et des pages de service distinctes. Les principaux défauts démontrés étaient le shell HTML unique pour toutes les URL (métadonnées secondaires dépendantes du JavaScript), le chevauchement du mot-clé primaire entre l’accueil et le service marquage, et un `areaServed` Schema.org plus large que la zone commerciale décrite.

Corrections locales : le Worker réécrit le titre, description, canonical et les tags sociaux dans la réponse HTML des 13 routes; le mot-clé primaire d’accueil est maintenant « organisation visuelle industrielle Maroc »; `areaServed` de l’organisation et des services indique Casablanca-Settat; la page contact porte le type `ContactPage`.

## Matrice des 13 routes

| URL | État actuel | Problème / risque | Priorité | Correction réalisée | Résultat vérifiable |
|---|---|---|---|---|---|
| `/` | Métas de l’accueil dans le shell; page riche et CTA visibles | Ciblage primaire identique à la page marquage | P2 | Mot-clé primaire élargi à l’organisation visuelle | Valeur source modifiée; navigateur non disponible |
| `/expertises/` | Hub des trois services | Intention large, risque de recouvrement modéré | P3 | Gardé comme hub de découverte | Title/H1/description distincts dans `ROUTE_META` |
| `/marquage-au-sol-industriel/` | Page de service détaillée | Métas initiales du shell pour partageurs sans JS | P1 | Métas route-specific via Worker | Vérification Worker distante non exécutée |
| `/signaletique-industrielle/` | Page de service dédiée | Même limite de rendu initial | P1 | Métas route-specific via Worker | Vérification Worker distante non exécutée |
| `/plans-circulation-industrielle/` | Page de service dédiée | Même limite de rendu initial | P1 | Métas route-specific via Worker | Vérification Worker distante non exécutée |
| `/secteurs/` | Hub secteurs réels | Contenu large; aucun chiffre/référence inventé | P3 | Métas route-specific via Worker | Source route présente |
| `/methodologie/` | Processus en quatre étapes | Pas de preuve externe de résultats | P3 | Métas route-specific via Worker | Source route présente |
| `/a-propos/` | Identité et faits entreprise | Domaine à confirmer | P2 | Métas route-specific via Worker | Valeurs documentées, pas d’appel Search Console |
| `/ressources/` | Trois guides métier locaux | Chaque article est un panneau modal, pas une URL indexable | P2 | Pas de fausses routes Articles ajoutées; opportunité documentée | Contenu visible dans source, publication éditoriale à planifier |
| `/faq/` | FAQ visible et accordéons | Résultats enrichis FAQ non garantis; contenu existe | P3 | Pas de `FAQPage` artificiel | Source vérifiée; validation visuelle non faite |
| `/contact/` | Coordonnées et formulaire | Données légales/traitement non entièrement confirmées | P1 | Métas Worker; Schema `ContactPage` | Aucun envoi réel effectué |
| `/mentions-legales/` | Page présente et indexable | IF/TP manquants | P1 | Aucune valeur inventée | À fournir par le responsable |
| `/confidentialite/` | Page présente | Conservation, prestataire mail et formalités CNDP à confirmer | P1 | Aucune affirmation de conformité ajoutée | À valider par responsable/juriste |

## Contrôles transverses

- Routes, titles, descriptions, H1, images locales et sitemap : inspection statique du code.
- Canonical : généré côté React; désormais reconfiguré par le Worker dans le premier HTML. Domaine configuré inchangé, à confirmer avant bascule.
- Robots : `robots.txt` autorise l’exploration et référence le sitemap. Le Worker ajoute déjà `X-Robots-Tag: noindex, nofollow` aux routes inconnues qui reçoivent le shell SPA.
- Redirections : 44 règles conservées. Pas de test HTTP effectif depuis cet environnement.
- Données structurées : Organization, WebSite, BreadcrumbList, Service; ContactPage ajouté. Les valeurs locales restent à vérifier par le propriétaire.
- Images : six illustrations WebP locales et textes ALT explicites; aucun visuel n’est présenté comme chantier client.
- Accessibilité et responsive : rapports précédents lus; aucun navigateur automatisé n’était disponible pour cette passe.

## Sources et limites

Google indique que le rendu JavaScript est traité dans une file séparée et conseille le rendu serveur/statique quand possible; le Worker répond à cette limite sans migration de framework. Voir [JavaScript SEO Basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics). Les SERP marocaines consultées montrent des pages dédiées au marquage de site industriel/logistique et aux plans de circulation, sans fournir de volumes fiables : [BALSOL](https://balsol.ma/marquage-au-sol/), [Signalisation du Maroc](https://signalisation.ma/plan-de-circulation/). Aucun accès Search Console, Business Profile, Keyword Planner ou outil de mesure de trafic n’a été utilisé.

## Décisions

- **SEO IMPLEMENTATION : PARTIAL** — les corrections de code sont faites localement; build et réponse Cloudflare non vérifiés.
- **GITHUB DELIVERY : PUSHED** — branche distante vérifiée sur le commit de livraison SEO (SHA communiqué dans le bilan).
- **PRODUCTION READINESS : CONDITIONAL GO** — après build, validation HTTP, confirmation domaine et revue légale.

# Refonte du hero homepage — Industrial Excellence

Date : 28 décembre 2026  
Dépôt : `Hostdebit-media/Rias-Concept`  
Branche : `codex/homepage-hero-industrial-excellence`

## Direction validée
- Direction artistique : Industrial Excellence.
- Composition : dark, bleu nuit et accents orange RIAS.
- Intention : montrer un site logistique en activité, des circulations lisibles, un cheminement piéton et des repères de sécurité visibles.
- Le visuel généré pour cette proposition est une illustration conceptuelle, jamais une preuve de chantier ou une référence client RIAS.

## Audit du hero avant modification
- Le composant homepage utilisait une image générique d'installation industrielle via `/images/hero-industrial-facility.webp`.
- Le hero possédait déjà un traitement sombre, des dégradés, des CTA suivis en analytics et une variante visuelle mobile.
- La promesse descriptive était pertinente, mais le bénéfice commercial pouvait être plus concret et mieux hiérarchisé.
- L'audit SEO homepage du 27 décembre confirme que la page d'accueil doit rester propriétaire de l'intention « organisation visuelle industrielle Maroc » et expliciter le diagnostic des flux.

## Changements de contenu
- Le repère géographique est devenu « Organisation visuelle industrielle · Maroc ».
- Le H1 conserve le sujet principal « Organisation visuelle des sites industriels » et exprime le lien avec les flux.
- La promesse met en avant l'organisation des espaces, la fluidité des circulations et la sécurité opérationnelle.
- Le paragraphe explicatif relie explicitement diagnostic des flux, plans de circulation, marquage au sol et signalétique.
- Le CTA secondaire devient « Découvrir nos expertises ».
- Les identifiants d'événements analytics, les ancres, le CTA devis, le téléphone et WhatsApp sont préservés.

## Asset visuel intégré
- Fichier : `public/images/hero-industrial-excellence.webp`
- Format : WebP, 400 × 225 px, environ 8 KB.
- Le même fichier est utilisé sur desktop et mobile pour éviter toute référence vers une variante absente.
- Visuel conceptuel généré ; il ne constitue pas une preuve de chantier RIAS.
- Une version source haute définition et des variantes 640/960/1376 px pourront remplacer cet asset léger avant une future optimisation fine du responsive.

## Validation à exécuter avant merge
- `npm run test:seo`
- `npm run test:commercial`
- `npm run build`
- Vérifier le rendu desktop, tablette et mobile, les recadrages, la lisibilité du H1 et le contraste des CTA.
- Vérifier le HTML pré-rendu et l'absence de régression des événements `hero_devis` et `hero_solutions`.

## Statut
Asset WebP intégré dans le dépôt et référencé par le hero. Les contrôles CI doivent être confirmés sur le commit final et le rendu preview doit être vérifié avant fusion et déploiement production.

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

## Asset visuel — action requise
La nouvelle image conceptuelle a été générée pour cette direction. Elle n'est pas encore commitée dans `public/images/` : le connecteur GitHub disponible ici permet les modifications de fichiers texte, mais pas le transfert direct du binaire image généré. **Ne pas remplacer l'image de production par un chemin de fichier absent.**

Asset cible à intégrer après transfert du binaire :
- `public/images/hero-industrial-excellence.webp`
- Variantes responsive recommandées : `hero-industrial-excellence-640.webp` et `hero-industrial-excellence-960.webp`.
- Après intégration, mettre à jour les deux références d'image desktop/mobile et leurs dimensions dans `src/App.tsx`.
- Garder une illustration explicitement présentée comme conceptuelle ; ne pas laisser entendre qu'il s'agit d'un site client RIAS.

## Validation à exécuter avant merge
- `npm run test:seo`
- `npm run test:commercial`
- `npm run build`
- Vérifier le rendu desktop, tablette et mobile, les recadrages, la lisibilité du H1 et le contraste des CTA.
- Vérifier le HTML pré-rendu et l'absence de régression des événements `hero_devis` et `hero_solutions`.

## Statut
Contenu et hiérarchie du hero adaptés dans la branche de travail. Le remplacement du visuel et les tests locaux restent bloquants avant fusion. Aucun merge ni déploiement Cloudflare n'est effectué.

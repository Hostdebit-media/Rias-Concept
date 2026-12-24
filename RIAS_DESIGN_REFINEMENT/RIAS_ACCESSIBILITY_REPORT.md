# Rapport accessibilité

## Contrôles dans le code

- Langue document : français (`lang="fr"`), lien de saut vers le contenu et `main` focalisable.
- Navigation mobile : bouton nommé avec `aria-expanded`/`aria-controls`; Échap ferme le panneau et rend le focus au déclencheur.
- Navigation bureau : état courant annoncé; liens du sous-menu restent des ancres clavier ordinaires.
- Formulaire : labels reliés, champs obligatoires identifiés, erreurs décrites, résumé d’erreur focalisé et région de statut.
- Accordéons : boutons avec `aria-expanded` et `aria-controls`; panneaux associés par `aria-labelledby`.
- Fenêtre des guides : focus placé dans la fenêtre, boucle Tab/Shift+Tab, fermeture Échap et restitution du focus au bouton d’ouverture.
- Images : dimensions, alt descriptifs et légende qui identifie les visuels d’illustration.
- Focus : contour global visible; préférence `prefers-reduced-motion` coupe animation, transition et défilement fluide.
- 404 Worker : `X-Robots-Tag` ne remplace pas la page visible et ne prétend pas être une correction d’accessibilité.

## Ajustements effectués

1. Retrait des rôles `menu`/`menuitem` non nécessaires sur une navigation par liens.
2. Restitution du focus au bouton mobile lors de la fermeture par Échap.
3. Ajout de `aria-current="page"` sur les liens actifs du menu mobile et du déclencheur d’expertises.
4. Respect de `ROUTE_META.indexable` dans les métadonnées robots.
5. Ajout du cycle de focus clavier à la fenêtre modale des guides.

## Vérifications non réalisables dans cet environnement

Pas de navigateur ni de lecteur d’écran disponible via les outils exposés. Les contrastes ont été relus à partir des couleurs source mais n’ont pas été calculés sur chaque texte; zoom 200 %, clavier complet, taille de cible, VoiceOver/NVDA, axe/Lighthouse et viewport mobile n’ont pas été exécutés. Le statut est donc « revue statique », pas « certification WCAG 2.2 AA ».

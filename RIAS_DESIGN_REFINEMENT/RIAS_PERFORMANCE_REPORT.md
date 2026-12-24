# Rapport performance

## Ressources locales mesurées

Les six images WebP dans `public/images/` totalisent 917 358 octets (environ 896 KiB). Dimensions encodées : une image 1376 × 768 et cinq images 1200 × 670. Le composant d’image fixe `width`/`height`, utilise `loading="lazy"` par défaut et réserve `fetchPriority="high"` aux visuels prioritaires.

| Image | Octets |
|---|---:|
| organisation-industrielle-entrepot-maroc.webp | 259 622 |
| signaletique-industrielle-usine-maroc.webp | 146 688 |
| marquage-au-sol-industriel-entrepot-maroc.webp | 125 370 |
| etude-organisation-flux-industriels.webp | 128 250 |
| cheminement-pieton-zone-industrielle.webp | 160 602 |
| plan-circulation-entrepot-logistique.webp | 96 826 |

## Ajustements

- La progression du scroll de l’accueil met à jour une référence DOM dans `requestAnimationFrame` au lieu de provoquer un rendu React à chaque trame.
- Le style ajoute des tokens de grille et d’espacement réutilisables; aucun package d’animation ou de design n’a été ajouté.
- `@google/genai` était déclaré mais aucune référence de code ne l’utilisait; la dépendance et la clé Gemini factice correspondante ont été retirées.
- Les images WebP, la police Manrope/DM Sans existante et les en-têtes sécurité restent en place.

## Mesures non disponibles

`vite build` n’a pas pu être exécuté car les dépendances sont absentes. L’installation en ligne a été interrompue après attente sans sortie; `npm install --offline` a échoué `ENOTCACHED` pour `@google/genai`. Aucun résultat dist, Lighthouse, Core Web Vitals, compression servie ou mesure navigateur ne peut être déclaré. Le dossier `dist` n’a pas été généré par cette intervention.

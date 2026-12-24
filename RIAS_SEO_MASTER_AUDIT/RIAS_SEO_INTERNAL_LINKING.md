# Maillage interne

## Parcours recommandé et constaté dans le code

Accueil → Expertises → pages des trois services → Contact. Les pages services renvoient à des expertises complémentaires et à la méthodologie; l’en-tête et le pied de page donnent un accès global. La FAQ et les ressources dirigent vers le contact ou le service associé. Cette architecture rend les piliers commerciaux atteignables sans ajouter de niveaux de navigation.

## Règles éditoriales

- Depuis un guide sur les allées, lien contextuel vers marquage au sol.
- Depuis un guide sur panneaux/consignes, lien vers signalétique.
- Depuis un guide sur flux piétons-engins, lien vers plans de circulation.
- Depuis chaque page de service, CTA contextuel vers contact et liens vers services connexes utiles.
- Ancres descriptives naturelles; éviter de répéter exactement le même mot-clé cible dans chaque lien.
- Ne pas créer une URL pour un article modal sans contenu unique, navigation accessible, métas et stratégie canonique propres.

## Vérification

Les routes cibles existent dans `ROUTE_META` et les trois services ont `relatedRoutes` dans `src/data/site.ts`. Le contrôle des liens dans un navigateur et sur le site déployé n’a pas pu être exécuté. Routes inconnues et anciens chemins restent couverts par 44 redirects, non retestés au HTTP.

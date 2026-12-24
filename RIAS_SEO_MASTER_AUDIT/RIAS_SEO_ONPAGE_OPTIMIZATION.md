# Optimisation on-page

## Changements effectués

- `src/data/site.ts` : cible principale de l’accueil modifiée de « marquage au sol industriel Maroc » à « organisation visuelle industrielle Maroc » pour distinguer la page pilier marquage.
- `worker/index.ts` : les titles, descriptions, canonicals, Open Graph et Twitter Cards sont appliqués au HTML initial de chaque route connue.
- `src/lib/seo.ts` : zone desservie Schema.org limitée à Casablanca-Settat; `ContactPage` ajoutée à la page contact.

## Contrôles de contenu

- Les 13 routes ont un title, une description, un H1 et des champs d’intention propres dans `ROUTE_META`.
- Les trois services ont des bénéfices et usages différents, avec liens vers services associés et contact.
- Six images locales WebP sont déclarées avec tailles intrinsèques, ALT et légende « illustration visuelle ».
- Le contenu ne présente pas ces illustrations comme des réalisations; aucun témoignage, note, client ou certification ajouté.
- Le title de l’accueil est une promesse/catégorie générale; page marquage cible explicitement la requête transactionnelle.

## Points nécessitant revue métier

- Confirmer que les descriptions de service reflètent bien les prestations actuellement vendues.
- Vérifier les données légales et coordonnées affichées à partir des documents de l’entreprise.
- Enrichir uniquement les guides dont le propriétaire peut valider les conseils techniques et la portée locale.
- Mesurer ultérieurement les requêtes et pages dans Search Console; ne pas déduire un volume de la présence d’un concurrent.

Pas de nombre optimal garanti de caractères de title ou description : la priorité retenue est l’exactitude, la distinction et l’alignement avec le contenu visible.

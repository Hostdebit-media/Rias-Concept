# Données structurées

## Types en place / évalués

| Type | Usage | Décision |
|---|---|---|
| `Organization` | Identité d’entreprise, adresse et contact déjà affichés | Gardé; `areaServed` réduit à Casablanca-Settat |
| `WebSite` | Nom, URL, langue et publisher | Gardé |
| `BreadcrumbList` | Routes non-home | Gardé; chemin aligné sur la hiérarchie visuelle |
| `Service` | Trois pages de service | Gardé; aire desservie alignée avec la zone déclarée |
| `ContactPage` | Page contact, entité principale = Organization | Ajouté |
| `FAQPage` | FAQ visible | Non ajouté : aucun besoin d’affirmer un résultat enrichi et pas de test de validité/rich results |
| `Article` | Guides dans un panneau de ressources | Non ajouté : guides sans URL/metadata d’article indépendantes |
| `LocalBusiness` | Établissement local | Non ajouté dans cette passe; adresse est connue mais type d’activité/présence ouverte au public doit être confirmé |
| `Review` / `AggregateRating` | Aucun avis vérifiable dans le projet | Interdit sans preuve |

Le JSON-LD est injecté par `src/lib/seo.ts` côté client; Worker injecte les métadonnées textuelles mais pas le graphe. Google documente la prise en charge du JSON-LD généré en JavaScript; d’autres crawlers peuvent ne pas le traiter. Si un test met en évidence une limite, ajouter le graphe au Worker ou générer le HTML statiquement, sans maintenir des faits divergents. [Google JavaScript SEO Basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

## Contrôle de cohérence

- Nom, legalName, contact et adresse sont pris des données déjà présentes dans le site.
- `areaServed` a été corrigé de pays entier à Casablanca-Settat.
- Aucune certification, référence, note, prix, horaire ou implantation inventée.
- L’exactitude des données d’entreprise et des conditions de couverture reste à confirmer par RIAS.
- Validation avec Rich Results Test / Schema Markup Validator non exécutée faute de build et d’URL de staging autorisée.

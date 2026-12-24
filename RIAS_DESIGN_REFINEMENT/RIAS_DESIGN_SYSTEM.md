# Système visuel RIAS Concept

## Principes

Le système garde l’identité industrielle éditoriale du site : composition architecturale, contrastes francs, repères de grille et détails cuivre. Il privilégie une lecture calme et des éléments fonctionnels plutôt que des effets décoratifs.

## Tokens globaux (`src/index.css`)

| Token | Valeur / usage |
|---|---|
| `--rias-midnight` | `#142737`, surfaces sombres et texte principal |
| `--rias-terracotta` | `#A64A1D`, accent, lien et CTA |
| `--rias-copper` | `#D98148`, accent clair et focus |
| `--rias-warm-white` | `#F7F6F1`, fond principal |
| `--rias-mineral-grey` | `#EEECE5`, fond secondaire |
| `--rias-paper-pure` | `#FFFEFA`, surface de carte |
| `--rias-dark` | `#111820`, texte sur fond clair |
| `--rias-muted` | `#58656E`, texte secondaire |
| `--rias-line` | bordure marine à 14 % |
| `--rias-content` | `80rem`, largeur maximale de contenu |
| `--rias-gutter` | `clamp(1.25rem, 4vw, 2.5rem)`, marge responsive |
| `--rias-section-space` | `clamp(4rem, 7vw, 7rem)`, rythme vertical |
| `--rias-radius-sm/md/lg` | `0.25rem / 0.75rem / 1rem` |
| `--rias-shadow-menu` | ombre de menu discrète |
| `--rias-ease`, `--rias-duration` | courbe `cubic-bezier(0.22, 1, 0.36, 1)` et 280 ms |

## Typographie et layout

- Titres : Manrope; texte : DM Sans; sérifs italiques seulement pour les accents éditoriaux déjà présents.
- `.rias-container` applique la largeur et le gutter partagés.
- `.rias-section` applique le rythme vertical fluide.
- `.rias-eyebrow` fournit le repère horizontal d’introduction.
- `.rias-page-hero` unifie les héros intérieurs sur fond marine avec un motif architectural très léger.
- `.rias-card` fournit une surface de carte et une interaction discrète. Les cartes ne doivent pas toutes recevoir un mouvement si cela nuit à la densité ou au tactile.

## Composants et variantes

- `Layout` : navigation principale, menu mobile, footer et choix de consentement.
- `OptimizedImage` : dimensions intrinsèques, chargement prioritaire configurable, alt et légende.
- `ContactForm` : champs, erreurs, confirmation, indisponibilité et canaux directs.
- `Simulator` : choix métier, synthèse indicative et transfert au formulaire.
- `Breadcrumb`, `AccordionList`, `ClosingCTA` : motifs partagés entre routes.

Les boutons principaux utilisent le terracotta sur fond clair ou cuivre sur marine. Les liens secondaires gardent une bordure ou une forme textuelle. Les états de focus restent visibles et les animations se désactivent avec `prefers-reduced-motion`.

## Responsive

Le site utilise les breakpoints Tailwind, des grilles 12 colonnes sur les pages de service et des largeurs fluides sur les titres. Les gouttières globales sont définies en token; certaines classes utilitaires historiques restent explicites pour préserver le rendu connu. Une validation réelle par viewport reste à faire avec navigateur.

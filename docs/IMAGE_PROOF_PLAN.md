# RIAS Concept — plan d’imagerie de preuve réelle

> Statut au 2 janvier 2027 : **plan documenté, aucun remplacement appliqué**.
> Les visuels actuels restent des illustrations neutres approuvées et signalées
> comme telles (`isIllustration: true`, mentions « Illustration… »).
> Aucune photographie de chantier RIAS n’est publiée sans autorisation écrite
> du client concerné et validation par le propriétaire du site.

## Principe

La crédibilité industrielle ne se décrète pas par des visuels générés :
elle se prouve par des images réelles, autorisées et relues. Tant qu’une
photographie réelle autorisée n’est pas disponible pour un emplacement,
on conserve l’illustration neutre actuelle avec sa mention visible — jamais
l’inverse (une illustration présentée comme un chantier réel).

## Liste de prises de vue prioritaires

| Priorité | Emplacement | Vue recherchée | Ce qu’elle doit prouver |
|---|---|---|---|
| 1 | Hero accueil + OG | Allée réelle avec marquage frais, cheminement piéton séparé, perspective large | Le résultat est concret et lisible |
| 2 | Marquage (hero service + showcase) | Gros plan de lignes nettes après application ; détail de bord de ligne / préparation du support | Qualité d’exécution et préparation |
| 3 | Signalétique (hero + showcase) | Panneaux posés en français (et arabe si validé par le site), détails de fixation | Lisibilité réelle, pas une maquette |
| 4 | Plans de circulation | Revue de plan sur site avec les équipes (sans identifiants), ou plan annoté anonymisé produit par RIAS | La méthode part du terrain |
| 5 | Méthodologie | Relevé / prise de cotes, contrôle de lisibilité après pose | Diagnostic et vérification |
| 6 | Avant / après (optionnel) | Même angle, marquage effacé puis repris — uniquement avec accord explicite pour les deux états | Transformation mesurable |

Chaque prise doit éviter, sauf autorisation spécifique et explicite :

- logos, plaques, noms de sites ou identifiants client lisibles ;
- visages en gros plan reconnaissables (préférer des plans d’ensemble ou de dos) ;
- texte anglais ou fictif ; tout texte visible doit être du français/arabe réel du site autorisé ;
- badges, certifications ou résultats non attestés.

## Flux de validation avant publication

1. **Capture** — photographie originale haute résolution (orientation paysage 16:9 privilégiée), métadonnées d’identification du site conservées hors dépôt public.
2. **Autorisation** — accord écrit du client pour les usages web éditorial et réseaux (OG), archivé hors dépôt public ; sans cet accord, l’image reste en illustration neutre.
3. **Revue visuelle** — contrôle à 100 % selon la grille de `docs/RIAS_HOMEPAGE_IMAGE_REVIEW.md` : texte lisible, marques, identifiants, cohérence FR/AR, absence de promesse implicite.
4. **Intégration technique** — mêmes emplacements ou nouveaux chemins documentés ; variantes WebP `-640` / `-960` / pleine largeur ; mise à jour de `width`/`height`, `alt`, `caption` dans `src/data/site.ts`, de `ogImage` dans `src/data/seo-meta.ts` et de `public/image-sitemap.xml`.
5. **Bascule du statut** — `isIllustration` ne passe à `false` (et la mention « Illustration… » ne disparaît) que pour les visuels réels autorisés, un par un.
6. **Contrôles** — `npm run build`, suites `test:seo` / `test:structured-data`, puis QA visuelle (`scripts/qa-visual.mjs`) sur mobile et desktop.

## Filet de sécurité transitoire

Si aucune photographie autorisée n’est disponible à court terme, conserver les
illustrations neutres déjà approuvées (aucun texte anglais, aucun site fictif) :

- hero : `organisation-industrielle-entrepot-maroc.webp`
- marquage : `marquage-au-sol-industriel-voies-pietons-engins.webp`, `marquage-au-sol-industriel-entrepot-maroc.webp`
- signalétique : `signaletique-industrielle-francaise-maroc.webp`, `signaletique-industrielle-panneaux-securite.webp`
- plans : `plan-circulation-industriel-16x9.webp`, `plan-circulation-industriel-flux-pietons-engins.webp`
- flux piétons : `guide-separer-flux-pietons-engins-maroc.webp`
- diagnostic : `diagnostic-flux-site-industriel.webp`

Point de vigilance ouvert : le petit marquage « INDUSTRIAL ENG » sur le gilet
orange de `etude-organisation-flux-industriels.webp` (peu lisible) — à recadrer,
retoucher ou remplacer si ce visuel est régénéré ou mis en avant.

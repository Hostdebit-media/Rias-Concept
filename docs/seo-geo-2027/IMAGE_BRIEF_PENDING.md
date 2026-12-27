# RIAS Concept — brief de remplacement des visuels non conformes

> Statut au 27 décembre 2026 : **en attente**. Décision propriétaire : ne pas substituer par des SVG ; régénérer des visuels photoréalistes neutres. La génération OpenCode a échoué faute de solde (« Your balance is empty ») et aucun fichier partiel n’a été créé.

## Actifs concernés

| Fichier actuel | Problème constaté | Utilisation |
|---|---|---|
| `public/images/signaletique-industrielle-usine-maroc.webp` (+ `-640`, `-960`) | Panneaux anglais : « SAFETY FIRST », « MANDATORY PPE », « EMERGENCY EXIT », « FORKLIFT TRAFFIC » | Accueil (carte service), `/signaletique-industrielle/`, guide signalétique, OG associés |
| `public/images/cheminement-pieton-zone-industrielle.webp` (+ `-640`, `-960`) | Panneaux anglais : « ROBOTIC ASSEMBLY », « QC STATION », « RACK 04 » | `/secteurs/` |
| `public/images/plan-circulation-entrepot-logistique.webp` (+ `-640`, `-960`) | Titre anglais « CASABLANCA INDUSTRIAL HUB - TRAFFIC FLOW PLAN - PHASE 1 » et zone « AIN SEBAA » suggérant un site client fictif | Carte service plans, guides, `/ressources/`, OG associés |

Les visuels `organisation-industrielle-entrepot-maroc.webp`, `marquage-au-sol-industriel-entrepot-maroc.webp` et `etude-organisation-flux-industriels.webp` sont conservés (revue du 27 décembre 2026). À vérifier lors d’une prochaine revue : le petit marquage « INDUSTRIAL ENG » visible sur la chaussette de sécurité orange de `etude-organisation-flux-industriels.webp` ; il est peu lisible mais devra être supprimé si ce visuel est régénéré ou repris.

## Direction visuelle

- Photoréaliste, éditorial B2B, ambiance industrielle marocaine neutre.
- **Aucun texte lisible** : ni anglais, ni français, ni arabe, ni chiffres, ni panneaux nominatifs, ni logo, ni marque, ni identifiant de site ou de client. Les panneaux peuvent porter uniquement des pictogrammes universels (casque, protection oculaire, flèche, chariot).
- Pas de gros plan de visage identifiable ; pas de mise en scène suggérant un chantier RIAS réel sans autorisation.
- Conserver la mention « Illustration visuelle — … » et `isIllustration: true` dans `src/data/site.ts`.

## Prompts de génération (à relancer après recharge ou via un autre outil)

### 1. Signalétique industrielle

> Photorealistic editorial photograph inside a modern generic industrial warehouse in Morocco. A clean concrete column displays simple color-coded industrial safety and directional sign panels with ONLY universal pictograms (helmet, eye protection, exit arrow, forklift symbol) and NO text, NO letters, NO words, NO logos, NO English. Yellow floor markings delineate pedestrian paths and vehicle lanes in the background, neutral pallet racks, soft natural daylight from high windows, realistic materials, calm professional B2B atmosphere. Strictly no readable writing anywhere, no people faces close-up, no brand names, no client identifiers. Wide 16:9 composition, sharp, high detail.

### 2. Cheminements piétons / zones industrielles

> Photorealistic editorial photograph inside a generic clean industrial production hall in Morocco. A wide central aisle with a yellow-marked pedestrian walkway clearly separated from a vehicle lane, organized workstations and neat storage racks on both sides, neutral architectural setting, natural daylight, realistic concrete floor, subtle safety yellow and blue floor lines, no readable writing, NO text, NO letters, NO words, NO logos, NO English signs, no brand or client identifiers, no close-up faces. Wide 16:9 composition, sharp architectural photography.

### 3. Plan de circulation

> Photorealistic overhead desk photograph showing a large printed industrial site circulation plan with abstract colored blocks, lanes, arrows and a legend made of geometric shapes ONLY, with NO readable text, NO letters, NO words, NO English headers, NO city maps or real client identifiers. A laptop displaying a similar abstract floor-plan diagram, ruler, pens and measuring tape on a neutral engineering desk, soft office daylight, warm neutral tones, professional B2B consulting atmosphere. Wide 16:9 composition, sharp, high detail.

## Intégration après validation visuelle

1. Vérifier chaque image générée à 100 % (aucun texte lisible, aucune marque, aucun faux site client).
2. Remplacer les fichiers aux **mêmes chemins** et générer les variantes `-640.webp` et `-960.webp` ; conserver `1200×670` pour les trois cartes service (ou mettre à jour `width`/`height` dans `src/data/site.ts` et `scripts/prerender.mjs` pour les OG).
3. Mettre à jour `alt`, `caption` et, si nécessaire, `ogImage` dans `src/data/site.ts` et `src/data/seo-meta.ts`.
4. Mettre à jour `docs/RIAS_HOMEPAGE_IMAGE_REVIEW.md` avec la date et le résultat de la revue.
5. Rejouer `npm run build` et le QA visuel (`scripts/qa-visual.mjs` + audit images).

## Alternative recommandée si disponible

Photographies réelles de chantiers RIAS avec **autorisation écrite du client** et validation du site représenté. Dans ce cas, retirer la mention « illustration » et `isIllustration` pour les seuls visuels autorisés, et documenter l’autorisation hors dépôt public.

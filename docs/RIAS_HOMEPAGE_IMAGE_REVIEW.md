# RIAS Concept — homepage visual asset review

This review covers the image assets currently used in the homepage hero and service cards. All of these visuals must retain their existing illustration disclaimer; they are not evidence of completed RIAS client projects.

| Asset | Homepage use | Visual text review | Action |
|---|---|---|---|
| `organisation-industrielle-entrepot-maroc.webp` | Hero | No clearly readable English signage identified; visible distant signage appears French/Arabic. | Keep with the visible illustration caption. |
| `marquage-au-sol-industriel-entrepot-maroc.webp` | Marquage au sol service card | No English signage identified; visible signs appear Arabic. | Keep with the illustration disclaimer. |
| `signaletique-industrielle-usine-maroc.webp` | Signalétique service card | **English signage is prominent**, including “SAFETY FIRST”, “MANDATORY PPE”, “EMERGENCY EXIT” and “FORKLIFT TRAFFIC”. | **Replace this asset before publication** with a French/Arabic-neutral visual or a real approved RIAS photograph. |
| `plan-circulation-entrepot-logistique.webp` | Plans de circulation service card | **English title and fictitious site label** are legible: “CASABLANCA INDUSTRIAL HUB - TRAFFIC FLOW PLAN - PHASE 1” and “ZONE INDUSTRIELLE AÏN SEBAÂ” (the right-hand sheet is partly French). | **Replace this asset before publication** with a neutral French/Arabic visual or a real approved RIAS photograph without client/site identifiers. |

No client project, client identity, certification, testimonial or performance claim is inferred from these illustrative images.

## Extended review (publication set, 27 December 2026)

`public/images/cheminement-pieton-zone-industrielle.webp` (used on `/secteurs/`, not on the homepage) also shows English signage: “ZONE 3 ROBOTIC ASSEMBLY”, “QC STATION” and “RACK 04”. **Replacement is required**; it is tracked with the assets above in `docs/seo-geo-2027/IMAGE_BRIEF_PENDING.md`. No replacement has been applied yet: the regeneration is on hold pending image-generation capacity and owner validation.

## Résolution — 2 janvier 2027

Les trois visuels signalés ont été remplacés par des actifs déjà présents dans le dépôt et relus visuellement (aucun texte anglais ni site fictif), puis les fichiers signalés ont été supprimés de `public/images/` :

| Ancien actif (supprimé) | Remplacement | Usages mis à jour |
|---|---|---|
| `signaletique-industrielle-usine-maroc.webp` (« SAFETY FIRST », « MANDATORY PPE »…) | `signaletique-industrielle-francaise-maroc.webp` (panneaux en français) | Carte service accueil (déjà), showcase secondaire `/signaletique-industrielle/`, OG de la page, `image-sitemap.xml` |
| `plan-circulation-entrepot-logistique.webp` (« CASABLANCA INDUSTRIAL HUB – TRAFFIC FLOW PLAN », « AÏN SEBAA ») | `plan-circulation-industriel-16x9.webp` (plan abstrait sans texte) | Carte service accueil (déjà), showcase secondaire `/plans-circulation-industrielle/`, OG de la page, `image-sitemap.xml` |
| `cheminement-pieton-zone-industrielle.webp` (« ZONE 3 ROBOTIC ASSEMBLY », « QC STATION ») | `guide-separer-flux-pietons-engins-maroc.webp` (cheminement piéton protégé, sans texte) | Section méthodologie, OG `/secteurs/`, `image-sitemap.xml` |

Tous les remplacements conservent `isIllustration: true` et une mention « Illustration… » visible ; aucun ne constitue une preuve de chantier RIAS. Point de vigilance inchangé : le petit marquage « INDUSTRIAL ENG » sur le gilet orange de `etude-organisation-flux-industriels.webp` (peu lisible) reste à traiter si ce visuel est régénéré — voir le plan d’imagerie réelle dans `docs/IMAGE_PROOF_PLAN.md`.

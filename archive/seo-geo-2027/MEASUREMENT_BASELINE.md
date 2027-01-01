# RIAS Concept — baseline de mesure SEO / GEO (Jours 1–15)

> Statut au 27 décembre 2026 : **modèles prêts, collecte non exécutée**. La collecte nécessite l’accès propriétaire à Google Search Console, Google Keyword Planner et Bing Webmaster Tools. Aucune valeur n’est préremplie pour éviter d’inventer des volumes ou des positions.

## 1. Search Console — baseline 16 mois

1. Confirmer la propriété de domaine `riasconcept.sarl` (ou vérifier la propriété existante) et soumettre `https://riasconcept.sarl/sitemap.xml`.
2. Exporter Performances → Requêtes et Pages, pays Maroc, 16 derniers mois, onglets Web + Discover séparés.
3. Enregistrer l’export brut dans `archive/seo-geo-2027/measurement/raw/` (hors dépôt public si nécessaire) et reporter la synthèse dans `templates/gsc-baseline-template.csv`.
4. Relever l’état d’indexation (Pages → Indexées / Non indexées, canonicals, sitemap).

## 2. Keyword Planner — Maroc, français et arabe séparément

- Exporter les idées de mots-clés pour le Maroc, langue française, puis langue arabe, avec période et réseau indiqués.
- Reporter fourchettes basses/hautes, concurrence et enchères sans modifier les libellés.
- Ne jamais convertir une fourchette en volume exact ni présenter les hypothèses de `keyword-clusters.csv` comme mesurées.

## 3. Bing Webmaster Tools — AI Performance

- Vérifier l’éligibilité de la propriété et l’accès au rapport AI Performance.
- Noter la date d’accès, les requêtes/pages cités et les citations attribuées à `riasconcept.sarl`.

## 4. GEO — 20 prompts

- Exécuter `archive/seo-geo-2027/geo-prompts.md` sur les plateformes disponibles, avec le même pays (Maroc), la même langue (français) et une date de collecte unique.
- Consigner chaque réponse dans `templates/geo-prompt-results-template.csv` et archiver captures/preuves dans `measurement/evidence/`.
- Ne pas extrapoler un échantillon de 20 prompts en part de marché.

## 5. KPI à suivre

Utiliser `templates/kpi-baseline-template.csv` pour impressions, clics, CTR, position moyenne, couverture d’indexation, conversions qualifiées par service et source. Aucun objectif chiffré n’est fixé avant la baseline.

## Modèles fournis

- `templates/gsc-baseline-template.csv`
- `templates/keyword-planner-template.csv`
- `templates/geo-prompt-results-template.csv`
- `templates/kpi-baseline-template.csv`

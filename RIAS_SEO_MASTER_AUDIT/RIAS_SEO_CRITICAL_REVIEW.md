# Revue critique SEO indépendante

## P1 — à résoudre avant de considérer le site prêt

1. **Métadonnées initialement identiques** : les pages secondaires partageaient le shell `index.html`; maintenant corrigé dans `worker/index.ts` par HTMLRewriter. Il reste à vérifier sur une réponse HTTP réelle et sur le déploiement ciblé.
2. **Canonical/domaines** : `SITE_URL`, `index.html`, sitemap et robots ciblent `rias.hdmd.workers.dev`; le domaine définitif est non confirmé. Ne pas remplacer avant validation du propriétaire.
3. **Informations légales** : IF/TP absents; durée de conservation, prestataire email et formalités CNDP à confirmer dans la confidentialité. Ce sont des faits, pas des optimisations de rédaction.
4. **Validation des métadonnées SSR** : le Worker contient un miroir de `ROUTE_META`; une évolution future doit garder les deux tables synchronisées. Aucun test runtime n’a pu être exécuté ici.

## P2 — améliorations importantes

- L’accueil et marquage au sol se recoupaient sur le mot-clé primaire; le ciblage d’accueil est maintenant « organisation visuelle industrielle Maroc ».
- `areaServed: Country Maroc` dépassait la zone indiquée par l’entreprise; limité à l’aire confirmée Casablanca-Settat pour Organization et Service.
- La page ressources affiche des guides sans URL indépendantes. Ils peuvent renforcer l’autorité thématique, mais leur transformation en pages n’est justifiée que si le contenu est substantiel, maintenu et doté d’URL propres.
- Le chargement du Worker pour toutes les requêtes est nécessaire actuellement pour réécrire toutes les pages et conserver la gestion SPA/404. Il peut ajouter un passage Worker aux assets; une optimisation selective exige de revoir la gestion des routes inconnues et les redirections, puis de mesurer.
- Le changement des métadonnées via `ROUTE_META` reste nécessaire aux navigations internes SPA; HTMLRewriter couvre la réponse initiale, pas les changements sans navigation réseau.

## P3 — prudence et limites

- Les `priority` et `changefreq` du sitemap ne prouvent pas une fréquence de crawl; ne pas les présenter comme gain SEO mesuré.
- Les SERP observées révèlent l’intention générale mais pas la demande, le volume, la difficulté ou le taux de conversion.
- Aucun score Lighthouse, CWV réel, indexation Google, classement ou trafic n’est mesuré.
- Les descriptions sont des extraits éditoriaux; Google peut choisir un autre snippet.
- Ne pas ajouter `Review`, `AggregateRating`, certifications, références ou villes sans preuves vérifiées.

## Auto-critique finale

Les corrections Worker sont une amélioration technique plausible, mais l’absence de build et de test HTTP signifie qu’elles ne sont pas certifiées. La duplication de métadonnées dans le Worker demeure une dette à réduire lors d’une future architecture de génération statique. Les textes métier restent crédibles et prudents, mais la qualité éditoriale ne peut être jugée uniquement par le code sans validation métier. Les points P1 dépendant du responsable restent ouverts.

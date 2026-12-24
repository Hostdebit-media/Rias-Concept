# Préparation de production (audit seulement)

## Décision : CONDITIONAL GO

Le code SEO est préparé localement mais la production n’est pas validée et aucun déploiement n’a été tenté. Lever les conditions suivantes avant production :

1. Installer les dépendances depuis un réseau/cache fiable, exécuter lint/build et corriger les erreurs.
2. Tester le Worker avec Wrangler local, vérifier chaque route, title/description/canonical brut, HTML unknown 404, toutes les 44 redirections, fichiers statiques et cache.
3. Confirmer le domaine canonique avec le responsable; aligner `VITE_SITE_URL`, HTML, sitemap, robots et Worker si la décision change.
4. Valider les champs légaux manquants et les informations de traitement; obtenir revue juridique de la politique avant de prétendre à la conformité.
5. Vérifier le formulaire sans envoyer une demande réelle (simulation locale/mocks) et préserver les secrets hors du dépôt.
6. Après autorisation distincte, déployer dans l’environnement demandé et inspecter l’HTML servi, logs et API. Cet audit ne donne pas autorisation de déployer.
7. Utiliser Search Console / GBP seulement avec accès autorisé, soumettre sitemap et établir la baseline d’indexation/CWV.

## Risques restants

- Le miroir `SEO_META` Worker peut diverger de `ROUTE_META`.
- Le JSON-LD reste client-side; pas de test moteur.
- Les facts d’entreprise et déclarations de zone doivent être confirmés.
- Dépendances et code Worker non compilés dans l’environnement courant.

## Informations attendues du responsable

- Domaine canonique officiel.
- Validation des données d’identité / coordonnées et couverture.
- IF / TP.
- Durées et finalités de conservation, fournisseur réel d’envoi, flux transfrontières éventuels et formalités CNDP applicables.
- Existence et accès du profil Google Business Profile / Search Console.

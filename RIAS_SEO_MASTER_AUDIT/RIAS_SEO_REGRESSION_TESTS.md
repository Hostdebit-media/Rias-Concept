# Tests de régression SEO

## Résultats réellement exécutés

| Contrôle | Résultat | Preuve / limite |
|---|---|---|
| Branche / dépôt | PASS local | branche `codex/rias-premium-refinement`; remote `Hostdebit-media/Rias-Concept` |
| État avant audit | PASS | arbre propre, HEAD `7330250` |
| Route map et sitemap | PASS statique | 13 routes déclarées; sitemap présent avec les 13 URL canoniques |
| Redirections | PASS au comptage seulement | 44 règles présentes; cibles et HTTP non testés |
| Images | PASS statique partiel | 6 images WebP connues; ALT/dimensions dans data; accès réseau non testé |
| Métadonnées route | PASS statique | champs centralisés; table Worker ajoutée manuellement |
| Diff whitespace | À exécuter après modifications | `git diff --check` |
| TypeScript / lint | NON EXÉCUTÉ | `tsc` absent et installation bloquée hors ligne par `ENOTCACHED` |
| Vite build | NON EXÉCUTÉ | Vite absent; aucune prétention de build réussi |
| Wrangler / Worker | NON EXÉCUTÉ | CLI/dépendances indisponibles; Worker non déployé |
| HTTP 13 routes | NON EXÉCUTÉ | DNS/site non joignable depuis l’environnement d’exécution |
| 44 redirects / 404 | NON EXÉCUTÉ | tests HTTP non disponibles |
| Assets / cache / headers | NON EXÉCUTÉ | mesure runtime absente |
| Formulaire | NON SOUMIS | aucun email réel; lecture du code seulement |
| Lighthouse / responsive | NON EXÉCUTÉ | navigateur non disponible |

## Commandes

Le dépôt n’a pas de lockfile et `node_modules` était absent. Tentative de build/lint antérieure a échoué car `vite` et `tsc` n’étaient pas installés; l’installation offline a renvoyé `ENOTCACHED`. Ne pas traiter ces échecs comme des tests réussis. Aucun déploiement ou appel à l’endpoint de production n’a été lancé.

## À relancer avec dépendances accessibles

`npm install` selon la politique de verrouillage du projet, puis `npm run lint`, `npm run build`, tests Wrangler local sur 13 routes, 44 redirections, 404 inconnue, headers/assets et parcours formulaire sans envoyer de demande réelle.

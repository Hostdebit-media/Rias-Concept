# Rapport de régression fonctionnelle

## Vérification statique des parcours

| Parcours | Présence dans le code | Résultat de cette session |
|---|---|---|
| 13 routes canoniques | `ROUTE_META` et `switch` dans `App.tsx` | Inventoriées; navigation navigateur non lancée |
| Aliases et redirections | `ROUTE_ALIASES` et `public/_redirects` (44 règles) | Fichiers inspectés; règles conservées |
| Menu partagé | `Layout.tsx`, menu responsive | Modifs ARIA/focus relues; interaction navigateur non testée |
| CTA accueil | Ancres `#contact-accueil` et `#expertises` | Libellés/priorité ajustés; navigation non automatisée |
| Simulateur → formulaire | état `contactPrefill` et callback | Code conservé; test d’interface non exécuté |
| Formulaire → API | `POST /api/contact` JSON | Contrat client/Worker/Express relu; soumission réelle non faite |
| Échec sans fournisseur | repli `mailto:`, téléphone, WhatsApp | Coordonnées existantes conservées; aucun succès local simulé |
| SEO par route | `applySEO` | H1 home synchronisé; Open Graph/Twitter enrichis; navigateur non lancé |
| Ressources/FAQ | modal guide et accordéons | Code conservé; interactions non exécutées |
| Fichiers statiques | sitemap, robots, images, headers, redirects | Comptage statique; réponses HTTP non testées |

## Worker Cloudflare

`worker/index.ts` garde l’API `/api/contact`, les limites de taille, la validation, le honeypot, le rate limit, la livraison Resend/webhook, les headers et le HTTPS. Les routes HTML inconnues qui retombent sur le shell SPA doivent maintenant renvoyer 404 et `X-Robots-Tag: noindex, nofollow`. `wrangler.jsonc` fait passer les requêtes par le Worker pour permettre ce contrôle, puis le Worker délègue les fichiers et redirections à `env.ASSETS`.

Cette modification locale n’a été ni déployée ni testée avec Wrangler/Cloudflare. Il faut vérifier sur staging que les 44 redirections restent servies par Static Assets et que les ressources restent cacheables.

## État de test

- Script de contrôle statique exécuté : 13 routes cohérentes entre données, switch, allowlist Worker et sitemap; 13 titres et descriptions uniques; 44 règles de redirection; références d’images présentes.
- `git diff --check` : réussi.
- `npm run lint` : échec de prérequis, `tsc: command not found`.
- `npm run build` : échec de prérequis, `vite: command not found`.
- `npm install --offline` : échec `ENOTCACHED`, dépendance absente du cache npm.
- Pas de tests unitaires ou de navigateur définis dans `package.json`.
- Aucun déploiement, envoi réel, DNS, secret ou compte Cloudflare touché.

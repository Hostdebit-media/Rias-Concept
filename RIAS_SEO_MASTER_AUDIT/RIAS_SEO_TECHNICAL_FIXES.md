# Correctifs SEO techniques

## Réalisés localement

1. Ajout d’une table SEO par route dans le Worker.
2. Transformation HTML via `HTMLRewriter` pour title, description, canonical, OG title/description/URL/image et Twitter title/description/image.
3. Les redirections existantes et la délégation `ASSETS.fetch` restent intactes. Les assets non HTML ne sont pas réécrits.
4. La détection Worker existante de fallback HTML 200 vers une route inconnue garde son statut 404 et son en-tête `X-Robots-Tag`.
5. `areaServed` structuré corrigé; ContactPage ajouté.

Google peut indexer le HTML rendu JavaScript, mais un pré-rendu reste utile aux robots et partageurs sans exécution JS. La solution Worker est cohérente avec l’architecture déjà Worker-first et évite dépendance/architecture SSR supplémentaire. Références : [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [Cloudflare HTMLRewriter/Static Assets](https://developers.cloudflare.com/workers/static-assets/).

## État des composants

- **Canonical** : présent dans `index.html`, React le met à jour, Worker le remplace dans l’HTML initial. Domaine workers.dev maintenu car seul domaine explicite dans le dépôt.
- **Robots** : `public/robots.txt` autorise l’exploration et référence le sitemap. Les 13 routes restent indexables selon `ROUTE_META`; les inconnues reçoivent un vrai 404 et `X-Robots-Tag`.
- **Sitemap** : 13 routes canoniques; conforme à la liste statique route. `priority`/`changefreq` ne sont pas utilisés comme mesure d’impact.
- **Redirections** : 44 règles conservées. Pas de résultat HTTP réel accessible.
- **HTTPS/HSTS/headers** : HTTPS redirection et headers gérés dans le Worker/`_headers`; configuration lue, non testée au réseau.
- **API** : `/api/contact` reste routé au Worker. Pas de requête soumise.
- **Rendu** : contenu principal nécessite encore React; seul l’en-tête SEO est rendu dans la réponse initiale. C’est une amélioration partielle, pas du SSR de contenu.

## Risques de maintenance

- `SEO_META` du Worker est un miroir de `ROUTE_META`; garder les deux à jour. La validation de synchronisation doit être automatisée quand le pipeline Node est disponible.
- Si un autre domaine devient canonique, modifier ensemble `VITE_SITE_URL`, Worker, `index.html`, sitemap, robots et redirections, après confirmation et test.
- `run_worker_first: ["/*"]` traite aussi les fichiers statiques par le Worker. Les assets sont toujours délégués au binding; une sélection de routes ne doit être envisagée qu’après test des routes inconnues et redirects. Cloudflare documente les motifs sélectifs, mais le comportement propre au projet n’a pas été mesuré : [routing Static Assets](https://developers.cloudflare.com/workers/static-assets/binding/).

## Non exécuté

Build Vite, TypeScript, Wrangler, vérification du HTML final, Lighthouse, tests HTTP des redirects et 404 : dépendances absentes / installation hors ligne déjà bloquée par `ENOTCACHED`. Aucune modification de production ou déploiement.

# Performance et accessibilité SEO

## Éléments vérifiés dans le dépôt

- Six illustrations WebP locales; tailles intrinsèques enregistrées dans `IMAGES`.
- Composant `OptimizedImage` lazy-load les images non prioritaires; héros déclaré prioritaire. Contrôle réseau des requêtes non disponible.
- Polices Manrope et DM Sans chargées via Google Fonts dans `index.html` avec preconnect; impact réel sur LCP/CLS non mesuré.
- Worker sert les assets via Static Assets, mais `run_worker_first: ["/*"]` ajoute le Worker au chemin de toutes les requêtes. La réécriture HTML ne concerne que le document des routes connues; les fichiers non HTML sont passés sans transformation.
- Rapports précédents décrivent focus clavier, menu mobile, formulaire labellisé et `prefers-reduced-motion`; audit visuel complet non exécuté cette fois.

## Statut de mesure

Lighthouse, PageSpeed Insights, CrUX, LCP, INP, CLS, tailles transférées et score d’accessibilité ne sont pas mesurés dans cette passe. Aucun score cible n’est déclaré comme résultat. Après déploiement autorisé sur l’environnement voulu, mesurer la page d’accueil, les trois pages services et contact sur mobile et desktop, puis utiliser Search Console CWV si propriété disponible.

## Actions de validation

- Confirmer compression, cache, priorité des images et absence de lazy-load sur le LCP.
- Contrôler les polices chargées, CSS bloquant et poids JS Vite.
- Tester clavier, focus visible, zoom, reflow, formulaires et lecteurs d’écran.
- Comparer les résultats avant/après du même environnement et du même profil.

Sources techniques : [Core Web Vitals](https://web.dev/articles/vitals), [Cloudflare Static Assets](https://developers.cloudflare.com/workers/static-assets/).

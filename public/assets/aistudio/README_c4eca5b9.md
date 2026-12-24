# RIAS Concept — Site HTML + pack images SEO

## Contenu
- `index.html` : landing page HTML autonome côté structure, styles et scripts intégrés.
- `images/` : images WebP locales, nommées avec les thèmes SEO et leurs variantes responsive.
- `SEO-STRATEGIE-RECHERCHE.md` : synthèse de recherche concurrentielle et stratégie sémantique.
- `SEO-MOTS-CLES.csv` : clusters de requêtes et intentions.
- `SEO-IMAGES-MANIFEST.csv` : fichiers d’images et textes ALT.
- `robots.txt` et `sitemap.xml` : fichiers de départ avec domaine provisoire.

## Prévisualiser
Ouvrir `index.html` dans un navigateur, ou lancer un serveur local depuis ce dossier :

```bash
python3 -m http.server 8080
```
Puis ouvrir `http://localhost:8080`.

## Avant publication
1. Remplacer `https://www.votre-domaine.ma/` par le domaine officiel dans canonical, OG, Twitter, JSON-LD, `robots.txt` et `sitemap.xml`.
2. Vérifier que le domaine sert `index.html` à la racine et que le dossier `images/` est publié à côté.
3. Connecter le formulaire à un endpoint sécurisé (actuellement démonstration uniquement).
4. Remplacer progressivement les illustrations générées par des photos réelles de chantiers RIAS autorisées.
5. Configurer Google Search Console et envoyer le sitemap.

## À propos des images
Les visuels fournis sont des illustrations générées par IA et optimisées en WebP ; ils ne doivent pas être présentés comme des réalisations ou des références clients de RIAS Concept.

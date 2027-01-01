# Audit transversal SEO / GEO — RIAS Concept
**Date :** 28 décembre 2026  
**Dépôt audité :** `Hostdebit-media/Rias-Concept`  
**Commit de référence :** `671a47a4769510f4fc26b4a9bbb1e93e634c90ac`  
**Périmètre :** inspection statique du dépôt, des routes, métadonnées, sitemap, robots, redirections, rendu pré-généré, données structurées et fichiers de découverte IA.

## Synthèse

Le socle technique SEO est cohérent et déjà substantiel. Le dépôt déclare 17 routes canoniques, 17 titres et 17 descriptions SEO, et le sitemap contient 17 URL. Les tests automatisés vérifient l'alignement routes/métadonnées/sitemap, l'unicité des titres et H1, les limites de longueur, les groupes robots, les liens de `llms.txt` et les principaux marqueurs JSON-LD.

Les redirections historiques sont conservées (62 règles dans `public/_redirects`). Le script de pré-rendu génère les pages canoniques et une page 404 avec `noindex,nofollow`. Le robots.txt autorise les pages publiques aux agents explicitement listés et exclut `/api/` du crawl.

## Points validés dans le code

- Routes canoniques déclarées et métadonnées associées.
- Titles, descriptions et H1 uniques contrôlés par les tests SEO.
- Sitemap aligné sur les routes canoniques déclarées.
- Canonical, robots, Open Graph, Twitter Cards et JSON-LD injectés au pré-rendu.
- Graphe structuré avec Organization, WebSite, WebPage, BreadcrumbList, Service, AboutPage, ContactPage et contenus éditoriaux selon les routes.
- Fichier robots.txt avec accès public explicite aux principaux crawlers de recherche et assistants IA.
- Fichier llms.txt présent et relié depuis le HTML d'accueil.
- Redirections 301 historiques et normalisation des URLs avec slash final.
- Mesure d'audience GTM conditionnée au consentement dans le code d'analytics.

## Corrections réalisées dans cette étape

### 1. Couverture géographique trop large dans JSON-LD

**Constat :** le texte de l'entreprise déclare une zone prioritaire « Casablanca-Settat et régions voisines, Maroc », mais les graphes Organization, ContactPoint et Service comportaient aussi une valeur de couverture « Maroc » / `MA`. Cette représentation pouvait laisser entendre une disponibilité nationale uniforme, plus large que la zone explicitement déclarée.

**Correction :** les trois propriétés `areaServed` utilisent désormais la valeur centralisée `COMPANY.serviceArea`. L'adresse du siège conserve naturellement `addressCountry: MA`; cela ne constitue pas une déclaration de couverture commerciale nationale.

### 2. Résumé IA uniquement en anglais

**Constat :** le site et ses contenus sont principalement en français (`fr-MA`), alors que `public/llms.txt` était rédigé en anglais.

**Correction :** réécriture du résumé en français, alignement sur le périmètre d'intervention déclaré, liens vers les pages canoniques importantes et rappel que le fichier ne garantit ni indexation ni citation.

### 3. Régression désormais testée

Le test SEO vérifie que l'organisation, le point de contact et les prestations réutilisent la zone d'intervention centralisée, et qu'aucun schéma ne réintroduit une couverture nationale implicite via un objet Country Maroc.

## Points de vigilance non résolus par un audit du dépôt

1. **Search Console :** aucune donnée de clics, impressions, CTR, positions, requêtes ou état d'indexation n'est disponible dans le dépôt. La baseline GSC doit être exportée par le propriétaire.
2. **Bing Webmaster Tools :** la disponibilité et les données du rapport AI Performance ne sont pas accessibles depuis cet audit.
3. **GEO / réponses IA :** aucune réponse réelle datée de ChatGPT Search, Google AI Overviews / AI Mode, Gemini, Perplexity ou Copilot n'a été collectée. Aucun score de visibilité IA n'est donc attribué.
4. **Crawl public :** la configuration du dépôt a été inspectée, mais ce rapport ne remplace pas un crawl HTTP externe complet de chaque URL, ni les validations Rich Results / Schema Markup.
5. **Données d'entreprise :** l'exactitude de la zone d'intervention, des coordonnées, mentions légales et traitements de données doit être confirmée par RIAS.
6. **Robots IA :** GPTBot, CCBot et Bytespider sont explicitement autorisés. L'accès à l'entraînement ou à l'indexation par ces agents est une décision de diffusion distincte à confirmer par le propriétaire ; l'accès d'OAI-SearchBot et des agents de recherche ne doit pas être confondu avec l'autorisation d'entraînement.
7. **Confidentialité :** les durées de conservation des e-mails et l'inventaire exact des traceurs restent à confirmer dans les outils réellement configurés.

## Mesures prioritaires après publication

- Soumettre et contrôler le sitemap dans Google Search Console.
- Exporter 16 mois de performances par requête et par page, filtrés sur le Maroc.
- Vérifier les URL canoniques et les pages exclues dans le rapport d'indexation.
- Vérifier la propriété et l'éligibilité de Bing Webmaster Tools.
- Exécuter les 20 prompts GEO du dépôt à date fixe, langue française et localisation Maroc, en conservant les réponses et URL citées.
- Mesurer les demandes qualifiées par service, sans envoyer de données personnelles à l'analytics.

## Limites et méthode

Cet audit est une revue statique du code et des artefacts du dépôt à la date indiquée. Il ne prétend pas mesurer les classements, le volume de recherche, les backlinks, la couverture d'indexation réelle ou la fréquence de citation par les assistants IA. Les mots-clés du dépôt restent des hypothèses sémantiques tant qu'ils ne sont pas confrontés à des exports datés d'outils de mesure.

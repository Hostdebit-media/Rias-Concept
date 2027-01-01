# RIAS Concept — index maître SEO, GEO et visibilité 2027

> Point d'entrée officiel de la documentation SEO/GEO du dépôt. Ce document organise les références existantes, fixe leur rôle et indique le workflow à suivre. Il ne constitue pas une preuve de performance.

**Périmètre :** site RIAS Concept, marché marocain avec priorité Casablanca-Settat, recherche classique et moteurs de réponse IA.  
**Référentiel stratégique :** [STRATEGY.md](./STRATEGY.md)  
**Gouvernance obligatoire :** [GOVERNANCE.md](./GOVERNANCE.md)

## 1. Principes non négociables

1. Le code et les routes canoniques réellement présents dans le dépôt priment sur les propositions de rapports ou d'outils externes.
2. Une URL possède une intention principale. Toute nouvelle cible doit être contrôlée contre les clusters existants afin d'éviter cannibalisation et duplication.
3. Les mots-clés du plan sont des hypothèses sémantiques tant qu'un export daté d'un outil ne confirme pas leur demande, volume ou difficulté.
4. Ne jamais inventer des positions, volumes, impressions, clics, conversions, citations IA, clients, réalisations, certifications, délais, garanties ou résultats.
5. Les preuves de projets (photos, plans, études de cas et autorisations) seront intégrées à la page « Réalisations » à la fin du projet de création du site, après validation des éléments et droits. Leur absence ne bloque pas les optimisations fondées sur les informations vérifiées et le contenu existant.
6. Toute affirmation réglementaire doit être rattachée à une source primaire pertinente et distinguée des normes volontaires et bonnes pratiques.
7. Une mention de marque dans une réponse IA n'est pas une citation d'URL. Suivre ces deux indicateurs séparément.
8. Les modifications documentaires SEO/GEO ne déclenchent pas à elles seules une modification du site ni un déploiement.

## 2. Référentiel documentaire

| Ressource | Rôle | Quand l'utiliser |
|---|---|---|
| [STRATEGY.md](./STRATEGY.md) | Source de vérité pour le positionnement, les priorités, les intentions par page, le marché et les règles éditoriales. | Avant toute décision stratégique ou optimisation de page. |
| [keyword-clusters.csv](./keyword-clusters.csv) | Architecture des clusters, requêtes candidates, intentions, priorités et URLs cibles. | Avant de choisir ou modifier le ciblage d'une page. |
| [RIAS_SEO_GEO_MASTER_KEYWORD_TRACKER_2027.csv](./RIAS_SEO_GEO_MASTER_KEYWORD_TRACKER_2027.csv) | Registre de suivi des 100 mots-clés prioritaires et de leurs mesures SEO/GEO. | Lors de l'établissement d'une baseline et des revues périodiques. |
| [geo-prompts.md](./geo-prompts.md) | Protocole reproductible de 20 prompts pour les plateformes IA. | Pour chaque benchmark GEO. |
| [FINAL_COMPETITIVE_SEO_GEO_AUDIT_2026-12-28.md](./FINAL_COMPETITIVE_SEO_GEO_AUDIT_2026-12-28.md) | Photographie de l'audit concurrentiel et des opportunités observées au 28/12/2026. | Pour comprendre le contexte concurrentiel ; revalider les observations avant décision. |
| [editorial-calendar-2027.csv](./editorial-calendar-2027.csv) | Calendrier des contenus proposés. | Pour planifier les contenus après validation métier et éditoriale. |
| [page-audits/](./page-audits/) | Audits et décisions par URL. | Avant une intervention sur une page ; conserver l'historique. |
| [monthly-reports/](./monthly-reports/) | Rapports SEO mensuels et évolution des KPI. | À chaque clôture mensuelle. |
| [geo-benchmarks/](./geo-benchmarks/) | Réponses IA, preuves, captures et résultats par exécution. | Après chaque benchmark GEO. |
| [competitor-monitoring/](./competitor-monitoring/) | Veille concurrentielle datée et comparaisons successives. | Lors des revues trimestrielles. |

Les liens vers des dossiers sont des emplacements documentaires : si un dossier n'existe pas encore, le créer au moment du premier livrable qui l'utilise. Ne pas créer de fichiers vides pour simuler une mesure.

## 3. Ordre de priorité des sources

En cas de divergence, appliquer l'ordre suivant :

1. État vérifié du code, des routes, du contenu publié et de la configuration du site.
2. Informations métier confirmées par le propriétaire de RIAS Concept.
3. [STRATEGY.md](./STRATEGY.md) et décisions validées dans le dépôt.
4. Clusters et tracker SEO/GEO, en tenant compte de leur statut mesuré ou non mesuré.
5. Audits et benchmarks datés, avec leur périmètre et leurs limites.
6. Recommandations d'outils, hypothèses de mots-clés et propositions concurrentielles non validées.

Un rapport ancien ne remplace pas une vérification du code courant. Une donnée récente mais non sourcée ne devient pas automatiquement un fait.

## 4. Workflow obligatoire

### A. Avant toute optimisation
- Lire [GOVERNANCE.md](./GOVERNANCE.md) et [STRATEGY.md](./STRATEGY.md).
- Lire la ligne ou le cluster concerné dans `keyword-clusters.csv` et le tracker.
- Identifier l'URL propriétaire, le mot-clé principal, les intentions secondaires et le rôle de la page.
- Examiner le contenu, les métadonnées, le maillage et les routes réellement présents dans le dépôt.
- Vérifier le risque de cannibalisation, de duplication et de rupture de liens/redirects.
- Formuler un diagnostic avec preuves, niveau de confiance et limites.

### B. Pendant l'exécution
- Modifier le contenu et le code existants avant de proposer une nouvelle URL.
- Améliorer la réponse à l'intention, la clarté métier, les livrables, les FAQ utiles, les liens internes et la lisibilité par les moteurs.
- Préserver les informations vérifiées et le ton de marque.
- N'ajouter une donnée structurée que si elle décrit réellement le contenu visible et vérifié.
- Ne pas ajouter de répétitions artificielles de mots-clés, de pages locales quasi identiques ou de balisage sans valeur.
- Documenter les fichiers modifiés et la raison de chaque changement significatif.

### C. Validation avant fusion
- Exécuter les tests disponibles pertinents : build, tests SEO, routes, liens, redirections, données structurées et contrôles de contenu.
- Contrôler le rendu mobile et desktop lorsque la modification affecte l'interface.
- Vérifier les titres, descriptions, H1, canonicals, robots, sitemap, JSON-LD et liens internes affectés.
- Rapporter les commandes, résultats, échecs et contrôles non exécutés. Ne jamais déclarer un test réussi s'il n'a pas été exécuté.
- Faire relire les affirmations métier/réglementaires qui l'exigent.

### D. Fusion et déploiement
- Séparer explicitement les changements de documentation SEO/GEO des changements du site.
- Une opération documentaire seule ne nécessite ni build du site, ni fusion d'une modification applicative, ni déploiement Cloudflare.
- Pour une modification du site, obtenir une validation explicite du périmètre de fusion/déploiement, puis vérifier le commit, le déploiement et l'URL de production.
- Après déploiement, effectuer les contrôles de production adaptés et consigner les preuves.

### E. Mesure et amélioration
- Mettre à jour le tracker uniquement avec des données datées et sourcées.
- Conserver les anciennes valeurs et dates ; ne pas écraser l'historique par une valeur non comparable.
- Comparer des périodes, pays, langues, appareils et moteurs cohérents.
- Transformer les observations en actions priorisées, sans confondre corrélation et causalité.

## 5. Cadence de pilotage

| Cadence | Contrôle | Livrable |
|---|---|---|
| À chaque changement de page | Intention, cluster, cannibalisation, contenu, métadonnées, liens et tests | Audit de page / note de changement |
| Hebdomadaire au lancement, si données disponibles | Indexation, exclusions, erreurs de crawl et sitemap | Note courte de contrôle |
| Mensuelle | GSC, Bing, GA4 sans PII, tracker de mots-clés, conversions et benchmark GEO si exécuté | `monthly-reports/YYYY-MM.md` |
| Trimestrielle | Concurrents, nouvelles offres, preuves, backlinks et opportunités éditoriales | `competitor-monitoring/YYYY-QN.md` |
| Fin de projet de création du site | Collecte et validation des preuves réelles et autorisations | Page « Réalisations » et dossier de preuves |

Les données réelles GSC, Bing et GA4 sont des entrées de mesure lorsqu'elles deviennent disponibles ; elles ne sont pas un prérequis pour améliorer le contenu et le code d'un site neuf.

## 6. Mesure GEO : protocole minimal

Utiliser les prompts de [geo-prompts.md](./geo-prompts.md) avec un contexte stable : Maroc, français, date, plateforme et session documentées. Archiver les réponses exactes ou extraits probants, captures si disponibles, URL citées, concurrents et erreurs factuelles.

Indicateurs distincts :
- **Mention de marque** : RIAS Concept est-il explicitement nommé ?
- **Citation URL** : une page officielle RIAS pertinente est-elle citée ?
- **Exactitude** : services, identité et zone d'intervention sont-ils corrects ?
- **Position** : où RIAS apparaît-il dans la réponse ?
- **Concurrence** : quels acteurs sont cités et avec quelles preuves ?

Un échantillon de prompts est un benchmark directionnel, pas une part de marché IA représentative. Ne calculer aucun score avant d'avoir des exécutions archivées et comparables.

## 7. Historique et traçabilité

Chaque rapport doit indiquer au minimum :
- date de collecte et période couverte ;
- périmètre, marché, langue, plateforme et outils ;
- sources et liens de preuve ;
- méthode et limites ;
- constats séparés des hypothèses ;
- changements réalisés, fichiers et commit(s) ;
- tests exécutés et résultats ;
- actions restantes, responsable si connu et priorité.

Conserver les audits historiques. Créer un nouveau rapport daté plutôt que réécrire un ancien constat, sauf correction factuelle explicitement documentée.

## 8. Première prochaine action recommandée

Poursuivre l'optimisation page par page en commençant par les pages commerciales prioritaires, en appliquant le workflow de [GOVERNANCE.md](./GOVERNANCE.md). Le tracker reste un registre de mesure : ne renseigner les champs de performance qu'après collecte réelle.

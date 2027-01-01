# Gouvernance SEO/GEO — RIAS Concept

> Règles opérationnelles obligatoires pour toute contribution SEO, GEO, éditoriale ou technique liée à la visibilité organique de RIAS Concept.

## 1. Objectif et périmètre

Cette gouvernance garantit que les optimisations futures restent cohérentes avec la stratégie 2027, les URLs existantes, les clusters de mots-clés et les preuves disponibles. Elle couvre :
- SEO technique et éditorial ;
- architecture des intentions et maillage interne ;
- contenus commerciaux et ressources ;
- visibilité dans les moteurs de réponse IA (GEO / AI Search) ;
- mesure, reporting et veille concurrentielle ;
- préparation des changements, validation, fusion et déploiement.

Le fichier [MASTER_INDEX.md](./MASTER_INDEX.md) est le point d'entrée documentaire. [STRATEGY.md](./STRATEGY.md) demeure la référence stratégique.

## 2. Règles de vérité et de preuve

### 2.1 Ne rien inventer
Interdiction de fabriquer ou de présenter comme vérifiés :
- volumes de recherche, CPC, difficulté, positions ou parts de marché ;
- impressions, clics, CTR, conversions ou trafic ;
- citations IA, réponses de modèles ou scores GEO ;
- clients, références, photos, plans, projets, résultats et témoignages ;
- certifications, qualifications, garanties, délais ou capacités non confirmés ;
- obligations légales, normes ou prescriptions techniques sans source applicable.

Chaque donnée mesurée doit porter une date, une source, un périmètre et, si nécessaire, une méthode. Si elle manque, inscrire « À mesurer », « Non disponible » ou « À confirmer » et préciser ce qui est nécessaire.

### 2.2 Site neuf et absence de baseline
Le site étant nouveau, l'absence de données historiques GSC, Bing Webmaster Tools ou GA4 ne bloque pas l'analyse du contenu, l'audit du code, les optimisations sémantiques ni la validation technique. Ces plateformes servent à établir une baseline dès que des données exploitables existent. Ne pas inventer une baseline ni transformer des observations ponctuelles en classement.

### 2.3 Preuves de réalisation
Les preuves réelles de projets RIAS (photos, plans, réalisations, études de cas et autorisations) seront ajoutées à la page « Réalisations » à la fin du projet de création du site, après collecte et validation. Avant cette étape :
- ne pas fabriquer d'étude de cas ni laisser entendre qu'une illustration générique est un chantier RIAS ;
- utiliser uniquement les informations métier confirmées et les contenus déjà vérifiables ;
- préparer les emplacements et recommandations de preuve sans bloquer les améliorations réalisables ;
- documenter toute autorisation manquante.

### 2.4 Réglementation et normes
Pour toute affirmation juridique ou HSE, retrouver le texte primaire applicable, sa date, ses articles et son champ d'application. Séparer clairement :
- obligation légale ou réglementaire au Maroc ;
- norme volontaire ou référentiel technique ;
- recommandation professionnelle / bonne pratique.
En cas de doute, qualifier l'information et demander une revue métier/juridique au lieu de l'affirmer.

## 3. Gouvernance des mots-clés et des URLs

1. Utiliser `keyword-clusters.csv` comme architecture sémantique de référence et le tracker 2027 comme registre de mesure.
2. Les requêtes candidates ne sont pas des volumes confirmés. Ne renseigner volume, CPC ou difficulté qu'avec un export daté et ses paramètres.
3. Une URL canonique existante possède une intention principale claire. Les pages d'accueil, expertise, services, secteurs, méthodologie et ressources doivent avoir des rôles distincts.
4. Avant toute nouvelle page ou tout changement de ciblage, vérifier les pages existantes, les clusters, les liens internes, les canonicals, le sitemap, les redirections et le risque de cannibalisation.
5. Ne pas modifier un slug canonique ou créer une page locale sans justification documentée, validation du périmètre de service et plan de redirection cohérent.
6. Préférer enrichir une page propriétaire existante à créer une page quasi identique.
7. Toute modification d'intention doit être reflétée de manière cohérente dans le contenu, les métadonnées, les liens internes et les données structurées concernées.

## 4. Standard de qualité éditoriale

Chaque page doit :
- répondre clairement à une intention principale et aux questions d'achat réellement pertinentes ;
- présenter les services, méthodes et livrables uniquement s'ils sont confirmés ;
- différencier RIAS par son approche intégrée diagnostic des flux → plan de circulation → marquage → signalétique, sans revendiquer des réalisations non prouvées ;
- utiliser un français naturel, précis et adapté au marché marocain ;
- expliquer les limites, dépendances et paramètres de décision utiles ;
- utiliser des FAQ qui répondent à de vraies questions, sans répétition artificielle ;
- intégrer des liens internes contextuels et utiles ;
- attribuer les contenus techniques/réglementaires à un auteur ou relecteur réel lorsqu'il est connu ;
- dater les mises à jour uniquement lorsqu'une modification substantielle a été effectuée.

Éviter le keyword stuffing, les introductions génériques, les pages locales clonées, les affirmations absolues et les promesses invérifiables.

## 5. Gouvernance GEO / AI Search

- Exécuter le protocole stable de [geo-prompts.md](./geo-prompts.md) ; conserver les mêmes formulations et paramètres lors des comparaisons.
- Tester séparément ChatGPT Search, Gemini, Perplexity, Google AI Overviews/AI Mode et Copilot lorsque ces expériences sont disponibles dans le marché et le contexte testés.
- Archiver date, pays, langue, plateforme, prompt exact, réponse, mention, URL citée, exactitude, concurrents, position approximative et preuve.
- Distinguer systématiquement mention de marque, citation d'une URL et recommandation explicite.
- Ne pas attribuer de score GEO en l'absence de résultats bruts archivés.
- Ne pas assimiler l'autorisation d'un crawler dans robots.txt à une exploration, indexation ou citation effective.
- Ne pas présenter llms.txt, JSON-LD ou une technique isolée comme une garantie de visibilité IA.
- Vérifier les faits de marque et les pages citées par rapport au site officiel avant de conclure à une réponse exacte.

## 6. Standard d'audit et d'implémentation

Tout audit de page ou de site doit suivre cet ordre :

1. **État des lieux** : lire le code et le contenu courants ; identifier les routes, métadonnées, composants et tests concernés.
2. **Intention** : relier la page au cluster, à son mot-clé principal, à ses intentions secondaires et à son rôle dans le parcours.
3. **Diagnostic** : distinguer défaut prouvé, opportunité, hypothèse et élément impossible à vérifier.
4. **Plan** : classer les actions P0/P1/P2 avec impact attendu, effort, dépendances et risque.
5. **Implémentation** : modifier les fichiers nécessaires, sans refonte hors périmètre.
6. **Validation** : lancer les tests disponibles et examiner les sorties réelles.
7. **Compte rendu** : lister fichiers, changements, tests, résultats, limites et actions restantes.

Contrôles à considérer selon le changement :
- title, meta description, H1 et hiérarchie Hn ;
- canonical, robots, Open Graph et métadonnées sociales ;
- contenu rendu côté serveur/prérendu et réponse HTTP ;
- sitemap, robots.txt, redirections et routes 404 ;
- JSON-LD cohérent avec le contenu visible ;
- liens internes, liens cassés et ancres ;
- images, poids, dimensions et textes alternatifs ;
- accessibilité, responsive mobile/desktop et Core Web Vitals lorsque mesurables ;
- formulaires et événements de conversion sans PII.

Ne déclarer « validé » que ce qui a été réellement contrôlé. Consigner les tests non exécutés et la raison.

## 7. Tracker et reporting

Le fichier `RIAS_SEO_GEO_MASTER_KEYWORD_TRACKER_2027.csv` est le registre central des 100 mots-clés suivis. Il ne remplace pas `keyword-clusters.csv`, qui organise les intentions.

Règles :
- conserver une ligne stable par mot-clé et URL cible ;
- renseigner moteur, pays, langue, date, période et source des mesures ;
- distinguer les données GSC, les positions d'un outil tiers et les observations manuelles ;
- ne pas mélanger les métriques ou paramètres de plateformes différentes ;
- laisser les champs non mesurés explicitement non mesurés ;
- conserver les historiques de reporting et expliquer les changements de méthode ;
- ne pas considérer les 100 mots-clés comme un échantillon statistique exhaustif de la demande.

Les rapports mensuels sont archivés dans `monthly-reports/YYYY-MM.md`. Les benchmarks GEO dans `geo-benchmarks/`. Les revues concurrentielles dans `competitor-monitoring/YYYY-QN.md`.

## 8. Revue concurrentielle

Le benchmark concurrentiel daté du 28 décembre 2026 est une photographie, pas un classement permanent. À chaque mise à jour :
- vérifier les pages et offres publiques actuelles ;
- distinguer les déclarations d'un concurrent des faits indépendamment vérifiés ;
- noter date, requête, localisation, langue, moteur et URL consultée ;
- comparer positionnement, intentions couvertes, preuves, méthode, contenu et expérience ;
- ne jamais copier les chiffres, témoignages, certifications ou promesses d'un concurrent ;
- traduire les observations en opportunités propres à RIAS.

## 9. Fusion, déploiement et séparation des changements

### Changements documentaires seuls
- Un changement limité à `archive/seo-geo-2027/` ne doit pas modifier le code applicatif, les assets du site ou la configuration de production.
- Aucun déploiement Cloudflare n'est requis pour une opération de documentation seule.
- Ne pas lancer de pipeline ou de publication du site sans nécessité technique et autorisation explicite.

### Changements du site
- Identifier clairement les fichiers applicatifs, tests et impacts SEO.
- Exécuter build et tests applicables ; vérifier le diff et les redirections.
- Soumettre/fusionner selon le processus Git du dépôt et l'autorisation donnée.
- Déployer uniquement après validation explicite du périmètre.
- Vérifier l'URL de production et archiver commit, déploiement et contrôles.

Ne jamais affirmer qu'une fusion ou un déploiement a eu lieu sans confirmation par l'outil ou la plateforme.

## 10. Definition of Done

Une tâche SEO/GEO est terminée lorsque :
- l'intention et l'URL cible sont explicites ;
- les changements sont cohérents avec la stratégie et les clusters ;
- aucune donnée ou preuve n'a été inventée ;
- les modifications sont limitées et traçables ;
- les tests pertinents ont été exécutés ou les limites signalées ;
- le tracker/rapport est mis à jour uniquement avec des faits vérifiés ;
- les actions non terminées sont listées ;
- la décision de fusion/déploiement est explicitement séparée de la réalisation documentaire ou éditoriale.

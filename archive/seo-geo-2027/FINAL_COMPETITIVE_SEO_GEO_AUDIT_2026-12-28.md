# Audit final concurrentiel SEO / GEO — RIAS Concept
**Date :** 28 décembre 2026  
**Dépôt de référence :** `Hostdebit-media/Rias-Concept`  
**Branche :** `seo-geo-final-benchmark-2026-12-28`  
**Référence Git inspectée :** `main` — arbre `e6e66e5604c66bc30afe5ed67e02ac0e443a2087`  
**Site cible :** https://riasconcept.sarl/  
**Marché prioritaire :** Casablanca-Settat et régions voisines, Maroc.

## 1. Conclusion exécutive

RIAS possède une base SEO technique solide et un positionnement commercial distinctif : relier diagnostic des flux, plan de circulation, marquage au sol et signalétique au lieu de présenter uniquement une prestation d'exécution. Le site dispose de 17 routes canoniques, de métadonnées par page, d'un sitemap aligné, de redirections historiques, de pré-rendu, de JSON-LD, d'un fichier robots.txt et d'un llms.txt en français. Le dépôt contient quatre guides éditoriaux, des clusters de mots-clés et un protocole GEO de 20 prompts.

Le principal écart concurrentiel n'est plus un manque de balises SEO. Il concerne surtout **les preuves différenciantes et la notoriété externe** : réalisations documentées, photographies authentiques, références vérifiables, liens/citations sectoriels, avis et données de visibilité. Les concurrents observés communiquent parfois plus directement sur leurs preuves, leur ancienneté, leur volume de réalisation, leurs secteurs ou leurs zones d'intervention.

**Diagnostic :** le socle technique est prêt à soutenir la croissance, mais il ne suffit pas à démontrer une autorité de marché ni à garantir des positions supérieures. La priorité 2027 est de transformer l'expertise intégrée en preuves utiles, puis d'obtenir des mentions et liens de qualité et de piloter les optimisations avec GSC/Bing/GA4.

## 2. Périmètre et limites de preuve

Cette analyse croise :
- inspection statique du dépôt GitHub (routes, métadonnées, contenu centralisé, scripts SEO, sitemap, robots, configuration) ;
- audit transversal SEO/GEO existant daté du 28/12/2026 ;
- recherche publique ponctuelle sur les requêtes commerciales au Maroc et lecture des pages concurrentes disponibles ;
- informations de configuration GSC visibles dans les captures fournies par le propriétaire : propriété préfixe `https://riasconcept.sarl/`, sitemap traité, 17 URL découvertes.

Non disponibles dans cette mission :
- exports GSC (requêtes, clics, impressions, CTR, positions, couverture d'indexation) ;
- rapports Bing Webmaster Tools et AI Performance ;
- données GA4 Temps réel, événements et conversions ;
- échantillon contrôlé de réponses IA provenant des cinq plateformes ;
- données fiables de backlinks, volumes de recherche ou parts de voix SEO.

La recherche publique ponctuelle ne constitue pas un suivi de positions géolocalisé et reproductible. RIAS n'a pas été visible dans les résultats de recherche renvoyés pour les requêtes de marque testées dans cet échantillon, tandis que plusieurs concurrents sont apparus sur des requêtes génériques. Cela **ne prouve ni une absence d'indexation ni une position précise**. Ne pas convertir ces observations en classement chiffré.

## 3. État technique du dépôt

### Éléments validés dans le code
- 17 routes canoniques et 17 entrées de métadonnées, avec titres, descriptions, H1 et intention principale par URL.
- Titres et H1 uniques contrôlés par `scripts/test-seo.mjs`; longueurs de titres/descriptions contrôlées.
- Sitemap de 17 URL en HTTPS, aligné sur les routes déclarées.
- Pré-rendu et application des métadonnées : title, description, robots, canonical, Open Graph, Twitter Cards et JSON-LD.
- Graphe structuré construit par route, avec Organization, WebSite, WebPage, BreadcrumbList, Service et types de pages adaptés.
- 62 règles de redirection historiques documentées dans le précédent audit transversal ; alias de routes maintenus dans le routeur.
- robots.txt autorisant les principaux robots de recherche et de découverte IA, tout en excluant `/api/`.
- llms.txt en français, relié au contenu du site.
- zone de service centralisée dans `COMPANY.serviceArea` : « Casablanca-Settat et régions voisines, Maroc ».
- analytics via GTM conditionné au consentement selon l'audit de code.
- tests disponibles : SEO, contact, flux de contact, navigation mobile et conversion commerciale.

### Points à confirmer en production
- Le sitemap accepté par GSC a révélé 17 URL ; cela mesure la découverte, pas l'indexation.
- La capture GSC montre une propriété de type préfixe d'URL. Une propriété Domaine `riasconcept.sarl` est à vérifier si elle n'existe pas déjà.
- Le rapport Pages, l'inspection des URL, les canoniques sélectionnées par Google et les erreurs d'exploration n'ont pas été consultés.
- La disponibilité du HTML pré-rendu, les codes HTTP, les headers et les données structurées doivent être contrôlés sur chaque URL publique par un crawl externe et des outils de validation.
- Les événements GA4 et les conversions de formulaires/appels/WhatsApp ne sont pas validés par les captures actuellement disponibles.

## 4. Analyse de contenu et d'intention

### Architecture d'intentions
| Page | Intention principale actuelle | Évaluation |
|---|---|---|
| Accueil | organisation visuelle industrielle Maroc | Positionnement intégré pertinent ; doit prouver concrètement le diagnostic et les résultats livrables. |
| Marquage au sol | marquage au sol industriel Maroc | Couvre allées, voies engins, piétons, stockage, quais, rénovation et préparation ; renforcer preuves de matériaux/supports/phasage sans promesses universelles. |
| Signalétique | signalétique industrielle Maroc | Couvre panneaux sécurité, orientation, zones et affichage QHSE ; montrer davantage inventaire, implantation, hiérarchie visuelle, langues et exemples validés. |
| Plans de circulation | plan de circulation usine/entrepôt | Intention forte et différenciante ; détailler la collecte terrain, analyse des conflits, livrables, validation par HSE/exploitant et déclinaison au sol. |
| Méthodologie | diagnostic et méthode organisation industrielle | Soutient la proposition intégrée ; rendre les livrables de chaque étape plus tangibles. |
| Secteurs | organisation visuelle par secteur | Bonne couverture de contextes ; éviter les pages sectorielles superficielles ou les affirmations d'expérience non prouvées. |
| Ressources | guides pratiques industriels | Les quatre guides couvrent entrepôt, signalétique, séparation piétons-engins et prix ; développer les contenus en réponse directe et avec sources fiables. |
| À propos / Contact | marque, confiance, demande de devis | Vérifier toutes les données légales et de contact ; améliorer les preuves de confiance et la friction de demande. |

### Forces éditoriales
- Cohérence sémantique entre les trois services et la promesse de coordination.
- Les pages service adressent les vrais contextes d'usage : usines, ateliers, entrepôts, zones de stockage, quais, circulation piétons/engins.
- Les contenus évitent plusieurs promesses techniques ou réglementaires absolues et indiquent que le choix dépend du support, du trafic et des usages.
- Le maillage des guides vers les pages de services peut construire une couverture thématique utile.
- Le ciblage géographique est plus crédible lorsqu'il reste aligné sur la zone réellement servie.

### Faiblesses et opportunités éditoriales
1. **Preuve de réalisation insuffisante dans le contenu audité.** Les visuels et descriptions illustrent des environnements, mais ne remplacent pas des études de cas réelles et autorisées. Ajouter, lorsque disponibles, contexte client anonymisé, problème, diagnostic, périmètre, solution, livrables, contraintes, photos avant/après et résultat mesuré avec méthode.
2. **Méthode à rendre plus concrète.** Publier un exemple de livrable anonymisé : plan de circulation annoté, matrice des flux, nomenclature des zones, plan de signalétique ou fiche de réception.
3. **Pages commerciales à approfondir par question d'achat.** Ajouter des sections sur les informations nécessaires au devis, visite/relevé, contraintes de site actif, préparation du support, phasage, coordination HSE, réception et maintenance uniquement selon le service effectivement proposé.
4. **Contenus réglementaires à sourcer précisément.** Pour toute affirmation légale, citer le texte officiel marocain, l'article, la date et le champ d'application ; distinguer obligation réglementaire, norme volontaire et bonne pratique. Ne pas présenter ISO 7010 ou des codes couleur comme obligation générale sans vérification.
5. **Confiance de marque.** Afficher les informations légales vérifiées, l'adresse, les moyens de contact cohérents, l'identité de l'auteur/relecteur réel des guides et des preuves d'activité autorisées.
6. **Géographie.** Garder Casablanca-Settat et régions voisines comme zone prioritaire. Ne pas créer de pages locales répétitives ou promettre « partout au Maroc » sans validation opérationnelle.

## 5. Benchmark concurrentiel public

Les concurrents ci-dessous sont des acteurs visibles dans les résultats et pages consultés pour des prestations voisines. Il s'agit d'un benchmark de positionnement et de contenu public, **pas d'un classement exhaustif du marché ni d'une mesure certifiée de leurs positions**.

| Acteur observé | Preuves et messages publics observés | Ce que RIAS doit apprendre / différencier |
|---|---|---|
| MASOTRAM E&C | Page dédiée au marquage industriel ; plus de 5 000 mètres linéaires annoncés, intervention en site actif, méthode en étapes, FAQ, zones d'intervention, références clients nommées. | Rivalise sur la preuve opérationnelle et la réassurance. RIAS doit publier ses propres réalisations vérifiables, une méthode de diagnostic visuelle et un dossier de livrables. |
| BALSOL | Page dédiée au marquage ; détail des allées, zones piétonnes, stockage, contextes industriels/logistiques ; offre plus large de sols en résine ; témoignages et projets affichés sur le site. | Rivalise sur l'étendue des applications et la preuve sociale. RIAS doit clarifier son rôle d'organisation des flux, au-delà du revêtement ou du traçage seul. |
| AB MAROC | Page combinant marquage et signalisation au sol, étude technique, fabrication/pose, plan de circulation mentionné dans la FAQ et large couverture géographique revendiquée. | Concurrent direct sur la combinaison de prestations. RIAS doit expliciter le processus intégré et publier des exemples cohérents de diagnostic → plan → marquage → signalétique. |
| Signalisation du Maroc / Signalisation.ma | Page dédiée au plan de circulation, liste des flux représentés, audit des flux, supports de fabrication et livraison/pose. | Rivalise sur l'intention exacte « plan de circulation ». RIAS doit décrire précisément le contenu du diagnostic, les plans remis et la coordination avec les responsables du site. |
| Girod Africa | Présence à Casablanca ; signalisation routière, signalétique et services travaux dont marquage au sol. | Acteur de signalisation et d'aménagement avec empreinte institutionnelle ; RIAS doit rester focalisé sur l'environnement intérieur industriel et la cohérence des flux. |
| PolyFloor / Goldsol / COMNEX | Pages de marquage et peinture/traçage du sol, applications industrielles et professionnelles, certaines revendications de couverture ou de performance. | Couverture de requêtes transactionnelles de marquage ; RIAS doit enrichir les pages par les problématiques métier et la méthode de conception. |
| Sign Mark | Profil public décrivant projets de signalisation de sécurité clés en main, plans d'évacuation, plans de circulation, marquage au sol et solutions Lean/5S. | Concurrence forte sur le discours de signalisation et de plans ; RIAS doit démontrer la complémentarité concrète de ses trois expertises. |

### Lecture du benchmark
- Les concurrents disposent de pages dédiées et/ou de formulations très proches des requêtes transactionnelles.
- Certains mettent en avant des éléments de preuve immédiatement visibles : références, expérience, volume de réalisation, témoignages, projets, process, délai de réponse.
- RIAS a un angle plus intégré, mais doit transformer cet angle en preuves concrètes, faciles à comprendre et à citer.
- Il ne faut pas copier des chiffres, noms de clients, labels, certifications, délais ou garanties concurrentes.

## 6. État de visibilité SEO / GEO observé

### SEO
- Les résultats publics renvoyés lors de la recherche ponctuelle sur les requêtes de marquage au sol, signalétique et plan de circulation font apparaître notamment MASOTRAM, BALSOL, AB MAROC et Signalisation.ma.
- Les recherches ponctuelles sur le nom RIAS Concept n'ont pas fourni de résultat RIAS clairement visible dans l'échantillon renvoyé.
- GSC confirme que le sitemap a été traité et que 17 URL ont été découvertes, mais aucune donnée d'indexation ni de classement n'a été fournie.
- Conclusion correcte : **visibilité publique encore faible ou non démontrée dans cet échantillon**. Impossible de donner une position, un CTR, une part de voix ou un écart de trafic chiffré sans exports datés.

### GEO / moteurs de réponse IA
- Le dépôt contient un protocole de 20 prompts pour ChatGPT Search, Gemini, Google AI Overviews/AI Mode, Perplexity et Copilot.
- Aucune exécution archivée avec réponses, URL citées et captures n'est disponible dans les éléments audités.
- Aucun score GEO n'est attribué. Autoriser un robot dans robots.txt ne prouve pas qu'une plateforme a exploré, indexé ou cité le site.
- Priorité : réaliser un premier échantillon fixe de 20 prompts, sur les cinq plateformes lorsque disponibles, en français/Maroc, puis refaire le même protocole à intervalles réguliers.

## 7. Plan d'amélioration classé par priorité

### P0 — confiance et mesure (immédiat)
- Vérifier l'indexation des 17 URL dans GSC, la canonical sélectionnée, les erreurs et les exclusions.
- Vérifier le domaine GSC, le sitemap Bing, les erreurs de crawl et l'éventuel rapport AI Performance.
- Contrôler GA4 : temps réel, consentement, événements, formulaire envoyé avec succès, clic téléphone, clic WhatsApp ; une conversion ne doit être comptée qu'une fois et aucun PII ne doit être envoyé.
- Effectuer un crawl HTTP de toutes les URL : statut, redirections, canonical, robots, title, H1, liens cassés, HTML pré-rendu, JSON-LD.
- Valider les données de société, la zone de service, les coordonnées et les mentions légales avec le propriétaire.

### P1 — avantage concurrentiel éditorial (30 jours)
- Revoir les trois pages service pour répondre à toutes les questions d'achat et démontrer les livrables.
- Ajouter au moins deux études de cas authentiques dès que les éléments et autorisations sont disponibles.
- Créer une page ou un bloc « Exemple de livrables » avec documents anonymisés et légendes descriptives.
- Ajouter une matrice comparative pédagogique des trois expertises (quand commencer par un diagnostic, quand produire un plan, quand réaliser le marquage et la signalétique), sans dénigrer les concurrents.
- Renforcer les CTA avec une demande de devis guidée par les informations utiles : ville/site, activité, surface approximative, plan/photos facultatifs, contraintes d'exploitation, service recherché.
- Ajouter une FAQ par service fondée sur les vraies questions commerciales et les retours terrain.

### P1 — autorité externe (30–60 jours)
- Compléter et uniformiser les profils d'entreprise et citations locales avec le nom, l'adresse, le téléphone et la zone exacts.
- Obtenir des liens éditoriaux légitimes depuis partenaires, associations professionnelles, fournisseurs, salons, annuaires sectoriels fiables et publications techniques.
- Publier des contenus experts qui méritent d'être cités : checklists, modèles anonymisés, schémas originaux, guides de préparation de projet.
- Développer les mentions de marque et les références vérifiables ; ne pas acheter de liens artificiels ni publier de faux avis.

### P2 — couverture thématique et GEO (60–90 jours)
- Développer les contenus du calendrier 2027 à partir des questions réelles et des impressions GSC.
- Ajouter des illustrations originales et légendées, schémas de flux et exemples de plans, avec alt text descriptif.
- Structurer chaque guide avec une réponse courte, une méthode étape par étape, les limites, les sources et un lien contextuel vers le service.
- Exécuter les 20 prompts GEO et archiver les réponses complètes, URL citées, concurrents, erreurs factuelles et captures.
- Mettre à jour llms.txt uniquement quand l'architecture ou les pages stratégiques changent ; ne pas le traiter comme un facteur de classement garanti.

## 8. Matrice de positionnement recommandée

| Intention de recherche | Page RIAS propriétaire | Preuve à ajouter en priorité |
|---|---|---|
| Organisation visuelle / flux industriels | Accueil | Schéma du processus intégré et exemple anonymisé d'un parcours projet. |
| Marquage au sol industriel Casablanca/Maroc | Page Marquage | Photos réelles, fiche de préparation du support, phasage et critères de réception. |
| Signalétique industrielle Casablanca/Maroc | Page Signalétique | Exemple de plan de signalétique, nomenclature, logique de placement et versions linguistiques réellement proposées. |
| Plan de circulation usine/entrepôt | Page Plans | Exemple de plan annoté, inventaire des flux, zones de conflit et livrables validés. |
| Séparation piétons/chariots | Guide flux + page Plans | Checklist terrain, schéma original et lien vers le diagnostic. |
| Organisation allées entrepôt | Guide entrepôt + page Plans | Plan-type générique clairement indiqué comme exemple, sans le présenter comme étude réelle. |
| Prix marquage au sol | Guide prix + page Marquage | Variables de devis et méthode de métrage ; ne pas inventer de prix moyen. |

## 9. KPI de pilotage

| KPI | Source | Rythme |
|---|---|---|
| Pages indexées / exclusions / canonical | GSC | Hebdomadaire au lancement |
| Impressions, clics, CTR, position par requête et page, pays Maroc | GSC | Mensuel |
| Requêtes marque vs non-marque | GSC | Mensuel |
| Erreurs d'exploration et pages indexées | Bing Webmaster Tools | Mensuel |
| Citations IA, URL citées, exactitude, concurrents mentionnés | Protocole 20 prompts + Bing AI Performance si disponible | Mensuel ou trimestriel |
| Soumissions de formulaire confirmées, clics téléphone/WhatsApp | GA4 sans PII | Mensuel |
| Leads qualifiés et devis par service | CRM / suivi commercial | Mensuel |
| Domaines référents et liens acquis | Outil SEO / Search Console si données disponibles | Trimestriel |

Aucune cible de position ou de volume ne doit être fixée avant une baseline exploitable. Les objectifs doivent être formulés en progression par rapport à la situation réelle, pas en promesse « numéro 1 ».

## 10. Décision finale

**Le socle technique SEO est prêt à être exploité ; le chantier de visibilité n'est pas terminé.** Le prochain avantage compétitif ne viendra pas d'une accumulation de mots-clés, de pages locales similaires ou de balises supplémentaires. Il viendra de preuves métier authentiques, de contenus plus utiles que les pages concurrentes, de références externes fiables et d'une mesure répétée de la visibilité.

Conserver les 17 URL canoniques, la zone Casablanca-Settat et régions voisines, les trois expertises intégrées et les garde-fous contre les promesses non documentées. Ne pas modifier les slugs, créer de nouvelles pages géographiques ou publier de résultats clients sans justification et validation.

### Sources publiques consultées
- MASOTRAM E&C, marquage au sol industriel : https://www.masotram-enc.com/marquage-au-sol-industriel
- MASOTRAM E&C, contact et zone : https://www.masotram-enc.com/contact
- BALSOL, marquage au sol : https://balsol.ma/marquage-au-sol/
- BALSOL, accueil et secteurs/projets : https://balsol.ma/
- AB MAROC, marquage et signalisation au sol : https://abmaroc.com/service/marquage-signalisation-sol-maroc/
- Signalisation du Maroc, plan de circulation : https://signalisation.ma/plan-de-circulation/
- Girod Africa : https://www.girod-africa.com/
- PolyFloor : https://www.polyfloor.ma/tracage-et-marquage-routiere/
- Goldsol : https://goldsol.ma/marquare-et-tracage-de-sol/
- COMNEX : https://comnex.ma/services/peinture-tracage
- Sign Mark, profil public : https://ma.linkedin.com/company/sign-mark

**Note de méthode :** pages publiques consultées le 28 décembre 2026. Les affirmations des concurrents sont rapportées comme des déclarations de leurs propres sites/profils, pas comme des faits indépendamment audités.

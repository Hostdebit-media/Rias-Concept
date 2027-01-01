# RIAS Concept — audit d’exécution SEO / GEO

> Date : 27 décembre 2026  
> Base examinée : branche `main` du dépôt `Hostdebit-media/Rias-Concept`, puis première vague de corrections sur `seo/commercial-intent-alignment-2027`.  
> Domaine canonique déclaré par le projet : https://riasconcept.sarl/  
> Périmètre : architecture, métadonnées, contenus commerciaux et éditoriaux, indexabilité, données structurées, robots IA, mesure et qualité de publication.

## 1. Résumé exécutif

Le dépôt possède déjà un socle SEO technique solide : 17 routes canoniques, rendu HTML prérendu par route, métadonnées dédiées, canonicals, sitemap XML, robots.txt, llms.txt, JSON-LD, liens contextuels, quatre guides, tests SEO automatisés et documentation stratégique 2027.

La priorité n’est donc pas une refonte technique générale. Elle est d’améliorer la correspondance entre l’intention de recherche, le H1 visible, le contenu réellement fourni et la page qui doit capter la demande.

### Première vague réalisée dans cette branche

- La page **Signalétique industrielle** possède désormais un H1 explicite sur la signalétique des usines et entrepôts au Maroc.
- La page **Plans de circulation** possède désormais un H1 explicite sur le plan de circulation d’usine et d’entrepôt au Maroc.
- Le test SEO automatise ces deux attentes afin d’éviter leur régression.

Les titres SEO, descriptions, URL canoniques et mots-clés principaux sont conservés dans cette première vague. Aucune URL publique n’est modifiée.

## 2. État technique constaté dans le dépôt

| Contrôle | État du code / des documents |
|---|---|
| Routes | 17 routes canoniques déclarées dans `src/data/routes.ts` |
| Rendu | `scripts/prerender.mjs` génère une page HTML par route et une page 404 |
| Métadonnées | `src/data/seo-meta.ts` contient title, description, H1, mot-clé principal et secondaires par route |
| Canonical | Domaine principal déclaré : `https://riasconcept.sarl` |
| Sitemap | `public/sitemap.xml` liste les 17 routes canoniques |
| Robots | `public/robots.txt` autorise le crawl public et exclut `/api/`; plusieurs agents de recherche IA sont explicitement déclarés |
| llms.txt | Résumé d’entité, services, zone et liens principaux présent dans `public/llms.txt` |
| Données structurées | Organization, WebSite, WebPage, BreadcrumbList, Service, FAQPage, BlogPosting selon les routes |
| Tests | `scripts/test-seo.mjs` vérifie notamment les routes, titres, descriptions, sitemap, robots, CSP et éléments de stratégie |
| Mesure | Les modèles GSC, Keyword Planner, KPI et GEO existent, mais les données propriétaires ne sont pas présentes dans le dépôt |

Le rapport de release existant (`RELEASE_AUDIT_2027.md`) consigne une QA de production au 27/12/2026, notamment les 17 routes, l’accessibilité, le formulaire et Lighthouse. Ces résultats sont des éléments documentés dans le dépôt ; ils n’ont pas été recalculés pendant cet audit indépendant.

## 3. Cartographie des intentions et recommandations par URL

Les mots-clés ci-dessous sont des **cibles stratégiques déclarées dans le code**, pas des volumes ou positions mesurés.

| URL | Cible déclarée / rôle | Diagnostic et action |
|---|---|---|
| `/` | Organisation visuelle industrielle au Maroc | Bon positionnement intégré. Conserver le H1 et l’introduction qui relient plans, marquage et signalétique. Mesurer les requêtes réelles avant tout changement. |
| `/expertises/` | Organisation industrielle au Maroc | Rôle de hub des trois expertises. Différencier le contenu de la promesse globale de l’accueil ; éviter de dupliquer les paragraphes d’introduction. |
| `/marquage-au-sol-industriel/` | Marquage au sol industriel Maroc | Page commerciale bien structurée : problèmes, solutions, zones, livrables, notes techniques, FAQ et checklist. Renforcer les preuves réelles et les cas d’usage validés. |
| `/signaletique-industrielle/` | Signalétique industrielle Maroc | H1 clarifié dans cette branche : usines et entrepôts au Maroc. Conserver l’intention commerciale et valider les références HSE avec un relecteur compétent. |
| `/plans-circulation-industrielle/` | Plan de circulation usine | H1 clarifié dans cette branche : plan d’usine et d’entrepôt au Maroc. Faire préciser les livrables réellement fournis avant d’ajouter des promesses. |
| `/secteurs/` | Organisation de sites industriels et logistiques | Le mot-clé principal actuel (« signalisation pour sites industriels Maroc ») est trop proche de la page Signalétique. Repositionner cette page sur les environnements/secteurs après vérification GSC, sans créer de pages sectorielles sans expérience démontrable. |
| `/methodologie/` | Méthode / diagnostic d’organisation industrielle | Page de réassurance. Décrire uniquement les étapes et livrables réellement exécutés ; faire valider la méthode par l’équipe opérationnelle. |
| `/a-propos/` | RIAS Concept Casablanca | Page d’entité et de confiance locale. Vérifier la cohérence des coordonnées, adresse, identité juridique et zones réellement couvertes. |
| `/ressources/` | Hub de guides pratiques | Le mot-clé principal actuel est trop proche du service marquage. Faire du hub un index de ressources couvrant les trois expertises ; laisser chaque guide posséder sa propre question. |
| `/ressources/organiser-allees-entrepot/` | Organiser les allées d’un entrepôt | Intention informationnelle distincte ; conserver la réponse directe, les étapes et le lien vers le service marquage/plans. |
| `/ressources/signaletique-site-industriel/` | Concevoir la signalétique d’un site industriel | Guide de conception, distinct de la page commerciale. Ajouter des exemples visuels uniquement s’ils sont originaux et validés. |
| `/ressources/separer-flux-pietons-engins/` | Séparer les flux piétons et engins | Guide informationnel à relier prioritairement à la page Plans de circulation. Ne pas présenter une recommandation comme obligation réglementaire sans source primaire. |
| `/ressources/prix-marquage-au-sol-industriel-maroc/` | Prix / devis de marquage industriel | Bonne intention de cadrage de devis. Ne pas publier de prix moyens non documentés ; expliciter les facteurs de chiffrage et les informations à fournir. |
| `/faq/` | Questions sur les services et la demande | Page de support transversal. Éviter de répéter intégralement les FAQ des pages service ; conserver les réponses utiles à la qualification du prospect. |
| `/contact/` | Contact / demande d’étude | Page transactionnelle. Mesurer les formulaires délivrés, appels et clics WhatsApp comme conversions distinctes. |
| `/mentions-legales/` | Information légale | Vérification propriétaire requise. Ne pas optimiser au détriment de l’exactitude des données légales. |
| `/confidentialite/` | Information de confidentialité | Faire valider les traitements, prestataires et mentions par le responsable compétent ; ne pas inventer de conformité. |

## 4. Écarts prioritaires

### P1 — Alignement sémantique et différenciation des pages

1. Première correction H1 appliquée sur les pages Signalétique et Plans dans cette branche.
2. Revoir le ciblage de `/secteurs/` : le mot-clé principal actuel empiète sur la page Signalétique.
3. Revoir le rôle SEO de `/ressources/` : le hub ne doit pas concurrencer le service Marquage sur le terme générique.
4. Garder une intention principale par URL et mesurer les chevauchements dans Search Console avant toute fusion ou changement de canonical.

### P1 — Preuves, fiabilité et contenu métier

1. Le site décrit les services et les livrables possibles, mais la preuve différenciante doit être renforcée par des photos authentiques, des schémas originaux et des exemples de livrables autorisés.
2. Aucun cas client ne doit être inventé. Une étude de cas nécessite autorisation écrite, périmètre vérifiable et anonymisation acceptée.
3. Les contenus de sécurité et de réglementation doivent être revus par une personne HSE/juridique et citer les textes marocains applicables lorsqu’ils sont invoqués.
4. Les visuels signalés dans `IMAGE_BRIEF_PENDING.md` doivent être remplacés après validation : certains comportent des libellés anglais ou un nom de site fictif. Les images ne doivent pas laisser croire à une réalisation client réelle.

### P1 — Mesure de la demande

Les 122 expressions de `keyword-clusters.csv` sont des candidates sémantiques. Le dépôt indique correctement que les volumes, CPC, difficulté et positions ne sont pas mesurés.

À obtenir du propriétaire :
- Search Console : 16 mois de requêtes/pages, pays Maroc, clics, impressions, CTR, position et état d’indexation ;
- Keyword Planner : exports Maroc séparés français et arabe, avec période, réseau et fourchettes ;
- Bing Webmaster Tools : accès et rapport AI Performance s’il est disponible ;
- Analytics/CRM : formulaires réellement délivrés, appels, WhatsApp et demandes qualifiées.

### P2 — Technique et distribution

- Rejouer les contrôles HTTP de toutes les routes, canonicals, sitemap, robots, en-têtes et redirections depuis un environnement réseau opérationnel.
- Le rapport existant signale un parcours en deux sauts pour `http://www.riasconcept.sarl/*`. La correction requiert des droits de configuration de zone Cloudflare ou une règle edge appropriée.
- Vérifier le rendu HTML prérendu après chaque modification des composants ou métadonnées.
- Maintenir la cohérence entre les règles robots, les politiques de publication IA et les besoins de crawl. Autoriser un crawler ne garantit ni indexation ni citation.

### P2 — GEO / visibilité IA

- Les accès déclarés dans robots.txt constituent une condition technique, pas une mesure de visibilité.
- Exécuter les 20 prompts de `geo-prompts.md` sur les plateformes disponibles, dans des conditions constantes (pays, langue, date).
- Archiver les réponses et noter mention, URL citée, exactitude des services/zone, concurrents cités et erreurs.
- Ne pas publier de score GEO tant que les réponses et preuves ne sont pas collectées.

## 5. Contrôles avant fusion

- `npm run lint`
- `npm run test:seo`
- `npm run test:contact:flow`
- `npm run test:mobile-navigation`
- `npm run test:commercial`
- `npm run build`
- Contrôle des 17 pages prérendues : H1 unique, title, description, canonical, robots, JSON-LD, liens internes et images.
- Contrôle responsive mobile/desktop et régression du parcours de conversion.
- Contrôle post-déploiement sur le domaine canonique et sur les variantes www/http.

**Statut de cette branche :** les changements de métadonnées et les assertions de test sont commités. Les commandes de build et tests n’ont pas été exécutées dans cet environnement ; ne pas considérer la branche comme validée ni déployée tant que CI et QA ne sont pas verts.

## 6. Limites de cet audit

L’accès réseau direct au domaine a échoué depuis l’environnement d’exécution au moment de cet audit (résolution DNS indisponible). Les observations de production sont donc séparées des éléments lus dans le dépôt et du rapport de release déjà versionné. Aucune donnée Search Console, Keyword Planner, Bing AI Performance ou CRM n’a été fournie ; aucune position, volume, trafic, citation IA ou progression de conversion n’est affirmée.

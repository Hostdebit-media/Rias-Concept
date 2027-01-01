# Actions SEO à effectuer manuellement — RIAS Concept

Ce document liste les opérations nécessitant des accès propriétaires, des données réelles ou une validation métier. Aucune de ces opérations n'est réputée effectuée.

## 1. Google Search Console

- [ ] Vérifier les actions manuelles dans **Sécurité et actions manuelles → Actions manuelles**.
- [ ] Vérifier **Problèmes de sécurité**.
- [ ] Exporter les rapports **Indexation → Pages** : indexées et non indexées, avec raisons et exemples d'URL.
- [ ] Inspecter individuellement les 17 URL canoniques : URL accessible, exploration autorisée, canonical déclarée et choisie par Google, dernière exploration, HTML rendu.
- [ ] Exporter les anciennes URL signalées en 404/soft 404. Le principe de traitement est confirmé : 301 vers un équivalent pertinent, sinon conserver 404/410. Faire valider la table exacte source → destination avant toute modification de `public/_redirects` ou du Worker. Ne pas changer les URL canoniques.
- [ ] Soumettre ou renvoyer `https://riasconcept.sarl/sitemap.xml` après vérification HTTP de son contenu.
- [ ] Examiner les rapports Core Web Vitals et les pages mobiles.
- [ ] Contrôler les requêtes et pages générant des impressions, clics et demandes ; annoter les changements validés.

## 2. Sécurité et disponibilité

- [ ] Dans Cloudflare, examiner les alertes de sécurité, événements WAF, règles de limitation de débit et journaux Worker.
- [ ] Vérifier que le domaine canonique est HTTPS et que HTTP/www/preview sont redirigés ou exclus de l'index conformément à la politique.
- [ ] Vérifier le fichier `robots.txt` réellement servi et les headers `X-Robots-Tag` sur pages, assets, 404 et previews.
- [ ] Vérifier le formulaire sur le site publié avec un test convenu : validation, Turnstile, message de confirmation et réception. Ne pas exposer les secrets.
- [ ] Confirmer la politique de conservation des demandes et le traitement des données personnelles avec le responsable compétent.

## 3. Bing Webmaster Tools

- [ ] Ajouter et vérifier la propriété `https://riasconcept.sarl/`.
- [ ] Importer les données GSC si souhaité.
- [ ] Soumettre le sitemap XML.
- [ ] Examiner l'exploration, l'indexation, les URL exclues et les éventuels problèmes de sécurité.
- [ ] Vérifier le rendu et les URL stratégiques avec l'outil d'inspection d'URL.

## 4. Google Business Profile et cohérence locale

- [ ] Confirmer le nom commercial exact, l'adresse réellement accessible au public, le téléphone public et les horaires.
- [ ] Vérifier si l'entreprise reçoit les clients à l'adresse déclarée ou opère comme entreprise de zone de service ; configurer le profil en conséquence.
- [ ] Uniformiser les coordonnées entre site, mentions légales, profil Google et autres annuaires fiables.
- [ ] Ajouter uniquement des catégories, services, zones desservies, photos et horaires réels.
- [ ] Ne pas inventer d'avis, de notes, de certifications, de clients ou de zones d'intervention.

## 5. Backlinks et réputation

- [ ] Exporter les domaines référents et liens entrants depuis Search Console et un outil SEO disponible.
- [ ] Identifier les liens pertinents : fédérations professionnelles, partenaires réels, fournisseurs, annuaires d'entreprises sérieux, presse et associations sectorielles.
- [ ] Vérifier les liens suspects et les ancres sur-optimisées ; documenter avant toute demande de suppression ou désaveu.
- [ ] Ne pas acheter de liens massifs ni publier de faux partenariats ou références clients.

## 6. Vitesse et expérience utilisateur réelles

- [ ] Mesurer les URL principales sur Lighthouse mobile et desktop, idéalement sur une version déployée identique à la production.
- [ ] Collecter des données de terrain dans PageSpeed Insights / CrUX quand disponibles.
- [ ] Cibles : LCP ≤ 2,5 s ; INP ≤ 200 ms ; CLS ≤ 0,1. Pour les tests locaux, suivre TBT en complément, sans le présenter comme un substitut exact de l'INP.
- [ ] Tester les interactions mobiles : menu, liens téléphone/e-mail/WhatsApp, formulaires, consentement analytique et boutons CTA.
- [ ] Refaire les mesures après les corrections techniques et conserver URL, date, appareil, score et métriques.

## 7. Mesure des demandes commerciales

- [ ] Définir avec le responsable ce qui constitue une demande qualifiée : formulaire reçu, appel, e-mail ou WhatsApp.
- [ ] Vérifier la configuration actuelle de consentement et GTM avant tout changement. Aucun outil de suivi supplémentaire n'est ajouté par cette PR.
- [ ] Contrôler que les événements existants ne doublonnent pas et ne transmettent pas de données personnelles à l'analytics.
- [ ] Mettre en place un rapprochement CRM ou registre interne entre source, page d'entrée, service demandé et statut commercial, avec accès limité.
- [ ] Définir un tableau de bord mensuel : demandes reçues, demandes qualifiées, pages d'entrée, taux de conversion et délai de traitement.

## 8. Confirmations métier — confirmation du responsable reçue

Le responsable RIAS Concept a confirmé les informations métier/légales actuellement présentes dans le code et les mentions légales. Cette confirmation autorise la poursuite de l'audit, mais ne constitue pas une vérification indépendante des justificatifs. Contrôler la cohérence documentaire avant toute nouvelle publication ou ajout de données :
- [ ] Rapprocher l'adresse postale et son caractère public avec les documents officiels.
- [ ] Vérifier téléphone public, e-mail et disponibilité de WhatsApp.
- [ ] Rapprocher forme juridique, raison sociale et identifiants légaux avec les mentions légales officielles.
- [ ] Vérifier année de création, capital social et responsable de publication.
- [ ] Vérifier les zones réellement desservies et limites d'intervention.
- [ ] Vérifier les services et modalités d'exécution effectivement proposés.
- [ ] Vérifier les informations de confidentialité, prestataires, durées de conservation et traceurs réellement utilisés.

Les mentions « À CONFIRMER » sont uniquement dans ce document de travail ; elles ne doivent jamais être affichées sur le site.

## 9. Ordre d'exécution recommandé

1. Sécurité, actions manuelles GSC et problèmes d'indexation prioritaires.
2. Vérification HTTP des 17 URL et des anciennes URL signalées ; corriger les 404 internes et redirections.
3. Confirmation métier des coordonnées et informations légales.
4. Tests de formulaire et de conversion sur mobile.
5. Mesures Lighthouse et Core Web Vitals.
6. Bing Webmaster Tools, Google Business Profile et suivi de backlinks.
7. Mise en place du suivi commercial avec validation préalable des outils et du consentement.

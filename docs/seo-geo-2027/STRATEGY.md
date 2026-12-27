# RIAS Concept — stratégie SEO, GEO et éditoriale 2027

> Base de travail opérationnelle. Version 1 — 27 décembre 2026. Marché prioritaire : Maroc, avec priorité commerciale à Casablanca-Settat.

## 1. Décisions de stratégie

RIAS Concept doit se positionner comme un interlocuteur de l'organisation visuelle des flux industriels et logistiques, en articulant trois expertises : plans de circulation, marquage au sol industriel et signalétique industrielle.

- **Accueil** : intention large « organisation visuelle industrielle Maroc ».
- **Marquage** : « marquage au sol industriel Maroc ».
- **Signalétique** : « signalétique industrielle Maroc ».
- **Plans** : « plan de circulation usine / entrepôt ».
- **Différenciation à prouver** : diagnostic des usages et des flux en amont, puis cohérence entre plan, marquage et signalétique.
- **Audience** : responsables HSE/QHSE, production, logistique, maintenance, direction de site et achats.
- **Zone** : Casablanca-Settat prioritaire. Toute extension géographique doit être confirmée par l'équipe commerciale.

## 2. État existant et règles de conservation

Le dépôt contient déjà un socle SEO substantiel : métadonnées par route, canonicals dynamiques, sitemap XML, robots.txt, llms.txt, données structurées JSON-LD, quatre guides, liens contextuels vers les services et tests SEO.

### Décision sur les URL

Ne pas remplacer le slug existant `/plans-circulation-industrielle/` par `/plan-de-circulation/` à ce stade. Le dépôt définit le premier comme route canonique. Le slug recommandé dans le rapport consolidé n'était pas encore déclaré comme alias dans le routeur ni dans `_redirects` : ce correctif l'ajoute comme alias et redirection 301 en un saut vers l'URL canonique existante. Le canonique, les liens internes, le sitemap et les données structurées restent inchangés. Toute migration future du canonique exige un inventaire d'indexation/backlinks et une mise à jour atomique de ces éléments.

### Règles éditoriales et SEO

1. Une intention de recherche principale par URL.
2. Pas de répétition artificielle de mots-clés ni de pages locales quasi identiques.
3. Ne pas ajouter de chiffres, références clients, certifications, délais, garanties ou résultats non documentés.
4. Employer « marquage au sol industriel » plutôt que « marquage industriel » seul, ambigu avec le codage/identification des produits.
5. Distinguer les exigences du droit marocain, les normes volontaires et les conventions professionnelles.
6. Les mots-clés de ce dossier sont des hypothèses sémantiques, pas des volumes de recherche mesurés.

## 3. Architecture et ownership des intentions

| URL canonique existante | Intention principale | Rôle |
|---|---|---|
| `/` | organisation visuelle industrielle Maroc | Positionnement intégré |
| `/expertises/` | organisation industrielle Maroc | Hub des trois expertises |
| `/marquage-au-sol-industriel/` | marquage au sol industriel Maroc | Service |
| `/signaletique-industrielle/` | signalétique industrielle Maroc | Service |
| `/plans-circulation-industrielle/` | plan de circulation usine / entrepôt | Service |
| `/methodologie/` | diagnostic circulation site industriel | Méthode et livrables |
| `/secteurs/` | organisation des sites industriels et logistiques | Hub sectoriel |
| `/ressources/` | guides marquage, signalétique et flux | Hub éditorial |
| `/contact/` | demande d'étude / devis industriel | Conversion |

Les URLs précises et routes canoniques du code priment sur les slugs proposés dans des rapports externes.

## 4. Clusters prioritaires

Le fichier `keyword-clusters.csv` contient 122 requêtes candidates réparties entre services, flux, secteurs, géographie, marque et arabe à valider. Chaque ligne porte une intention, une priorité et une URL cible.

### Priorités

- **P1 — conversion** : marquage au sol industriel, signalétique industrielle, plan de circulation usine/entrepôt, séparation piétons-engins, devis et diagnostic.
- **P2 — autorité** : management visuel, 5S, zonage, logistique, organisation des ateliers et quais.
- **P3 — secondaire / validation** : parking, expressions très spécifiques, arabe et nouvelles zones géographiques.

Aucun volume, CPC ou KD n'est renseigné sans export daté de Keyword Planner, Search Console ou d'un outil SEO.

## 5. GEO / AI Search

Le fichier `geo-prompts.md` contient 20 prompts de mesure. Exécuter un protocole stable, avec le même pays/langue, le même prompt et la même date de collecte sur ChatGPT Search, Google AI Overviews/AI Mode lorsqu'ils sont disponibles, Gemini, Perplexity et Copilot.

Pour chaque réponse, consigner :
- RIAS mentionné : oui/non ;
- URL RIAS citée ;
- exactitude du nom, des services, du siège et de la zone d'intervention ;
- concurrents cités ;
- position approximative de RIAS dans la réponse ;
- erreurs ou informations inventées ;
- date, plateforme, langue et capture de preuve.

Ne pas confondre accès des robots : OAI-SearchBot est lié à la découverte dans ChatGPT Search ; GPTBot concerne un usage distinct. Le fichier robots.txt existant autorise explicitement plusieurs agents et doit être maintenu cohérent avec la politique de diffusion de l'entreprise. Aucun fichier llms.txt ou balisage isolé ne garantit une citation.

## 6. Calendrier éditorial

Le fichier `editorial-calendar-2027.csv` programme 18 contenus, à raison d'environ un à deux articles par mois. Commencer par les sujets qui renforcent les trois pages commerciales :
1. plan de circulation d'entrepôt ;
2. séparation piétons / chariots ;
3. choix du système de marquage ;
4. signalisation et sécurité au travail au Maroc ;
5. rénover un marquage en site actif ;
6. cadrer un devis.

Chaque article doit inclure un auteur ou relecteur réel, une date de publication/mise à jour justifiée, des sources primaires quand il traite de réglementation, des illustrations originales ou autorisées, une réponse directe, des étapes utiles et un lien contextuel vers une page service.

## 7. Sources et validation

### Sources publiques à consulter et dater lors de la mesure
- Google Search Central — AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google Search Central — Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Bing Webmaster Tools — AI Performance: https://www.bing.com/webmasters/about
- AMDIE — Zones d'activités économiques: https://www.amdie.gov.ma/zones-activites-economique/
- OMPIC — Bilan 2025: https://www.ompic.ma/fr/actualites/lompic-affiche-un-bilan-2025-remarquable-confirmant-la-dynamique-entrepreneuriale-et
- DataReportal — Digital 2027 Morocco: https://datareportal.com/reports/digital-2027-morocco
- OIT NATLEX — Arrêté marocain n° 93-08: https://natlex.ilo.org/dyn/natlex2/r/natlex/fe/details?cs=16Lv6z9kIA72wgxCZYri8G3hsKPoHeFH-ttojKFpAPjoYVJN5eBLEBVRZ-l7p86eOW3JDzDNrWBW_bysQ11SZQQ&p3_isn=80437

Les données démographiques, d'infrastructure et de parts de marché numériques ne sont pas des volumes de recherche de mots-clés. Les chiffres cités dans les rapports de recherche doivent être réextraits de la source originale, datés et accompagnés de leur définition avant d'être utilisés dans une décision budgétaire.

## 8. Plan d'exécution — 90 jours

### Jours 1–15 : mesure et validation
- Vérifier la propriété Search Console de `https://riasconcept.sarl/`, les sitemaps et l'indexation.
- Exporter 16 mois de requêtes/pages GSC et établir un baseline.
- Exporter Keyword Planner pour Maroc, français et arabe (séparément), avec date, période, réseau et fourchettes.
- Vérifier le rapport AI Performance Bing si la propriété y est éligible.
- Confirmer les zones d'intervention et les données légales avec le propriétaire.

### Jours 16–30 : pages commerciales
- Vérifier chaque title, H1, description, canonique et intention.
- Renforcer les preuves, les livrables et les CTA des trois pages service.
- Contrôler les liens internes et le rendu HTML prérendu.

### Jours 31–60 : contenu et preuves
- Publier les deux premiers guides seulement après validation métier.
- Préparer un schéma original de flux et une checklist téléchargeable.
- Obtenir l'autorisation de toute photo, plan ou étude de cas.

### Jours 61–90 : GEO et conversion
- Exécuter le protocole des 20 prompts et archiver les résultats.
- Mesurer les leads qualifiés par service et source.
- Prioriser les prochaines pages selon les données réelles et les retours commerciaux.

## 9. KPI à établir (pas de cible arbitraire avant baseline)

| Domaine | KPI | Source |
|---|---|---|
| SEO | impressions, clics, CTR, position, pages/requêtes | Google Search Console |
| Demande | volume estimé, tendance, CPC, concurrence | Keyword Planner / outil SEO |
| Indexation | pages indexées, exclusions, canonicals | GSC + inspection technique |
| GEO | prompts avec mention, citations URL, exactitude | protocole manuel + Bing AI Performance |
| Conversion | formulaires délivrés, appels, WhatsApp, demandes qualifiées | GA4 sans PII + CRM |
| Business | devis qualifiés par service, taux devis→commande | CRM / suivi commercial |

## 10. Garde-fous de publication

- Ne jamais transformer une hypothèse de mot-clé en volume mesuré.
- Ne pas affirmer qu'une couleur ou une largeur est obligatoire sans texte marocain applicable.
- Les contenus réglementaires doivent être relus par un professionnel HSE/juriste.
- Ne pas annoncer de certification, garantie, délai ou résultat non confirmé.
- Les pages locales ne sont créées que pour une zone réellement desservie avec un contenu propre.
- Conserver les routes canoniques actuelles tant qu'une migration n'est pas justifiée par les données.

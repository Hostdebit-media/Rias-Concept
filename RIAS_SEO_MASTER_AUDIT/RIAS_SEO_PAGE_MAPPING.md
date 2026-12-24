# Mapping SEO des pages

| Route | Mot-clé primaire | Title | Meta description | H1 | Canonical |
|---|---|---|---|---|---|
| `/` | organisation visuelle industrielle Maroc | RIAS Concept \| Signalisation industrielle et marquage au sol au Maroc | RIAS Concept accompagne les usines et entrepôts au Maroc : marquage au sol industriel, signalétique professionnelle et plans de circulation. | Des espaces plus clairs. Des flux mieux structurés. | `https://rias.hdmd.workers.dev/` |
| `/expertises/` | organisation industrielle Maroc | Nos expertises en organisation industrielle \| RIAS Concept | Découvrez les trois expertises RIAS Concept : marquage au sol industriel, signalétique professionnelle et plans de circulation pour sites industriels et logistiques. | Nos expertises en organisation industrielle | `https://rias.hdmd.workers.dev/expertises/` |
| `/marquage-au-sol-industriel/` | marquage au sol industriel Maroc | Marquage au sol industriel au Maroc \| RIAS Concept | Délimitez allées, zones piétonnes, voies engins, stockages et quais avec une approche adaptée aux contraintes de votre usine ou entrepôt au Maroc. | Marquage au sol industriel et entrepôt au Maroc | `https://rias.hdmd.workers.dev/marquage-au-sol-industriel/` |
| `/signaletique-industrielle/` | signalétique industrielle Maroc | Signalétique industrielle et professionnelle au Maroc \| RIAS Concept | Identifiez vos zones, guidez les déplacements et rendez vos consignes lisibles grâce à une signalétique industrielle cohérente. | Signalétique industrielle et professionnelle | `https://rias.hdmd.workers.dev/signaletique-industrielle/` |
| `/plans-circulation-industrielle/` | plan de circulation usine | Plan de circulation usine et entrepôt au Maroc \| RIAS Concept | Analysez les déplacements et structurez les flux piétons et véhicules avec un plan de circulation adapté à votre site industriel ou logistique. | Plans de circulation et organisation des flux | `https://rias.hdmd.workers.dev/plans-circulation-industrielle/` |
| `/secteurs/` | signalisation pour sites industriels Maroc | Secteurs ciblés pour l’organisation industrielle \| RIAS Concept | Découvrez les besoins d’organisation visuelle par type d’environnement : industrie, logistique, automobile, agroalimentaire, pharmaceutique et bâtiments professionnels. | Environnements et secteurs ciblés | `https://rias.hdmd.workers.dev/secteurs/` |
| `/methodologie/` | méthode organisation visuelle industrielle | Notre méthode d’organisation industrielle \| RIAS Concept | Une démarche structurée en quatre étapes : comprendre le site, structurer la réponse, déployer avec précision et vérifier la lisibilité. | Notre méthode d’organisation industrielle | `https://rias.hdmd.workers.dev/methodologie/` |
| `/a-propos/` | RIAS Concept Casablanca | À propos de RIAS Concept \| Organisation industrielle à Casablanca | RIAS Concept, SARL créée en 2014 à Casablanca, accompagne les entreprises dans le marquage au sol industriel, la signalétique et l’organisation des flux. | À propos de RIAS Concept | `https://rias.hdmd.workers.dev/a-propos/` |
| `/ressources/` | guide marquage au sol industriel | Ressources et guides en organisation industrielle \| RIAS Concept | Guides pratiques pour structurer vos allées d’entrepôt, concevoir une signalétique lisible et organiser la séparation des flux piétons et engins. | Guides et ressources techniques | `https://rias.hdmd.workers.dev/ressources/` |
| `/faq/` | FAQ marquage au sol industriel | Questions fréquentes (FAQ) \| RIAS Concept | Réponses claires aux questions fréquentes sur le marquage au sol industriel, la signalétique professionnelle, les plans de circulation et la demande de devis. | Questions fréquentes | `https://rias.hdmd.workers.dev/faq/` |
| `/contact/` | devis marquage au sol industriel Maroc | Contact et demande d’étude de site \| RIAS Concept | Contactez RIAS Concept à Casablanca par téléphone, e-mail, WhatsApp ou via le formulaire pour étudier votre projet de marquage au sol ou signalétique. | Présentez-nous votre besoin industriel | `https://rias.hdmd.workers.dev/contact/` |
| `/mentions-legales/` | mentions légales RIAS Concept | Mentions légales \| RIAS Concept | Mentions légales relatives à l’éditeur RIAS Concept SARL et à l’hébergement du site. | Mentions légales | `https://rias.hdmd.workers.dev/mentions-legales/` |
| `/confidentialite/` | politique de confidentialité RIAS Concept | Politique de confidentialité \| RIAS Concept | Informations sur le traitement des données personnelles lors de la consultation du site ou d’une prise de contact avec RIAS Concept. | Politique de confidentialité | `https://rias.hdmd.workers.dev/confidentialite/` |

## Risques de cannibalisation

| Groupe | Risque actuel | Choix |
|---|---|---|
| Accueil ↔ Marquage | Les deux désignaient auparavant le même mot-clé principal | Accueil orienté organisation visuelle; marquage conserve la requête transactionnelle dédiée |
| Expertises ↔ Services | Les expressions des trois services apparaissent sur le hub | Hub = exploration; les pages détail portent les termes primaires |
| Signalétique ↔ Marquage | Les deux peuvent parler de sécurité | Signalétique = information/panneaux; marquage = lignes/zones au sol |
| Plans ↔ Marquage | Les deux parlent de circulation | Plans = analyse et schéma; marquage = matérialisation sur le sol |
| Guides ↔ pages service | Guides traitent les mêmes sujets | Guides répondent à une question; CTA et lien vers une seule page de service pertinente |

Toutes les routes canoniques ont des URLs avec slash final, conformément au sitemap et à `html_handling`. Ne pas modifier les 44 destinations historiques sans mapping de redirection et test HTTP.

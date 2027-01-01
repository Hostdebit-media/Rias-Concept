# Audit SEO — hub Ressources

**Date :** 27 décembre 2026  
**URL :** https://riasconcept.sarl/ressources/  
**Dépôt :** Hostdebit-media/Rias-Concept  
**Périmètre :** intention éditoriale, navigation des guides, maillage interne, métadonnées et tests de non-régression.

## 1. Diagnostic

Le hub présentait déjà quatre guides et des accès directs vers leurs pages. Son title et son mot-clé principal étaient cependant trop proches d'une intention commerciale de marquage au sol. L'introduction listait les sujets, mais n'expliquait pas clairement comment utiliser les guides ni à quel moment passer d'une lecture informative à une demande d'étude.

## 2. Positionnement retenu

- **Mot-clé principal :** guides pratiques site industriel Maroc.
- **Secondaires :** guides organisation industrielle, guide logistique entrepôt, conseils circulation site industriel, guide signalétique site industriel, ressources HSE entrepôt.
- **Intention :** informationnelle et éditoriale.
- **Rôle :** orienter les lecteurs vers le guide correspondant à leur question et vers une page de service lorsque leur besoin nécessite une étude ou une prestation.

Les volumes et positions restent à mesurer dans Google Search Console, Keyword Planner ou un outil SEO disposant de données réelles.

## 3. Modifications

1. Réécriture du hero pour expliciter le public cible, les sujets traités et l'utilité des guides.
2. Ajout d'une section de distinction entre information générale et expertise adaptée au site.
3. Ajout de liens contextuels vers les trois pages commerciales : marquage, signalétique et plans de circulation.
4. Ajout d'une FAQ de quatre questions sur le choix d'un guide, les limites des recommandations et la préparation d'un premier échange.
5. Révision du title, de la meta description, du H1 et du cluster de mots-clés.
6. Ajout de tests SEO de non-régression pour le positionnement éditorial, la FAQ et les liens internes.

## 4. Prévention de la cannibalisation

Le hub /ressources/ cible les guides pratiques et la navigation éditoriale. Les pages individuelles conservent leurs questions précises :
- /ressources/organiser-allees-entrepot/ : organisation des allées et zones d'entrepôt.
- /ressources/signaletique-site-industriel/ : conception de la signalétique.
- /ressources/separer-flux-pietons-engins/ : interactions piétons-engins.
- /ressources/prix-marquage-au-sol-industriel-maroc/ : préparation et comparaison d'un devis.

Les pages commerciales conservent les intentions de demande de prestation : marquage, signalétique et plans de circulation. Le hub ne cible plus « guide marquage au sol industriel » comme mot-clé principal.

## 5. Garde-fous

Les guides sont présentés comme des repères généraux et non comme des consignes universelles, une étude réglementaire, une validation HSE ou un substitut aux règles internes. Les choix applicables doivent être adaptés à la configuration et validés par les responsables compétents du site.

## 6. Contrôles attendus avant fusion

- TypeScript et build de production.
- Suite de tests SEO : routes, sitemap, métadonnées, robots et assertions du hub.
- Vérification des liens internes et de la navigation vers les quatre guides.
- Vérification mobile/desktop de la FAQ, des cartes et de la section services.
- Vérification de la meta description dans les limites définies par le projet.

## 7. Mesure après mise en ligne

Suivre les impressions, clics, CTR et requêtes du hub dans Search Console. Vérifier que les requêtes informationnelles aboutissent au hub ou aux guides individuels, tandis que les requêtes de demande de prestation restent associées aux pages commerciales. Les résultats GEO devront être mesurés à partir de tests datés sur les plateformes concernées.
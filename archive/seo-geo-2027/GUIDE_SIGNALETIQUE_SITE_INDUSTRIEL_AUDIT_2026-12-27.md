# Audit SEO — Guide de conception de la signalétique industrielle

**Date :** 27 décembre 2026  
**URL :** https://riasconcept.sarl/ressources/signaletique-site-industriel/  
**Dépôt :** Hostdebit-media/Rias-Concept  
**Périmètre :** intention éditoriale, architecture des contenus, maillage interne, métadonnées, cluster de mots-clés et tests de non-régression.

## 1. Diagnostic initial

Le guide disposait déjà d’un contenu de fond utile : orientation, identification, consignes, implantation des panneaux, langues et pictogrammes, inventaire, chiffrage et mise à jour. En revanche, son mot-clé principal « signalétique site industriel » était trop générique et proche de la page commerciale `/signaletique-industrielle/`. Le title et les métadonnées ne faisaient pas suffisamment ressortir la méthode de conception ni la préparation d’un plan de signalétique.

## 2. Positionnement retenu

- **URL :** `/ressources/signaletique-site-industriel/`
- **Intention :** informationnelle / pratique.
- **Mot-clé principal :** `concevoir signalétique site industriel`.
- **Secondaires :** `plan de signalétique usine`, `inventaire panneaux site industriel`, `panneaux directionnels entrepôt`, `lisibilité panneau industriel`.
- **Public :** responsables HSE/QHSE, services généraux, exploitation, maintenance, logistique et accueil.

La page répond à la question « comment préparer et vérifier un système de repères ? » et ne cible pas l’intention de recherche d’un prestataire.

## 3. Frontière anti-cannibalisation

- Le guide conserve l’intention informationnelle : conception, inventaire, nomenclature, plan d’implantation et contrôle de lisibilité.
- `/signaletique-industrielle/` conserve l’intention commerciale et le mot-clé principal `signalétique industrielle Maroc` : périmètre de prestation, solutions, livrables et demande de devis.
- Le guide renvoie vers la page commerciale avec une ancre explicite, sans reprendre son H1, son title ni son mot-clé principal.
- Les sujets de circulation et de marquage au sol restent traités par leurs pages dédiées.

## 4. Modifications appliquées

1. Repositionnement du title, du H1, de la description et du mot-clé principal vers la conception pratique.
2. Réécriture de l’extrait et de la réponse directe pour présenter un processus reproductible.
3. Ajout d’une section structurante sur la création d’un plan de signalétique, avec un tableau de suivi des panneaux : repère, public, message, implantation et support.
4. Enrichissement de la FAQ sur la préparation du plan, la compréhension des messages et les parcours visiteurs/chauffeurs.
5. Ajout de cinq expressions informationnelles au fichier `keyword-clusters.csv`; les volumes restent explicitement à mesurer.
6. Ajout de tests SEO de non-régression sur le positionnement, le contenu et la frontière avec la page commerciale.

## 5. Garde-fous éditoriaux et techniques

Les langues, pictogrammes, consignes, formats, dimensions et fixations doivent être validés selon les publics, les supports et les règles du site. Le guide ne présente aucune couleur, dimension, norme ou consigne comme universelle. Les consignes de sécurité relèvent des responsables compétents de l’entreprise.

## 6. Contrôles avant fusion

- TypeScript et build de production.
- Tests SEO, navigation mobile et conversion commerciale.
- Contrôle des métadonnées, canonical, sitemap et liens internes.
- Vérification mobile/desktop et rendu de la FAQ/tableau.
- Vérification que la page commerciale conserve son mot-clé principal distinct.

Les volumes et positions ne sont pas inventés : ils devront être mesurés dans Google Search Console et les outils de recherche de mots-clés.

## 7. Mesure après publication

Suivre les impressions, clics, CTR et requêtes du guide et de la page commerciale dans Search Console. Vérifier que les requêtes de méthode/conception arrivent sur le guide, tandis que les requêtes de prestataire, de service et de devis restent associées à `/signaletique-industrielle/`.

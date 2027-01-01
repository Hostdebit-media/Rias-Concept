# Audit SEO & contenu — Mentions légales RIAS Concept
Date : 27 décembre 2026
Route : `/mentions-legales/`
Type : information réglementaire et identification de l’éditeur.

## Diagnostic
La page affichait déjà les informations d’identification centralisées dans `COMPANY` : forme juridique, capital, année de création, RC, ICE, siège social, directeur de publication, coordonnées et hébergeur. Ces informations sont conservées sans modification ni duplication manuelle.

Le contenu décrivait la propriété intellectuelle, mais ne présentait pas explicitement l’objet du site et les activités de l’entreprise dans une section dédiée.

## Amélioration appliquée
- Ajout d’une section « Objet du site » avec la description de l’entreprise issue de la source de données commune `COMPANY.descriptionFr`.
- Conservation des données juridiques dynamiques existantes.
- Ajout de contrôles de régression pour la présence des identifiants RC/ICE, du directeur de publication, de l’hébergeur et du descriptif de l’activité.

## Garde-fous
Aucun numéro, montant, adresse, statut juridique ou élément réglementaire n’a été modifié. Cette intervention éditoriale ne constitue pas une validation juridique des mentions : les données doivent rester rapprochées des documents officiels de la société.

## Contrôles attendus
TypeScript, tests SEO, API contact, navigation mobile, conversion, build de production et smoke tests responsive.

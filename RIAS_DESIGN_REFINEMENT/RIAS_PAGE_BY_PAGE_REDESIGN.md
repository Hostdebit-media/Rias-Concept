# Refonte page par page

Les treize routes canoniques et leurs fonctionnalités ont été conservées. Le changement partagé apporte un hero intérieur visuellement cohérent sur toutes les pages non-accueil, sans ajouter de contenu marketing artificiel aux pages utilitaires.

| Route | Structure conservée | Ajustement / élément conservé |
|---|---|---|
| `/` | Hero, promesse, trois expertises, méthode, principes, simulateur, contact, FAQ, guides | CTA « Présenter mon projet » prioritaire; second CTA « Découvrir nos expertises »; proposition de valeur visible alignée aux données SEO; progression de lecture mise à jour directement dans le DOM |
| `/expertises/` | Introduction puis trois cartes service | Motif de héros commun; alternance d’images et texte conservée |
| `/marquage-au-sol-industriel/` | Enjeux, solutions, applications, notes techniques, bénéfices, FAQ, pages associées | Héros commun; précision métier et contenu existant conservés |
| `/signaletique-industrielle/` | Enjeux, solutions, applications, notes techniques, bénéfices, FAQ, pages associées | Héros commun; aucun standard ou certification ajouté |
| `/plans-circulation-industrielle/` | Enjeux, solutions, applications, notes techniques, bénéfices, FAQ, pages associées | Héros commun; plans explicitement décrits comme outils d’organisation interne |
| `/secteurs/` | Cartes secteurs et note éditoriale | Héros commun; absence de références clients conservée |
| `/methodologie/` | Étapes, détails et appel de contact | Héros commun; séquence existante conservée |
| `/a-propos/` | Philosophie et données d’entreprise | Héros commun; faits issus de `COMPANY` conservés |
| `/ressources/` | Guides détaillés dans une fenêtre accessible | Héros commun; Escape et liens associés conservés |
| `/faq/` | Groupes et accordéons | Héros commun; question initiale ouverte comme auparavant |
| `/contact/` | Coordonnées, préparation de demande et formulaire | Héros commun; endpoint `/api/contact`, validation et solutions directes conservés |
| `/mentions-legales/` | Éditeur, coordonnées, hébergement, droits | Champs non fournis restent signalés comme à confirmer |
| `/confidentialite/` | Finalité, conservation, droits | Durée et formalités CNDP non inventées |
| 404 | Message, retour accueil, expertises | La réponse Worker porte maintenant le statut HTTP 404 pour un fallback HTML inconnu |

## Composants globaux

L’en-tête est unique; le menu mobile ferme avec Échap et restitue le focus au bouton. Les liens de navigation exposent l’état actif via `aria-current`. Le faux rôle ARIA `menu/menuitem` du menu de services bureau a été retiré afin que les liens restent des liens de navigation ordinaires. La fenêtre de lecture des guides piège le focus au clavier et le restitue à son déclencheur.

Les images WebP locales, le formulaire, le simulateur, les protections anti-spam, les coordonnées et les règles de redirection ont été conservés.

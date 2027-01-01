# RIAS Concept — audit SEO éditorial de la page d’accueil

> Date : 27 décembre 2026 — Dépôt : `Hostdebit-media/Rias-Concept` — URL : https://riasconcept.sarl/

## 1. Rôle stratégique

L’accueil présente RIAS Concept comme l’interlocuteur de l’organisation visuelle des sites industriels et logistiques au Maroc. Il articule trois expertises — plans de circulation, marquage au sol industriel et signalétique — sans remplacer les trois pages commerciales dédiées.

- Mot-clé principal stratégique : **organisation visuelle industrielle Maroc**.
- Intention : découverte commerciale et compréhension de l’offre globale.
- Zone prioritaire : Casablanca-Settat ; extension selon la couverture réelle confirmée.
- Audiences : responsables de site, HSE/QHSE, production, logistique, maintenance et achats.

Les mots-clés 2027 sont des hypothèses sémantiques. Aucun volume, CPC, position ou difficulté n’est mesuré dans le dépôt.

## 2. Inventaire du contenu actuel

| Bloc | Contenu extrait | Diagnostic |
|---|---|---|
| Hero | H1 « Organisation visuelle industrielle au Maroc » ; promesse sur la lisibilité des espaces et circulations ; introduction usines, entrepôts et plateformes logistiques ; trois services | Positionnement cohérent ; diagnostic des flux en amont insuffisamment explicite. |
| CTA hero | Devis, découverte des solutions, téléphone, WhatsApp | Bon parcours de contact ; conserver les événements analytics. |
| Secteurs | Industrie/production ; logistique/entreposage ; automobile/équipementiers ; agroalimentaire ; pharmaceutique/chimie ; bâtiments et espaces professionnels | Bonne couverture. Les six cartes renvoient à `/secteurs/`, pas à six pages distinctes. |
| Expertises | Marquage au sol ; signalétique industrielle ; plans de circulation ; maintenance et rénovation | Trois piliers identifiables ; intitulés des cartes à rendre plus descriptifs. |
| Méthode | Comprendre le site ; structurer la réponse ; déployer avec précision ; vérifier la lisibilité | Parcours clair, à garder aligné sur les opérations réellement exécutées. |
| Différenciation | Usages réels avant tracé ; cohérence plan/marquage/signalétique ; ancrage Casablanca-Settat ; cadrage en amont | Bon angle distinctif ; ne pas transformer ces éléments en garanties de résultats. |
| Réassurance | À propos, quatre guides, ressources, FAQ | Maillage interne à préserver. |
| Conversion finale | Étude et devis, formulaire, WhatsApp | CTA clair. |

## 3. Matrice de mots-clés

| Expression | Présence avant optimisation | Décision |
|---|---|---|
| organisation visuelle industrielle Maroc | H1, title, métadonnées | Cible principale de l’accueil. |
| organisation des flux industriels | Couverture partielle via « circulations » | Renforcer par « diagnostic des flux ». |
| organisation des espaces industriels | Couverture partielle | Propriétaire secondaire : `/expertises/`. |
| diagnostic des flux industriels | Non explicite dans le hero | Introduire comme différenciation. |
| organisation entrepôt logistique | « entrepôts », « plateformes logistiques » | Conserver sans répétition forcée. |
| marquage au sol industriel | Présent dans intro et carte | Mention + lien ; la page service garde la cible commerciale principale. |
| signalétique industrielle | Présent dans intro et carte | Mention + lien vers la page dédiée. |
| plan de circulation usine / entrepôt | Présent dans intro et carte | Mention + lien vers la page dédiée. |
| Casablanca-Settat | Hero et preuve d’entité | Conserver comme zone prioritaire, sans étendre la couverture sans validation. |

## 4. Ownership corrigé dans keyword-clusters.csv

- `organisation visuelle industrielle` → `/`
- `management visuel usine` et `organisation des espaces industriels` → `/expertises/`
- `organisation zones de travail usine`, `repérage visuel entrepôt`, `standardisation repères visuels usine`, `audit organisation visuelle usine` → `/methodologie/`
- `amélioration circulation interne industrie`, `organisation des flux logistiques` → `/plans-circulation-industrielle/`
- `méthode 5S marquage au sol` → `/marquage-au-sol-industriel/`

Il s’agit d’une décision d’architecture éditoriale, pas d’une cannibalisation mesurée. À confronter aux requêtes/pages Search Console.

## 5. Changements de cette PR

1. H1 plus naturel : « Organisation visuelle des sites industriels au Maroc ».
2. Title, meta description, Open Graph, Twitter et HTML initial alignés.
3. Introduction enrichie avec le diagnostic des flux.
4. Titres et descriptions des trois cartes d’expertise clarifiés.
5. Titre du bloc secteurs ajusté, car la liste inclut aussi les bâtiments professionnels.
6. Assertions SEO ajoutées pour le H1, title, description initiale et ownership du mot-clé large.
7. Réattribution des expressions du cluster à une URL propriétaire par intention.

Aucune URL, redirection, coordonnée, donnée légale, fonctionnalité de formulaire ou événement de conversion n’est modifié.

## 6. Garde-fous et validation

Ne pas inventer de volumes, positions, références clients, certifications, garanties, délais ou résultats. Les illustrations ne sont pas des photos de chantiers livrés. Les affirmations réglementaires nécessitent une source marocaine applicable et une relecture compétente.

Avant fusion : `npm run test:seo`, `npm run test:commercial`, `npm run build`, vérification du HTML prérendu, du rendu mobile/desktop, des liens internes et du domaine canonique.

**Limite :** aucune donnée Search Console, Keyword Planner, analytics ou CRM n’a été fournie. Cet audit repose sur le code et la stratégie versionnée.

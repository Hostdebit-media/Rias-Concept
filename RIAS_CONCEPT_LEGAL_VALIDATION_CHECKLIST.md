# RIAS Concept — Legal & Company Validation Checklist

**Date** : 24 décembre 2026  
**Source de comparaison** : pages publiques `/mentions-legales/`, `/politique-confidentialite/`, `/a-propos/` et `/contact/` sur `https://rias.hdmd.workers.dev/` vs `src/data/site.ts`.  
**Règle appliquée** : aucune information juridique ou fiscale non vérifiée n’est publiée comme définitive.

---

## 1. Éléments vérifiés (concordants entre production et dépôt local)

| Champ | Valeur publiée en production & reprise localement | Statut |
|-------|---------------------------------------------------|--------|
| Dénomination & forme | `RIAS Concept SARL` | Concordant (à confirmer sur RC/statuts) |
| Année de création | `2014` | Concordant |
| Capital social | `100 000 DH` | Concordant |
| Registre du commerce (RC) | `n° 307127 – Casablanca` | Concordant |
| ICE | `000083604000076` | Concordant |
| Siège social | `Lotissement El Azhar, partie 1-4, rue 3, n°150, 2e étage, appartement n°3, Hay Sidi Moumen, 20400 Casablanca, Maroc` | Concordant |
| Directeur de publication | `J.mellal` *(nom complet à confirmer pour présentation officielle)* | Concordant |
| E-mail de contact | `riasconceptmaroc@gmail.com` | Concordant *(ancien placeholder `contact@rias-concept.ma` supprimé)* |
| Téléphone & WhatsApp | `06 68 80 20 96` (`+212668802096`) | Concordant |
| Hébergement | `Cloudflare, Inc.`, 101 Townsend Street, San Francisco, CA 94107, États-Unis (offre Cloudflare Workers) | Concordant |

---

## 2. Informations manquantes ou à valider formellement (Approbation propriétaire requise)

| # | Sujet légal | Situation actuelle | Action / approbation requise |
|---|-------------|--------------------|------------------------------|
| 1 | **Identité légale exacte** | `RIAS Concept SARL` publiée en ligne | Confirmer que la raison sociale sur le modèle J du RC correspond exactement (ainsi que le nom complet du gérant / directeur de publication : `J.mellal`). |
| 2 | **Adresse du siège social** | Adresse Hay Sidi Moumen publiée | Confirmer que le siège n’a pas changé et autoriser son affichage public sur Google Business Profile si applicable. |
| 3 | **Identifiant Fiscal (IF)** | `[À confirmer par le propriétaire]` sur `/mentions-legales/` | Communiquer l’IF officiel ou confirmer s’il ne doit pas être affiché sur le site vitrine. |
| 4 | **Taxe Professionnelle (TP)** | `[À confirmer par le propriétaire]` sur `/mentions-legales/` | Communiquer le n° de TP officiel ou confirmer la mention souhaitée. |
| 5 | **RC et ICE** | Publiés (`307127` / `000083604000076`) | Relecture finale du propriétaire sur justificatif officiel récent. |
| 6 | **Responsable du traitement (confidentialité)** | `RIAS Concept SARL`, `riasconceptmaroc@gmail.com` | Confirmer la personne/fonction dédiée aux demandes d’accès, rectification et opposition. |
| 7 | **Durées de conservation des données** | `[À confirmer]` | Définir la durée précise pour : (a) leads non transformés, (b) dossiers clients, (c) journaux techniques serveur/Cloudflare. |
| 8 | **Sous-traitants et transferts hors Maroc** | Cloudflare, Inc. (États-Unis) identifié ; fournisseur e-mail `[À confirmer]` | Lister les sous-traitants finaux (Cloudflare, Resend ou autre prestataire e-mail, Google si GTM/GA4 activé) et mentionner les transferts internationaux éventuels. |
| 9 | **Formalités CNDP (Loi n° 09-08)** | Mention de prudence `[À confirmer]` sur `/confidentialite/` | Vérifier auprès d’un conseil juridique marocain si une déclaration/autorisation CNDP est requise dès l’activation du formulaire de contact et des transferts hors Maroc. |
| 10 | **Édition de la clause « absence de formulaire »** | La production Astro écrit *« Le site ne propose actuellement aucun formulaire »* ; le dépôt React local **inclut un formulaire** | Si l’option React est déployée, maintenir la politique de confidentialité synchronisée avec le fonctionnement réel (avec ou sans backend actif). |
| 11 | **Visuels et références** | 6 illustrations visuelles explicitement légendées | Confirmer qu’aucun visuel ne suggère une réalisation client réelle ; obtenir des autorisations écrites avant toute publication de photos de chantier ou logos clients. |

---

## 3. Règle de publication

Tant que les éléments #3, #4, #7, #8 et #9 ne sont pas validés par le propriétaire (et, pour la Loi 09-08/CNDP, par un conseil compétent au Maroc), les marqueurs explicites `[À confirmer]` **doivent rester visibles** ou être résolus avant l’ouverture commerciale officielle.

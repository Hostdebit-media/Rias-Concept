# RIAS Concept — Audit Légal, Confidentialité & CNDP (Maroc)

**URL auditée** : `https://rias.hdmd.workers.dev/` (`/mentions-legales/`, `/confidentialite/`)  
**Date** : 24 décembre 2026  
**Avertissement** : Cet audit technique ne constitue **pas** un avis juridique. Aucune conformité légale ne peut être certifiée sans justificatifs officiels et validation d’un conseil au Maroc.

---

## 1. Distinction stricte des informations

| Élément | Statut | Détail / observation |
|---|---|---|
| Dénomination (`RIAS Concept SARL`) | Publiée & cohérente | Reprise de l’ancien site prod — à confirmer sur modèle J du RC |
| Création (`2014`) & capital (`100 000 DH`) | Publiés & cohérents | À vérifier sur statuts / extrait RC récent |
| RC (`n° 307127 – Casablanca`) & ICE (`000083604000076`) | Publiés & cohérents | À vérifier sur justificatifs officiels |
| Adresse (`Hay Sidi Moumen, 20400 Casablanca`) | Publiée & cohérente | À confirmer avant inscription Google Business Profile |
| Directeur de publication (`J.mellal`) | Publié (incomplet) | Nom complet / qualité à confirmer |
| E-mail (`riasconceptmaroc@gmail.com`) | Publié & cohérent | Ancien placeholder `contact@rias-concept.ma` absent du bundle prod |
| Téléphone & WhatsApp (`06 68 80 20 96`) | Publiés & cohérents | Liens `tel:+212668802096` et `wa.me/212668802096` présents |
| Hébergeur (`Cloudflare, Inc.`, San Francisco, USA) | Publié | Conformité réelle avec `Server: cloudflare` |
| **Identifiant Fiscal (IF)** | **Manquant** | Marqué `[À confirmer par le propriétaire]` |
| **Taxe Professionnelle (TP)** | **Manquant** | Marqué `[À confirmer par le propriétaire]` |
| **Finalité & consentement formulaire** | **Publiés** | Case à cocher non pré-cochée présente sur `/contact/` |
| **Durées de conservation** | **Manquantes** | Marqué `[À confirmer]` |
| **Sous-traitant e-mail / transferts hors Maroc** | **Manquant** | Marqué `[À confirmer]` (Cloudflare + futur Resend/CRM) |
| **Cookies & mesure d’audience** | **Publié / conforme techniquement** | **0 cookie** et **0 GTM** chargés en production actuelle ; bannière consentement prévue si `VITE_GTM_ID` est ajouté |
| **Droits des personnes (Loi n° 09-08)** | **Publiés** | Droits d’accès, rectification et opposition mentionnés vers `riasconceptmaroc@gmail.com` |
| **Formalités CNDP (Loi n° 09-08)** | **Validation juridique requise** | Marqué `[À confirmer]` — vérifier déclaration/autorisation CNDP avant d’activer un stockage ou un transfert international via formulaire |

---

## 2. Cohérence éditoriale & commerciale vérifiée dans le bundle prod

- **Mentions trompeuses** : **0** fausse certification, **0** fausse référence client, **0** mention abusive d’`ISO 7010`, `époxy` ou `polyuréthane` détectée dans `index-7Xi8VMAT.js`.
- **Visuels** : légende explicite *« Illustration visuelle »* confirmée présente dans le bundle déployé.
- **Engagement contractuel** : les choix techniques, délais et prix sont explicitement subordonnés au cadrage / diagnostic de site.
- **Point d’attention** : l’utilisation d’une adresse `@gmail.com` pour la réception professionnelle et la confidentialité est réelle et cohérente, mais une adresse sur domaine propre renforcerait la crédibilité B2B et la délivrabilité (SPF/DKIM).

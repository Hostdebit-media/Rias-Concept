# RIAS Concept — Validation Livraison E-mail Staging

- **Date et heure** : 2026-12-24 10:00 UTC (`02:00 PST`)
- **Environnement testé** : Vérification des variables d’environnement locales (noms uniquement, aucune valeur affichée).
- **Résultat global** : **`NON TESTÉ` (bloqué : aucun secret configuré et staging non déployé)**

---

## 1. État des secrets

| Secret attendu | Présent localement | Présent sur `rias-concept` |
|---|---|---|
| `RESEND_API_KEY` | Non | Non vérifiable (`wrangler` non authentifié) |
| `CONTACT_TO_EMAIL` | Non | Non vérifiable |
| `CONTACT_FROM_EMAIL` | Non | Non vérifiable |
| `LEAD_WEBHOOK_URL` (alternative) | Non | Non vérifiable |

---

## 2. Exigences avant test réel

1. Choisir **Resend** (recommandé) ou un **webhook HTTPS CRM** sandbox autorisé.
2. Pour Resend : vérifier le domaine expéditeur (SPF + DKIM) et renseigner une adresse `CONTACT_FROM_EMAIL` sur ce domaine vérifié.
3. Confirmer la boîte de test interne autorisée pour `CONTACT_TO_EMAIL`.
4. Injecter les secrets via `wrangler secret put <NOM> --name rias-concept` (**jamais** dans le chat ni dans le code client).
5. Obtenir une **autorisation explicite** pour envoyer 1 e-mail de test sans donnée personnelle, puis vérifier sa réception effective (boîte principale + indésirables).

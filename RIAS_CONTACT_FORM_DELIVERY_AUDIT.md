# RIAS Concept — Audit Formulaire de Contact & Livraison des E-mails

**URL auditée** : `https://rias.hdmd.workers.dev/contact/` et `/api/contact`  
**Date** : 24 décembre 2026  
**Méthode** : inspection en lecture seule (`GET /api/contact`, analyse du bundle prod `index-7Xi8VMAT.js` et de `src/components/ContactForm.tsx` / `server.ts`). **Aucun `POST` réel ni aucune donnée personnelle n’ont été envoyés en production.**

---

## 1. Classification officielle

### Catégorie : **3. Fonctionnement non démontré / 4. Fonctionnalité serveur absente en production**
- **En local (Node/Express `server.ts`)** : le endpoint `/api/contact` est présent, durci et testé (`400`, `200` honeypot, `503` honnête sans clés, `429` rate-limit, zéro PII).
- **En production (`https://rias.hdmd.workers.dev/`)** : **aucun backend API n’est déployé**. `GET /api/contact` renvoie **`HTTP 200 text/html` (`2 547 B`, shell SPA)**.

---

## 2. Anomalie P1 critique détectée côté UX de repli (`POST-P1-02`)

Dans le bundle déployé (`ContactForm.tsx`) :
- Le formulaire affiche les boutons directs préremplis (**e-mail `mailto:`**, **téléphone**, **WhatsApp**) **uniquement** lorsque :
  1. `response.status === 503 && data.code === 'DELIVERY_NOT_CONFIGURED'`, **OU**
  2. `fetch()` lève une exception réseau (`catch`).
- Or, sur **Cloudflare Workers Static Assets**, un `POST /api/contact` ne renvoie pas un `503 DELIVERY_NOT_CONFIGURED` JSON : il renvoie soit un **`HTTP 200` HTML** (si fallback SPA), soit un **`HTTP 405 Method Not Allowed`** (sans corps JSON).
- Conséquence : `response.json().catch(() => ({}))` produit `{}`, ce qui fait tomber le formulaire dans **`kind: 'error'`** (*« Une erreur est survenue lors de l’envoi… »*) **sans afficher les boutons préremplis de repli** !

**Impact commercial élevé** : un prospect industriel qui remplit le formulaire en production risque d’abandonner au lieu de cliquer sur un e-mail prérempli ou WhatsApp.

---

## 3. Contrôle de chaque mécanisme de sécurité du formulaire

| Mécanisme | Local (`server.ts` + `ContactForm.tsx`) | Production (`rias.hdmd.workers.dev`) |
|---|---|---|
| Champs obligatoires (`name`, `company`, `email`) | Validés client + serveur | Validés client uniquement |
| Consentement explicite (`consent === true`) | Validé client + serveur | Validé client uniquement |
| Honeypot (`website_url`) | Présent client + rejet silencieux serveur (`200`, `accepted: false`) | Présent client, **aucun serveur pour filtrer** |
| Limite de taille (`32kb`) & anti-CRLF | Présents dans `server.ts` | **Absents en production** |
| Rate limiting par IP (`8 req / 15 min`) | Présent dans `server.ts` | **Absent en production** |
| Secrets (`RESEND_API_KEY`, `LEAD_WEBHOOK_URL`) | Serveur uniquement (`.env.example` vide) | Absents du bundle client (`PASS`) |
| Livraison e-mail réelle | **Non configurée (`503`)** | **Inexistante (pas de Worker API)** |
| Absence de faux succès | `PASS` (jamais de faux `200` succès) | `PASS` (ne simule pas un succès, mais tombe sur erreur générique) |

---

## 4. Protocole de test réel recommandé (après déploiement du Worker `/api/contact`)

**À ne PAS exécuter avant autorisation et configuration des secrets.**

1. Déployer le handler `/api/contact` en Worker Cloudflare (ou backend Node.js) avec `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (boîte interne autorisée) et `CONTACT_FROM_EMAIL` (**domaine vérifié SPF/DKIM**, car `onboarding@resend.dev` ne livre qu’au propriétaire du compte Resend).
2. Envoyer **1 soumission de test** sur staging avec un objet clairement identifié (`[TEST STAGING]`) et une adresse interne autorisée.
3. Vérifier simultanément :
   - Réponse HTTP `200` `{ success: true, accepted: true }`.
   - Absence totale de PII dans les logs Worker/serveur.
   - **Réception effective** de l’e-mail dans la boîte de destination (boîte principale et dossier indésirables).
4. Si le lancement se fait **sans** backend e-mail, corriger `ContactForm.tsx` pour toujours afficher le bloc `mailto:`/`tel:`/WhatsApp prérempli lorsque la réponse n’est pas un JSON `success: true` (ou retirer temporairement le bouton `POST` au profit de la génération directe `mailto:` / WhatsApp).

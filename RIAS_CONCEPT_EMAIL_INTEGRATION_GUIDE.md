# RIAS Concept — Email Integration Guide & Setup Checklist

**Date** : 24 décembre 2026  
**Statut** : **Backend sécurisé prêt et testé en mode non configuré (`HTTP 503` honnête) — en attente des identifiants fournisseur.**  
**Contrainte respectée** : Aucun identifiant inventé, aucun faux succès, aucune donnée personnelle dans les journaux.

---

## 1. Architecture actuelle de `/api/contact` (`server.ts`)

Le endpoint implémente déjà les garanties suivantes (toutes vérifiées par test HTTP local) :
- **Envoi strictement côté serveur** : les clés API ne sont jamais exposées au navigateur.
- **Validation stricte** : `name`, `company`, `email` requis ; format e-mail vérifié ; `consent === true` obligatoire ; taille JSON limitée à `32kb`.
- **Assainissement** : suppression des caractères de contrôle et retours ligne (anti-injection d’en-tête e-mail) et normalisation des libellés de service (`marquage`, `signaletique`, `plans`, `global`, `autre`).
- **Anti-spam** : double honeypot (`website_url` et `honeypot`, rejet silencieux HTTP `200` / `accepted: false`) + limitation de débit par IP (8 requêtes / 15 min → HTTP `429`).
- **Sécurité webhook sortant** : `LEAD_WEBHOOK_URL` exige HTTPS et bloque `localhost`, boucles locales, `.local`, `169.254.169.254` et réseaux privés RFC1918 (timeout `8s`).
- **Aucune fausse confirmation** : tant qu’aucun fournisseur n’est configuré, la réponse est HTTP `503` (`DELIVERY_NOT_CONFIGURED`) et `ContactForm.tsx` propose des boutons directs préremplis (**e-mail `mailto:`**, **téléphone**, **WhatsApp**).
- **Zéro donnée personnelle dans les logs** : seuls `{ service, status, provider, at }` sont écrits.

---

## 2. Fournisseur recommandé : **Resend** (déjà intégré dans `server.ts`)

### Pourquoi Resend
- Déjà codé dans `server.ts` (`POST https://api.resend.com/emails` avec `fetch` natif — **compatible Node.js ET Cloudflare Workers** sans SDK lourd).
- Compatible avec un domaine vérifié (SPF/DKIM) pour limiter le classement en spam.
- Alternative immédiate déjà prévue : webhook HTTPS (`LEAD_WEBHOOK_URL`) vers un CRM/automatisation.

### Point critique sur l’adresse expéditrice (`CONTACT_FROM_EMAIL`)
- `onboarding@resend.dev` (valeur de repli de test) **ne permet l’envoi qu’à l’adresse e-mail du propriétaire du compte Resend** en mode bac à sable.
- Pour une livraison fiable vers `riasconceptmaroc@gmail.com` (ou une boîte professionnelle dédiée), il faut **un domaine expéditeur vérifié** (SPF + DKIM) dans Resend, par exemple `no-reply@<domaine-verifie>`.

---

## 3. Variables & secrets à configurer (serveur uniquement)

| Variable | Obligatoire | Rôle | Emplacement |
|----------|-------------|------|-------------|
| `RESEND_API_KEY` | Oui (si Resend) | Clé API privée commençant par `re_...` | Env serveur / `wrangler secret put` |
| `CONTACT_TO_EMAIL` | Oui (si Resend) | Adresse de réception confirmée (ex. `riasconceptmaroc@gmail.com` ou boîte pro dédiée) | Env serveur / `wrangler secret put` |
| `CONTACT_FROM_EMAIL` | Recommandé | Adresse expéditrice sur domaine vérifié | Env serveur / `wrangler secret put` |
| `LEAD_WEBHOOK_URL` | Alternative | Endpoint HTTPS public de CRM / automatisation | Env serveur / `wrangler secret put` |

**Ne jamais** préfixer ces variables par `VITE_` (sinon elles seraient intégrées au bundle client public).

---

## 4. Déploiement du handler sur Cloudflare Workers (si Option A retenue)

Puisque Cloudflare Workers Static Assets n’exécute pas Express (`server.ts`), l’activation de `/api/contact` sur Cloudflare nécessite :
1. Porter uniquement la fonction `POST /api/contact` de `server.ts` vers un Worker léger (même logique `fetch` Resend, validation, honeypot, CRLF stripping et logs zéro PII).
2. Remplacer la Map de rate limiting en mémoire par **Cloudflare Rate Limiting** et/ou **Cloudflare Turnstile** (car les Workers sont distribués et sans état persistant).
3. Stocker les secrets via :
   ```bash
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put CONTACT_TO_EMAIL
   npx wrangler secret put CONTACT_FROM_EMAIL
   ```

---

## 5. Checklist d’activation propriétaire (prérequis avant tout test réel)

- [ ] Confirmer l’adresse officielle de réception des leads (`riasconceptmaroc@gmail.com` ou autre boîte professionnelle).
- [ ] Choisir le fournisseur : **Resend** (recommandé) ou **Webhook HTTPS CRM**.
- [ ] Si Resend : créer le compte, vérifier le domaine expéditeur (SPF/DKIM) et générer `RESEND_API_KEY`.
- [ ] Fournir les secrets de façon sécurisée (via les secrets d’environnement d’hébergement — **jamais** dans le chat ou le dépôt Git).
- [ ] Exécuter **un envoi réel de bout en bout** sur staging et confirmer manuellement la réception de l’e-mail (boîte principale et indésirables).

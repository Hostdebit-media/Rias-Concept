# RIAS Concept — Remédiation UX du Formulaire de Contact (`ContactForm.tsx`)

**Date** : 24 décembre 2026  
**Statut** : **Corrigé en local** (`tsc --noEmit` et `vite build` réussis).

---

## 1. Problème corrigé

Avant correction, si l’API `/api/contact` renvoyait une page HTML `HTTP 200` (fallback SPA sur Cloudflare Static Assets) ou un `HTTP 405`, `ContactForm.tsx` échouait silencieusement lors du `response.json()` et tombait dans un message d’erreur générique **sans proposer les boutons directs préremplis**.

---

## 2. Protections et parcours mis en place

1. **Vérification stricte de la réponse serveur** :
   - Contrôle du `Content-Type` (`application/json` obligatoire).
   - Contrôle du code HTTP (`404`, `405`, `503` → mode `not_configured`).
   - Validation du JSON (`object` non nul, non tableau).
   - **Aucun faux succès** : le message de confirmation (`kind: 'success'`) n’apparaît **que si** `response.ok && data.success === true && data.accepted === true`. Un `200` honeypot (`accepted: false`) ou ambigu ne déclenche jamais une fausse confirmation.
2. **Contacts directs de secours (coordonnées officielles vérifiées uniquement)** :
   - Affichés dans les états **`not_configured`** (boutons) **et `error`** (liens directs) :
     - E-mail prérempli (`mailto:riasconceptmaroc@gmail.com?subject=...&body=...`).
     - Téléphone (`tel:+212668802096` / `06 68 80 20 96`).
     - WhatsApp (`https://wa.me/212668802096`).
3. **Préservation des données saisies** :
   - En cas d’échec (`not_configured`, `error`, réseau), **aucun champ n’est effacé**.
   - Les champs ne sont réinitialisés qu’après un `accepted === true` confirmé par le backend.
   - **Aucune donnée personnelle** stockée dans `localStorage` ou `sessionStorage`.
4. **Accessibilité & anti-spam** :
   - Résumé d’erreurs focusable (`role="alert"`, `tabIndex={-1}`, `errorSummaryRef.current?.focus()`).
   - Région de statut dynamique `aria-live="polite"` avec focus automatique après réponse.
   - Labels `htmlFor`/`id`, `aria-invalid`, `aria-describedby`, honeypot `website_url`, consentement obligatoire lié à `/confidentialite/`.
   - Placeholders relevés de `/45` à `/60` et note finale de `/65` à `/72` pour un meilleur contraste.

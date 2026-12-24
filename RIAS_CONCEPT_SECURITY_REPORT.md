# RIAS Concept — Security Report

**Date** : 24 décembre 2026  
**Périmètre** : Frontend React/TypeScript, backend Express (`server.ts`), configuration de déploiement (`public/_headers`, `wrangler.jsonc`), dépendances npm/bun.

---

## 1. Contrôles de sécurité mis en place et vérifiés

| Domaine | Protection appliquée | Preuve / Test | Statut |
|---------|----------------------|---------------|--------|
| Validation serveur | Champs obligatoires (`name`, `company`, `email`), format e-mail, consentement explicite (`consent === true`), limite JSON `32kb`, suppression des caractères de contrôle et retours ligne (anti-injection d’en-tête e-mail) | `POST /api/contact` → `400` sur données manquantes, e-mail invalide, consentement `false` | `PASS` |
| Anti-spam | Double champ piège (`website_url` et `honeypot`) avec rejet silencieux (`200`, `accepted: false`) + limitation de débit par IP (8 requêtes / 15 min) | Requête honeypot → `200`, `accepted: false` ; 9e requête → `429` | `PASS` |
| Gestion des secrets | Aucune clé API dans le code client ni dans `.env.example` ; variables `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `LEAD_WEBHOOK_URL` strictement côté serveur | Audit statique + `.env.example` | `PASS` |
| Protection des appels sortants | Validation stricte de `LEAD_WEBHOOK_URL` (HTTPS obligatoire, blocage de `localhost`, boucles locales, `.local`, `169.254.169.254` et réseaux privés RFC1918) + délai d’expiration `8s` | Revue de `server.ts` (`isSafeWebhookUrl`) | `PASS` |
| En-têtes HTTP de sécurité | `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-DNS-Prefetch-Options: off`, retrait de `X-Powered-By` | `curl -sI http://127.0.0.1:3999/` + `public/_headers` | `PASS` |
| Confidentialité & logs | Journaux serveur limités au service normalisé, statut, fournisseur et horodatage ; aucun nom, e-mail, téléphone ou message journalisé ni transmis au `dataLayer` | Log réel vérifié lors du test `/api/contact` | `PASS` |
| Consentement mesure d’audience | Le script Google Tag Manager n’est chargé que si `VITE_GTM_ID` est valide (`GTM-...`) **et** après accord explicite de l’utilisateur via la bannière | Revue de `src/lib/analytics.ts` et `src/components/Layout.tsx` | `PASS` |
| Sécurité de rendu | Aucun usage de `dangerouslySetInnerHTML`, `innerHTML`, `window.alert` ou lien factice `href="#"` ; `rel="noopener noreferrer"` sur tous les liens externes (`target="_blank"`) | Grep statique : 0 occurrence | `PASS` |
| Dépendances | Audit des 258 paquets du projet via `bun audit` | `No vulnerabilities found (checked 258 packages)` | `PASS` |
| Intégrité du formulaire | Aucun faux succès : HTTP `503` explicite si aucun fournisseur d’envoi n’est configuré | Test réel `POST /api/contact` → `503` | `PASS` |

---

## 2. Points de vigilance résiduels

- **Limitation de débit en mémoire** : suffisante pour une instance Node.js unique, mais à remplacer par Cloudflare Rate Limiting / Turnstile si `/api/contact` est porté vers un Cloudflare Worker sans état.
- **Content-Security-Policy (CSP)** : non activée par défaut pour éviter de bloquer Google Fonts / GTM tant que le domaine final et les outils tiers ne sont pas figés ; à ajouter en phase de mise en ligne après inventaire exact des origines autorisées.
- **Conformité légale & CNDP (Loi 09-08)** : la durée exacte de conservation, la liste des sous-traitants d’envoi d’e-mail et les formalités CNDP doivent être confirmées par le propriétaire.
- **Stockage de l’en-tête serveur sur Cloudflare** : `public/_headers` couvre les en-têtes sur Cloudflare Workers Static Assets ; un test en environnement de staging sera requis après déploiement.

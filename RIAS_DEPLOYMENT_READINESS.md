# RIAS Concept — Deployment Readiness & Staging Checklist

**Date** : 24 décembre 2026  
**Verdict de préparation** : **`GO FOR STAGING`** *(non déployé — prêt pour validation en environnement de préproduction séparé `rias-concept`, **PAS encore prêt** pour bascule commerciale finale sans test d’e-mail réel et validation légale).*

---

## 1. Prérequis avant déploiement staging (à valider par le propriétaire)

1. Confirmer le **Worker de préproduction** (`rias-concept` dans `wrangler.jsonc` — ne pas écraser `rias` avant validation staging).
2. Confirmer le **compte Cloudflare** (`hdmd.workers.dev` ou autre compte) et la session `npx wrangler login`.
3. Activer dans Cloudflare Dashboard : **SSL/TLS → Edge Certificates → Always Use HTTPS** (renforce la redirection `301` de `worker/index.ts`).
4. Configurer les secrets côté Worker pour tester `/api/contact` :
   ```bash
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put CONTACT_TO_EMAIL
   npx wrangler secret put CONTACT_FROM_EMAIL
   ```
   *(Ou `LEAD_WEBHOOK_URL` si CRM HTTPS choisi.)*
   **Important** : `CONTACT_FROM_EMAIL` doit être une adresse sur un **domaine vérifié SPF/DKIM chez Resend**.
5. Recommandation production anti-abus : activer **Cloudflare Rate Limiting** sur `POST /api/contact` (et **Turnstile** si nécessaire) en complément du rate limiter en mémoire d’isolat.

---

## 2. Séquence de tests obligatoire sur staging (après autorisation de déploiement)

- [ ] `curl -sI http://<staging-url>/` → `301` vers `https://`
- [ ] `curl -sI https://<staging-url>/` → vérifier `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy-Report-Only`
- [ ] Tester les **19 règles `301` de `public/_redirects`** (`curl -sI`) : code `301`, bonne cible, 0 boucle
- [ ] `curl -sI https://<staging-url>/api/contact` → `HTTP 405` JSON (`Allow: POST`, pas de HTML SPA)
- [ ] Vérifier `GET https://<staging-url>/src/assets/images/rias_hero_entrepot_industriel_1798102565336.jpg` → ne sert plus d’image JPG
- [ ] Exécuter **1 soumission de test** avec une adresse interne autorisée et **confirmer la réception réelle de l’e-mail** (boîte principale + indésirables)
- [ ] Tester sur navigateur réel (375 / 390 / 768 / 1366 / 1920 px), console 0 violation CSP critique, Lighthouse & lecteur d’écran
- [ ] Planifier l’ajout éventuel d’`HTMLRewriter` dans `worker/index.ts` pour des aperçus sociaux `og:*` / `canonical` par page avant JS (`P2-02`)

---

## 3. Retour arrière (rollback) local

Toutes les versions antérieures des fichiers modifiés et les 6 JPG originaux sont conservés dans `.aistudio/remediation_backup/`.

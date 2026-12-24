# RIAS Concept — Verdict Final Staging (`rias-concept`)

- **Date et heure** : 2026-12-24 10:00 UTC (`02:00 PST`)
- **Worker cible** : `rias-concept` (staging uniquement)
- **Worker production `rias` (`https://rias.hdmd.workers.dev/`)** : **Intact — aucune modification**

---

## Verdict : **`STAGING BLOCKED`**

**Raison unique du blocage** : **absence d’authentification Cloudflare / CLI `wrangler` dans cet environnement** (ni `wrangler`, ni `.wrangler/`, ni `CLOUDFLARE_API_TOKEN`), empêchant l’exécution réelle de `npx wrangler deploy --name rias-concept` et la vérification live des redirections, headers et API sur le réseau Cloudflare.

*(Tous les contrôles locaux pré-déploiement sont **`PASS`** : `tsc --noEmit`, `vite build`, `0` JPG, `0` `.map`, `0` secret, `bun audit` `0` vulnérabilité / 258 paquets, `44` règles `301` sans boucle ni chaîne, et 12/12 tests `worker/index.ts`.)*

---

## Actions requises pour débloquer et valider le staging

1. **Authentifier Cloudflare** sur un poste autorisé (`npx wrangler login` et confirmer avec `npx wrangler whoami` que le compte correspond à `hdmd.workers.dev`).
2. **Déployer exclusivement sur le Worker `rias-concept`** :
   ```bash
   npx wrangler deploy --name rias-concept
   ```
3. **Activer Always Use HTTPS** dans Cloudflare Dashboard pour les pages statiques.
4. *(Si envoi automatique souhaité)* Configurer `RESEND_API_KEY`, `CONTACT_TO_EMAIL` et `CONTACT_FROM_EMAIL` (domaine vérifié SPF/DKIM) via `wrangler secret put ... --name rias-concept`, puis autoriser **1 e-mail de test** sans donnée personnelle.
5. **Exécuter la vérification en ligne** sur l’URL staging retournée par Wrangler : redirections `301`, headers (`HSTS`, `X-Frame-Options`, `CSP-Report-Only`), `GET /api/contact` → `405` JSON, absence des JPG, responsive multi-écrans et Lighthouse.
6. **Valider les éléments légaux / CNDP** (`IF`, `TP`, nom complet `J.mellal`, durées de conservation, sous-traitants, Loi 09-08) avant toute autorisation distincte de bascule vers `rias`.

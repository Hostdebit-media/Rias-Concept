# RIAS Concept — Comparaison Local / Staging Préparé vs Production (`rias`)

- **Date et heure** : 2026-12-24 10:00 UTC (`02:00 PST`)
- **Production actuelle (lecture seule, intacte)** : `https://rias.hdmd.workers.dev/` (Worker `rias`)
- **Staging préparé (non encore déployé)** : Worker `rias-concept` (build local `dist/` + `worker/index.ts`)

| Élément | Production `rias` (intacte) | Build local prêt pour `rias-concept` | Différence attendue |
|---|---|---|---|
| Pages & contenu | React 19 + Vite 8, 13 routes canoniques | Identiques (design & texte préservés) | Aucune régression |
| Images | 6 WebP (`895,9 KiB`) **+ 6 JPG (`5,5 Mo`) exposés** | 6 WebP (`898 Ko`) **+ 0 JPG** | **Amélioration** (−5,5 Mo exposés) |
| Redirections `301` | **0 redirection** (11 URLs Astro en soft-404) | **44 règles `301`** (`_redirects`) + **11 alias ajoutés** | **Correction P1** |
| Redirect `http://` → `https://` | **`HTTP 200` en clair** | `301` dans `worker/index.ts` *(+ Always Use HTTPS à activer)* | **Correction P1** |
| Headers sécurité | `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Options` | + **`HSTS`**, **`X-Frame-Options: DENY`**, **`CSP-Report-Only`** | **Correction P1/P2** |
| `/api/contact` | **`HTTP 200` shell HTML** (aucun Worker API) | **Worker `worker/index.ts`** (`405` GET, `413`/`415`/`400`, `200` honeypot, `503` honnête, Resend/webhook) | **Correction P1** |
| Repli `ContactForm` | Erreur générique sur HTML `200` / `405` | Détection `Content-Type` + boutons préremplis + `aria-live` + focus résumé | **Correction P1** |
| Contrastes secondaires | `/45`, `/50`, `/60`, `/65` | `/60` (placeholders), `/72` (clair), `/75`–`/80` (sombre) | **Correction P2** |
| Impact sur `rias` | **Aucune modification effectuée** | Strictement isolé (`rias-concept`) | Conforme |

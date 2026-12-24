# RIAS Concept — Audit Post-Déploiement (Rapport Exécutif)

**URL auditée** : `https://rias.hdmd.workers.dev/`  
**Date** : 24 décembre 2026  
**Mode** : **Audit strictement en lecture seule** (aucun fichier source modifié, aucun build exécuté, aucun déploiement, aucun `POST` réel en production).

---

## 1. Découverte majeure : la production a basculé vers React 19 + Vite 8

Contrairement à l’état observé plus tôt dans la journée (site Astro v7.5.3), le site **actuellement servi en production** sur `https://rias.hdmd.workers.dev/` est désormais la **nouvelle application React 19 + Vite 8 SPA** déployée sur **Cloudflare Workers Static Assets** :

| Élément | Projet local (`/app/applet`) | Production (`https://rias.hdmd.workers.dev/`) | Résultat |
|---|---|---|---|
| Framework | React `19.0.1` + Vite `8.3.0` + Tailwind CSS `4.3.3` | React 19 + Vite 8 SPA (`index-7Xi8VMAT.js`, `index-Bc1fihyO.css`) | **Aligné** (plus d’Astro en ligne) |
| Version / Build | `dist/assets/index-CdeDa8KY.js` (`730K`, non minifié/dev précédent) | `/assets/index-7Xi8VMAT.js` (`336 957 B` brut / `95 687 B` Brotli) | **Build prod différent** (hash distinct, minifié) |
| Pages | 13 routes canoniques + 20 entrées `ROUTE_ALIASES` | `sitemap.xml` = 13 URLs canoniques ; toutes routes inconnues → `HTTP 200` SPA shell | **Aligné mais soft-404** |
| Assets | 6 WebP (`895,9 KiB`) + 6 JPG hérités dans `dist/src` (`5,5 Mo`) | 6 WebP (`HTTP 200`, `immutable`) + JPG `/src/assets/images/*.jpg` **exposés publiquement (`HTTP 200`)** | **P2 : JPG hérités exposés** |
| API contact | Express `server.ts` (`POST /api/contact`, `503` honnête) | **`GET /api/contact` → `HTTP 200 text/html` (SPA fallback)** — **aucun Worker API déployé** | **P1 : bloquant commercial** |
| Redirections | Alias JS uniquement (`ROUTE_ALIASES`), **pas de `_redirects`** | **0 redirection HTTP `301`** ; 11 anciennes URLs Astro rendent une 404 client dans du `HTTP 200` | **P1 : perte SEO / soft-404** |
| Configuration Cloudflare | `wrangler.jsonc` (`name: "rias-concept"`, Static Assets seul) | Servi sur `rias.hdmd.workers.dev` avec en-têtes `public/_headers` actifs (`nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Options`) | **Aligné sur assets, conflit nom Worker** |

---

## 2. Synthèse des anomalies classées

- **P0 (Critique)** : **0** (aucune fuite de secret, aucune vulnérabilité de dépendance sur 258 paquets, aucun `sourceMappingURL` exposé).
- **P1 (Majeure)** : **4**
  1. **`POST-P1-01`** — Absence de backend `/api/contact` en production (`GET /api/contact` renvoie le shell HTML `2 547 B` `HTTP 200`).
  2. **`POST-P1-02`** — Repli UX imparfait de `ContactForm.tsx` si la réponse n’est pas un `503 DELIVERY_NOT_CONFIGURED` JSON (affichera une erreur générique au lieu des boutons directs préremplis `mailto:`/`tel:`/WhatsApp).
  3. **`POST-P1-03`** — **Aucune redirection HTTP `301`** sur les 25 anciennes URLs Astro + **11 URLs Astro manquantes** de `ROUTE_ALIASES` (pages 404 rendues en `HTTP 200` soft-404).
  4. **`POST-P1-04`** — **`http://rias.hdmd.workers.dev/` répond en `HTTP 200` en clair** (pas de redirection HTTP → HTTPS) et **HSTS absent**.
- **P2 (Importante)** : **4** (`POST-P2-01` en-têtes `CSP` et `X-Frame-Options` absents ; `POST-P2-02` anciens JPG `5,5 Mo` servis publiquement sous `/src/assets/images/` ; `POST-P2-03` absence de pré-rendu HTML statique pour SEO/aperçus sociaux par page ; `POST-P2-04` compléments légaux/CNDP `[À confirmer]`).
- **P3 (Mineure)** : **2** (`POST-P3-01` validation réelle `LCP/INP/CLS` et Lighthouse impossible sans navigateur headless ; `POST-P3-02` ajout éventuel de photos réelles de chantiers et domaine personnalisé).

---

## 3. Verdict global

### **NO-GO (exploitation commerciale via formulaire)** / **Utilisation vitrine par contact direct uniquement**
Le site vitrine React 19 + Vite 8 est rapide, propre, sans secrets exposés et visuellement structuré sur Cloudflare, mais **le formulaire de contact n’a aucun backend déployé en production** et **les anciennes URLs Astro / la redirection HTTP→HTTPS / les soft-404** ne sont pas encore traités.

Détail des scores et méthodes dans `RIAS_FINAL_GO_NO_GO.md`.

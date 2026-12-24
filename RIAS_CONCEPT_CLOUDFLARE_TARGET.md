# RIAS Concept — Cloudflare Worker Target Identification

**Date** : 24 décembre 2026  
**Statut** : **Ambiguïté documentée — confirmation propriétaire requise avant déploiement.**  
**Contrainte respectée** : Aucune valeur non vérifiée n’est devinée ; aucun déploiement effectué.

---

## 1. Preuves inspectées dans cet environnement

- **Dossier `.wrangler/` local** : absent.
- **CLI `wrangler` globale** : non installée (`wrangler not globally installed`).
- **Variables d’environnement Cloudflare** (`CLOUDFLARE_*`, `CF_*`) : aucune définie dans le conteneur.
- **Headers HTTP en production (`https://rias.hdmd.workers.dev/`)** :
  - `Server: cloudflare`
  - `Cache-Control: public, max-age=0, must-revalidate`
  - `Content-Type: text/html`
  - `Cf-Ray: a6eea3ccac678657-LHR`
- **Configuration locale (`/wrangler.jsonc`)** :
  ```jsonc
  {
    "$schema": "node_modules/wrangler/config-schema.json",
    "name": "rias-concept",
    "compatibility_date": "2026-12-24",
    "assets": {
      "directory": "./dist",
      "not_found_handling": "single-page-application",
      "html_handling": "auto-trailing-slash"
    }
  }
  ```

---

## 2. Résolution de l’ambiguïté : `rias` vs `rias-concept`

| Paramètre | Production observée | Dépôt local (`wrangler.jsonc`) | Certitude |
|-----------|---------------------|-------------------------------|-----------|
| Compte Cloudflare (`workers.dev` subdomain) | **`hdmd.workers.dev`** | Non spécifié | Sous-domaine vérifié via URL publique ; **Account ID exact = non vérifiable ici** |
| Nom du Worker | **`rias`** *(inféré du format `<worker>.<subdomain>.workers.dev`)* | **`rias-concept`** | **CONFLIT CONFIRMÉ** — un `wrangler deploy` local créerait un **nouveau Worker** `rias-concept.hdmd.workers.dev` au lieu de mettre à jour `rias.hdmd.workers.dev` |
| URL de production actuelle | `https://rias.hdmd.workers.dev/` | Non fixée dans `wrangler.jsonc` (`VITE_SITE_URL` par défaut = `https://rias.hdmd.workers.dev`) | Vérifiée (`HTTP 200`, Astro v7.5.3) |
| Répertoire de build | Généré par Astro (non accessible ici) | **`./dist`** (`vite build`) | Vérifié (`dist/` = ~`7,2 Mo` avec `dist/src` ; ~`1,7 Mo` sans `dist/src`) |
| Configuration Static Assets | Cloudflare Workers (mentionné sur `/mentions-legales/`) | `assets.directory = "./dist"`, `not_found_handling = "single-page-application"`, `html_handling = "auto-trailing-slash"` | Vérifié dans `wrangler.jsonc` |
| Routage API (`/api/contact`) | **Inexistant (`HTTP 404`)** | Défini uniquement dans **`server.ts` (Express)** — **non exécuté** par Cloudflare Workers Static Assets | Vérifié : requiert un entrypoint Worker `"main"` + binding `"ASSETS"` pour fonctionner sur Cloudflare |
| Variables d’environnement (publiques build) | Non observables côté client | `VITE_SITE_URL`, `VITE_GTM_ID` (optionnel) | Vérifié dans `.env.example` |
| Secrets requis (serveur / Worker) | Aucun (site statique sans formulaire) | `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` *(ou `LEAD_WEBHOOK_URL`)* | Aucun secret présent dans le dépôt |

---

## 3. Informations manquantes à obtenir du propriétaire (ou via `npx wrangler whoami`)

1. **Cloudflare Account ID** et e-mail du compte propriétaire du sous-domaine `hdmd.workers.dev`.
2. **Nom officiel du Worker cible** :
   - Remplacer `rias` *(attention : écrasera le site Astro en production)*, **OU**
   - Créer d’abord un Worker de préproduction séparé `rias-concept` *(recommandé pour les tests staging)*.
3. **Domaine personnalisé** : conserver `https://rias.hdmd.workers.dev` ou raccorder un domaine propre (ex. `rias-concept.ma` ou autre).
4. **Mode d’hébergement de `/api/contact`** :
   - Static Assets uniquement (sans formulaire serveur — repli `mailto:` / `tel:` / WhatsApp), **OU**
   - Worker hybride (`"main": "worker/index.ts"` + `"assets": { "directory": "./dist", "binding": "ASSETS" }`) avec secrets stockés via `wrangler secret put`.

---

## 4. Note sur le poids du dossier `dist/`

Le plugin `copy-unbundled-src-assets` dans `vite.config.ts` copie encore les 6 JPG d’origine (`5,5 Mo`) dans `dist/src/assets/images/`, alors que le site utilise exclusivement `public/images/*.webp` (`898 Ko`). Supprimer `dist/src` juste avant un déploiement statique (ou ajuster le plugin après accord) réduit le déploiement d’environ **76 %** (`~7,2 Mo` → `~1,7 Mo`).

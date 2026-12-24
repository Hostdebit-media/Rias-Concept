# RIAS Concept — Final Deployment Guide

> **Avertissement important** : Ne déployez rien sur `rias.hdmd.workers.dev` sans validation préalable du propriétaire. Le Worker actif exécute actuellement un site **Astro v7.5.3**, alors que ce dépôt est **React 19 / Vite 8 / Express**.

---

## Option A — Déploiement statique sur Cloudflare Workers Static Assets (sans backend `/api/contact`)

### 1. Préparer les variables d’environnement de build
Si un domaine personnalisé remplace `rias.hdmd.workers.dev`, définir :
```bash
VITE_SITE_URL=https://votre-domaine-confirme.ma
# Optionnel : uniquement si GTM est validé
# VITE_GTM_ID=GTM-XXXXXXX
```
Et mettre à jour en cohérence `public/robots.txt` et `public/sitemap.xml`.

### 2. Vérifier et compiler localement
```bash
npm run lint
npm run build
```

### 3. (Recommandé) Alléger `dist/` avant envoi
Le dossier `dist/src/assets/images/` contient les 6 anciens JPG (`5,5 Mo`) inutilisés par l’interface (l’application charge exclusivement `/images/*.webp`, `898 Ko`). Vous pouvez supprimer `dist/src` juste avant le déploiement statique :
```bash
rm -rf dist/src
```

### 4. Vérifier `wrangler.jsonc`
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
Confirmer le champ `"name"` (déployer d’abord sur un Worker de préproduction séparé, jamais directement par-dessus `rias` sans sauvegarde/validation).

### 5. Tester le déploiement (uniquement après accord)
```bash
npx wrangler deploy
```

### 6. Comportement du formulaire en mode statique pur
Sans backend `/api/contact`, le formulaire détecte automatiquement l’indisponibilité de l’envoi serveur et affiche les boutons directs préremplis (**e-mail `mailto:`**, **téléphone**, **WhatsApp**) sans jamais simuler un faux succès.

---

## Option B — Activer l’envoi automatique du formulaire `/api/contact`

### Sur un hébergement Node.js / Express
1. Configurer les variables d’environnement côté serveur (voir `.env.example`, **jamais** dans le frontend) :
   - `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (+ `CONTACT_FROM_EMAIL` sur un domaine vérifié), **ou**
   - `LEAD_WEBHOOK_URL` (HTTPS public uniquement, vérifié anti-SSRF).
2. Démarrer avec `npx tsx server.ts` (note : sous Node `v22.24.0`, `node server.ts` échoue directement sans `tsx` ni étape de compilation JS serveur).
3. Vérifier `POST /api/contact` avec une soumission réelle de bout en bout et confirmer la réception dans la boîte cible.

### Sur Cloudflare Workers
Porter la logique de validation/rate-limiting/Resend de `server.ts` dans un Worker Cloudflare (`main` + `assets` binding) avec `RESEND_API_KEY` et `CONTACT_TO_EMAIL` stockés via `wrangler secret put`. Ajouter Cloudflare Turnstile / Rate Limiting si nécessaire.

---

## Checklist post-déploiement (à exécuter sur URL de staging)

1. Vérifier HTTP `200` sur les 13 routes canoniques en accès direct (rafraîchissement F5).
2. Vérifier HTTP `404` / `noindex` sur une URL inexistante.
3. Vérifier les en-têtes `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` et `Cache-Control` via `curl -sI`.
4. Vérifier `sitemap.xml`, `robots.txt` et `favicon.svg`.
5. Ajouter des redirections HTTP `301` (`_redirects`) depuis les anciennes URLs Astro si bascule en production.
6. Soumettre le sitemap dans Google Search Console et vérifier les Core Web Vitals réels.

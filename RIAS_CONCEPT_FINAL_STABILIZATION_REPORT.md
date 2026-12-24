# RIAS Concept — Final Stabilization Report

**Date** : 24 décembre 2026  
**Statut** : **Phase de stabilisation terminée — aucune modification destructrice, aucun déploiement effectué.**

---

## 1. Résolution technique de `node server.ts` (Phase 5)

**Ancienne observation** : `timeout 1 node server.ts` avait retourné `exit code 1`.  
**Cause réelle prouvée** : **conflit de port (`EADDRINUSE: address already in use 0.0.0.0:8080`)** causé par le serveur de prévisualisation déjà actif sur le port `8080` — et **NON** une incompatibilité TypeScript !

### Preuve directe sur Node `v22.24.0`
Node `v22.24.0` active nativement le type-stripping TypeScript (`--experimental-strip-types`). L’exécution directe sur un port libre (`PORT=3998 NODE_ENV=production node server.ts`) a retourné :
- `GET /` → **`HTTP 200`**
- `GET /api/unknown` → **`HTTP 404`**
- `POST /api/contact` (payload valide sans identifiants e-mail) → **`HTTP 503`** (`DELIVERY_NOT_CONFIGURED`)
- Journal serveur : `{ service: 'plans', status: 'not_configured', provider: 'none' }` (**zéro PII**).

### Séquence de commandes standardisée et validée
| Usage | Commande recommandée | Compatibilité |
|-------|----------------------|---------------|
| Développement local | `npm run dev` (`tsx server.ts`) | Universelle (Node 18+) |
| Vérification TypeScript | `npm run lint` (`tsc --noEmit`) | Universelle |
| Build statique (`dist/`) | `npm run build` (`vite build`) | Universelle |
| Serveur de production Node.js | `PORT=3000 NODE_ENV=production node server.ts` *(ou `NODE_ENV=production npx tsx server.ts` si Node `< 22.6`)* | Node `22.6+` natif / `tsx` universel |
| Prévisualisation statique | `npm run preview` | Universelle |

*Aucune modification de `package.json` n’est nécessaire.*

---

## 2. Plan de test complet sur environnement de staging (Phase 6)

À exécuter **après** arbitrage de l’architecture et autorisation de déploiement sur un Worker de préproduction séparé (ex. `rias-concept`, jamais directement par-dessus `rias`).

### A. Tests autonomes (sans identifiants externes)
| # | Test | Critère de succès |
|---|------|-------------------|
| 1 | Accès direct (F5) aux 13 routes canoniques | `HTTP 200`, contenu et H1 uniques, `<link rel="canonical">` correct |
| 2 | Redirections HTTP `301` depuis les 25 URLs Astro | Toutes les anciennes URLs (`/services/*`, `/blog/*`, `/politique-confidentialite/`) redirigent proprement sans boucle ni 404 |
| 3 | Page 404 sur URL inexistante | Page 404 personnalisée avec `<meta name="robots" content="noindex,nofollow">` |
| 4 | Chargement des 6 images WebP | `HTTP 200`, `Content-Type: image/webp`, `alt` présent, légende *« Illustration visuelle »*, zéro 404 |
| 5 | Simulateur d’orientation | Calcul d’orientation cohérent, disclaimer visible, réinitialisation OK, préremplissage exact du formulaire `/contact/` |
| 6 | Validation client/serveur `/api/contact` | `400` sur champs manquants/e-mail invalide/consentement absent, `200` silencieux sur honeypot, `429` après 8 req/15 min |
| 7 | Responsive (375 px, 768 px, 1280 px, 1440 px) | Zéro débordement horizontal, menu mobile accessible (`Escape`), header sur une seule ligne |
| 8 | Console navigateur & réseau | Zéro erreur JS, zéro requête 4xx/5xx inattendue (hors `503` attendu si e-mail non configuré) |
| 9 | Accessibilité (clavier + lecteur d’écran + contraste) | Skip link `#contenu`, focus visible, accordéons et modale guides navigables au clavier, contrastes WCAG AA |
| 10 | En-têtes de sécurité staging (`curl -sI`) | Présence de `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cache-Control` immuable sur `/images/*` et `/assets/*` |
| 11 | Audit Lighthouse réel | Mesurer LCP, CLS, INP, Accessibilité, Bonnes pratiques, SEO sur desktop et mobile (fixer objectifs après mesure réelle) |
| 12 | Compatibilité Cloudflare Workers | `sitemap.xml`, `robots.txt`, `_headers`, `favicon.svg` servis correctement, SPA fallback actif |

### B. Tests nécessitant des identifiants ou une autorisation externe
- **Livraison réelle d’e-mail** : requiert `RESEND_API_KEY`, `CONTACT_TO_EMAIL` et `CONTACT_FROM_EMAIL` (domaine vérifié) ou `LEAD_WEBHOOK_URL` — vérifier la réception dans la boîte cible (et les spams).
- **Rate limiting / Turnstile sur Cloudflare Workers** : requiert le portage de `/api/contact` en Worker Cloudflare + règles/clés Turnstile éventuelles.
- **Google Search Console & GTM** : requiert la propriété vérifiée et `VITE_GTM_ID` officiel (si souhaité).
- **Déploiement staging / production** : requiert l’autorisation explicite du propriétaire et la confirmation du compte/Worker cible.

---

## 3. Décisions formelles requises du propriétaire avant tout déploiement

1. **Choix de l’architecture source unique** : **Option A (dépôt React + Vite + Worker `/api/contact` + `_redirects` 301)** *(recommandée)* ou **Option B (fournir et conserver le dépôt Astro actuel)**.
2. **Identification du Worker Cloudflare cible** : confirmer l’Account ID associé à `hdmd.workers.dev` et autoriser soit un **Worker de staging `rias-concept`** *(recommandé)*, soit le remplacement du Worker **`rias`**.
3. **Domaine canonique officiel** : conserver `https://rias.hdmd.workers.dev` ou fournir un domaine personnalisé.
4. **Activation du formulaire serveur** : choisir **Resend** *(avec domaine vérifié)*, **Webhook CRM HTTPS**, ou **mode statique pur** (liens directs `mailto:` / `tel:` / WhatsApp uniquement).
5. **Validation légale & CNDP** : fournir/valider `IF`, `TP`, nom complet de `J.mellal`, durées exactes de conservation, liste des sous-traitants et formalités Loi n° 09-08 / CNDP.
6. **Contenus & preuves terrain** : valider les spécifications techniques (matériaux, normes, zone exacte hors Casablanca-Settat) et fournir des photographies réelles autorisées dès que disponibles.
7. **Nettoyage du bundle `dist/`** : autoriser le retrait de `dist/src` (`5,5 Mo` d’anciens JPG dupliqués) lors du build de déploiement Cloudflare.

---

## 4. Livrables générés pendant cette phase de stabilisation

1. `RIAS_CONCEPT_ARCHITECTURE_DECISION.md`
2. `RIAS_CONCEPT_CLOUDFLARE_TARGET.md`
3. `RIAS_CONCEPT_EMAIL_INTEGRATION_GUIDE.md`
4. `RIAS_CONCEPT_LEGAL_VALIDATION_CHECKLIST.md`
5. `RIAS_CONCEPT_FINAL_STABILIZATION_REPORT.md`

# RIAS Concept — Launch Blockers & Owner Decisions

Avant tout lancement commercial officiel et avant toute mise en ligne sur Cloudflare Workers, les points suivants nécessitent une confirmation explicite du propriétaire. **Aucune de ces informations n’a été inventée.**

---

## Bloquants critiques (NO-GO tant que non résolus)

1. **Unification site de production (Astro) vs dépôt local (React)**  
   - La production `https://rias.hdmd.workers.dev/` exécute actuellement un site **Astro v7.5.3** (25 URLs, 0 image, pas de formulaire).  
   - Le dépôt local est une application **React 19 / Vite 8 / Express**.  
   - `wrangler.jsonc` local vise `"name": "rias-concept"`, alors que le Worker actif répond sur `rias.hdmd.workers.dev`.  
   - **Action requise** : décider quel dépôt devient la source officielle et confirmer le nom du Worker cible avant tout déploiement.

2. **Activation de l’envoi réel du formulaire de contact**  
   - Actuellement, sans `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (ou `LEAD_WEBHOOK_URL`), `/api/contact` retourne honnêtement HTTP `503` et propose des liens directs préremplis (`mailto:`, `tel:`, WhatsApp).  
   - De plus, Cloudflare Workers Static Assets ne lance pas `server.ts` (Express) : si l’application React est déployée sur Cloudflare Workers, l’endpoint `/api/contact` devra être porté dans un Worker/Function (ou hébergé séparément).  
   - **Action requise** : fournir les identifiants du fournisseur e-mail/CRM (ou confirmer que le contact direct `mailto:` / `tel:` / WhatsApp suffit au lancement).

3. **Confirmation du domaine canonique final**  
   - Actuellement configuré sur `https://rias.hdmd.workers.dev` dans `src/data/site.ts`, `index.html`, `public/robots.txt` et `public/sitemap.xml`.  
   - **Action requise** : confirmer s’il faut basculer vers un domaine propre (ex. domaine `.ma` ou `.com`).

---

## Points importants à confirmer avant campagne commerciale

4. **Compléments légaux & CNDP (Loi n° 09-08)**  
   - Déjà vérifiés depuis la production : `RIAS Concept SARL`, création `2014`, capital `100 000 DH`, RC `n° 307127 – Casablanca`, ICE `000083604000076`, siège Hay Sidi Moumen, directeur de publication `J.mellal`, `riasconceptmaroc@gmail.com`, `06 68 80 20 96`, hébergement Cloudflare, Inc.  
   - Reste à confirmer : Identifiant fiscal (`IF`), Taxe professionnelle (`TP`), durée exacte de conservation des demandes de contact, sous-traitants e-mail, formalités déclaratives CNDP éventuelles.

5. **Validation métier & technique terrain**  
   - Matériaux / revêtements réellement proposés (résines, peintures, adhésifs), contraintes de préparation de surface, périmètre géographique exact hors Casablanca-Settat, modalités d’entretien/maintenance et normes applicables (ex. pictogrammes ISO 7010).

6. **Preuves visuelles et références clients**  
   - Les 6 visuels WebP actuels sont des **illustrations visuelles** clairement légendées.  
   - Fournir dès que possible des photographies réelles autorisées de chantiers, d’équipe et des cas clients validés par écrit.

7. **Script de démarrage serveur Node.js**  
   - Sous Node `v22.24.0`, `package.json` `"start": "node server.ts"` échoue (`tsx server.ts` ou compilation TypeScript/esbuild requise pour un hébergement Node.js classique).

8. **Mesure d’audience (optionnel)**  
   - Fournir `VITE_GTM_ID` officiel si un suivi externe Google Tag Manager / GA4 est souhaité (désactivé tant que non renseigné).

9. **Optimisation du poids du déploiement statique**  
   - `vite.config.ts` copie encore les 6 JPG d’origine (`5,5 Mo`) dans `dist/src/assets/images/` via le plugin `copy-unbundled-src-assets` (non référencés par l’application). Retirer ce dossier du bundle déployé ramènera le poids total de `dist/` à ~`1,7 Mo`.

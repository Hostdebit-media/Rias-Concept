# RIAS Concept — Plan de Correction Priorisé (Roadmap Production)

**Date** : 24 décembre 2026  
**Statut** : Recommandations uniquement (aucune correction appliquée durant cet audit en lecture seule).

---

| ID | Priorité | Ressource / Page | Problème | Impact commercial | Correction proposée | Risque | Validation |
|---|---|---|---|---|---|---|---|
| `POST-P1-01` | **P1** | `/api/contact` (Cloudflare) | Aucun Worker API déployé (`GET /api/contact` → `HTTP 200` shell SPA) | Leads perdus : aucun envoi automatique | Porter la logique `POST /api/contact` de `server.ts` dans un Worker Cloudflare (`main` + binding `ASSETS`) + secrets `wrangler secret put` (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` sur domaine vérifié) + Rate Limiting / Turnstile | Moyen | Test réel `POST` staging avec adresse interne + réception confirmée |
| `POST-P1-02` | **P1** | `src/components/ContactForm.tsx` | Réponse HTML `200` / `405` tombe dans `kind: 'error'` sans les boutons préremplis `mailto:`/`tel:`/WhatsApp | Abandon de prospects sur la page Contact | Traiter toute réponse non-JSON / `405` / `503` (ou absence de `success: true`) comme `not_configured` afin de toujours afficher les liens directs préremplis | Faible | Test manuel / mock réponse `200 text/html` et `405` |
| `POST-P1-03` | **P1** | `public/_redirects` & `src/data/site.ts` | 0 redirection HTTP `301` depuis les 25 anciennes URLs Astro ; **11 URLs** affichent une 404 client en `HTTP 200` (soft-404) | Perte de trafic SEO acquis + mauvaise expérience | Ajouter `public/_redirects` (`301`) pour les **19 anciennes URLs non exactes** + ajouter les 11 manquantes à `ROUTE_ALIASES` | Faible | `curl -sI` vérifiant `HTTP 301` + bonne cible sur les 19 URLs |
| `POST-P1-04` | **P1** | Cloudflare SSL/TLS & `public/_headers` | `http://rias.hdmd.workers.dev/` sert `HTTP 200` en clair ; en-tête `Strict-Transport-Security` absent | Risque sécurité transport + duplication SEO HTTP/HTTPS | Activer **Always Use HTTPS** dans Cloudflare + ajouter `Strict-Transport-Security: max-age=31536000; includeSubDomains` dans `public/_headers` | Faible | `curl -sI http://...` → `301 https://...` + header HSTS présent |
| `POST-P2-01` | **P2** | `public/_headers` | En-têtes `X-Frame-Options` et `Content-Security-Policy` absents | Exposition clickjacking / XSS futur | Ajouter `X-Frame-Options: DENY` et une `CSP` progressive (d’abord `Report-Only`) autorisant `'self'`, Google Fonts et éventuel GTM | Faible/Moyen | Vérifier console 0 blocage CSP + `curl -sI` |
| `POST-P2-02` | **P2** | `dist/src/assets/images/` | 6 anciens JPG (`5,5 Mo`) exposés publiquement (`HTTP 200`) | Poids déploiement inutile (+76 %) | Exclure `dist/src` du déploiement statique Cloudflare (après vérification qu’aucune route n’utilise `/src/assets/...`) | Faible | `GET /src/assets/...jpg` ne sert plus l’image |
| `POST-P2-03` | **P2** | Architecture SEO (SPA) | HTML initial identique sur les 13 routes (canonical/OG de l’accueil sans JS) | Aperçus sociaux LinkedIn/WhatsApp génériques pour les sous-pages | Ajouter un pré-rendu HTML statique léger (SSG par route) ou injecter les balises `og:*`/`canonical` côté Worker Cloudflare | Moyen | `curl` sans JS sur `/marquage-au-sol-industriel/` montre le bon `<title>`/`canonical` |
| `POST-P2-04` | **P2** | `/mentions-legales/`, `/confidentialite/` | Champs `[À confirmer]` (`IF`, `TP`, conservation, sous-traitants, CNDP) | Risque juridique / crédibilité | Valider avec le propriétaire et un conseil juridique marocain (Loi 09-08) puis mettre à jour les deux pages | Faible | Relecture validée propriétaire |
| `POST-P2-05` | **P2** | Accessibilité (contrastes) | Textes secondaires `/50`–`/60` potentiellement sous `4,5:1` | Lisibilité réduite | Contrôler dans Lighthouse/DevTools et ajuster au besoin vers `/70`–`/75` | Faible | Audit contraste WCAG 2.2 AA |
| `POST-P3-01` | **P3** | Performance / CWV | `LCP`, `INP`, `CLS`, `FCP` non mesurés dans ce conteneur | Visibilité incomplète | Lancer PageSpeed Insights (mobile + desktop) et optimiser l’image héro (`253,5 KiB`) en conséquence | Faible | Rapport Lighthouse archivé |
| `POST-P3-02` | **P3** | Identité & preuves | Sous-domaine `workers.dev`, `@gmail.com`, illustrations visuelles | Confiance B2B perfectible | Raccorder un domaine propre, une boîte pro vérifiée SPF/DKIM et des photos réelles autorisées | Faible | Domaine DNS + SPF/DKIM + validation propriétaire |

---

## Ordre d’exécution recommandé

1. **Lot 1 (immédiat, sans risque)** : `POST-P1-04` (HTTPS + HSTS), `POST-P1-03` (`_redirects` 301 + alias manquants), `POST-P1-02` (repli formulaire direct prérempli), `POST-P2-01` (`X-Frame-Options` + CSP `Report-Only`), `POST-P2-02` (retrait `dist/src`).
2. **Lot 2 (commercial critique)** : `POST-P1-01` (Worker Cloudflare `/api/contact` + Resend domaine vérifié + test réel) + `POST-P2-04` (validation légale/CNDP).
3. **Lot 3 (croissance SEO & mesure)** : `POST-P2-03` (pré-rendu HTML/OG par route), `POST-P2-05` (contrastes vérifiés), `POST-P3-01` (PageSpeed Insights), `POST-P3-02` (domaine propre & photos réelles).

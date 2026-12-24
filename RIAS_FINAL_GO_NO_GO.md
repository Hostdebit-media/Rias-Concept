# RIAS Concept — Verdict Final Post-Déploiement (GO / NO-GO)

**Site audité** : `https://rias.hdmd.workers.dev/`  
**Date** : 24 décembre 2026  

---

## 1. Verdict final

# **NO-GO** *(pour l’exploitation commerciale reposant sur le formulaire de contact)*

*(En mode **vitrine informative avec contact direct `mailto:` / `tel:` / WhatsApp**, le site fonctionne déjà proprement mais requiert 4 corrections P1 rapides : redirection HTTP→HTTPS, `_redirects` 301 des anciennes URLs Astro, repli prérempli sur `ContactForm`, et déploiement d’un Worker `/api/contact`.)*

---

## 2. Tableau des scores sur 100 & méthode de notation

*Chaque score reflète exclusivement les preuves réellement vérifiées lors de cet audit en lecture seule. Aucun point n’est accordé aux tests marqués `NOT TESTABLE`.*

| Dimension | Score | Justification factuelle | Éléments non testés |
|---|---:|---|---|
| **Technique** | **62 / 100** | React 19 + Vite 8 proprement déployé, `tsc` OK, `robots.txt`/`sitemap.xml`/`favicon.svg` valides ; pénalisé par l’absence de Worker `/api/contact`, absence de 301, soft-404 généralisés et exposition `dist/src` | Logs Cloudflare Workers |
| **SEO** | **58 / 100** | `sitemap.xml` (13 URLs), `robots.txt`, contenu B2B Maroc propre, zéro fausse donnée ; pénalisé par `0` redirection `301` depuis les 25 URLs Astro (11 en 404 client `HTTP 200`), pas de pré-rendu HTML par route (`og:*`/canonical identiques sans JS), `http://` sans redirection `301`, sous-domaine `workers.dev` | Google Search Console, Google Business Profile |
| **Performance** | **78 / 100** | **Points mesurés excellents** : HTML `735 B` Brotli, JS `93,4 KiB` Brotli, CSS `6,3 KiB` Brotli, TTFB `74–141 ms`, HTTP/3, cache `immutable`, 6 WebP (`895,9 KiB`) ; pénalisé par JPG hérités exposés (`5,5 Mo`) et `LCP/INP/CLS` non mesurables ici | `LCP`, `INP`, `CLS`, `FCP`, Lighthouse |
| **Sécurité** | **70 / 100** | 0 vulnérabilité (`bun audit`, 258 paquets), 0 secret exposé, 0 source map publique, 0 cookie, `nosniff`/`Referrer-Policy`/`Permissions-Policy` actifs, 0 XSS dans `src/` ; pénalisé par `http://` sans redirection HTTPS, `HSTS` absent, `CSP` et `X-Frame-Options` absents | Rate-limit / sécurité `POST /api/contact` en prod |
| **UX / UI** | **76 / 100** | Charte premium cohérente (`#142737`, `#A64A1D`, `#D98148`, `#F7F6F1`), typographies `Manrope`/`DM Sans`, structure claire, simulateur indicatif, illustrations honnêtes ; pénalisé par le repli d’erreur générique probable du formulaire en production | Captures réelles `375 / 390 / 768 / 1366 / 1920 px` |
| **Accessibilité** | **72 / 100** | Bon socle code (skip link, `lang="fr"`, ARIA menus/accordéons/modale, `:focus-visible`, `prefers-reduced-motion`, labels explicites) ; pénalisé par l’absence de vérification navigateur/lecteur d’écran et quelques textes secondaires `/50`–`/60` à vérifier | Contrastes calculés, navigation SR (NVDA/VoiceOver), zoom `200 %` |
| **Conversion B2B** | **48 / 100** | Proposition de valeur, services, FAQ, téléphone, e-mail et WhatsApp clairs ; **fortement pénalisé** par l’absence d’API `/api/contact` en production **et** la perte du repli prérempli quand `/api/contact` renvoie HTML `200` / `405` | Soumission réelle & taux de conversion |

---

## 3. Résumé pour le propriétaire (9 points obligatoires)

1. **État réel de la production** : `https://rias.hdmd.workers.dev/` sert désormais **la nouvelle SPA React 19 + Vite 8** sur Cloudflare Workers Static Assets (remplaçant le précédent site Astro).
2. **Points vérifiés et réussis** : rapidité edge (`TTFB 74–141 ms`, Brotli, HTTP/3), 6 WebP (`895,9 KiB`), `robots.txt` et `sitemap.xml` (13 URLs), coordonnées vérifiées (`riasconceptmaroc@gmail.com`, `06 68 80 20 96`, RC/ICE), 0 secret exposé, 0 source map, 0 vulnérabilité (`bun audit`), 0 promesse non vérifiée (`ISO 7010`, `époxy`, etc.), 0 cookie/tracker.
3. **Problèmes détectés** : 0 `P0`, 4 `P1` (pas de backend `/api/contact`, repli `ContactForm` imparfait face au shell SPA/405, 0 redirection `301` + 11 URLs Astro en soft-404, `http://` sans redirection HTTPS + HSTS absent), 5 `P2` (`CSP`/`X-Frame-Options`, `5,5 Mo` de JPG exposés sous `/src/assets/images/`, absence de pré-rendu HTML par route, compléments légaux/CNDP, contrastes secondaires à vérifier), 2 `P3`.
4. **Risques commerciaux** : perte potentielle de leads sur le formulaire en production, baisse de trafic organique issu des anciennes URLs Astro, aperçus sociaux génériques lors du partage de sous-pages.
5. **Informations manquantes** : `IF`/`TP`, nom complet de `J.mellal`, durées de conservation, sous-traitants, formalités CNDP (Loi 09-08), identifiants fournisseur e-mail (`RESEND_API_KEY` + domaine vérifié), confirmation domaine personnalisé.
6. **Corrections prioritaires** : (1) Always Use HTTPS + HSTS + `X-Frame-Options` + CSP `Report-Only`, (2) `_redirects` `301` + 11 alias manquants, (3) repli direct prérempli universel dans `ContactForm.tsx`, (4) Worker Cloudflare `/api/contact` + Resend + retrait `dist/src`.
7. **Tests non exécutés** : `POST /api/contact` réel en prod (interdit en lecture seule), livraison d’e-mail réelle, Lighthouse / `LCP`/`INP`/`CLS`, captures multi-écrans, lecteur d’écran, Google Search Console, logs Cloudflare.
8. **Décisions nécessaires du propriétaire** : (a) choisir entre **activer un Worker `/api/contact` (Resend / webhook CRM)** ou **passer en contact direct uniquement**, (b) confirmer le **domaine officiel** et la **boîte e-mail pro**, (c) valider les **éléments légaux/CNDP**, (d) autoriser le **lot de corrections techniques**.
9. **Verdict final** : **NO-GO** tant que la soumission réelle du formulaire et les 4 correctifs `P1` ne sont pas en place et re-validés.

# RIAS Concept — Ultimate Project Audit

**Date** : 24 décembre 2026  
**Périmètre** : Dépôt local (`React 19 + Vite 8 + Tailwind CSS 4 + Express 4`) + crawl lecture seule de la production (`https://rias.hdmd.workers.dev/`).  
**Statut global** : **PASS (code local durci & compilé) / NO-GO lancement commercial automatique tant que l’envoi d’e-mail et l’alignement Worker ne sont pas confirmés**.

---

## 1. Synthèse exécutive

L’audit complet a révélé un écart structurel majeur qui n’avait pas été signalé dans les rapports précédents :

- **Site en production (`https://rias.hdmd.workers.dev/`)** : site statique généré avec **Astro v7.5.3**, exposant **25 URLs** dans `sitemap-0.xml`, **0 image**, et **aucun formulaire de contact** (liens `mailto:`, `tel:`, WhatsApp uniquement).
- **Dépôt local** : application **React 19.0.1 / Vite 8.3.0 / Tailwind CSS 4.3.3 / Express 4.21.2** avec routage client, 13 routes canoniques, 6 visuels générés (illustrations visuelles converties en WebP), simulateur d’orientation et backend `/api/contact`.
- **Nom du Worker** : `wrangler.jsonc` local déclare `"name": "rias-concept"`, alors que la production active répond sur `rias.hdmd.workers.dev`. Aucun déploiement automatique n’a été lancé pour éviter tout écrasement accidentel.

---

## 2. Constats majeurs corrigés directement

1. **Coordonnées fictives remplacées par les faits vérifiés de production** : l’ancienne adresse placeholder `contact@rias-concept.ma` a été remplacée par les données publiées sur `https://rias.hdmd.workers.dev/` (`RIAS Concept SARL`, créée en 2014, capital `100 000 DH`, RC `n° 307127 – Casablanca`, ICE `000083604000076`, adresse Hay Sidi Moumen, directeur de publication `J.mellal`, `riasconceptmaroc@gmail.com`, `06 68 80 20 96`, WhatsApp `https://wa.me/212668802096`, hébergement Cloudflare, Inc.).
2. **Routage propre (History API)** : abandon du hash routing (`#/...`) au profit d’URLs propres (`window.history.pushState` + `popstate`), redirection automatique des anciens alias (y compris les URLs du site Astro en production) et migration transparente si un visiteur arrive sur un lien `#/...`.
3. **Architecture modulaire** : découpage de l’ancien `src/App.tsx` monolithique (1 638 lignes) en modules typés et maintenables (`src/data/site.ts`, `src/lib/seo.ts`, `src/lib/analytics.ts`, `src/components/OptimizedImage.tsx`, `src/components/Layout.tsx`, `src/components/Simulator.tsx`, `src/components/ContactForm.tsx`, `src/App.tsx`).
4. **Optimisation des images** : conversion des 6 JPG (`5,5 Mo`) en WebP optimisés dans `public/images/` (`898 Ko`, soit **−84 %**), suppression de l’animation `animate-pulse` sur l’image héro, ajout des attributs `width`/`height`, `loading`/`decoding`/`fetchPriority` et de légendes explicites *« Illustration visuelle »*.
5. **Sécurité & intégrité du formulaire** : durcissement complet de `/api/contact` (limitation de débit par IP, validation stricte serveur, sanitisation CRLF, consentement explicite, honeypot `website_url` + `honeypot`, blocage SSRF sur `LEAD_WEBHOOK_URL`, journaux sans données personnelles, HTTP `503` honnête sans faux succès quand aucun fournisseur e-mail n’est configuré, et solution de repli directe par e-mail prérempli / téléphone / WhatsApp).
6. **Bug réel détecté et corrigé pendant les tests QA** : incohérence entre le champ `website_url` envoyé par le formulaire et `req.body.honeypot` attendu par `server.ts`, entre `data.error` (serveur) et `data.message` (client), et normalisation des libellés longs de services côté serveur.
7. **SEO & accessibilité** : métadonnées dynamiques complètes (title, description, robots, canonical, OpenGraph `fr_MA`, Twitter Card), JSON-LD factuel (`Organization`, `WebSite`, `BreadcrumbList`, `Service`), `sitemap.xml` aligné sur 13 routes canoniques, `robots.txt`, lien d’évitement, navigation clavier/Escape, `aria-expanded`/`aria-controls`/`role="alert"`, contrastes WCAG AA et respect de `prefers-reduced-motion`.

---

## 3. Points non résolus (actions propriétaire requises)

- Confirmation du domaine final (`rias.hdmd.workers.dev` vs domaine dédié) et du nom de Worker cible.
- Choix de la stack de production (déploiement de l’application React unifiée ou conservation d’Astro).
- Fourniture des identifiants d’envoi d’e-mail (`RESEND_API_KEY` + `CONTACT_TO_EMAIL` ou `LEAD_WEBHOOK_URL`) et adaptation Cloudflare Worker/Function si l’envoi automatique doit fonctionner sur Cloudflare Workers Static Assets.
- Compléments légaux/CNDP (`IF`/`TP`, durées exactes de conservation, liste des sous-traitants, formalités Loi 09-08).
- Remplacement éventuel des illustrations visuelles par des photographies réelles autorisées de chantiers clients.
- Validation technique terrain (revêtements, compatibilité supports, normes applicables, zone géographique au-delà de Casablanca-Settat).
- Identifiant `VITE_GTM_ID` officiel si une mesure d’audience externe est souhaitée.
- Note technique : `dist/src/assets/images/` contient encore la copie des anciens JPG (`5,5 Mo`) issue du plugin `copy-unbundled-src-assets` de `vite.config.ts` (conservé conformément au commentaire système du template) ; un nettoyage avant déploiement statique permettra de réduire le bundle final à ~`1,7 Mo`.

---

## 4. Inexactitudes relevées dans les rapports QA précédents

- Le précédent rapport affirmait un envoi réel de formulaire en `PASS`, alors qu’il s’agissait d’un état simulé sans fournisseur configuré.
- Il affirmait l’absence de coordonnées placeholder, alors que `contact@rias-concept.ma` était encore présent dans le code local.
- Il ne signalait pas que la production `rias.hdmd.workers.dev` exécute un site Astro différent du dépôt React local.
- Il validait le SEO/canonical malgré l’ancien routage par hash (`#/`) et l’absence de JSON-LD ou de `noindex` sur la page 404.

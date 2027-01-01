# RIAS Concept — rapport QA, accessibilité, performance et CSP (release du 27 décembre 2026)

> Périmètre : site en production `https://riasconcept.sarl/` après déploiement du commit `832a632` (Workers Builds et workflows `validate` verts). Outils : Playwright 1.66.1 (Chrome système), axe-core 4.14.1 via `@axe-core/playwright`, Lighthouse 13.9.1. Les chiffres ci-dessous proviennent des exécutions du 27 décembre 2026 ; ils ne constituent pas une mesure terrain (CrUX/RUM).

## 1. Synthèse

| Domaine | Résultat |
|---|---|
| Routes | 17 routes canoniques × 5 viewports (320, 390, 768, 1440, 1920) : 85 chargements, HTTP 200, un seul `<h1>` par page, aucun débordement horizontal |
| Accessibilité automatisée | 17 routes × 2 viewports (390, 1440) = 34 analyses axe (WCAG 2.0/2.1/2.2 A/AA + best-practice) : **0 violation** |
| Clavier | Lien d’évitement, menus Expertise/mobile, focus visible, soumission invalide du formulaire : conformes |
| Mouvement réduit | Aucune animation/transition > 50 ms, aucun contenu bloqué à `opacity: 0` |
| Zoom texte 200 % | Aucun débordement horizontal sur `/`, `/contact/`, `/ressources/organiser-allees-entrepot/` |
| Consentement | Bannière 352×136 px dans le viewport 390×844, boutons ≥ 44 px ; refus = 0 requête analytics, 0 `dataLayer` ; accord = GTM/GA4 chargés, `page_view` unique par route et en navigation SPA |
| CSP | Mode **enforce** actif en production ; aucune violation relevée sur les 4 routes instrumentées avec consentement et sur le parcours Turnstile |
| Lighthouse mobile — accueil | Performance **97**, Accessibilité 100, Best Practices 100, SEO 100 ; LCP 2,0 s, CLS 0, TBT 60 ms |
| Lighthouse desktop — accueil | Performance **98**, Accessibilité 100, Best Practices 100, SEO 100 ; LCP 0,8 s, CLS 0,007, TBT 0 ms |
| Formulaire réel | Deux envois de test `[TEST TECHNIQUE]` acceptés le 27/12/2026 (avant puis après déploiement CSP + chargement différé) ; réception dans la boîte destinataire à confirmer par le propriétaire |

## 2. Accessibilité, responsive et comportements

### Défauts trouvés puis corrigés

1. **`label-content-name-mismatch`** (34 occurrences) : le lien logo du header portait `aria-label="RIAS Concept — Accueil"` alors que son texte visible était « RIAS Concept Organisation industrielle ». L’`aria-label` a été retiré et « — Accueil » déplacé dans un `<span class="sr-only">` ; les sélecteurs CSS utilisent désormais `a.header-logo`.
2. **`aria-prohibited-attr`** (4 occurrences) : le conteneur Turnstile (`div`) portait un `aria-label` sans rôle. Ajout de `role="group"` sur le conteneur.
3. **`scrollable-region-focusable`** (toutes les pages de guide comportant un tableau) : le conteneur `overflow-x-auto` du tableau n’était pas accessible au clavier. Ajout de `role="region"`, `aria-label` (légende du tableau) et `tabIndex={0}`.

Après correction : 0 violation axe sur les 34 analyses, en local et en production.

### Faux positifs de mesure

Le script QA signale 7 entrées « badImgs » (accueil et `/expertises/`) : elles correspondent à des images `loading="lazy"` sous la ligne de flottaison dont `naturalWidth` vaut encore 0 au moment du contrôle (250 ms après chargement). Un défilement complet de `/`, `/expertises/`, `/secteurs/`, `/signaletique-industrielle/` et `/plans-circulation-industrielle/` confirme **0 image cassée et 0 `alt` manquant**. Tous les fichiers WebP testés répondent 200 avec le type `image/webp`.

### Clavier, mouvement, zoom

- **Lien d’évitement** : premier `Tab` → lien visible (200×40 px), `Entrée` → focus sur `main#contenu`.
- **Menu Expertises** : ouverture `aria-expanded="true"`, `Échap` ferme et rend le focus au bouton « Expertises ».
- **Menu mobile** : ouverture/fermeture par `Entrée`/`Échap`, `aria-expanded` synchronisé, focus rendu au déclencheur (`aria-controls="mobile-navigation"`).
- **Formulaire invalide** : le résumé d’erreurs (`role="alert"`, `tabindex="-1"`) reçoit le focus ; les six messages attendus sont présents.
- **Focus visible** : contour `solid 3px` complété d’un anneau `box-shadow` de 5 px sur les échantillons testés (lien d’évitement, navigation, CTA).
- **`prefers-reduced-motion: reduce`** : aucune animation/transition > 50 ms, aucun élément de plus de 20 px à `opacity: 0`.
- **Zoom texte 200 %** (`html { font-size: 200% }`) : `scrollWidth = viewportWidth = 1440` sur les trois routes testées.

### Consentement et mesure d’audience

- Bannière à 390×844 : `x=16, y=693, l=352, h=136`, dans le viewport (844 px) ; boutons « Accepter » 86×44 px et « Refuser » 80×44 px.
- **Refus** (aucun consentement stocké) : aucune requête vers `googletagmanager.com`, `google-analytics.com`, `doubleclick.net` ; `window.dataLayer.length === 0`.
- **Accord** : GTM `GTM-PCM8F7NJ` chargé, GA4 émet vers `analytics.google.com` / `stats.g.doubleclick.net`, événements `gtm.js`, `page_view`, `gtm.dom`, `gtm.load` présents. Navigation SPA `/` → `/contact/` : un seul `page_view` avec `page_path: /contact/`, `page_type: conversion` (pas de double comptage).
- Cloudflare Web Analytics (`static.cloudflareinsights.com`) se charge indépendamment du bandeau : beacon anonyme sans cookie publicitaire, déjà présent avant la release ; à documenter dans la politique de confidentialité si le propriétaire souhaite le mentionner explicitement.

## 3. Content Security Policy — passage en mode appliqué

Politique active (identique dans `public/_headers` et `worker/index.ts`) :

- `default-src 'self'; object-src 'none'`
- `script-src 'self' https://static.cloudflareinsights.com https://challenges.cloudflare.com https://www.googletagmanager.com`
- `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`
- `font-src 'self' https://fonts.gstatic.com`
- `img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com https://www.google.co.ma https://www.google.com`
- `connect-src 'self' https://cloudflareinsights.com https://challenges.cloudflare.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://stats.g.doubleclick.net`
- `frame-src 'self' https://challenges.cloudflare.com`
- `frame-ancestors 'none'; base-uri 'self'; form-action 'self'`

**Justification des ajouts par rapport à l’ancien Report-Only** : collecte GA4/GTM vers `stats.g.doubleclick.net` (observée sur l’accueil) et pixels de remarketing GTM vers `www.google.co.ma` / `www.google.com` (observés sur l’accueil avec consentement). Aucune source générique ni wildcard n’a été ajoutée.

**Vérifications** :

- En-tête `content-security-policy` présent sur les pages et l’API ; `content-security-policy-report-only` absent (contrôle sur `https://riasconcept.sarl/` et `/api/contact/health`).
- Collecte `securitypolicyviolation` + console + réseau sur 17 routes avec en-tête enforce injecté : **0 violation**, GTM/GA4 opérationnels, Turnstile autorisé.
- QA en production : 0 violation CSP sur `/`, `/contact/`, `/marquage-au-sol-industriel/`, `/ressources/` avec consentement accordé, et aucune erreur applicative imputable au site. Les messages de console résiduels observés lorsqu’un navigateur résout complètement le défi Turnstile (iframe sandbox `about:blank`, WebGL, avertissement de police WOFF) proviennent du widget tiers Cloudflare ; ils n’empêchent ni la génération du jeton ni l’envoi du formulaire.
- `scripts/test-seo.mjs` vérifie désormais l’absence de Report-Only, la présence des sources nécessaires et la cohérence du Worker.

## 4. Performance — Lighthouse 13.9.1

### Avant / après (accueil, profil mobile par défaut : CPU ×4, réseau bridé)

| Métrique | Avant (`8:42 UTC`, build précédent) | Après (`8:49 UTC`, build `832a632`) |
|---|---:|---:|
| Performance | 63 | **97** |
| Accessibilité | 97 | **100** |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 2,4 s | 2,0 s |
| LCP | 2,4 s | **2,0 s** |
| TBT | 1 940 ms | **60 ms** |
| CLS | 0 | 0 |
| Speed Index | 5,3 s | 2,0 s |

L’écart majeur venait du widget Turnstile : le script et l’iframe de défi (~300 Ko) étaient chargés et rendus au chargement initial de l’accueil, alors que le formulaire est situé en bas de page. `ContactForm.tsx` charge maintenant Turnstile uniquement lorsque le conteneur de vérification approche du viewport (`IntersectionObserver`, marge 320 px). En production, le widget est absent du chargement initial de l’accueil et du `/contact/` avant défilement ; après défilement, le jeton Turnstile est bien généré (794 caractères mesurés).

### Autres audits de la release (après déploiement)

| Page | Profil | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | mobile | 97 | 100 | 100 | 100 | 2,0 s | 0 | 60 ms |
| `/` | desktop | 98 | 100 | 100 | 100 | 0,8 s | 0,007 | 0 ms |
| `/contact/` | mobile | 98 | 100 | 100 | 100 | 1,9 s | 0 | 0 ms |
| `/marquage-au-sol-industriel/` | mobile | 98 | 100 | 100 | 100 | 1,8 s | 0 | 0 ms |

**Limite INP** : Lighthouse ne produit pas de mesure INP en laboratoire sans données terrain (`inp-breakdown-insight` = non applicable, pas de CrUX pour ce domaine). Le TBT de 60 ms sert de proxy de réactivité ; la mesure INP réelle nécessite l’activation du suivi terrain (CrUX via Search Console ou RUM) après quelques semaines de trafic. Aucun chiffre INP n’est avancé ici.

## 5. Formulaire de contact — tests réels

| Test | Moment | Message | Résultat |
|---|---|---|---|
| #1 | 27/12/2026 avant redéploiement | `TEST TECHNIQUE` — formulaire de contact, demande de test | Turnstile résolu (jeton 773 car.), API 200, message de succès « Votre demande a bien été transmise à RIAS Concept. » |
| #2 | 27/12/2026 après déploiement `832a632` | `TEST TECHNIQUE #2` — vérification CSP enforce + chargement différé | Turnstile chargé après défilement (jeton 794 car.), API 200, même message de succès |

- Destinataire configuré dans `wrangler.jsonc` : `CONTACT_TO_EMAIL = riasconceptmaroc@gmail.com` (provider Resend, `/api/contact/health` → `{"success":true,"configured":true,"provider":"resend"}`).
- Les tests ont été envoyés depuis un onglet de navigateur réel ; le script automatisé Playwright sans interface ne résolvait pas le défi Turnstile sur le poste d’audit (échec DNS du sous-domaine `brunhild.challenges.cloudflare.com` propre à l’environnement, sans lien avec la CSP).
- **À confirmer par le propriétaire** : bonne réception des deux messages de test dans `riasconceptmaroc@gmail.com` et absence de classement en spam (l’API a accepté l’envoi, mais la boîte n’est pas accessible depuis l’audit).

## 6. Limites connues hors périmètre de cette QA

- **Visuels non conformes** : trois illustrations (`signaletique-industrielle-usine-maroc.webp`, `cheminement-pieton-zone-industrielle.webp`, `plan-circulation-entrepot-logistique.webp`) contiennent du texte anglais et/ou un intitulé de site fictif. Remplacement en attente de décision/capacité de génération, voir `IMAGE_BRIEF_PENDING.md` et `docs/RIAS_HOMEPAGE_IMAGE_REVIEW.md`.
- **Redirection `http://www` en 2 sauts** : le premier saut est émis par le réglage de zone Cloudflare *Always Use HTTPS* avant le Worker ; correctif côté tableau de bord documenté dans `docs/redirects.md`.
- **Données légales** (RC, ICE, capital, siège, directeur de publication) : toujours à confirmer sur documents officiels par le propriétaire.
- **Données de terrain** : baseline Search Console / Keyword Planner / GEO non collectée à ce stade (modèles fournis dans `MEASUREMENT_BASELINE.md` et `templates/`).
- **Contenus 2027 réglementaires** : non publiés tant que la relecture HSE/juridique ou la validation opérationnelle n’est pas faite (`EDITORIAL_TRACKER_2027.csv`).

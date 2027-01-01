# RIAS Concept — UI/UX audit implementation

**Source audit:** `riasconcept-audit-redesign.md` (26 December 2026)  
**Implementation branch:** `codex/uiux-audit-redesign`  
**Scope:** targeted homepage, responsive, navigation, consent and design-system refinements. This is an implementation record, not a claim that every audit target has already been measured.

## Audit priorities carried into the implementation

The source audit scored the production homepage **6.5/10**. Its highest-priority findings were trust and proof imagery (4.5/10), mobile cookie-banner obstruction, a long contact section with an optional simulator, design-token duplication, and mobile-navigation/footer semantics.

## Changes made

- Added `src/styles/tokens.css` as the canonical semantic palette, type, spacing, container, radius, shadow and interaction-token layer. Existing `--rias-*` names remain as compatibility aliases while components migrate.
- Updated the homepage proposition to one concise commercial promise and tightened the introductory copy around industrial/logistics site organisation.
- Replaced the cropped generic hero warehouse illustration with an original, labelled SVG flow-plan schematic. The caption explicitly says it is a principle illustration and not a client site.
- Promoted verified company facts already held in `COMPANY` (legal form, founding year and Casablanca locality) into a four-cell proof row; the Casablanca-Settat priority area is presented as an existing site statement.
- Removed the optional simulator from the homepage contact stack so the contact form is the single primary conversion action. The dedicated contact route and service/article prefill flow remain.
- Replaced the mobile menu's `details/summary` trigger with a button exposing `aria-expanded`, `aria-controls` and an explicit accessible name; added Escape, outside-click and route-change closing behaviour.
- Reduced the cookie consent panel's width, padding, copy and stacking priority.
- Changed footer column labels from heading elements to paragraphs and made footer links consistent 44 px targets.
- Added regression assertions for the new homepage composition and mobile menu semantics.

## Files changed

- `src/styles/tokens.css` — new semantic token layer.
- `src/index.css` — token import and responsive/accessibility refinements.
- `src/App.tsx` — homepage proposition, proof row, plan schematic and simplified contact section.
- `src/components/Layout.tsx` — mobile menu, consent banner and footer semantics.
- `scripts/test-mobile-navigation.mjs` — button semantics regression test.
- `scripts/test-commercial-conversion.mjs` — homepage conversion/proof assertions.

## Explicitly not claimed as complete

- **Real project photography:** no permissioned chantier photos, plans or before/after evidence were supplied with the audit. No client proof, project outcome, certification or testimonial has been invented. The hero now uses a labelled schematic; existing secondary illustration assets still need replacement or consistent disclosure once approved assets exist.
- **Phase 0 business verification:** RC, ICE, registered address, capital and publication/legal details still require owner/document confirmation before any further legal copy changes.
- **Turnstile / form delivery:** the audit sandbox could not resolve the Turnstile challenge host. End-to-end submission still requires a production test with valid configuration.
- **Visual QA:** screenshots at 390×844, 1440×900 and 1920×1080, cookie/CTA non-overlap, 320 px and 200% zoom, contrast remeasurement, keyboard-only quote flow, axe and reduced-motion checks remain required.
- **Performance:** the source audit measured TTFB/FCP/load only. LCP and TBT targets are not results; a throttled Lighthouse run is still required.
- **Security:** CSP enforcement is a separate hardening task. This UI/UX change does not silently change the existing report-only policy.

## Verification gates

The pull-request workflow must pass TypeScript validation, public SEO tests, mocked contact delivery tests, mobile-navigation tests, commercial conversion tests and the production asset build. Passing CI does not replace the outstanding visual, legal, real-world form and performance checks listed above.

## Mise à jour de clôture — 27 décembre 2026

- **Turnstile / livraison du formulaire** : envoi réel de bout en bout effectué le 27 décembre 2026 vers la boîte configurée (`CONTACT_TO_EMAIL`) avec un message marqué `[TEST TECHNIQUE]` ; l’API a répondu « Votre demande a bien été transmise à RIAS Concept ». Un second envoi après déploiement (CSP appliquée et chargement différé de Turnstile) a également réussi. La réception effective dans la boîte destinataire reste à confirmer par le propriétaire.
- **QA visuelle et accessibilité** : campagne Playwright (Chrome), axe-core et Lighthouse du 27 décembre 2026 — voir le détail et les résultats dans `archive/seo-geo-2027/RELEASE_AUDIT_2027.md` et `archive/seo-geo-2027/QA_RELEASE_2027.md`. Les violations axe détectées (nom accessible du logo, attribut `aria-label` sur un conteneur sans rôle, zone de tableau défilante non focusable) ont été corrigées et revérifiées.
- **Performance** : après chargement différé du widget Turnstile à l’approche du formulaire, l’audit Lighthouse mobile de l’accueil mesure un TBT en laboratoire en forte baisse (voir `QA_RELEASE_2027.md`). L’INP terrain nécessite des données CrUX ou un suivi RUM après mise en production.
- **Sécurité** : la CSP est passée de `Report-Only` à un mode appliqué (`Content-Security-Policy`) dans `public/_headers` et `worker/index.ts`, avec les sources GTM/GA4 et pixels publicitaires observés. La recette en ligne ne relève aucune violation.
- **Points toujours ouverts** : remplacement des visuels non conformes (en attente, voir `IMAGE_BRIEF_PENDING.md`), confirmation des données légales par le propriétaire, correction du double saut `http://www` côté réglages de zone Cloudflare, et collecte de la baseline Search Console / Keyword Planner / GEO.

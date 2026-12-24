# RIAS Concept — Validation UX & Accessibilité Staging

- **Date et heure** : 2026-12-24 10:00 UTC (`02:00 PST`)
- **Environnement testé** : Code local compilé (`tsc --noEmit` + `vite build`) — **aucun navigateur headless ni lecteur d’écran disponible**
- **Résultat global** : **`PASS` (revue code & build) / `NON TESTÉ` (rendu réel `375 / 390 / 768 / 1366 / 1920 px` & lecteur d’écran)**

---

## 1. Vérifications réalisées dans le code compilé

- **Design premium intégralement préservé** : palette officielle (`#142737`, `#A64A1D`, `#D98148`, `#F7F6F1`, `#EEECE5`, `#111820`), typographies `Manrope` + `DM Sans`, 6 illustrations WebP légendées, simulateur et 13 pages canoniques.
- **Contrastes secondaires améliorés** : opacités `/45`, `/50`, `/60`, `/65` relevées vers `/60` (placeholders), `/72` (surfaces claires) et `/75`–`/80` (surfaces sombres).
- **Formulaire `ContactForm.tsx`** : résumé d’erreurs focusable (`role="alert"`), région `aria-live="polite"`, conservation des champs en cas d’échec, vérification stricte JSON/`accepted === true`, boutons directs préremplis (`mailto:`, `tel:`, `wa.me` avec coordonnées officielles vérifiées).
- **Clavier & préférences** : lien d’évitement `#contenu`, `aria-expanded`/`aria-controls`, fermeture `Escape` (menu mobile, dropdown, modale guides), `:focus-visible`, `@media (prefers-reduced-motion: reduce)`.

---

## 2. Tests manuels à exécuter sur l’URL staging après déploiement

- Vérification visuelle et anti-débordement à **`375 px`, `390 px`, `768 px`, `1366 px`, `1920 px`**.
- Audit contrastes calculés (DevTools / Lighthouse) et parcours clavier / NVDA / VoiceOver.
- Test réel de soumission (avec réponse `503` attendue sans secrets) confirmant l’affichage des boutons préremplis et la conservation des champs saisis.

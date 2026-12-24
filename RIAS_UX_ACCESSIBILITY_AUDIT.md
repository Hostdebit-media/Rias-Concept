# RIAS Concept — Audit UX/UI, Responsive & Accessibilité (Production)

**URL auditée** : `https://rias.hdmd.workers.dev/`  
**Date** : 24 décembre 2026  
**Méthode** : inspection du code source identique au déploiement (`src/App.tsx`, `src/components/*`, `src/index.css`), du CSS/JS en production et vérification des balises. **Aucun navigateur headless / lecteur d’écran n’étant disponible**, les rendus pixels (`375px`, `390px`, `768px`, `1366px`, `1920px`), contrastes mesurés en navigateur et parcours lecteur d’écran sont explicitement distingués en **`NOT TESTABLE` manuel**.

---

## 1. UX/UI & cohérence de marque B2B industrielle

| Critère | Constat vérifié (code + bundle prod) | Statut |
|---|---|---|
| Charte graphique & palette | Deep Navy `#142737`, Terracotta `#A64A1D`, Copper `#D98148` (réservé aux fonds sombres), Warm White `#F7F6F1`, Mineral Grey `#EEECE5`, Dark `#111820` | `PASS` |
| Typographies | `Manrope` (titres) + `DM Sans` (corps), `preconnect` Google Fonts | `PASS` |
| Signature & positionnement | `« L’organisation industrielle rendue visible. »` + 3 expertises claires dès le premier écran | `PASS` |
| Visuels & honnêteté | 6 WebP cohérents avec les services + légendes *« Illustration visuelle »*, zéro `animate-pulse` | `PASS` |
| Parcours décideurs B2B (Directeur, HSE, Logistique, Production, Achats) | Chaque page service couvre enjeux, solutions, zones d’application, précisions techniques prudentes, bénéfices, FAQ et CTA devis | `PASS` |
| Simulateur d’orientation | Fonctionnel, disclaimer explicite (zéro prix/délai inventé), bouton réinitialiser, préremplit `/contact/` | `PASS` (code) |
| Rendu visuel réel desktop/mobile | Captures réelles non exécutables dans ce conteneur | `NOT TESTABLE` |

---

## 2. Responsive (`375 / 390 / 768 / 1366 / 1920 px`)

- **Structure CSS Tailwind** : grilles adaptatives (`grid-cols-1` → `sm:grid-cols-2` → `lg:grid-cols-3/4/12`), conteneur `max-w-7xl mx-auto px-5 sm:px-8`, liens header `whitespace-nowrap shrink-0`, menu mobile avec tiroir complet sous `lg:`.
- **Défaut potentiel à contrôler manuellement** : tester le header à `1024px` (`lg:`) et les modales sur `375px` dans un vrai navigateur pour confirmer l’absence totale de débordement horizontal (`NOT TESTABLE` automatiquement ici).

---

## 3. Accessibilité (WCAG 2.2 AA — distinction auto vs manuel)

### Vérifications statiques / code (`PASS`)
- Lien d’évitement (`Aller au contenu principal` → `#contenu`) + focus déplacé vers `<main>` lors de la navigation client.
- `lang="fr"` déclaré sur `<html>`.
- Menu déroulant `Expertises` et menu mobile avec `aria-expanded`, `aria-haspopup`/`aria-controls`, fermeture `Escape`.
- Modale de lecture des guides (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`, fermeture `Escape` et clic fond).
- Accordéons FAQ avec `aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby`.
- Formulaire : `<label htmlFor>` explicites, `aria-invalid`, `aria-describedby`, messages `role="alert"`, case de consentement liée à `/confidentialite/`.
- Images : `alt` descriptifs français et fallback `role="img"` en cas d’échec réseau.
- Focus visible : `:focus-visible { outline: 2px solid var(--rias-copper); outline-offset: 2px; }` dans `src/index.css`.
- Mouvement réduit : `@media (prefers-reduced-motion: reduce)` actif.

### Vérifications manuelles requises (`NOT TESTABLE` ici)
- Test complet à la tabulation (piège focus dans la modale `/ressources/` et le tiroir mobile à confirmer).
- Audit contrastes calculés par navigateur (ex. textes secondaires `/60`–`/65` sur `#F7F6F1` et `#EEECE5` à vérifier en WCAG AA `≥ 4,5:1`!).
- Parcours complet avec NVDA / VoiceOver.
- Vérification `200%` zoom et tailles tactiles réelles (`≥ 44×44 px` sur tous les boutons secondaires mobiles).

### Amélioration UX/A11y mineure identifiée
- **P2** : Certains textes légers de légende/étiquette utilisent `text-[#142737]/60` ou `text-[#142737]/50` sur `#FFFFFF` / `#F7F6F1` ; un contrôle de contraste réel peut conduire à remonter ces libellés à `/70`–`/75` pour garantir `≥ 4,5:1`.

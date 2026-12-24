# RIAS Concept — Remédiation Accessibilité & Contrastes (WCAG 2.2 AA)

**Date** : 24 décembre 2026  
**Statut** : **Contrastes secondaires et accessibilité du formulaire corrigés en local** *(contrôle manuel navigateur/lecteur d’écran encore requis en staging).*

---

## 1. Ajustements minimaux de contraste appliqués (palette officielle préservée)

| Fichier | Ancienne classe | Nouvelle classe | Contexte | Justification |
|---|---|---|---|---|
| `src/App.tsx` | `text-[#142737]/50` | `text-[#142737]/72` | Temps de lecture sur cartes guides (`/ressources/`) | Amélioration du contraste sur fond blanc (`#FFFFFF`) |
| `src/App.tsx` | `text-[#142737]/60` | `text-[#142737]/72` | Notes légales / labels coordonnées (`/`, `/methodologie/`, `/contact/`) | Respect WCAG 2.2 AA texte courant |
| `src/App.tsx` | `text-[#142737]/65` | `text-[#142737]/72` | Fil d’Ariane, environnement secteur, définitions `/a-propos/` | Lisibilité renforcée |
| `src/components/OptimizedImage.tsx` | `text-[#142737]/65` / `text-[#EEECE5]/75` | `text-[#142737]/72` / `text-[#EEECE5]/80` | Légendes *« Illustration visuelle »* (clair & sombre) | Contraste constant sur fonds clairs et `#142737` |
| `src/components/Layout.tsx` | `text-[#142737]/65` / `text-[#EEECE5]/65` | `text-[#142737]/72` / `text-[#EEECE5]/75` | Sous-titre marque header & mention footer | Lisibilité renforcée |
| `src/components/Simulator.tsx` | `text-[#142737]/60` / `text-[#EEECE5]/65` | `text-[#142737]/72` / `text-[#EEECE5]/75` | Échelle slider & disclaimer sur carte sombre | Lisibilité renforcée |
| `src/components/ContactForm.tsx` | `placeholder:text-[#142737]/45` / `text-[#142737]/65` | `placeholder:text-[#142737]/60` / `text-[#142737]/72` | Placeholders & note de contact direct | Contraste champ amélioré |

---

## 2. Améliorations interactives & clavier ajoutées

- **Résumé d’erreurs focusable** dans `ContactForm.tsx` (`role="alert"`, `tabIndex={-1}`, focus automatique dès échec de validation client).
- **Région de statut `aria-live="polite"`** avec focus automatique lors du résultat de soumission (succès confirmé, indisponibilité ou erreur).
- Préservation intégrale des mécanismes existants : lien d’évitement `#contenu`, `lang="fr"`, `aria-expanded`/`aria-controls`, fermeture `Escape` (menu mobile, dropdown `Expertises`, modale guides), labels `htmlFor`/`id`, `:focus-visible`, `@media (prefers-reduced-motion: reduce)`.

---

## 3. Contrôles manuels restants (staging)

- Vérification des ratios exacts dans Chrome DevTools / Lighthouse Accessibility.
- Navigation complète au clavier (y compris confinement du focus dans la modale `/ressources/` et le tiroir mobile).
- Test lecteur d’écran (NVDA / VoiceOver), zoom `200 %` et zones tactiles mobiles (`≥ 44×44 px`).

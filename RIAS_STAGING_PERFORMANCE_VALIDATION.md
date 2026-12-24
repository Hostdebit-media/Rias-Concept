# RIAS Concept — Validation Performance Staging

- **Date et heure** : 2026-12-24 10:00 UTC (`02:00 PST`)
- **Environnement testé** : Artefacts locaux `dist/` *(staging Cloudflare non déployé ; Lighthouse / Chromium absents)*
- **Résultat global** : **`PASS` (poids & format des assets locaux) / `NON TESTÉ` (LCP, INP, CLS, FCP, TTFB staging)**

---

## 1. Vérifications locales exécutées

- **6 images WebP** dans `dist/images/` : **`898 Ko`** cumulés (`95 Ko` à `254 Ko`), `width`/`height` explicites, `fetchPriority="high"` et préchargement sur l’image héro.
- **0 fichier JPG** hérité dans `dist/` (`5,5 Mo` économisés par rapport à la production actuelle).
- **0 source map (`.map`)** dans `dist/`.
- **`Cache-Control` configuré** dans `dist/_headers` : `public, max-age=31536000, immutable` sur `/images/*` et `/assets/*`.

---

## 2. Métriques Core Web Vitals (`NON TESTÉ` en staging)

| Indicateur | Cible | Statut staging |
|---|---|---|
| `LCP` | ≤ 2,5 s | **`NON TESTÉ`** (pas de déploiement staging ni Lighthouse) |
| `INP` | ≤ 200 ms | **`NON TESTÉ`** |
| `CLS` | ≤ 0,1 | **`NON TESTÉ`** |
| `FCP` / `TTFB` | — | **`NON TESTÉ`** (référence prod actuelle : TTFB `74–141 ms`, Brotli) |

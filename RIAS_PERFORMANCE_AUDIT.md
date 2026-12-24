# RIAS Concept — Audit de Performance & Core Web Vitals (Production)

**URL auditée** : `https://rias.hdmd.workers.dev/`  
**Date** : 24 décembre 2026  
**Outils disponibles dans l’environnement** : `curl` / Python `urllib` (mesures réseau et transferts réels). **Lighthouse / Chromium / Playwright absents** : les métriques de rendu navigateur (`LCP`, `INP`, `CLS`, `FCP`) sont donc honnêtement déclarées **`NOT TESTABLE`** (zéro valeur estimée présentée comme réelle).

---

## 1. Mesures réseau & poids réellement constatés (Cloudflare edge `LHR`)

| Ressource | Code | Taille brute | Transfert compressé | Encodage | TTFB mesuré | `Cache-Control` |
|---|---|---|---|---|---|---|
| `/` (HTML shell SPA) | `200` | `2 547 B` (`2,5 KiB`) | **`735 B`** | `br` (Brotli) | **`101 ms`** | `public, max-age=0, must-revalidate` |
| `/assets/index-7Xi8VMAT.js` | `200` | `336 957 B` (`329 KiB`) | **`95 687 B`** (`93,4 KiB`) | `br` (Brotli) | — | `public, max-age=31536000, immutable` |
| `/assets/index-Bc1fihyO.css` | `200` | `31 825 B` (`31,1 KiB`) | **`6 416 B`** (`6,3 KiB`) | `br` (Brotli) | — | `public, max-age=31536000, immutable` |
| `/images/organisation-industrielle-entrepot-maroc.webp` (héro) | `200` | `259 622 B` (`253,5 KiB`) | `259 622 B` | binaire WebP | **`123 ms`** | `public, max-age=31536000, immutable` |
| `/images/marquage-au-sol-industriel-entrepot-maroc.webp` | `200` | `125 370 B` (`122,4 KiB`) | — | WebP | `78 ms` | `immutable` (1 an) |
| `/images/signaletique-industrielle-usine-maroc.webp` | `200` | `146 688 B` (`143,3 KiB`) | — | WebP | `145 ms` | `immutable` (1 an) |
| `/images/plan-circulation-entrepot-logistique.webp` | `200` | `96 826 B` (`94,6 KiB`) | — | WebP | `125 ms` | `immutable` (1 an) |
| `/images/cheminement-pieton-zone-industrielle.webp` | `200` | `160 602 B` (`156,8 KiB`) | — | WebP | `365 ms` | `immutable` (1 an) |
| `/images/etude-organisation-flux-industriels.webp` | `200` | `128 250 B` (`125,2 KiB`) | — | WebP | `107 ms` | `immutable` (1 an) |
| `/favicon.svg` | `200` | `442 B` | — | SVG | `226 ms` | `public, max-age=604800` |

- **Total des 6 images WebP** : `917 358 B` (`895,9 KiB`).
- **Poids initial estimé du chemin critique de l’accueil (hors Google Fonts)** : `735 B` (HTML) + `93,4 KiB` (JS) + `6,3 KiB` (CSS) + `253,5 KiB` (image héro préchargée) = **`~354 KiB` transférés** (très léger !).
- **TTFB sur les 25 sondes** : **74 ms à 141 ms** (Cloudflare Workers Static Assets).
- **HTTP/3 (`alt-svc: h3=":443"; ma=86400`)** actif.
- **Préchargement LCP** présent dans `index.html` (`<link rel="preload" as="image" href="/images/organisation-industrielle-entrepot-maroc.webp" fetchpriority="high" />`).
- **Polices** : `Google Fonts` (`DM Sans` + `Manrope`) chargées avec `preconnect` (`fonts.googleapis.com` et `fonts.gstatic.com`).

---

## 2. Core Web Vitals (statut réel)

| Indicateur | Cible « Bon » | Valeur mesurée | Statut |
|---|---|---|---|
| **TTFB** | ≤ 800 ms | **74 – 141 ms** (HTML edge `LHR`) | `PASS` |
| **LCP** | ≤ 2,5 s | Non mesuré (pas de Lighthouse / navigateur headless) | `NOT TESTABLE` |
| **INP** | ≤ 200 ms | Non mesuré | `NOT TESTABLE` |
| **CLS** | ≤ 0,1 | Non mesuré *(dimensions `width`/`height` explicites présentes pour limiter le CLS)* | `NOT TESTABLE` |
| **FCP** | ≤ 1,8 s | Non mesuré | `NOT TESTABLE` |

---

## 3. Opportunités d’optimisation constatées

1. **P2 — `POST-P2-02` : Anciens JPG (`5,5 Mo`) déployés et accessibles publiquement**  
   Preuve : `GET /src/assets/images/rias_hero_entrepot_industriel_1798102565336.jpg` → **`HTTP 200` (`1 100 173 B`)** et `marquage_au_sol_industriel_maroc_1798102566818.jpg` → **`HTTP 200` (`877 366 B`)**. Non chargés par l’UI, mais alourdissent inutilement le déploiement Cloudflare. Correction : retirer `dist/src` avant déploiement.
2. **P3 — Image héro WebP (`253,5 KiB`)**  
   Possible variante `AVIF` ou WebP légèrement plus compressé (objectif ~`100–140 KiB`) après mesure LCP mobile réelle sur PageSpeed Insights.
3. **P3 — Code-splitting SPA**  
   Le bundle JS unique transfère `93,4 KiB` Brotli (très raisonnable), mais peut être découpé par route uniquement si la croissance future l’exige.
4. **P3 — Auto-hébergement polices**  
   Héberger `Manrope`/`DM Sans` en WOFF2 local supprimerait 2 connexions tierces vers Google et faciliterait une politique `CSP` stricte.

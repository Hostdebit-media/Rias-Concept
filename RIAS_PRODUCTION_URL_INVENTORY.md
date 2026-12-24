# RIAS Concept — Inventaire Complet des URLs & Redirections en Production

**URL auditée** : `https://rias.hdmd.workers.dev/`  
**Date** : 24 décembre 2026  
**Constat global** : `not_found_handling: "single-page-application"` fait répondre **`HTTP 200 text/html` (`2 547 B`, shell SPA)** à **toute** route inconnue (aucun vrai code HTTP `404` et aucune redirection HTTP `301`).

---

## 1. Fichiers spéciaux & endpoints

| Chemin | Code HTTP | Content-Type | Taille | TTFB | Observation |
|---|---|---|---|---|---|
| `/robots.txt` | `200` | `text/plain` | `75 B` | `279 ms` | `User-agent: * / Allow: / / Sitemap: https://rias.hdmd.workers.dev/sitemap.xml` |
| `/sitemap.xml` | `200` | `application/xml` | `1 966 B` | `268 ms` | **13 URLs canoniques** valides |
| `/favicon.svg` | `200` | `image/svg+xml` | `442 B` | `226 ms` | Monogramme RIAS |
| `/sitemap-index.xml` | `200` | `text/html` | `2 547 B` | `115 ms` | Ancien fichier Astro → **soft-404 (shell SPA)** |
| `/sitemap-0.xml` | `200` | `text/html` | `2 547 B` | `150 ms` | Ancien fichier Astro → **soft-404 (shell SPA)** |
| `/_headers` | `200` | `text/html` | `2 547 B` | `169 ms` | Non exposé (traité par Cloudflare, fallback SPA) |
| `/_redirects` | `200` | `text/html` | `2 547 B` | `105 ms` | Absent (fallback SPA) |
| `/api/contact` (`GET`) | `200` | `text/html` | `2 547 B` | `108 ms` | **P1 : aucun Worker API — retourne le shell SPA** |
| `/page-inexistante-audit-rias-2026/` | `200` | `text/html` | `2 547 B` | `112 ms` | **P1 : soft-404** (HTML `200`, `noindex` posé uniquement après exécution JS) |

---

## 2. Les 13 URLs canoniques (`sitemap.xml`)

Toutes servent le même HTML initial (`2 547 B` brut / `735 B` Brotli) ; le `<title>`, la `<meta description>`, le `canonical`, le `<h1>` et le JSON-LD sont injectés **côté client par React (`src/lib/seo.ts`)** :

| URL | HTTP serveur | TTFB | Présente dans le bundle JS |
|---|---|---|---|
| `/` | `200` | `91 ms` | Oui (route racine) |
| `/expertises/` | `200` | `93 ms` | Oui |
| `/marquage-au-sol-industriel/` | `200` | `103 ms` | Oui |
| `/signaletique-industrielle/` | `200` | `94 ms` | Oui |
| `/plans-circulation-industrielle/` | `200` | `103 ms` | Oui |
| `/secteurs/` | `200` | `91 ms` | Oui |
| `/methodologie/` | `200` | `100 ms` | Oui |
| `/a-propos/` | `200` | `141 ms` | Oui |
| `/ressources/` | `200` | `107 ms` | Oui |
| `/faq/` | `200` | `119 ms` | Oui |
| `/contact/` | `200` | `117 ms` | Oui |
| `/mentions-legales/` | `200` | `94 ms` | Oui |
| `/confidentialite/` | `200` | `109 ms` | Oui |

---

## 3. Audit des 25 anciennes URLs Astro (redirections & conservation d’intention)

| Ancienne URL Astro | HTTP réel | Header `Location` | Comportement SPA réel (`src/data/site.ts`) | Destination recommandée (HTTP `301`) |
|---|---|---|---|---|
| `/` | `200` | — | Exact | `/` |
| `/a-propos/` | `200` | — | Exact | `/a-propos/` |
| `/contact/` | `200` | — | Exact | `/contact/` |
| `/mentions-legales/` | `200` | — | Exact | `/mentions-legales/` |
| `/methodologie/` | `200` | — | Exact | `/methodologie/` |
| `/secteurs/` | `200` | — | Exact | `/secteurs/` |
| `/blog/` | `200` | — | Alias JS → `/ressources/` (**pas de 301**) | `301 /ressources/` |
| `/politique-confidentialite/` | `200` | — | Alias JS → `/confidentialite/` (**pas de 301**) | `301 /confidentialite/` |
| `/services/` | `200` | — | Alias JS → `/expertises/` (**pas de 301**) | `301 /expertises/` |
| `/services/maintenance-marquage-sol/` | `200` | — | Alias JS → `/marquage-au-sol-industriel/` | `301 /marquage-au-sol-industriel/` |
| `/services/marquage-sol-industriel/` | `200` | — | Alias JS → `/marquage-au-sol-industriel/` | `301 /marquage-au-sol-industriel/` |
| `/services/plan-circulation-usine-entrepot/` | `200` | — | Alias JS → `/plans-circulation-industrielle/` | `301 /plans-circulation-industrielle/` |
| `/services/signalisation-entrepot-logistique/` | `200` | — | Alias JS → `/expertises/` | `301 /expertises/` |
| `/services/signalisation-industrielle/` | `200` | — | Alias JS → `/signaletique-industrielle/` | `301 /signaletique-industrielle/` |
| `/blog/audit-signalisation-industrielle/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /ressources/` |
| `/blog/guide-marquage-sol-industriel/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /ressources/` |
| `/blog/organiser-allees-entrepot/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /ressources/` |
| `/blog/peinture-ou-adhesif-marquage/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /ressources/` |
| `/blog/separer-flux-pietons-chariots/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /ressources/` |
| `/secteurs/batiments-tertiaires/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /secteurs/` |
| `/secteurs/industrie/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /secteurs/` |
| `/secteurs/logistique-entrepots/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /secteurs/` |
| `/secteurs/parkings-professionnels/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /secteurs/` |
| `/services/panneaux-securite-industrielle/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /signaletique-industrielle/` |
| `/services/signalisation-parking/` | `200` | — | **MANQUANT → page 404 client (soft-404)** | `301 /expertises/` |

**Bilan** : **6 exactes / 8 alias JS (sans 301) / 11 absentes (soft-404 en production)**.

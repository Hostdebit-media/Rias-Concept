# RIAS Concept — Internal Linking Report

## Internal Linking Report

Pages analyzed: 17 canonical routes  
Data source: local source code (`CanonicalRoute`, `ROUTE_META`, `Layout`, `App`, `SERVICES`, and `GUIDES`)

### Orphan pages

- None. Every canonical route has an incoming link from the shared navigation, footer, a breadcrumb, or a relevant content page.

### Dead ends

- None. Each canonical page has a route to another useful page. Resource articles link to their topic service, the resource hub, and related guides. Legal pages link back to the homepage through breadcrumbs.

### Deep pages

- None are more than two internal clicks from the homepage in the source-defined link graph.
- Resource articles are reachable from the resource hub in one click; the price guide is two clicks from the homepage through the resource hub.
- Legal pages are linked from the shared footer.

### Weak anchor text

| Page or component | Previous anchor | Updated anchor |
| --- | --- | --- |
| Resource cards | “Lire le guide complet” (repeated) | “Lire” followed by the target guide title |
| Expertise cards | “Consulter le détail” (repeated) | “Découvrir l’expertise” followed by the service name |
| Homepage methodology link | “Découvrir le déroulé complet” | “Voir les étapes de notre méthode” |

### Recommended additions

| From | To | Anchor text |
| --- | --- | --- |
| Marquage au sol service | Organiser les allées guide | Guide pour organiser les allées d’un entrepôt |
| Marquage au sol service | Price guide | Guide pour cadrer le prix d’un marquage au sol |
| Signalétique service | Signalétique guide | Guide de signalétique pour site industriel |
| Plans de circulation service | Flux guide | Guide pour séparer les flux piétons et engins |
| Organiser les allées guide | Flux guide | Séparer les flux piétons et les engins de manutention |
| Organiser les allées guide | Price guide | Cadrer le prix d’un marquage au sol industriel |
| Signalétique guide | Flux guide | Séparer les flux piétons et engins |
| Flux guide | Organiser les allées guide | Organiser les allées et zones d’un entrepôt |
| Flux guide | Signalétique guide | Concevoir une signalétique claire pour un site industriel |
| Price guide | Organiser les allées guide | Organiser les allées et zones d’un entrepôt |
| Sectors hub | Each of the three service pages | The full service title |
| Methodology hub | Each of the three service pages | The full service title |
| FAQ page | Each of the three service pages | The full service title |
| About page | Each of the three service pages | Service terms linked in the company description |
| Privacy page | Contact page | Formulaire de contact |

These additions are implemented. Existing service pages link back to the resource guides that explain their topics.

### Route map

Shared links apply to every route: the header links to the homepage, service pages, sectors, methodology, resources, and contact; the footer links to service pages, sectors, methodology, about, resources, FAQ, contact, and both legal pages. Content links below list the page-specific routes.

| Route | Category | Page-specific outgoing links | Key incoming content links |
| --- | --- | --- | --- |
| `/` | Home | Expertises, three service pages, methodology, sectors, about, FAQ, resources, three guide cards, and the contact section | Site logo; breadcrumbs on other pages |
| `/expertises/` | Service hub | Marquage, signalétique, plans de circulation, contact | Homepage; shared navigation and footer |
| `/marquage-au-sol-industriel/` | Service | Signalétique, plans de circulation, methodology, two relevant guides, contact | Expertises hub; homepage; service cards; alley and price guides |
| `/signaletique-industrielle/` | Service | Marquage, plans de circulation, sectors, signalétique guide, contact | Expertises hub; homepage; service cards; signalétique guide |
| `/plans-circulation-industrielle/` | Service | Marquage, signalétique, methodology, flux guide, contact | Expertises hub; homepage; service cards; flux guide |
| `/secteurs/` | Hub | Three service pages, contact | Homepage; signalétique service; shared navigation and footer |
| `/methodologie/` | Hub | Three service pages, contact | Homepage; marquage and plans service pages |
| `/a-propos/` | Editorial | Three service pages, contact | Homepage; shared navigation and footer |
| `/ressources/` | Editorial hub | All four resource articles, contact | Homepage; header and footer |
| `/ressources/organiser-allees-entrepot/` | Guide | Marquage service, resource hub, flux guide, price guide, contact | Resource hub; homepage; marquage service; flux and price guides |
| `/ressources/signaletique-site-industriel/` | Guide | Signalétique service, resource hub, flux guide, contact | Resource hub; homepage; signalétique service; flux guide |
| `/ressources/separer-flux-pietons-engins/` | Guide | Plans de circulation service, resource hub, alley guide, signalétique guide, contact | Resource hub; homepage; plans service; alley and signalétique guides |
| `/ressources/prix-marquage-au-sol-industriel-maroc/` | Guide | Marquage service, resource hub, alley guide, contact | Resource hub; marquage service; alley guide |
| `/faq/` | Editorial | Three service pages, contact | Homepage FAQ link; shared footer |
| `/contact/` | Conversion | Homepage breadcrumb, privacy policy | Shared header and footer; service and closing CTAs |
| `/mentions-legales/` | Legal | Homepage breadcrumb | Shared footer |
| `/confidentialite/` | Legal | Homepage breadcrumb, contact page | Shared footer; contact form |

### Cluster map

```text
Homepage
├── Expertises
│   ├── Marquage au sol ── Organiser les allées ── Price guide
│   ├── Signalétique ───── Signalétique guide
│   └── Plans de circulation ── Séparer les flux
├── Secteurs ──────────────── all three service pages
├── Méthodologie ──────────── all three service pages
├── À propos ──────────────── all three service pages
├── Ressources
│   ├── Organiser les allées
│   ├── Signalétique de site
│   ├── Séparer les flux
│   └── Prix du marquage
├── FAQ ───────────────────── all three service pages
└── Contact
```

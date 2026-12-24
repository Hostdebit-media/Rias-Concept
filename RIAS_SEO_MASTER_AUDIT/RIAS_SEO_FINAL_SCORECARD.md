# Scorecard SEO final

| Domaine | État | Évidence |
|---|---|---|
| Inventaire routes | PASS statique | 13 canoniques déclarées et listées dans sitemap |
| Titles/descriptions/H1 | PASS statique / PARTIAL runtime | 13 champs centralisés; Worker SSR head ajouté, non testé en HTTP |
| Cannibalisation | AMÉLIORÉE | mot-clé primaire accueil distinct de marquage |
| Canonical et domaine | PARTIAL | cohérents avec workers.dev dans le dépôt; domaine définitif à confirmer |
| Sitemap/robots | PASS statique | 13 URLs et référence sitemap; pas de validation Search Console |
| Redirections | PARTIAL | 44 présentes, pas de test HTTP |
| Structured data | PARTIAL | types présents, `areaServed` corrigé; JSON-LD reste injecté en client |
| SEO local | PARTIAL | Casablanca-Settat documenté; GBP/Search Console non consultés |
| Accessibilité/performance | NON MESURÉ | rapports/code lus, pas de navigateur/Lighthouse/CWV |
| Légalité/confidentialité | BLOCKED OWNER INPUT | données IF/TP, conservation, mail, CNDP à confirmer |
| Build et tests | BLOCKED ENVIRONMENT | dépendances absentes; `ENOTCACHED` |
| Production | NON DÉPLOYÉE | aucune action Cloudflare |

Ne pas additionner ces états en score numérique : les données Search Console, HTTP et performance manquent.

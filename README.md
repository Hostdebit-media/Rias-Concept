# RIAS Concept — Site Web Industriel & Professionnel

Site web officiel de **RIAS Concept**, agence spécialisée dans l'organisation industrielle, le marquage au sol, la signalétique professionnelle et les plans de circulation au Maroc (Casablanca-Settat et régions).

## 🚀 Fonctionnalités & Architecture

- **Positionnement B2B Premium** : Cible les directeurs d'usines, responsables QHSE, logistique et maintenance.
- **3 Piliers Métier** :
  1. Marquage au sol industriel (`/marquage-au-sol-industriel/`)
  2. Signalétique professionnelle et industrielle (`/signaletique-industrielle/`)
  3. Plans de circulation et organisation des flux (`/plans-circulation-industrielle/`)
- **Outils Interactifs** : Simulateur de projet d'organisation visuelle et formulaire de contact complet avec validation et protection anti-spam (honeypot).
- **SEO & Accessibilité** : Balises meta dynamiques par page, sitemap XML, robots.txt, et conformité WCAG AA.

## 🛠️ Installation & Développement Local

1. Installer les dépendances :
   ```bash
   npm install
   ```
2. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```

## 📦 Build de Production

Générer les fichiers statiques optimisés dans le dossier `dist/` :
```bash
npm run build
```

## ☁️ Déploiement Cloudflare Workers Static Assets

Ce projet est configuré pour un déploiement direct sur Cloudflare Workers via Wrangler (`wrangler.jsonc`).

1. Installer Wrangler globalement ou utiliser npx :
   ```bash
   npx wrangler login
   ```
2. Déployer sur Cloudflare Workers :
   ```bash
   npx wrangler deploy
   ```

---
© 2026 RIAS Concept. Tous droits réservés.

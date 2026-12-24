export type CanonicalRoute =
  | '/'
  | '/expertises/'
  | '/marquage-au-sol-industriel/'
  | '/signaletique-industrielle/'
  | '/plans-circulation-industrielle/'
  | '/secteurs/'
  | '/methodologie/'
  | '/a-propos/'
  | '/ressources/'
  | '/faq/'
  | '/contact/'
  | '/mentions-legales/'
  | '/confidentialite/';

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://rias.hdmd.workers.dev').replace(/\/+$/, '');

/**
 * Verified company information extracted from the live production site
 * https://rias.hdmd.workers.dev/ (/mentions-legales/, /politique-confidentialite/, /a-propos/, /contact/)
 * Fields marked as pending must be confirmed by the owner before final commercial launch.
 */
export const COMPANY = {
  brandName: 'RIAS Concept',
  legalForm: 'SARL',
  foundedYear: 2014,
  shareCapital: '100 000 DH',
  rc: 'n° 307127 – Casablanca',
  ice: '000083604000076',
  address: 'Lotissement El Azhar, partie 1-4, rue 3, n°150, 2e étage, appartement n°3, Hay Sidi Moumen, 20400 Casablanca, Maroc',
  publicationDirector: 'J.mellal',
  email: 'riasconceptmaroc@gmail.com',
  phoneDisplay: '06 68 80 20 96',
  phoneHref: 'tel:+212668802096',
  phoneE164: '+212668802096',
  whatsappHref: 'https://wa.me/212668802096',
  serviceArea: 'Casablanca-Settat et régions voisines, Maroc',
  hostingProvider: 'Cloudflare, Inc.',
  hostingAddress: '101 Townsend Street, San Francisco, CA 94107, États-Unis',
  hostingWebsite: 'https://www.cloudflare.com',
  signature: 'L’organisation industrielle rendue visible.',
  secondaryTagline: 'Des espaces plus clairs. Des flux mieux structurés.',
};

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  isIllustration: true;
}

export const IMAGES: Record<'hero' | 'marquage' | 'signaletique' | 'plans' | 'secteurs' | 'methodo', ImageAsset> = {
  hero: {
    src: '/images/organisation-industrielle-entrepot-maroc.webp',
    width: 1376,
    height: 768,
    alt: 'Illustration d’un entrepôt logistique moderne avec allées de circulation et marquage au sol jaune structuré',
    caption: 'Illustration visuelle — Organisation des allées et des zones de stockage',
    isIllustration: true,
  },
  marquage: {
    src: '/images/marquage-au-sol-industriel-entrepot-maroc.webp',
    width: 1200,
    height: 670,
    alt: 'Illustration de marquage au sol industriel jaune délimitant une zone de sécurité sur sol en béton',
    caption: 'Illustration visuelle — Matérialisation de voies de circulation et zones de sécurité',
    isIllustration: true,
  },
  signaletique: {
    src: '/images/signaletique-industrielle-usine-maroc.webp',
    width: 1200,
    height: 670,
    alt: 'Illustration de panneaux de signalétique industrielle et pictogrammes de sécurité dans un entrepôt',
    caption: 'Illustration visuelle — Panneaux directionnels et affichage de sécurité',
    isIllustration: true,
  },
  plans: {
    src: '/images/plan-circulation-entrepot-logistique.webp',
    width: 1200,
    height: 670,
    alt: 'Illustration d’un plan de circulation industriel annoté sur un bureau d’ingénierie',
    caption: 'Illustration visuelle — Étude et conception de plan de circulation',
    isIllustration: true,
  },
  secteurs: {
    src: '/images/cheminement-pieton-zone-industrielle.webp',
    width: 1200,
    height: 670,
    alt: 'Illustration d’une unité de production industrielle avec cheminements piétons et allées identifiées',
    caption: 'Illustration visuelle — Structuration des déplacements en atelier de production',
    isIllustration: true,
  },
  methodo: {
    src: '/images/etude-organisation-flux-industriels.webp',
    width: 1200,
    height: 670,
    alt: 'Illustration d’une revue de plan d’implantation industriel en entrepôt',
    caption: 'Illustration visuelle — Analyse des flux et validation du zonage sur site',
    isIllustration: true,
  },
};

export interface RouteMeta {
  title: string;
  description: string;
  h1: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  breadcrumbLabel: string;
  indexable: boolean;
  pageType: 'home' | 'hub' | 'service' | 'editorial' | 'conversion' | 'legal' | 'error';
  ogImage?: string;
}

export const ROUTE_META: Record<CanonicalRoute, RouteMeta> = {
  '/': {
    title: 'RIAS Concept | Signalisation industrielle et marquage au sol au Maroc',
    description:
      'RIAS Concept accompagne les usines et entrepôts au Maroc : marquage au sol industriel, signalétique professionnelle et plans de circulation.',
    h1: 'Des espaces plus clairs. Des flux mieux structurés.',
    primaryKeyword: 'organisation visuelle industrielle Maroc',
    secondaryKeywords: ['signalétique industrielle Maroc', 'plan de circulation usine', 'organisation des flux industriels'],
    breadcrumbLabel: 'Accueil',
    indexable: true,
    pageType: 'home',
    ogImage: IMAGES.hero.src,
  },
  '/expertises/': {
    title: 'Nos expertises en organisation industrielle | RIAS Concept',
    description:
      'Découvrez les trois expertises RIAS Concept : marquage au sol industriel, signalétique professionnelle et plans de circulation pour sites industriels et logistiques.',
    h1: 'Nos expertises en organisation industrielle',
    primaryKeyword: 'organisation industrielle Maroc',
    secondaryKeywords: ['marquage au sol industriel', 'signalétique professionnelle', 'plans de circulation'],
    breadcrumbLabel: 'Expertises',
    indexable: true,
    pageType: 'hub',
    ogImage: IMAGES.hero.src,
  },
  '/marquage-au-sol-industriel/': {
    title: 'Marquage au sol industriel au Maroc | RIAS Concept',
    description:
      'Délimitez allées, zones piétonnes, voies engins, stockages et quais avec une approche adaptée aux contraintes de votre usine ou entrepôt au Maroc.',
    h1: 'Marquage au sol industriel et entrepôt au Maroc',
    primaryKeyword: 'marquage au sol industriel Maroc',
    secondaryKeywords: ['marquage au sol entrepôt', 'marquage zones piétonnes', 'marquage zones de stockage', 'marquage entrepôt Casablanca'],
    breadcrumbLabel: 'Marquage au sol industriel',
    indexable: true,
    pageType: 'service',
    ogImage: IMAGES.marquage.src,
  },
  '/signaletique-industrielle/': {
    title: 'Signalétique industrielle et professionnelle au Maroc | RIAS Concept',
    description:
      'Identifiez vos zones, guidez les déplacements et rendez vos consignes lisibles grâce à une signalétique industrielle cohérente.',
    h1: 'Signalétique industrielle et professionnelle',
    primaryKeyword: 'signalétique industrielle Maroc',
    secondaryKeywords: ['signalisation sécurité usine', 'panneaux directionnels entrepôt', 'pictogrammes industriels'],
    breadcrumbLabel: 'Signalétique industrielle',
    indexable: true,
    pageType: 'service',
    ogImage: IMAGES.signaletique.src,
  },
  '/plans-circulation-industrielle/': {
    title: 'Plan de circulation usine et entrepôt au Maroc | RIAS Concept',
    description:
      'Analysez les déplacements et structurez les flux piétons et véhicules avec un plan de circulation adapté à votre site industriel ou logistique.',
    h1: 'Plans de circulation et organisation des flux',
    primaryKeyword: 'plan de circulation usine',
    secondaryKeywords: ['plan de circulation entrepôt', 'organisation des flux industriels', 'séparation flux piétons engins'],
    breadcrumbLabel: 'Plans de circulation',
    indexable: true,
    pageType: 'service',
    ogImage: IMAGES.plans.src,
  },
  '/secteurs/': {
    title: 'Secteurs ciblés pour l’organisation industrielle | RIAS Concept',
    description:
      'Découvrez les besoins d’organisation visuelle par type d’environnement : industrie, logistique, automobile, agroalimentaire, pharmaceutique et bâtiments professionnels.',
    h1: 'Environnements et secteurs ciblés',
    primaryKeyword: 'signalisation pour sites industriels Maroc',
    secondaryKeywords: ['organisation entrepôt logistique', 'marquage sol usine', 'signalétique plateforme distribution'],
    breadcrumbLabel: 'Secteurs',
    indexable: true,
    pageType: 'hub',
    ogImage: IMAGES.secteurs.src,
  },
  '/methodologie/': {
    title: 'Notre méthode d’organisation industrielle | RIAS Concept',
    description:
      'Une démarche structurée en quatre étapes : comprendre le site, structurer la réponse, déployer avec précision et vérifier la lisibilité.',
    h1: 'Notre méthode d’organisation industrielle',
    primaryKeyword: 'méthode organisation visuelle industrielle',
    secondaryKeywords: ['diagnostic circulation usine', 'déploiement marquage industriel'],
    breadcrumbLabel: 'Méthodologie',
    indexable: true,
    pageType: 'hub',
    ogImage: IMAGES.methodo.src,
  },
  '/a-propos/': {
    title: 'À propos de RIAS Concept | Organisation industrielle à Casablanca',
    description:
      'RIAS Concept, SARL créée en 2014 à Casablanca, accompagne les entreprises dans le marquage au sol industriel, la signalétique et l’organisation des flux.',
    h1: 'À propos de RIAS Concept',
    primaryKeyword: 'RIAS Concept Casablanca',
    secondaryKeywords: ['signalisation industrielle Casablanca', 'organisation visuelle entreprise Maroc'],
    breadcrumbLabel: 'À propos',
    indexable: true,
    pageType: 'editorial',
    ogImage: IMAGES.methodo.src,
  },
  '/ressources/': {
    title: 'Ressources et guides en organisation industrielle | RIAS Concept',
    description:
      'Guides pratiques pour structurer vos allées d’entrepôt, concevoir une signalétique lisible et organiser la séparation des flux piétons et engins.',
    h1: 'Guides et ressources techniques',
    primaryKeyword: 'guide marquage au sol industriel',
    secondaryKeywords: ['organiser allées entrepôt', 'séparation piétons chariots', 'signalétique sécurité atelier'],
    breadcrumbLabel: 'Ressources',
    indexable: true,
    pageType: 'editorial',
    ogImage: IMAGES.plans.src,
  },
  '/faq/': {
    title: 'Questions fréquentes (FAQ) | RIAS Concept',
    description:
      'Réponses claires aux questions fréquentes sur le marquage au sol industriel, la signalétique professionnelle, les plans de circulation et la demande de devis.',
    h1: 'Questions fréquentes',
    primaryKeyword: 'FAQ marquage au sol industriel',
    secondaryKeywords: ['devis signalétique Maroc', 'zone intervention RIAS Concept'],
    breadcrumbLabel: 'FAQ',
    indexable: true,
    pageType: 'editorial',
  },
  '/contact/': {
    title: 'Contact et demande d’étude de site | RIAS Concept',
    description:
      'Contactez RIAS Concept à Casablanca par téléphone, e-mail, WhatsApp ou via le formulaire pour étudier votre projet de marquage au sol ou signalétique.',
    h1: 'Présentez-nous votre besoin industriel',
    primaryKeyword: 'devis marquage au sol industriel Maroc',
    secondaryKeywords: ['contact RIAS Concept Casablanca', 'étude plan de circulation'],
    breadcrumbLabel: 'Contact',
    indexable: true,
    pageType: 'conversion',
  },
  '/mentions-legales/': {
    title: 'Mentions légales | RIAS Concept',
    description: 'Mentions légales relatives à l’éditeur RIAS Concept SARL et à l’hébergement du site.',
    h1: 'Mentions légales',
    primaryKeyword: 'mentions légales RIAS Concept',
    secondaryKeywords: [],
    breadcrumbLabel: 'Mentions légales',
    indexable: true,
    pageType: 'legal',
  },
  '/confidentialite/': {
    title: 'Politique de confidentialité | RIAS Concept',
    description: 'Informations sur le traitement des données personnelles lors de la consultation du site ou d’une prise de contact avec RIAS Concept.',
    h1: 'Politique de confidentialité',
    primaryKeyword: 'politique de confidentialité RIAS Concept',
    secondaryKeywords: [],
    breadcrumbLabel: 'Confidentialité',
    indexable: true,
    pageType: 'legal',
  },
};

export const ROUTE_ALIASES: Record<string, CanonicalRoute> = {
  '/signaletique-professionnelle': '/signaletique-industrielle/',
  '/signaletique-professionnelle/': '/signaletique-industrielle/',
  '/plans-circulation': '/plans-circulation-industrielle/',
  '/plans-circulation/': '/plans-circulation-industrielle/',
  '/politique-confidentialite': '/confidentialite/',
  '/politique-confidentialite/': '/confidentialite/',
  '/services': '/expertises/',
  '/services/': '/expertises/',
  '/services/marquage-sol-industriel': '/marquage-au-sol-industriel/',
  '/services/marquage-sol-industriel/': '/marquage-au-sol-industriel/',
  '/services/signalisation-industrielle': '/signaletique-industrielle/',
  '/services/signalisation-industrielle/': '/signaletique-industrielle/',
  '/services/panneaux-securite-industrielle': '/signaletique-industrielle/',
  '/services/panneaux-securite-industrielle/': '/signaletique-industrielle/',
  '/services/plan-circulation-usine-entrepot': '/plans-circulation-industrielle/',
  '/services/plan-circulation-usine-entrepot/': '/plans-circulation-industrielle/',
  '/services/signalisation-entrepot-logistique': '/expertises/',
  '/services/signalisation-entrepot-logistique/': '/expertises/',
  '/services/signalisation-parking': '/expertises/',
  '/services/signalisation-parking/': '/expertises/',
  '/services/maintenance-marquage-sol': '/marquage-au-sol-industriel/',
  '/services/maintenance-marquage-sol/': '/marquage-au-sol-industriel/',
  '/secteurs/batiments-tertiaires': '/secteurs/',
  '/secteurs/batiments-tertiaires/': '/secteurs/',
  '/secteurs/industrie': '/secteurs/',
  '/secteurs/industrie/': '/secteurs/',
  '/secteurs/logistique-entrepots': '/secteurs/',
  '/secteurs/logistique-entrepots/': '/secteurs/',
  '/secteurs/parkings-professionnels': '/secteurs/',
  '/secteurs/parkings-professionnels/': '/secteurs/',
  '/blog': '/ressources/',
  '/blog/': '/ressources/',
  '/blog/audit-signalisation-industrielle': '/ressources/',
  '/blog/audit-signalisation-industrielle/': '/ressources/',
  '/blog/guide-marquage-sol-industriel': '/ressources/',
  '/blog/guide-marquage-sol-industriel/': '/ressources/',
  '/blog/organiser-allees-entrepot': '/ressources/',
  '/blog/organiser-allees-entrepot/': '/ressources/',
  '/blog/peinture-ou-adhesif-marquage': '/ressources/',
  '/blog/peinture-ou-adhesif-marquage/': '/ressources/',
  '/blog/separer-flux-pietons-chariots': '/ressources/',
  '/blog/separer-flux-pietons-chariots/': '/ressources/',
};

export function normalizeRoutePath(rawPath: string): { route: CanonicalRoute | null; redirectedFrom?: string } {
  const cleaned = rawPath.split('?')[0].split('#')[0].trim() || '/';
  const lower = cleaned.toLowerCase();
  const withTrailing = lower === '/' ? '/' : lower.endsWith('/') ? lower : `${lower}/`;

  if (withTrailing in ROUTE_META) {
    return { route: withTrailing as CanonicalRoute };
  }
  if (lower in ROUTE_ALIASES) {
    return { route: ROUTE_ALIASES[lower], redirectedFrom: cleaned };
  }
  if (withTrailing in ROUTE_ALIASES) {
    return { route: ROUTE_ALIASES[withTrailing], redirectedFrom: cleaned };
  }
  return { route: null };
}

export interface ServiceDetail {
  id: 'marquage' | 'signaletique' | 'plans';
  number: string;
  route: CanonicalRoute;
  shortTitle: string;
  title: string;
  summary: string;
  image: ImageAsset;
  ctaLabel: string;
  problems: string[];
  solutions: { title: string; desc: string }[];
  applications: string[];
  technicalNotes: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
  relatedRoutes: { label: string; route: CanonicalRoute }[];
}

export const SERVICES: ServiceDetail[] = [
  {
    id: 'marquage',
    number: '01',
    route: '/marquage-au-sol-industriel/',
    shortTitle: 'Marquage au sol',
    title: 'Marquage au sol industriel',
    summary:
      'Concevoir et matérialiser les allées de circulation, les cheminements piétons, les zones de stockage et les périmètres de sécurité au sein des sites industriels et logistiques.',
    image: IMAGES.marquage,
    ctaLabel: 'Étudier mon projet de marquage',
    problems: [
      'Zones de stockage et allées de circulation insuffisamment lisibles pour les équipes et les visiteurs.',
      'Coexistence non matérialisée entre flux piétons et engins de manutention.',
      'Repères au sol effacés ou incohérents suite à une évolution de l’implantation.',
      'Difficulté à faire comprendre rapidement les consignes de circulation lors d’un audit interne.',
    ],
    solutions: [
      {
        title: 'Allées de circulation et voies engins',
        desc: 'Traçage structuré des axes principaux et secondaires afin de clarifier les trajectoires des chariots élévateurs et véhicules internes.',
      },
      {
        title: 'Zones et cheminements piétons',
        desc: 'Délimitation visuelle des parcours dédiés aux opérateurs et visiteurs, incluant les traversées identifiées.',
      },
      {
        title: 'Zones de stockage et de picking',
        desc: 'Matérialisation claire des emplacements palettes, zones tampons, zones de préparation et espaces dédiés.',
      },
      {
        title: 'Quais de chargement et zones de sécurité',
        desc: 'Repérage des zones d’accès, des périmètres sensibles, des emplacements d’équipements de secours et des espaces de travail.',
      },
    ],
    applications: [
      'Ateliers de production et lignes d’assemblage',
      'Entrepôts logistiques et plateformes de distribution',
      'Zones de réception, expédition et quais',
      'Locaux techniques et zones de maintenance',
    ],
    technicalNotes: [
      'Le choix du système de marquage dépend de l’état du support, de la nature du trafic, des contraintes de nettoyage et des conditions d’exploitation.',
      'Toute spécification de produit, de préparation de surface ou de tenue attendue est validée à l’issue d’un diagnostic sur site.',
      'Les interventions sont planifiées en tenant compte des contraintes d’accès et de continuité d’activité du site.',
    ],
    benefits: [
      'Lecture immédiate des espaces opérationnels.',
      'Meilleure organisation des déplacements internes.',
      'Identification claire des zones de travail et de stockage.',
      'Appui visuel concret pour la sensibilisation HSE et QHSE.',
    ],
    faqs: [
      {
        q: 'Comment définir le bon type de marquage pour mon entrepôt ?',
        a: 'Le choix repose sur l’analyse du support existant, de l’intensité du trafic, de l’environnement (intérieur ou extérieur) et des éventuelles évolutions d’implantation prévues. Une visite ou un échange sur plan permet d’orienter la solution.',
      },
      {
        q: 'Le marquage au sol suffit-il pour sécuriser la circulation ?',
        a: 'Il constitue un pilier essentiel mais gagne à être associé à un plan de circulation cohérent et à une signalétique verticale adaptée aux points de croisement et d’accès.',
      },
    ],
    relatedRoutes: [
      { label: 'Signalétique professionnelle', route: '/signaletique-industrielle/' },
      { label: 'Plans de circulation & flux', route: '/plans-circulation-industrielle/' },
      { label: 'Notre méthodologie', route: '/methodologie/' },
    ],
  },
  {
    id: 'signaletique',
    number: '02',
    route: '/signaletique-industrielle/',
    shortTitle: 'Signalétique industrielle',
    title: 'Signalétique professionnelle et industrielle',
    summary:
      'Panneaux de sécurité, signalétique directionnelle, identification des zones et affichage des consignes pour rendre l’information immédiatement compréhensible sur site.',
    image: IMAGES.signaletique,
    ctaLabel: 'Concevoir ma signalétique',
    problems: [
      'Visiteurs, transporteurs ou nouveaux opérateurs qui peinent à s’orienter dès l’entrée du site.',
      'Consignes QHSE dispersées, vieillissantes ou peu visibles dans les zones clés.',
      'Absence d’homogénéité entre les différents ateliers, entrepôts ou bâtiments.',
      'Identification insuffisante des quais, allées, racks ou locaux techniques.',
    ],
    solutions: [
      {
        title: 'Signalétique de sécurité et pictogrammes',
        desc: 'Panneaux d’information, d’avertissement, d’obligation et d’évacuation conçus pour renforcer la lisibilité des consignes applicables sur le site.',
      },
      {
        title: 'Panneaux directionnels et orientation',
        desc: 'Repérage cohérent des entrées, circulations, zones de réception, bureaux, parkings et accès spécifiques.',
      },
      {
        title: 'Identification des zones et emplacements',
        desc: 'Signalétique dédiée aux ateliers, zones de stockage, allées et espaces techniques pour faciliter le repérage quotidien.',
      },
      {
        title: 'Affichage opérationnel et QHSE',
        desc: 'Supports structurés pour afficher les règles internes, consignes de sécurité et repères de circulation.',
      },
    ],
    applications: [
      'Entrées de sites industriels et postes de garde',
      'Allées d’entrepôts et têtes de rayonnage',
      'Ateliers de production et zones à accès réglementé',
      'Bâtiments techniques et espaces professionnels',
    ],
    technicalNotes: [
      'Les formats, supports et modes de fixation sont adaptés à la distance de lecture, à la hauteur d’installation et à l’environnement du site.',
      'Les besoins de personnalisation (langues, codes internes, consignes spécifiques) sont précisés lors de la phase de structuration.',
      'Les références normatives applicables aux pictogrammes et aux consignes sont à valider avec le responsable HSE du site.',
    ],
    benefits: [
      'Orientation fluide pour les équipes internes et les intervenants externes.',
      'Information visuelle immédiatement perceptible.',
      'Cohérence esthétique et organisationnelle sur l’ensemble des installations.',
      'Complémentarité directe avec le marquage au sol.',
    ],
    faqs: [
      {
        q: 'Faut-il revoir la signalétique en même temps que le marquage au sol ?',
        a: 'Traiter les deux conjointement garantit la cohérence des repères (couleurs, fléchages, dénominations de zones) et évite les messages contradictoires.',
      },
      {
        q: 'Pouvez-vous intégrer nos codes internes et nos consignes spécifiques ?',
        a: 'Oui, le contenu des panneaux d’identification et de consignes est structuré à partir des informations et règles validées par vos équipes.',
      },
    ],
    relatedRoutes: [
      { label: 'Marquage au sol industriel', route: '/marquage-au-sol-industriel/' },
      { label: 'Plans de circulation & flux', route: '/plans-circulation-industrielle/' },
      { label: 'Secteurs ciblés', route: '/secteurs/' },
    ],
  },
  {
    id: 'plans',
    number: '03',
    route: '/plans-circulation-industrielle/',
    shortTitle: 'Plans de circulation',
    title: 'Plans de circulation et organisation des flux',
    summary:
      'Analyse des déplacements, étude des flux piétons et véhicules et conception de plans de circulation lisibles pour structurer vos espaces opérationnels avant déploiement.',
    image: IMAGES.plans,
    ctaLabel: 'Étudier les flux de mon site',
    problems: [
      'Points de croisement fréquents entre piétons, chariots élévateurs et poids lourds.',
      'Manque de visibilité globale sur les parcours internes lors d’extensions ou de réorganisations.',
      'Absence de support visuel clair pour accueillir les visiteurs, transporteurs et sous-traitants.',
      'Marquages réalisés sans vision d’ensemble, générant des incohérences coûteuses.',
    ],
    solutions: [
      {
        title: 'Analyse des déplacements existants',
        desc: 'Relevé des parcours réels, identification des usages et observation des zones de congestion ou de croisement.',
      },
      {
        title: 'Séparation des flux piétons et engins',
        desc: 'Définition de principes de circulation permettant de limiter les coactivités non maîtrisées entre opérateurs et véhicules.',
      },
      {
        title: 'Organisation des accès et des zones',
        desc: 'Hiérarchisation des entrées, sorties, zones d’attente, quais et aires de stockage sur le plan d’implantation.',
      },
      {
        title: 'Conception de plans d’implantation lisibles',
        desc: 'Production d’un support visuel structuré servant de référence pour valider les choix et guider la mise en place sur le terrain.',
      },
    ],
    applications: [
      'Création ou extension d’entrepôt logistique',
      'Réorganisation d’une unité de production',
      'Préparation d’une démarche ou revue HSE/QHSE',
      'Remise à plat d’un marquage au sol existant',
    ],
    technicalNotes: [
      'La précision du plan dépend des plans de masse, cotes ou relevés disponibles lors du cadrage du projet.',
      'Les livrables exacts (formats de fichiers, niveaux de détail, affichage sur site) sont définis ensemble selon le besoin.',
      'Le plan de circulation constitue un outil d’organisation interne et ne remplace pas la validation réglementaire propre à l’exploitant.',
    ],
    benefits: [
      'Vision globale et partagée des déplacements internes.',
      'Identification en amont des zones de conflit potentielles.',
      'Support de travail clair pour les comités HSE, maintenance et logistique.',
      'Base fiable pour déployer un marquage et une signalétique cohérents.',
    ],
    faqs: [
      {
        q: 'Quels éléments faut-il préparer pour initier une étude de circulation ?',
        a: 'Un plan existant du site (même simple), des photos des zones clés, une indication de la superficie et la liste des flux principaux (piétons, chariots, camions) suffisent pour un premier échange.',
      },
      {
        q: 'Peut-on faire évoluer un plan de circulation existant sans tout refaire ?',
        a: 'Oui, l’étude permet justement d’identifier les corrections prioritaires à intégrer de manière cohérente avec l’existant et les contraintes de production.',
      },
    ],
    relatedRoutes: [
      { label: 'Marquage au sol industriel', route: '/marquage-au-sol-industriel/' },
      { label: 'Signalétique professionnelle', route: '/signaletique-industrielle/' },
      { label: 'Notre méthodologie', route: '/methodologie/' },
    ],
  },
];

export const SECTORS = [
  {
    number: '01',
    title: 'Industrie et production',
    env: 'Usines d’assemblage, ateliers mécaniques et lignes de fabrication',
    needs:
      'Structuration des allées internes, repérage des postes de travail, délimitation des zones de sécurité et lisibilité des consignes pour les équipes.',
  },
  {
    number: '02',
    title: 'Logistique et entreposage',
    env: 'Entrepôts, plateformes logistiques et centres de distribution',
    needs:
      'Clarification des flux chariots et piétons, repérage des quais de chargement, zonage des espaces de stockage et orientation des transporteurs.',
  },
  {
    number: '03',
    title: 'Automobile et équipementiers',
    env: 'Sites de production et environnements sous-traitants à cadence soutenue',
    needs:
      'Cohérence visuelle entre zones de flux, repérage rigoureux des allées, identification des espaces de contrôle et cheminements sécurisés.',
  },
  {
    number: '04',
    title: 'Agroalimentaire',
    env: 'Espaces de transformation, conditionnement et stockage',
    needs:
      'Identification lisible des zones fonctionnelles, signalétique claire des accès et sélection de solutions compatibles avec les contraintes d’hygiène à valider.',
  },
  {
    number: '05',
    title: 'Pharmaceutique et chimie',
    env: 'Unités de fabrication, laboratoires et zones techniques sensibles',
    needs:
      'Repérage rigoureux des accès, affichage des consignes de sécurité et zonage précis défini en lien étroit avec les équipes QHSE.',
  },
  {
    number: '06',
    title: 'Bâtiments et espaces professionnels',
    env: 'Infrastructures techniques, centres de maintenance et parkings professionnels',
    needs:
      'Orientation des visiteurs et prestataires, organisation des accès et délimitation claire des cheminements piétons et espaces de stationnement.',
  },
];

export const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Comprendre le site',
    summary: 'Observation du terrain, des flux réels et des contraintes opérationnelles.',
    details: [
      'Recueil du besoin auprès des équipes (HSE, logistique, maintenance, direction).',
      'Prise en compte des plans existants, des types de circulations et des accès.',
      'Identification des contraintes d’exploitation et de phasage éventuel.',
    ],
  },
  {
    step: '02',
    title: 'Structurer la réponse',
    summary: 'Conception cohérente du zonage, des circulations et de la signalétique.',
    details: [
      'Organisation logique des cheminements piétons, voies engins et zones de stockage.',
      'Harmonisation des repères visuels et des messages de signalétique.',
      'Élaboration d’une proposition claire et chiffrée par zone et nature d’intervention.',
    ],
  },
  {
    step: '03',
    title: 'Déployer avec précision',
    summary: 'Mise en place coordonnée des dispositifs validés selon le périmètre retenu.',
    details: [
      'Préparation et organisation de la zone d’intervention selon les modalités convenues.',
      'Exécution soignée du marquage au sol et installation des panneaux.',
      'Coordination avec l’exploitation pour limiter les perturbations sur l’activité.',
    ],
  },
  {
    step: '04',
    title: 'Vérifier la lisibilité',
    summary: 'Contrôle visuel de cohérence et revue finale avec vos équipes.',
    details: [
      'Vérification de la clarté des parcours et du repérage des zones.',
      'Contrôle de la conformité de l’implantation par rapport au plan validé.',
      'Échanges de réception et recommandations d’entretien adaptées à l’usage.',
    ],
  },
];

export interface GuideArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  sections: { heading: string; paragraphs: string[] }[];
  relatedService: { label: string; route: CanonicalRoute };
}

export const GUIDES: GuideArticle[] = [
  {
    id: 'guide-marquage-entrepot',
    category: 'Marquage industriel',
    readTime: 'Guide pratique',
    title: 'Comment structurer les allées et zones d’un entrepôt ?',
    excerpt:
      'Les principes essentiels pour rendre vos circulations, zones de stockage et quais immédiatement lisibles avant de lancer un marquage au sol.',
    sections: [
      {
        heading: 'Partir des usages réels avant de tracer',
        paragraphs: [
          'Un marquage au sol efficace traduit une organisation déjà pensée. Avant toute intervention, il convient de cartographier les flux entrants et sortants, les emplacements à forte rotation et les déplacements piétons quotidiens.',
          'Cette étape évite de figer au sol des habitudes non optimales ou des zones de croisement évitables.',
        ],
      },
      {
        heading: 'Hiérarchiser les types de zones',
        paragraphs: [
          'Une logique visuelle constante facilite la compréhension : allées principales pour les engins, cheminements piétons clairement distincts, zones de stockage délimitées et périmètres sensibles (équipements de secours, zones d’attente) identifiés sans ambiguïté.',
        ],
      },
      {
        heading: 'Assurer la cohérence avec la signalétique verticale',
        paragraphs: [
          'Le marquage horizontal trouve sa pleine efficacité lorsqu’il est relayé par des panneaux visibles à hauteur de regard, notamment aux entrées d’allées, aux intersections et aux quais.',
        ],
      },
    ],
    relatedService: { label: 'Découvrir le marquage au sol industriel', route: '/marquage-au-sol-industriel/' },
  },
  {
    id: 'guide-signaletique-atelier',
    category: 'Signalétique',
    readTime: 'Bonnes pratiques',
    title: 'Concevoir une signalétique claire pour un site industriel',
    excerpt:
      'Comment organiser la hiérarchie de l’information, les pictogrammes et l’orientation pour les équipes internes comme pour les visiteurs.',
    sections: [
      {
        heading: 'Privilégier l’essentiel à chaque point de décision',
        paragraphs: [
          'Une signalétique trop dense perd en lisibilité. Chaque panneau doit répondre à une question précise : où aller, quelle zone se trouve devant moi, ou quelle consigne appliquer immédiatement.',
        ],
      },
      {
        heading: 'Maintenir une charte visuelle homogène',
        paragraphs: [
          'Conserver la même logique de couleurs, de pictogrammes et de dénominations entre les bâtiments renforce la compréhension rapide, y compris pour les intervenants occasionnels et les transporteurs.',
        ],
      },
      {
        heading: 'Valider la visibilité en situation réelle',
        paragraphs: [
          'L’emplacement et la hauteur des panneaux doivent tenir compte de l’éclairage, des obstacles éventuels (rayonnages, portes sectionnelles, engins) et des distances de lecture utiles.',
        ],
      },
    ],
    relatedService: { label: 'Découvrir la signalétique industrielle', route: '/signaletique-industrielle/' },
  },
  {
    id: 'guide-separation-flux',
    category: 'Organisation des flux',
    readTime: 'Étude d’organisation',
    title: 'Séparer les flux piétons et engins de manutention : méthode',
    excerpt:
      'Repérer les zones de coactivité, définir des parcours lisibles et construire un plan de circulation exploitable par les équipes.',
    sections: [
      {
        heading: 'Identifier les points de conflit prioritaires',
        paragraphs: [
          'Les intersections d’allées, sorties de portes, abords de quais et zones de préparation regroupent la majorité des coactivités. Une observation directe permet de hiérarchiser les zones à traiter en priorité.',
        ],
      },
      {
        heading: 'Réduire les croisements non indispensables',
        paragraphs: [
          'Lorsque la configuration du site le permet, il est préférable de dissocier physiquement ou visuellement les accès piétons des voies dédiées aux chariots et poids lourds, en réservant des traversées clairement identifiées.',
        ],
      },
      {
        heading: 'Documenter et partager le plan',
        paragraphs: [
          'Un plan de circulation à jour devient un support de référence pour l’accueil sécurité, la coordination des travaux et les évolutions futures de l’entrepôt ou de l’usine.',
        ],
      },
    ],
    relatedService: { label: 'Découvrir les plans de circulation', route: '/plans-circulation-industrielle/' },
  },
];

export const FAQ_GROUPS = [
  {
    group: 'Services et périmètre',
    items: [
      {
        q: 'Quels sont les services principaux proposés par RIAS Concept ?',
        a: 'RIAS Concept intervient autour de trois expertises complémentaires : le marquage au sol industriel, la signalétique professionnelle et industrielle, et la conception de plans de circulation et d’organisation des flux.',
      },
      {
        q: 'Intervenez-vous à la fois sur la réflexion en amont et sur la mise en place ?',
        a: 'Oui. La démarche associe la compréhension des espaces et des flux, la structuration de la réponse visuelle, le déploiement des solutions retenues et la vérification de la lisibilité sur site.',
      },
      {
        q: 'Quels types de sites sont concernés par vos solutions ?',
        a: 'Nos solutions s’adressent aux environnements professionnels exigeants : usines et ateliers de production, entrepôts logistiques, plateformes de distribution, sites industriels spécialisés et infrastructures techniques.',
      },
    ],
  },
  {
    group: 'Territoire et déroulement',
    items: [
      {
        q: 'Quelle est la zone d’intervention de RIAS Concept ?',
        a: 'RIAS Concept est établie à Casablanca (Hay Sidi Moumen). La zone d’intervention prioritaire couvre Casablanca-Settat et les régions voisines, avec étude au cas par cas pour les projets situés dans d’autres pôles industriels au Maroc.',
      },
      {
        q: 'Quels éléments partager pour préparer un premier échange ou un devis ?',
        a: 'Indiquez idéalement le type de site (usine, entrepôt, bâtiment professionnel), la ville, le besoin principal, une estimation de surface et, si vous en disposez, un plan d’implantation ou des photos des zones concernées.',
      },
      {
        q: 'Comment se déroule l’étude d’un plan de circulation ?',
        a: 'L’étude s’appuie sur vos plans et observations terrain afin de recenser les déplacements piétons et véhicules, repérer les zones de croisement et proposer une organisation visuelle cohérente et exploitable.',
      },
    ],
  },
  {
    group: 'Contact et suite de projet',
    items: [
      {
        q: 'Quels sont les moyens de contact directs avec RIAS Concept ?',
        a: `Vous pouvez joindre RIAS Concept par e-mail (${COMPANY.email}), par téléphone (${COMPANY.phoneDisplay}), sur WhatsApp, ou préparer votre demande détaillée depuis la page Contact.`,
      },
      {
        q: 'Les spécifications techniques et délais sont-ils définis à l’avance ?',
        a: 'Les choix techniques, le phasage et le calendrier dépendent de l’état du support, des surfaces, des contraintes d’exploitation et de la localisation du site. Ils sont précisés dans la proposition commerciale après cadrage.',
      },
    ],
  },
];

import { ROUTE_ALIASES, type CanonicalRoute } from './routes';
import { SERVICE_FAQS } from './faq';
import { DEFAULT_SITE_URL, ROUTE_META } from './seo-meta';

export { ROUTE_ALIASES, type CanonicalRoute } from './routes';
export { COMPANY } from './company';
export { FAQ_GROUPS, SERVICE_FAQS } from './faq';
export { GUIDES, type GuideArticle } from './guides';
export { DEFAULT_SITE_URL, ROUTE_META, type RouteMeta } from './seo-meta';

export const SITE_URL = DEFAULT_SITE_URL;

export interface ImageAsset {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  isIllustration: true;
}

const responsiveSrcSet = (src: string, width: number): string =>
  `${src.replace(/\.webp$/, '-640.webp')} 640w, ${src.replace(/\.webp$/, '-960.webp')} 960w, ${src} ${width}w`;

export const IMAGES: Record<'hero' | 'marquage' | 'signaletique' | 'plans' | 'secteurs' | 'methodo', ImageAsset> = {
  hero: {
    src: '/images/organisation-industrielle-entrepot-maroc.webp',
    srcSet: responsiveSrcSet('/images/organisation-industrielle-entrepot-maroc.webp', 1376),
    width: 1376,
    height: 768,
    alt: 'Illustration d’un entrepôt logistique moderne avec allées de circulation et marquage au sol jaune structuré',
    caption: 'Illustration visuelle — Organisation des allées et des zones de stockage',
    isIllustration: true,
  },
  marquage: {
    src: '/images/marquage-au-sol-industriel-entrepot-maroc.webp',
    srcSet: responsiveSrcSet('/images/marquage-au-sol-industriel-entrepot-maroc.webp', 1200),
    width: 1200,
    height: 670,
    alt: 'Illustration de marquage au sol industriel jaune délimitant une zone de sécurité sur sol en béton',
    caption: 'Illustration visuelle — Matérialisation de voies de circulation et zones de sécurité',
    isIllustration: true,
  },
  signaletique: {
    src: '/images/signaletique-industrielle-usine-maroc.webp',
    srcSet: responsiveSrcSet('/images/signaletique-industrielle-usine-maroc.webp', 1200),
    width: 1200,
    height: 670,
    alt: 'Illustration de panneaux de signalétique industrielle et pictogrammes de sécurité dans un entrepôt',
    caption: 'Illustration visuelle — Panneaux directionnels et affichage de sécurité',
    isIllustration: true,
  },
  plans: {
    src: '/images/plan-circulation-entrepot-logistique.webp',
    srcSet: responsiveSrcSet('/images/plan-circulation-entrepot-logistique.webp', 1200),
    width: 1200,
    height: 670,
    alt: 'Illustration d’un plan de circulation industriel annoté sur un bureau d’ingénierie',
    caption: 'Illustration visuelle — Étude et conception de plan de circulation',
    isIllustration: true,
  },
  secteurs: {
    src: '/images/cheminement-pieton-zone-industrielle.webp',
    srcSet: responsiveSrcSet('/images/cheminement-pieton-zone-industrielle.webp', 1200),
    width: 1200,
    height: 670,
    alt: 'Illustration d’une unité de production industrielle avec cheminements piétons et allées identifiées',
    caption: 'Illustration visuelle — Structuration des déplacements en atelier de production',
    isIllustration: true,
  },
  methodo: {
    src: '/images/etude-organisation-flux-industriels.webp',
    srcSet: responsiveSrcSet('/images/etude-organisation-flux-industriels.webp', 1200),
    width: 1200,
    height: 670,
    alt: 'Illustration d’une revue de plan d’implantation industriel en entrepôt',
    caption: 'Illustration visuelle — Analyse des flux et validation du zonage sur site',
    isIllustration: true,
  },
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
  deliverables: string[];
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
      'Matérialiser sur le sol l’organisation retenue pour les allées, traversées piétonnes, emplacements de stockage et zones d’intervention. Le choix du marquage se précise selon le support, le trafic et les conditions d’exploitation.',
    image: IMAGES.marquage,
    ctaLabel: 'Cadrer mon projet de marquage',
    problems: [
      'Allées et zones de stockage difficiles à repérer pour les équipes et les visiteurs.',
      'Parcours piétons et voies des engins qui se croisent sans repères au sol clairs.',
      'Marquages effacés ou devenus inadaptés après un changement d’implantation.',
      'Consignes de circulation difficiles à expliquer ou à repérer lors des contrôles internes.',
    ],
    solutions: [
      {
        title: 'Allées de circulation et voies engins',
        desc: 'Marquage des voies principales et secondaires pour guider les chariots élévateurs et les véhicules internes.',
      },
      {
        title: 'Zones et cheminements piétons',
        desc: 'Repérage des parcours piétons et des traversées prévues pour les opérateurs et les visiteurs.',
      },
      {
        title: 'Zones de stockage et de picking',
        desc: 'Délimitation des emplacements palettes, zones tampons et espaces de préparation.',
      },
      {
        title: 'Quais de chargement et zones de sécurité',
        desc: 'Marquage des accès, zones sensibles, emplacements des équipements de secours et espaces de travail.',
      },
    ],
    applications: [
      'Ateliers de production et lignes d’assemblage',
      'Entrepôts logistiques et plateformes de distribution',
      'Zones de réception, expédition et quais',
      'Locaux techniques et zones de maintenance',
    ],
    deliverables: [
      'Plan ou schéma de repérage des zones à traiter, préparé à partir des plans, relevés ou informations disponibles.',
      'Principes de marquage proposés après examen du support, du trafic et des usages, puis soumis à validation avant intervention.',
      'Périmètre des surfaces et séquencement prévisionnel à convenir avec l’exploitant.',
      'Revue des zones traitées au regard du périmètre et des critères de réception convenus.',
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
    faqs: SERVICE_FAQS.marquage,
    relatedRoutes: [
      { label: 'Signalétique professionnelle', route: '/signaletique-industrielle/' },
      { label: 'Plans de circulation & flux', route: '/plans-circulation-industrielle/' },
      { label: 'Notre méthodologie', route: '/methodologie/' },
      { label: 'Guide pour organiser les allées d’un entrepôt', route: '/ressources/organiser-allees-entrepot/' },
      { label: 'Guide pour cadrer le prix d’un marquage au sol', route: '/ressources/prix-marquage-au-sol-industriel-maroc/' },
    ],
  },
  {
    id: 'signaletique',
    number: '02',
    route: '/signaletique-industrielle/',
    shortTitle: 'Signalétique industrielle',
    title: 'Signalétique professionnelle et industrielle',
    summary:
      'Organiser les informations visibles sur le site : orientation, identification des zones et affichage des consignes validées par vos équipes. Les formats, emplacements et supports sont définis selon les usages et les conditions de lecture.',
    image: IMAGES.signaletique,
    ctaLabel: 'Étudier ma signalétique',
    problems: [
      'Visiteurs, transporteurs ou nouveaux opérateurs qui peinent à s’orienter dès l’entrée du site.',
      'Consignes QHSE dispersées, vieillissantes ou peu visibles dans les zones clés.',
      'Absence d’homogénéité entre les différents ateliers, entrepôts ou bâtiments.',
      'Identification insuffisante des quais, allées, racks ou locaux techniques.',
    ],
    solutions: [
      {
        title: 'Signalétique de sécurité et pictogrammes',
        desc: 'Panneaux d’information, d’avertissement, d’obligation et d’évacuation présentant les consignes applicables sur le site.',
      },
      {
        title: 'Panneaux directionnels et orientation',
        desc: 'Panneaux directionnels pour identifier les entrées, les circulations, la réception, les bureaux, les parkings et les accès réservés.',
      },
      {
        title: 'Identification des zones et emplacements',
        desc: 'Panneaux d’identification pour les ateliers, les zones de stockage, les allées et les locaux techniques.',
      },
      {
        title: 'Affichage opérationnel et QHSE',
        desc: 'Supports d’affichage pour les règles internes, les consignes de sécurité et les indications de circulation.',
      },
    ],
    applications: [
      'Entrées de sites industriels et postes de garde',
      'Allées d’entrepôts et têtes de rayonnage',
      'Ateliers de production et zones à accès réglementé',
      'Bâtiments techniques et espaces professionnels',
    ],
    deliverables: [
      'Inventaire des messages et besoins de signalisation, classés par zone et par usage.',
      'Proposition de libellés, formats, supports et emplacements à examiner avec les équipes du site.',
      'Maquettes ou visuels de validation, si prévus dans le périmètre convenu.',
      'Liste des panneaux et principes d’implantation validés avant fabrication ou installation.',
    ],
    technicalNotes: [
      'Les formats, supports et modes de fixation sont adaptés à la distance de lecture, à la hauteur d’installation et à l’environnement du site.',
      'Les besoins de personnalisation (langues, codes internes, consignes spécifiques) sont précisés lors de la phase de structuration.',
      'Les références normatives applicables aux pictogrammes et aux consignes sont à valider avec le responsable HSE du site.',
    ],
    benefits: [
      'Orientation fluide pour les équipes internes et les intervenants externes.',
      'Information visuelle immédiatement perceptible.',
      'Même présentation des informations dans les différents bâtiments et zones du site.',
      'Complémentarité directe avec le marquage au sol.',
    ],
    faqs: SERVICE_FAQS.signaletique,
    relatedRoutes: [
      { label: 'Marquage au sol industriel', route: '/marquage-au-sol-industriel/' },
      { label: 'Plans de circulation & flux', route: '/plans-circulation-industrielle/' },
      { label: 'Secteurs ciblés', route: '/secteurs/' },
      { label: 'Guide de signalétique pour site industriel', route: '/ressources/signaletique-site-industriel/' },
    ],
  },
  {
    id: 'plans',
    number: '03',
    route: '/plans-circulation-industrielle/',
    shortTitle: 'Plans de circulation',
    title: 'Plans de circulation et organisation des flux',
    summary:
      'Analyser les déplacements piétons et véhicules à partir des plans et informations disponibles, repérer les accès et croisements à examiner, puis préparer un support de circulation à revoir avec les interlocuteurs du site.',
    image: IMAGES.plans,
    ctaLabel: 'Étudier les circulations de mon site',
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
        desc: 'Préparation d’un plan annoté pour examiner les choix avec les équipes et guider leur mise en place sur le site.',
      },
    ],
    applications: [
      'Création ou extension d’entrepôt logistique',
      'Réorganisation d’une unité de production',
      'Préparation d’une démarche ou revue HSE/QHSE',
      'Remise à plat d’un marquage au sol existant',
    ],
    deliverables: [
      'Synthèse des parcours, usages et contraintes observés ou communiqués.',
      'Plan annoté présentant les parcours, accès, zones et points de croisement retenus pour la revue.',
      'Repérage des parcours piétons et véhicules, accès, quais et intersections à examiner.',
      'Version de travail destinée à la revue avec les interlocuteurs désignés par le client.',
    ],
    technicalNotes: [
      'La précision du plan dépend des plans de masse, cotes ou relevés disponibles lors du cadrage du projet.',
      'Les livrables exacts (formats de fichiers, niveaux de détail, affichage sur site) sont définis ensemble selon le besoin.',
      'Le plan de circulation constitue un outil d’organisation interne et ne remplace pas la validation réglementaire propre à l’exploitant.',
    ],
    benefits: [
      'Vue d’ensemble des déplacements sur le site.',
      'Repérage des croisements et des zones où les parcours se rencontrent.',
      'Document de travail pour les échanges entre HSE, maintenance et logistique.',
      'Plan de référence pour préparer le marquage au sol et les panneaux.',
    ],
    faqs: SERVICE_FAQS.plans,
    relatedRoutes: [
      { label: 'Marquage au sol industriel', route: '/marquage-au-sol-industriel/' },
      { label: 'Signalétique professionnelle', route: '/signaletique-industrielle/' },
      { label: 'Notre méthodologie', route: '/methodologie/' },
      { label: 'Guide pour séparer les flux piétons et engins', route: '/ressources/separer-flux-pietons-engins/' },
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
    summary: 'Recueil des besoins, lecture des plans disponibles et repérage des flux et contraintes du site.',
    details: [
      'Recueil du besoin auprès des équipes (HSE, logistique, maintenance, direction).',
      'Prise en compte des plans existants, des types de circulations et des accès.',
      'Identification des contraintes d’exploitation et de phasage éventuel.',
    ],
  },
  {
    step: '02',
    title: 'Structurer la réponse',
    summary: 'Définition des cheminements, du zonage et des repères visuels, avec une proposition structurée par zone.',
    details: [
      'Organisation logique des cheminements piétons, voies engins et zones de stockage.',
      'Harmonisation des repères visuels et des messages de signalétique.',
      'Élaboration d’une proposition claire et chiffrée par zone et nature d’intervention.',
    ],
  },
  {
    step: '03',
    title: 'Déployer avec précision',
    summary: 'Préparation des zones et coordination des interventions selon le périmètre validé.',
    details: [
      'Préparation et organisation de la zone d’intervention selon les modalités convenues.',
      'Exécution soignée du marquage au sol et installation des panneaux.',
      'Coordination avec l’exploitation pour limiter les perturbations sur l’activité.',
    ],
  },
  {
    step: '04',
    title: 'Vérifier la lisibilité',
    summary: 'Vérification des parcours et des implantations, puis revue finale avec vos équipes.',
    details: [
      'Vérification de la clarté des parcours et du repérage des zones.',
      'Contrôle de la conformité de l’implantation par rapport au plan validé.',
      'Échanges de réception et recommandations d’entretien adaptées à l’usage.',
    ],
  },
];

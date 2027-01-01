import type { CanonicalRoute } from './routes';
import { SERVICE_FAQS } from './faq';
import { DEFAULT_SITE_URL, ROUTE_META } from './seo-meta';

export type { CanonicalRoute } from './routes';
export { COMPANY } from './company';
export { FAQ_GROUPS, METHODOLOGY_FAQS, SECTORS_FAQS, SERVICE_FAQS } from './faq';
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

export const IMAGES: Record<
  | 'hero'
  | 'marquage'
  | 'signaletique'
  | 'plans'
  | 'secteurs'
  | 'methodo'
  | 'guideEntrepot'
  | 'guideSignaletique'
  | 'guideFlux'
  | 'guidePrix',
  ImageAsset
> = {
  hero: {
    src: '/images/organisation-industrielle-entrepot-maroc.webp',
    srcSet: responsiveSrcSet('/images/organisation-industrielle-entrepot-maroc.webp', 1376),
    width: 1376,
    height: 768,
    alt: 'Organisation visuelle d’un entrepôt industriel au Maroc avec allées logistiques et marquage au sol structuré',
    caption: 'Organisation des allées et des zones de stockage',
    isIllustration: true,
  },
  marquage: {
    src: '/images/marquage-au-sol-industriel-voies-pietons-engins.webp',
    srcSet: responsiveSrcSet('/images/marquage-au-sol-industriel-voies-pietons-engins.webp', 1376),
    width: 1376,
    height: 768,
    alt: 'Marquage au sol industriel jaune et blanc délimitant les passages piétons et les voies engins sur béton lissé',
    caption: 'Matérialisation de voies de circulation et zones de sécurité',
    isIllustration: true,
  },
  signaletique: {
    src: '/images/signaletique-industrielle-panneaux-securite.webp',
    srcSet: responsiveSrcSet('/images/signaletique-industrielle-panneaux-securite.webp', 1200),
    width: 1200,
    height: 896,
    alt: 'Panneaux de signalétique industrielle minimalistes et pictogrammes de sécurité fixés sur un poteau en béton',
    caption: 'Panneaux directionnels et affichage de sécurité',
    isIllustration: true,
  },
  plans: {
    src: '/images/plan-circulation-industriel-flux-pietons-engins.webp',
    srcSet: responsiveSrcSet('/images/plan-circulation-industriel-flux-pietons-engins.webp', 1200),
    width: 1200,
    height: 896,
    alt: 'Plan de circulation industriel détaillé sur table d’étude avec voies engins et cheminements piétons',
    caption: 'Étude et conception de plan de circulation',
    isIllustration: true,
  },
  secteurs: {
    src: '/images/organisation-site-industriel-maroc.webp',
    srcSet: responsiveSrcSet('/images/organisation-site-industriel-maroc.webp', 1376),
    width: 1376,
    height: 768,
    alt: 'Unité de production industrielle avec cheminements piétons et allées identifiées par marquage au sol',
    caption: 'Structuration des déplacements en atelier de production',
    isIllustration: true,
  },
  methodo: {
    src: '/images/diagnostic-flux-site-industriel.webp',
    srcSet: responsiveSrcSet('/images/diagnostic-flux-site-industriel.webp', 1376),
    width: 1376,
    height: 768,
    alt: 'Table d’étude industrielle avec plan de circulation, mètre laser et casque de sécurité dans un entrepôt',
    caption: 'Analyse des flux et validation du zonage sur site',
    isIllustration: true,
  },
  guideEntrepot: {
    src: '/images/guide-organiser-allees-entrepot-maroc.webp',
    srcSet: responsiveSrcSet('/images/guide-organiser-allees-entrepot-maroc.webp', 1376),
    width: 1376,
    height: 768,
    alt: 'Allées d’entrepôt logistique organisées avec rayonnages palettes et marquage au sol jaune et blanc délimitant les zones de circulation et de stockage',
    caption: 'Structuration des allées, quais et zones de stockage en entrepôt',
    isIllustration: true,
  },
  guideSignaletique: {
    src: '/images/guide-signaletique-site-industriel-maroc.webp',
    srcSet: responsiveSrcSet('/images/guide-signaletique-site-industriel-maroc.webp', 1376),
    width: 1376,
    height: 768,
    alt: 'Couloir de site industriel équipé de panneaux de signalétique directionnelle suspendus et muraux à repères géométriques',
    caption: 'Conception et implantation de la signalétique directionnelle en usine',
    isIllustration: true,
  },
  guideFlux: {
    src: '/images/guide-separer-flux-pietons-engins-maroc.webp',
    srcSet: responsiveSrcSet('/images/guide-separer-flux-pietons-engins-maroc.webp', 1376),
    width: 1376,
    height: 768,
    alt: 'Cheminement piéton protégé par des barrières et potelets inox avec traversée matérialisée séparé de la voie engins en entrepôt',
    caption: 'Séparation visuelle et physique des flux piétons et chariots élévateurs',
    isIllustration: true,
  },
  guidePrix: {
    src: '/images/guide-devis-marquage-au-sol-industriel-maroc.webp',
    srcSet: responsiveSrcSet('/images/guide-devis-marquage-au-sol-industriel-maroc.webp', 1376),
    width: 1376,
    height: 768,
    alt: 'Relevé technique sur sol béton avec lignes de marquage industriel jaunes et blanches, mètre laser, fiche d’étude et casque de sécurité',
    caption: 'Relevé de chantier et préparation du périmètre avant chiffrage de marquage',
    isIllustration: true,
  },
};

export function normalizeRoutePath(rawPath: string): { route: CanonicalRoute | null } {
  const cleaned = ((rawPath.split('?')[0] ?? '').split('#')[0] ?? '').trim() || '/';
  const lower = cleaned.toLowerCase();
  const withTrailing = lower === '/' ? '/' : lower.endsWith('/') ? lower : `${lower}/`;

  if (withTrailing in ROUTE_META) {
    return { route: withTrailing as CanonicalRoute };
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
  preparationChecklist: string[];
  faqs: { q: string; a: string }[];
  renovation?: { intro: string; items: string[] };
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
      'RIAS Concept accompagne les usines, ateliers et entrepôts au Maroc dans leurs projets de marquage au sol industriel. Nous étudions les voies de circulation des chariots et véhicules internes, les cheminements piétons, les zones de stockage, les espaces de préparation et les abords des quais. Le périmètre, le support, le trafic et les contraintes d’exploitation sont examinés avant de définir les principes de marquage et le phasage.',
    image: IMAGES.marquage,
    ctaLabel: 'Étudier mon projet de marquage',
    renovation: {
      intro: 'Un marquage effacé, endommagé ou devenu incohérent avec l’implantation actuelle mérite une évaluation avant toute reprise. Le périmètre et la méthode sont définis selon l’état réel du support, les usages et les contraintes d’exploitation.',
      items: [
        'Repérer les lignes et zones dont la lisibilité doit être rétablie.',
        'Identifier les tracés à conserver, corriger ou supprimer après validation du site.',
        'Examiner la préparation nécessaire du support et le système de reprise envisageable.',
        'Organiser le phasage avec l’exploitant pour tenir compte des accès et de la coactivité.',
      ],
    },
    problems: [
      'Allées et zones de stockage difficiles à repérer pour les équipes et les visiteurs.',
      'Parcours piétons et voies des engins qui se croisent sans repères au sol clairs.',
      'Marquages effacés ou devenus inadaptés après un changement d’implantation.',
      'Consignes de circulation difficiles à expliquer ou à repérer lors des contrôles internes.',
    ],
    solutions: [
      {
        title: 'Traçage au sol industriel des voies et zones',
        desc: 'Le traçage au sol industriel matérialise les allées principales et secondaires utilisées par les chariots élévateurs et les véhicules internes, selon le plan de circulation validé par le site.',
      },
      {
        title: 'Marquage au sol entrepôt : allées, stockage et quais',
        desc: 'Dans un entrepôt, le marquage distingue les voies engins, cheminements piétons, emplacements palettes, zones de préparation et abords des quais à partir du plan validé.',
      },
      {
        title: 'Zones et cheminements piétons',
        desc: 'Matérialisation des cheminements piétons et traversées définis avec les responsables du site, en cohérence avec les voies des engins.',
      },
      {
        title: 'Zones de stockage et de picking',
        desc: 'Délimitation des emplacements palettes, zones tampons, espaces de picking et aires de préparation des commandes.',
      },
      {
        title: 'Quais de chargement et zones de sécurité',
        desc: 'Repérage des accès, zones de chargement et déchargement et espaces opérationnels à matérialiser selon les consignes du site.',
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
      'Pour un projet de peinture sol industriel, examinez la nature et l’état du support, le trafic, le nettoyage et les conditions d’application avant de retenir un système. La peinture n’est pas automatiquement adaptée à tous les sols ou usages.',
      'Le choix entre peinture, résine, ruban ou autre solution éventuelle ne peut être arrêté sans examiner le support, le trafic, le nettoyage et les conditions d’application.',
      'Les couleurs et symboles doivent suivre le référentiel interne et les consignes applicables validés par les responsables compétents du site ; aucune couleur universelle n’est présumée ici.',
      'Les interventions sont planifiées en tenant compte des contraintes d’accès et de continuité d’activité du site.',
    ],
    preparationChecklist: [
      'La ville du site et le type d’activité (production, stockage, préparation ou expédition).',
      'Un plan ou croquis avec les zones à traiter, même annoté à la main.',
      'Des photos du sol, les surfaces approximatives et les marquages existants à reprendre.',
      'Les contraintes d’accès, horaires, trafic et continuité d’activité à prendre en compte.',
    ],
    benefits: [
      'Lecture immédiate des espaces opérationnels.',
      'Meilleure organisation des déplacements internes.',
      'Identification claire des zones de travail et de stockage.',
      'Support visuel pour rappeler les règles de circulation définies par le site.',
    ],
    faqs: SERVICE_FAQS.marquage,
    relatedRoutes: [
      { label: 'Signalétique professionnelle', route: '/signaletique-industrielle/' },
      { label: 'Plans de circulation & flux', route: '/plans-circulation-industrielle/' },
      { label: 'Solutions par secteur industriel', route: '/secteurs/' },
      { label: 'Notre méthodologie', route: '/methodologie/' },
      { label: 'Guide pour organiser les allées d’un entrepôt', route: '/ressources/organiser-allees-entrepot/' },
      { label: 'Guide pour cadrer le prix d’un marquage au sol', route: '/ressources/prix-marquage-au-sol-industriel-maroc/' },
      { label: 'Guide pour séparer les flux piétons et engins', route: '/ressources/separer-flux-pietons-engins/' },
      { label: 'FAQ organisation industrielle', route: '/faq/' },
    ],
  },
  {
    id: 'signaletique',
    number: '02',
    route: '/signaletique-industrielle/',
    shortTitle: 'Signalétique industrielle',
    title: 'Signalétique industrielle pour usines et entrepôts',
    summary:
      'RIAS Concept accompagne les sites industriels et logistiques au Maroc dans la structuration de leur signalétique : panneaux directionnels, identification des zones et des équipements, consignes et affichage QHSE. Les messages, langues, codes internes, formats et emplacements sont recensés puis examinés avec vos équipes selon les usages et les conditions réelles de lecture.',
    image: IMAGES.signaletique,
    ctaLabel: 'Étudier mon projet de signalétique',
    problems: [
      'Visiteurs, transporteurs ou nouveaux opérateurs qui peinent à s’orienter dès l’entrée du site.',
      'Consignes QHSE dispersées, vieillissantes ou peu visibles dans les zones clés.',
      'Absence d’homogénéité entre les différents ateliers, entrepôts ou bâtiments.',
      'Identification insuffisante des quais, allées, racks ou locaux techniques.',
    ],
    solutions: [
      {
        title: 'Signalétique usine : sécurité et identification',
        desc: 'En usine, les panneaux et pictogrammes servent à identifier les ateliers, équipements et zones, et à présenter les informations d’avertissement, d’obligation et d’évacuation validées par les responsables compétents.',
      },
      {
        title: 'Signalétique logistique et orientation',
        desc: 'La signalétique logistique identifie les entrées, postes de garde, réceptions, quais, bureaux, parkings et accès réservés pour guider les salariés, visiteurs et transporteurs.',
      },
      {
        title: 'Signalétique entrepôt : zones, racks et locaux',
        desc: 'La signalétique entrepôt facilite le repérage des allées, têtes de rayonnage, emplacements de stockage, locaux techniques et zones à accès contrôlé selon la nomenclature du site.',
      },
      {
        title: 'Affichage opérationnel et consignes QHSE',
        desc: 'Organisation des informations internes, consignes de travail et indications utiles au poste, avec des textes et versions linguistiques relus par les équipes concernées.',
      },
    ],
    applications: [
      'Entrées, postes de garde, accueil visiteurs et réception transporteurs',
      'Allées logistiques, quais et têtes de rayonnage',
      'Ateliers de production, postes de travail et zones à accès contrôlé',
      'Locaux techniques, espaces de stockage et bâtiments multi-activités',
    ],
    deliverables: [
      'Inventaire des panneaux et messages existants ou à prévoir, classés par bâtiment, zone, public et usage.',
      'Hiérarchie des informations et proposition de libellés, destinations, langues et codes à faire valider par le site.',
      'Repérage des emplacements et principes d’implantation selon les points de décision et les conditions de lecture.',
      'Maquettes, nomenclature ou liste des panneaux pour validation avant fabrication ou installation, si ces étapes sont incluses au périmètre convenu.',
    ],
    technicalNotes: [
      'Le format, le contraste, la hauteur et le mode de fixation sont examinés selon la distance de lecture, l’éclairage, l’environnement et les contraintes du support.',
      'Les versions en français, arabe ou dans d’autres langues sont définies selon les publics concernés ; les traductions et libellés doivent être relus et validés par le client.',
      'Les pictogrammes, consignes d’évacuation et références réglementaires applicables doivent être confirmés par le responsable HSE ou le référent compétent du site avant validation.',
    ],
    preparationChecklist: [
      'La ville, les bâtiments concernés et les publics à informer ou orienter.',
      'La liste des zones, destinations, accès, quais, racks et locaux à identifier.',
      'Les plans ou inventaires existants, les textes et codes internes déjà validés.',
      'Les langues souhaitées, les contraintes de lecture et quelques photos des emplacements.',
    ],
    benefits: [
      'Repérage plus clair des destinations, zones et accès pour les publics du site.',
      'Messages hiérarchisés et lisibles aux points où une information est nécessaire.',
      'Nomenclature cohérente entre bâtiments, panneaux, plans et repères au sol.',
      'Meilleure articulation entre signalétique, plan de circulation et marquage au sol.',
    ],
    faqs: SERVICE_FAQS.signaletique,
    relatedRoutes: [
      { label: 'Marquage au sol industriel', route: '/marquage-au-sol-industriel/' },
      { label: 'Plans de circulation & flux', route: '/plans-circulation-industrielle/' },
      { label: 'Solutions par secteur industriel', route: '/secteurs/' },
      { label: 'Toutes nos expertises industrielles', route: '/expertises/' },
      { label: 'Guide de signalétique pour site industriel', route: '/ressources/signaletique-site-industriel/' },
      { label: 'Guide pour organiser les allées d’un entrepôt', route: '/ressources/organiser-allees-entrepot/' },
    ],
  },
  {
    id: 'plans',
    number: '03',
    route: '/plans-circulation-industrielle/',
    shortTitle: 'Plans de circulation',
    title: 'Plans de circulation et organisation des flux',
    summary:
      'RIAS Concept étudie les flux des usines et entrepôts au Maroc pour préparer un plan de circulation adapté aux usages du site. La gestion des flux logistiques consiste à analyser les déplacements, les origines et destinations, les parcours piétons, les chariots élévateurs, les véhicules légers et les poids lourds, ainsi que les accès, quais, intersections et zones de congestion. Les principes proposés sont présentés dans un plan de travail à examiner avec les responsables du site.',
    image: IMAGES.plans,
    ctaLabel: 'Faire étudier les flux de mon site',
    problems: [
      'Croisements ou coactivités entre piétons, chariots élévateurs, véhicules légers et poids lourds qui méritent une analyse.',
      'Parcours, sens de circulation et zones d’attente difficiles à comprendre lors d’une extension ou d’une réorganisation.',
      'Accès, entrées, sorties et quais dont l’organisation est peu lisible pour les équipes et les transporteurs.',
      'Décisions de marquage ou de signalétique prises sans vision globale des déplacements et des contraintes d’exploitation.',
    ],
    solutions: [
      {
        title: 'Analyse des déplacements existants',
        desc: 'Collecte des origines et destinations, des horaires et usages principaux ; repérage des parcours réels, croisements, attentes et zones de congestion à partir des informations et observations disponibles.',
      },
      {
        title: 'Séparation des flux piétons et engins',
        desc: 'Étude des cheminements piétons et des itinéraires des chariots, véhicules légers et poids lourds ; identification des points de rencontre et des possibilités de séparation ou de traitement à valider par le site.',
      },
      {
        title: 'Organisation des accès et des zones',
        desc: 'Prise en compte des entrées, sorties, voies internes, zones de manœuvre, files d’attente, quais, zones de réception-expédition et espaces de stockage.',
      },
      {
        title: 'Conception de plans d’implantation lisibles',
        desc: 'Mise en forme d’un plan annoté présentant les parcours et principes d’organisation proposés, pour revue avec les interlocuteurs opérationnels et HSE désignés.',
      },
    ],
    applications: [
      'Création, extension ou réimplantation d’un entrepôt logistique',
      'Réorganisation d’une usine, d’un atelier ou d’une unité de production',
      'Analyse des déplacements et préparation d’une revue interne avec les équipes HSE/QHSE',
      'Révision d’un plan existant avant coordination du marquage au sol et de la signalétique',
    ],
    deliverables: [
      'Synthèse de cadrage des flux : origines et destinations, catégories d’usagers et de véhicules, horaires ou contraintes d’exploitation communiqués.',
      'Plan de circulation annoté présentant, selon le périmètre convenu, les cheminements piétons, itinéraires véhicules, accès, quais et zones fonctionnelles.',
      'Repérage des croisements, points de congestion, zones de manœuvre et situations de coactivité à examiner avec les responsables du site.',
      'Liste des points à arbitrer et version de travail destinée à la revue et à la validation par les interlocuteurs désignés par le client.',
    ],
    technicalNotes: [
      'La précision du diagnostic et du plan dépend des plans de masse, cotes, relevés, informations de trafic et possibilités d’observation disponibles au cadrage.',
      'Le périmètre, les formats de fichiers, les niveaux de détail, les éventuels relevés sur site et les supports d’affichage sont définis ensemble avant démarrage.',
      'Les propositions sont des supports d’étude et d’organisation ; les règles applicables, arbitrages opérationnels et validations HSE ou réglementaires restent de la responsabilité de l’exploitant et de ses référents compétents.',
    ],
    preparationChecklist: [
      'Un plan de masse ou d’implantation à jour, même provisoire, avec les dimensions connues.',
      'La liste des flux et véhicules : piétons, chariots élévateurs, véhicules légers, camions et visiteurs, avec les horaires ou fréquences connus.',
      'Les entrées, sorties, quais, zones de manœuvre, stockage, intersections et points de congestion déjà identifiés.',
      'Les changements prévus : extension, nouvel équipement, modification des flux ou réorganisation des zones.',
    ],
    benefits: [
      'Vision structurée des déplacements et des principaux flux du site.',
      'Identification des croisements, congestions et situations de coactivité à examiner.',
      'Support commun de discussion entre HSE, production, maintenance et logistique.',
      'Base de coordination pour préparer, dans un second temps, le marquage au sol et la signalétique retenus.',
    ],
    faqs: SERVICE_FAQS.plans,
    relatedRoutes: [
      { label: 'Marquage au sol industriel', route: '/marquage-au-sol-industriel/' },
      { label: 'Signalétique professionnelle', route: '/signaletique-industrielle/' },
      { label: 'Solutions par secteur industriel', route: '/secteurs/' },
      { label: 'Toutes nos expertises industrielles', route: '/expertises/' },
      { label: 'Notre méthodologie', route: '/methodologie/' },
      { label: 'Guide pour séparer les flux piétons et engins', route: '/ressources/separer-flux-pietons-engins/' },
      { label: 'Guide pour organiser les allées d’un entrepôt', route: '/ressources/organiser-allees-entrepot/' },
    ],
  },
];
export interface SectorItem {
  number: string;
  title: string;
  env: string;
  shortDesc: string;
  needs: string;
  image: ImageAsset;
}

export const SECTORS: SectorItem[] = [
  {
    number: '01',
    title: 'Industrie et production',
    env: 'Usines d’assemblage, ateliers mécaniques et lignes de fabrication',
    shortDesc: 'Circulation entre postes, accès aux lignes et zones de travail repérés.',
    needs:
      'Examiner les circulations entre postes, les approvisionnements, les zones de stockage intermédiaire et les accès aux lignes. Les limites et règles de circulation sont définies avec l’exploitant et ses équipes.',
    image: {
      src: '/images/organisation-site-industriel-maroc.webp',
      srcSet: responsiveSrcSet('/images/organisation-site-industriel-maroc.webp', 1376),
      width: 1376,
      height: 768,
      alt: 'Illustration d’un atelier de production industrielle avec allées de circulation et zones délimitées au sol',
      caption: 'Organisation visuelle en atelier de production',
      isIllustration: true,
    },
  },
  {
    number: '02',
    title: 'Logistique et entreposage',
    env: 'Entrepôts, plateformes logistiques et centres de distribution',
    shortDesc: 'Voies chariots, cheminements piétons, quais, zones tampons et emplacements.',
    needs:
      'Analyser les parcours piétons et chariots, les zones de réception et d’expédition, les quais, les aires de préparation et les emplacements. Les flux des transporteurs et les règles d’accès sont intégrés au cadrage avec le site.',
    image: {
      src: '/images/guide-organiser-allees-entrepot-maroc.webp',
      srcSet: responsiveSrcSet('/images/guide-organiser-allees-entrepot-maroc.webp', 1376),
      width: 1376,
      height: 768,
      alt: 'Illustration d’un entrepôt logistique avec rayonnages palettes, quais et allées marquées au sol en jaune et blanc',
      caption: 'Structuration des allées et quais en entrepôt logistique',
      isIllustration: true,
    },
  },
  {
    number: '03',
    title: 'Automobile et équipementiers',
    env: 'Sites de production et environnements sous-traitants à cadence soutenue',
    shortDesc: 'Flux d’approvisionnement, zones de kitting, postes de contrôle et traversées.',
    needs:
      'Étudier les liaisons entre ateliers, les circuits d’approvisionnement, les zones de kitting et les postes de contrôle. Le séquencement et les contraintes de cadence sont recueillis auprès des responsables de production.',
    image: {
      src: '/images/domaine-automobile-equipementiers-maroc.webp',
      srcSet: responsiveSrcSet('/images/domaine-automobile-equipementiers-maroc.webp', 1376),
      width: 1376,
      height: 774,
      alt: 'Illustration d’un site équipementier automobile avec séparation au sol des voies engins et des cheminements piétons',
      caption: 'Séparation des flux dans un site équipementier automobile',
      isIllustration: true,
    },
  },
  {
    number: '04',
    title: 'Agroalimentaire',
    env: 'Espaces de transformation, conditionnement et stockage',
    shortDesc: 'Zonage des espaces, circulation des matières et repérage des accès.',
    needs:
      'Distinguer les zones de réception, transformation, conditionnement et stockage, puis examiner les parcours et accès. Les supports, produits, méthodes de nettoyage et modes d’intervention sont à valider avec les responsables qualité, hygiène et exploitation du site.',
    image: {
      src: '/images/domaine-agroalimentaire-marquage-sol.webp',
      srcSet: responsiveSrcSet('/images/domaine-agroalimentaire-marquage-sol.webp', 1376),
      width: 1376,
      height: 774,
      alt: 'Illustration d’une halle agroalimentaire propre avec marquage au sol sur résine et zones de conditionnement',
      caption: 'Délimitation des zones en environnement agroalimentaire',
      isIllustration: true,
    },
  },
  {
    number: '05',
    title: 'Pharmaceutique et chimie',
    env: 'Unités de fabrication, laboratoires et zones techniques sensibles',
    shortDesc: 'Accès techniques, sas et zones identifiées selon les consignes internes.',
    needs:
      'Organiser le repérage des accès et zones techniques à partir des consignes et contraintes communiquées par le site. Les équipes QHSE et les responsables compétents valident les textes, pictogrammes, supports et règles applicables.',
    image: {
      src: '/images/domaine-pharmaceutique-chimie-signaletique.webp',
      srcSet: responsiveSrcSet('/images/domaine-pharmaceutique-chimie-signaletique.webp', 1376),
      width: 1376,
      height: 774,
      alt: 'Illustration d’un couloir technique pharmaceutique avec marquage au sol sur résine époxy et accès réglementés',
      caption: 'Repérage des circulations en environnement pharmaceutique et technique',
      isIllustration: true,
    },
  },
  {
    number: '06',
    title: 'Bâtiments et espaces professionnels',
    env: 'Infrastructures techniques, centres de maintenance et parkings professionnels',
    shortDesc: 'Stationnements, accès visiteurs, cheminements et orientation entre bâtiments.',
    needs:
      'Clarifier les accès visiteurs et prestataires, les cheminements piétons, les voies véhicules et les zones de stationnement. Les points d’accueil, destinations et règles d’accès sont confirmés avec le gestionnaire du site.',
    image: {
      src: '/images/facade-site-industriel-contemporain.webp',
      srcSet: responsiveSrcSet('/images/facade-site-industriel-contemporain.webp', 1376),
      width: 1376,
      height: 768,
      alt: 'Illustration de l’extérieur d’un bâtiment professionnel moderne avec marquage au sol de stationnement et traversée piétonne',
      caption: 'Organisation des accès et stationnements professionnels',
      isIllustration: true,
    },
  },
];
export const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Diagnostiquer le site et ses usages',
    summary: 'Comprendre la configuration réelle, les activités et les contraintes avant de proposer des repères ou des interventions.',
    details: [
      'Échanger avec les interlocuteurs désignés : direction de site, exploitation, logistique, production, maintenance et HSE.',
      'Examiner les plans disponibles, photos, accès, zones de stockage, postes de travail et parcours habituels.',
      'Identifier les flux concernés, les points de croisement, les changements d’implantation et les contraintes de coactivité.',
      'Préciser les données manquantes et les éventuels relevés complémentaires à prévoir avec le client.',
    ],
  },
  {
    step: '02',
    title: 'Concevoir une réponse cohérente',
    summary: 'Traduire les besoins validés en principes d’organisation visuelle, en documents de travail et en périmètre clair.',
    details: [
      'Structurer les parcours piétons et véhicules, les accès, intersections et zones fonctionnelles lorsque le projet le nécessite.',
      'Définir les principes de marquage et de signalétique à partir des règles, usages et référentiels communiqués par le site.',
      'Coordonner les plans, noms de zones, messages et repères pour éviter les indications contradictoires.',
      'Présenter les options, limites de prestation, hypothèses et points à arbitrer avant validation.',
    ],
  },
  {
    step: '03',
    title: 'Préparer et coordonner le déploiement',
    summary: 'Organiser les interventions retenues en tenant compte des conditions d’accès et de la continuité d’exploitation.',
    details: [
      'Confirmer le périmètre, les documents validés, les prérequis des supports et les zones accessibles.',
      'Définir le séquencement, les interfaces et les modalités de balisage convenues avec l’exploitant.',
      'Coordonner les accès et les périodes d’intervention avec les responsables désignés.',
      'Réaliser uniquement les prestations prévues au périmètre contractuel et selon les validations obtenues.',
    ],
  },
  {
    step: '04',
    title: 'Contrôler et transmettre les éléments de clôture',
    summary: 'Vérifier les réalisations au regard du périmètre convenu et partager les éventuels points restant à traiter.',
    details: [
      'Revoir la lisibilité des parcours, l’identification des zones et le positionnement des panneaux prévus au projet.',
      'Comparer les réalisations aux plans, maquettes et critères de réception validés.',
      'Consigner les réserves éventuelles et les corrections à arbitrer avec le client.',
      'Transmettre les documents de clôture et recommandations d’entretien uniquement lorsqu’ils sont inclus au périmètre.',
    ],
  },
];

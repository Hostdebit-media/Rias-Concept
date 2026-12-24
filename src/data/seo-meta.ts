import type { CanonicalRoute } from './routes';

export const DEFAULT_SITE_URL = 'https://rias.hdmd.workers.dev';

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
    title: 'RIAS Concept Maroc | Organisation industrielle des flux',
    description:
      'RIAS Concept structure vos sites au Maroc : marquage au sol industriel, signalétique et plans de circulation pour usines et entrepôts. Demandez une étude.',
    h1: 'Marquage au sol et signalétique industrielle au Maroc',
    primaryKeyword: 'marquage au sol industriel Maroc',
    secondaryKeywords: ['signalétique industrielle Maroc', 'plan de circulation usine', 'organisation des flux industriels'],
    breadcrumbLabel: 'Accueil',
    indexable: true,
    pageType: 'home',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
  },
  '/expertises/': {
    title: 'Organisation industrielle au Maroc | RIAS Concept SARL',
    description:
      'Découvrez les expertises RIAS Concept : marquage au sol, signalétique et plans de circulation pour usines et entrepôts industriels au Maroc. Faites le point.',
    h1: 'Nos expertises en organisation industrielle',
    primaryKeyword: 'organisation industrielle Maroc',
    secondaryKeywords: ['marquage au sol industriel', 'signalétique professionnelle', 'plans de circulation'],
    breadcrumbLabel: 'Expertises',
    indexable: true,
    pageType: 'hub',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
  },
  '/marquage-au-sol-industriel/': {
    title: 'Marquage au sol industriel au Maroc | RIAS Concept',
    description:
      'Délimitez allées, zones piétonnes, voies engins, stockages et quais avec un marquage au sol adapté à votre usine ou entrepôt au Maroc. Demandez une étude.',
    h1: 'Marquage au sol industriel et entrepôt au Maroc',
    primaryKeyword: 'marquage au sol industriel Maroc',
    secondaryKeywords: ['marquage au sol entrepôt', 'marquage zones piétonnes', 'marquage zones de stockage', 'marquage entrepôt Casablanca'],
    breadcrumbLabel: 'Marquage au sol industriel',
    indexable: true,
    pageType: 'service',
    ogImage: '/images/marquage-au-sol-industriel-entrepot-maroc.webp',
  },
  '/signaletique-industrielle/': {
    title: 'Signalétique industrielle au Maroc | RIAS Concept SARL',
    description:
      'Identifiez vos zones, guidez les déplacements et rendez vos consignes lisibles avec une signalétique industrielle cohérente pour usines et entrepôts au Maroc.',
    h1: 'Signalétique industrielle et professionnelle',
    primaryKeyword: 'signalétique industrielle Maroc',
    secondaryKeywords: ['signalisation sécurité usine', 'panneaux directionnels entrepôt', 'pictogrammes industriels'],
    breadcrumbLabel: 'Signalétique industrielle',
    indexable: true,
    pageType: 'service',
    ogImage: '/images/signaletique-industrielle-usine-maroc.webp',
  },
  '/plans-circulation-industrielle/': {
    title: 'Plan de circulation usine au Maroc | RIAS Concept SARL',
    description:
      'Analysez les déplacements et structurez les flux piétons et véhicules avec un plan de circulation adapté à votre usine, entrepôt ou site logistique au Maroc.',
    h1: 'Plans de circulation et organisation des flux',
    primaryKeyword: 'plan de circulation usine',
    secondaryKeywords: ['plan de circulation entrepôt', 'organisation des flux industriels', 'séparation flux piétons engins'],
    breadcrumbLabel: 'Plans de circulation',
    indexable: true,
    pageType: 'service',
    ogImage: '/images/plan-circulation-entrepot-logistique.webp',
  },
  '/secteurs/': {
    title: 'Solutions d’organisation industrielle au Maroc | RIAS',
    description:
      'RIAS Concept adapte l’organisation visuelle aux sites industriels, logistiques, automobiles, agroalimentaires et bâtiments professionnels au Maroc aujourd’hui.',
    h1: 'Environnements et secteurs ciblés',
    primaryKeyword: 'signalisation pour sites industriels Maroc',
    secondaryKeywords: ['organisation entrepôt logistique', 'marquage sol usine', 'signalétique plateforme distribution'],
    breadcrumbLabel: 'Secteurs',
    indexable: true,
    pageType: 'hub',
    ogImage: '/images/cheminement-pieton-zone-industrielle.webp',
  },
  '/methodologie/': {
    title: 'Méthode d’organisation industrielle | RIAS Concept',
    description:
      'Comprenez la méthode RIAS Concept en quatre étapes : analyse du site, structuration de la réponse, déploiement précis et vérification de la lisibilité.',
    h1: 'Notre méthode d’organisation industrielle',
    primaryKeyword: 'méthode organisation visuelle industrielle',
    secondaryKeywords: ['diagnostic circulation usine', 'déploiement marquage industriel'],
    breadcrumbLabel: 'Méthodologie',
    indexable: true,
    pageType: 'hub',
    ogImage: '/images/etude-organisation-flux-industriels.webp',
  },
  '/a-propos/': {
    title: 'RIAS Concept : organisation industrielle à Casablanca',
    description:
      'RIAS Concept accompagne les entreprises de Casablanca et du Maroc en marquage au sol industriel, signalétique professionnelle et organisation des flux.',
    h1: 'À propos de RIAS Concept',
    primaryKeyword: 'RIAS Concept Casablanca',
    secondaryKeywords: ['signalisation industrielle Casablanca', 'organisation visuelle entreprise Maroc'],
    breadcrumbLabel: 'À propos',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/etude-organisation-flux-industriels.webp',
  },
  '/ressources/': {
    title: 'Guides de marquage et flux industriels | RIAS Concept',
    description:
      'Consultez les guides RIAS Concept pour organiser les allées d’entrepôt, concevoir une signalétique lisible et séparer les flux piétons et engins au Maroc.',
    h1: 'Guides et ressources techniques',
    primaryKeyword: 'guide marquage au sol industriel',
    secondaryKeywords: ['organiser allées entrepôt', 'séparation piétons chariots', 'signalétique sécurité atelier'],
    breadcrumbLabel: 'Ressources',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/plan-circulation-entrepot-logistique.webp',
  },
  '/ressources/organiser-allees-entrepot/': {
    title: 'Organiser les allées d’un entrepôt | RIAS Concept SARL',
    description:
      'Apprenez à structurer les allées, zones de stockage et quais d’un entrepôt avant un marquage au sol industriel. Guide pratique RIAS Concept, étape par étape.',
    h1: 'Comment structurer les allées et zones d’un entrepôt ?',
    primaryKeyword: 'organiser allées entrepôt',
    secondaryKeywords: ['marquage au sol entrepôt', 'zones de stockage', 'circulation logistique'],
    breadcrumbLabel: 'Organiser les allées d’un entrepôt',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/plan-circulation-entrepot-logistique.webp',
  },
  '/ressources/signaletique-site-industriel/': {
    title: 'Signalétique claire pour site industriel | RIAS Concept',
    description:
      'Découvrez comment hiérarchiser les panneaux, pictogrammes et repères d’un site industriel pour guider équipes, visiteurs et transporteurs au Maroc. Guide pratique.',
    h1: 'Concevoir une signalétique claire pour un site industriel',
    primaryKeyword: 'signalétique site industriel',
    secondaryKeywords: ['signalétique industrielle', 'panneaux sécurité entreprise', 'orientation site industriel'],
    breadcrumbLabel: 'Signalétique pour site industriel',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/signaletique-industrielle-usine-maroc.webp',
  },
  '/ressources/separer-flux-pietons-engins/': {
    title: 'Séparer piétons et engins en entrepôt | RIAS Concept',
    description:
      'Méthode pour repérer les zones de coactivité, clarifier les parcours et préparer un plan de circulation séparant les flux piétons et engins au Maroc, pas à pas.',
    h1: 'Séparer les flux piétons et engins de manutention',
    primaryKeyword: 'circulation piétons chariots',
    secondaryKeywords: ['séparation flux piétons engins', 'plan circulation entrepôt', 'organisation flux logistiques'],
    breadcrumbLabel: 'Séparer les flux piétons et engins',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/plan-circulation-entrepot-logistique.webp',
  },
  '/ressources/prix-marquage-au-sol-industriel-maroc/': {
    title: 'Prix du marquage au sol industriel au Maroc | Guide RIAS',
    description:
      'Comprenez les facteurs qui déterminent le prix d’un marquage au sol industriel au Maroc : surface, support, préparation, complexité et contraintes du site.',
    h1: 'Prix du marquage au sol industriel au Maroc : comment cadrer un devis ?',
    primaryKeyword: 'prix marquage au sol industriel Maroc',
    secondaryKeywords: ['devis marquage sol industriel', 'coût signalétique entrepôt', 'préparation support marquage'],
    breadcrumbLabel: 'Prix du marquage au sol industriel',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/marquage-au-sol-industriel-entrepot-maroc.webp',
  },
  '/faq/': {
    title: 'FAQ marquage au sol industriel | RIAS Concept SARL',
    description:
      'Trouvez les réponses aux questions sur le marquage au sol industriel, la signalétique, les plans de circulation, les délais et la demande de devis au Maroc.',
    h1: 'Questions fréquentes sur l’organisation industrielle',
    primaryKeyword: 'FAQ marquage au sol industriel',
    secondaryKeywords: ['devis signalétique Maroc', 'zone intervention RIAS Concept'],
    breadcrumbLabel: 'FAQ',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
  },
  '/contact/': {
    title: 'Devis marquage au sol industriel au Maroc | RIAS Concept',
    description:
      'Demandez une étude de marquage au sol, signalétique ou plan de circulation à RIAS Concept. Échange par formulaire, e-mail, téléphone ou WhatsApp au Maroc.',
    h1: 'Demandez une étude de votre site industriel',
    primaryKeyword: 'devis marquage au sol industriel Maroc',
    secondaryKeywords: ['contact RIAS Concept Casablanca', 'étude plan de circulation'],
    breadcrumbLabel: 'Contact',
    indexable: true,
    pageType: 'conversion',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
  },
  '/mentions-legales/': {
    title: 'Mentions légales | RIAS Concept SARL à Casablanca',
    description: 'Consultez les informations légales de RIAS Concept SARL : identité de l’éditeur, coordonnées, directeur de publication et hébergeur du site basé à Casablanca, Maroc.',
    h1: 'Mentions légales',
    primaryKeyword: 'mentions légales RIAS Concept',
    secondaryKeywords: [],
    breadcrumbLabel: 'Mentions légales',
    indexable: true,
    pageType: 'legal',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
  },
  '/confidentialite/': {
    title: 'Politique de confidentialité | RIAS Concept au Maroc',
    description: 'Découvrez comment RIAS Concept traite les données personnelles lors de la consultation du site, d’une demande de contact et de l’exercice de vos droits au Maroc.',
    h1: 'Politique de confidentialité',
    primaryKeyword: 'politique de confidentialité RIAS Concept',
    secondaryKeywords: [],
    breadcrumbLabel: 'Confidentialité',
    indexable: true,
    pageType: 'legal',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
  },
};

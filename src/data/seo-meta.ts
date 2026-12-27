import type { CanonicalRoute } from './routes';

export const DEFAULT_SITE_URL = 'https://riasconcept.sarl';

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
    title: 'RIAS Concept Maroc | Organisation visuelle industrielle',
    description:
      'RIAS Concept structure vos sites au Maroc : marquage au sol industriel, signalétique et plans de circulation pour usines et entrepôts. Demandez une étude.',
    h1: 'Structurez les espaces et les circulations de votre site industriel au Maroc',
    primaryKeyword: 'organisation visuelle industrielle Maroc',
    secondaryKeywords: ['marquage au sol industriel Maroc', 'signalétique industrielle Maroc', 'plan de circulation usine'],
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
    title: 'Signalétique industrielle au Maroc | RIAS Concept',
    description:
      'Concevez une signalétique industrielle au Maroc pour identifier les zones, orienter les équipes et rendre les consignes lisibles dans vos usines et entrepôts.',
    h1: 'Signalétique industrielle et professionnelle',
    primaryKeyword: 'signalétique industrielle Maroc',
    secondaryKeywords: ['signalétique industrielle Casablanca', 'signalétique entrepôt', 'panneaux sécurité usine', 'panneaux directionnels entrepôt', 'signalétique HSE entreprise'], 
    breadcrumbLabel: 'Signalétique industrielle',
    indexable: true,
    pageType: 'service',
    ogImage: '/images/signaletique-industrielle-usine-maroc.webp',
  },
  '/plans-circulation-industrielle/': {
    title: 'Plan de circulation usine et entrepôt au Maroc | RIAS',
    description:
      'Préparez un plan de circulation pour votre usine ou entrepôt au Maroc : analyse des parcours, flux piétons et engins, accès, quais et zones logistiques.',
    h1: 'Plans de circulation et organisation des flux',
    primaryKeyword: 'plan de circulation usine',
    secondaryKeywords: ['plan de circulation entrepôt', 'plan de circulation site industriel', 'séparation piétons chariots élévateurs', 'diagnostic flux entrepôt', 'plan de circulation logistique'], 
    breadcrumbLabel: 'Plans de circulation',
    indexable: true,
    pageType: 'service',
    ogImage: '/images/plan-circulation-entrepot-logistique.webp',
  },
  '/secteurs/': {
    title: 'Solutions d’organisation industrielle au Maroc | RIAS',
    description:
      'RIAS Concept adapte l’organisation visuelle aux usines, entrepôts logistiques, sites automobiles, unités agroalimentaires et bâtiments professionnels au Maroc.',
    h1: 'Environnements et secteurs ciblés',
    primaryKeyword: 'signalisation pour sites industriels Maroc',
    secondaryKeywords: ['organisation entrepôt logistique', 'marquage au sol entrepôt logistique', 'signalétique plateforme logistique', 'organisation flux atelier production'], 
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
    secondaryKeywords: ['diagnostic circulation usine', 'audit circulation site industriel', 'déploiement marquage au sol industriel'], 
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
    secondaryKeywords: ['organiser allées entrepôt', 'séparation piétons chariots', 'signalétique sécurité atelier', 'couleurs marquage au sol usine', 'devis marquage au sol industriel'], 
    breadcrumbLabel: 'Ressources',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/plan-circulation-entrepot-logistique.webp',
  },
  '/ressources/organiser-allees-entrepot/': {
    title: 'Organiser les allées d’un entrepôt | Guide RIAS',
    description:
      'Méthode pour organiser les allées d’un entrepôt : relever les flux, distinguer les zones et valider le plan avant le marquage au sol et les panneaux.',
    h1: 'Comment structurer les allées et zones d’un entrepôt ?',
    primaryKeyword: 'organiser allées entrepôt',
    secondaryKeywords: ['marquage au sol entrepôt', 'zones de stockage', 'circulation logistique'],
    breadcrumbLabel: 'Organiser les allées d’un entrepôt',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/plan-circulation-entrepot-logistique.webp',
  },
  '/ressources/signaletique-site-industriel/': {
    title: 'Signalétique industrielle : concevoir les panneaux',
    description:
      'Concevez la signalétique d’un site industriel : hiérarchisez les messages, placez les panneaux et faites valider textes et pictogrammes sur votre site.',
    h1: 'Concevoir une signalétique claire pour un site industriel',
    primaryKeyword: 'signalétique site industriel',
    secondaryKeywords: ['signalétique industrielle', 'panneaux sécurité entreprise', 'orientation site industriel'],
    breadcrumbLabel: 'Signalétique pour site industriel',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/signaletique-industrielle-usine-maroc.webp',
  },
  '/ressources/separer-flux-pietons-engins/': {
    title: 'Séparer piétons et engins en entrepôt : méthode',
    description:
      'Méthode pour repérer les croisements piétons-engins, préparer un plan de circulation et faire valider les parcours avant de modifier les repères du site.',
    h1: 'Séparer les flux piétons et engins de manutention',
    primaryKeyword: 'circulation piétons chariots',
    secondaryKeywords: ['séparation flux piétons engins', 'plan circulation entrepôt', 'organisation flux logistiques'],
    breadcrumbLabel: 'Séparer les flux piétons et engins',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/plan-circulation-entrepot-logistique.webp',
  },
  '/ressources/prix-marquage-au-sol-industriel-maroc/': {
    title: 'Prix du marquage au sol industriel : cadrer un devis',
    description:
      'Prix du marquage au sol industriel au Maroc : comparez des devis à périmètre égal et vérifiez les postes de préparation, d’intervention et de réception.',
    h1: 'Prix du marquage au sol industriel au Maroc : comment cadrer un devis ?',
    primaryKeyword: 'prix marquage au sol industriel Maroc',
    secondaryKeywords: ['devis marquage sol industriel', 'coût signalétique entrepôt', 'préparation support marquage'],
    breadcrumbLabel: 'Prix du marquage au sol industriel',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/marquage-au-sol-industriel-entrepot-maroc.webp',
  },
  '/faq/': {
    title: 'Questions fréquentes | Services RIAS Concept Maroc',
    description:
      'Réponses aux questions sur le marquage au sol, la signalétique industrielle, les plans de circulation et la préparation d’une demande d’étude au Maroc.',
    h1: 'Questions fréquentes sur l’organisation industrielle',
    primaryKeyword: 'FAQ RIAS Concept',
    secondaryKeywords: ['devis signalétique Maroc', 'zone intervention RIAS Concept'],
    breadcrumbLabel: 'FAQ',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
  },
  '/contact/': {
    title: 'Contacter RIAS Concept au Maroc | Étude de site',
    description:
      'Présentez votre besoin en marquage au sol, signalétique ou plan de circulation. Contactez RIAS Concept pour cadrer une étude adaptée à votre site au Maroc.',
    h1: 'Demandez une étude de votre site industriel',
    primaryKeyword: 'contact RIAS Concept Maroc',
    secondaryKeywords: ['contact RIAS Concept Casablanca', 'étude plan de circulation'],
    breadcrumbLabel: 'Contact',
    indexable: true,
    pageType: 'conversion',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
  },
  '/mentions-legales/': {
    title: 'Mentions légales | RIAS Concept SARL à Casablanca',
    description: 'Consultez l’identité de RIAS Concept SARL, ses coordonnées, le directeur de publication et l’hébergeur du site à Casablanca.',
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
    description: 'Découvrez comment RIAS Concept traite vos données lors de la navigation, des demandes de contact et de l’exercice de vos droits.',
    h1: 'Politique de confidentialité',
    primaryKeyword: 'politique de confidentialité RIAS Concept',
    secondaryKeywords: [],
    breadcrumbLabel: 'Confidentialité',
    indexable: true,
    pageType: 'legal',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
  },
};

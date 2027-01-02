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
  ogImage: string;
  ogImageWidth: number;
  ogImageHeight: number;
  ogImageAlt?: string;
}

export const ROUTE_META: Record<CanonicalRoute, RouteMeta> = {
  '/': {
    title: 'Organisation des sites industriels au Maroc | RIAS Concept',
    description:
      'RIAS Concept aide les usines et entrepôts au Maroc à organiser leurs flux : diagnostic, plans de circulation, marquage au sol industriel et signalétique.',
    h1: 'Organisation visuelle des sites industriels au Maroc',
    primaryKeyword: 'organisation visuelle industrielle Maroc',
    secondaryKeywords: ['organisation des flux industriels', 'organisation des espaces industriels', 'diagnostic des flux industriels', 'marquage au sol industriel', 'signalétique industrielle', 'plan de circulation usine', 'Casablanca-Settat'],
    breadcrumbLabel: 'Accueil',
    indexable: true,
    pageType: 'home',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
  },
  '/expertises/': {
    title: 'Expertises en organisation industrielle au Maroc | RIAS',
    description:
      'Trois expertises pour usines et entrepôts au Maroc : plans de circulation, marquage au sol et signalétique. Identifiez le bon point de départ.',
    h1: 'Trois expertises pour organiser les sites industriels',
    primaryKeyword: 'organisation industrielle Maroc',
    secondaryKeywords: ['organisation flux usine entrepôt', 'diagnostic circulation industrielle', 'solutions visuelles sites professionnels', 'expertises industrielles Casablanca', 'complémentarité plan marquage signalétique'],
    breadcrumbLabel: 'Expertises',
    indexable: true,
    pageType: 'hub',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
  },
  '/marquage-au-sol-industriel/': {
    title: 'Marquage au sol industriel au Maroc | RIAS Concept',
    description:
      'RIAS Concept accompagne les usines et entrepôts au Maroc : marquage des voies engins, passages piétons, zones de stockage, quais et rénovation.',
    h1: 'Marquage au sol industriel pour usines et entrepôts au Maroc',
    primaryKeyword: 'marquage au sol industriel Maroc',
    secondaryKeywords: ['marquage au sol usine', 'marquage au sol entrepôt', 'traçage au sol industriel', 'peinture sol industriel', 'marquage voies chariots élévateurs', 'marquage zones piétonnes', 'marquage zones de stockage', 'rénovation marquage au sol industriel', 'devis marquage au sol entrepôt', 'marquage au sol industriel Casablanca'],
    breadcrumbLabel: 'Marquage au sol industriel',
    indexable: true,
    pageType: 'service',
    ogImage: '/images/marquage-au-sol-industriel-entrepot-maroc.webp',
    ogImageWidth: 1200,
    ogImageHeight: 670,
  },
  '/signaletique-industrielle/': {
    title: 'Signalétique industrielle au Maroc | RIAS Concept',
    description:
      'RIAS Concept structure la signalétique des usines et entrepôts au Maroc : panneaux de sécurité, orientation, identification des zones et affichage QHSE.',
    h1: 'Signalétique industrielle pour usines et entrepôts au Maroc',
    primaryKeyword: 'signalétique industrielle Maroc',
    secondaryKeywords: ['signalétique industrielle Casablanca', 'entreprise signalétique industrielle', 'signalétique usine', 'signalétique entrepôt', 'panneaux signalisation industrielle', 'panneaux sécurité usine', 'signalisation sécurité entrepôt', 'panneaux directionnels site industriel', 'identification zones de stockage', 'signalétique logistique', 'signalétique HSE entreprise', 'signalétique en arabe et français usine', 'signalétique évacuation entrepôt'],
    breadcrumbLabel: 'Signalétique industrielle',
    indexable: true,
    pageType: 'service',
    ogImage: '/images/signaletique-industrielle-francaise-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 774,
  },
  '/plans-circulation-industrielle/': {
    title: 'Plan de circulation industrielle au Maroc | RIAS Concept',
    description:
      'RIAS Concept étudie les flux des usines et entrepôts au Maroc : parcours piétons, circulation des engins, accès, quais et organisation logistique.',
    h1: 'Plan de circulation d’usine et d’entrepôt au Maroc',
    primaryKeyword: 'plan de circulation usine Maroc',
    secondaryKeywords: ['plan de circulation entrepôt', 'plan de circulation site industriel', 'gestion des flux logistiques', 'séparation piétons chariots élévateurs', 'diagnostic flux entrepôt', 'étude circulation site industriel', 'plan de circulation logistique', 'organisation circulation entrepôt', 'plan de circulation Casablanca'], 
    breadcrumbLabel: 'Plans de circulation',
    indexable: true,
    pageType: 'service',
    ogImage: '/images/plan-circulation-industriel-16x9.webp',
    ogImageWidth: 1376,
    ogImageHeight: 774,
  },
  '/secteurs/': {
    title: 'Solutions industrielles par secteur au Maroc | RIAS Concept',
    description:
      'RIAS Concept adapte plans, marquage et signalétique aux usines, entrepôts, sites automobiles, agroalimentaires et environnements techniques au Maroc.',
    h1: 'Des solutions d’organisation adaptées à chaque secteur',
    primaryKeyword: 'organisation visuelle par secteur industriel Maroc',
    secondaryKeywords: ['organisation visuelle usine', 'solutions visuelles plateforme logistique', 'signalétique plateforme logistique', 'organisation flux atelier production', 'marquage au sol usine automobile', 'organisation site agroalimentaire', 'signalétique site pharmaceutique', 'signalisation bâtiment professionnel'],
    breadcrumbLabel: 'Secteurs',
    indexable: true,
    pageType: 'hub',
    ogImage: '/images/guide-separer-flux-pietons-engins-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
  },
  '/methodologie/': {
    title: 'Méthodologie industrielle au Maroc | RIAS Concept',
    description:
      'Découvrez la méthode RIAS Concept : diagnostic du site, conception des repères visuels, préparation et vérification des interventions au Maroc.',
    h1: 'Notre méthodologie pour organiser un site industriel',
    primaryKeyword: 'méthodologie organisation industrielle Maroc',
    secondaryKeywords: ['méthode organisation visuelle industrielle', 'diagnostic organisation site industriel', 'étapes projet marquage signalétique', 'audit organisation visuelle usine', 'préparation projet industriel', 'coordination intervention site occupé', 'validation plan circulation usine'],
    breadcrumbLabel: 'Méthodologie',
    indexable: true,
    pageType: 'hub',
    ogImage: '/images/etude-organisation-flux-industriels.webp',
    ogImageWidth: 1200,
    ogImageHeight: 670,
  },
  '/a-propos/': {
    title: 'RIAS Concept Casablanca | Organisation industrielle',
    description:
      'Entreprise marocaine créée en 2014 à Casablanca, RIAS Concept intervient en marquage au sol, signalétique et plans de circulation pour sites industriels.',
    h1: 'RIAS Concept, entreprise marocaine à Casablanca',
    primaryKeyword: 'RIAS Concept Casablanca',
    secondaryKeywords: ['entreprise marquage au sol industriel Casablanca', 'entreprise signalétique industrielle Maroc', 'organisation flux industriels Casablanca', 'plans de circulation usine Maroc', 'société organisation industrielle Maroc'],
    breadcrumbLabel: 'À propos',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/etude-organisation-flux-industriels.webp',
    ogImageWidth: 1200,
    ogImageHeight: 670,
  },
  '/ressources/': {
    title: 'Guides pratiques industriels au Maroc | RIAS Concept',
    description:
      'Guides pratiques RIAS Concept pour les sites industriels au Maroc : organisation des entrepôts, flux piétons-engins, signalétique et préparation de projets.',
    h1: 'Guides pratiques pour organiser les sites industriels',
    primaryKeyword: 'guides pratiques site industriel Maroc',
    secondaryKeywords: ['guides organisation industrielle', 'guide logistique entrepôt', 'conseils circulation site industriel', 'guide signalétique site industriel', 'ressources HSE entrepôt', 'préparer projet marquage industriel'],
    breadcrumbLabel: 'Ressources',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/guide-organiser-allees-entrepot-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
    ogImageAlt: 'Guides pratiques RIAS Concept sur l’organisation des entrepôts, les flux et la signalétique industrielle au Maroc',
  },
  '/ressources/organiser-allees-entrepot/': {
    title: 'Organiser les allées d’un entrepôt au Maroc | Guide RIAS',
    description:
      'Guide pratique pour organiser les allées d’un entrepôt au Maroc : relever les flux, définir les zones et valider le plan avec les équipes du site.',
    h1: 'Comment structurer les allées et zones d’un entrepôt ?',
    primaryKeyword: 'organiser allées entrepôt Maroc',
    secondaryKeywords: ['organisation entrepôt logistique', 'organisation allées entrepôt', 'zones de stockage logistique', 'circulation chariots entrepôt', 'plan implantation entrepôt', 'marquage allées entrepôt'],
    breadcrumbLabel: 'Organiser les allées d’un entrepôt',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/guide-organiser-allees-entrepot-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
    ogImageAlt: 'Allées d’entrepôt logistique organisées avec rayonnages palettes et marquage au sol jaune et blanc délimitant les zones de circulation et de stockage',
  },
  '/ressources/signaletique-site-industriel/': {
    title: 'Concevoir la signalétique d’un site industriel | Guide RIAS',
    description:
      'Méthode pour préparer un plan de signalétique industrielle : messages, zones, langues, emplacements et validation avant fabrication sur site.',
    h1: 'Comment concevoir la signalétique d’un site industriel ?',
    primaryKeyword: 'concevoir signalétique site industriel',
    secondaryKeywords: ['plan de signalétique usine', 'inventaire panneaux site industriel', 'panneaux directionnels entrepôt', 'lisibilité panneau industriel', 'signalétique visiteurs site industriel'],
    breadcrumbLabel: 'Signalétique pour site industriel',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/guide-signaletique-site-industriel-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
    ogImageAlt: 'Couloir de site industriel équipé de panneaux de signalétique directionnelle suspendus et muraux à repères géométriques',
  },
  '/ressources/separer-flux-pietons-engins/': {
    title: 'Séparer piétons et engins en entrepôt | Guide RIAS',
    description:
      'Guide pratique pour observer la coactivité, repérer les croisements piétons-engins et préparer des mesures de séparation à valider par les responsables du site.',
    h1: 'Comment séparer les flux piétons et engins en entrepôt ?',
    primaryKeyword: 'séparer piétons et engins en entrepôt',
    secondaryKeywords: ['analyse coactivité piétons chariots', 'points de croisement piétons engins', 'plan séparation piétons engins', 'traversée piétonne entrepôt', 'cheminement piéton zone logistique'],
    breadcrumbLabel: 'Séparer les flux piétons et engins',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/guide-separer-flux-pietons-engins-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
    ogImageAlt: 'Cheminement piéton protégé par des barrières et potelets inox avec traversée matérialisée séparé de la voie engins en entrepôt',
  },
  '/ressources/prix-marquage-au-sol-industriel-maroc/': {
    title: 'Prix du marquage au sol industriel au Maroc | Guide RIAS',
    description:
      'Prix du marquage au sol industriel au Maroc : comparez les postes, quantités, préparation, exclusions et conditions de réception avant de retenir un devis.',
    h1: 'Prix du marquage au sol industriel au Maroc : comment cadrer un devis ?',
    primaryKeyword: 'prix marquage au sol industriel Maroc',
    secondaryKeywords: ['devis marquage au sol industriel Maroc', 'prix marquage sol usine', 'coût marquage sol entrepôt', 'tarif marquage au sol au mètre carré', 'comparaison devis marquage industriel', 'préparation support marquage'],
    breadcrumbLabel: 'Prix du marquage au sol industriel',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/guide-devis-marquage-au-sol-industriel-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
    ogImageAlt: 'Relevé technique sur sol béton avec lignes de marquage industriel jaunes et blanches, mètre laser, fiche d’étude et casque de sécurité',
  },
  '/faq/': {
    title: 'FAQ organisation industrielle au Maroc | RIAS Concept',
    description:
      'Réponses sur les plans de circulation, le marquage au sol, la signalétique industrielle, les devis et la préparation d’un projet au Maroc.',
    h1: 'Questions fréquentes sur les projets d’organisation industrielle',
    primaryKeyword: 'FAQ organisation industrielle Maroc',
    secondaryKeywords: ['différence plan circulation marquage signalétique', 'devis marquage signalétique industrielle Maroc', 'étude flux usine entrepôt Maroc', 'marquage au sol site industriel en activité', 'signalétique industrielle français arabe Maroc'],
    breadcrumbLabel: 'FAQ',
    indexable: true,
    pageType: 'editorial',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
  },
  '/contact/': {
    title: 'Contact & devis industriel au Maroc | RIAS Concept',
    description:
      'Demandez un devis pour le marquage au sol, la signalétique industrielle ou un plan de circulation. Présentez votre site à RIAS Concept au Maroc.',
    h1: 'Demandez une étude de votre site industriel',
    primaryKeyword: 'devis marquage signalétique industrielle Maroc',
    secondaryKeywords: ['devis marquage au sol industriel Maroc', 'devis signalétique industrielle Maroc', 'étude plan de circulation usine', 'contact RIAS Concept Casablanca'],
    breadcrumbLabel: 'Contact',
    indexable: true,
    pageType: 'conversion',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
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
    ogImageWidth: 1376,
    ogImageHeight: 768,
  },
  '/confidentialite/': {
    title: 'Confidentialité et données personnelles | RIAS Concept',
    description: 'Consultez les informations de RIAS Concept sur les données de contact, les prestataires, la conservation, les cookies et vos droits au Maroc.',
    h1: 'Politique de confidentialité',
    primaryKeyword: 'politique de confidentialité RIAS Concept',
    secondaryKeywords: ['protection données personnelles entreprise Maroc', 'données formulaire contact entreprise', 'cookies mesure audience consentement', 'droits accès rectification opposition loi 09-08'],
    breadcrumbLabel: 'Confidentialité',
    indexable: true,
    pageType: 'legal',
    ogImage: '/images/organisation-industrielle-entrepot-maroc.webp',
    ogImageWidth: 1376,
    ogImageHeight: 768,
  },
};

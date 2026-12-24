import type { CanonicalRoute } from './routes';

export interface GuideArticle {
  id: string;
  route: CanonicalRoute;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  primaryKeyword: string;
  sections: { heading: string; paragraphs: string[] }[];
  relatedService: { label: string; route: CanonicalRoute };
}

export const GUIDES: GuideArticle[] = [
  {
    id: 'guide-marquage-entrepot',
    route: '/ressources/organiser-allees-entrepot/',
    category: 'Marquage industriel',
    readTime: 'Guide pratique',
    title: 'Comment structurer les allées et zones d’un entrepôt ?',
    excerpt:
      'Les principes essentiels pour rendre vos circulations, zones de stockage et quais immédiatement lisibles avant de lancer un marquage au sol.',
    primaryKeyword: 'organiser allées entrepôt',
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
    route: '/ressources/signaletique-site-industriel/',
    category: 'Signalétique',
    readTime: 'Bonnes pratiques',
    title: 'Concevoir une signalétique claire pour un site industriel',
    excerpt:
      'Comment organiser la hiérarchie de l’information, les pictogrammes et l’orientation pour les équipes internes comme pour les visiteurs.',
    primaryKeyword: 'signalétique site industriel',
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
    route: '/ressources/separer-flux-pietons-engins/',
    category: 'Organisation des flux',
    readTime: 'Étude d’organisation',
    title: 'Séparer les flux piétons et engins de manutention : méthode',
    excerpt:
      'Repérer les zones de coactivité, définir des parcours lisibles et construire un plan de circulation exploitable par les équipes.',
    primaryKeyword: 'circulation piétons chariots',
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

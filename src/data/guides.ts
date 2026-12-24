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
  relatedGuides: { label: string; route: CanonicalRoute }[];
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
    relatedGuides: [
      { label: 'Séparer les flux piétons et les engins de manutention', route: '/ressources/separer-flux-pietons-engins/' },
      { label: 'Cadrer le prix d’un marquage au sol industriel', route: '/ressources/prix-marquage-au-sol-industriel-maroc/' },
    ],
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
    relatedGuides: [
      { label: 'Séparer les flux piétons et engins', route: '/ressources/separer-flux-pietons-engins/' },
    ],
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
    relatedGuides: [
      { label: 'Organiser les allées et zones d’un entrepôt', route: '/ressources/organiser-allees-entrepot/' },
      { label: 'Concevoir une signalétique claire pour un site industriel', route: '/ressources/signaletique-site-industriel/' },
    ],
  },
  {
    id: 'guide-prix-marquage-sol-maroc',
    route: '/ressources/prix-marquage-au-sol-industriel-maroc/',
    category: 'Budget & cadrage',
    readTime: 'Méthode de devis',
    title: 'Prix du marquage au sol industriel au Maroc : comment cadrer un devis ?',
    excerpt:
      'Il n’existe pas de tarif sérieux sans lire le site. Voici les variables à documenter pour comparer des devis de marquage au sol industriel sans inventer de prix au mètre carré.',
    primaryKeyword: 'prix marquage au sol industriel Maroc',
    sections: [
      {
        heading: 'Pourquoi un prix au mètre carré ne suffit pas',
        paragraphs: [
          'Un devis de marquage au sol industriel dépend de la surface réellement traitée, mais aussi du nombre de lignes, de zones, de pictogrammes et de repères à exécuter. Deux surfaces identiques peuvent donc demander des interventions très différentes.',
          'Une estimation utile doit préciser le périmètre : allées, cheminements piétons, emplacements de stockage, quais, zones de sécurité et éventuelle signalétique associée.',
        ],
      },
      {
        heading: 'Les facteurs qui influencent le coût',
        paragraphs: [
          'Les principaux facteurs sont l’état du support, le nettoyage ou la préparation nécessaire, le type de marquage, le nombre de couleurs, la précision du tracé, l’accès au site et les contraintes d’exploitation pendant l’intervention.',
          'Le choix technique doit aussi tenir compte de l’environnement intérieur ou extérieur, de l’intensité du trafic et de la maintenance attendue. Ces éléments doivent être décrits dans la proposition plutôt que masqués derrière un montant global.',
        ],
      },
      {
        heading: 'Comment préparer une demande de devis comparable',
        paragraphs: [
          'Partagez la ville, le type de site, un plan ou un croquis, une estimation des surfaces, des photos du support et la liste des zones prioritaires. Indiquez aussi les horaires ou restrictions d’accès qui pourraient conditionner le phasage.',
          'RIAS Concept peut alors clarifier le périmètre d’étude et distinguer ce qui relève du marquage au sol, de la signalétique ou de l’organisation des flux. Aucun prix standard n’est publié ici sans données vérifiées de projet.',
        ],
      },
      {
        heading: 'Les questions à poser avant d’accepter un devis',
        paragraphs: [
          'Demandez ce qui est compris dans la préparation du support, les produits ou systèmes prévus, le nombre de couches ou passages lorsque cela s’applique, les limites de responsabilité, le phasage et les conditions de réception. Vérifiez également que le plan ou la logique de circulation est cohérent avec le tracé proposé.',
        ],
      },
    ],
    relatedService: { label: 'Découvrir le marquage au sol industriel', route: '/marquage-au-sol-industriel/' },
    relatedGuides: [
      { label: 'Organiser les allées et zones d’un entrepôt', route: '/ressources/organiser-allees-entrepot/' },
    ],
  },
];

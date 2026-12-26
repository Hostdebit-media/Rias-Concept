export interface FAQItem {
  q: string;
  a: string;
}

export interface FAQGroup {
  group: string;
  items: FAQItem[];
}

export const FAQ_GROUPS: FAQGroup[] = [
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
        a: 'Vous pouvez joindre RIAS Concept par e-mail, par téléphone, sur WhatsApp, ou préparer votre demande détaillée depuis la page Contact.',
      },
      {
        q: 'Les spécifications techniques et délais sont-ils définis à l’avance ?',
        a: 'Les choix techniques, le phasage et le calendrier dépendent de l’état du support, des surfaces, des contraintes d’exploitation et de la localisation du site. Ils sont précisés dans la proposition commerciale après cadrage.',
      },
    ],
  },
];

export const SERVICE_FAQS: Record<'marquage' | 'signaletique' | 'plans', FAQItem[]> = {
  marquage: [
    {
      q: 'Quels éléments font varier le budget d’un marquage au sol industriel ?',
      a: 'Le périmètre à traiter, les quantités, l’état et la préparation du support, le système de marquage retenu ainsi que les conditions d’accès et d’intervention influencent le chiffrage. Un montant fiable nécessite de cadrer ces éléments sur plan, photos ou visite selon le projet.',
    },
    {
      q: 'Peut-on réaliser le marquage sans interrompre l’activité du site ?',
      a: 'Le phasage dépend des zones concernées, des flux maintenus, des accès et des règles de sécurité du site. Les contraintes de coactivité et les périodes possibles doivent être précisées avant de définir le calendrier d’intervention.',
    },
    {
      q: 'Comment définir le bon type de marquage pour mon entrepôt ?',
      a: 'Le choix repose sur l’analyse du support existant, de l’intensité du trafic, de l’environnement (intérieur ou extérieur) et des éventuelles évolutions d’implantation prévues. Une visite ou un échange sur plan permet d’orienter la solution.',
    },
    {
      q: 'Le marquage au sol suffit-il pour sécuriser la circulation ?',
      a: 'Il constitue un pilier essentiel mais gagne à être associé à un plan de circulation cohérent et à une signalétique verticale adaptée aux points de croisement et d’accès.',
    },
  ],
  signaletique: [
    {
      q: 'Comment déterminer le nombre et l’emplacement des panneaux nécessaires ?',
      a: 'Le besoin se définit à partir des entrées, intersections, accès, changements de zone et points où un opérateur, visiteur ou transporteur doit prendre une décision. Un relevé du site et une nomenclature des zones permettent d’établir un périmètre cohérent.',
    },
    {
      q: 'Pouvez-vous reprendre les noms de zones et codes déjà utilisés en interne ?',
      a: 'Oui, les libellés et codes fournis par l’entreprise peuvent servir de base. Ils doivent être vérifiés avec les équipes concernées afin de conserver la même nomenclature sur les panneaux, les plans et les repères au sol.',
    },
    {
      q: 'Faut-il revoir la signalétique en même temps que le marquage au sol ?',
      a: 'Traiter les deux conjointement garantit la cohérence des repères (couleurs, fléchages, dénominations de zones) et évite les messages contradictoires.',
    },
    {
      q: 'Pouvez-vous intégrer nos codes internes et nos consignes spécifiques ?',
      a: 'Oui, le contenu des panneaux d’identification et de consignes est structuré à partir des informations et règles validées par vos équipes.',
    },
  ],
  plans: [
    {
      q: 'Quels formats de plans pouvez-vous utiliser pour commencer l’étude ?',
      a: 'Un plan PDF ou un fichier de dessin exploitable peut servir de base. À défaut, un croquis lisible accompagné de photos et d’informations sur les principaux flux permet de préparer un premier échange. La précision du livrable dépendra des données disponibles.',
    },
    {
      q: 'Un plan de circulation remplace-t-il la validation HSE du site ?',
      a: 'Non. Le plan est un support d’organisation et de coordination. Les règles applicables, les choix de circulation et leur validation restent à confirmer par les responsables compétents de l’exploitant, selon la configuration réelle du site.',
    },
    {
      q: 'Quels éléments faut-il préparer pour initier une étude de circulation ?',
      a: 'Un plan existant du site (même simple), des photos des zones clés, une indication de la superficie et la liste des flux principaux (piétons, chariots, camions) suffisent pour un premier échange.',
    },
    {
      q: 'Peut-on faire évoluer un plan de circulation existant sans tout refaire ?',
      a: 'Oui, l’étude permet justement d’identifier les corrections prioritaires à intégrer de manière cohérente avec l’existant et les contraintes de production.',
    },
  ],
};

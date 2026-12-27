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
        a: 'RIAS Concept intervient sur trois volets complémentaires : les plans de circulation organisent les déplacements, le marquage matérialise les parcours et les zones, et la signalétique identifie les espaces, destinations et consignes.',
      },
      {
        q: 'Intervenez-vous à la fois sur la réflexion en amont et sur la mise en place ?',
        a: 'Le périmètre est défini selon le besoin et les conditions du site. La proposition précise les prestations retenues, les éléments fournis par le client, les validations attendues et, le cas échéant, les modalités de préparation et de contrôle de l’intervention.',
      },
      {
        q: 'Quels types de sites sont concernés par vos solutions ?',
        a: 'Les besoins concernent principalement les usines, ateliers de production, entrepôts et plateformes logistiques. Un autre site professionnel ou une infrastructure technique peut être étudié au cas par cas, selon sa configuration et le périmètre demandé.',
      },
    ],
  },
  {
    group: 'Territoire et déroulement',
    items: [
      {
        q: 'Quelle est la zone d’intervention de RIAS Concept ?',
        a: 'RIAS Concept est établie à Casablanca (Hay Sidi Moumen). Les demandes de Casablanca-Settat et des régions voisines sont prioritaires. Les projets situés dans d’autres pôles industriels du Maroc sont examinés selon leur localisation et leur périmètre.',
      },
      {
        q: 'Quels éléments partager pour préparer un premier échange ou un devis ?',
        a: 'Indiquez le type de site, la ville, le besoin principal et les zones concernées. Une estimation de surface, un plan ou des photos peuvent faciliter l’étude, mais vous pouvez prendre contact même si ces éléments ne sont pas encore disponibles.',
      },
      {
        q: 'Comment se déroule l’étude d’un plan de circulation ?',
        a: 'L’étude commence par l’examen des plans et informations disponibles. Selon le projet, elle peut être complétée par des observations sur site. Les accès, parcours et intersections sont ensuite représentés dans un document de travail à faire examiner et valider par les responsables désignés par l’exploitant.',
      },
    ],
  },
  {
    group: 'Contact et suite de projet',
    items: [
      {
        q: 'Quels sont les moyens de contact directs avec RIAS Concept ?',
        a: 'Vous pouvez contacter RIAS Concept par e-mail, téléphone ou WhatsApp. La page Contact permet également de décrire le site et le besoin dans un formulaire.',
      },
      {
        q: 'Les spécifications techniques et délais sont-ils définis à l’avance ?',
        a: 'Les choix techniques et le calendrier dépendent notamment des quantités, de l’état du support, des accès, des contraintes d’exploitation et de la localisation. La proposition commerciale doit préciser les hypothèses, le phasage envisagé et les points qui restent à confirmer.',
      },
    ],
  },

  {
    group: 'Préparation et validation d’un projet',
    items: [
      {
        q: 'Quelle est la différence entre un plan de circulation, le marquage au sol et la signalétique ?',
        a: 'Le plan de circulation représente l’organisation des déplacements et les principes retenus. Le marquage au sol matérialise des parcours et des zones sur les surfaces, tandis que la signalétique informe, oriente ou identifie les espaces. Ces éléments sont complémentaires, mais ne répondent pas au même besoin.',
      },
      {
        q: 'Peut-on regrouper l’étude des flux, le marquage au sol et la signalétique dans un même projet ?',
        a: 'Oui, ces expertises peuvent être coordonnées lorsque le besoin du site le justifie. Le périmètre doit distinguer l’analyse, les plans, les supports de marquage et les panneaux, puis préciser les livrables, les responsabilités et les validations attendues.',
      },
      {
        q: 'Faut-il déjà disposer d’un plan technique pour demander une étude ?',
        a: 'Non. Un plan existant facilite le cadrage, mais un croquis lisible, des photos, la ville, le type de site et une description des flux peuvent suffire pour un premier échange. Les documents complémentaires nécessaires sont définis ensuite selon le projet.',
      },
      {
        q: 'Quels interlocuteurs doivent participer à la validation d’un projet industriel ?',
        a: 'Selon le sujet, la revue associe généralement les responsables d’exploitation, de production, de logistique et HSE/QHSE, ainsi que les personnes qui utilisent les zones concernées. Les règles internes et la validation finale relèvent des responsables compétents désignés par l’exploitant.',
      },
      {
        q: 'Comment préparer une intervention lorsque l’usine ou l’entrepôt reste en activité ?',
        a: 'Il faut identifier les zones accessibles, les flux à maintenir, les horaires possibles, les contraintes de coactivité et les périodes d’intervention. Le phasage est proposé à partir de ces informations puis confirmé avec l’exploitant avant toute intervention.',
      },
    ],
  },
];

export const SERVICE_FAQS: Record<'marquage' | 'signaletique' | 'plans', FAQItem[]> = {
  marquage: [
    {
      q: 'Quels éléments font varier le prix d’un marquage au sol industriel ?',
      a: 'Le prix dépend notamment des surfaces et linéaires à traiter, du nombre de symboles ou de zones, de l’état du support, de la préparation nécessaire, du système retenu et des conditions d’accès. Un devis comparable doit préciser le périmètre, les hypothèses techniques et le phasage envisagé.',
    },
    {
      q: 'Peut-on refaire le marquage au sol d’un entrepôt déjà en activité ?',
      a: 'C’est à étudier selon les zones, les flux à maintenir, les accès, les règles de coactivité et les périodes disponibles. Le phasage peut être organisé par secteurs si la configuration le permet, après validation des contraintes par l’exploitant.',
    },
    {
      q: 'Comment choisir un système de marquage adapté au sol d’une usine ?',
      a: 'Le choix tient compte de la nature et de l’état du support, du trafic piéton et engins, de l’environnement, du nettoyage et des conditions d’application. Une recommandation précise nécessite l’examen du sol et des usages ; aucun système n’est adapté à tous les sites.',
    },
    {
      q: 'Comment matérialiser les voies des chariots élévateurs et les passages piétons ?',
      a: 'Les tracés doivent être définis à partir de l’organisation des flux, des accès, des intersections et des zones de travail. Le plan de circulation et les consignes du site servent de base pour positionner les voies, traversées et repères au sol.',
    },
    {
      q: 'Quand faut-il rénover un marquage au sol industriel ?',
      a: 'Une reprise peut être à envisager lorsque les lignes deviennent difficiles à distinguer, que le revêtement est dégradé ou que l’organisation du site a changé. L’état du support et les causes de dégradation doivent être examinés avant de choisir la méthode de rénovation.',
    },
    {
      q: 'Que transmettre pour obtenir un devis de marquage au sol au Maroc ?',
      a: 'Indiquez la ville, le type de site, les zones concernées et les surfaces ou linéaires approximatifs. Un plan ou croquis, des photos du sol, les marquages existants et les contraintes d’accès facilitent le cadrage. Ces éléments sont utiles, mais ne sont pas indispensables pour un premier contact.',
    },
    {
      q: 'Le marquage au sol suffit-il à organiser la circulation d’un site industriel ?',
      a: 'Non, il matérialise au sol des parcours et des zones définis en amont. Il doit être cohérent avec le plan de circulation et, lorsque nécessaire, avec la signalétique aux accès, intersections et points de décision. Les règles et validations restent du ressort des responsables compétents du site.',
    },
  ],
  signaletique: [
    {
      q: 'Comment déterminer le nombre et l’emplacement des panneaux nécessaires ?',
      a: 'Il faut repérer les entrées, intersections, accès, changements de zone et points où une personne doit prendre une décision. L’inventaire des destinations et le relevé des parcours permettent de proposer les emplacements à examiner avec les équipes du site.',
    },
    {
      q: 'Quels types de signalétique prévoir dans une usine ou un entrepôt ?',
      a: 'Les besoins peuvent associer panneaux directionnels, identification des zones et racks, informations d’accès, consignes opérationnelles et panneaux de sécurité ou d’évacuation. La sélection dépend des usages, des publics et des règles validées par le site.',
    },
    {
      q: 'Peut-on créer des panneaux en français et en arabe ?',
      a: 'Oui, les langues sont définies selon les salariés, visiteurs et transporteurs concernés. Les textes, traductions, termes métier et sens de lecture doivent être relus et validés par le client avant la préparation des maquettes ou leur fabrication.',
    },
    {
      q: 'Pouvez-vous reprendre les noms de zones et codes déjà utilisés en interne ?',
      a: 'Oui, les libellés et codes fournis par l’entreprise peuvent servir de base. Ils sont à vérifier avec les équipes concernées afin de conserver une nomenclature cohérente sur les panneaux, les plans et les repères au sol.',
    },
    {
      q: 'Comment vérifier la lisibilité d’un panneau avant son installation ?',
      a: 'Il faut examiner le message depuis la position réelle du lecteur : distance, angle de vue, hauteur, éclairage, obstacles et environnement. Une maquette ou un repérage sur plan facilite la revue, mais la validation finale doit tenir compte des conditions sur site.',
    },
    {
      q: 'Faut-il revoir la signalétique en même temps que le marquage au sol ?',
      a: 'Lorsque les deux dispositifs se répondent, leur cohérence doit être vérifiée : noms de zones, destinations, flèches, parcours et points de décision. Le plan de circulation peut servir de référence pour éviter des indications contradictoires.',
    },
    {
      q: 'Comment préparer un projet de signalétique pour plusieurs bâtiments ?',
      a: 'Dressez la liste des bâtiments, zones, destinations et publics concernés. Regroupez les messages communs, identifiez les besoins propres à chaque bâtiment, puis faites valider une nomenclature partagée avant de préciser les formats et emplacements.',
    },
  ],
  plans: [
    {
      q: 'Que comprend une étude de plan de circulation pour une usine ou un entrepôt ?',
      a: 'L’étude peut couvrir les flux piétons et véhicules, les accès, les voies internes, les intersections, les zones de manœuvre, les quais et les espaces de stockage. Le périmètre exact dépend des informations disponibles et du besoin défini avec le site.',
    },
    {
      q: 'Comment analysez-vous les flux de piétons et de chariots élévateurs ?',
      a: 'Nous recueillons les parcours, les origines et destinations, les usages et les contraintes d’exploitation communiqués ou observables. Les croisements et zones de coactivité sont repérés pour préparer des principes d’organisation à examiner avec les responsables du site.',
    },
    {
      q: 'Quelles informations sont nécessaires pour étudier les flux d’un entrepôt ?',
      a: 'Un plan PDF ou un fichier de dessin exploitable constitue une bonne base. À défaut, un croquis lisible, des photos, la liste des véhicules et des flux, les accès et les quais permettent de préparer un premier échange. La précision du livrable dépendra des données disponibles.',
    },
    {
      q: 'Peut-on mettre à jour un plan de circulation existant sans tout refaire ?',
      a: 'Oui. L’analyse peut porter sur les zones modifiées, les nouveaux équipements, les changements de flux et les points de conflit identifiés. Les adaptations sont ensuite présentées dans une version de travail cohérente avec l’existant.',
    },
    {
      q: 'L’étude peut-elle concerner un entrepôt en extension ou en réorganisation ?',
      a: 'Oui. Le cadrage peut intégrer l’implantation actuelle et les changements prévus : nouvelles zones de stockage, quais, accès, équipements ou parcours. Il est important de distinguer les flux actuels des flux projetés.',
    },
    {
      q: 'Un plan de circulation remplace-t-il la validation HSE du site ?',
      a: 'Non. Le plan est un support d’étude, d’organisation et de coordination. Les règles applicables, les arbitrages opérationnels et la validation finale restent à confirmer par les responsables compétents de l’exploitant, selon la configuration réelle du site.',
    },
    {
      q: 'Le plan inclut-il automatiquement le marquage au sol et les panneaux ?',
      a: 'Pas nécessairement. Le plan définit d’abord les principes d’organisation des déplacements. Le marquage et la signalétique peuvent être étudiés en complément, dans un périmètre distinct et après validation des choix par le site.',
    },
  ],
};

export const METHODOLOGY_FAQS: FAQItem[] = [
  {
    q: 'Par quoi commence un projet d’organisation visuelle industrielle ?',
    a: 'Le cadrage commence par un échange sur l’activité, les zones concernées, les usages et les objectifs du site. Les plans, photos, parcours et contraintes disponibles sont ensuite examinés pour préciser les besoins et les informations à compléter.',
  },
  {
    q: 'Quelles informations faut-il préparer avant le premier échange ?',
    a: 'Vous pouvez partager la ville, le type de site, les zones concernées, le besoin principal et les contraintes connues. Un plan, un croquis ou quelques photos sont utiles, mais ne sont pas indispensables pour prendre contact.',
  },
  {
    q: 'Une visite sur site est-elle toujours nécessaire ?',
    a: 'Cela dépend de la complexité du projet, de la qualité des plans et des informations disponibles. Le besoin d’un relevé ou d’une visite est défini au cadrage ; il ne doit pas être supposé inclus avant confirmation du périmètre.',
  },
  {
    q: 'Qui valide les plans, les règles et les choix proposés ?',
    a: 'Les propositions sont examinées avec les interlocuteurs désignés par le client, notamment les responsables d’exploitation, de production, de logistique et HSE selon le sujet. Les règles internes et validations finales relèvent des responsables compétents du site.',
  },
  {
    q: 'La méthodologie comprend-elle automatiquement le marquage et la pose des panneaux ?',
    a: 'Non. L’analyse, la conception, la fourniture et la pose sont des composantes qui peuvent être associées, mais leur inclusion dépend du besoin et du périmètre accepté. La proposition commerciale précise les prestations retenues.',
  },
  {
    q: 'Comment adaptez-vous les interventions à un site qui reste en activité ?',
    a: 'Les accès, horaires, zones disponibles, flux à maintenir et règles de coactivité sont intégrés au cadrage. Le phasage et les modalités d’intervention sont ensuite définis avec l’exploitant et soumis à validation.',
  },
  {
    q: 'Quels documents sont remis à la fin du projet ?',
    a: 'Les documents dépendent des prestations retenues : plans ou schémas, repérages, maquettes, listes de zones ou éléments de clôture peuvent être prévus. Leur format, leur niveau de détail et les critères de réception sont précisés dans la proposition.',
  },
];


export const SECTORS_FAQS: FAQItem[] = [
  {
    q: 'Quels secteurs accompagne RIAS Concept au Maroc ?',
    a: 'La page présente six environnements : industrie et production, logistique et entreposage, automobile et équipementiers, agroalimentaire, pharmaceutique et chimie, ainsi que bâtiments et espaces professionnels. La pertinence d’une intervention est étudiée selon la configuration et le besoin réel du site.',
  },
  {
    q: 'Les besoins sont-ils les mêmes dans une usine et dans un entrepôt ?',
    a: 'Non. Une usine peut nécessiter de distinguer les allées de production, les accès aux postes et les zones de stockage intermédiaire. Un entrepôt demande souvent d’examiner les voies des chariots, les cheminements piétons, les quais, les zones de préparation et les emplacements. Les choix dépendent toujours des flux et de l’exploitation du site.',
  },
  {
    q: 'Comment adaptez-vous les solutions à un secteur soumis à des contraintes particulières ?',
    a: 'Les contraintes propres au site sont recueillies auprès de ses responsables : état des supports, nettoyage, environnement, accès, coactivité, consignes internes et exigences QHSE. Les règles applicables, textes, pictogrammes et validations sont confirmés par les interlocuteurs compétents du client avant toute réalisation.',
  },
  {
    q: 'Intervenez-vous dans les sites automobiles et chez les équipementiers ?',
    a: 'Les besoins de ces environnements peuvent concerner les flux d’approvisionnement, les traversées piétonnes, les zones de kitting, les postes de contrôle et les liaisons entre ateliers. Le périmètre est défini avec les équipes du site selon son organisation et ses contraintes de production.',
  },
  {
    q: 'Quelles précautions prévoir pour un site agroalimentaire, pharmaceutique ou chimique ?',
    a: 'Les supports, produits, méthodes de nettoyage, conditions d’application, accès et règles internes doivent être examinés avec les responsables du site. Les exigences d’hygiène, de qualité, de sécurité et de production sont communiquées et validées par les équipes compétentes ; aucune solution standard ne doit être présumée adaptée à tous les environnements.',
  },
  {
    q: 'Que faut-il transmettre pour étudier un projet lié à votre secteur ?',
    a: 'Indiquez la ville, le type d’activité, les zones concernées, le besoin prioritaire et les contraintes connues. Un plan, des photos, une estimation des surfaces ou les règles internes utiles peuvent faciliter le cadrage, mais ne sont pas indispensables pour un premier échange.',
  },
  {
    q: 'Les prestations comprennent-elles automatiquement le plan, le marquage et la signalétique ?',
    a: 'Non. L’étude des flux, la conception des plans, le marquage au sol et la signalétique sont des expertises complémentaires qui peuvent être associées selon le projet. La proposition précise les prestations, documents, zones et modalités retenus.',
  },
];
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
      a: 'Le choix dépend de l’état du sol, du trafic, de l’usage intérieur ou extérieur et des changements prévus dans le site. Un échange sur plan ou une visite permet de préciser le besoin.',
    },
    {
      q: 'Le marquage au sol suffit-il pour sécuriser la circulation ?',
      a: 'Le marquage indique les parcours et les limites au sol. Il doit être défini avec le plan de circulation et complété par des panneaux aux accès et aux croisements lorsque c’est nécessaire.',
    },
    {
      q: 'Que transmettre pour obtenir un devis de marquage au sol industriel ?',
      a: 'Indiquez la ville, le type de site, les zones à traiter et les surfaces approximatives. Un plan ou croquis, des photos du sol, les marquages existants et les contraintes d’accès aident à préciser le périmètre. Ces pièces sont utiles mais ne sont pas indispensables pour un premier contact.',
    },
  ],
  signaletique: [
    {
      q: 'Comment déterminer le nombre et l’emplacement des panneaux nécessaires ?',
      a: 'Il faut repérer les entrées, intersections, accès et changements de zone, ainsi que les endroits où les usagers doivent choisir une direction. Le relevé du site et la liste des zones servent à établir les besoins en panneaux.',
    },
    {
      q: 'Pouvez-vous reprendre les noms de zones et codes déjà utilisés en interne ?',
      a: 'Oui, les libellés et codes fournis par l’entreprise peuvent servir de base. Ils doivent être vérifiés avec les équipes concernées afin de conserver la même nomenclature sur les panneaux, les plans et les repères au sol.',
    },
    {
      q: 'Faut-il revoir la signalétique en même temps que le marquage au sol ?',
      a: 'Oui, lorsque les deux besoins sont liés. Les couleurs, flèches et noms de zones peuvent ainsi être vérifiés ensemble pour éviter des indications contradictoires.',
    },
    {
      q: 'Pouvez-vous intégrer nos codes internes et nos consignes spécifiques ?',
      a: 'Oui, le contenu des panneaux d’identification et de consignes est structuré à partir des informations et règles validées par vos équipes.',
    },
    {
      q: 'Comment préparer un projet de signalétique pour plusieurs bâtiments ?',
      a: 'Commencez par dresser la liste des bâtiments, zones, destinations et publics concernés. Regroupez les messages récurrents, identifiez les besoins propres à chaque bâtiment et faites valider une nomenclature commune avant de préparer les formats et emplacements.',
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
    {
      q: 'Quelles informations sont nécessaires pour étudier les flux d’un entrepôt ?',
      a: 'Un plan d’implantation même provisoire, les accès et quais, les principaux flux (piétons, chariots, camions), les zones de stockage et les changements prévus constituent une bonne base. Des photos des croisements ou points de congestion connus complètent utilement le dossier.',
    },
  ],
};

import type { CanonicalRoute } from './routes';

export type GuideImageKey = 'hero' | 'marquage' | 'signaletique' | 'plans';

export interface GuideTable {
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface GuideSection {
  id: string;
  heading: string;
  answer: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface GuideArticle {
  id: string;
  route: CanonicalRoute;
  category: string;
  formatLabel: string;
  title: string;
  excerpt: string;
  primaryKeyword: string;
  imageKey: GuideImageKey;
  dateModified: string;
  directAnswer: string;
  takeaways: string[];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  relatedService: { label: string; route: CanonicalRoute };
  relatedGuides: { label: string; route: CanonicalRoute }[];
}

export const GUIDES: GuideArticle[] = [
  {
    id: 'guide-marquage-entrepot',
    route: '/ressources/organiser-allees-entrepot/',
    category: 'Marquage industriel',
    formatLabel: 'Guide pratique',
    title: 'Comment structurer les allées et zones d’un entrepôt ?',
    excerpt:
      'Ce guide traite de l’organisation de l’espace : fonctions des allées, implantation du stockage, zones tampons, préparation et quais. Il aide à structurer le plan d’entrepôt avant de définir les repères au sol.',
    primaryKeyword: 'organiser allées entrepôt',
    imageKey: 'hero',
    dateModified: '2026-12-25',
    directAnswer:
      'Pour organiser les allées d’un entrepôt, partez des fonctions à loger : réception, stockage, préparation, expédition et accès aux postes. Dimensionnez et positionnez les zones à partir des équipements et contraintes disponibles, puis vérifiez les parcours et croisements avec les équipes utilisatrices.',
    takeaways: [
      'Observez les trajets réellement empruntés avant de modifier le plan ou le marquage.',
      'Séparez sur le plan les voies engins, les cheminements piétons, le stockage et les zones de travail.',
      'Examinez en priorité les croisements, sorties de portes, quais et zones de préparation.',
      'Faites relire le plan par la logistique, la production et le responsable HSE avant le chantier.',
    ],
    sections: [
      {
        id: 'relever-les-deplacements',
        heading: 'Comment relever les déplacements avant de dessiner les allées ?',
        answer:
          'Commencez par suivre un cycle d’activité habituel : réception, rangement, préparation, expédition et déplacements des personnes. Sur un plan existant, tracez chaque parcours avec son point de départ, sa destination et son sens. Notez les passages partagés, les attentes et les endroits où un opérateur doit contourner un obstacle.',
        paragraphs: [
          'Un plan ancien reste utile comme fond de travail, mais vérifiez-le sur place. Les racks, postes, portes et zones tampons changent parfois alors que le document n’a pas été mis à jour. Quelques photos légendées aident à relier chaque remarque à une zone précise.',
          'La logistique décrit l’enchaînement des opérations; la production signale les accès aux postes; le responsable HSE/QHSE examine les croisements. Demandez à ces équipes de montrer les trajets réellement utilisés, y compris les raccourcis et les détours.',
        ],
        bullets: [
          'Repérer les accès, portes, quais et sorties de secours.',
          'Distinguer les trajets des piétons, chariots et véhicules de livraison.',
          'Noter les zones d’attente, de préparation, de stockage et de travail.',
        ],
      },
      {
        id: 'definir-les-zones',
        heading: 'Comment distinguer les voies, le stockage et les zones de travail ?',
        answer:
          'Attribuez une fonction claire à chaque espace avant de choisir les couleurs ou les symboles. Une allée de circulation doit rester distincte d’un emplacement palette, d’une zone de préparation et d’un cheminement piéton. Le plan doit aussi montrer les limites entre les espaces permanents et ceux qui varient selon l’activité.',
        paragraphs: [
          'Évitez de faire porter plusieurs consignes à un même repère. Si une zone sert tantôt au stockage, tantôt à l’attente, précisez qui décide de son usage et à quel moment elle doit être libérée.',
        ],
        table: {
          caption: 'Fonction des zones à distinguer sur le plan d’entrepôt',
          columns: ['Zone', 'Question de contrôle', 'Repère à prévoir'],
          rows: [
            ['Voie engins', 'Le trajet reste-t-il libre jusqu’à sa destination ?', 'Axe continu et sens de circulation définis'],
            ['Cheminement piéton', 'Le parcours relie-t-il les accès et postes utiles ?', 'Bande ou traversée visible aux points de passage'],
            ['Stockage', 'Les emplacements et limites sont-ils identifiables ?', 'Cases ou limites correspondant au plan de rangement'],
            ['Préparation et attente', 'Qui utilise la zone et quand doit-elle être dégagée ?', 'Périmètre et règle d’usage indiqués'],
          ],
        },
      },
      {
        id: 'traiter-les-croisements',
        heading: 'Quels croisements faut-il examiner en premier ?',
        answer:
          'Commencez par les endroits où plusieurs trajets se rencontrent : intersections d’allées, sorties de portes, abords des quais et zones de préparation. Pour chacun, vérifiez les directions d’arrivée, la visibilité et les obstacles. Classez ensuite les points selon la fréquence d’usage et les contraintes observées avec les équipes du site.',
        paragraphs: [
          'Une ligne tracée ne règle pas à elle seule un problème de visibilité ou de circulation. Si un rack, une porte ou une zone de palettes masque l’approche, le plan doit faire apparaître cette contrainte pour que les responsables du site choisissent la mesure adaptée.',
          'Regardez aussi les moments où les flux changent : réception du matin, changement d’équipe, inventaire ou expédition. Une zone peu fréquentée sur le plan peut être très sollicitée à certaines heures.',
        ],
      },
      {
        id: 'coordonner-les-reperes',
        heading: 'Comment coordonner le marquage au sol et la signalétique ?',
        answer:
          'Utilisez les mêmes noms de zones, directions et repères sur le plan, les panneaux et le marquage. Les panneaux annoncent une destination ou une consigne à l’approche d’un choix; le marquage matérialise ensuite le parcours ou la limite au sol. Vérifiez que ces éléments racontent la même organisation.',
        paragraphs: [
          'Un panneau qui indique une zone de stockage alors que le sol délimite un cheminement crée une contradiction. Préparez une liste commune de noms et de symboles avant la fabrication, puis vérifiez-la avec les personnes responsables de la logistique et du HSE.',
          'Pour les accès, intersections et quais, placez l’information là où elle peut être lue avant que l’utilisateur ne s’engage. Les contraintes de hauteur, de lumière et de visibilité doivent être contrôlées sur place.',
        ],
      },
      {
        id: 'valider-le-plan-entrepot',
        heading: 'Comment valider le plan avant de lancer le marquage ?',
        answer:
          'Faites parcourir le plan aux personnes qui gèrent les flux et aux équipes qui les utilisent. Contrôlez les accès, les sens de circulation, les zones de stockage et les croisements sur site, puis notez les décisions à corriger. La validation doit porter sur une version identifiée du plan avant l’intervention.',
        paragraphs: [
          'Pour préparer une demande d’étude, rassemblez un plan ou un croquis, des photos des zones concernées, une estimation des surfaces et les principales contraintes d’accès. Signalez les changements d’implantation prévus afin de ne pas concevoir un marquage autour d’une configuration qui va bientôt évoluer.',
          'La page sur le marquage au sol industriel décrit les zones qui peuvent être matérialisées. Le guide sur la séparation des flux piétons et engins complète le relevé des croisements.',
        ],
      },
      {
        id: 'zones-a-usages-variables',
        heading: 'Comment traiter une zone qui change d’usage selon l’activité ?',
        answer:
          'Décrivez les usages possibles, les périodes concernées et la personne qui décide qu’une zone peut être occupée ou doit être libérée. Sur le plan, distinguez les espaces permanents des zones temporaires. Une limite au sol ne doit pas laisser croire qu’un espace reste disponible pour plusieurs fonctions sans règle.',
        paragraphs: [
          'Les zones tampons, les emplacements de préparation et les espaces d’attente changent souvent selon le volume d’activité. Demandez à la logistique comment les palettes ou marchandises y arrivent et quand elles doivent repartir. Faites confirmer par la production que l’usage prévu ne bloque pas l’accès à un poste.',
          'Si une zone change de fonction selon les horaires, consignez cette règle dans les documents utilisés par les équipes. Le plan doit expliquer les limites physiques; les consignes internes précisent qui peut modifier l’affectation et comment les autres équipes en sont informées.',
        ],
      },
      {
        id: 'dossier-final-entrepot',
        heading: 'Quels éléments garder avec le plan final de l’entrepôt ?',
        answer:
          'Conservez une version datée du plan validé, sa légende, les noms de zones retenus et les décisions qui conditionnent l’usage des espaces. Ajoutez la liste des éléments prévus ou réalisés et les points laissés en attente. Ce dossier aide les équipes à travailler à partir du même document.',
        paragraphs: [
          'Lorsqu’un chantier a lieu, le responsable du site peut joindre des photos des zones terminées si leur diffusion est autorisée. Les images servent à comparer le terrain au plan; elles ne remplacent pas la validation de la réalisation ou les vérifications requises par l’entreprise.',
          'Indiquez qui détient le document de référence et comment les équipes obtiennent la dernière version. Une copie ancienne qui circule sans date peut contredire les repères posés dans l’entrepôt.',
          'Pour préparer les interventions futures, consignez les choix qui expliquent le zonage : sens retenus, accès à maintenir, usages temporaires et responsables consultés. Ce contexte évite qu’une équipe interprète une limite sans connaître la décision d’exploitation qui l’a motivée.',
          'Si les équipes ne sont pas d’accord sur un trajet, notez les deux usages et la décision qui reste à prendre. Le plan de travail peut ainsi circuler sans présenter une option non validée comme l’organisation définitive.',
        ],
      },
      {
        id: 'mise-a-jour-zonage-entrepot',
        heading: 'Quand faut-il revoir le plan et le zonage ?',
        answer:
          'Reprenez le plan lorsqu’un changement d’implantation, de stockage, de circulation ou d’accès modifie les trajets utilisés. Examinez aussi les zones dont les repères sont devenus difficiles à lire. Avant de retoucher le marquage, vérifiez que la nouvelle organisation a été validée par les responsables concernés.',
        paragraphs: [
          'Une extension de rayonnages, un nouveau poste ou un déplacement de quai peut rendre un trajet représenté obsolète. Demandez aux équipes de signaler les écarts entre le document et le terrain, puis annotez les changements au lieu de corriger le sol à partir de demandes isolées.',
          'La mise à jour concerne aussi les panneaux et les supports d’accueil qui reprennent les noms de zones ou les directions. Planifiez leur révision avec le plan pour éviter que des documents différents décrivent des parcours qui ne correspondent plus.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Comment organiser les allées d’un entrepôt ?',
        a: 'Relevez les trajets des piétons, chariots et véhicules, puis affectez une fonction aux allées, zones de stockage, quais et espaces de préparation. Dessinez les parcours sur un plan et faites vérifier les croisements avec les équipes du site avant de matérialiser les repères.',
      },
      {
        q: 'Faut-il séparer les piétons et les chariots dans un entrepôt ?',
        a: 'Le plan doit identifier les parcours piétons et les voies engins, puis montrer où ils se croisent. Les mesures à retenir dépendent de la configuration et des règles du site; le responsable HSE doit valider les choix avant leur mise en place.',
      },
      {
        q: 'Que faut-il préparer avant de demander un devis de marquage ?',
        a: 'Préparez un plan ou un croquis, des photos du support, les zones prioritaires, une estimation des surfaces et les contraintes d’accès ou d’exploitation. Indiquez aussi les changements d’implantation déjà prévus.',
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
    formatLabel: 'Guide pratique',
    title: 'Concevoir une signalétique claire pour un site industriel',
    excerpt:
      'Un guide pour organiser les messages d’orientation, d’identification et de consigne aux entrées, intersections, ateliers et zones de stockage.',
    primaryKeyword: 'signalétique site industriel',
    imageKey: 'signaletique',
    dateModified: '2026-12-25',
    directAnswer:
      'Pour concevoir la signalétique d’un site industriel, définissez d’abord ce que la personne doit savoir à chaque point de décision : où aller, quelle zone elle a atteinte ou quelle consigne appliquer. Placez ensuite le bon message sur le parcours, avec des noms identiques à ceux du plan et du marquage au sol.',
    takeaways: [
      'Séparez les messages d’orientation, d’identification et de consigne.',
      'Employez une nomenclature commune pour les bâtiments, ateliers, allées et zones.',
      'Vérifiez les panneaux depuis le trajet réel et à la distance de lecture prévue.',
      'Faites valider textes, langues et consignes par les responsables du site avant fabrication.',
    ],
    sections: [
      {
        id: 'messages-aux-points-decision',
        heading: 'Quel message afficher à chaque point de décision ?',
        answer:
          'À une entrée, indiquez les destinations et les règles d’accès utiles. À une intersection, montrez les directions nécessaires pour choisir une voie. À l’arrivée dans une zone, confirmez son nom et sa fonction. Un panneau doit répondre à une question précise au moment où la personne en a besoin.',
        paragraphs: [
          'Commencez par lister les décisions prises par un opérateur, un visiteur ou un transporteur. Pour chaque point, notez l’information attendue et le support déjà présent. Cette liste révèle les panneaux redondants et les endroits où aucun repère n’aide à choisir une direction.',
          'Les responsables HSE/QHSE valident les consignes; l’accueil et la logistique vérifient les destinations utiles aux visiteurs et transporteurs. Cette relecture évite de concevoir les panneaux uniquement depuis le point de vue des personnes qui connaissent déjà le site.',
        ],
        table: {
          caption: 'Associer le message au moment où il sert',
          columns: ['Point du site', 'Besoin de l’utilisateur', 'Information à préparer'],
          rows: [
            ['Entrée ou poste de garde', 'Savoir où se présenter et quelles règles suivre', 'Destination, accès autorisés et consigne d’accueil'],
            ['Intersection', 'Choisir une direction', 'Nom de la zone ou destination et flèche utile'],
            ['Tête de rack ou zone de stockage', 'Identifier un emplacement', 'Code ou nom utilisé sur le plan et dans les opérations'],
            ['Accès à un atelier', 'Comprendre une restriction ou une consigne', 'Texte validé par le responsable du site et pictogramme pertinent'],
          ],
        },
      },
      {
        id: 'hierarchiser-informations',
        heading: 'Comment hiérarchiser les informations sur les panneaux ?',
        answer:
          'Placez en premier l’information qui permet d’agir immédiatement, puis ajoutez les détails nécessaires à l’identification ou à l’explication. Évitez de réunir une direction, un nom de zone et plusieurs consignes sans ordre. Si les messages répondent à des besoins différents, répartissez-les entre plusieurs emplacements.',
        paragraphs: [
          'La hiérarchie commence par les mots employés. Une zone doit conserver le même nom sur le plan, le panneau, le marquage et les documents internes. Si l’exploitation utilise un code, précisez à quels utilisateurs il s’adresse et ajoutez le libellé connu des équipes lorsque cela aide au repérage.',
          'Le responsable HSE/QHSE valide les consignes et références de sécurité; la maintenance ou les services généraux confirment les supports et emplacements possibles. Les achats peuvent ensuite comparer des quantités et des formats décrits de la même façon.',
        ],
      },
      {
        id: 'implanter-les-panneaux',
        heading: 'Où installer les panneaux pour qu’ils soient vus à temps ?',
        answer:
          'Placez le panneau avant le point où l’utilisateur doit choisir une direction ou appliquer une consigne. Vérifiez-le depuis le trajet d’approche, en tenant compte des rayonnages, portes, engins, éclairages et autres affichages. Un panneau lisible de près peut rester inutile s’il est masqué ou découvert trop tard.',
        paragraphs: [
          'Repérez les emplacements directement sur le plan et confirmez-les pendant une visite. Pour les carrefours et les accès, observez plusieurs angles d’approche. Pour les zones de stockage, vérifiez que le panneau reste visible après l’installation des palettes et des équipements prévus.',
          'L’emplacement et la fixation dépendent du support, de l’environnement et de la distance de lecture. Ces éléments doivent être précisés lors du cadrage du projet plutôt que supposés à partir d’une image de référence.',
        ],
      },
      {
        id: 'choisir-langues-et-pictogrammes',
        heading: 'Quelles langues et quels pictogrammes prévoir ?',
        answer:
          'Déterminez les langues à partir des utilisateurs du site : équipes, chauffeurs, prestataires et visiteurs. Utilisez les pictogrammes lorsque leur sens est validé et compris par le public concerné. Les consignes, traductions et symboles de sécurité doivent être relus par les responsables qui en répondent dans l’entreprise.',
        paragraphs: [
          'Établissez une liste des publics et des messages qu’ils doivent comprendre. Un transporteur qui vient ponctuellement n’a pas forcément besoin des mêmes informations qu’un opérateur travaillant dans une zone précise. Cette distinction aide à choisir la quantité de texte et le niveau de détail.',
          'Faites relire les textes avant fabrication, notamment les traductions et les références internes. La page de signalétique industrielle présente les prestations liées aux panneaux et à l’identification des zones.',
        ],
      },
      {
        id: 'verifier-signaletique',
        heading: 'Comment vérifier la signalétique avant sa fabrication ?',
        answer:
          'Parcourez le site avec le plan de signalétique et vérifiez chaque message depuis la position de la personne qui doit le lire. Contrôlez le nom, la direction, la visibilité et la cohérence avec les repères voisins. Faites corriger les contradictions avant de transmettre les éléments à la fabrication.',
        paragraphs: [
          'Une courte revue avec les responsables HSE/QHSE, logistique, maintenance et accueil repère les termes qui ne sont pas utilisés de la même façon. Gardez une liste de modifications avec l’emplacement concerné afin que la validation soit traçable.',
          'Après la pose, vérifiez les panneaux dans les conditions normales d’utilisation : éclairage courant, portes ouvertes ou fermées selon l’usage, présence des équipements et circulation habituelle. Une vérification sur plan ne remplace pas ce contrôle sur place.',
        ],
      },
      {
        id: 'inventorier-les-panneaux',
        heading: 'Comment inventorier la signalétique déjà en place ?',
        answer:
          'Notez l’emplacement, le message, le public visé et l’état de chaque panneau concerné. Associez une photo ou un repère sur le plan lorsque cela aide à le retrouver. Classez ensuite les panneaux à conserver, déplacer, remplacer ou retirer, puis faites valider cette décision par le responsable du message.',
        paragraphs: [
          'Un inventaire évite de commander de nouveaux panneaux qui répètent une information déjà affichée ou contredisent une consigne récente. Il révèle aussi les écarts entre les noms utilisés sur les panneaux et ceux présents dans les plans ou procédures internes.',
          'Pour les messages de sécurité, demandez au responsable HSE/QHSE de confirmer le contenu et le statut du panneau. Une impression dégradée ne signifie pas toujours que le message doit être remplacé à l’identique; la règle peut avoir évolué.',
          'Pour faciliter la revue, regroupez les panneaux par bâtiment ou par parcours et utilisez les mêmes repères que sur le plan du site. Les équipes peuvent alors signaler une modification en indiquant l’emplacement plutôt qu’en décrivant le panneau de mémoire.',
        ],
      },
      {
        id: 'preparer-le-chiffrage-signaletique',
        heading: 'Quelles informations transmettre pour chiffrer les panneaux ?',
        answer:
          'Fournissez la liste des messages, le nombre estimé de panneaux, leur emplacement et le contexte d’installation. Précisez les langues, les dimensions envisagées si elles sont déjà définies, les supports de fixation connus et les contraintes d’accès. Indiquez quelles consignes restent à faire valider.',
        paragraphs: [
          'Un plan annoté aide à repérer les panneaux et les directions attendues. Pour chaque emplacement, notez si le message doit être lu depuis une allée, une porte, un quai ou un poste de garde. Signalez les obstacles, la lumière et les panneaux voisins qui peuvent gêner la lecture.',
          'Si le format ou le mode de fixation n’est pas défini, demandez au prestataire quelles informations lui manquent pour le proposer. Ne laissez pas une hypothèse de dimension ou de support se transformer en exigence validée sans revue technique.',
        ],
      },
      {
        id: 'tenir-les-reperes-a-jour',
        heading: 'Comment garder les panneaux cohérents après une réorganisation ?',
        answer:
          'Lorsqu’une zone, une direction ou une consigne change, identifiez les panneaux, plans et documents qui reprennent l’information. Attribuez une version aux supports mis à jour et retirez les anciens repères selon les règles du site. La modification doit être coordonnée avec les équipes qui utilisent les informations.',
        paragraphs: [
          'La logistique peut signaler les destinations qui ont changé; la maintenance ou les services généraux recensent les emplacements à modifier; le responsable HSE/QHSE valide les messages de sécurité. Les achats ont alors un périmètre clair pour commander les supports concernés.',
          'Un registre simple avec l’emplacement, la date de modification et le responsable de validation suffit à retrouver ce qui a été changé. Il ne remplace pas la procédure de gestion documentaire déjà appliquée par l’entreprise.',
          'Quand plusieurs bâtiments utilisent la même nomenclature, partagez la liste des noms et codes avec les équipes qui tiennent les plans et les supports d’accueil. Une liste commune aide les nouveaux panneaux à reprendre les termes déjà employés dans les opérations.',
          'Une fiche de suivi peut réunir le texte final, le public concerné, l’emplacement et la personne qui a validé le message. Elle donne aux équipes de fabrication et de pose des instructions lisibles et limite les retours liés à des contenus incomplets.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Comment organiser la signalétique d’un site industriel ?',
        a: 'Listez les points où les utilisateurs doivent s’orienter, identifier une zone ou appliquer une consigne. Définissez les messages, les noms de zones et les emplacements sur un plan, puis faites relire le contenu et vérifier sa visibilité sur site.',
      },
      {
        q: 'Que doit indiquer un panneau à une intersection ?',
        a: 'Il doit donner les directions ou destinations nécessaires pour choisir une voie à cet endroit. Les noms et flèches doivent correspondre au plan de circulation et aux repères déjà utilisés sur le site.',
      },
      {
        q: 'Qui doit valider les consignes affichées sur les panneaux ?',
        a: 'Les responsables du site qui portent les règles concernées doivent valider les textes, pictogrammes et traductions avant fabrication. Cela inclut notamment les consignes internes et les références de sécurité applicables.',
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
    formatLabel: 'Guide pratique',
    title: 'Séparer les flux piétons et engins de manutention : méthode',
    excerpt:
      'Ce guide se concentre sur les interactions entre usagers et véhicules : trajets, intersections, angles morts, sorties de portes et traversées. Il complète le guide d’organisation des allées sans reprendre le dimensionnement des zones de stockage.',
    primaryKeyword: 'circulation piétons chariots',
    imageKey: 'plans',
    dateModified: '2026-12-25',
    directAnswer:
      'Pour analyser les interactions entre piétons et engins, cartographiez séparément les trajets, localisez les points de rencontre et examinez les conditions de visibilité et de priorité définies par le site. Les options d’aménagement doivent ensuite être examinées et validées par les responsables compétents avant toute modification.',
    takeaways: [
      'Cartographiez séparément les parcours piétons, chariots et véhicules de livraison.',
      'Examinez les points où les flux se croisent ou où un obstacle réduit la visibilité.',
      'Réservez les traversées nécessaires et indiquez-les sur le plan.',
      'Faites approuver le plan par les responsables HSE, production et logistique concernés.',
    ],
    sections: [
      {
        id: 'cartographier-les-flux',
        heading: 'Comment cartographier les déplacements sur le site ?',
        answer:
          'Partez d’un plan existant et dessinez les trajets des piétons, chariots et véhicules avec des repères distincts. Suivez les mouvements depuis leur origine jusqu’à leur destination : entrée, poste, stockage, quai ou sortie. Notez les horaires particuliers et les détours observés pendant l’activité.',
        paragraphs: [
          'Vérifiez les tracés sur place. Un plan de bâtiment ne montre pas toujours les palettes en attente, les portes qui s’ouvrent sur une allée ou les équipements qui bloquent une vue. Demandez aux opérateurs et aux responsables logistiques de signaler les itinéraires habituels et les changements de parcours.',
          'Quand un site a plusieurs activités, distinguez les déplacements permanents des mouvements liés à une période ou à une opération précise. Cette distinction évite de traiter un trajet ponctuel comme s’il était utilisé toute la journée.',
        ],
      },
      {
        id: 'prioriser-les-croisements',
        heading: 'Quels points de croisement faut-il traiter en priorité ?',
        answer:
          'Commencez par les intersections, sorties de portes, accès aux quais et zones de préparation où les trajets se superposent. Pour chaque point, notez les usagers concernés, les directions suivies et les obstacles visibles. Le classement doit s’appuyer sur les observations du site et les règles internes.',
        paragraphs: [
          'Un inventaire simple aide à organiser la revue avec les équipes avant de choisir une mesure. Il décrit où le problème se trouve et ce qu’il faut encore vérifier, sans prétendre remplacer l’évaluation HSE du site.',
        ],
        table: {
          caption: 'Informations à relever lors de la revue des croisements',
          columns: ['Emplacement', 'À observer', 'À faire valider'],
          rows: [
            ['Intersection d’allées', 'Sens d’arrivée, visibilité, flux qui se rencontrent', 'Parcours retenus et règles de priorité internes'],
            ['Sortie de porte', 'Angle mort, ouverture de porte, espace de dégagement', 'Position du cheminement et repère d’approche'],
            ['Quai ou zone de préparation', 'Manœuvres, attentes, déplacements autour des charges', 'Limites de zone et circulation autorisée'],
            ['Traversée piétonne', 'Origine, destination et visibilité des deux côtés', 'Emplacement et conditions d’utilisation'],
          ],
        },
      },
      {
        id: 'choisir-la-separation',
        heading: 'Comment choisir une séparation adaptée aux flux ?',
        answer:
          'Comparez les parcours possibles avec les contraintes de production, de stockage et d’accès. Une séparation physique, un cheminement distinct ou une traversée définie répondent à des situations différentes. Le plan doit montrer ce qui est retenu et les points qui demandent encore une validation du responsable HSE.',
        paragraphs: [
          'Ne déplacez pas une circulation sur le plan sans vérifier que le trajet reste praticable au quotidien. Contrôlez les accès aux postes, les portes, les zones d’attente et les opérations de livraison. Si une voie doit rester partagée, décrivez les règles de fonctionnement retenues par l’entreprise.',
          'Les recommandations d’un guide ne constituent pas une validation réglementaire. Les mesures et équipements applicables dépendent du site et doivent être confirmés par les personnes responsables de la sécurité et de l’exploitation.',
        ],
      },
      {
        id: 'organiser-les-traversees',
        heading: 'Comment organiser les traversées piétonnes ?',
        answer:
          'Indiquez sur le plan où les piétons doivent traverser, ce qu’ils rejoignent et comment les engins abordent ces points. Vérifiez la visibilité des deux côtés et la présence d’obstacles temporaires ou fixes. Faites confirmer l’emplacement et les règles d’usage par les responsables du site.',
        paragraphs: [
          'Les traversées doivent correspondre aux trajets utiles, pas seulement aux espaces disponibles sur un plan. Une traversée éloignée des accès réellement utilisés risque d’être ignorée. Pendant la revue, demandez aux équipes de suivre le parcours prévu et de signaler les endroits où elles seraient tentées de couper.',
          'Coordonnez le repère au sol avec les panneaux ou informations d’approche. Les mêmes noms et consignes doivent apparaître dans le plan de circulation et sur les supports visibles dans la zone.',
        ],
      },
      {
        id: 'valider-plan-circulation',
        heading: 'Que doit contenir le plan de circulation final ?',
        answer:
          'Le plan doit montrer les accès, les itinéraires des différents usagers, les zones de stockage et de travail, ainsi que les croisements et traversées retenus. Ajoutez une légende compréhensible, une date ou un numéro de version et les décisions qui restent à valider avant déploiement.',
        paragraphs: [
          'Organisez une revue avec les personnes qui connaissent les opérations : HSE/QHSE, logistique, production et maintenance selon le périmètre. Notez les modifications acceptées et les questions ouvertes. Cette version devient la référence pour coordonner le marquage et les panneaux.',
          'La page sur les plans de circulation et l’organisation des flux décrit le service associé. Le guide sur les allées et zones d’entrepôt traite la déclinaison des parcours dans les espaces de stockage.',
        ],
      },
      {
        id: 'integrer-visiteurs-et-transporteurs',
        heading: 'Comment intégrer les visiteurs et transporteurs au plan ?',
        answer:
          'Tracez leur parcours depuis l’entrée ou le poste de garde jusqu’à la zone de rendez-vous, au quai ou à l’accueil. Notez les changements de direction et les points où ils rejoignent les circulations internes. Faites confirmer les accès autorisés et les consignes par les responsables du site.',
        paragraphs: [
          'Les personnes qui viennent ponctuellement ne connaissent pas forcément les noms d’allées ou les habitudes des opérateurs. Vérifiez que les destinations sont nommées de la même façon sur le plan et sur les panneaux qu’elles rencontreront.',
          'Les transporteurs peuvent suivre un itinéraire différent après leur arrivée au quai. Demandez à la logistique et au poste de garde de décrire le parcours réel, y compris l’attente, les manœuvres et la sortie du site.',
          'Distinguez sur le plan les zones où les visiteurs attendent des voies empruntées par les engins. Si une consigne d’accueil détermine l’itinéraire, faites confirmer son texte et son emplacement par la personne qui gère cet accueil avant de préparer les panneaux.',
        ],
      },
      {
        id: 'flux-selon-les-horaires',
        heading: 'Comment représenter les flux qui changent selon les horaires ?',
        answer:
          'Distinguez les trajets permanents de ceux utilisés pendant une opération ou une plage horaire précise. Notez les périodes, les utilisateurs concernés et les conditions qui activent le parcours. Les responsables de production et de logistique doivent confirmer que les changements décrits correspondent au fonctionnement du site.',
        paragraphs: [
          'Une voie peut recevoir des mouvements différents pendant une livraison, un changement d’équipe ou une opération de préparation. Le plan doit faire apparaître les situations qui modifient les parcours; les consignes internes précisent ensuite comment les équipes basculent d’un mode à l’autre.',
          'Si les activités se chevauchent, documentez les endroits où les trajets se rencontrent et demandez aux responsables HSE/QHSE d’examiner les règles applicables. Ne présentez pas une configuration temporaire comme une séparation permanente.',
          'Ajoutez les horaires ou opérations concernés à la légende et vérifiez que les équipes savent quelle version s’applique. Si le site ne dispose pas d’une règle claire pour passer d’un parcours à l’autre, inscrivez ce point comme une décision à prendre avant de matérialiser les repères.',
        ],
      },
      {
        id: 'mettre-a-jour-plan-circulation',
        heading: 'Comment mettre à jour le plan après un changement de site ?',
        answer:
          'Comparez la dernière version du plan à la configuration réelle et notez les changements de postes, accès, stockages ou sens de circulation. Faites valider la nouvelle version par les équipes concernées, puis identifiez les marquages et panneaux qui doivent être déplacés, ajoutés ou retirés.',
        paragraphs: [
          'Les modifications peuvent concerner une seule zone ou plusieurs documents à la fois. Gardez une liste des éléments affectés pour que le plan, la signalétique, le marquage au sol et les supports remis aux visiteurs soient mis à jour ensemble.',
          'Datez le document révisé et indiquez où l’ancienne version ne doit plus être utilisée. Si certains parcours restent à étudier, distinguez-les des décisions déjà approuvées afin qu’une proposition de travail ne soit pas prise pour une règle en vigueur.',
          'Au cours de la revue, attribuez chaque correction à un responsable et notez les validations encore attendues. Cette liste sépare les changements déjà décidés des sujets à trancher avec HSE/QHSE, production ou logistique avant le déploiement.',
          'Pensez également aux plans affichés dans les bureaux, aux documents remis au poste de garde et aux repères près des quais. Leur révision fait partie du changement de parcours lorsqu’ils indiquent encore l’ancienne organisation.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Comment séparer les piétons et les chariots dans un entrepôt ?',
        a: 'Commencez par tracer les trajets réels et repérer les croisements, angles morts et accès partagés. Comparez les parcours possibles, puis faites valider les mesures par les responsables HSE et d’exploitation avant de modifier le plan ou le marquage.',
      },
      {
        q: 'Que faut-il relever pour préparer un plan de circulation ?',
        a: 'Relevez les accès, trajets, zones de stockage et de préparation, quais, sorties de portes, traversées et obstacles qui réduisent la visibilité. Un plan existant, des photos et les observations des équipes servent de base à la revue.',
      },
      {
        q: 'Un marquage au sol suffit-il pour organiser les flux ?',
        a: 'Le marquage matérialise des parcours et des limites, mais le plan doit d’abord définir l’organisation retenue. Des panneaux ou des consignes internes peuvent aussi être nécessaires selon les accès, les croisements et les règles du site.',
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
    formatLabel: 'Méthode de devis',
    title: 'Prix du marquage au sol industriel au Maroc : comment cadrer un devis ?',
    excerpt:
      'Une grille de lecture pour comparer le périmètre, les quantités, la préparation du support, les systèmes proposés, le phasage et les exclusions d’un devis. Le guide ne publie pas de tarif moyen non vérifié.',
    primaryKeyword: 'prix marquage au sol industriel Maroc',
    imageKey: 'marquage',
    dateModified: '2026-12-25',
    directAnswer:
      'Le prix d’un marquage au sol industriel dépend du périmètre, de l’état du support, des repères à réaliser et des conditions d’intervention. Pour comparer des devis, transmettez les mêmes plans, photos et priorités à chaque prestataire, puis demandez une ventilation des quantités, de la préparation, des travaux et des exclusions.',
    takeaways: [
      'La surface seule ne décrit ni le nombre de repères ni le travail de préparation.',
      'Les accès, horaires, trafic et contraintes de continuité d’activité influencent l’organisation du chantier.',
      'Demandez aux prestataires de chiffrer un périmètre identique et de nommer les exclusions.',
      'Aucun tarif standard fiable ne peut être donné sans informations sur le site et les travaux prévus.',
    ],
    sections: [
      {
        id: 'prix-au-metre-carre',
        heading: 'Pourquoi le prix au mètre carré ne suffit-il pas ?',
        answer:
          'Deux projets de même surface peuvent inclure des quantités de lignes, pictogrammes, traversées et zones très différentes. Le support peut aussi demander plus ou moins de préparation. Un montant au mètre carré ne permet donc pas, à lui seul, de savoir ce que le prestataire a inclus dans son offre.',
        paragraphs: [
          'Décrivez d’abord les éléments à réaliser : allées, cheminements piétons, emplacements de stockage, quais, périmètres de sécurité ou repères associés. Précisez les quantités disponibles et demandez au prestataire d’indiquer ce qu’il a estimé lorsqu’elles manquent.',
          'Le présent guide ne publie pas de prix de référence : aucun tarif vérifié ni jeu de projets comparables n’est disponible dans les informations fournies pour établir un montant fiable.',
        ],
      },
      {
        id: 'facteurs-du-prix',
        heading: 'Quels facteurs doivent apparaître dans le chiffrage ?',
        answer:
          'Le devis doit décrire les quantités, l’état du support, la préparation prévue, le système de marquage proposé et les contraintes d’accès ou d’exploitation. Il doit également préciser le phasage et les conditions de réception. Demandez une ligne distincte lorsqu’un poste change sensiblement le périmètre ou le coût.',
        paragraphs: [
          'Le choix technique dépend notamment de l’environnement intérieur ou extérieur, du trafic, des opérations de nettoyage et de l’usage prévu. Ces informations doivent être recueillies avant de comparer les solutions; elles ne peuvent pas être déduites du seul nombre de mètres carrés.',
        ],
        table: {
          caption: 'Éléments à faire décrire dans un devis de marquage',
          columns: ['Poste', 'Informations à préciser', 'Question à poser'],
          rows: [
            ['Périmètre', 'Zones, longueurs, surfaces et repères inclus', 'Quelles zones sont exclues de cette offre ?'],
            ['Support', 'État observé et préparation prévue', 'Quel travail de nettoyage ou de préparation est compris ?'],
            ['Réalisation', 'Système proposé, couleurs et passages prévus', 'Quelles spécifications seront confirmées avant exécution ?'],
            ['Organisation', 'Accès, horaires, phasage et mobilisation', 'Comment l’intervention s’adapte-t-elle à l’activité du site ?'],
            ['Réception', 'Contrôles et documents remis', 'Comment les travaux seront-ils vérifiés et réceptionnés ?'],
          ],
        },
      },
      {
        id: 'preparer-demande-devis',
        heading: 'Quels documents envoyer pour demander un devis comparable ?',
        answer:
          'Envoyez à chaque prestataire le même plan ou croquis, les mêmes photos, les surfaces estimées et la liste des zones prioritaires. Ajoutez la ville, le type de site, les contraintes d’accès, les horaires possibles et les changements d’implantation prévus afin que chacun chiffre le même périmètre.',
        paragraphs: [
          'Signalez les zones qui ne peuvent pas être fermées en même temps et les périodes où l’activité est plus chargée. Ces contraintes peuvent modifier le phasage ou la mobilisation, même si elles ne changent pas le dessin du marquage.',
          'Si les quantités ne sont pas encore relevées, dites-le clairement. Demandez alors si l’offre repose sur une estimation, une visite ou un relevé complémentaire, et comment cette hypothèse sera ajustée.',
        ],
        bullets: [
          'Plan d’implantation, croquis ou photos annotées.',
          'Zones et repères souhaités, avec les priorités de réalisation.',
          'Informations sur le support, le trafic et les conditions de nettoyage connues.',
          'Restrictions d’accès, horaires et contraintes de production ou de logistique.',
        ],
      },
      {
        id: 'comparer-les-devis',
        heading: 'Comment comparer deux devis de marquage industriel ?',
        answer:
          'Comparez les offres poste par poste, sur un plan et des quantités identiques. Vérifiez les zones incluses, la préparation du support, le système proposé, le phasage, les exclusions et la réception. Si une offre regroupe tout dans un montant global, demandez les détails nécessaires avant de conclure qu’elle est moins chère.',
        paragraphs: [
          'Une différence de prix peut venir d’un périmètre différent plutôt que d’un tarif unitaire. Les achats peuvent rapprocher les quantités et exclusions; le responsable de site, la maintenance et la production vérifient si le phasage proposé correspond aux contraintes d’exploitation.',
          'Demandez aussi quelles informations restent à confirmer après visite ou inspection du support. Les responsabilités liées à la validation des spécifications doivent être explicites dans la proposition.',
          'Pendant la comparaison, consignez chaque question, la réponse du prestataire et toute modification du montant ou du périmètre. Si une précision change une offre, demandez une version révisée avant de la comparer à des propositions fondées sur les anciennes hypothèses.',
        ],
      },
      {
        id: 'preparer-la-reception',
        heading: 'Quels points prévoir avant la réception du chantier ?',
        answer:
          'Définissez avant les travaux le plan de référence, les zones à contrôler, les personnes qui valideront le résultat et les documents attendus. Convenez aussi de la façon de traiter un écart entre le plan approuvé et les conditions rencontrées sur place.',
        paragraphs: [
          'La réception doit correspondre au périmètre décrit dans l’offre. Un plan annoté et une liste des zones réalisées facilitent la vérification commune; les critères techniques précis doivent être définis avec le prestataire et les responsables du site.',
          'Pour cadrer une étude, consultez la page sur le marquage au sol industriel et préparez les documents indiqués dans le guide sur l’organisation des allées d’entrepôt.',
        ],
      },
      {
        id: 'quantites-a-relever',
        heading: 'Que faire si les quantités ne sont pas encore relevées ?',
        answer:
          'Indiquez que les quantités sont estimatives et expliquez comment elles ont été obtenues. Joignez un plan ou un croquis des zones concernées, puis demandez au prestataire si un relevé ou une visite est nécessaire. Le devis doit préciser quelles lignes reposent sur une hypothèse.',
        paragraphs: [
          'Une estimation de surface ne donne pas automatiquement le nombre de lignes, de traversées ou de pictogrammes. Si vous ne disposez que d’une surface globale, demandez quelles mesures complémentaires permettront de fixer le périmètre avant l’intervention.',
          'Lorsqu’un site comprend plusieurs bâtiments ou zones, séparez-les dans les documents transmis. Cette présentation aide les achats et le responsable de site à examiner le coût et le phasage sans confondre des espaces soumis à des contraintes différentes.',
        ],
      },
      {
        id: 'distinguer-etude-et-travaux',
        heading: 'Comment distinguer l’étude, les matériaux et la pose ?',
        answer:
          'Demandez que l’offre sépare le relevé ou le plan, la préparation du support, les matériaux, l’application, la signalétique associée et la réception. Le niveau de détail dépend du projet, mais chaque poste doit indiquer ce qui est compris et les informations qui restent à confirmer.',
        paragraphs: [
          'Cette ventilation aide à comparer des propositions dont le périmètre semble similaire. Elle indique aussi si le plan de circulation, le marquage et les panneaux font partie de la même offre ou sont chiffrés séparément.',
          'Si une étape dépend de l’approbation d’un plan ou d’une inspection du support, demandez comment cette dépendance apparaît dans le calendrier et le montant. N’interprétez pas un poste absent comme inclus sans confirmation écrite.',
        ],
      },
      {
        id: 'hypotheses-et-exclusions-devis',
        heading: 'Quelles hypothèses et exclusions faut-il vérifier ?',
        answer:
          'Relisez les hypothèses de quantités, d’état du support, d’accès, d’horaires et de disponibilité des zones. Repérez les tâches exclues, les informations attendues de votre équipe et les conditions qui pourraient modifier l’offre. Faites clarifier ces points avant de comparer les montants.',
        paragraphs: [
          'Une proposition peut supposer que les zones sont libérées, que l’accès est possible à certaines heures ou que le support est dans l’état décrit. Si ces conditions ne correspondent pas au site, le phasage et les travaux prévus peuvent devoir être revus.',
          'Demandez au responsable de site, à la maintenance et à la production de confirmer les contraintes d’exploitation. Le responsable HSE/QHSE vérifie les exigences internes pertinentes; les achats gardent une trace des réponses qui modifient le périmètre commercial.',
          'Rassemblez les réponses dans le dossier de consultation et transmettez la même version à chaque prestataire. Si une information change après l’envoi, signalez-la à tous les interlocuteurs concernés afin que les propositions reposent sur des hypothèses comparables.',
          'Une visite peut lever des inconnues sur le support, les accès ou les zones à maintenir en service. Demandez si elle est comprise dans l’offre, facturée à part ou prévue avant le chiffrage final, puis consignez la réponse avec les autres hypothèses.',
          'Si une offre inclut des produits ou méthodes encore à choisir, demandez à quel moment ces choix seront arrêtés et qui les validera. Comparez les offres sur les informations déjà confirmées et gardez les choix techniques provisoires identifiés comme tels.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Combien coûte un marquage au sol industriel au Maroc ?',
        a: 'Le montant dépend du périmètre, de l’état du support, des repères à réaliser et des conditions d’intervention. Aucun tarif au mètre carré vérifié n’est disponible ici; demandez un devis fondé sur les plans, quantités, photos et contraintes de votre site.',
      },
      {
        q: 'Quels éléments font varier le prix d’un marquage au sol ?',
        a: 'Le périmètre, les quantités, la préparation du support, le système proposé, l’accès au site, les horaires et le phasage doivent être précisés. L’environnement, le trafic et les conditions de nettoyage peuvent aussi orienter le choix technique.',
      },
      {
        q: 'Comment comparer plusieurs devis de marquage industriel ?',
        a: 'Transmettez le même dossier à chaque prestataire et comparez les zones incluses, quantités, travaux de préparation, système proposé, contraintes d’intervention, exclusions et conditions de réception. Demandez une précision lorsqu’un montant global ne permet pas de rapprocher les offres.',
      },
    ],
    relatedService: { label: 'Découvrir le marquage au sol industriel', route: '/marquage-au-sol-industriel/' },
    relatedGuides: [
      { label: 'Organiser les allées et zones d’un entrepôt', route: '/ressources/organiser-allees-entrepot/' },
    ],
  },
];

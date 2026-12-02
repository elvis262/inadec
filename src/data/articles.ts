export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
}

export interface Article {
  // Présent uniquement pour les articles qui ont une page de détail
  slug?: string;
  image: string;
  meta: string;
  title: string;
  // Ligne de contexte affichée sous le titre, sur la page de détail
  context?: string;
  sections?: ArticleSection[];
}

export const articles: Article[] = [
  {
    slug: 'duekoue-mission-de-terrain',
    image: '/galeries/Activite-B.jpeg',
    meta: 'Octobre 2026 · Projets',
    title: "Duékoué : le Guémon scelle l'alliance école-santé pour 120 filles",
    context: 'FCIL 2026-2027 · Activité 1 : Préparation et mobilisation · Région du Guémon',
    sections: [
      {
        paragraphs: [
          'Dernière étape, acte fondateur.',
          "Du 07 au 14 octobre 2026, après Koun-Fao et Guiglo, l'itinéraire d'ancrage territorial de l'INADEC s'est achevé à Duékoué, dans la région du Guémon.",
          'Avec le Lycée Moderne de Duékoué, la boucle est bouclée. Le continuum école-santé prôné par le FCIL trouve ici son ancrage le plus solide.',
        ],
      },
      {
        paragraphs: [
          "Le 09 octobre 2026, à la Préfecture de Duékoué, s'est tenu l'événement qui donne son sens à tout le projet.",
          "Sous la présidence de Madame SANOGO née Koné Fatoumata, Secrétaire Générale de Préfecture, en présence de la DRENAET de Duékoué, du personnel d'encadrement, du COGES et du District Sanitaire, le Comité Local d'Identification de Duékoué a été officiellement installé.",
          "Sa mission est d'une haute responsabilité : sélectionner en toute confidentialité et traçabilité 120 adolescentes en situation de vulnérabilité, veiller à la qualité de l'accompagnement et incarner l'éthique du projet.",
          'En amont, le diagnostic technique de deux blocs de latrines a été réalisé. La réhabilitation à venir ne sera pas cosmétique. Elle sera transformatrice : des latrines qui protègent l\'intimité, qui offrent de l\'eau, qui permettent de fabriquer et de gérer des Serviettes Hygiéniques Réutilisables - SHR - sans honte.',
        ],
      },
      {
        paragraphs: [
          "De Koun-Fao à Guiglo, de Guiglo à Duékoué, le compte est désormais complet : 400 jeunes filles constituent le cœur d'une intervention intégrée.",
          'Notre approche est holistique : éducation complète à la santé sexuelle et reproductive, prévention des grossesses précoces et des IST/VIH, déconstruction des stéréotypes liés aux menstruations, et autonomisation par la confection de SHR.',
          "À Duékoué, l'école a fait un choix. Elle ne se contente plus d'instruire. Elle protège. Elle restaure la dignité. Elle maintient les filles à l'école.",
          "Le terrain est prêt. Place à l'intervention.",
        ],
      },
      {
        paragraphs: [
          "INADEC exprime sa profonde gratitude à Madame la Secrétaire Générale de Préfecture, à la DRENAET du Guémon et à l'ensemble des autorités éducatives et sanitaires pour leur leadership.",
        ],
      },
    ],
  },
  {
    slug: 'guiglo-mission-de-terrain',
    image: '/galeries/Activite-A.jpeg',
    meta: 'Octobre 2026 · Projets',
    title: "Guiglo : le Cavally valide son plan d'intervention pour la santé et la dignité de 160 filles",
    context: 'FCIL 2026-2027 · Activité 1 : Préparation et mobilisation · Région du Cavally',
    sections: [
      {
        paragraphs: [
          "De Koun-Fao au Cavally, la dynamique s'amplifie.",
          "Du 29 septembre au 06 octobre 2026, l'équipe de l'Initiative Nationale pour le Développement Communautaire - INADEC a posé ses valises à Guiglo, seconde étape de son déploiement territorial dans le cadre du projet « Milieu scolaire et santé féminine », financé par le Fonds Canadien d'Initiatives Locales - FCIL.",
          "Ici, l'enjeu prend un double visage : le Lycée Moderne de Guiglo et le Collège Moderne des Jeunes Filles Dominique Ouattara de Yaoudé, sur l'axe Guiglo-Duékoué.",
          "Deux établissements, une même urgence : briser le tabou menstruel qui éloigne les filles des bancs de l'école.",
          'En sept jours, trois actes fondateurs ont été posés avec rigueur :',
        ],
      },
      {
        heading: "1. L'adhésion institutionnelle consolidée",
        paragraphs: [
          "Audiences de civilité à la Préfecture, échanges stratégiques avec la DRENAET du Cavally, les Chefs d'établissements, les COGES, le District Sanitaire, l'Antenne Régionale de la Vie Scolaire et le Service de l'Égalité et de l'Équité du Genre. Une même conviction partagée : investir dans la santé des filles, c'est investir dans l'avenir du Cavally.",
        ],
      },
      {
        heading: "2. Le Comité Local d'Identification installé",
        paragraphs: [
          "Moment fort le 08 octobre 2026 : sous la présidence de Madame Sylvie Konan KAN, Secrétaire Générale 2 de Préfecture, le Comité Local d'Identification - CLI - de Guiglo a été solennellement installé. Instance éthique, confidentielle et impartiale, il aura la charge d'identifier avec dignité et équité les 160 adolescentes vulnérables - 80 par établissement - qui seront au cœur de l'accompagnement.",
        ],
      },
      {
        heading: '3. Le diagnostic technique réalisé',
        paragraphs: [
          "Quatre blocs de latrines cibles ont été diagnostiqués. L'objectif n'est pas de construire pour construire, mais de réhabiliter pour protéger : créer des espaces intimes, sécurisés et dotés de points d'eau, dédiés à la Gestion de l'Hygiène Menstruelle.",
        ],
      },
      {
        paragraphs: [
          "À Guiglo, la politique féministe d'aide internationale du Canada cesse d'être un concept. Elle devient un plan d'exécution concret, un kit, une latrine réhabilitée, un club scolaire qui naît.",
          "L'absentéisme recule. La dignité avance.",
          'Prochaine étape : Duékoué, pour boucler la boucle du Guémon.',
          "Remerciements à la Préfecture du Cavally, à la DRENAET et à l'ensemble des acteurs pour leur engagement exemplaire.",
        ],
      },
    ],
  },
  {
    slug: 'koun-fao-mission-de-terrain',
    image: '/projets/projet_milieu_scolaire_sante_fem.jpeg',
    meta: 'Septembre 2026 · Projets',
    title: 'Koun-Fao ouvre le bal : première mission de terrain du projet « Milieu scolaire et santé féminine »',
    sections: [
      {
        paragraphs: [
          "Du 21 au 28 septembre 2026, l'équipe de l'Initiative Nationale pour le Développement Communautaire - INADEC, porteuse du projet « Milieu scolaire et santé féminine » financé par le Fonds Canadien d'Initiatives Locales, a conduit sa première mission de terrain à Koun-Fao.",
          "Une démarche d'écoute et d'ancrage qui a permis de sceller un partenariat solide autour de quatre jalons majeurs :",
        ],
      },
      {
        heading: "1. L'adhésion institutionnelle acquise",
        paragraphs: [
          "Lors des audiences de civilités, les objectifs, l'approche et la portée communautaire du projet ont été présentés aux autorités administratives et éducatives. Nous nous réjouissons de l'adhésion totale et de l'engagement ferme de Madame le Préfet, de Monsieur le Maire résident, de Monsieur le DRENAET, de Monsieur le Directeur du District Sanitaire, de la Direction du Lycée Moderne BAD, de son COGES, de l'Antenne Régionale de la Vie Scolaire et du Service Égalité et Équité du Genre. Un front uni pour la jeune fille.",
        ],
      },
      {
        heading: "2. Le Comité Local d'Identification (CLI) mis en place",
        paragraphs: [
          "Au Lycée Moderne BAD de Koun-Fao, une séance de travail participative a abouti à l'installation du comité local. Sa mission : identifier avec confidentialité, équité et sur la base de critères de vulnérabilité, les 120 adolescentes bénéficiaires du projet.",
        ],
      },
      {
        heading: '3. Le diagnostic technique des latrines réalisé',
        paragraphs: [
          "Étape préalable et indispensable à leur réhabilitation et à l'aménagement futur d'espaces dédiés à la Gestion Hygiénique des Menstrues (GHM), condition essentielle à la dignité, à la santé et au maintien des filles à l'école.",
        ],
      },
      {
        heading: '4. La prévention des grossesses en cours de scolarité au cœur de l\'action',
        paragraphs: [
          "Au-delà de la dignité menstruelle, le projet intègre un volet essentiel d'éducation à la santé sexuelle et reproductive, de sensibilisation et de dialogue pour prévenir les grossesses en cours de scolarité et maintenir durablement les filles dans le système scolaire.",
        ],
      },
      {
        paragraphs: [
          "Nous adressons nos vifs remerciements aux autorités et à l'ensemble des acteurs éducatifs de Koun-Fao pour leur accueil et leur mobilisation exemplaire.",
          'Cap désormais sur Guiglo et Duékoué pour la poursuite de cette dynamique.',
          "Notre gratitude au Fonds Canadien d'Initiatives Locales - FCIL pour cette confiance qui érige un besoin vital en action durable.",
        ],
      },
    ],
  },
  {
    image: '/activites/activite2.webp',
    meta: 'Mai 2025 · Institutionnel',
    title: "Participation de l'INADEC aux 60<sup>èmes</sup> Assemblées Annuelles de la Banque Africaine de Développement à Abidjan",
  },
  {
    image: '/activites/activite1.jpg',
    meta: 'Mars 2025 · Partenariats',
    title: "Audience de travail avec le Service de Coopération et d'Action Culturelle de l'Ambassade de France",
  },
  {
    image: '/activites/activite3.jpg',
    meta: 'Février 2025 · Projets',
    title: "Lancement du Projet PACTE avec le Ministère de la Fonction Publique et de la Modernisation de l'Administration",
  },
];

export interface Project {
  name: string;
  url?: string;
  preview?: string;
  /** Toujours « activité du client · type de site + prestations » (lieu seulement pour hôtels et restaurants) */
  desc?: string;
  wip?: boolean;
  /** Projets en cours : nature du chantier (refonte, construction…) */
  status?: string;
  /** Projet phare : affiché en tête, en plus grand */
  featured?: boolean;
  /** Second site d'un même client : affiché juste après, dans sa propre case */
  also?: Project;
}

// Classés par importance (pas par date)
export const projects: Project[] = [
  {
    name: 'Getlink Group',
    featured: true,
    url: 'https://www.getlinkgroup.com/',
    preview: '/previews/Getlink Group.png',
    desc: 'Transport transmanche · migration et refonte technique',
  },
  {
    name: 'Europorte',
    featured: true,
    url: 'https://www.europorte.com/',
    preview: '/previews/Europorte.png',
    desc: 'Fret ferroviaire · migration et refonte technique',
  },
  {
    name: 'Tôles Perforées Système',
    featured: true,
    url: 'https://www.tolesperforees.fr/',
    preview: '/previews/TPS.png',
    desc: 'Tôlerie industrielle · site vitrine + calculateur VSP + catalogue perforation',
  },
  {
    name: 'Fossé SA',
    url: 'https://www.fosse-constructeurbois.fr/',
    preview: '/previews/Fosse SA.png',
    desc: 'Construction bois · refonte du site vitrine',
  },
  {
    name: 'Caisserie CBM',
    url: 'https://caisserie-cbm.fr/',
    preview: '/previews/CBM Emballage Industriel.png',
    desc: 'Emballage industriel · site vitrine + SEO & LinkedIn',
  },
  {
    name: 'Ets Copin',
    url: 'https://copin-chauffage.fr/',
    preview: '/previews/Ets Copin.png',
    desc: 'Plomberie & chauffage · site vitrine',
    also: {
      name: 'Copin Valenciennes',
      url: 'https://copin-chauffage-valenciennes.fr/',
      preview: '/previews/Copin Valenciennes.png',
      desc: 'Chauffage & climatisation · site vitrine',
    },
  },
  {
    name: 'Hôtel Sagitta',
    url: 'https://hotelsagitta.ch/',
    preview: '/previews/Hotel Sagitta.png',
    desc: 'Hôtel 3★ à Genève · site vitrine',
    also: {
      name: 'Hôtel Drake Longchamp',
      url: 'https://hdlge.ch/',
      preview: '/previews/Hotel Drake Longchamp.png',
      desc: 'Hôtel 3★ à Genève · site vitrine',
    },
  },
  {
    name: "Couverture de l'Helpe",
    url: 'https://couverture-helpe.fr/',
    preview: "/previews/Couverture de l'Helpe.png",
    desc: 'Couverture & toiture · site vitrine',
  },
  {
    name: 'Le Phoenix Dansant',
    url: 'https://lephoenixdansant.fr/',
    preview: '/previews/Le Phoenix Dansant.png',
    desc: 'Qi Gong & Tai Chi · site one-page',
  },
  {
    name: 'Creux de Genthod',
    url: 'https://creuxdegenthod.com/',
    preview: '/previews/Creux de Genthod.png',
    desc: 'Restaurant au bord du Léman · site vitrine',
  },
  {
    name: "Le Mas d'Hortense",
    url: 'https://lemasdhortense-boutique.fr/',
    preview: '/previews/Le Mas d Hortense.png',
    desc: 'Décoration artisanale · boutique en ligne',
  },
  {
    name: 'Qavjar',
    url: 'https://qavjar.com/',
    preview: '/previews/Qavjar.png',
    desc: 'Caviar & vodka premium · site vitrine EN/FR/DE',
  },
  {
    name: 'Sunset Fitness',
    url: 'https://sunsetfitness.fr/',
    preview: '/previews/Sunset Fitness.png',
    desc: 'Équipements de fitness en bois · site vitrine',
  },
];

export const wipProjects: Project[] = [
  { name: 'DH Coaching',     url: 'https://dh-formation-action.fr/',    status: 'refonte',      wip: true },
  { name: 'Eco Technique',   url: 'https://eco-technique.fr/',          status: 'refonte',      wip: true },
];

// Projets personnels : outils conçus et livrés de bout en bout, hors agence
export const personalProjects: Project[] = [
  {
    name: 'Ma Boucle',
    url: 'https://boucle.arnaudduthoit.fr/',
    desc: 'Course à pied · générateur de parcours + GPX',
  },
];

export interface Project {
  name: string;
  url?: string;
  preview?: string;
  /** Ligne courte sous le nom : secteur · nature de la mission */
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
    desc: 'Groupe coté · refonte technique & infra Azure',
  },
  {
    name: 'Europorte',
    featured: true,
    url: 'https://www.europorte.com/',
    preview: '/previews/Europorte.png',
    desc: 'Fret ferroviaire · site corporate, mise en production',
  },
  {
    name: 'TPS',
    featured: true,
    url: 'https://www.tolesperforees.fr/',
    preview: '/previews/TPS.png',
    desc: 'Tôlerie industrielle · site FR/EN/NL + calculateur sur mesure',
  },
  {
    name: 'Fossé SA',
    url: 'https://www.fosse-constructeurbois.fr/',
    preview: '/previews/Fosse SA.png',
    desc: 'Construction bois · refonte complète',
  },
  {
    name: 'Caisserie CBM',
    url: 'https://caisserie-cbm.fr/',
    preview: '/previews/CBM Emballage Industriel.png',
    desc: 'Emballage industriel · site, SEO & LinkedIn',
  },
  {
    name: 'Ets Copin',
    url: 'https://copin-chauffage.fr/',
    preview: '/previews/Ets Copin.png',
    desc: 'Chauffagiste · deux sites, deux secteurs',
    also: {
      name: 'Copin Valenciennes',
      url: 'https://copin-chauffage-valenciennes.fr/',
      preview: '/previews/Copin Valenciennes.png',
      desc: 'Même client · secteur de Valenciennes',
    },
  },
  {
    name: 'Hôtel Sagitta',
    url: 'https://hotelsagitta.ch/',
    preview: '/previews/Hotel Sagitta.png',
    desc: 'Hôtels 3★ à Genève (ReyGroup) · deux sites',
    also: {
      name: 'Hôtel Drake Longchamp',
      url: 'https://hdlge.ch/',
      preview: '/previews/Hotel Drake Longchamp.png',
      desc: 'Même groupe · second hôtel à Genève',
    },
  },
  {
    name: "Couverture de l'Helpe",
    url: 'https://couverture-helpe.fr/',
    preview: "/previews/Couverture de l'Helpe.png",
    desc: 'Artisan couvreur · site vitrine',
  },
  {
    name: 'Le Phoenix Dansant',
    url: 'https://lephoenixdansant.fr/',
    preview: '/previews/Le Phoenix Dansant.png',
    desc: 'Association de Qi Gong & Tai Chi · site one-page',
  },
  {
    name: 'Creux de Genthod',
    url: 'https://creuxdegenthod.com/',
    preview: '/previews/Creux de Genthod.png',
    desc: 'Restaurant au bord du Léman · site vitrine',
  },
  {
    name: 'Château la Marlière',
    url: 'https://chateaudelamarliere.com/',
    preview: '/previews/Chateau Marlière Fourmies.png',
    desc: 'Hôtel à Fourmies · site vitrine',
  },
  {
    name: 'Qavjar',
    url: 'https://qavjar.com/',
    preview: '/previews/Qavjar.png',
    desc: 'Caviar & vodka premium · site vitrine en anglais',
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
  { name: "Mas d'Hortense",  url: 'https://lemasdhortense-boutique.fr/', status: 'construction', wip: true },
  { name: 'Eco Technique',   url: 'https://eco-technique.fr/',          status: 'refonte',      wip: true },
];

// Projets personnels : outils conçus et livrés de bout en bout, hors agence
export const personalProjects: Project[] = [
  {
    name: 'Ma Boucle',
    url: 'https://github.com/ArnaudDuthoit/ma-boucle',
    desc: 'Générateur de boucles de course · 3 boucles notées sur 100, routes sûres, export GPX (Garmin, Strava), appli installable',
  },
];

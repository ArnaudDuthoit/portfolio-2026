export interface Project {
  name: string;
  url?: string;
  preview?: string;
  /** Ligne courte sous le nom : secteur · nature de la mission */
  desc?: string;
  wip?: boolean;
  /** Second site affiché sur la même ligne (ex. deux sites d'un même client) */
  also?: Project;
}

// Classés par importance (pas par date)
export const projects: Project[] = [
  {
    name: 'Getlink Group',
    url: 'https://www.getlinkgroup.com/',
    preview: '/previews/Getlink Group.png',
    desc: 'Groupe coté · refonte technique & infra Azure',
  },
  {
    name: 'Europorte',
    url: 'https://www.europorte.com/',
    preview: '/previews/Europorte.png',
    desc: 'Fret ferroviaire · site corporate, mise en production',
  },
  {
    name: 'TPS',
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
    },
  },
  {
    name: "Couverture de l'Helpe",
    url: 'https://couverture-helpe.fr/',
    preview: "/previews/Couverture de l'Helpe.png",
    desc: 'Artisan couvreur · site vitrine',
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
  { name: "Mas d'Hortense", wip: true },
  { name: 'Eco Technique', wip: true },
];

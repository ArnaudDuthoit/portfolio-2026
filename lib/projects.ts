export interface Project {
  name: string;
  url?: string;
  preview?: string;
  wip?: boolean;
}

export const projects: Project[] = [
  {
    name: 'Caisserie CBM',
    url: 'https://caisserie-cbm.fr/',
    preview: '/previews/CBM Emballage Industriel.png',
  },
  {
    name: 'Château la Marlière',
    url: 'https://chateaudelamarliere.com/',
    preview: '/previews/Chateau Marlière Fourmies.png',
  },
  {
    name: 'Ets Copin',
    url: 'https://copin-chauffage.fr/',
    preview: '/previews/Ets Copin.png',
  },
  {
    name: 'Creux de Genthod',
    url: 'https://creuxdegenthod.com/',
    preview: '/previews/Creux de Genthod.png',
  },
  {
    name: 'Qavjar',
    url: 'https://qavjar.com/',
    preview: '/previews/Qavjar.png',
  },
  {
    name: 'Sunset Fitness',
    url: 'https://sunsetfitness.fr/',
    preview: '/previews/Sunset Fitness.png',
  },
];

export const wipProjects: Project[] = [
  {
    name: 'Europorte',
    url: 'https://www.europorte.com/',
    wip: true,
  },
  {
    name: 'Fossé SA',
    url: 'https://www.fosse-constructeurbois.fr/',
    wip: true,
  },
  {
    name: 'Couverture de l\'Helpe',
    url: 'https://couverture-helpe.fr/',
    wip: true,
  },
];

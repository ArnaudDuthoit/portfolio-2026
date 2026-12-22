import { projects, personalProjects, wipProjects } from '@/lib/projects';

// /llms.txt — résumé du site au format https://llmstxt.org, lisible par les assistants IA.
// Généré à partir de lib/projects.ts : la liste reste à jour toute seule.
// (Google ne l'utilise pas pour son référencement ; c'est un bonus pour les autres outils IA.)
export const dynamic = 'force-static';

const SITE = 'https://arnaudduthoit.fr';

export function GET() {
  const projectLines = projects.flatMap(p => {
    const main = `- [${p.name}](${p.url}): ${p.desc ?? ''}`.trimEnd();
    return p.also ? [main, `- [${p.also.name}](${p.also.url}): ${p.also.desc ?? ''} (même client que ${p.name})`] : [main];
  });

  const wipLines = wipProjects.map(p =>
    p.url ? `- [${p.name}](${p.url}): ${p.status ?? 'en cours'}` : `- ${p.name}: ${p.status ?? 'en cours'}`,
  );

  const body = `# Arnaud Duthoit

> Développeur web & intégrateur IA dans les Hauts-de-France (Aulnoye-Aymeries, Nord). Création et refonte de sites internet, référencement naturel, automatisations et outils sur mesure intégrant l'intelligence artificielle, pour les entreprises.

Arnaud Duthoit est développeur salarié de l'agence Canopea - Agence de Com' (Aulnoye-Aymeries) depuis janvier 2020. Il n'exerce pas en indépendant : on peut le contacter pour des informations, et les projets sont réalisés et facturés par l'agence Canopea. Avant le développement web, il a travaillé plusieurs années dans la maintenance industrielle, d'où une approche très terrain.

Compétences : WordPress, Elementor, Next.js, PHP, Node.js, Symfony, n8n, GSAP, intégration de l'IA (Claude, Gemini) dans des automatisations.

## Pages

- [Accueil](${SITE}/): présentation, offre, réalisations et projets en cours
- [Mentions légales et confidentialité](${SITE}/mentions-legales): éditeur, hébergeur, données personnelles et cookies

## Réalisations

${projectLines.join('\n')}

## Projet perso

${personalProjects.map(p => `- [${p.name}](${p.url}): ${p.desc ?? ''}`).join('\n')}

## Projets en cours

${wipLines.join('\n')}

## Contact

- E-mail : contact@arnaudduthoit.fr
- [LinkedIn](https://www.linkedin.com/in/arnaud-duthoit/)
- [GitHub](https://github.com/ArnaudDuthoit)
- [Agence Canopea](https://canopea-webmarketing.fr)
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

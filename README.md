# arnaudduthoit.fr

Code source de mon portfolio en ligne : **[arnaudduthoit.fr](https://arnaudduthoit.fr)**.

Développeur web et intégrateur IA dans l'Avesnois. J'ai commencé dans la maintenance industrielle, et j'en ai gardé
une méthode : comprendre le processus métier d'abord, automatiser ensuite, et intégrer l'IA là où elle sert vraiment.

## Ce que montre le site

- **Projets phares** : Getlink Group, Europorte et TPS (site FR/EN/NL avec calculateur sur mesure).
- **Autres réalisations** : sites vitrines, refontes et SEO pour des entreprises, artisans, hôtels et associations.
- **En cours** : les chantiers du moment.
- **Projet perso** : [Ma Boucle](https://github.com/ArnaudDuthoit/ma-boucle), un générateur de boucles de course à pied.

## Organisation du dépôt

| Dossier | Contenu |
| --- | --- |
| `app/` | Pages du site (accueil, mentions légales, 404), sitemap, robots, `llms.txt` |
| `components/` | Blocs de la page : identité, projets, contact, bandeau de consentement |
| `lib/projects.ts` | La liste des projets, classés par importance |
| `deploiement/` | Mise en ligne automatique sur le VPS |

## Mise en ligne

Le site tourne dans un conteneur Docker sur un VPS, derrière Traefik. Un `git push` sur `master` suffit :
le VPS récupère le commit et reconstruit le site dans les minutes qui suivent. Si le build échoue,
l'ancienne version reste en ligne. Détails : [deploiement/DEPLOIEMENT.md](deploiement/DEPLOIEMENT.md).

Le développement se fait avec des assistants IA ; les fichiers `AGENTS.md` et `CLAUDE.md` leur donnent le contexte du projet.

## En local

```bash
npm install
npm run dev   # http://localhost:3000
```

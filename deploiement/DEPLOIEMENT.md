# Déploiement continu du portfolio (arnaudduthoit.fr)

Même principe que Ma Boucle : un cron sur le VPS regarde toutes les 5 minutes s'il y a un nouveau commit sur
`master`. Si oui, il le récupère et reconstruit **uniquement** le service `portfolio`. Il suffit donc de
`git push` depuis le PC : le site est à jour 5 à 10 minutes plus tard (le build Next.js prend quelques minutes).

Si le build échoue (erreur TypeScript par exemple), l'ancien conteneur continue de tourner : le site ne tombe pas,
l'erreur est notée dans le journal. Le script réessaie aux passages suivants (3 essais au total), puis attend le
commit suivant. Chaque build récupère la dernière image Node (`--pull`).

Installation existante (mars 2026) : code cloné dans `/root/portfolio-2026`, service `portfolio` dans
`/root/docker-compose.yml` (build `./portfolio-2026`, derrière Traefik). Rien de tout ça ne change.
Les scripts de mise à jour vont dans `/root/portfolio-maj` (hors du dépôt, comme pour Ma Boucle).

Toutes les commandes se lancent en root.

## 1. Vérifier que le VPS peut lire le dépôt
Le dépôt `ArnaudDuthoit/portfolio-2026` est **public** : le VPS le lit en HTTPS, sans clé ni mot de passe. Tester :
```bash
git -C /root/portfolio-2026 fetch origin master && git -C /root/portfolio-2026 status -sb | head -1
```
- **Ça répond sans erreur** : passer à l'étape 2. Si le VPS utilise déjà une clé de déploiement en lecture seule,
  elle continue de fonctionner : rien à changer.
- **Erreur ou demande d'identifiant** : remettre l'adresse publique, puis relancer le test :
  ```bash
  git -C /root/portfolio-2026 remote set-url origin https://github.com/ArnaudDuthoit/portfolio-2026.git
  ```

Le code du VPS ne doit pas avoir de modifications locales (sinon la mise à jour s'arrête) :
```bash
git -C /root/portfolio-2026 status --short     # doit être vide
```
S'il y en a (anciennes retouches faites à la main), les jeter : `git -C /root/portfolio-2026 checkout -- .`

## 2. Première mise à jour, à la main
```bash
git -C /root/portfolio-2026 merge --ff-only origin/master
cd /root && docker compose build --pull portfolio && docker compose up -d portfolio
```
Vérifier : `docker ps --format '{{.Names}}\t{{.Status}}' | grep -i portfolio` puis ouvrir https://arnaudduthoit.fr.

## 3. Installer la mise à jour automatique
```bash
mkdir -p /root/portfolio-maj
install -m 700 /root/portfolio-2026/deploiement/maj-auto.sh /root/portfolio-maj/maj-auto.sh
install -m 644 /root/portfolio-2026/deploiement/cron-portfolio /etc/cron.d/portfolio
```
Test immédiat : `/root/portfolio-maj/maj-auto.sh && echo ok` (le premier passage après une installation
reconstruit le site une fois ; ensuite il ne fait rien sans nouveau commit).

## Sécurité : dépôt public et déploiement automatique
Tout le monde peut lire le dépôt, mais seul un compte autorisé à écrire sur `master` peut déclencher une mise en
ligne. Une pull request ouverte par un inconnu ne déploie rien tant qu'elle n'est pas fusionnée.
- **Ne jamais écrire de secret dans le dépôt** (mot de passe, clé, jeton, fichier `.env`), ce guide compris :
  l'historique Git est public lui aussi. Un secret publié par erreur doit être changé, pas seulement effacé.
- **Protéger le compte GitHub** : garder la double authentification active. Un accès volé suffirait à modifier le site.
- **Protéger `master`** : dépôt → Settings → Rules → Rulesets → New branch ruleset, cible `master`, statut Active,
  avec seulement « Restrict deletions » et « Block force pushes ». Les `git push` normaux et le déploiement
  automatique continuent de fonctionner. Un push forcé, lui, bloquerait la mise à jour (`git merge --ff-only`).

## Au quotidien
- **Déployer** : `git push` depuis le PC. C'est tout.
- **Journal** : `tail -20 /root/portfolio-maj/maj.log` (seules les mises à jour et les erreurs y sont notées).
- **Forcer sans attendre** : `/root/portfolio-maj/maj-auto.sh`
- **Relancer après 3 échecs** (panne réseau par exemple) : `rm /root/portfolio-maj/.essais`
- **Arrêter le déploiement automatique** : `rm /etc/cron.d/portfolio`
- Après une modification de `maj-auto.sh` ou `cron-portfolio` dans le dépôt, refaire les deux `install` de
  l'étape 3 (les scripts sont copiés hors du dépôt).
- Ne pas modifier les fichiers de `/root/portfolio-2026` sur le VPS : la mise à jour (`git merge --ff-only`)
  s'arrêterait (erreur notée dans le journal).
- Après chaque build réussi, le script lance `docker image prune -f`, qui supprime les images Docker sans nom
  (l'ancienne image du portfolio, et celles d'autres projets dans le même cas). Les images en service ne sont
  jamais touchées.

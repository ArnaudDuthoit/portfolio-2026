# Déploiement continu du portfolio (arnaudduthoit.fr)

Même principe que Ma Boucle : un cron sur le VPS regarde toutes les 5 minutes s'il y a un nouveau commit sur
`master`. Si oui, il le récupère et reconstruit **uniquement** le service `portfolio`. Il suffit donc de
`git push` depuis le PC : le site est à jour 5 à 10 minutes plus tard (le build Next.js prend quelques minutes).

Si le build échoue (erreur TypeScript par exemple), l'ancien conteneur continue de tourner : le site ne tombe pas,
l'erreur est notée dans le journal.

Installation existante (mars 2026) : code cloné dans `/root/portfolio-2026`, service `portfolio` dans
`/root/docker-compose.yml` (build `./portfolio-2026`, derrière Traefik). Rien de tout ça ne change.
Les scripts de mise à jour vont dans `/root/portfolio-maj` (hors du dépôt, comme pour Ma Boucle).

Toutes les commandes se lancent en root.

## 1. Vérifier que le VPS peut lire le dépôt
Le dépôt `ArnaudDuthoit/portfolio-2026` est **privé**. Tester :
```bash
git -C /root/portfolio-2026 fetch origin master && git -C /root/portfolio-2026 status -sb | head -1
```
- **Ça répond sans erreur** (et sans demander de mot de passe) : passer à l'étape 2.
- **« Repository not found » ou demande d'identifiant** : donner au VPS une clé en lecture seule, comme pour
  Ma Boucle :
  ```bash
  ssh-keygen -t ed25519 -N "" -C "vps portfolio (lecture seule)" -f /root/.ssh/portfolio-deploy
  cat /root/.ssh/portfolio-deploy.pub
  ```
  Ajouter cette clé publique dans GitHub : dépôt `portfolio-2026` → Settings → Deploy keys → Add deploy key,
  **sans** cocher « Allow write access ». Puis :
  ```bash
  git -C /root/portfolio-2026 remote set-url origin git@github.com:ArnaudDuthoit/portfolio-2026.git
  git -C /root/portfolio-2026 config core.sshCommand "ssh -i /root/.ssh/portfolio-deploy -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new"
  git -C /root/portfolio-2026 fetch origin master
  ```

Le code du VPS ne doit pas avoir de modifications locales (sinon la mise à jour s'arrête) :
```bash
git -C /root/portfolio-2026 status --short     # doit être vide
```
S'il y en a (anciennes retouches faites à la main), les jeter : `git -C /root/portfolio-2026 checkout -- .`

## 2. Première mise à jour, à la main
```bash
git -C /root/portfolio-2026 merge --ff-only origin/master
cd /root && docker compose up -d --build portfolio
```
Vérifier : `docker ps --format '{{.Names}}\t{{.Status}}' | grep -i portfolio` puis ouvrir https://arnaudduthoit.fr.

## 3. Installer la mise à jour automatique
```bash
mkdir -p /root/portfolio-maj
install -m 700 /root/portfolio-2026/deploiement/maj-auto.sh /root/portfolio-maj/maj-auto.sh
install -m 644 /root/portfolio-2026/deploiement/cron-portfolio /etc/cron.d/portfolio
```
Test immédiat (ne fait rien s'il n'y a pas de nouveau commit) : `/root/portfolio-maj/maj-auto.sh && echo ok`

## Au quotidien
- **Déployer** : `git push` depuis le PC. C'est tout.
- **Journal** : `tail -20 /root/portfolio-maj/maj.log` (seules les mises à jour et les erreurs y sont notées).
- **Forcer sans attendre** : `/root/portfolio-maj/maj-auto.sh`
- **Arrêter le déploiement automatique** : `rm /etc/cron.d/portfolio`
- Après une modification de `maj-auto.sh` ou `cron-portfolio` dans le dépôt, refaire les deux `install` de
  l'étape 3 (les scripts sont copiés hors du dépôt).
- Ne pas modifier les fichiers de `/root/portfolio-2026` sur le VPS : la mise à jour (`git merge --ff-only`)
  s'arrêterait (erreur notée dans le journal).
- Après chaque build réussi, le script lance `docker image prune -f`, qui supprime les images Docker sans nom
  (l'ancienne image du portfolio, et celles d'autres projets dans le même cas). Les images en service ne sont
  jamais touchées.

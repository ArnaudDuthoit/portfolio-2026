#!/bin/sh
# Déploiement continu du portfolio (lancé par /etc/cron.d/portfolio).
# S'il y a un nouveau commit sur GitHub (branche master), le récupère et reconstruit
# UNIQUEMENT le service portfolio. Sinon, ne fait rien.
# Si le build échoue, l'ancien conteneur continue de tourner (compose ne le remplace qu'après un build réussi).
# Journal : /root/portfolio-maj/maj.log
set -u
BASE=/root/portfolio-maj
LOG=$BASE/maj.log
CODE=/root/portfolio-2026
BRANCHE=master
exec 9>"$BASE/.maj.lock"
flock -n 9 || exit 0   # une seule exécution à la fois (un build peut durer plusieurs minutes)

log() { echo "$(date '+%F %T') $*" >> "$LOG"; }

if ! git -C "$CODE" fetch -q origin "$BRANCHE" 2>>"$LOG"; then
  log "ÉCHEC git fetch"; exit 1
fi
AVANT=$(git -C "$CODE" rev-parse HEAD)
APRES=$(git -C "$CODE" rev-parse "origin/$BRANCHE")
[ "$AVANT" = "$APRES" ] && exit 0

log "Nouveau code : ${AVANT%${AVANT#???????}} -> ${APRES%${APRES#???????}} ($(git -C "$CODE" log -1 --format=%s "origin/$BRANCHE"))"
if ! git -C "$CODE" merge -q --ff-only "origin/$BRANCHE" >>"$LOG" 2>&1; then
  log "ÉCHEC git merge (modifs locales ?) : rien n'est redéployé"; exit 1
fi
if (cd /root && docker compose up -d --build portfolio) >>"$LOG" 2>&1; then
  log "OK : portfolio reconstruit et relancé"
  docker image prune -f >/dev/null 2>&1   # supprime l'ancienne image devenue orpheline (~200 Mo à chaque build)
else
  log "ÉCHEC docker compose : le site tourne toujours sur l'ancienne version, voir ci-dessus"; exit 1
fi

# Garde le journal court
tail -n 1000 "$LOG" > "$LOG.tmp" && mv "$LOG.tmp" "$LOG"

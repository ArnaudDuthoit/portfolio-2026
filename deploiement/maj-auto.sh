#!/bin/sh
# Déploiement continu du portfolio (lancé par /etc/cron.d/portfolio).
# S'il y a un nouveau commit sur GitHub (branche master), le récupère et reconstruit
# UNIQUEMENT le service portfolio, avec la dernière image Node. Sinon, ne fait rien.
# Un build raté est retenté aux passages suivants (3 essais au total par commit).
# Si le build échoue, l'ancien conteneur continue de tourner (compose ne le remplace qu'après un build réussi).
# Journal : /root/portfolio-maj/maj.log
set -u
BASE=/root/portfolio-maj
LOG=$BASE/maj.log
CODE=/root/portfolio-2026
BRANCHE=master
exec 9>"$BASE/.maj.lock"
flock -n 9 || exit 0   # une seule exécution à la fois (un build peut durer plusieurs minutes)

DEPLOYE=$BASE/.deploye   # dernier commit mis en ligne avec succès
ESSAIS=$BASE/.essais     # "commit nombre" des builds ratés

# printf et non echo : les « \n » d'un titre de commit restent du texte
log() { printf '%s\n' "$(date '+%F %T') $*" >> "$LOG"; }

if ! git -C "$CODE" fetch -q origin "$BRANCHE" 2>>"$LOG"; then
  log "ÉCHEC git fetch"; exit 1
fi
APRES=$(git -C "$CODE" rev-parse "origin/$BRANCHE")
[ "$APRES" = "$(cat "$DEPLOYE" 2>/dev/null)" ] && exit 0

COMMIT_ESSAYE= N=0
[ -f "$ESSAIS" ] && read -r COMMIT_ESSAYE N < "$ESSAIS"
[ "$COMMIT_ESSAYE" = "$APRES" ] || N=0
[ "$N" -ge 3 ] && exit 0   # déjà 3 échecs sur ce commit : on attend le suivant

AVANT=$(cat "$DEPLOYE" 2>/dev/null || git -C "$CODE" rev-parse HEAD)
# Le titre vient de l'extérieur : on retire les caractères de contrôle avant de l'écrire dans le journal
SUJET=$(git -C "$CODE" log -1 --format=%s "origin/$BRANCHE" | tr -d '[:cntrl:]')
log "Nouveau code : ${AVANT%${AVANT#???????}} -> ${APRES%${APRES#???????}} ($SUJET)"
if ! git -C "$CODE" merge -q --ff-only "origin/$BRANCHE" >>"$LOG" 2>&1; then
  log "ÉCHEC git merge (modifs locales ?) : rien n'est redéployé"; exit 1
fi
if (cd /root && docker compose build --pull portfolio && docker compose up -d portfolio) >>"$LOG" 2>&1; then
  printf '%s\n' "$APRES" > "$DEPLOYE"
  rm -f "$ESSAIS"
  log "OK : portfolio reconstruit et relancé"
  docker image prune -f >/dev/null 2>&1   # supprime l'ancienne image devenue orpheline (~200 Mo à chaque build)
else
  N=$((N + 1))
  printf '%s %s\n' "$APRES" "$N" > "$ESSAIS"
  log "ÉCHEC docker compose (essai $N/3) : le site tourne toujours sur l'ancienne version, voir ci-dessus"; exit 1
fi

# Garde le journal court
tail -n 1000 "$LOG" > "$LOG.tmp" && mv "$LOG.tmp" "$LOG"

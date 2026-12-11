#!/bin/sh
set -u

BRANCH="${GIT_BRANCH:-main}"
INTERVAL="${SYNC_INTERVAL:-60}"
DEPLOYED_FILE="/tmp/rd-conecta-deployed-commit"

git config --global --add safe.directory /app
export GIT_SSH_COMMAND="ssh -i /root/.ssh/id_ed25519 -o UserKnownHostsFile=/root/.ssh/known_hosts -o IdentitiesOnly=yes"

while true; do
  echo "[$(date -Iseconds)] Buscando cambios en origin/${BRANCH}..."

  if git fetch origin "${BRANCH}"; then
    TARGET_COMMIT="$(git rev-parse "origin/${BRANCH}")"
    CURRENT_COMMIT="$(git rev-parse HEAD)"
    DEPLOYED_COMMIT="$(cat "${DEPLOYED_FILE}" 2>/dev/null || true)"

    if [ "${CURRENT_COMMIT}" != "${TARGET_COMMIT}" ]; then
      echo "Actualizando el checkout a ${TARGET_COMMIT}"
      git reset --hard "${TARGET_COMMIT}"
    fi

    if [ "${DEPLOYED_COMMIT}" != "${TARGET_COMMIT}" ]; then
      echo "Reconstruyendo y desplegando la aplicación..."
      if docker compose -p rd-conecta --env-file /app/env.production -f /app/docker-compose.yml up -d --build app; then
        printf '%s' "${TARGET_COMMIT}" > "${DEPLOYED_FILE}"
      else
        echo "Falló el despliegue; se volverá a intentar en ${INTERVAL}s." >&2
      fi
    else
      echo "La aplicación ya está en el commit ${TARGET_COMMIT}."
    fi
  else
    echo "Falló git fetch; se volverá a intentar en ${INTERVAL}s." >&2
  fi

  sleep "${INTERVAL}"
done

#!/usr/bin/env bash
# Rolls the docs service on prod to one image tag. Runs ON the prod server, handed over by
# server-access after Jörg's approval button (deploy/README.md):
#   ssh verifleet-prod-hetzner "DOCS_SHA=<full sha> bash -s" < <id>-prod-deploy-docs.sh
# Rollback: the same call with the previous SHA (printed as "vorher").
# Touches only the docs service: sets DOCS_IMAGE_TAG in .env, pulls, restarts, checks /_health.
# A red health check switches back to the previous tag and exits 1.
set -euo pipefail

: "${DOCS_SHA:?DOCS_SHA required}"
[ "${#DOCS_SHA}" -eq 40 ] || { echo "🔴 DOCS_SHA must be the full 40-character SHA" >&2; exit 1; }
IMAGE=ghcr.io/verifleet/verifleet-docs
cd /root/server_hosting_stack

grep -q 'verifleet-docs:\${DOCS_IMAGE_TAG' docker-compose.yml \
  || { echo "🔴 docker-compose.yml does not take the docs tag from DOCS_IMAGE_TAG" >&2; exit 1; }

set_tag() {
  if grep -q '^DOCS_IMAGE_TAG=' .env; then
    sed -i "s/^DOCS_IMAGE_TAG=.*/DOCS_IMAGE_TAG=$1/" .env
  else
    echo "DOCS_IMAGE_TAG=$1" >> .env
  fi
}

healthy() {
  for _ in $(seq 1 10); do
    docker compose exec -T docs wget -q -O /dev/null http://127.0.0.1/_health && return 0
    sleep 3
  done
  return 1
}

PREV=$(docker compose ps -q docs | xargs -r docker inspect --format '{{.Config.Image}}' 2>/dev/null || true)
echo "vorher: ${PREV:-<keins>}"

IMAGE_REF="$IMAGE:$DOCS_SHA" ./ghcr-login.sh
docker pull -q "$IMAGE:$DOCS_SHA"
docker logout ghcr.io >/dev/null 2>&1 && echo "ghcr: abgemeldet"

set_tag "$DOCS_SHA"
docker compose up -d docs 2>&1 | tail -2

if healthy; then
  echo "laufend: $(docker compose ps -q docs | xargs docker inspect --format '{{.Config.Image}}')"
  echo "==> docs deployed, /_health ok"
  exit 0
fi

echo "🔴 /_health failed — back to ${PREV:-<keins>}" >&2
if [ -n "${PREV:-}" ]; then
  set_tag "${PREV##*:}"
  docker compose up -d docs 2>&1 | tail -2
  healthy && echo "rollback ok: ${PREV}" || echo "🔴 rollback health check failed too" >&2
fi
exit 1

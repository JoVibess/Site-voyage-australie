#!/bin/sh
set -eu
: "${DATABASE_URL:?DATABASE_URL is required}"
: "${PAYLOAD_SECRET:?PAYLOAD_SECRET is required}"
: "${SITE_URL:?SITE_URL is required}"
test -w "${MEDIA_DIR:-/app/media}" || { echo 'Le volume média doit être accessible en écriture à UID/GID 1000.' >&2; exit 1; }
node --import tsx scripts/migrate-production.ts
exec node server.js

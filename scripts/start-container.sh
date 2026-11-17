#!/bin/sh
set -eu
: "${DATABASE_URL:?DATABASE_URL is required}"
: "${PAYLOAD_SECRET:?PAYLOAD_SECRET is required}"
: "${SITE_URL:?SITE_URL is required}"
node node_modules/payload/bin.js migrate
exec node server.js

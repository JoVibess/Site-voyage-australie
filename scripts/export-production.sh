#!/bin/sh
# Read-only export of local editorial data. No production connection is used.
set -eu
umask 077
root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$root"
destination="${1:-backups/production-$(date +%Y%m%d-%H%M%S)}"
mkdir -p "$(dirname -- "$destination")"
mkdir "$destination"
# Keep the target's migration ledger. Development schema pushes are NOT migrations.
docker compose exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom --data-only --no-owner --no-acl --exclude-table="public.payload_migrations*" --exclude-table="public.payload_locked_documents*"' > "$destination/content.dump"
tar -czf "$destination/media.tar.gz" -C media .
git rev-parse HEAD > "$destination/source-commit.txt"
printf '%s\n' 'Export terminé : données éditoriales et médias dans' "$destination"

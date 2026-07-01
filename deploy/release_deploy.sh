#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Usage: $0 <release_id>" >&2
  exit 1
fi

RELEASE_ID="$1"
BASE_DIR="/var/www/zuopinji-frontend"
RELEASES_DIR="$BASE_DIR/releases"
RELEASE_DIR="$RELEASES_DIR/$RELEASE_ID"
ARCHIVE="/tmp/zuopinji-frontend-${RELEASE_ID}.tar.gz"
CURRENT_LINK="$BASE_DIR/current"
APP_PORT="${APP_PORT:-3000}"

mkdir -p "$RELEASES_DIR"
rm -rf "$RELEASE_DIR"
mkdir -p "$RELEASE_DIR"

tar -xzf "$ARCHIVE" -C "$RELEASE_DIR"

cd "$RELEASE_DIR"
npm ci
NODE_ENV=production npm run build
npm prune --omit=dev

ln -sfn "$RELEASE_DIR" "$CURRENT_LINK"

pm2 delete zuopinji-frontend >/dev/null 2>&1 || true
pm2 start npm \
  --name zuopinji-frontend \
  --cwd "$CURRENT_LINK" \
  --env production \
  -- \
  start -- -p "$APP_PORT"
pm2 save >/dev/null

for attempt in $(seq 1 15); do
  if curl -fsI --max-time 5 "http://127.0.0.1:${APP_PORT}" >/dev/null; then
    break
  fi
  if [[ "$attempt" -eq 15 ]]; then
    echo "Health check failed after 15 attempts" >&2
    exit 1
  fi
  sleep 2
done

CURRENT_RELEASE="$(readlink -f "$CURRENT_LINK")"
for release_path in "$RELEASES_DIR"/*; do
  if [[ -d "$release_path" && "$release_path" != "$CURRENT_RELEASE" ]]; then
    rm -rf "$release_path"
  fi
done

rm -f /tmp/zuopinji-frontend-*.tar.gz

echo "release=$RELEASE_ID"
echo "current=$CURRENT_RELEASE"
echo "node_env=production"

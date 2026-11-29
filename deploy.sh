#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/home/tu_usuario_cpanel/amec_core"
PUBLIC_DIR="/home/tu_usuario_cpanel/public_html"
PHP_BIN="/usr/local/bin/php"

cd "$APP_DIR"

$PHP_BIN artisan down --retry=60
$PHP_BIN artisan optimize:clear
$PHP_BIN artisan config:cache
$PHP_BIN artisan route:cache
$PHP_BIN artisan view:cache
$PHP_BIN artisan storage:link

mkdir -p "$APP_DIR/storage/app/public"
ln -sfn "$APP_DIR/storage/app/public" "$PUBLIC_DIR/storage"

$PHP_BIN artisan migrate --force
$PHP_BIN artisan up

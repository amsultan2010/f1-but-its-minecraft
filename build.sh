#!/usr/bin/env bash
# Builds the playable game into docs/ (served statically on Vercel or GitHub Pages).
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p docs

ESBUILD="./node_modules/.bin/esbuild"
if [ ! -x "$ESBUILD" ]; then
  ESBUILD="npx --yes esbuild"
fi

$ESBUILD src/js/main.js --bundle --format=esm --minify --external:three --external:'three/addons/*' --loader:.json=json --outfile=docs/main.js --log-level=warning
$ESBUILD src/js/tileworker.js --bundle --format=iife --minify --loader:.json=json --outfile=docs/tileworker.js --log-level=warning
cp src/atlas.png src/thumbs.png src/favicon.svg src/favicon.png src/apple-touch-icon.png src/og-image.png docs/
sed -e 's#__THREE__#https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js#' -e 's#__ADDONS__#https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/#' src/index.html > docs/index.html
echo "built docs/"

#!/usr/bin/env bash
# Builds the playable game into docs/ (served statically on Vercel or GitHub Pages).
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p docs

ESBUILD="./node_modules/.bin/esbuild"
if [ ! -x "$ESBUILD" ]; then
  ESBUILD="npx --yes esbuild"
fi

$ESBUILD src/js/main.js --bundle --format=esm --minify --define:process.env.NODE_ENV='"production"' --external:three --external:'three/addons/*' --loader:.json=json --outfile=docs/main.js --log-level=warning
$ESBUILD src/js/tileworker.js --bundle --format=iife --minify --define:process.env.NODE_ENV='"production"' --loader:.json=json --outfile=docs/tileworker.js --log-level=warning
cp src/atlas.png src/thumbs.png src/favicon.svg src/favicon.png src/apple-touch-icon.png src/og-image.png docs/

# Content-hash query strings bust any stale browser/CDN caches (including prior immutable .js caches)
WORKER_HASH=$(node -e "const c=require('crypto'),f=require('fs');console.log(c.createHash('sha256').update(f.readFileSync('docs/tileworker.js')).digest('hex').slice(0,8))")
node -e "const f=require('fs');let s=f.readFileSync('docs/main.js','utf8');s=s.replace(/(['\"])tileworker\.js\1/g,'\$1tileworker.js?v=${WORKER_HASH}\$1');f.writeFileSync('docs/main.js',s);"
MAIN_HASH=$(node -e "const c=require('crypto'),f=require('fs');console.log(c.createHash('sha256').update(f.readFileSync('docs/main.js')).digest('hex').slice(0,8))")
ICON_HASH=$(node -e "const c=require('crypto'),f=require('fs'),h=c.createHash('sha256');for(const p of ['docs/favicon.svg','docs/favicon.png','docs/apple-touch-icon.png'])h.update(f.readFileSync(p));console.log(h.digest('hex').slice(0,8))")
OG_HASH=$(node -e "const c=require('crypto'),f=require('fs');console.log(c.createHash('sha256').update(f.readFileSync('docs/og-image.png')).digest('hex').slice(0,8))")

sed \
  -e 's#__THREE__#https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js#' \
  -e 's#__ADDONS__#https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/#' \
  -e "s#src=\"./main.js\"#src=\"./main.js?v=${MAIN_HASH}\"#" \
  -e "s#href=\"./favicon.svg\"#href=\"./favicon.svg?v=${ICON_HASH}\"#" \
  -e "s#href=\"./favicon.png\"#href=\"./favicon.png?v=${ICON_HASH}\"#" \
  -e "s#href=\"./apple-touch-icon.png\"#href=\"./apple-touch-icon.png?v=${ICON_HASH}\"#" \
  -e "s#content=\"./og-image.png\"#content=\"./og-image.png?v=${OG_HASH}\"#" \
  -e "s#content=\"https://f1butitsminecraft.vercel.app/og-image.png\"#content=\"https://f1butitsminecraft.vercel.app/og-image.png?v=${OG_HASH}\"#" \
  src/index.html > docs/index.html
echo "built docs/ (main=${MAIN_HASH}, worker=${WORKER_HASH}, icons=${ICON_HASH}, og=${OG_HASH})"

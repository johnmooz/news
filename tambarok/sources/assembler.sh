#!/bin/bash
# Assemble sources/js dans jeu/jeu.js. Il faut Node : npm i three@0.160.1 esbuild, dans sources/. « node outils/formes.mjs » (ECH=.5 pour le casque) refait les sculptures.
set -e;cd "$(dirname "$0")";npx esbuild js/main.js --bundle --minify --target=es2021,safari15 --charset=utf8 --log-level=warning --outfile=../jeu/jeu.js;ls -la ../jeu/jeu.js

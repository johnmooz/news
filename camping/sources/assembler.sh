#!/bin/bash
# Assemble sources/js en un seul fichier jeu/jeu.js. Il faut Node (npx esbuild).
set -e;cd "$(dirname "$0")"
${ESBUILD:-npx -y esbuild} js/main.js --bundle --minify --target=es2021,safari15 --charset=utf8 --alias:three=./js/three.module.min.js --log-level=warning --outfile=../jeu/jeu.js;ls -la ../jeu/jeu.js

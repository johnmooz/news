#!/bin/bash
cd /home/claude/lvo;mkdir -p build;cp data/ville8.bin build/ville.bin;mkdir -p build/ecran;cp ecran/*.webp build/ecran/ 2>/dev/null;cp src/page.html build/index.html;npx esbuild src/main.js --bundle --minify --target=chrome120 --outfile=build/jeu.js --log-level=warning
sed 's#<script src="jeu.js">#<script>window.__test=1</script><script src="jeu.js">#' build/index.html>build/t.html

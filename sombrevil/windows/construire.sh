#!/bin/sh
# Construit SombrEvil_Windows.zip (Go et Node installés). Depuis n'importe où : sh windows/construire.sh
set -e
cd "$(dirname "$0")"; (cd .. && node outils/construire.mjs); rm -rf jeu sortie; mkdir -p jeu sortie/SombrEvil
cp -r ../jeu/. jeu/; python3 icone.py
GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -trimpath -ldflags "-s -w -H=windowsgui" -o sortie/SombrEvil/SombrEvil.exe .
cp LISEZ-MOI.txt sortie/SombrEvil/; rm -f ../SombrEvil_Windows.zip
(cd sortie && zip -qr ../../SombrEvil_Windows.zip SombrEvil); rm -rf jeu sortie ressources_windows_amd64.syso; ls -la ../SombrEvil_Windows.zip

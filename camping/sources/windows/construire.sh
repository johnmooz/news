#!/bin/bash
# Fabrique Jojo_Camping_Windows.zip. Il faut Go et x86_64-w64-mingw32-windres (paquet binutils-mingw-w64-x86-64).
set -e
ICI="$(cd "$(dirname "$0")"&&pwd)";D="$ICI/../..";T=$(mktemp -d);S="$T/Jojo Camping";mkdir "$S" "$T/w"
cp "$ICI"/{*.go,go.mod,app.*,icone.ico} "$T/w/";cp -r "$D/jeu" "$T/w/jeu";rm -f "$T/w/jeu/sw.js"
cp "$D/../scores.js" "$D/../quitter-vr.js" "$T/w/jeu/";sed -i 's#\.\./\.\./scores\.js#scores.js#;s#\.\./\.\./quitter-vr\.js#quitter-vr.js#' "$T/w/jeu/index.html"
cd "$T/w";x86_64-w64-mingw32-windres --preprocessor=gcc --preprocessor-arg=-E --preprocessor-arg=-xc --preprocessor-arg=-DRC_INVOKED app.rc -O coff -o app_windows_amd64.syso
GOOS=windows GOARCH=amd64 CGO_ENABLED=0 "${GO:-/usr/local/go/bin/go}" build -trimpath -ldflags "-H windowsgui -s -w" -o "$S/Jojo Camping.exe" .
sed 's/$/\r/' "$ICI/LISEZ-MOI.txt">"$S/LISEZ-MOI.txt";rm -f "$D/Jojo_Camping_Windows.zip";cd "$T";python3 -c "import shutil;shutil.make_archive('z','zip','.','Jojo Camping')";mv z.zip "$D/Jojo_Camping_Windows.zip";ls -la "$D/Jojo_Camping_Windows.zip" "$S"

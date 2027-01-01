#!/bin/bash
# Fabrique Jojo_Camping_Android.apk et Jojo_Camping_Quest.apk. Usage : construire-apk.sh CLE.jks MOT_DE_PASSE.txt
# Paquets Ubuntu : aapt dalvik-exchange zipalign apksigner libandroid-23-java et un JDK. La clé ne va jamais dans le dépôt.
set -e
CLE=$(realpath "$1");MDP=$(realpath "$2");ICI="$(cd "$(dirname "$0")"&&pwd)";D="$ICI/..";JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
un(){ local T=$(mktemp -d);mkdir -p "$T/c" "$T/a" "$T/res/mipmap-xxxhdpi";cp "$ICI/icone.png" "$T/res/mipmap-xxxhdpi/icone.png";cp -r "$D/jeu" "$T/a/jeu";rm -f "$T/a/jeu/sw.js"
 cp "$D/../scores.js" "$D/../quitter-vr.js" "$T/a/jeu/";sed -i 's#\.\./\.\./scores\.js#scores.js#;s#\.\./\.\./quitter-vr\.js#quitter-vr.js#' "$T/a/jeu/index.html"
 javac -nowarn -source 8 -target 8 -bootclasspath $JAR -d "$T/c" $(find "$ICI/$1/java" -name '*.java') 2>&1|grep -v "warning\|Picked up\|^Note"||true
 (cd "$T/c"&&dalvik-exchange --dex --min-sdk-version=24 --output="$T/classes.dex" .);[ -s "$T/classes.dex" ]
 aapt package -f -0 "" -M "$ICI/$1/AndroidManifest.xml" -S "$T/res" -A "$T/a" -I $JAR -F "$T/brut.apk";(cd "$T"&&aapt add brut.apk classes.dex>/dev/null);zipalign -f 4 "$T/brut.apk" "$T/aligne.apk"
 apksigner sign --ks "$CLE" --ks-pass "file:$MDP" --v4-signing-enabled false --out "$D/$2" "$T/aligne.apk";apksigner verify --min-sdk-version 24 "$D/$2"&&ls -la "$D/$2"; }
un android Jojo_Camping_Android.apk
un quest Jojo_Camping_Quest.apk

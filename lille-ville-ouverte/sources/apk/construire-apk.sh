#!/bin/bash
# Fabrique Lille_Ville_Ouverte_Quest.apk à partir du jeu web. Outils : aapt, dalvik-exchange, zipalign, apksigner, libandroid-23-java, un JDK.
set -e
cd "$(dirname "$0")";JEU="${1:-../build}";JAR=/usr/lib/android-sdk/platforms/android-23/android.jar;CLE="${CLE:-/home/claude/cle-lille.jks}";SO="${SO:-/tmp/apk}"
rm -rf "$SO";mkdir -p "$SO/classes" "$SO/assets/jeu/ecran"
cp "$JEU/index.html" "$JEU/jeu.js" "$JEU/ville.bin" "$SO/assets/jeu/";cp "$JEU"/ecran/*.webp "$SO/assets/jeu/ecran/"
javac -nowarn -source 8 -target 8 -bootclasspath $JAR -d "$SO/classes" java/fr/lvo/lille/*.java 2>&1 | grep -v "warning\|JAVA_TOOL" || true
(cd "$SO/classes"&&dalvik-exchange --dex --min-sdk-version=24 --output="$SO/classes.dex" .)
aapt package -f -0 "" -M AndroidManifest.xml -S res -A "$SO/assets" -I $JAR -F "$SO/brut.apk"
(cd "$SO"&&aapt add brut.apk classes.dex>/dev/null);zipalign -f 4 "$SO/brut.apk" "$SO/aligne.apk"
[ -f "$CLE" ]||keytool -genkeypair -keystore "$CLE" -storepass lille-ville -keypass lille-ville -alias lille -keyalg RSA -keysize 2048 -validity 12000 -dname "CN=Lille Ville Ouverte"
apksigner sign --ks "$CLE" --ks-pass pass:lille-ville --out "$SO/Lille_Ville_Ouverte_Quest.apk" "$SO/aligne.apk"
apksigner verify --print-certs --min-sdk-version 24 "$SO/Lille_Ville_Ouverte_Quest.apk"|head -2;ls -la "$SO/Lille_Ville_Ouverte_Quest.apk"

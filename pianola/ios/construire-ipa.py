#!/usr/bin/env python3
"""Fabrique l'IPA de Pianola (iPhone et iPad), sous Linux, Windows ou Mac : python3 ios/construire-ipa.py

Programme : programme-ios, compilé une fois depuis Application.swift sur un Mac avec Xcode :
  xcrun -sdk iphoneos swiftc -O -parse-as-library -target arm64-apple-ios16.4 Application.swift -o programme-ios
Il ne change pas quand les pages changent : il suffit alors d'augmenter "version" dans app.json et de relancer ce script.
L'IPA n'est pas signé : Sideloadly ou AltStore le signe à l'installation avec l'identifiant Apple de la personne.
"""
import io, json, os, plistlib, sys, zipfile
from PIL import Image
ici = os.path.dirname(os.path.abspath(__file__)); A = json.load(open(os.path.join(ici, "app.json"), encoding="utf-8"))
simulateur = len(sys.argv) > 1  # essai : programme du simulateur, puis dossier .app à créer
programme = sys.argv[1] if simulateur else os.path.join(ici, "programme-ios")
F = {"jeu/" + n: open(os.path.join(ici, "..", "jeu", n), "rb").read() for n in ("index.html", "app.js", "mains.js", "facile.js", "niveau.js", "images.js", "portraits.js", "midi.js", "repertoire.js", "morceaux.js", "sons.js", "licences.txt")}
im = Image.open(os.path.join(ici, "..", A["icone"])).convert("RGB")
for nom, t in (("Icone60x60@2x", 120), ("Icone60x60@3x", 180), ("Icone76x76@2x~ipad", 152), ("Icone83.5x83.5@2x~ipad", 167)):
    b = io.BytesIO(); im.resize((t, t), Image.LANCZOS).save(b, "PNG"); F[nom + ".png"] = b.getvalue()
sens = ["UIInterfaceOrientationPortrait", "UIInterfaceOrientationLandscapeRight", "UIInterfaceOrientationLandscapeLeft"]; v = A["version"]
F["Info.plist"] = plistlib.dumps({
    "CFBundleIdentifier": A["id"], "CFBundleName": A["nom"], "CFBundleDisplayName": A["nom"], "CFBundleExecutable": "Programme", "CFBundlePackageType": "APPL",
    "CFBundleInfoDictionaryVersion": "6.0", "CFBundleShortVersionString": v, "CFBundleVersion": v, "CFBundleDevelopmentRegion": "fr", "LSRequiresIPhoneOS": True,
    "MinimumOSVersion": "16.4", "UIDeviceFamily": [1, 2], "CFBundleSupportedPlatforms": ["iPhoneSimulator" if simulateur else "iPhoneOS"], "DTPlatformName": "iphonesimulator" if simulateur else "iphoneos",
    "UIRequiredDeviceCapabilities": ["arm64"], "UILaunchScreen": {}, "UIRequiresFullScreen": True, "UIStatusBarStyle": "UIStatusBarStyleLightContent", "UIViewControllerBasedStatusBarAppearance": True,
    "UISupportedInterfaceOrientations": sens, "UISupportedInterfaceOrientations~ipad": sens + ["UIInterfaceOrientationPortraitUpsideDown"],
    "UIApplicationSceneManifest": {"UIApplicationSupportsMultipleScenes": False, "UISceneConfigurations": {}},
    "CFBundleIcons": {"CFBundlePrimaryIcon": {"CFBundleIconFiles": ["Icone60x60"], "UIPrerenderedIcon": True}},
    "CFBundleIcons~ipad": {"CFBundlePrimaryIcon": {"CFBundleIconFiles": ["Icone60x60", "Icone76x76", "Icone83.5x83.5"], "UIPrerenderedIcon": True}},
    "ITSAppUsesNonExemptEncryption": False,
    "JeuCouleur": A["couleur"], "JeuSite": A["site"], **({"UIBackgroundModes": ["audio"]} if simulateur else {})})
F["PkgInfo"] = b"APPL????"; F["Programme"] = open(programme, "rb").read()
if simulateur:
    for n, d in F.items():
        p = os.path.join(sys.argv[2], n); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "wb").write(d)
    os.chmod(os.path.join(sys.argv[2], "Programme"), 0o755)
else:
    sortie = os.path.join(ici, "..", A["fichier"])
    with zipfile.ZipFile(sortie, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for n in sorted(F):
            i = zipfile.ZipInfo("Payload/Jeu.app/" + n, (2026, 1, 1, 0, 0, 0)); i.create_system = 3; i.compress_type = zipfile.ZIP_DEFLATED
            i.external_attr = (0o100755 if n == "Programme" else 0o100644) << 16; z.writestr(i, F[n])
    print(os.path.basename(sortie), round(os.path.getsize(sortie) / 1e6, 1), "Mo")

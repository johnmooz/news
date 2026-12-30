# BomberGirl

Jeu de bombes de 1 à 4 joueuses, en 2D ou en 3D. Page de présentation avec tous les liens : https://johnmooz.github.io/news/bombergirl/

| Version | Fichier ou adresse |
|---|---|
| Navigateur | https://johnmooz.github.io/news/bombergirl/jeu/ |
| iPhone, iPad, Android | https://johnmooz.github.io/news/bombergirl/jeu/installer.html |
| Android (APK) | `BomberGirl_Android.apk` |
| Casque Quest | `BomberGirl_Quest.apk` |
| PC Windows | `BomberGirl_Windows.zip` |
| iPhone (IPA non signé) | `BomberGirl_iPhone.ipa` |

## Modes

- Mode Histoire : 5 mondes (Prairie Pétillante, Désert des Dunes Dorées, Banquise Givrée, Bois Lugubre, Volcan Grondefeu), 3 niveaux et un gardien chacun, 3 à 9 vies, histoire au début de chaque monde
- Bataille locale (1 à 4 joueuses, ordinateurs), bataille en ligne par code, options (graphismes, vue, son, VR)

## Fichiers

- `index.html` : page de présentation ; `captures/` : ses images
- `jeu/` : le jeu, en un seul fichier `index.html`, sans étape de construction. `lib/` contient three.js r128 et ses effets (`three-extras.js` : lueur, lissage, blocs arrondis), PeerJS et les polices, pour jouer sans internet ; `sw.js` garde le jeu sur l'appareil.
- `sources/` : applications. Après un changement dans `jeu/`, relancer `sources/windows/construire.sh` et `sources/construire-apk.sh CLE MOT_DE_PASSE`, et augmenter `versionCode` dans les deux `AndroidManifest.xml`. La clé de signature n'est pas dans le dépôt : sans elle, une mise à jour ne s'installe pas par-dessus l'ancienne version.
- `ios/` : `python3 ios/construire-ipa.py` fabrique `BomberGirl_iPhone.ipa` (augmenter `version` dans `ios/app.json` avant). `ios/programme-ios` est le même petit programme que pour Jojo's Kart.

Graphismes : réglage « Graphismes 3D » (Légers, Haute, Ultra). Les applications Windows et Android démarrent en 3D ; Windows en Ultra.

three.js et PeerJS (licence MIT), polices Fredoka et Press Start 2P (licence OFL).

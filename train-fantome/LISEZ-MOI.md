# Train fantôme

Page de présentation avec tous les liens : https://johnmooz.github.io/news/train-fantome/

| Version | Fichier ou adresse |
|---|---|
| Navigateur, iPhone, casque (sans installer) | https://johnmooz.github.io/news/train-fantome/jeu/ |
| Android (APK) | `Train_Fantome_Android.apk` |
| Casque Quest | `Train_Fantome_Quest.apk` |

- Le code du jeu est `train-fantome.html`, à la racine du dépôt (c'est aussi l'ancienne adresse du jeu, toujours valable).
- `jeu/` : le jeu tel qu'il est servi sur cette page et dans les applications, avec three.js (r160) et PeerJS en local (`sw.js` = jeu sans internet sur le web).
  Après un changement de `train-fantome.html`, relancer `python3 train-fantome/sources/preparer-jeu.py` depuis la racine du dépôt.
- `captures/` : images de la page, prises dans le vrai jeu.
- `sources/` : applications (Java, manifestes, icône). Après un changement dans `jeu/`, relancer `sources/construire-apk.sh CLE.jks MOT_DE_PASSE.txt` et augmenter `versionCode` dans les deux `AndroidManifest.xml`.
  La clé de signature n'est pas dans le dépôt : sans elle, une mise à jour ne s'installe pas par-dessus l'ancienne version.
- L'application Quest sert le jeu au navigateur du casque sur localhost:8641 ; l'application Android l'affiche dans une WebView plein écran.
- Les applications utilisent `../quitter-vr.js`, copié dans le jeu au moment de la construction.

three.js et PeerJS (licence MIT), police Nunito (licence OFL).

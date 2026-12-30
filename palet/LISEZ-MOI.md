# Palet au bord

Page de présentation avec tous les liens : https://johnmooz.github.io/news/palet/

| Version | Fichier ou adresse |
|---|---|
| Navigateur, iPhone, casque (sans installer) | https://johnmooz.github.io/news/palet/jeu/ |
| Android (APK) | `Palet_Android.apk` |
| Casque Quest | `Palet_Quest.apk` |
| PC Windows | `Palet_Windows.zip` |

- Le code du jeu est `palet.html`, à la racine du dépôt (c'est aussi l'ancienne adresse du jeu, toujours valable).
- `jeu/` : le jeu tel qu'il est servi sur cette page et dans les applications, avec three.js, PeerJS et les polices en local (`sw.js` = jeu sans internet sur le web).
  Après un changement de `palet.html`, relancer `python3 palet/sources/preparer-jeu.py` depuis la racine du dépôt.
- `captures/` : images et bande-annonce de la page.
- `sources/` : applications. Après un changement dans `jeu/`, relancer `sources/windows/construire.sh` et `sources/construire-apk.sh CLE.jks MOT_DE_PASSE.txt`, et augmenter `versionCode` dans les deux `AndroidManifest.xml`.
  La clé de signature n'est pas dans le dépôt : sans elle, une mise à jour ne s'installe pas par-dessus l'ancienne version.
- Les applications utilisent `../scores.js` (records en ligne) et `../quitter-vr.js`, copiés dans le jeu au moment de la construction.
- Ports locaux : Windows 127.0.0.1:47851, Quest localhost:8632 (à autoriser dans ALLOWED_ORIGINS du Worker records-jeux pour enregistrer les records depuis ces applications).

three.js et PeerJS (licence MIT), polices Baloo 2 et Nunito (licence OFL).

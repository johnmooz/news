# Pianola

Apprendre le piano : les notes tombent sur les touches et la musique attend celles de l'élève. Page de présentation : https://johnmooz.github.io/news/pianola/

| Version | Fichier ou adresse |
|---|---|
| Web | https://johnmooz.github.io/news/pianola/jeu/ |
| Android | `Pianola_Android.apk` |
| iPhone, iPad (IPA non signé) | `Pianola_iPhone.ipa` |
| Casque Quest, réalité augmentée | `Pianola_Quest.apk`, ou la version web dans le navigateur du casque |

## Fichiers

- `index.html`, `captures/` : page de présentation
- `jeu/` : l'application. `app.js` (moteur et interface), `midi.js` (lecture des fichiers MIDI), `ra.js` (réalité augmentée, avec `lib/three.min.js`), `repertoire.js` (liste, licences), `morceaux.js` (MIDI compressés), `sons.js` (piano), `licences.txt`
- `sources/` : applications Android et Quest. Après un changement dans `jeu/`, augmenter `versionCode` dans les deux `AndroidManifest.xml` puis lancer `sources/construire-apk.sh CLE.jks MOT_DE_PASSE.txt`. La clé n'est pas dans le dépôt : sans elle, une mise à jour ne s'installe pas par-dessus l'ancienne.
- `ios/` : augmenter `version` dans `ios/app.json`, puis `python3 ios/construire-ipa.py`

## Crédits

- Partitions : Mutopia Project, domaine public, CC BY ou CC BY-SA (voir `repertoire.js`). Converties en MIDI, mains séparées.
- Musiques de jeux libres : OpenMSX pour OpenTTD (GPL 2), Freedoom (BSD), EasyRPG RTP et Tanner Helland (CC BY 4.0), Fredrik Johansson (CC BY-SA 4.0), réduites pour piano.
- Son : Salamander Grand Piano V3, Alexander Holm, CC BY 3.0, raccourci et passé en mono.
- three.js (MIT)

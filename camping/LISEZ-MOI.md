# Jojo Camping

Jeu de gestion de camping en 3D. Page de présentation : https://johnmooz.github.io/news/camping/

| Version | Fichier ou adresse |
|---|---|
| Navigateur, iPhone, casque | https://johnmooz.github.io/news/camping/jeu/ |
| PC Windows | `Jojo_Camping_Windows.zip` |
| Android | `Jojo_Camping_Android.apk` |
| Casque Quest | `Jojo_Camping_Quest.apk` |
| iPhone (IPA non signé) | `Jojo_Camping_iPhone.ipa` |

## Modifier le jeu

- Le code est dans `sources/js/` : `camp.js` (réservations, prix, équipe, année), `catalogue.js` et `modeles.js` (tout ce qui se construit), `missions.js`, `evenements.js`, `vie.js` (vacanciers, voitures), `terrain.js` (sites, ciel), `ui.js`, `main.js` (vue, commandes), `vr.js`, `son.js`.
- Après un changement : `sources/assembler.sh` refait `jeu/jeu.js`. Augmenter le numéro dans `jeu/sw.js`.
- Applications : `sources/windows/construire.sh`, `sources/construire-apk.sh CLE.jks MOT_DE_PASSE.txt` et `python3 ios/construire-ipa.py`, en augmentant `versionCode` dans les deux `AndroidManifest.xml` et `version` dans `ios/app.json`. La clé de signature n'est pas dans le dépôt : sans elle, une mise à jour ne s'installe pas par-dessus l'ancienne version.
- Ports locaux : Windows 127.0.0.1:47862, Quest localhost:8664 (à ajouter dans ALLOWED_ORIGINS du Worker records-jeux pour enregistrer les records depuis ces applications).

three.js (licence MIT), polices Baloo 2 et Nunito (licence OFL).

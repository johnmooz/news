# Tambarok, le tambour des mondes

Jeu de plateau original en 3D et en VR, de 1 à 6 joueurs. Page : https://johnmooz.github.io/news/tambarok/

| Version | Fichier ou adresse |
|---|---|
| Navigateur, iPhone, casque | https://johnmooz.github.io/news/tambarok/jeu/ |
| Casque Quest | `Tambarok_Quest.apk` |
| Android | `Tambarok_Android.apk` |

## Modifier le jeu

- `sources/js/` : `main.js` (règles, menus), `epreuves.js` (les dix épreuves), `mondes.js` (décors), `piece.js` (pavillon, tambour, pions, dé), `moteur.js` (rendu, mains, casque), `reseau.js`, `son.js` (musique et bruitages synthétisés), `matieres.js`, `modeles.js`.
- `sources/outils/formes.mjs` sculpte les animaux et les pions.
- Après un changement : `sources/assembler.sh`, puis augmenter le numéro dans `jeu/sw.js`.
- Applications : `sources/construire-apk.sh CLE.jks MOT_DE_PASSE.txt`, en augmentant `versionCode` dans les deux `AndroidManifest.xml`. La clé n'est pas dans le dépôt : sans elle, une mise à jour ne s'installe pas par-dessus l'ancienne version.
- Port local du casque : localhost:8671 (à ajouter dans ALLOWED_ORIGINS du Worker records-jeux pour enregistrer les records depuis l'application).

three.js et PeerJS (licence MIT), polices Caprasimo et Bricolage Grotesque (licence OFL).

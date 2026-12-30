# Athlétisme HD

Page de présentation avec tous les liens : https://johnmooz.github.io/news/athletisme/

| Version | Fichier ou adresse |
|---|---|
| Navigateur, iPhone | https://johnmooz.github.io/news/athletisme/jeu/ |
| Android (APK) | `Athletisme_Android.apk` |
| Casque Quest | `Athletisme_Quest.apk` |
| PC Windows | `Athletisme_Windows.zip` |

- `jeu/` : le jeu tel qu'il est joué (`jeu.js` est le code assemblé, three.js et PeerJS compris ; `sw.js` = jeu sans internet sur le web).
- `captures/` : images et bande-annonce de la page.
- `sources/jeu-source.js` : le code lisible du jeu. Pour le rassembler dans `jeu/jeu.js` : `npm i three@0.160.0 esbuild` puis `npx esbuild sources/jeu-source.js --bundle --format=iife --minify --outfile=jeu/jeu.js`.
- `sources/` : applications. Après un changement dans `jeu/`, relancer `sources/windows/construire.sh` et `sources/construire-apk.sh CLE.jks MOT_DE_PASSE.txt`, et augmenter `versionCode` dans les deux `AndroidManifest.xml`. La clé de signature n'est pas dans le dépôt : sans elle, une mise à jour ne s'installe pas par-dessus l'ancienne version.
- Les applications utilisent `../scores.js` (records du monde), copié dans le jeu au moment de la construction.
- Ports locaux : Windows 127.0.0.1:47836, Quest localhost:8631 (à autoriser dans ALLOWED_ORIGINS du Worker records-jeux pour enregistrer les records depuis ces applications).

three.js et PeerJS (licence MIT), polices Lilita One et Fredoka (licence OFL).

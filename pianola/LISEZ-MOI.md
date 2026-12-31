# Pianola

Logiciel de piano : répertoire MIDI par thème, notes qui tombent sur un piano virtuel, mode Pratique, import de fichiers, piano numérique en USB (Chrome, sur Android ou ordinateur).

- `index.html`, `app.js`, `midi.js` : l'application et le lecteur MIDI
- `repertoire.js` : liste des morceaux (titre, auteur, thèmes, niveau, licence, édition)
- `morceaux.js` : les fichiers MIDI compressés
- `sons.js` : le son du piano

## Application iPhone

`Pianola_iPhone.ipa` lit le piano en USB (Safari et Chrome sur iPhone ne le peuvent pas). Elle n'est pas signée : l'installer avec Sideloadly ou AltStore depuis un ordinateur.
Pour la refaire : augmenter `version` dans `ios/app.json`, puis `python3 ios/construire-ipa.py`.

## Crédits

- Partitions : [Mutopia Project](https://www.mutopiaproject.org), domaine public, CC BY ou CC BY-SA selon les morceaux (voir `repertoire.js`). Modifications : conversion en MIDI et séparation des mains.
- Son : Salamander Grand Piano V3, Alexander Holm, CC BY 3.0, échantillons raccourcis et passés en mono.

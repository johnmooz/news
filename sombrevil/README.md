# SombrEvil

Jeu d'horreur à la troisième personne pour PC Windows, niveau par niveau. Page : https://johnmooz.github.io/news/sombrevil/

| Dossier | Rôle |
| --- | --- |
| `SombrEvil_Windows.zip` | le jeu à télécharger |
| `jeu/` | le jeu assemblé (jouable dans un navigateur) |
| `src/` | le code : `main.js` (boucle, héros, sauvegardes), `niveau1.js` (rues, objets, zombies), `cine.js` (cinématiques), `rendu.js` (image), `matieres.js`, `archi.js`, `corps.js` (animations), `zombies.js`, `effets.js`, `sons.js`, `entree.js` (clavier, manette), `ui.js` |
| `outils/` | fabrication des personnages, véhicules et armes ; `robot.mjs` + `partie.mjs` jouent le niveau entier pour le vérifier |
| `windows/` | le programme Windows |

Après un changement dans `src/` : `npm install`, puis `sh windows/construire.sh` (Go nécessaire).

Ajouter un niveau : écrire `src/niveau2.js` sur le modèle de `niveau1.js` (il renvoie décor, collisions, lampes, objets, zombies et portes), puis l'enchaîner dans la fonction `fin` de `main.js`.

Image : instancing, textures PBR, reflets au sol, lumière volumétrique avec ombres, bloom, ombrage de contact, flou de profondeur, étalonnage réglable.

Ressources libres : textures Poly Haven et ambientCG (CC0), corps et vêtements MakeHuman (CC0), sons d'armes Free Firearm Sound Library et pas Fantozzi (CC0), three.js (MIT), polices Cinzel et Alegreya Sans (OFL). Véhicules repris de Lille Ville Ouverte, armes de Brèche.

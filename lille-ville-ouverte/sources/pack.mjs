import fs from'fs';import{execFileSync as x}from'child_process';import*as PE from'pe-library';import*as RE from'resedit';
const D='/tmp/pq/Lille Ville Ouverte',N='Lille Ville Ouverte';fs.rmSync('/tmp/pq',{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});x('python3',['-c',`import zipfile;zipfile.ZipFile('/tmp/el.zip').extractall(${JSON.stringify(D)})`]);
for(const f of fs.readdirSync(D+'/locales'))if(!['fr.pak','en-US.pak'].includes(f))fs.unlinkSync(D+'/locales/'+f);
fs.rmSync(D+'/resources/default_app.asar',{force:true});const A=D+'/resources/app';fs.cpSync('exe',A,{recursive:true});fs.rmSync(A+'/icone.png',{force:true});fs.mkdirSync(A+'/jeu');for(const f of['index.html','jeu.js','ville.bin'])fs.copyFileSync('build/'+f,A+'/jeu/'+f);fs.cpSync('build/ecran',A+'/jeu/ecran',{recursive:true});
const e=PE.NtExecutable.from(fs.readFileSync(D+'/electron.exe')),r=PE.NtExecutableResource.from(e),ic=RE.Data.IconFile.from(fs.readFileSync('exe/icone.ico'));
for(const g of RE.Resource.IconGroupEntry.fromEntries(r.entries))RE.Resource.IconGroupEntry.replaceIconsForResource(r.entries,g.id,g.lang,ic.icons.map(i=>i.data));
const v=RE.Resource.VersionInfo.fromEntries(r.entries)[0];v.setFileVersion(9,0,0,0);v.setProductVersion(9,0,0,0);for(const l of v.getAllLanguagesForStringValues())v.setStringValues(l,{ProductName:N,FileDescription:N,CompanyName:'',InternalName:N,OriginalFilename:N+'.exe'});v.outputToResourceEntries(r.entries);r.outputResource(e);fs.writeFileSync(`${D}/${N}.exe`,Buffer.from(e.generate()));fs.unlinkSync(D+'/electron.exe');
fs.writeFileSync(D+'/LISEZ-MOI.txt','\ufeff'+`LILLE VILLE OUVERTE

Pour jouer : double-clique sur "Lille Ville Ouverte.exe" (garde tous les fichiers dans ce dossier).
Si Windows affiche "Windows a protégé votre ordinateur" : clique sur "Informations complémentaires", puis "Exécuter quand même". Le jeu n'est pas signé, c'est normal.

Commandes (clavier français)
  ZQSD ou flèches : marcher / conduire    Souris : regarder
  F : monter / descendre                  E : entrer, parler, acheter, mission
  Maj : courir                            Espace : sauter / frein à main
  Clic gauche : frapper ou tirer          Clic droit : viser
  Molette ou 1 à 5 : arme                 R : recharger
  A / W : changer de radio                H : klaxon      V : vue intérieure
  L : sirène (police, secours)            M : carte et GPS
  C : taper un code secret                Espace / Maj : monter / descendre en vol
  F5 : sauvegarde rapide                  F11 : plein écran
  Échap : menu, sauvegarder, restaurer    Manette type Xbox reconnue

Les sauvegardes sont dans Documents\\Lille Ville Ouverte.
Si le jeu n'est pas fluide : Options, Qualité des graphismes, Moyenne ou Basse.

Jeu original. Rues, ponts, relief, contours et hauteurs des bâtiments viennent des données de l'IGN, à l'échelle 1:1. La couleur des toits vient de la photo aérienne de l'IGN. Les façades ordinaires sont générées ; les principaux monuments sont modélisés à la main, simplifiés, en regardant de vraies photos. Quelques lieux portent leur vrai nom, écrit sans logo ; leurs intérieurs sont reconstitués, pas relevés. Le jeu n'est lié à aucun d'eux. Les autres commerces, les véhicules, les personnages et les bandes sont inventés.

Nouveautés de la version 9
  Codes secrets. Clavier : C pendant le jeu, puis le mot. Manette : LB et RB maintenus, puis la suite.
    BOLIDE       ↑ ↑ → → A   Voiture de sport
    LIANE        ← → ← → A   Bus classique
    ACCORDEON    ← → ← → B   Bus accordéon
    HORSGABARIT  ↓ ↓ ← → X   Convoi exceptionnel
    ROUTIER      ↓ ↓ ← → A   Camion avec sa remorque
    MOUSSAILLON  ↓ ← ↓ → A   Vedette rapide, posée sur l'eau la plus proche
    BATELIER     ↓ ← ↓ → B   Péniche, posée sur le canal le plus proche
    GLISSE       → ↓ → ↓ A   Overboard
    FUSEE        ↑ ↑ ↑ ↓ B   Jetpack (refais le code pour l'enlever)
    MOULINETTE   ↑ ↓ ↑ ↓ Y   Hélicoptère
    COUCOU       ↑ → ↑ → A   Avion à hélice
    MURDUSON     ↑ → ↑ → B   Avion à réaction
    MASTOC       ← ← ↓ ↓ B   Char d'assaut
    DRACHE       ↓ ↓ ↓ X     Change la météo : averse ou soleil
    MINUIT       ← → ↓ Y     Change l'heure : jour ou nuit
    ZOUP         ↑ ← ↓ → Y   Téléportation : choisis l'endroit sur le plan
    PETARD       A → A → X   Pistolet et 60 balles
    RAFALE       A → A → B   Mitraillette et 240 balles
    LONGUEVUE    A → A → Y   Fusil à lunette et 30 balles
    VITAMINE     X ← X → A   Santé et protection au maximum
    INCOGNITO    X ← X → B   La police t'oublie
  Hélicoptère : Espace monte, Maj descend. Avions : Z pour les gaz, Espace pour lever le nez une fois lancé.
  Char : la tourelle suit le regard, clic gauche pour tirer. F en vol : tu sautes en parachute.
  Péniches et vedettes : F depuis le quai ou depuis l'eau, F près de la rive pour débarquer.
  Métro : marche sous le panneau de ta ligne et de ta direction. Aux stations à deux lignes, chaque quai a son passage.
  37 hauts bâtiments : entre par la porte « Terrasse, ascenseur », puis E devant l'ascenseur.

Nouveautés de la version 8
  Carte agrandie : Lambersart, La Madeleine, Saint-André, Marquette et Wambrechies. Molette pour dézoomer sur la carte (M).
  Euralille, Lillenium, supermarchés, piscines (Espace près du bord pour sortir de l'eau) et marché de Wazemmes (7 h à 16 h).
  Nouvelle partie : crée ton personnage. En cours de partie : Échap puis « Mon personnage ».
  Voiture fermée : F casse la vitre, puis le moteur met quelques secondes à démarrer.
  Police ou ambulance : monte à bord puis E pour prendre une mission. L pour la sirène.
  Métro : deux quais, un par direction, indiqués au bout du hall. E pour parler aux gens.
  Le convoi exceptionnel et la voiture de course sont rares : cherche-les dans la circulation.

Nouveautés de la version 7
  Corrigé : pluie dans les bâtiments, écran noir en passant une porte, tirs et coups sans effet.
  Échap puis « Me débloquer » te remet dans la rue la plus proche si jamais tu es coincé.
  Nouvelle partie : clique sur le plan pour choisir ton point de départ.
  Vélos en libre-service (F), Maj pour sprinter, H pour la sonnette. 33 stations, signe vélo sur la mini-carte.
  Métro : hall avec escalators, puis les quais. Les stations sont annoncées par la voix française de Windows ;
  sans voix française installée (Paramètres, Heure et langue, Voix), tu verras seulement le texte.
  73 entrées secondaires et une flèche verte vers la sortie. Escalators aux gares Flandres et Europe.
  Boulevard Vauban, rue Colbert, rue du Port et Université catholique repris d'après photos.
  Bruit de moteur propre à chaque véhicule. Options, « Voitures dans les rues » : Peu, Normal ou Beaucoup.

Nouveautés de la version 6
  Palais de justice : salle des pas perdus et salle d'audience. Trois commissariats dans la carte, avec bureaux,
  quatre cellules et une cellule de dégrisement. Si la police t'arrête, tu te réveilles en garde à vue.
  Lieux de culte où entrer : Saint-Maurice, cathédrale de la Treille, douze autres églises, temple protestant, synagogue.
  Hôpitaux (polyclinique de la Louvière, CHU Les Bateliers) : soins, radio et IRM (E dans chaque salle).
  Musées : Palais des Beaux-Arts, Hospice Comtesse, histoire naturelle, maison natale de Charles de Gaulle.
  Hors de la carte : parc Barbieux (reste dans le tram depuis Romarin), Lille-Sud avec l'hôtel de police et la Grande
  mosquée (métro 2, sortie Porte d'Arras), CHU (métro 1, sorties CHU).

Nouveautés de la version 5
  Métro 1 et 2 : entre dans une station (E), attends la rame, monte à pied, descends à la station voulue.
  E sur le quai change de direction, ou de ligne aux gares. Ligne 2 en viaduc à l'est de la carte.
  Bus : E à un arrêt des Lianes 1 et 5, puis E au prochain arrêt pour descendre. Tram à la station Romarin.
  Gares Lille-Flandres et Lille-Europe à visiter, avec des trains ouverts.
  Panneaux de sens unique et de sens interdit, placés d'après les sens de circulation de l'IGN.
  Citadelle : parcours sportif de dix agrès (E, puis Espace en rythme). 300 euros si tu les fais tous.
  La carte (M) montre les lignes. L'emplacement exact des agrès et une partie des tracés sont reconstitués.

Nouveautés de la version 4
  Grand'Place refaite d'après photos : Voix du Nord, Furet du Nord, grande roue de 47 m à sa place.
  Lieux où entrer (E devant la porte) : Furet du Nord, galerie de la Grand'Place, Opéra, Apple Store,
  commerces de la rue Colbert, Université catholique (hôtel académique, chapelle, amphi, atrium,
  bibliothèque, facultés), maison tropicale du zoo.
  Esplanade : la foire et le cirque, un jour sur deux (réglable dans Options). On monte dans les manèges (E),
  on visite le train fantôme, le palais des glaces et la boîte à rire, on conduit les auto-tamponneuses (F).
  Zoo avec animaux, barques électriques sur la Deûle (F depuis le quai).
  Tes anciennes sauvegardes fonctionnent.

Données cartographiques : IGN, BD TOPO, RGE ALTI et BD ORTHO, Licence Ouverte Etalab 2.0.
`.replace(/\n/g,'\r\n'));

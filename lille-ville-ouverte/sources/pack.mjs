import fs from'fs';import{execFileSync as x}from'child_process';import*as PE from'pe-library';import*as RE from'resedit';
const D='/tmp/pq/Lille Ville Ouverte',N='Lille Ville Ouverte';fs.rmSync('/tmp/pq',{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});x('python3',['-c',`import zipfile;zipfile.ZipFile('/tmp/el.zip').extractall(${JSON.stringify(D)})`]);
for(const f of fs.readdirSync(D+'/locales'))if(!['fr.pak','en-US.pak'].includes(f))fs.unlinkSync(D+'/locales/'+f);
fs.rmSync(D+'/resources/default_app.asar',{force:true});const A=D+'/resources/app';fs.cpSync('exe',A,{recursive:true});fs.rmSync(A+'/icone.png',{force:true});fs.mkdirSync(A+'/jeu');for(const f of['index.html','jeu.js','ville.bin'])fs.copyFileSync('build/'+f,A+'/jeu/'+f);
const e=PE.NtExecutable.from(fs.readFileSync(D+'/electron.exe')),r=PE.NtExecutableResource.from(e),ic=RE.Data.IconFile.from(fs.readFileSync('exe/icone.ico'));
for(const g of RE.Resource.IconGroupEntry.fromEntries(r.entries))RE.Resource.IconGroupEntry.replaceIconsForResource(r.entries,g.id,g.lang,ic.icons.map(i=>i.data));
const v=RE.Resource.VersionInfo.fromEntries(r.entries)[0];v.setFileVersion(2,0,0,0);v.setProductVersion(2,0,0,0);for(const l of v.getAllLanguagesForStringValues())v.setStringValues(l,{ProductName:N,FileDescription:N,CompanyName:'',InternalName:N,OriginalFilename:N+'.exe'});v.outputToResourceEntries(r.entries);r.outputResource(e);fs.writeFileSync(`${D}/${N}.exe`,Buffer.from(e.generate()));fs.unlinkSync(D+'/electron.exe');
fs.writeFileSync(D+'/LISEZ-MOI.txt','\ufeff'+`LILLE VILLE OUVERTE

Pour jouer : double-clique sur "Lille Ville Ouverte.exe" (garde tous les fichiers dans ce dossier).
Si Windows affiche "Windows a protégé votre ordinateur" : clique sur "Informations complémentaires", puis "Exécuter quand même". Le jeu n'est pas signé, c'est normal.

Commandes (clavier français)
  ZQSD ou flèches : marcher / conduire    Souris : regarder
  F : monter / descendre                  E : action (mission, frites, garage, boutique)
  Maj : courir                            Espace : sauter / frein à main
  Clic gauche : frapper ou tirer          Clic droit : viser
  Molette ou 1 à 4 : arme                 R : recharger
  A / W : changer de radio                H : klaxon      V : vue intérieure
  L : sirène (police, secours)            M : carte et GPS
  F5 : sauvegarde rapide                  F11 : plein écran
  Échap : menu, sauvegarder, restaurer    Manette type Xbox reconnue

Les sauvegardes sont dans Documents\\Lille Ville Ouverte.
Si le jeu n'est pas fluide : Options, Qualité des graphismes, Moyenne ou Basse.

Jeu original. Rues, ponts, relief, contours et hauteurs des bâtiments viennent des données de l'IGN, à l'échelle 1:1. Les façades sont générées et les monuments modélisés à la main, simplifiés. Commerces, véhicules, personnages et bandes sont inventés.

Version 2 : nouvelle carte. Tes sauvegardes de la version 1 fonctionnent : tu reprends au point le plus proche.

Données cartographiques : IGN, BD TOPO et RGE ALTI, Licence Ouverte Etalab 2.0.
`.replace(/\n/g,'\r\n'));

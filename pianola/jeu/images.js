// Vignettes à côté des morceaux : portrait ancien du compositeur, image choisie par la personne, ou dessin original selon le titre et le thème.
const IMAGES=(()=>{
/* dessins 48×48 : A = couleur claire, B = seconde couleur, C = fond foncé */
const D={
note:'<path fill="A" d="M19 12l16-3v21a5.5 4.5 0 11-3-4V16l-10 2v15a5.5 4.5 0 11-3-4z"/>',
clavier:'<path fill="A" d="M9 14h30v21H9z"/><path stroke="C" stroke-width="1.5" d="M15 14v21M21 14v21M27 14v21M33 14v21"/><path fill="C" d="M13 14h4v12h-4zM19 14h4v12h-4zM31 14h4v12h-4z"/>',
chateau:'<path fill="A" d="M9 39V17h4v3h3v-3h4v7h8v-7h4v3h3v-3h4v22H28v-7a4 4 0 00-8 0v7z"/><path fill="B" d="M14 17V8l7 3-7 3zM34 17V8l7 3-7 3z"/>',
epee:'<path fill="A" d="M35 8l5-1-1 5-18 19-4-4z"/><path fill="B" d="M12 24l12 12-3 2-4-4-5 6-4-4 6-5-4-4z"/>',
bouclier:'<path fill="A" d="M24 7l14 5c0 14-4 23-14 29C14 35 10 26 10 12z"/><path fill="B" d="M24 12v23c-6-5-9-11-9-20z"/>',
foret:'<path fill="A" d="M16 8l9 14h-5l7 11H18v7h-4v-7H5l7-11H7z"/><path fill="B" d="M34 14l7 11h-4l6 9h-7v6h-4v-6h-4l3-4-4-6 3-5z"/>',
montagne:'<path fill="B" d="M3 38l14-22 9 14 4-6 15 14z"/><path fill="A" d="M17 16l5 8-3 2-3-3-3 3-1-2zM30 24l4 4-4 1-2-2z"/>',
vague:'<path fill="none" stroke="A" stroke-width="3.5" stroke-linecap="round" d="M6 19c5-6 9-6 12 0s7 6 12 0 9-6 12 0M6 35c5-6 9-6 12 0s7 6 12 0 9-6 12 0"/><path fill="none" stroke="B" stroke-width="3.5" stroke-linecap="round" d="M6 27c5-6 9-6 12 0s7 6 12 0 9-6 12 0"/>',
bateau:'<path fill="A" d="M5 28h38l-5 9H11z"/><path fill="B" d="M11 21h25v6H11zM15 11h4v9h-4zM22 11h4v9h-4zM29 11h4v9h-4z"/><path stroke="A" stroke-width="2" d="M4 41h40"/>',
voilier:'<path fill="A" d="M8 32h32l-6 8H14z"/><path fill="B" d="M23 7v22H11z"/><path fill="A" d="M26 12l11 17H26z"/>',
planete:'<circle cx="24" cy="24" r="10" fill="A"/><ellipse cx="24" cy="24" rx="19" ry="5.5" fill="none" stroke="B" stroke-width="2.5" transform="rotate(-20 24 24)"/><circle cx="9" cy="11" r="1.5" fill="A"/><circle cx="39" cy="37" r="1.5" fill="A"/>',
fusee:'<path fill="A" d="M24 5c7 6 8 15 6 25H18c-2-10-1-19 6-25z"/><circle cx="24" cy="18" r="3.5" fill="C"/><path fill="B" d="M17 22l-6 9 7-1zM31 22l6 9-7-1zM20 32h8l-4 10z"/>',
etoile:'<path fill="A" d="M24 7l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>',
etoiles:'<path fill="A" d="M17 11l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/><path fill="B" d="M36 6l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5zM35 28l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z"/>',
lune:'<path fill="A" d="M31 8a17 17 0 1 0 0 32 20 20 0 0 1 0-32z"/><circle cx="35" cy="17" r="1.7" fill="B"/><circle cx="39" cy="26" r="1.3" fill="B"/>',
soleil:'<circle cx="24" cy="24" r="8.5" fill="A"/><path stroke="B" stroke-width="3" stroke-linecap="round" d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l4 4M33 33l4 4M11 37l4-4M33 15l4-4"/>',
savane:'<circle cx="24" cy="25" r="13" fill="B"/><path fill="C" d="M3 34h42v9H3z"/><path fill="C" d="M23 35l1-12-9-5c6-5 17-6 22 0l-10 5 1 12z"/>',
nuage:'<path fill="A" d="M14 34a8 8 0 010-16 11 11 0 0121-1 8.5 8.5 0 01-1 17z"/><path stroke="B" stroke-width="2.5" stroke-linecap="round" d="M16 39h9M29 39h5"/>',
pluie:'<path fill="A" d="M14 27a7 7 0 010-14 10 10 0 0119-1 7.5 7.5 0 01-1 15z"/><path stroke="B" stroke-width="3" stroke-linecap="round" d="M16 32l-2 6M24 32l-2 6M32 32l-2 6"/>',
vent:'<path fill="none" stroke="A" stroke-width="3.5" stroke-linecap="round" d="M7 20h21a5 5 0 10-5-5M7 27h29a5 5 0 11-5 5"/><path stroke="B" stroke-width="3.5" stroke-linecap="round" d="M7 34h14"/>',
feuille:'<path fill="A" d="M39 8C18 8 9 17 10 31c14 3 27-3 29-23z"/><path fill="none" stroke="C" stroke-width="2" d="M7 41c5-12 13-19 24-25"/>',
fleur:'<g fill="A"><circle cx="24" cy="13" r="6"/><circle cx="34" cy="20" r="6"/><circle cx="30" cy="32" r="6"/><circle cx="18" cy="32" r="6"/><circle cx="14" cy="20" r="6"/></g><circle cx="24" cy="23" r="5.5" fill="B"/>',
coeur:'<path fill="A" d="M24 40C5 27 7 11 16 10c4 0 7 3 8 6 1-3 4-6 8-6 9 1 11 17-8 30z"/>',
film:'<path fill="A" d="M7 20h34v20H7z"/><path fill="B" d="M7 18l33-8 1 5-33 8z"/><path stroke="C" stroke-width="3" d="M14 16l4 5M23 14l4 5M32 12l4 5"/>',
tele:'<path fill="A" d="M7 15h34v23H7z"/><path fill="C" d="M11 19h20v15H11z"/><path fill="none" stroke="B" stroke-width="2.5" stroke-linecap="round" d="M17 6l7 8 7-8"/><circle cx="36" cy="22" r="2" fill="B"/><circle cx="36" cy="29" r="2" fill="B"/>',
manette:'<path fill="A" d="M14 15h20c7 0 10 20 5 21-4 1-6-6-9-6H18c-3 0-5 7-9 6-5-1-2-21 5-21z"/><path stroke="C" stroke-width="3" d="M12 23h8M16 19v8"/><circle cx="31" cy="25" r="2.3" fill="B"/><circle cx="35" cy="20" r="2.3" fill="B"/>',
blocs:'<path fill="A" d="M8 28h10v10H8zM19 28h10v10H19zM19 17h10v10H19z"/><path fill="B" d="M30 28h10v10H30zM30 6h10v10H30z"/>',
guitare:'<path stroke="B" stroke-width="3.5" stroke-linecap="round" d="M24 24L39 9"/><path fill="A" d="M24 19c3 0 5 3 4 6-1 2 0 3 0 6-1 7-8 11-14 8s-7-12-1-15c3-1 4-1 5-3 1-1 3-2 6-2z"/><circle cx="19" cy="30" r="3.5" fill="C"/>',
micro:'<rect x="18" y="6" width="12" height="21" rx="6" fill="A"/><path fill="none" stroke="B" stroke-width="3" stroke-linecap="round" d="M12 22a12 12 0 0024 0M24 35v6M17 41h14"/>',
disque:'<circle cx="24" cy="24" r="17" fill="C"/><circle cx="24" cy="24" r="17" fill="none" stroke="A" stroke-width="2"/><circle cx="24" cy="24" r="12" fill="none" stroke="A" stroke-width="1" opacity=".5"/><circle cx="24" cy="24" r="6.5" fill="B"/><circle cx="24" cy="24" r="1.8" fill="C"/>',
tambour:'<path fill="A" d="M9 18h30v18c-6 6-24 6-30 0z"/><ellipse cx="24" cy="18" rx="15" ry="5" fill="B"/><path stroke="C" stroke-width="1.8" fill="none" d="M10 23l7 15 7-13 7 13 7-15"/><path stroke="A" stroke-width="2.5" stroke-linecap="round" d="M12 6l10 11M37 6L27 17"/>',
trompette:'<path fill="A" d="M42 12v20l-11-7H8v-6h23z"/><path fill="none" stroke="B" stroke-width="3" d="M14 24v6a5 5 0 005 5h6a5 5 0 005-5v-5"/><path stroke="A" stroke-width="3" stroke-linecap="round" d="M17 14v4M22 14v4M27 14v4"/>',
saxo:'<path fill="none" stroke="A" stroke-width="6" stroke-linecap="round" d="M15 8l4 3v20a7 7 0 0014 0v-7"/><path fill="A" d="M27 25l3-7 11 2-4 6z"/><g fill="B"><circle cx="19" cy="17" r="2"/><circle cx="19" cy="23" r="2"/><circle cx="20" cy="30" r="2"/></g>',
violon:'<path stroke="B" stroke-width="3" stroke-linecap="round" d="M24 5v14"/><path fill="A" d="M24 15c6 0 8 4 6 8-1 2-1 3 0 5 4 5 2 14-6 14s-10-9-6-14c1-2 1-3 0-5-2-4 0-8 6-8z"/><path stroke="C" stroke-width="1.8" d="M20 30v5M28 30v5M24 18v20"/>',
orgue:'<path fill="A" d="M8 15h4v21H8zM14 10h4v26h-4zM20 6h8v30h-8zM30 10h4v26h-4zM36 15h4v21h-4z"/><path fill="B" d="M6 37h36v5H6z"/><path stroke="C" stroke-width="1.5" d="M24 6v30"/>',
eglise:'<path fill="A" d="M22 4h4v5h4v3h-4v5l10 8v16H28v-8a4 4 0 00-8 0v8H12V25l10-8v-5h-4V9h4z"/><circle cx="24" cy="24" r="2.5" fill="B"/>',
cloche:'<path fill="A" d="M24 7c9 0 10 8 10 15 0 6 4 8 4 12H10c0-4 4-6 4-12 0-7 1-15 10-15z"/><circle cx="24" cy="38" r="3.5" fill="B"/>',
sapin:'<path fill="A" d="M24 9l8 10h-4l7 9h-4l7 9H10l7-9h-4l7-9h-4z"/><path fill="B" d="M21 37h6v5h-6zM24 3l1.5 3 3.5.5-2.5 2.5.6 3.500L24 11l-3 1.5.6-3.500L19 6.500l3.5-.5z"/>',
gateau:'<path fill="A" d="M9 25h30v15H9z"/><path fill="B" d="M9 25h30v5c-3 4-5 0-7 0s-4 4-7 0-5 4-8 0-5 4-8 0z"/><path stroke="A" stroke-width="2.5" d="M16 17v8M24 17v8M32 17v8"/><g fill="B"><circle cx="16" cy="13" r="2.3"/><circle cx="24" cy="13" r="2.3"/><circle cx="32" cy="13" r="2.3"/></g>',
couronne:'<path fill="A" d="M8 14l8 9 8-14 8 14 8-9-3 21H11z"/><path fill="B" d="M11 36h26v4H11z"/>',
masque:'<path fill="A" d="M9 10c10 4 20 4 30 0 1 16-4 29-15 30C13 39 8 26 9 10z"/><path fill="C" d="M14 19c3-2 6-2 7 1-3 2-5 2-7-1zM34 19c-3-2-6-2-7 1 3 2 5 2 7-1zM16 28c5 4 11 4 16 0-2 7-14 7-16 0z"/>',
train:'<path fill="A" d="M9 17h13V9h13v23H9z"/><path fill="C" d="M25 13h7v7h-7z"/><path fill="B" d="M11 9h5v8h-5z"/><g fill="B" stroke="C" stroke-width="1.5"><circle cx="15" cy="35" r="5"/><circle cx="29" cy="35" r="5"/></g>',
voiture:'<path fill="A" d="M5 27l6-2 5-9h14l7 9 6 2v8H5z"/><path fill="C" d="M18 19h5v6h-8zM25 19h4l4 6h-8z"/><g fill="B" stroke="C" stroke-width="2"><circle cx="14" cy="35" r="4.5"/><circle cx="34" cy="35" r="4.5"/></g>',
noeud:'<path fill="A" d="M7 14l14 7v6L7 34zM41 14l-14 7v6l14 7z"/><path fill="B" d="M20 19h8v10h-8z"/>',
casque:'<path fill="A" d="M11 40V24c0-10 7-14 13-14s13 4 13 14v3h-9l-2 4v9z"/><path fill="B" d="M10 14C12 5 22 3 30 5c6 1 9 6 10 12-6-7-20-10-30-3z"/><path fill="C" d="M24 21h11v3H24z"/>',
tour:'<path fill="A" d="M23 5h2l2 15 4 10 6 11h-6c-1-5-4-7-7-7s-6 2-7 7h-6l6-11 4-10z"/><path stroke="C" stroke-width="2" d="M19 21h10M16 30h16"/>',
lampe:'<path fill="A" d="M8 24c6 0 8-4 16-4s9 4 17 1c-3 7-7 13-17 13-9 0-9-7-16-10z"/><path fill="B" d="M17 36h13l3 4H14zM21 15h6l2 4H19z"/><path fill="none" stroke="B" stroke-width="2" d="M41 18c4-4-2-6 1-10"/>',
poisson:'<path fill="A" d="M6 24c8-11 20-11 27 0-7 11-19 11-27 0z"/><path fill="B" d="M31 24l11-8v16z"/><circle cx="14" cy="22" r="2" fill="C"/>',
palmier:'<path stroke="B" stroke-width="4" stroke-linecap="round" fill="none" d="M22 41c0-9 1-15 4-22"/><path fill="A" d="M26 19c-5-6-13-6-18 0 6-2 12-2 18 0zM26 19c0-8 7-12 15-9-6 2-11 4-15 9zM26 19c6-3 13 1 14 9-4-5-8-8-14-9zM26 19c-6 1-11 6-10 14 2-6 5-10 10-14z"/>',
oiseau:'<path fill="A" d="M5 17c8-6 15-4 19 5 4-9 11-11 19-5-8 0-13 5-16 15h-6C18 22 13 17 5 17z"/>',
papillon:'<path fill="A" d="M23 23C16 8 6 9 7 18c1 7 9 8 16 5zM25 23c7-15 17-14 16-5-1 7-9 8-16 5z"/><path fill="B" d="M23 25c-8 0-12 5-9 11 4 5 9-3 9-11zM25 25c8 0 12 5 9 11-4 5-9-3-9-11z"/><path stroke="C" stroke-width="2.5" stroke-linecap="round" d="M24 18v18"/>',
mouton:'<g fill="A"><circle cx="18" cy="21" r="7"/><circle cx="28" cy="19" r="8"/><circle cx="33" cy="27" r="7"/><circle cx="22" cy="29" r="8"/></g><ellipse cx="11" cy="24" rx="5" ry="6" fill="B"/><path stroke="B" stroke-width="3" stroke-linecap="round" d="M19 35v6M31 34v7"/>',
cheval:'<path fill="none" stroke="A" stroke-width="7" d="M15 39C4 23 14 9 24 9s20 14 9 30"/><g fill="C"><circle cx="13" cy="24" r="1.5"/><circle cx="17" cy="15" r="1.5"/><circle cx="31" cy="15" r="1.5"/><circle cx="35" cy="24" r="1.5"/></g>',
ballon:'<path fill="A" d="M24 5c9 0 14 6 13 13-1 6-8 9-10 14h-6c-2-5-9-8-10-14C10 11 15 5 24 5z"/><path fill="B" d="M24 5c4 5 4 20 0 27-4-7-4-22 0-27zM20 36h8v6h-8z"/>',
danse:'<path fill="none" stroke="A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" d="M24 17l-1 9-6 14M23 26l9 5-2 9M24 18l9-6M24 18l-8 3-4-6"/><circle cx="25" cy="10" r="4.5" fill="B"/>',
feu:'<path fill="A" d="M25 5c2 9 12 12 12 23a13 13 0 01-26 0c0-6 4-9 5-14 3 2 4 4 4 6 4-4 6-8 5-15z"/><path fill="B" d="M25 23c1 5 6 6 6 11a7 7 0 01-14 0c0-4 4-5 8-11z"/>',
goutte:'<path fill="A" d="M24 6c8 11 12 16 12 23a12 12 0 01-24 0c0-7 4-12 12-23z"/><path fill="none" stroke="B" stroke-width="3" stroke-linecap="round" d="M18 30a6 6 0 006 6"/>',
eclair:'<path fill="A" d="M28 4L11 27h10l-3 17 19-25H26z"/>',
oeil:'<path fill="A" d="M4 24c10-14 30-14 40 0-10 14-30 14-40 0z"/><circle cx="24" cy="24" r="8" fill="B"/><path fill="C" d="M24 17c3 4 3 10 0 14-3-4-3-10 0-14z"/>',
coupe:'<path fill="A" d="M14 8h20v10c0 8-4 12-8 13v5h6v5H16v-5h6v-5c-4-1-8-5-8-13z"/><path fill="none" stroke="B" stroke-width="3" d="M14 12H8c0 7 3 10 7 11M34 12h6c0 7-3 10-7 11"/>',
piece:'<circle cx="24" cy="24" r="16" fill="B"/><circle cx="24" cy="24" r="12" fill="A"/><path fill="B" d="M22 16h4v16h-4z"/>',
maison:'<path fill="B" d="M24 8L5 24h38z"/><path fill="A" d="M11 24h26v16H27v-9h-6v9H11z"/>',
ville:'<path fill="A" d="M6 22h10v19H6zM29 16h12v25H29z"/><path fill="B" d="M17 8h11v33H17z"/><path stroke="C" stroke-width="2" stroke-dasharray="2.5 3" d="M11 25v14M22.5 12v27M35 20v19"/>',
livre:'<path fill="A" d="M24 13c-5-4-11-4-18-3v26c7-1 13-1 18 3 5-4 11-4 18-3V10c-7-1-13-1-18 3z"/><path stroke="C" stroke-width="1.8" d="M24 13v26M11 17c3 0 6 0 9 2M11 24c3 0 6 0 9 2M37 17c-3 0-6 0-9 2M37 24c-3 0-6 0-9 2"/>',
chapeau:'<path fill="A" d="M15 9h18l-2 23H17z"/><path fill="B" d="M16 25h16v5H16z"/><ellipse cx="24" cy="34" rx="18" ry="4.5" fill="A"/>',
drapeau:'<path stroke="B" stroke-width="3" stroke-linecap="round" d="M12 6v36"/><path fill="A" d="M14 8c8-4 13 5 25 0v18c-12 5-17-4-25 0z"/>',
accordeon:'<path fill="A" d="M6 13h9v22H6zM33 13h9v22h-9z"/><path fill="B" d="M16 15l4 3v12l-4 3zM21 18l3-3v18l-3-3zM25 15l3 3v12l-3 3zM29 18l3-3v18l-3-3z"/>',
pomme:'<path fill="A" d="M24 16c7-6 16-1 14 10-1 8-7 15-14 12-7 3-13-4-14-12-2-11 7-16 14-10z"/><path stroke="B" stroke-width="3" stroke-linecap="round" d="M24 15c0-4 2-7 5-9"/>'};
const PAL=[['#6d1a30','#a8324d','#fbf4e6','#f2b632'],['#1f3b57','#3d6b8a','#fbf4e6','#f2b632'],['#1d5a3f','#3f8a63','#fbf4e6','#f7c9d4'],['#4a2a6e','#7a3fa0','#fbf4e6','#6fc7bd'],['#7a3a1c','#c4552d','#fbf4e6','#f7dfa3'],['#2b5c63','#4b9a99','#fbf4e6','#f09a8b'],['#54401f','#92733d','#fbf4e6','#e6f0c8'],['#30344f','#5a6090','#fbf4e6','#f7c9d4']];
/* mots du titre, de l'artiste, du film → dessin ; la première règle qui convient l'emporte */
const R=[
['oiseau',/oiseau de feu|firebird/],['saxo',/brubeck|jobim/],['couronne',/grace kelly/],['eclair',/hercule/],['ville',/zelda.* marche$/],['piece',/triforce|chrono trigger/],['chateau',/chateau d|cour du chateau/],['bateau',/titanic/],['noeud',/james bond|living daylights/],['tour',/amelie|paris|champs elysees/],['casque',/gladiat/],['planete',/interstellar|star wars|the force|cosmic|planet|space|odyssee|jupiter|starman|mars\b/],['montagne',/anneau|\bring\b|skyrim|montagne|mountain|mont mort|roi de la montagne|brokeback/],
['fusee',/rocket|star ?fox|fusee/],['savane',/roi lion|savane|africa|\blion/],['lampe',/aladdin|lampe|orient|desert|sable|gerudo|turk|turque|cucaracha/],['poisson',/sirene|poisson|truite|ocean|under the sea|aquari|zora|peche|underwater/],['palmier',/jungle|paradis|\bile\b|island|jamaic|tropic|\bpalm/],
['vent',/air du vent|wind|vent\b|moulin|sail|waker/],['guitare',/\bcoco\b|guitar|blackbird|flamenco|romance espagn|jeux interdits/],['tambour',/mickey|tambour|marche|march\b|military|militaire|champ de|soldat/],['etoile',/bonne etoile|twinkle|etoile|\bstar\b/],['etoiles',/stars|sky full|hyperespace/],
['couronne',/\bqueen\b|\broi\b|\bking\b|prince|royal|couronne|princess/],['coupe',/champion|victoire|victory|triomphe|punch/],['masque',/show must|\bmasque|opera|traviata|rigoletto|trovatore|nabucco|carmen|comedie|theatre|phantom|fantome|pagliacc/],['film',/derniere seance|cinema/],
['mouton',/mouton|berger|sheep|lamb|agneau|baa/],['cheval',/cheval|horse|epona|cavalier|chasse|cowboy|lon lon|galop/],['gateau',/anniversaire|birthday/],['sapin',/noel|christmas|sapin|tannenbaum|jingle|vive le vent|holy night|sainte nuit|wish you a|carol/],['cloche',/cloche|\bbells?\b|campan|carillon|frere jacques|angelus/],
['lune',/\blune|\bmoon|\bnuit|nocturne|night|berceuse|lullaby|sommeil|dodo|reverie|dream|reve|songe/],['soleil',/soleil|sun|matin|morning|aurore|\bete\b|summer|\bjour\b/],['savane',/crepuscule|couchant/],['pluie',/pluie|\brain|tempete|storm|orage/],['nuage',/nuage|ciel|chihiro|castle in|heaven|\banges?\b|\bangel/],
['feu',/feu\b|fire|flamme|enfer|bolero|radioactive|volcan/],['goutte',/\beau\b|water|goutte|fontaine|serenade de l|jeux d eau|source/],['vague',/\bmer\b|\bsea\b|vague|wave|danube|riviere|river|barcarol|ruisseau|flots/],['voilier',/marin|sailor|bateau|matelot|gondol|pirate|navire|petit navire/],
['papillon',/papillon|butterfly/],['oiseau',/oiseau|bird|alouette|coucou|rossignol|hirondelle|cygne|swan|aigle|firebird/],['fleur',/fleur|flower|arabesque|rose\b|roses|jardin|garden|printemps|spring|muguet|edelweiss|violette/],['feuille',/automne|autumn|feuille|leaf|leaves|pocahontas/],['foret',/foret|forest|bois\b|sapins|kokiri|mojo/],
['coeur',/love|amour|coeur|heart|aime|cheri|romance|caro mio|valentin|ballade no|someone like/],['danse',/valse|waltz|danse|\bdance|polka|mazurka|menuet|minuet|gavotte|gigue|tango|polonaise|landler|ecossaise|sicil|ballet|casse noisette|lac des|dancing/],
['train',/train|locomot|railroad|chemin de fer/],['voiture',/voiture|\bcar\b|\bauto\b|cruisin|driven|route\b/],['ballon',/ballon|voyage|la haut/],['drapeau',/hymne nat|marseillaise|anthem|patrio|america|spangled|god save|canada/],['chapeau',/entertainer|arnaque|\brag\b|cake ?walk|charlot/],['pomme',/pomme|cerise|fraise|orange|citron|pain au chocolat|confiture/],['maison',/maison|home\b|house|cottage|village|cocorico|sims/],['ville',/ville|city|street|boulevard|yellow brick/],['livre',/histoire|conte|story|souvenir|legende de|pinocchio/],
['eclair',/thunder|eclair|flash|tonnerre|allumer|hold the line|crazy/],['oeil',/death note|ganon|\bboss|doom|evil|\bmal\b|agahnim|tenebre|ombre|donjon|dungeon|temple|combat|battle|twinrova/],['blocs',/tetris|bloc|puzzle|korobe/],['piece',/mario|money|\bargent|\bgold\b|picsou/],['bouclier',/zelda.*(exterieur|theme|plaine|intro|histoire|gardes)|quest|chevalier|knight|hero/],['epee',/zelda|epee|sword|guerr|warrior|final fantasy|link/],['chateau',/chateau|castle|\btour\b|palais/],
['accordeon',/brel|musette|accordeon|dassin|java\b/],['orgue',/toccata|fugue|orgue|choral|prelude et|canon|passacaille/],['eglise',/gospel|hymn|seigneur|\bdieu\b|\bgod\b|jesus|lord|alleluia|amen|ave maria|cantique|saint|grace|psaume|gloria|priere|kyrie|messe|ascende/],['saxo',/jazz|blues|swing|bossa|brubeck|jobim|saxo/],['trompette',/fanfare|trumpet|trompette|sousa/],['violon',/violon|concerto|suite|quatuor|symphon|sonat/]];
const T={film:['film'],anime:['etoiles','ballon','nuage'],serie:['tele'],jeu:['manette','blocs','bouclier','piece'],noel:['sapin','cloche'],enfants:['ballon','pomme','mouton','maison'],gospel:['eglise'],opera:['masque'],jazz:['saxo','chapeau','trompette'],danse:['danse'],marche:['tambour','drapeau'],folk:['accordeon','violon','feuille','voilier'],baroque:['orgue','violon'],moderne:['disque','eclair','ville'],chant:['micro','fleur'],debut:['clavier']},LIBRE=['disque','micro','guitare','clavier'],CLASS=['note','violon','livre','clavier'];
const plat=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'\-–,.()«»!?:]/g,' ').replace(/œ/g,'oe').toLowerCase().replace(/\s+/g,' ');
const hash=t=>{let h=7;for(const c of t)h=h*31+c.charCodeAt(0)>>>0;return h};
function motif(s){const h=hash(s.t+s.c);for(const x of[plat(s.t+' | '+s.c),plat(s.vu||'')])if(x)for(const[k,r]of R)if(r.test(x))return k;
  for(const t of s.th||[])if(T[t]&&!(s.vu&&/^(film|anime|serie|jeu)$/.test(t)))return T[t][h%T[t].length];const L=s.mine||(s.th||[]).some(t=>t.startsWith('d:'))?LIBRE:CLASS;return L[h%L.length]}
const cache=new Map();
function dessin(k,h){const c=k+h%PAL.length;if(cache.has(c))return cache.get(c);const p=PAL[h%PAL.length],col={A:p[2],B:p[3],C:p[0]};
  const v=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="${p[1]}"/><path fill="${p[0]}" opacity=".45" d="M0 48V${20+h%14}L48 ${6+h%17}V48z"/>${D[k].replace(/"([ABC])"/g,(_,x)=>`"${col[x]}"`)}</svg>`;cache.set(c,v);return v}
let perso=new Map(); // clé « a:artiste » ou « m:identifiant » → adresse de l'image choisie
const cle=s=>'a:'+plat(s.c||'').trim();
function pour(s){const u=perso.get('m:'+s.id)||(s.c&&s.c!=='Fichier importé'&&perso.get(cle(s)));if(u)return`<img src="${u}" alt="">`;
  const P=window.PIANOLA_PORTRAITS||{},n=s.c==='Jean-Sébastien Bach'?'Johann Sebastian Bach':s.c;if(Object.hasOwn(P,n))return`<img src="data:image/webp;base64,${P[n]}" alt="">`;
  return dessin(motif(s),hash(s.c||s.t))}
return{pour,motif,cle,perso,dessin,D}})();

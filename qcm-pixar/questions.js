/* Quiz Pixar : la banque de questions (facile à compléter).
   Une ligne = une question :  Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul.
   {Pomme} = une image de la liste QCM_IMAGES (tout en bas). Elle marche dans la question comme dans les réponses.
   == décennie niveau : a80 (débuts du studio et courts métrages), a90, a00, a10 ou a20 (depuis 2020) ; 1 facile, 2 moyen, 3 difficile.
   Garder au moins 20 questions par décennie et par niveau. Un film est rangé selon l'année de sa première sortie. */
window.QCM_TEXTE = `
== a80 1
Quel objet est le héros de Luxo Jr. ? | Une lampe de bureau | Un réveil | Un grille-pain | Un téléphone | Un aspirateur
Avec quoi joue la petite lampe de Luxo Jr. ? | Un ballon | Une toupie | Un cerf-volant | Un train | Une corde à sauter
Dans le logo de Pixar, quelle lettre la petite lampe écrase-t-elle ? | Le I | Le P | Le X | Le A | Le R
Quel objet est le héros du court métrage Red's Dream ? | Un monocycle | Une trottinette | Un vélo pliant | Un patin à roulettes | Une petite voiture // Le titre veut dire « Le Rêve de Red ».
De quelle couleur est Red, le héros de Red's Dream ? | Rouge | Bleu | Vert | Jaune | Noir
{Bonhomme de neige}Où est enfermé le bonhomme de neige de Knick Knack ? | Dans une boule à neige | Dans un congélateur | Dans un bocal à cornichons | Dans une armoire | Dans une cage
Quel personnage de Knick Knack rêve de rejoindre les souvenirs de vacances ? | {Bonhomme de neige} | {Pingouin} | {Ours brun} | {Phoque} | {Crabe}
Quel insecte embête André dans Les Aventures d'André et Wally B. ? | {Abeille} | {Mouche} | {Papillon} | {Fourmi} | {Coccinelle} // Wally B. est un bourdon qui finit par piquer André.
Qui fait peur au petit jouet de Tin Toy ? | Un bébé | Un chien | Un chat | Un aspirateur | Un robot
En quoi est fabriqué le jouet de Tin Toy ? | En fer-blanc | En bois | En tissu | En porcelaine | En carton // « Tin » veut dire étain ou fer-blanc en anglais.
Combien de lampes voit-on dans Luxo Jr. ? | 2 | 1 | 3 | 4 | 5
Quelle est la relation entre les deux lampes de Luxo Jr. ? | Un parent et son petit | Deux voisins | Deux rivaux | Un maître et son élève | Deux inconnus
Avec quel outil les images des films Pixar sont-elles fabriquées ? | Des ordinateurs | De la pâte à modeler | Des marionnettes | Du papier découpé | Des dessins sur verre
Qu'arrive-t-il au premier ballon de Luxo Jr. ? | Il se dégonfle | Il s'envole | Il prend feu | Il roule sous un train | Il se cache dans un tiroir
Quel cofondateur d'Apple a financé Pixar en 1986 ? | Steve Jobs | Bill Gates | Tim Cook | Steve Wozniak | Elon Musk
De quelle saga George Lucas, premier propriétaire de l'équipe Pixar, est-il le créateur ? | Star Wars | Star Trek | Harry Potter | Jurassic Park | Retour vers le futur
Dans Red's Dream, de quel lieu rêve Red ? | D'un cirque | D'une plage | D'un château | De la Lune | D'un stade de foot
Quel personnage monte sur Red dans son rêve ? | Un clown | Un magicien | Un pirate | Un cow-boy | Un astronaute
Dans Knick Knack, où tombe la boule à neige à la fin ? | Dans un aquarium | Dans une poubelle | Dans une baignoire | Dans la neige | Dans un évier
Où se cachent les jouets effrayés de Tin Toy ? | Sous le canapé | Dans un placard | Sous le tapis | Dans le jardin | Dans la cheminée
{Abeille}{Arbre}Quel court métrage de 1984 se cache derrière ces images ? | Les Aventures d'André et Wally B. | Luxo Jr. | Red's Dream | Tin Toy | Knick Knack
{Bonhomme de neige}{Soleil}Quel court métrage de 1989 se cache derrière ces images ? | Knick Knack | Tin Toy | Luxo Jr. | Red's Dream | Les Aventures d'André et Wally B.
Quel temps fait-il dans la ville de Red's Dream ? | Il pleut | Il neige | Il fait grand soleil | Il y a une tornade | Il grêle
Quel fruit est l'emblème d'Apple, la société lancée par Steve Jobs avant Pixar ? | {Pomme} | {Banane} | {Citron} | {Fraise} | {Raisin}

== a80 2
En quelle année Pixar devient-elle une entreprise indépendante ? | 1986 | 1979 | 1982 | 1989 | 1991
En quelle année sort le court métrage Luxo Jr. ? | 1986 | 1982 | 1984 | 1988 | 1989
Qui réalise Luxo Jr. ? | John Lasseter | Pete Docter | Andrew Stanton | Brad Bird | Steve Jobs
Quel court métrage offre à Pixar son premier Oscar ? | Tin Toy | Luxo Jr. | Red's Dream | Knick Knack | Geri's Game // C'est la première animation par ordinateur récompensée aux Oscars.
Dans quelle société travaillait l'équipe avant la naissance de Pixar ? | Lucasfilm | Universal | Warner Bros. | IBM | Nintendo
Qui a vendu l'équipe d'informatique qui est devenue Pixar ? | George Lucas | Steven Spielberg | Walt Disney | Bill Gates | Jim Henson
Comment s'appelle le petit jouet musicien de Tin Toy ? | Tinny | Billy | Woody | Tommy | Benny
Comment s'appelle le bébé de Tin Toy ? | Billy | Andy | Molly | Tinny | Sid
Quel genre de jouet est Tinny dans Tin Toy ? | Un homme-orchestre | Un soldat | Un robot | Un pompier | Un acrobate
Quelle étoile décore le ballon de Luxo Jr. ? | Une étoile rouge | Une étoile bleue | Une étoile verte | Une étoile blanche | Une étoile noire
De quelle couleur est la bande du ballon de Luxo Jr. ? | Bleue | Rouge | Verte | Orange | Noire
De quelle couleur est le fond du ballon de Luxo Jr. ? | Jaune | Blanc | Vert | Violet | Gris
Comment s'appelle le clown du rêve de Red ? | Lumpy | Bozo | Krusty | Zippo | Pippo
Avec combien de balles le clown de Red's Dream jongle-t-il ? | 3 | 2 | 4 | 5 | 7
Où est rangé Red au début de Red's Dream ? | Dans un magasin de vélos | Dans un garage | Dans une école | Dans une décharge | Dans un musée
Quel souvenir le bonhomme de Knick Knack rêve-t-il de rejoindre ? | Une baigneuse de Miami | Une danseuse de Rio | Une reine de Londres | Une poupée de Moscou | Une skieuse de Chamonix
Quelle partie de son corps le bonhomme de Knick Knack utilise-t-il comme burin ? | {Carotte} | {Hache} | {Clé à molette} | {Os} | {Fourchette} // Son nez, bien sûr !
Quelle machine de chantier le bonhomme de Knick Knack essaie-t-il ? | Un marteau-piqueur | Une grue | Une bétonnière | Un bulldozer | Une tronçonneuse
Que préfère finalement le bébé de Tin Toy au jouet ? | Un carton d'emballage | Un hochet | Un biberon | Une peluche | Un tambour
Quel type de personnage est André dans Les Aventures d'André et Wally B. ? | Un androïde | Un lutin | Un ours | Un garçon | Un extraterrestre
Dans quel décor se passent Les Aventures d'André et Wally B. ? | Une forêt | Une plage | Une ville | Un désert | Une banquise
Quel court métrage Pixar sort en 1987 ? | Red's Dream | Luxo Jr. | Tin Toy | Knick Knack | Geri's Game
Quel court métrage Pixar sort en 1989 ? | Knick Knack | Luxo Jr. | Tin Toy | Red's Dream | Geri's Game
Quelle société Steve Jobs a-t-il quittée peu avant d'investir dans Pixar ? | Apple | Microsoft | Atari | Sony | IBM

== a80 3
Combien Steve Jobs verse-t-il à George Lucas pour les droits de la technologie de Pixar ? | 5 millions de dollars | 500 000 dollars | 1 million de dollars | 50 millions de dollars | 100 millions de dollars // Il ajoute 5 millions pour lancer l'entreprise.
Qui fonde Pixar avec Ed Catmull en 1986 ? | Alvy Ray Smith | Pete Docter | Jim Blinn | Tim Burton | Randy Newman
Qui est crédité comme réalisateur des Aventures d'André et Wally B. ? | Alvy Ray Smith | John Lasseter | Ed Catmull | Andrew Stanton | George Lucas
À quel salon d'informatique Luxo Jr. est-il montré pour la première fois ? | SIGGRAPH | CES | E3 | Comdex | CeBIT
Dans quelle ville Luxo Jr. est-il présenté en août 1986 ? | Dallas | Boston | Chicago | Seattle | Miami
Quel musicien a improvisé la bande-son de Knick Knack ? | Bobby McFerrin | Randy Newman | Stevie Wonder | Ray Charles | Herbie Hancock // Il est célèbre pour Don't Worry, Be Happy.
De quel État américain vient la boule à neige de Knick Knack ? | L'Alaska | Le Colorado | Le Vermont | Le Maine | Le Montana
Quel logiciel de rendu, utilisé pour Tin Toy, Pixar lance-t-elle en 1988 ? | RenderMan | Photoshop | Maya | Blender | Flash
Quel produit la jeune société Pixar vendait-elle à ses débuts ? | Un ordinateur spécialisé dans l'image | Des consoles de jeux | Des jouets | Des caméras | Des téléviseurs // Le Pixar Image Computer.
Quel film de Louis Malle a inspiré les noms d'André et Wally B. ? | My Dinner with Andre | Au revoir les enfants | Zazie dans le métro | Atlantic City | Le Feu follet
Quelle réduction est affichée sur l'étiquette de Red ? | 50 % | 10 % | 20 % | 30 % | 75 %
Comment s'appelle le magasin de Red's Dream ? | Eben's Bikes | Al's Toy Barn | Red's Shop | Bike Planet | Lumpy's Wheels
Combien de personnes environ travaillent chez Pixar lors de sa création en 1986 ? | 40 | 5 | 150 | 400 | 1 000
Quel court métrage Pixar est le premier film en images de synthèse nommé aux Oscars ? | Luxo Jr. | Tin Toy | Red's Dream | Knick Knack | Les Aventures d'André et Wally B.
Quelle question Jim Blinn a-t-il posée à John Lasseter après Luxo Jr. ? | La grande lampe est-elle le père ou la mère ? | Combien coûte la lampe ? | Où peut-on acheter le ballon ? | Le film aura-t-il une suite ? | Qui a composé la musique ?
Dans quel pays la visite d'un musée du jouet a-t-elle inspiré Tin Toy à John Lasseter ? | {Japon} | {Allemagne} | {France} | {Royaume-Uni} | {Suisse}
Dans quel long métrage la boule à neige de Knick Knack apparaît-elle chez l'antiquaire ? | Toy Story 4 | Coco | Vice-Versa | Soul | Là-haut
Quel court métrage Pixar des années 80 devait avoir une suite pour Noël à la télévision ? | Tin Toy | Luxo Jr. | Red's Dream | Knick Knack | Les Aventures d'André et Wally B. // Ce projet abandonné a mené à Toy Story.
En quelle année Tin Toy est-il inscrit au registre national du film des États-Unis ? | 2003 | 1989 | 1995 | 2010 | 2020
Quel méchant de Pixar était déjà imaginé pour la suite abandonnée de Tin Toy ? | Lotso | Zurg | Syndrome | Papi Pépite | Le Borgne
Avec quel film Knick Knack est-il ressorti au cinéma en 2003 ? | Le Monde de Nemo | Toy Story 2 | Monstres & Cie | Les Indestructibles | Cars
Quel studio signe un contrat avec Pixar en 1986 pour coloriser ses dessins animés par ordinateur ? | Disney | Warner Bros. | DreamWorks | Hanna-Barbera | Universal // C'est le système CAPS.
Combien de temps dure Luxo Jr. ? | 2 minutes | 30 secondes | 10 minutes | 20 minutes | 45 minutes
Quelle créature le bonhomme de Knick Knack rencontre-t-il à la toute fin ? | Une sirène | Un requin | Une pieuvre | Un dauphin | Un plongeur

== a90 1
Quel jouet est Woody ? | Un cow-boy | Un astronaute | Un pirate | Un soldat | Un robot
Quel jouet est Buzz l'Éclair ? | Un ranger de l'espace | Un cow-boy | Un chevalier | Un pompier | Un dinosaure
Complète la phrase de Buzz : « Vers l'infini et… » | au-delà | les étoiles | plus loin | la Lune | l'éternité
Comment s'appelle le garçon à qui appartient Woody ? | Andy | Sid | Al | Miguel | Russell
Qui est le voisin qui torture les jouets dans Toy Story ? | Sid | Andy | Al | Max | Buddy
Quel animal est Rex ? | {Tyrannosaure} | {Crocodile} | {Dragon} | {Lézard} | {Diplodocus}
Quel animal est Bayonne, la tirelire de Toy Story ? | {Cochon} | {Vache} | {Mouton} | {Canard} | {Éléphant}
Quel animal à ressort est Zig Zag ? | {Chien} | {Chat roux} | {Serpent} | {Renard} | {Lapin}
Quel légume est le jouet ronchon aux yeux et au nez détachables ? | Une patate | Une carotte | Une aubergine | Un navet | Un oignon // Monsieur Patate !
Quel nom est écrit sous la botte de Woody ? | Andy | Sid | Woody | Al | Buzz
Quel est le métier de Woody ? | Shérif | Bandit | Fermier | Facteur | Maréchal-ferrant
Que font les jouets d'Andy quand un humain arrive ? | Ils ne bougent plus | Ils s'enfuient | Ils chantent | Ils disparaissent | Ils changent de couleur
Qui est la cow-girl de Toy Story 2 ? | Jessie | Bonnie | Dolly | Molly | Barbie
Quel animal est Pile Poil dans Toy Story 2 ? | {Cheval} | {Chien} | {Vache} | {Chèvre} | {Mouton}
Qui est l'ennemi juré de Buzz l'Éclair ? | L'empereur Zurg | Le capitaine Crochet | Syndrome | Sid | Le Borgne
De quelle couleur sont les petits soldats de Toy Story ? | Vert | Bleu | Rouge | Jaune | Gris
Quels insectes sont les héros de 1001 pattes ? | {Fourmi} | {Abeille} | {Papillon} | {Mouche} | {Scarabée}
Comment s'appelle la fourmi héroïque de 1001 pattes ? | Tilt | Z | Flik-Flak | Rémy | Flash
Quel insecte est Marcel dans 1001 pattes ? | {Coccinelle} | {Papillon} | {Mouche} | {Abeille} | {Criquet} // Tout le monde le prend pour une fille !
Quel animal est Rosie dans 1001 pattes ? | {Araignée} | {Fourmi} | {Scorpion} | {Coccinelle} | {Escargot}
Où travaillent les amis que Tilt ramène à la fourmilière ? | Dans un cirque | Dans l'armée | Dans une ferme | Dans un zoo | Dans un théâtre
{Chapeau de cow-boy}{Fusée}Quel film se cache derrière ces images ? | Toy Story | 1001 pattes | Cars | WALL-E | Là-haut
{Fourmi}{Criquet}{Coccinelle}Quel film se cache derrière ces images ? | 1001 pattes | Toy Story | Toy Story 2 | Ratatouille | Le Monde de Nemo
Quel plat sert-on au restaurant aux petits hommes verts de Toy Story ? | {Pizza} | {Hamburger} | {Sushi} | {Taco} | {Spaghettis}
Combien d'yeux ont les petits hommes verts de Toy Story ? | 3 | 1 | 2 | 4 | 5
De quoi Woody est-il jaloux dans Toy Story ? | De la place de Buzz auprès d'Andy | Du chapeau de Jessie | De la fusée de Rex | De la maison de Sid | Du cheval de Buzz

== a90 2
En quelle année sort Toy Story ? | 1995 | 1992 | 1993 | 1997 | 1999
En quelle année sort 1001 pattes aux États-Unis ? | 1998 | 1995 | 1996 | 1997 | 2000
En quelle année sort Toy Story 2 aux États-Unis ? | 1999 | 1997 | 1998 | 2001 | 2002
Comment s'appelle la petite sœur d'Andy ? | Molly | Bonnie | Hannah | Émilie | Lucy
Comment s'appelle le chien de Sid ? | Scud | Zig Zag | Rusty | Rex | Dante
Comment s'appelle la petite sœur de Sid ? | Hannah | Molly | Bonnie | Émilie | Jessie
Quel personnage tient une houlette et séduit Woody ? | La Bergère | Jessie | Barbie | Madame Patate | Hannah
Que découvre Buzz en voyant une publicité à la télévision ? | Qu'il est un jouet | Que Zurg est son père | Qu'Andy déménage | Que Woody ment | Que sa fusée est cassée
Que Sid attache-t-il au dos de Buzz ? | {Fusée} | {Ballon gonflable} | {Marteau} | {Éclair} | {Extincteur}
Quel objet les petits hommes verts vénèrent-ils ? | Le grappin | La pizza | La fusée | La porte | La télévision
Avec quoi les soldats verts préviennent-ils les jouets des cadeaux d'anniversaire ? | Un babyphone | Un téléphone | Un miroir | Un sifflet | Des fumigènes
Qui vole Woody dans Toy Story 2 ? | Al | Sid | Zurg | Buddy | Papi Pépite
En quel animal Al se déguise-t-il pour sa publicité ? | {Poule} | {Cochon} | {Vache} | {Ours brun} | {Lapin}
Quel animal en plastique est Siffli, le jouet qui a perdu sa voix ? | {Pingouin} | {Canard} | {Phoque} | {Perroquet} | {Hibou}
Qui est le méchant caché de Toy Story 2 ? | Papi Pépite | Pile Poil | Jessie | Siffli | Rex
Dans quel pays Al veut-il vendre Woody et sa collection ? | {Japon} | {Chine} | {France} | {Royaume-Uni} | {Allemagne}
Quel accident arrive à Woody au début de Toy Story 2 ? | Son bras se déchire | Il perd son chapeau pour toujours | Il casse son étoile | Il brûle ses bottes | Il perd sa voix
Quelle poupée sert de guide au magasin de jouets de Toy Story 2 ? | Barbie | Jessie | La Bergère | Gabby Gabby | Madame Patate
Qui Zurg prétend-il être pour Buzz ? | Son père | Son frère | Son double | Son créateur | Son fils
Comment s'appelle le chef des sauterelles de 1001 pattes ? | Le Borgne | Plouc | Francis | Zurg | Lilipuce
Comment s'appelle la petite princesse qui croit en Tilt ? | Couette | Atta | Rosie | Gypsy | Bouh
Que doivent donner les fourmis aux sauterelles ? | De la nourriture | De l'or | Des outils | Des œufs | Des fleurs
Quel faux animal les fourmis construisent-elles pour effrayer les sauterelles ? | {Oiseau} | {Lézard} | {Araignée} | {Grenouille} | {Chat noir}
Quel insecte est Heimlich dans 1001 pattes ? | Une chenille | Un ver luisant | Un cloporte | Un mille-pattes | Une mite
Quel insecte est Fil dans 1001 pattes ? | Un phasme | Un moustique | Une libellule | Une puce | Un cloporte
Qui a chanté Je suis ton ami en version originale et composé la musique de Toy Story ? | Randy Newman | Elton John | Phil Collins | Alan Menken | Michael Giacchino
À quoi joue le vieil homme du court métrage Geri's Game ? | Aux échecs | Aux cartes | À la pétanque | Aux dominos | Au billard

== a90 3
Qui réalise le premier Toy Story ? | John Lasseter | Andrew Stanton | Pete Docter | Lee Unkrich | Brad Bird
Qui coréalise 1001 pattes avec John Lasseter ? | Andrew Stanton | Pete Docter | Brad Bird | Lee Unkrich | Joe Ranft
Qui prête sa voix à Woody en version originale ? | Tom Hanks | Tim Allen | Billy Crystal | John Goodman | Robin Williams
Qui prête sa voix à Buzz en version originale dans Toy Story ? | Tim Allen | Tom Hanks | Chris Evans | Billy Crystal | Jim Carrey
Qui double Buzz l'Éclair en français dans Toy Story ? | Richard Darbois | Jean-Philippe Puymartin | Jacques Frantz | Francis Lax | Patrick Poivre d'Arvor
Qui double Woody en français depuis 1995 ? | Jean-Philippe Puymartin | Richard Darbois | Guillaume Canet | Éric Métayer | Franck Dubosc
Quel astronaute a inspiré le prénom de Buzz l'Éclair ? | Buzz Aldrin | Neil Armstrong | John Glenn | Youri Gagarine | Michael Collins
Quel record détient Toy Story ? | Premier long métrage entièrement en images de synthèse | Premier dessin animé en couleur | Premier dessin animé parlant | Premier film en relief | Premier film avec 3 suites
Comment s'appelle l'ancienne propriétaire de Jessie ? | Émilie | Hannah | Bonnie | Molly | Riley
Quelle station-service apparaît dans Toy Story puis dans Cars ? | Dinoco | Rust-eze | Buy n Large | Pizza Planet | Eggman
Quel nom Hannah donne-t-elle à Buzz pendant sa dînette ? | Madame Nesbitt | Madame Patate | Lady Buzz | Miss Éclair | Madame Pépite
Quel film d'un studio rival, avec des fourmis, sort la même année que 1001 pattes ? | Fourmiz | Shrek | Drôles de petites bêtes | Le Prince d'Égypte | Chicken Run
Quel film d'Akira Kurosawa ressemble à l'histoire de 1001 pattes ? | Les Sept Samouraïs | Rashomon | Ran | Yojimbo | Kagemusha // Des villageois rackettés recrutent des guerriers.
Quelle fable a inspiré le point de départ de 1001 pattes ? | La Cigale et la Fourmi | Le Lièvre et la Tortue | Le Corbeau et le Renard | Le Lion et le Rat | La Colombe et la Fourmi
Quel animal finit par emporter Le Borgne ? | {Oiseau} | {Araignée} | {Lézard} | {Grenouille} | {Rat}
Comment s'appelle le directeur du cirque de 1001 pattes ? | Lilipuce | Heimlich | Cake | Manny | Plouc
Quel insecte est Manny, le magicien de 1001 pattes ? | Une mante religieuse | Un phasme | Une sauterelle | Un scarabée | Un cloporte
Comment s'appelle le frère maladroit du Borgne ? | Plouc | Fil | Tilt | Cake | Marcel
Quel personnage de court métrage vient réparer Woody dans Toy Story 2 ? | Geri | Tinny | Luxo | Red | Billy // Le vieux joueur d'échecs de Geri's Game.
Qui réalise le court métrage Geri's Game ? | Jan Pinkava | John Lasseter | Ralph Eggleston | Bud Luckey | Pete Docter
Quelle récompense John Lasseter reçoit-il pour Toy Story en 1996 ? | Un Oscar spécial | Une Palme d'or | Un Lion d'or | Un César | Un Grammy
Quel objet Geri gagne-t-il à la fin de sa partie contre lui-même ? | Un dentier | Une montre | Une canne | Un chapeau | Une paire de lunettes
Quel gag suit l'histoire pendant le générique de 1001 pattes ? | Un faux bêtisier | Un karaoké | Un jeu des 7 erreurs | Une fausse publicité | Un journal télévisé
Où se passe la poursuite finale de Toy Story 2 ? | Dans un aéroport | Dans une gare | Dans un port | Dans une fête foraine | Dans une décharge
== a00 1
Combien d'yeux a Bob Razowski ? | 1 | 2 | 3 | 4 | 5
De quelle couleur est la fourrure de Sulli ? | Bleue avec des taches violettes | Rouge à rayures noires | Verte à pois jaunes | Orange unie | Blanche et grise
Quel surnom Sulli donne-t-il à la petite fille de Monstres & Cie ? | Bouh | Lili | Molly | Riley | Coco
Par où les monstres passent-ils pour faire peur aux enfants ? | La porte du placard | La fenêtre | La cheminée | Le robinet | Le miroir
Quel animal est Nemo ? | Un poisson-clown | Un poisson-chat | Un hippocampe | Un piranha | Une truite
Comment s'appelle le papa de Nemo ? | Marin | Gill | Bruce | Crush | Hank
De quoi souffre Dory ? | Elle perd la mémoire | Elle a le vertige | Elle est myope | Elle bégaie | Elle a toujours faim
Quel animal est Bruce dans Le Monde de Nemo ? | {Requin} | {Dauphin} | {Baleine} | {Pieuvre} | {Crabe}
Quel animal est Crush dans Le Monde de Nemo ? | {Tortue} | {Requin} | {Crevette} | {Phoque} | {Homard}
De quelle couleur est le costume de la famille Indestructible ? | Rouge | Bleu | Vert | Jaune | Violet
Quel est le pouvoir de Flèche ? | Courir très vite | Voler | Devenir invisible | S'étirer | Cracher du feu
Quel est le pouvoir de Violette ? | Devenir invisible | S'étirer | Geler les choses | Courir très vite | Lire les pensées
Que fabrique Frozone avec son pouvoir ? | {Glaçon} | {Feu} | {Éclair} | {Tornade} | {Rocher}
Quelle est la couleur de Flash McQueen ? | Rouge | Bleu | Vert | Noir | Blanc
Comment s'appelle la dépanneuse rouillée de Cars ? | Martin | Doc | Luigi | Mack | Guido
Quel animal est Rémy ? | {Rat} | {Souris} | {Hamster} | {Écureuil} | {Hérisson}
Quel métier Rémy rêve-t-il de faire ? | Cuisinier | Pompier | Peintre | Médecin | Pilote
Dans quelle ville se passe Ratatouille ? | Paris | Lyon | Marseille | Nice | Bordeaux
Où Rémy se cache-t-il pour guider Linguini ? | Sous sa toque | Dans sa poche | Dans sa manche | Dans une casserole | Sous la table
Quel est le travail de WALL-E sur la Terre ? | Compacter les déchets | Planter des arbres | Conduire un taxi | Réparer les routes | Livrer des pizzas
Comment s'appelle le robot blanc dont WALL-E tombe amoureux ? | Ève | Mo | Zoé | Auto | Luna
Que tient Ève pour prouver que la vie est revenue sur Terre ? | {Plante en pot} | {Œuf} | {Papillon} | {Pomme} | {Poisson bleu}
Grâce à quoi la maison de Carl s'envole-t-elle ? | {Ballon gonflable} | {Hélicoptère} | {Fusée} | {Oiseau} | {Tornade}
Comment s'appelle le jeune garçon de Là-haut ? | Russell | Miguel | Andy | Ian | Luca
Quel animal parle grâce à son collier dans Là-haut ? | {Chien} | {Chat roux} | {Oiseau} | {Lapin} | {Singe}
{Rat}{Poêle}{Fromage}Quel film se cache derrière ces images ? | Ratatouille | Cars | WALL-E | Monstres & Cie | Coco
{Requin}{Tortue}{Méduse}Quel film se cache derrière ces images ? | Le Monde de Nemo | Luca | 1001 pattes | Là-haut | Cars
{Voiture de course}{Drapeau à damier}{Trophée}Quel film se cache derrière ces images ? | Cars | Les Indestructibles | WALL-E | Toy Story | Ratatouille
{Maison}{Ballon gonflable}{Chien}Quel film se cache derrière ces images ? | Là-haut | Coco | Vice-Versa | Monstres & Cie | Ratatouille
{Robot}{Plante en pot}{Fusée}Quel film se cache derrière ces images ? | WALL-E | Cars | Toy Story | Les Indestructibles | Buzz l'Éclair

== a00 2
Quel monstre peut changer de couleur pour devenir invisible ? | Léon | Sulli | Bob | Célia | Waternoose
Quelle énergie les cris d'enfants produisent-ils à Monstropolis ? | De l'électricité | De l'eau | Du gaz | De la vapeur | De la magie
Qu'est-ce qui remplace les cris à la fin de Monstres & Cie ? | Les rires | Les larmes | Les chansons | Les rêves | Les bâillements
Quels animaux remplacent les cheveux de Célia ? | {Serpent} | {Abeille} | {Araignée} | {Pieuvre} | {Escargot}
Quel personnage Bob et Sulli rencontrent-ils en exil dans la neige ? | Le Yéti | Un ours polaire | Le père Noël | Un pingouin | Un viking
Quel est le métier de l'homme qui capture Nemo ? | Dentiste | Coiffeur | Cuisinier | Vétérinaire | Pêcheur
Dans quelle ville Nemo est-il emmené ? | Sydney | Miami | Honolulu | Tokyo | Perth
Dans quel pays se passe Le Monde de Nemo ? | {Australie} | {États-Unis} | {Mexique} | {Japon} | {Grèce}
Quel animal est Nigel, qui aide Marin et Dory ? | Un pélican | Un albatros | Un goéland | Un cormoran | Un flamant
Quel mot les mouettes du Monde de Nemo répètent-elles ? | À moi | Au vol | Poisson | Encore | Miam
Comment s'appelle le chef des poissons de l'aquarium du dentiste ? | Gill | Crush | Bruce | Marin | Hank
Quel est le nom de super-héroïne d'Hélène ? | Elastigirl | Wonder Mum | Violette | Mirage | Invisigirl
Comment s'appelle le bébé des Indestructibles ? | Jack-Jack | Buddy | Tim | Billy | Tony
Quel accessoire Edna Mode refuse-t-elle sur ses costumes ? | Les capes | Les masques | Les bottes | Les gants | Les ceintures
Qui est le méchant des Indestructibles ? | Syndrome | Frozone | L'Hypnotiseur | Zurg | Muntz
Quel numéro porte Flash McQueen ? | 95 | 43 | 51 | 86 | 24
Dans quelle ville Flash McQueen se retrouve-t-il coincé ? | Radiator Springs | Motor City | Porto Corsa | Dinoco City | Route Town
Quelle punition Flash McQueen reçoit-il à Radiator Springs ? | Refaire la route | Laver les voitures | Garder les tracteurs | Vendre des pneus | Repeindre la mairie
Que gagnait autrefois Doc Hudson ? | Des courses automobiles | Des concours de cuisine | Des élections | Des combats | Des concerts // Il a remporté trois Piston Cup.
Quelle célèbre route traverse l'histoire de Cars ? | La Route 66 | La Route 1 | La Nationale 7 | La Route 51 | La Panaméricaine
Quel est le métier de Guido et Luigi dans Cars ? | Ils vendent des pneus | Ils tiennent un café | Ils sont policiers | Ils peignent des voitures | Ils vendent de l'essence
Quel critique redouté vient dîner chez Gusteau ? | Anton Ego | Skinner | Horst | Émile | Django
Quelle est la devise du chef Gusteau ? | Tout le monde peut cuisiner | La cuisine est un combat | Le goût avant tout | Jamais sans beurre | Rien ne se perd
Comment s'appelle la cuisinière qui forme Linguini ? | Colette | Ève | Camille | Mirage | Célia
Comment Rémy dirige-t-il les gestes de Linguini ? | En tirant ses cheveux | En criant dans son oreille | En lui pinçant le nez | En tapant du pied | En lui écrivant des mots
Quel insecte est l'ami de WALL-E ? | Un cafard | Une fourmi | Un grillon | Un papillon | Une mouche
Comment s'appelle le vaisseau où vivent les humains de WALL-E ? | L'Axiom | L'Enterprise | L'Olympe | Le Nautilus | L'Horizon
Quel ancien métier faisait Carl dans Là-haut ? | Vendeur de ballons | Pilote d'avion | Facteur | Architecte | Dompteur
Comment s'appelle le grand oiseau coloré de Là-haut ? | Kevin | Doug | Alpha | Nigel | Becky // En fait, c'est une femelle !
Quel insigne manque à Russell ? | L'aide aux personnes âgées | La natation | Le feu de camp | La navigation | Le secourisme
Quel animal distrait sans arrêt les chiens de Là-haut ? | {Écureuil} | {Chat noir} | {Lapin} | {Oiseau} | {Souris}
Où Carl veut-il poser sa maison ? | Aux Chutes du Paradis | Au sommet de l'Everest | Sur la Lune | Au pôle Nord | Sur une île déserte
Dans Presto, quel animal affamé se venge de son magicien ? | {Lapin} | {Colombe} | {Souris} | {Chat noir} | {Canard} // Tant qu'il n'a pas sa carotte !

== a00 3
En quelle année sort Monstres & Cie aux États-Unis ? | 2001 | 1999 | 2000 | 2003 | 2004
En quelle année sort Le Monde de Nemo ? | 2003 | 2001 | 2002 | 2005 | 2006
En quelle année sort Les Indestructibles ? | 2004 | 2001 | 2002 | 2006 | 2007
En quelle année sort Cars ? | 2006 | 2003 | 2004 | 2005 | 2009
En quelle année sort WALL-E ? | 2008 | 2005 | 2006 | 2007 | 2010
En quelle année sort Là-haut ? | 2009 | 2006 | 2007 | 2008 | 2011
Qui réalise Monstres & Cie ? | Pete Docter | John Lasseter | Andrew Stanton | Brad Bird | Lee Unkrich
Qui réalise Les Indestructibles ? | Brad Bird | Pete Docter | Andrew Stanton | John Lasseter | Mark Andrews
Qui réalise WALL-E ? | Andrew Stanton | Pete Docter | Brad Bird | John Lasseter | Dan Scanlon
Quel code d'alerte signale un objet d'enfant à Monstropolis ? | 2319 | 1138 | 113 | 911 | 4242
Comment s'appelle le patron de Monstres & Cie ? | Waternoose | Razowski | Hardscrabble | Fungus | Bogue
Quelle employée grincheuse réclame toujours ses rapports à Bob ? | Germaine | Célia | Colette | Edna | Lizzie // Elle dirige en secret la CDA.
Qui double Marin dans la version française ? | Franck Dubosc | Kad Merad | Gad Elmaleh | Guillaume Canet | Jamel Debbouze
Qui prête sa voix à Dory en version originale ? | Ellen DeGeneres | Bonnie Hunt | Joan Cusack | Holly Hunter | Whoopi Goldberg
Quelle adresse Dory retient-elle ? | 42 Wallaby Way, Sydney | 24 Wallaby Way, Perth | 42 Coral Street, Sydney | 12 Ocean Drive, Sydney | 95 Reef Road, Brisbane
Comment s'appelle la mère de Nemo ? | Corail | Perle | Jenny | Destinée | Anémone
Comment s'appelle la nièce du dentiste, terreur des poissons ? | Darla | Hannah | Molly | Bonnie | Tilly
Quelle célébrité double Edna Mode en français ? | Amanda Lear | Catherine Deneuve | Line Renaud | Mireille Darc | Arielle Dombasle
Qui prête sa voix à Edna Mode en version originale ? | Brad Bird | John Lasseter | Holly Hunter | Pete Docter | Samuel L. Jackson // Le réalisateur du film en personne !
Quel est le vrai nom de famille des Indestructibles ? | Parr | Best | Deavor | Pine | Lightfoot
Quel méchant surgit du sol à la fin des Indestructibles ? | Le Démolisseur | L'Hypnotiseur | Syndrome | Mirage | Bombe Voyage
Qui double Flash McQueen en français dans Cars ? | Guillaume Canet | Gilles Lellouche | Jean Dujardin | Romain Duris | Kad Merad
Quelle star d'Hollywood et pilote prête sa voix à Doc Hudson ? | Paul Newman | Steve McQueen | Clint Eastwood | Robert Redford | Harrison Ford
Quel modèle de voiture est Sally ? | Une Porsche 911 | Une Ferrari F40 | Une Mustang | Une Corvette | Une Coccinelle
Quel est le sponsor de Flash McQueen ? | Rust-eze | Dinoco | Leak Less | Hostile Takeover | Allinol
Qui chante Le Festin dans Ratatouille ? | Camille | Zaz | Olivia Ruiz | Édith Piaf | Vanessa Paradis
Quel souvenir la ratatouille réveille-t-elle chez Anton Ego ? | Son enfance chez sa mère | Son premier amour | Son service militaire | Ses vacances à la mer | Son premier article
Quel lien secret unit Linguini à Gusteau ? | C'est son fils | C'est son frère | C'est son neveu | C'est son élève | C'est son filleul
Quel film musical WALL-E regarde-t-il sur sa vieille cassette ? | Hello, Dolly! | Grease | Mary Poppins | West Side Story | Chantons sous la pluie
Quelle grande entreprise a couvert la Terre de déchets dans WALL-E ? | Buy n Large | Dinoco | Allinol | Omni Shop | Star Command
Comment s'appelle le petit robot nettoyeur maniaque de WALL-E ? | M-O | Auto | GO-4 | BURN-E | HAL
Qui double Carl dans la version française de Là-haut ? | Charles Aznavour | Michel Galabru | Jean Rochefort | Claude Rich | Pierre Richard
Quel festival Là-haut a-t-il ouvert en 2009 ? | Cannes | Venise | Berlin | Deauville | Annecy
Comment s'appelle l'explorateur que Carl admirait enfant ? | Charles Muntz | Henry Waternoose | Auguste Gusteau | Finn McMissile | Buddy Pine
Quel court métrage met en scène de petits oiseaux moqueurs sur un fil ? | Drôles d'oiseaux sur une ligne à haute tension | Piper | Passages nuageux | Saute-mouton | Extra-terrien
Dans Passages nuageux, quel oiseau livre les bébés créés par les nuages ? | Une cigogne | Un pélican | Un cygne | Une oie | Un hibou

== a10 1
Quelles émotions vivent dans la tête de Riley ? | Joie, Tristesse, Colère, Peur et Dégoût | Joie, Amour, Haine, Envie et Peur | Calme, Colère, Honte, Joie et Ennui | Tristesse, Surprise, Amour, Joie et Peur | Courage, Peur, Joie, Honte et Dégoût
De quelle couleur est Tristesse ? | Bleue | Rouge | Verte | Violette | Jaune
De quelle couleur est Colère ? | Rouge | Bleu | Vert | Violet | Jaune
De quelle couleur est Dégoût ? | Verte | Rouge | Bleue | Jaune | Orange
Que se passe-t-il sur la tête de Colère quand il explose ? | {Feu} | {Goutte d'eau} | {Flocon} | {Tornade} | {Rose}
Comment s'appelle l'ami imaginaire de Riley ? | Bing Bong | Ding Dong | Lotso | Pouchy | King Kong
Quel ours en peluche est le méchant de Toy Story 3 ? | Lotso | Baloo | Bing Bong | Ted | Bouboule
Quel fruit Lotso sent-il ? | {Fraise} | {Banane} | {Pomme} | {Ananas} | {Citron}
À qui Andy donne-t-il ses jouets ? | Bonnie | Molly | Riley | Hannah | Bouh
Comment s'appelle l'amoureux de Barbie dans Toy Story 3 ? | Ken | Buzz | Duke | Andy | Rex
Quel est l'instrument de Miguel ? | {Guitare} | {Violon} | {Trompette} | {Piano} | {Accordéon}
Dans quel pays se passe Coco ? | {Mexique} | {Espagne} | {Cuba} | {Pérou} | {Brésil}
Où Miguel se retrouve-t-il par magie ? | Au Pays des morts | Au Pays imaginaire | Dans l'espace | Sous la mer | Dans le futur
Quel animal est Dante, l'ami de Miguel ? | {Chien} | {Chat noir} | {Cheval} | {Singe} | {Renard}
De quelle couleur sont les cheveux de Merida ? | Roux | Blonds | Bruns | Noirs | Blancs
Quelle est l'arme préférée de Merida ? | {Arc et flèche} | {Épées} | {Hache} | {Trident} | {Marteau}
En quel animal la mère de Merida est-elle transformée ? | {Ours brun} | {Loup} | {Cerf} | {Cygne} | {Renard}
Quel animal est Hank dans Le Monde de Dory ? | {Pieuvre} | {Phoque} | {Tortue} | {Requin} | {Homard}
Qui Dory recherche-t-elle dans Le Monde de Dory ? | Ses parents | Son frère | Nemo | Un trésor | Son chien
Quel animal est Arlo ? | {Diplodocus} | {Tyrannosaure} | {Dragon} | {Crocodile} | {Tortue} // Un dinosaure au long cou : un apatosaure.
Où Bob et Sulli se rencontrent-ils dans Monstres Academy ? | À l'université | À la plage | À l'usine | Au restaurant | À l'hôpital
Quel objet jetable devient un jouet dans Toy Story 4 ? | {Fourchette} | {Tasse} | {Brocoli} | {Bougie} | {Chaussure}
Quel jouet a disparu pendant des années avant de revenir dans Toy Story 4 ? | La Bergère | Jessie | Rex | Zig Zag | Bayonne
Qui garde les enfants dans Les Indestructibles 2 ? | Bob, le papa | Hélène, la maman | Edna | Frozone | Une nounou
{Crâne}{Guitare}{Chien}Quel film se cache derrière ces images ? | Coco | Rebelle | Toy Story 3 | Soul | Le Voyage d'Arlo
{Arc et flèche}{Ours brun}{Couronne}Quel film se cache derrière ces images ? | Rebelle | En avant | Coco | Là-haut | Alerte rouge
{Pieuvre}{Coquillage}{Poisson bleu}Quel film se cache derrière ces images ? | Le Monde de Dory | Luca | Cars 2 | Élémentaire | Ratatouille
Quel métier Martin découvre-t-il malgré lui dans Cars 2 ? | Espion | Pompier | Cuisinier | Chanteur | Pilote d'avion

== a10 2
De quelle ville du monde part le Grand Prix de Cars 2 ? | Tokyo | Paris | New York | Pékin | Berlin
Quel est le nom de l'espion britannique de Cars 2 ? | Finn McMissile | James Bolide | Francesco Bernoulli | Jackson Storm | Smokey
Quel rival italien défie Flash McQueen dans Cars 2 ? | Francesco Bernoulli | Luigi | Guido | Jackson Storm | Chick Hicks
Quelle jeune voiture bat Flash McQueen dans Cars 3 ? | Jackson Storm | Cruz Ramirez | Le King | Chick Hicks | Francesco Bernoulli
Comment s'appelle l'entraîneuse de Flash dans Cars 3 ? | Cruz Ramirez | Sally | Holley Shiftwell | Lizzie | Flo
Dans quelle langue Buzz se met-il à parler dans Toy Story 3 ? | En espagnol | En italien | En japonais | En allemand | En russe
Comment s'appelle la crèche de Toy Story 3 ? | Sunnyside | Happyland | Radiator Springs | Rainbow | Pizza Planet
Pourquoi Andy se sépare-t-il de ses jouets ? | Il part à l'université | Il déménage à l'étranger | Il n'aime plus Woody | Il se marie | Il a perdu un pari
Quel danger menace les jouets à la décharge de Toy Story 3 ? | Un incinérateur | Un crocodile | Une inondation | Un ouragan | Un robot
Comment s'appelle la poupée au mécanisme cassé de Toy Story 4 ? | Gabby Gabby | Barbie | Jessie | Dolly | La Bergère
Quel véhicule conduit Duke Caboom ? | Une moto | Un avion | Un camion | Un bateau | Une fusée
De quel pays vient Duke Caboom ? | {Canada} | {États-Unis} | {Australie} | {France} | {Royaume-Uni}
Où Fourchette croit-il être à sa place ? | Dans la poubelle | Dans un tiroir | Dans le jardin | Sur une étagère | Dans l'espace
Comment s'appelle la mère de Merida ? | Elinor | Fergus | Laurel | Imelda | Ming
Combien de frères a Merida ? | 3 | 1 | 2 | 4 | 5 // Des triplés !
Comment s'appelle l'ours maléfique de Rebelle ? | Mor'du | Lotso | Angus | Koda | Fergus
Quel gâteau de la sorcière provoque une catastrophe dans Rebelle ? | Un gâteau qui transforme en ours | Un gâteau qui endort | Un gâteau qui rend invisible | Un gâteau qui rétrécit | Un gâteau qui explose
Quelle partie de son corps le père de Merida a-t-il perdue ? | Une jambe | Un bras | Un œil | Une oreille | Un doigt
Comment s'appelle la fraternité de Bob et Sulli ? | Oozma Kappa | Roar Omega Roar | Alpha Peur | Jaws Theta Chi | Python Nu Kappa
Quelle matière Bob veut-il étudier à l'université des monstres ? | La terreur | La cuisine | La musique | Le sport | Les mathématiques
De quel État froid la famille de Riley déménage-t-elle ? | Le Minnesota | L'Alaska | Le Texas | La Floride | Le Maine
Dans quelle ville Riley emménage-t-elle ? | San Francisco | New York | Los Angeles | Chicago | Seattle
Quel sport pratique Riley ? | Le hockey sur glace | Le football | Le tennis | La danse | Le ski
Quel aliment sur une pizza dégoûte Riley à San Francisco ? | {Brocoli} | {Ananas} | {Champignon} | {Aubergine} | {Poisson bleu}
Que pleure Bing Bong ? | Des bonbons | Des perles | De la limonade | Des paillettes | Des pièces
Quel animal Bing Bong rappelle-t-il avec sa trompe ? | {Éléphant} | {Girafe} | {Hippopotame} | {Cochon} | {Rhinocéros}
Comment s'appelle le petit humain du Voyage d'Arlo ? | Spot | Rocky | Tim | Kid | Buck
Quel est le métier des tyrannosaures du Voyage d'Arlo ? | Éleveurs de bisons | Pêcheurs | Bûcherons | Mineurs | Chasseurs de trésor
Quel animal est Destinée dans Le Monde de Dory ? | Un requin-baleine | Un béluga | Une raie | Une otarie | Un dauphin
Quel objet guide Dory jusqu'à chez ses parents ? | {Coquillage} | {Boussole} | {Lanterne} | {Étoile} | {Clé}
Quel chanteur célèbre Miguel admire-t-il ? | Ernesto de la Cruz | Hector Rivera | Julio | Felipe | Santiago
Qui est Hector pour Miguel ? | Son arrière-arrière-grand-père | Son père | Son oncle | Son cousin | Son grand-père
Que fabrique la famille Rivera ? | {Chaussure} | {Guitare} | {Bougie} | {Gâteau} | {Livre}
De quoi est fait le pont vers le Pays des morts ? | De pétales de fleurs | De glace | D'os | De bougies | D'arc-en-ciel
Quel animal Jack-Jack affronte-t-il dans le jardin ? | {Raton laveur} | {Écureuil} | {Chat roux} | {Renard} | {Blaireau}
Que devient le petit raviolis du court métrage Bao ? | Il prend vie | Il s'envole | Il devient un dragon | Il se transforme en or | Il chante de l'opéra

== a10 3
En quelle année sort Toy Story 3 ? | 2010 | 2008 | 2009 | 2012 | 2013
En quelle année sort Rebelle ? | 2012 | 2010 | 2011 | 2014 | 2015
En quelle année sort Monstres Academy ? | 2013 | 2011 | 2012 | 2014 | 2016
En quelle année sort Vice-Versa ? | 2015 | 2012 | 2013 | 2014 | 2017
En quelle année sort Coco ? | 2017 | 2014 | 2015 | 2016 | 2019
En quelle année sort Les Indestructibles 2 ? | 2018 | 2014 | 2015 | 2016 | 2019
Combien d'années séparent les sorties des deux films des Indestructibles ? | 14 | 5 | 8 | 10 | 18
Quels sont les deux films Pixar sortis en 2015 ? | Vice-Versa et Le Voyage d'Arlo | Coco et Cars 3 | Rebelle et Cars 2 | Monstres Academy et Le Monde de Dory | Toy Story 4 et Coco
Qui réalise Vice-Versa ? | Pete Docter | Lee Unkrich | Brad Bird | Andrew Stanton | Dan Scanlon
Qui réalise Coco ? | Lee Unkrich | Pete Docter | Peter Sohn | Josh Cooley | Enrico Casarosa
Qui réalise Monstres Academy ? | Dan Scanlon | Pete Docter | Lee Unkrich | Andrew Stanton | Peter Sohn
Qui réalise Toy Story 4 ? | Josh Cooley | John Lasseter | Lee Unkrich | Andrew Stanton | Angus MacLane
Qui réalise Le Voyage d'Arlo ? | Peter Sohn | Dan Scanlon | Domee Shi | Mark Andrews | Brad Bird
Quelle réalisatrice a imaginé l'histoire de Rebelle ? | Brenda Chapman | Domee Shi | Jennifer Lee | Madeline Sharafian | Kristen Lester
Quelle actrice double Joie dans la version française de Vice-Versa ? | Charlotte Le Bon | Mélanie Laurent | Marilou Berry | Marion Cotillard | Audrey Tautou
Quel acteur double Peur dans la version française de Vice-Versa ? | Pierre Niney | Gilles Lellouche | Kev Adams | François Civil | Omar Sy
Quelle actrice double la doyenne Hardscrabble en français ? | Catherine Deneuve | Isabelle Huppert | Fanny Ardant | Amanda Lear | Nathalie Baye
Quelle actrice double Merida en français ? | Bérénice Bejo | Marion Cotillard | Audrey Lamy | Louise Bourgoin | Mélanie Laurent
Quel acteur prête sa voix à Duke Caboom en version originale ? | Keanu Reeves | Ryan Reynolds | Jim Carrey | Tom Cruise | Chris Pratt
Quelle chanteuse double Gabby Gabby en français ? | Angèle | Louane | Aya Nakamura | Clara Luciani | Camille
Quelle chanson de Coco gagne un Oscar ? | Ne m'oublie pas | Un poco loco | La Llorona | Je suis ton ami | Proud Corazón // Remember Me en version originale.
Quelle artiste peintre mexicaine apparaît dans Coco ? | Frida Kahlo | Tina Modotti | María Izquierdo | Leonora Carrington | Remedios Varo
Comment s'appelle la créature ailée d'Imelda dans Coco ? | Pepita | Dante | Coco | Rosita | Victoria
Quelle ville Miguel habite-t-il dans Coco ? | Santa Cecilia | Guadalajara | Oaxaca | Acapulco | Santa Fe
Comment s'appelle le cheval de Merida ? | Angus | Pile Poil | Hamish | Hubert | Lancelot
Quel court métrage Pixar raconte l'histoire d'un petit bécasseau ? | Piper | Lou | Lava | La Luna | Bao
Quels sont les héros du court métrage Lava ? | Des volcans | Des dragons | Des dinosaures | Des pompiers | Des crabes
Quel métier familial découvre-t-on dans le court métrage La Luna ? | Balayer les étoiles de la Lune | Réparer des fusées | Peindre le ciel | Allumer le Soleil | Pêcher des comètes
Quel méchant contrôle les gens par les écrans dans Les Indestructibles 2 ? | L'Hypnotiseur | Syndrome | Le Démolisseur | Bombe Voyage | Mirage
Qui se cache derrière l'Hypnotiseur ? | Evelyn Deavor | Winston Deavor | Edna Mode | Mirage | Voyd
Quel numéro Cruz Ramirez porte-t-elle à la fin de Cars 3 ? | 51 | 95 | 43 | 20 | 86 // Celui de Doc Hudson.
Quel animal est Bailey dans Le Monde de Dory ? | Un béluga | Un requin-baleine | Une otarie | Une loutre | Un morse
Dans quelle ville les poissons du Monde de Dory doivent-ils être envoyés par camion ? | Cleveland | Chicago | Miami | Boston | Denver

== a20 1
Que devient Mei quand elle s'énerve dans Alerte rouge ? | Un panda roux géant | Un dragon | Un tigre | Un ours blanc | Un gorille
Que devient Luca quand il touche l'eau ? | Un monstre marin | Un poisson rouge | Une grenouille | Un dauphin | Un fantôme
Dans quel pays se passe Luca ? | {Italie} | {Espagne} | {Grèce} | {France} | {Portugal}
Quel véhicule fait rêver Luca et Alberto ? | {Scooter} | {Voiture de course} | {Vélo} | {Avion} | {Hélicoptère} // Une Vespa !
De quel instrument joue Joe dans Soul ? | {Piano} | {Guitare} | {Trompette} | {Violon} | {Saxophone}
Dans le corps de quel animal Joe se réveille-t-il dans Soul ? | {Chat roux} | {Chien} | {Oiseau} | {Souris} | {Lapin}
Quelle créature magique sont Ian et Barley ? | Des elfes | Des nains | Des trolls | Des sirènes | Des centaures
Quelle partie de leur père Ian et Barley font-ils revenir en premier ? | Les jambes | La tête | Les mains | Le ventre | Les oreilles
De quel élément est Flam ? | {Feu} | {Goutte d'eau} | {Nuage} | {Arbre} | {Rocher}
De quel élément est Flack ? | {Goutte d'eau} | {Feu} | {Nuage} | {Arbre} | {Éclair}
Que fait Flack très souvent dans Élémentaire ? | Il pleure | Il dort | Il se met en colère | Il chante faux | Il s'évapore exprès
De quelle couleur est Anxiété ? | Orange | Bleue | Verte | Rouge | Rose
Quelle émotion est toujours avachie sur son canapé dans Vice-Versa 2 ? | Ennui | Envie | Embarras | Joie | Colère
Quelle nouvelle émotion est énorme, rose et très timide ? | Embarras | Envie | Ennui | Anxiété | Nostalgie
Dans quel animal robot l'esprit de Mabel est-il transféré ? | {Castor} | {Loutre} | {Écureuil} | {Raton laveur} | {Blaireau}
Quel animal est le roi Georges dans Jumpers ? | {Castor} | {Lion} | {Cerf} | {Ours brun} | {Grenouille}
Quel appareil rivalise avec les jouets dans Toy Story 5 ? | Une tablette | Une console | Un téléviseur | Un drone | Une montre connectée
Quel animal inspire la forme de la tablette Lilypad ? | {Grenouille} | {Panda} | {Chat roux} | {Canard} | {Tortue}
À quelle petite fille appartiennent les jouets dans Toy Story 5 ? | Bonnie | Riley | Molly | Mei | Bouh
Où Elio rêve-t-il d'aller ? | Dans l'espace | Au fond de la mer | Au pôle Sud | Dans la jungle | Au Japon
Qui enlève Elio ? | Des extraterrestres | Des pirates | Des espions | Des robots | Des fantômes
Quel animal robot accompagne Buzz dans le film Buzz l'Éclair ? | {Chat roux} | {Chien} | {Hibou} | {Lapin} | {Singe}
{Castor}{Robot}{Arbre}Quel film se cache derrière ces images ? | Jumpers | WALL-E | Elio | Rebelle | Buzz l'Éclair
{Feu}{Goutte d'eau}{Cœur rouge}Quel film se cache derrière ces images ? | Élémentaire | Soul | Luca | En avant | Elio
{Piano}{Fantôme}{Chat roux}Quel film se cache derrière ces images ? | Soul | Luca | Vice-Versa 2 | Alerte rouge | Jumpers
{Scooter}{Spaghettis}{Vague}Quel film se cache derrière ces images ? | Luca | Élémentaire | Cars 3 | Coco | Ratatouille
{Soucoupe volante}{Étoile}{Appareil photo}Quel jeune héros Pixar est pris pour l'ambassadeur de la Terre ? | Elio | Luca | Ian | Miguel | Russell

== a20 2
Comment s'appelle le village de Luca ? | Portorosso | Portofino | Portobello | Santa Cecilia | Porto Corsa
Comment s'appelle le meilleur ami de Luca ? | Alberto | Ercole | Massimo | Ugo | Marco
Comment s'appelle la fille aux cheveux roux qui aide Luca ? | Giulia | Daniela | Bianca | Sofia | Chiara
Quelle formule Alberto utilise-t-il pour faire taire ses peurs ? | Silenzio, Bruno ! | Basta, Mario ! | Avanti, Luigi ! | Ciao, Paolo ! | Andiamo, Marco !
Quelle épreuve gourmande fait partie de la course de Luca ? | Manger des pâtes | Avaler une pizza | Croquer des citrons | Boire du lait | Manger des glaces
Dans quelle ville vit Mei ? | Toronto | Vancouver | New York | Montréal | San Francisco
Comment s'appelle le groupe préféré de Mei et ses amies ? | 4*Town | 5*Boys | Red Pandas | Moon Boys | Sky Dome
Quel monument la famille de Mei entretient-elle ? | Un temple | Un château | Un phare | Un théâtre | Un moulin
Comment s'appelle la mère de Mei ? | Ming | Mulan | Lin | Abby | Priya
Que se passe-t-il quand Mei se calme ? | Elle redevient humaine | Elle s'endort | Elle rapetisse | Elle devient invisible | Elle oublie tout
Quel est le numéro de l'âme qui ne veut pas aller sur Terre dans Soul ? | 22 | 7 | 13 | 42 | 95
Dans quelle ville vit Joe ? | New York | Chicago | La Nouvelle-Orléans | Los Angeles | Boston
Quel est le métier de Joe au début de Soul ? | Professeur de musique | Chauffeur de taxi | Coiffeur | Cuisinier | Facteur
Dans quoi Joe tombe-t-il au début de Soul ? | Une bouche d'égout | Une piscine | Un escalier | Un lac gelé | Une fontaine
Comment s'appelle le lieu où les âmes se préparent à naître ? | Le Grand Avant | Le Grand Après | Le Pays des morts | Le Communivers | Le Quartier général
Combien de temps le sort ramène-t-il le père dans En avant ? | 24 heures | 1 heure | 12 heures | 3 jours | 1 semaine
Quel objet magique les frères cherchent-ils dans En avant ? | Une pierre de phénix | Une épée | Une couronne | Un miroir | Un anneau
Quel animal de compagnie a la famille Lightfoot ? | {Dragon} | {Chien} | {Chat noir} | {Cheval} | {Hibou}
Comment s'appelle le van de Barley ? | Guinevere | Excalibur | Morgane | Pégase | Viviane
Quelle créature est le beau-père policier d'En avant ? | Un centaure | Un cyclope | Un troll | Un minotaure | Un gobelin
Que cherchent les licornes d'En avant dans les rues ? | À manger dans les poubelles | De l'or | Leur corne | Des enfants | Un château
Comment s'appelle la grande ville d'Élémentaire ? | Element City | Fireland | Hydropolis | Volcano City | Zootopie
Que tiennent les parents de Flam ? | Une boutique | Un hôtel | Une école | Un cirque | Un garage
Quel est le métier de Flack ? | Inspecteur | Pompier | Plombier | Musicien | Professeur
Quel art Flam maîtrise-t-elle avec sa chaleur ? | Le travail du verre | La poterie | La forge | La cuisine | La peinture
Quel sport Riley veut-elle réussir au camp de Vice-Versa 2 ? | Le hockey | Le basket | Le tennis | La gymnastique | La natation
Quel événement fait débarquer de nouvelles émotions dans Vice-Versa 2 ? | La puberté | Un mariage | La rentrée au CP | Un accident | Un déménagement
Quelle petite émotion turquoise a de grands yeux jaloux ? | Envie | Ennui | Embarras | Peur | Nostalgie
Quelle vieille dame arrive trop tôt au Quartier général dans Vice-Versa 2 ? | Nostalgie | Sagesse | Tendresse | Mélancolie | Patience
Avec qui Elio vit-il sur Terre ? | Sa tante | Son grand-père | Son frère | Son oncle | Sa grand-mère
Comment s'appelle le meilleur ami extraterrestre d'Elio ? | Glordon | Grigon | Zurg | Ooooo | Sox
Que porte Elio sur un œil ? | Un cache-œil | Un monocle | Une loupe | Un masque de ski | Des lunettes cassées
Comment s'appelle le chat robot de Buzz l'Éclair ? | Sox | Rex | Mittens | Félix | Lucky
Qui dirige les jouets de Bonnie dans Toy Story 5 ? | Jessie | Woody | Rex | Buzz | Fourchette
Que veut sauver Mabel dans Jumpers ? | Une clairière | Un zoo | Une plage | Une école | Un musée

== a20 3
En quelle année sort En avant ? | 2020 | 2018 | 2019 | 2021 | 2022
En quelle année sort Luca ? | 2021 | 2019 | 2020 | 2022 | 2023
En quelle année sort Alerte rouge ? | 2022 | 2019 | 2020 | 2021 | 2024
En quelle année sort Élémentaire ? | 2023 | 2020 | 2021 | 2022 | 2025
En quelle année sort Vice-Versa 2 ? | 2024 | 2021 | 2022 | 2023 | 2026
En quelle année sort Elio ? | 2025 | 2022 | 2023 | 2024 | 2026
Quels sont les deux films Pixar sortis en 2026 ? | Jumpers et Toy Story 5 | Elio et Jumpers | Vice-Versa 2 et Elio | Toy Story 5 et Coco 2 | Élémentaire et Elio
Combien de longs métrages Pixar compte-t-il avec Toy Story 5 ? | 31 | 19 | 24 | 27 | 40
Qui réalise En avant ? | Dan Scanlon | Peter Sohn | Pete Docter | Domee Shi | Angus MacLane
Qui réalise Luca ? | Enrico Casarosa | Dan Scanlon | Peter Sohn | Lee Unkrich | Daniel Chong
Qui réalise Alerte rouge ? | Domee Shi | Brenda Chapman | Kelsey Mann | Enrico Casarosa | Madeline Sharafian
Qui réalise Vice-Versa 2 ? | Kelsey Mann | Pete Docter | Domee Shi | Josh Cooley | Dan Scanlon
Qui réalise Buzz l'Éclair (2022) ? | Angus MacLane | Andrew Stanton | John Lasseter | Josh Cooley | Peter Sohn
Qui réalise Toy Story 5 ? | Andrew Stanton | John Lasseter | Josh Cooley | Lee Unkrich | Angus MacLane
Qui réalise Jumpers ? | Daniel Chong | Domee Shi | Kelsey Mann | Peter Sohn | Enrico Casarosa
Quel acteur prête sa voix à Ian en version originale dans En avant ? | Tom Holland | Chris Pratt | Chris Evans | Timothée Chalamet | Zac Efron
Quel acteur prête sa voix à Barley en version originale dans En avant ? | Chris Pratt | Tom Holland | Chris Hemsworth | Jack Black | Seth Rogen
Quel acteur prête sa voix à Joe en version originale dans Soul ? | Jamie Foxx | Will Smith | Denzel Washington | Eddie Murphy | Samuel L. Jackson
Quel acteur double Joe en français dans Soul ? | Omar Sy | Jamel Debbouze | Kad Merad | Pierre Niney | Gad Elmaleh
Quelle actrice double Flam en français ? | Adèle Exarchopoulos | Charlotte Le Bon | Léa Seydoux | Mallory Wanecque | Louane
Quel acteur double Flack en français ? | Vincent Lacoste | Pierre Niney | François Civil | Omar Sy | Artus
Quelle actrice double Mabel en français dans Jumpers ? | Mallory Wanecque | Adèle Exarchopoulos | Laura Felpin | Alison Wheeler | Melha Bedia
Quel humoriste double le roi Georges en français dans Jumpers ? | Artus | Jonathan Cohen | Kev Adams | Franck Dubosc | Jamel Debbouze
Quelle humoriste double Lilypad en français dans Toy Story 5 ? | Laura Felpin | Florence Foresti | Alison Wheeler | Melha Bedia | Marine Leonardi
Quelle chanteuse a coécrit les chansons de 4*Town dans Alerte rouge ? | Billie Eilish | Taylor Swift | Dua Lipa | Ariana Grande | Adele // Avec son frère Finneas.
Combien de chanteurs compte le groupe 4*Town ? | 5 | 3 | 4 | 6 | 7 // Malgré le 4 de leur nom !
En quelle année se passe Alerte rouge ? | 2002 | 1992 | 1998 | 2010 | 2022
Quel duo a composé la musique du Grand Avant dans Soul ? | Trent Reznor et Atticus Ross | Hans Zimmer et Pharrell Williams | Elton John et Tim Rice | Daft Punk | Kristen et Robert Lopez
Comment s'appelle le chat de Giulia dans Luca ? | Machiavelli | Garibaldi | Pavarotti | Leonardo | Caruso
Quel tyran gagne toujours la course de Portorosso ? | Ercole | Massimo | Alberto | Ciccio | Guido
De quelle planète règne Lord Grigon dans Elio ? | Hylurg | Pandora | T'Kani Prime | Zorg | Krypton
Comment s'appelle l'alliance extraterrestre qui accueille Elio ? | Le Communivers | La Fédération | Star Command | L'Axiom | Le Grand Avant
Quel est le métier de la tante d'Elio ? | Militaire | Pilote de ligne | Institutrice | Médecin | Cuisinière // Elle est major dans l'armée de l'air.
Qui se cache sous l'armure de Zurg dans Buzz l'Éclair ? | Un Buzz plus âgé | Son père | Son frère | Un robot vide | Izzy
Quelle fleur rare Flam rêvait-elle de voir enfant ? | La vivisteria | Le tournesol bleu | La rose de feu | L'orchidée de glace | Le lys d'eau
Quel festival Élémentaire a-t-il clôturé en 2023 ? | Cannes | Venise | Annecy | Deauville | Berlin
Quel est le rôle de Rouleau Pote dans Toy Story 5 ? | Apprendre la propreté aux petits | Compter jusqu'à cent | Raconter des histoires | Surveiller le jardin | Donner la météo
Comment s'appelle la petite-fille d'Alisha qui aide Buzz en 2022 ? | Izzy | Darby | Mo | Bonnie | Riley
`;
window.QCM_IMAGES = {"Abeille": "abeille", "Accordéon": "accordeon", "Allemagne": "allemagne", "Ananas": "ananas", "Appareil photo": "appareil-photo", "Araignée": "araignee", "Arbre": "arbre", "Arc et flèche": "arc-et-fleche", "Aubergine": "aubergine", "Australie": "australie", "Avion": "avion", "Baleine": "baleine", "Ballon gonflable": "ballon-gonflable", "Banane": "banane", "Blaireau": "blaireau", "Bonhomme de neige": "bonhomme-de-neige", "Bougie": "bougie", "Boussole": "boussole", "Brocoli": "brocoli", "Brésil": "bresil", "Canada": "canada", "Canard": "canard", "Carotte": "carotte", "Castor": "castor", "Cerf": "cerf", "Champignon": "champignon", "Chapeau de cow-boy": "chapeau-de-cow-boy", "Chat noir": "chat-noir", "Chat roux": "chat-roux", "Chaussure": "chaussure", "Cheval": "cheval", "Chien": "chien", "Chine": "chine", "Chèvre": "chevre", "Citron": "citron", "Clé": "cle", "Clé à molette": "cle-a-molette", "Coccinelle": "coccinelle", "Cochon": "cochon", "Colombe": "colombe", "Coquillage": "coquillage", "Couronne": "couronne", "Crabe": "crabe", "Crevette": "crevette", "Criquet": "criquet", "Crocodile": "crocodile", "Crâne": "crane", "Cuba": "cuba", "Cygne": "cygne", "Cœur rouge": "coeur-rouge", "Dauphin": "dauphin", "Diplodocus": "diplodocus", "Dragon": "dragon", "Drapeau à damier": "drapeau-a-damier", "Escargot": "escargot", "Espagne": "espagne", "Extincteur": "extincteur", "Fantôme": "fantome", "Feu": "feu", "Flocon": "flocon", "Fourchette": "fourchette", "Fourmi": "fourmi", "Fraise": "fraise", "France": "france", "Fromage": "fromage", "Fusée": "fusee", "Girafe": "girafe", "Glaçon": "glacon", "Goutte d'eau": "goutte-d-eau", "Grenouille": "grenouille", "Grèce": "grece", "Guitare": "guitare", "Gâteau": "gateau", "Hache": "hache", "Hamburger": "hamburger", "Hamster": "hamster", "Hibou": "hibou", "Hippopotame": "hippopotame", "Homard": "homard", "Hélicoptère": "helicoptere", "Hérisson": "herisson", "Italie": "italie", "Japon": "japon", "Lanterne": "lanterne", "Lapin": "lapin", "Lion": "lion", "Livre": "livre", "Loup": "loup", "Loutre": "loutre", "Lézard": "lezard", "Maison": "maison", "Marteau": "marteau", "Mexique": "mexique", "Mouche": "mouche", "Mouton": "mouton", "Méduse": "meduse", "Nuage": "nuage", "Oiseau": "oiseau", "Os": "os", "Ours brun": "ours-brun", "Panda": "panda", "Papillon": "papillon", "Perroquet": "perroquet", "Phoque": "phoque", "Piano": "piano", "Pieuvre": "pieuvre", "Pingouin": "pingouin", "Pizza": "pizza", "Plante en pot": "plante-en-pot", "Poisson bleu": "poisson-bleu", "Pomme": "pomme", "Portugal": "portugal", "Poule": "poule", "Poêle": "poele", "Pérou": "perou", "Raisin": "raisin", "Rat": "rat", "Raton laveur": "raton-laveur", "Renard": "renard", "Requin": "requin", "Rhinocéros": "rhinoceros", "Robot": "robot", "Rocher": "rocher", "Rose": "rose", "Royaume-Uni": "royaume-uni", "Saxophone": "saxophone", "Scarabée": "scarabee", "Scooter": "scooter", "Scorpion": "scorpion", "Serpent": "serpent", "Singe": "singe", "Soleil": "soleil", "Soucoupe volante": "soucoupe-volante", "Souris": "souris", "Spaghettis": "spaghettis", "Suisse": "suisse", "Sushi": "sushi", "Taco": "taco", "Tasse": "tasse", "Tornade": "tornade", "Tortue": "tortue", "Trident": "trident", "Trompette": "trompette", "Trophée": "trophee", "Tyrannosaure": "tyrannosaure", "Vache": "vache", "Vague": "vague", "Violon": "violon", "Voiture de course": "voiture-de-course", "Vélo": "velo", "Éclair": "eclair", "Écureuil": "ecureuil", "Éléphant": "elephant", "Épées": "epees", "États-Unis": "etats-unis", "Étoile": "etoile", "Œuf": "oeuf"};

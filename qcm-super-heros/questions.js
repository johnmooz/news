/* Quiz Super-Héros : la banque de questions (facile à compléter).
   Une ligne = une question :  Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul.
   {Araignée} = une image de la liste QCM_IMAGES (tout en bas). Elle marche dans la question comme dans les réponses.
   == univers niveau : marvel, dc ou autres ; 1 facile, 2 moyen, 3 difficile. */
window.QCM_TEXTE = `
== marvel 1
Quel est le vrai nom de Spider-Man ? | Peter Parker | Tony Stark | Bruce Banner | Steve Rogers | Scott Lang
Quel animal a mordu Peter Parker et lui a donné ses pouvoirs ? | {Araignée} | {Scorpion} | {Fourmi} | {Serpent} | {Chauve-souris}
Quel est le vrai nom d'Iron Man ? | Tony Stark | Bruce Wayne | Reed Richards | Stephen Strange | Clint Barton
De quelle couleur devient Bruce Banner quand il se met en colère ? | Vert | Bleu | Violet | Orange | Noir // Le tout premier Hulk, en 1962, était gris !
Avec quel objet Thor se bat-il le plus souvent ? | {Marteau} | {Trident} | {Arc et flèche} | {Boomerang} | {Parapluie}
Quel objet Captain America lance-t-il sur ses ennemis ? | {Bouclier} | {Hache} | {Dague} | {Ancre} | {Frisbee}
Quel est le vrai nom de Captain America ? | Steve Rogers | Bucky Barnes | Sam Wilson | Peter Quill | Matt Murdock
Quelle arme utilise Œil-de-Faucon (Hawkeye) ? | {Arc et flèche} | {Épées} | {Boomerang} | {Marteau} | {Trident}
Dans les films des Gardiens de la Galaxie, à quel animal ressemble Rocket ? | {Raton laveur} | {Renard} | {Blaireau} | {Écureuil} | {Loutre} // Ne lui dites surtout pas, il déteste ça.
À quoi ressemble Groot ? | {Arbre} | {Cactus} | {Champignon} | {Rocher} | {Tournesol}
Quelle est la phrase préférée de Groot ? | Je s'appelle Groot | Groot a faim | Moi vouloir jouer | Groot tout casser | Bonjour, moi c'est Groot
Dans quel pays imaginaire règne Black Panther ? | Le Wakanda | La Latvérie | La Sokovie | Le Genosha | Asgard
Quel animal donne son nom au héros T'Challa ? | Une panthère | Un lion | Un guépard | Un tigre | Un lynx
Quel est le frère adoptif de Thor ? | Loki | Odin | Heimdall | Ultron | Hela
De quoi Thor est-il le dieu ? | {Éclair} | {Soleil} | {Vague} | {Feu} | {Volcan} // Thor est le dieu du tonnerre et de la foudre.
Quel super-vilain violet veut réunir toutes les pierres d'infinité ? | Thanos | Ultron | Le Bouffon Vert | Magnéto | Venom
Combien y a-t-il de pierres d'infinité dans les films Marvel ? | 6 | 3 | 4 | 7 | 10
Comment Thanos fait-il disparaître la moitié des êtres vivants ? | En claquant des doigts | En tapant du pied | En criant | En soufflant | En clignant des yeux
Comment s'appelle l'équipe formée par Iron Man, Thor, Hulk et Captain America ? | Les Avengers | Les X-Men | La Ligue de Justice | Les Gardiens de la Galaxie | Les Éternels
Que sort Wolverine de ses mains ? | Des griffes | Des flammes | Des toiles | Des lasers | Des fleurs
Quel héros peut rétrécir jusqu'à la taille d'un insecte ? | Ant-Man | Hulk | Vision | Falcon | War Machine
{Fourmi}{Super-héros}Quel héros se cache derrière ce rébus ? | Ant-Man | Spider-Man | Iron Man | Batman | Deadpool // « Ant » veut dire fourmi en anglais.
{Araignée}{Super-héros}Quel héros se cache derrière ce rébus ? | Spider-Man | Ant-Man | Black Panther | Batman | La Guêpe
{Œil}{Aigle}Quel archer des Avengers se cache derrière ce rébus ? | Œil-de-Faucon | Vision | Cyclope | Falcon | Star-Lord
Qui élève Peter Parker ? | Sa tante May | Sa grand-mère Rose | Son oncle Tony | Sa cousine Gwen | Son frère Harry
Dans quelle ville vit Spider-Man ? | New York | Los Angeles | Chicago | Paris | Londres
Comment Spider-Man se déplace-t-il entre les immeubles ? | Avec des toiles | Avec une cape | Avec un jetpack | En moto volante | Avec des ailes
Quel est le métier de Stephen Strange avant de devenir magicien ? | Chirurgien | Avocat | Policier | Pilote | Cuisinier
Qui est le chef d'école qui a fondé les X-Men ? | Le professeur Xavier | Le docteur Fatalis | Nick Fury | Le docteur Octopus | Odin
Sur quoi se déplace le professeur Xavier ? | {Fauteuil roulant} | {Skateboard} | {Vélo} | {Cheval} | {Trottinette}
Que fait Cyclope avec ses yeux ? | Il tire des rayons | Il voit l'avenir | Il hypnotise | Il congèle | Il pleure de l'acide
Quel est le pouvoir de la Torche Humaine ? | {Feu} | {Glaçon} | {Éclair} | {Vague} | {Tornade}
Combien sont les membres des Quatre Fantastiques ? | 4 | 3 | 5 | 6 | 12
En quoi est fait le corps de la Chose, dans les Quatre Fantastiques ? | {Rocher} | {Tronc d'arbre} | {Glaçon} | {Ballon gonflable} | {Diamant}
Quel anti-héros en costume rouge et noir parle sans arrêt au public ? | Deadpool | Daredevil | Punisher | Ghost Rider | Venom
Avec quel sens Daredevil ne peut-il pas compter ? | La vue | L'ouïe | L'odorat | Le goût | Le toucher
Quel est le prénom de la Veuve Noire ? | Natasha | Wanda | Carol | Gamora | Jane
Combien de bras mécaniques le docteur Octopus porte-t-il sur le dos ? | 4 | 2 | 6 | 8 | 10 // Avec ses deux bras et ses deux jambes, cela fait bien 8 membres.
Quel animal donne son nom au docteur Octopus ? | {Pieuvre} | {Crabe} | {Méduse} | {Homard} | {Requin}
Que porte Iron Man pour voler ? | Une armure | Une cape magique | Des ailes en plumes | Un ballon | Un tapis volant
De quelle couleur est la peau de Gamora ? | Verte | Bleue | Rouge | Jaune | Grise
Comment s'appelle le grand robot blanc et tout gonflé des Nouveaux Héros ? | Baymax | Vision | Ultron | Jarvis | Bumblebee // Big Hero 6 vient d'un comics Marvel.
Quel est le nom du marteau de Thor ? | Mjölnir | Excalibur | Gungnir | Bifrost | Durandal
Qui dirige le SHIELD avec un bandeau sur l'œil ? | Nick Fury | Phil Coulson | Happy Hogan | Tony Stark | Charles Xavier

== marvel 2
De quel pays vient Wolverine ? | {Canada} | {États-Unis} | {Australie} | {Royaume-Uni} | {Norvège}
De quel pays vient la Veuve Noire, Natasha Romanoff ? | {Russie} | {Ukraine} | {Pologne} | {Bulgarie} | {Allemagne}
Dans quel pays Diablo (Kurt Wagner) est-il né ? | {Allemagne} | {Autriche} | {Suisse} | {Roumanie} | {Belgique}
De quel pays vient Colossus ? | {Russie} | {Hongrie} | {Grèce} | {Finlande} | {Tchéquie}
Quel métal recouvre le squelette de Wolverine ? | L'adamantium | Le vibranium | Le titane | L'uru | Le platine
En quel métal est le bouclier de Captain America dans les films ? | Le vibranium | L'adamantium | L'uru | Le tungstène | L'acier
En quel métal est forgé le marteau de Thor ? | L'uru | Le vibranium | L'adamantium | Le mithril | Le titane
Quel est le vrai nom de Daredevil ? | Matt Murdock | Danny Rand | Frank Castle | Foggy Nelson | Marc Spector
Quel est le métier de Matt Murdock ? | {Balance} | {Stéthoscope} | {Appareil photo} | {Clé à molette} | {Pinceau} // Il est avocat à New York.
Quel est le vrai nom de Deadpool ? | Wade Wilson | Slade Wilson | Sam Wilson | Nathan Summers | Victor Creed
Quel est le vrai nom de Star-Lord ? | Peter Quill | Peter Parker | Peter Pettigrew | Richard Rider | Scott Lang
Quel objet offert par sa mère Star-Lord garde-t-il précieusement ? | Un baladeur à cassettes | Une montre | Un ours en peluche | Une boussole | Un pendentif
Quel est le vrai nom de Captain Marvel dans le film de 2019 ? | Carol Danvers | Kamala Khan | Monica Rambeau | Maria Hill | Jennifer Walters
Qui est Kamala Khan ? | Ms. Marvel | She-Hulk | La Guêpe | Ironheart | Spider-Woman
Quel est le métier de Jennifer Walters, alias Miss Hulk ? | Avocate | Médecin | Journaliste | Pilote | Biologiste
Quel est le lien de famille entre Miss Hulk et Hulk ? | Ils sont cousins | Ils sont frère et sœur | Ils sont mariés | C'est sa nièce | Aucun
Qui se cache sous le masque du premier Bouffon Vert ? | Norman Osborn | Otto Octavius | Curt Connors | Quentin Beck | Adrian Toomes
En quel animal se transforme le docteur Curt Connors ? | {Lézard} | {Crocodile} | {Serpent} | {Grenouille} | {Tortue}
Quel animal inspire le costume d'Adrian Toomes, ennemi de Spider-Man ? | Un vautour | Un corbeau | Un aigle | Un hibou | Une chauve-souris
Quel est le vrai nom du Caïd (Kingpin) ? | Wilson Fisk | Wilson Grant | Frank Castle | Mac Gargan | Flint Marko
Quel journal dirige J. Jonah Jameson ? | Le Daily Bugle | Le Daily Planet | Le New York Times | La Gotham Gazette | Le Daily Prophet
Quel est le vrai nom de Magnéto dans les films X-Men ? | Erik Lehnsherr | Victor von Doom | Kurt Wagner | Piotr Raspoutine | Johann Schmidt
Quel objet simple résume le mieux le pouvoir de Magnéto ? | {Aimant} | {Pile} | {Ampoule} | {Boule de cristal} | {Bombe}
Que contrôle la mutante Tornade ? | {Orage} | {Feu} | {Rocher} | {Toile d'araignée} | {Aimant}
Quel est le vrai nom de Tornade ? | Ororo Munroe | Jean Grey | Anna Marie | Raven Darkhölme | Emma Frost
Que se passe-t-il quand Malicia touche quelqu'un ? | Elle absorbe ses forces et ses pouvoirs | Elle le transforme en pierre | Elle lit son avenir | Elle le rend invisible | Elle le guérit
Quel est le pouvoir de Kitty Pryde ? | Traverser les murs | Voler | Se multiplier | Arrêter le temps | Changer de visage
Quel est le vrai nom du Fauve, le savant bleu des X-Men ? | Hank McCoy | Bobby Drake | Warren Worthington | Remy LeBeau | Logan
Quels objets Gambit charge-t-il d'énergie pour les lancer ? | Des cartes à jouer | Des pièces de monnaie | Des billes | Des couteaux | Des dés
Quel oiseau légendaire est lié à Jean Grey ? | Le phénix | Le griffon | L'oiseau-tonnerre | Le roc | Le simurgh
Quel super-vilain règne sur la Latvérie ? | Le docteur Fatalis | Crâne Rouge | Le Mandarin | Galactus | Le baron Zemo
De quoi se nourrit Galactus ? | {Planète Terre} | {Soleil} | {Viande à l'os} | {Cerveau} | {Baril de pétrole} // Il dévore l'énergie de planètes entières.
Sur quoi se déplace le héraut argenté de Galactus ? | Une planche de surf | Un cheval ailé | Un char | Une moto | Un tapis
Quelle est la couleur de la pierre du Temps au cinéma ? | Verte | Bleue | Rouge | Jaune | Violette
Quelle est la couleur de la pierre de l'Esprit au cinéma ? | Jaune | Verte | Bleue | Rouge | Orange
Quel film a lancé l'univers cinématographique Marvel en 2008 ? | Iron Man | Thor | Captain America: First Avenger | Avengers | Ant-Man
Quel acteur joue Tony Stark au cinéma ? | Robert Downey Jr. | Chris Evans | Mark Ruffalo | Jeremy Renner | Paul Rudd
Quel acteur a joué Wolverine dès le film X-Men de 2000 ? | Hugh Jackman | Russell Crowe | Liev Schreiber | Gerard Butler | Dougray Scott
Qui réalise la trilogie Spider-Man avec Tobey Maguire ? | Sam Raimi | Marc Webb | Jon Watts | Bryan Singer | Tim Burton
Quel acteur prête ses traits à Black Panther dans le film de 2018 ? | Chadwick Boseman | Michael B. Jordan | Anthony Mackie | Don Cheadle | Idris Elba
Comment s'appelle l'intelligence artificielle qui aide Tony Stark dans le premier Iron Man ? | JARVIS | SKYNET | HAL | KARR | EDITH
Quel est le vrai nom de Moon Knight ? | Marc Spector | Danny Rand | Johnny Blaze | Eric Brooks | Robert Reynolds
{Crâne}{Feu}{Moto}Quel héros se cache derrière ce rébus ? | Ghost Rider | La Torche Humaine | Punisher | Crâne Rouge | Blade
{Croissant de lune}{Garde royal}Quel héros en blanc se cache derrière ce rébus ? | Moon Knight | Le Surfer d'Argent | Vision | Starfox | Le Chevalier Noir // Moon = lune, Knight = chevalier.
{Dragon}{Gant de boxe}Quel maître du kung-fu tire la force de son poing du cœur d'un dragon ? | Iron Fist | Shang-Chi | Iron Man | Luke Cage | Daredevil // Iron = fer, Fist = poing.
{Vampire}{Épées}Quel héros chasse ces créatures ? | Blade | Punisher | Doctor Strange | Hellcat | Winter Soldier
Comment s'appelle le chat de Carol Danvers dans le film Captain Marvel ? | Goose | Garfield | Felix | Liho | Salem // Goose est en réalité un Flerken, un dangereux extraterrestre.

== marvel 3
{Raton laveur}Dans les comics, de quelle planète vient le Gardien de la Galaxie qui ressemble à cet animal ? | Halfworld | Planète X | Xandar | Zen-Whoberi | Spartax
{Arbre}Dans les comics, de quelle planète vient le Gardien de la Galaxie qui ressemble à cela ? | La Planète X | Halfworld | Ego | Contraxia | Morag
{Arc et flèche}{Œil}Quel est le vrai nom de Hawkeye ? | Clint Barton | Bobby Morse | Trick Shot | Barney Ross | Clay Quartermain
Dans quel comics Spider-Man apparaît-il pour la première fois, en 1962 ? | Amazing Fantasy n° 15 | Amazing Spider-Man n° 1 | Tales of Suspense n° 39 | Strange Tales n° 110 | Journey into Mystery n° 83
En quelle année sort le premier numéro des Quatre Fantastiques ? | 1961 | 1939 | 1954 | 1963 | 1970
Comment s'appelait l'éditeur en 1939, avant de devenir Marvel ? | Timely Comics | Atlas Magazines | Fawcett Comics | Quality Comics | Charlton Comics
Quel est le vrai nom de Stan Lee ? | Stanley Martin Lieber | Stanley Kurtzberg | Lee Stanton | Stanislas Leeman | Stephen Leeds
Quel est le vrai nom du dessinateur Jack Kirby ? | Jacob Kurtzberg | Jack Kirkman | Jacob Lieber | John Kirowitz | Joseph Simon
Quel dessinateur a créé Spider-Man avec Stan Lee ? | Steve Ditko | John Romita | Todd McFarlane | John Buscema | Gil Kane
Qui a créé Captain America avec Jack Kirby ? | Joe Simon | Stan Lee | Bill Everett | Steve Ditko | Don Heck
Dans quelle série Wolverine fait-il ses débuts en 1974 ? | The Incredible Hulk | Uncanny X-Men | Alpha Flight | Giant-Size X-Men | The Defenders
Dans quelle série Deadpool apparaît-il pour la première fois, en 1991 ? | The New Mutants | X-Force | Uncanny X-Men | Wolverine | Marvel Comics Presents
Dans quelle série le Punisher apparaît-il pour la première fois ? | The Amazing Spider-Man | Daredevil | Captain America | Marvel Spotlight | The Defenders
Dans quelle série Black Panther apparaît-il pour la première fois, en 1966 ? | Fantastic Four | The Avengers | Jungle Action | Tales to Astonish | Thor
Quel est le nom de naissance de Wolverine ? | James Howlett | Logan Creed | John Howlett | James Hudson | Thomas Logan
Quel est le vrai nom de Dents-de-Sabre ? | Victor Creed | Cletus Kasady | Cain Marko | Fred Dukes | Mortimer Toynbee
Quel est le vrai nom du Fléau (Juggernaut) ? | Cain Marko | Flint Marko | Fred Dukes | Arkady Rossovich | Carl Creel
Quel est le vrai nom de Carnage ? | Cletus Kasady | Eddie Brock | Mac Gargan | Flash Thompson | Herman Schultz
Quel est le vrai nom de Mystério ? | Quentin Beck | Maxwell Dillon | Dmitri Smerdyakov | Herman Schultz | Phineas Mason
Quel est le vrai nom du Shocker ? | Herman Schultz | Max Dillon | Alex O'Hirn | Quentin Beck | Abner Jenkins
Quel est le vrai nom de Kraven le chasseur ? | Sergei Kravinoff | Dmitri Smerdyakov | Aleksei Sytsevich | Ivan Vanko | Arkady Rossovich
Quel est le vrai nom de Luke Cage ? | Carl Lucas | Lucas Bishop | Jim Rhodes | Willis Stryker | Cornell Stokes
Quel est le vrai nom de Blade ? | Eric Brooks | Frank Drake | Hannibal King | Michael Morbius | Abraham Whistler
Quel nain forge Stormbreaker dans Avengers: Infinity War ? | Eitri | Brokk | Sindri | Volstagg | Dvalin
Comment s'appellent les gardes du corps d'élite du roi du Wakanda ? | Les Dora Milaje | Les Valkyries | Les Jabari | Les Hatut Zeraze | Les Midnight Angels
Qui dirige la tribu des Jabari dans le film Black Panther ? | M'Baku | W'Kabi | Zuri | N'Jobu | Killmonger
Quel animal est sacré pour la tribu de M'Baku ? | {Gorille} | {Rhinocéros} | {Lion} | {Crocodile} | {Éléphant}
Quelle est la planète capitale de l'empire Kree ? | Hala | Xandar | Skrullos | Sakaar | Titan
Sur quelle planète Hulk devient-il gladiateur dans Thor: Ragnarok ? | Sakaar | Knowhere | Vormir | Xandar | Morag
Sur quelle planète se trouve la pierre de l'Âme dans Infinity War ? | Vormir | Morag | Titan | Nidavellir | Hala
Où est installée la station de Knowhere ? | Dans la tête d'un Céleste | Dans un astéroïde creux | Sur une lune de glace | Dans une étoile morte | Dans le ventre d'une baleine
À quelle adresse vit le docteur Strange à New York ? | 177A Bleecker Street | 221B Baker Street | 890 Fifth Avenue | 20 Ingram Street | 12 Grimmauld Place
Quel est le livre de magie maléfique rempli de sorts de Chthon ? | Le Darkhold | Le livre de Vishanti | Le Necronomicon | Le livre de Cagliostro | Le livre des Péchés
Comment s'appelle le chien géant des Inhumains ? | Gueule d'Or (Lockjaw) | Cosmo | Lucky | Krypto | Fenris
De quel pays vient la chienne Cosmo, qui parle par télépathie ? | {Russie} | {États-Unis} | {Japon} | {Islande} | {Chine} // Cosmo était un chien du programme spatial soviétique.
Quelle pierre était cachée dans le Tesseract ? | La pierre de l'Espace | La pierre du Pouvoir | La pierre de la Réalité | La pierre de l'Esprit | La pierre du Temps
Quel organisme se cachait dans le SHIELD dans Captain America, le Soldat de l'hiver ? | Hydra | L'AIM | Les Dix Anneaux | La Main | Le Cercle de feu
Qui réalise Thor: Ragnarok ? | Taika Waititi | Kenneth Branagh | Alan Taylor | Peyton Reed | Joe Johnston
Qui réalise le premier film Thor, en 2011 ? | Kenneth Branagh | Joe Johnston | Louis Leterrier | Alan Taylor | Jon Favreau
Qui réalise le film Logan, en 2017 ? | James Mangold | Bryan Singer | Matthew Vaughn | Gavin Hood | Tim Miller
Quel scénariste a écrit Le Gant de l'infini en 1991 ? | Jim Starlin | Chris Claremont | Mark Millar | Peter David | Walt Simonson
Quel scénariste a signé la série des X-Men pendant plus de 15 ans à partir de 1975 ? | Chris Claremont | Len Wein | Grant Morrison | Jim Shooter | Roy Thomas
Quelle phrase de la Sorcière Rouge bouleverse le monde à la fin de House of M ? | « Plus de mutants » | « Plus de héros » | « Que le chaos règne » | « Tout recommence » | « Adieu, Vision »
Quelle amie de Peter Parker meurt en tombant d'un pont en 1973 ? | Gwen Stacy | Mary Jane Watson | Felicia Hardy | Liz Allan | Betty Brant
Quel pays est la patrie du héros Sunspot (Solar), des Nouveaux Mutants ? | {Brésil} | {Argentine} | {Portugal} | {Mexique} | {Colombie}
De quel pays vient le Hurleur (Banshee), des X-Men ? | {Irlande} | {Royaume-Uni} | {Canada} | {Australie} | {Islande}
De quel pays vient Batroc, le maître de savate qui affronte Captain America ? | {France} | {Belgique} | {Canada} | {Suisse} | {Algérie}
En quel animal Loki transforme-t-il Thor dans une célèbre histoire de Walt Simonson ? | {Grenouille} | {Cochon} | {Corbeau} | {Chèvre} | {Rat}
Quels animaux tirent le char volant de Thor ? | {Chèvre} | {Cheval} | {Loup} | {Cerf} | {Aigle} // Deux boucs, Tanngrisnir et Tanngnjóstr.
Quel animal est Howard, héros Marvel créé en 1973 ? | {Canard} | {Lapin} | {Cochon} | {Ours brun} | {Chien}
Quel animal est à l'origine de Spider-Ham (Peter Porker) ? | {Araignée} | {Cochon} | {Sanglier} | {Fourmi} | {Mouche} // Piège ! C'était une araignée, mordue par une cochonne radioactive.

== dc 1
Quel est le vrai nom de Batman ? | Bruce Wayne | Clark Kent | Barry Allen | Oliver Queen | Hal Jordan
Quel est le nom de Superman quand il est journaliste ? | Clark Kent | Bruce Wayne | Jimmy Olsen | Lex Luthor | Peter Parker
Quel animal inspire le costume de Bruce Wayne ? | {Chauve-souris} | {Corbeau} | {Hibou} | {Araignée} | {Loup}
{Chauve-souris}{Voiture}De quel véhicule s'agit-il ? | La Batmobile | La Batcave | Le Batwing | La Batmoto | Le Batcopter
{Chauve-souris}{Hélicoptère}De quel véhicule s'agit-il ? | Le Batcopter | La Batmobile | Le Batboat | La Batcave | Le Bat-signal
Dans quelle ville Batman combat-il le crime ? | Gotham City | Metropolis | New York | Star City | Central City
Dans quelle ville travaille Superman ? | Metropolis | Gotham City | Chicago | Central City | Londres
Sur quelle planète Superman est-il né ? | Krypton | Mars | Saturne | Asgard | Titan
Quelle matière verte affaiblit Superman ? | La kryptonite | L'émeraude | Le vibranium | L'uranium | Le jade
Comment s'appelle le majordome de Batman ? | Alfred | Jarvis | Nestor | Gordon | Lucius
Qui est le jeune partenaire de Batman ? | Robin | Aqualad | Kid Flash | Superboy | Bucky
Quel super-vilain ressemble à un clown au sourire effrayant ? | Le Joker | Le Pingouin | Double-Face | Bane | L'Épouvantail
Quelle carte à jouer correspond au plus grand ennemi de Batman ? | {Joker} | {Pique} | {Carreau} | {Trèfle} | {Cœur rouge}
Quel est le pouvoir de Flash ? | Il court très vite | Il vole | Il devient invisible | Il lit dans les pensées | Il change de taille
Quel symbole Flash porte-t-il sur la poitrine ? | {Éclair} | {Étoile} | {Feu} | {Soleil} | {Cœur rouge}
Où vit Aquaman ? | Sous l'océan | Dans l'espace | Dans un volcan | Dans la jungle | Au sommet d'une montagne
Quelle arme Aquaman tient-il souvent ? | {Trident} | {Marteau} | {Boomerang} | {Hache} | {Arc et flèche}
De quoi Green Lantern tire-t-il ses pouvoirs ? | {Bague} | {Couronne} | {Montre} | {Baguette magique} | {Clé}
De quelle couleur est la lumière de Green Lantern ? | Verte | Rouge | Bleue | Jaune | Violette
Quel objet magique Wonder Woman utilise-t-elle pour faire dire la vérité ? | Un lasso | Un miroir | Une épée | Une potion | Un collier
À quel peuple de guerrières appartient Wonder Woman ? | Les Amazones | Les Valkyries | Les Vikings | Les Spartiates | Les Samouraïs
Quel mot magique crie Billy Batson pour devenir un héros ? | Shazam ! | Abracadabra ! | Kapow ! | Alakazam ! | Excelsior !
Quelle arme utilise Green Arrow ? | {Arc et flèche} | {Épées} | {Pistolet à eau} | {Marteau} | {Dague}
{Chat noir}{Diamant}Quelle cambrioleuse de Gotham se cache derrière ce rébus ? | Catwoman | Harley Quinn | Poison Ivy | Batgirl | Talia
Quel animal est le symbole du vilain Oswald Cobblepot ? | {Pingouin} | {Phoque} | {Canard} | {Hibou} | {Corbeau}
Quel objet le Pingouin porte-t-il presque toujours avec lui ? | {Parapluie} | {Valise} | {Guitare} | {Balai} | {Lampe torche}
Que maîtrise Poison Ivy ? | {Plante en pot} | {Feu} | {Glaçon} | {Éclair} | {Aimant}
Qu'est-ce que Mr Freeze utilise contre ses ennemis ? | {Flocon} | {Feu} | {Aimant} | {Bombe} | {Orage}
Quel vilain laisse toujours des énigmes à résoudre ? | L'Homme-Mystère | Bane | Le Pingouin | Deathstroke | Double-Face
{Point d'interrogation}Quel ennemi de Batman adore ce symbole ? | L'Homme-Mystère | Le Joker | L'Épouvantail | Gueule d'argile | Killer Croc
Quel vilain décide de tout en lançant une pièce ? | Double-Face | Le Joker | Bane | Deadshot | Le Pingouin
Comment s'appelle l'équipe de Superman, Batman et Wonder Woman ? | La Ligue de Justice | Les Avengers | Les X-Men | Les Watchmen | Les Gardiens
Quel milliardaire chauve est le grand ennemi de Superman ? | Lex Luthor | Bruce Wayne | Norman Osborn | Wilson Fisk | Maxwell Lord
Comment s'appelle la journaliste dont Superman est amoureux ? | Lois Lane | Mary Jane | Vicki Vale | Lana Lang | Iris West
Comment s'appelle le quartier général secret de Batman ? | La Batcave | Le Baxter Building | La tour de guet | Le manoir X | La forteresse
Quelle lumière dans le ciel appelle Batman à l'aide ? | Le Bat-signal | Le feu vert | L'étoile du soir | La lanterne rouge | Le laser bleu
Que porte Superman sur le dos ? | Une cape rouge | Une cape noire | Un bouclier | Des ailes | Un sac à dos
Quel policier est l'ami de Batman ? | Le commissaire Gordon | L'inspecteur Clouseau | Le shérif Woody | Le capitaine Stacy | L'agent Coulson
Qui est la cousine de Superman ? | Supergirl | Wonder Woman | Batgirl | Starfire | Catwoman
Qu'est-il arrivé aux parents de Bruce Wayne quand il était enfant ? | Ils ont été tués | Ils ont été emprisonnés | Ils sont partis sur Mars | Ils ont disparu en mer | Ils ont changé de nom
Comment s'appelle la fiancée déjantée du Joker ? | Harley Quinn | Poison Ivy | Selina Kyle | Barbara Gordon | Raven
De quelle couleur sont les cheveux du Joker ? | Verts | Bleus | Rouges | Violets | Orange
Quel objet lance Digger Harkness, un voleur australien ennemi de Flash ? | {Boomerang} | {Frisbee} | {Dague} | {Bombe} | {Yo-yo}
Quel animal est Krypto, le compagnon de Superman ? | {Chien} | {Chat roux} | {Cheval} | {Singe} | {Lapin}

== dc 2
{Pingouin}{Parapluie}Quel est le vrai nom de cet ennemi de Batman ? | Oswald Cobblepot | Edward Nygma | Harvey Dent | Victor Zsasz | Hugo Strange
{Point d'interrogation}Quel est le vrai nom du vilain qui a pris ce signe pour emblème ? | Edward Nygma | Jervis Tetch | Oswald Cobblepot | Jonathan Crane | Basil Karlo
{Flocon}Quel est le vrai nom de Mr Freeze ? | Victor Fries | Victor Stone | Leonard Snart | Victor Zsasz | Jonathan Crane
{Pièce de monnaie}Quel était le métier de Double-Face avant son accident ? | Procureur | Banquier | Chimiste | Croupier | Journaliste
{Chauve-souris}{Princesse}Quelle héroïne, fille du commissaire Gordon, se cache derrière ce rébus ? | Batgirl | Catwoman | Huntress | Harley Quinn | Supergirl
Quel objet doré du docteur Fate contient l'esprit du magicien Nabu ? | {Casque militaire} | {Bague} | {Couronne} | {Sablier} | {Amphore} // Le casque de Nabu.
Quel pays protégeait la première Rocket Red Brigade ? | {Russie} | {Chine} | {États-Unis} | {Japon} | {Allemagne} // À l'époque, c'était l'URSS.
Quel est le nom kryptonien de Superman ? | Kal-El | Jor-El | Zor-El | Dru-Zod | Kon-El
Dans quel État américain se trouve Smallville ? | Le Kansas | Le Texas | L'Iowa | L'Ohio | Le Nebraska
Pour quel journal travaille Clark Kent ? | Le Daily Planet | Le Daily Bugle | La Gotham Gazette | Le Star City Star | Le Metropolis Post
En quelle année Superman apparaît-il pour la première fois ? | 1938 | 1929 | 1945 | 1951 | 1962
En quelle année Batman apparaît-il pour la première fois ? | 1939 | 1931 | 1946 | 1954 | 1960
Qui était le tout premier Robin ? | Dick Grayson | Jason Todd | Tim Drake | Damian Wayne | Terry McGinnis
Quel nom prend Dick Grayson en quittant Batman ? | Nightwing | Red Hood | Red Robin | Batwing | Azrael
Quel ancien Robin devient Red Hood ? | Jason Todd | Tim Drake | Dick Grayson | Damian Wayne | Stephanie Brown
Qui est Damian Wayne ? | Le fils de Bruce Wayne | Le frère de Bruce Wayne | Le père de Bruce Wayne | Le cousin d'Alfred | Un clone du Joker
Qui est la mère de Damian Wayne ? | Talia al Ghul | Selina Kyle | Vicki Vale | Barbara Gordon | Pamela Isley
Quel est le vrai nom de Catwoman ? | Selina Kyle | Pamela Isley | Harleen Quinzel | Vicki Vale | Dinah Lance
Quel est le vrai nom de Harley Quinn ? | Harleen Quinzel | Harriet Quincy | Pamela Isley | Helena Bertinelli | Holly Robinson
Quel était le métier de Harley Quinn avant de rencontrer le Joker ? | Psychiatre | Actrice | Avocate | Policière | Institutrice
Quel est le vrai nom de Double-Face ? | Harvey Dent | Edward Nygma | Jonathan Crane | Victor Fries | Oswald Cobblepot
Quelle émotion l'Épouvantail provoque-t-il avec son gaz ? | La peur | La joie | La colère | La tristesse | L'amour
Quel ennemi brise le dos de Batman ? | Bane | Killer Croc | Doomsday | Solomon Grundy | Le Joker
Quel monstre tue Superman en 1992 ? | Doomsday | Darkseid | Brainiac | Bizarro | Mongul
Quel est le vrai nom du Flash le plus connu, police scientifique de Central City ? | Barry Allen | Hal Jordan | Bart Allen | Leonard Snart | Ray Palmer
Quel est le vrai nom d'Aquaman ? | Arthur Curry | Orm Marius | Garth | Kaldur'ahm | David Hyde
Quel est le vrai nom de Cyborg ? | Victor Stone | Victor Fries | Virgil Hawkins | John Henry Irons | Michael Holt
Quel est le vrai nom de Green Arrow ? | Oliver Queen | Roy Harper | Connor Hawke | Ted Kord | Malcolm Merlyn
Sur quelle île Wonder Woman a-t-elle grandi ? | Themyscira | Lian Yu | Santa Prisca | Atlantis | Avalon
Quel véhicule très discret Wonder Woman pilote-t-elle dans les comics ? | Un avion invisible | Un char de bronze | Un cheval mécanique | Un sous-marin d'or | Une moto fantôme
De quelle planète vient le Limier martien, J'onn J'onzz ? | Mars | Vénus | Jupiter | Oa | Rann
Quelle est la faiblesse du Limier martien ? | {Feu} | {Goutte d'eau} | {Glaçon} | {Aimant} | {Note de musique}
Sur quelle planète se trouve le quartier général des Green Lantern ? | Oa | Korugar | Rann | Thanagar | Apokolips
Qui est le chef des Lanternes jaunes ? | Sinestro | Atrocitus | Larfleeze | Kilowog | Black Hand
Quelle émotion alimente l'anneau des Green Lantern ? | La volonté | L'espoir | L'amour | La compassion | La joie
Quel tyran règne sur la planète Apokolips ? | Darkseid | Brainiac | Mongul | Ares | Le général Zod
Dans quel asile sont enfermés les pires ennemis de Batman ? | Arkham | Belle Reve | Blackgate | Azkaban | Ravencroft
Où Amanda Waller recrute-t-elle les membres de la Suicide Squad ? | En prison | À l'armée | Au cirque | À l'université | Dans la rue
Quel animal est le super-vilain Grodd ? | {Gorille} | {Tigre} | {Ours brun} | {Rhinocéros} | {Crocodile}
Quels animaux font perdre une main à Aquaman dans les comics des années 90 ? | Des piranhas | Des requins | Des crocodiles | Des orques | Des murènes
Quel animal inspire la super-vilaine Barbara Minerva, ennemie de Wonder Woman ? | Un guépard | Un serpent | Une panthère | Une guêpe | Un cygne
Qui joue le Joker dans The Dark Knight (2008) ? | Heath Ledger | Jack Nicholson | Jared Leto | Joaquin Phoenix | Cesar Romero
Qui joue le Joker dans le Batman de 1989 ? | Jack Nicholson | Heath Ledger | Mark Hamill | Cesar Romero | Willem Dafoe
Qui joue Batman dans la trilogie de Christopher Nolan ? | Christian Bale | Michael Keaton | Ben Affleck | George Clooney | Val Kilmer
Qui joue Superman au cinéma en 1978 ? | Christopher Reeve | George Reeves | Dean Cain | Tom Welling | Brandon Routh
Qui joue Wonder Woman au cinéma en 2017 ? | Gal Gadot | Lynda Carter | Amy Adams | Margot Robbie | Charlize Theron
Qui joue Batman dans The Batman, en 2022 ? | Robert Pattinson | Ben Affleck | Christian Bale | Colin Farrell | Paul Dano
Quel acteur joue Superman dans le film de 2025 ? | David Corenswet | Henry Cavill | Tyler Hoechlin | Nicholas Hoult | Tom Welling
Quel est le vrai nom de Poison Ivy ? | Pamela Isley | Poppy Ivanova | Selina Kyle | Nora Fries | Dinah Drake
{Tigre}{Éclair}Quel héros a pour ami un tigre qui parle, Tawky Tawny ? | Shazam | Flash | Black Lightning | Aquaman | Hawkman

== dc 3
Quelle est la couleur de l'espoir chez les Lanternes ? | Bleue | Verte | Jaune | Orange | Indigo
Quel insecte donne son pouvoir à Jaime Reyes ? | {Scarabée} | {Fourmi} | {Abeille} | {Papillon} | {Criquet} // Il est le troisième Blue Beetle.
Quel animal est Detective Chimp ? | {Singe} | {Chien} | {Hibou} | {Renard} | {Perroquet}
Dans quel comics Superman apparaît-il pour la première fois ? | Action Comics n° 1 | Detective Comics n° 27 | Superman n° 1 | All Star Comics n° 8 | More Fun Comics n° 73
Dans quel comics Batman apparaît-il pour la première fois ? | Detective Comics n° 27 | Batman n° 1 | Action Comics n° 1 | Detective Comics n° 1 | World's Finest n° 1
Qui a créé Superman ? | Jerry Siegel et Joe Shuster | Bob Kane et Bill Finger | Joe Simon et Jack Kirby | Gardner Fox et Harry Lampert | Stan Lee et Steve Ditko
Qui a créé Batman ? | Bob Kane et Bill Finger | Jerry Siegel et Joe Shuster | Dennis O'Neil et Neal Adams | Joe Simon et Jack Kirby | Frank Miller et Klaus Janson
Qui a créé Wonder Woman ? | William Moulton Marston | Gardner Fox | Bob Kane | Jerry Siegel | Will Eisner // Ce psychologue a aussi participé à l'invention du détecteur de mensonge !
Qui était le premier Flash, en 1940 ? | Jay Garrick | Barry Allen | Wally West | Alan Scott | Bart Allen
Qui était le premier Green Lantern, en 1940 ? | Alan Scott | Hal Jordan | John Stewart | Jay Garrick | Guy Gardner
Quel était le point faible de l'anneau d'Alan Scott ? | Le bois | Le jaune | Le feu | L'eau | Le plomb
Dans quelle œuvre Harley Quinn apparaît-elle pour la première fois ? | Une série animée de 1992 | Un comics de 1988 | Un film de 1995 | Un jeu vidéo de 2009 | Un roman de 1990 // Batman, la série animée.
Qui a écrit The Dark Knight Returns, en 1986 ? | Frank Miller | Alan Moore | Neil Gaiman | Jeph Loeb | Grant Morrison
Qui a écrit The Killing Joke ? | Alan Moore | Frank Miller | Jeph Loeb | Paul Dini | Scott Snyder
Quel dessinateur a illustré Watchmen ? | Dave Gibbons | Brian Bolland | Dave McKean | David Lloyd | Tim Sale
Quel est le vrai nom de Rorschach dans Watchmen ? | Walter Kovacs | Daniel Dreiberg | Edward Blake | Adrian Veidt | Jon Osterman
Quel est le vrai nom du Docteur Manhattan ? | Jon Osterman | Adrian Veidt | Hollis Mason | Walter Kovacs | Wally Weaver
Quel objet taché de sang est le symbole de Watchmen ? | Un badge souriant | Une montre à gousset | Un masque blanc | Une carte à jouer | Un gant
Quel assassin a tué les parents de Bruce Wayne dans les comics ? | Joe Chill | Carmine Falcone | Victor Zsasz | Salvatore Maroni | Lew Moxon
Quel est le prénom de la femme de Mr Freeze ? | Nora | Martha | Talia | Lois | Vera
Quel est le vrai nom de Killer Croc ? | Waylon Jones | Kirk Langstrom | Basil Karlo | Jervis Tetch | Garfield Lynns
Quel est le vrai nom de Man-Bat ? | Kirk Langstrom | Waylon Jones | Jonathan Crane | Hugo Strange | Arnold Wesker
Quel est le vrai nom du Chapelier fou ? | Jervis Tetch | Arnold Wesker | Basil Karlo | Julian Day | Edward Nygma
Quel est le vrai nom de Deathstroke ? | Slade Wilson | Wade Wilson | Floyd Lawton | Digger Harkness | Rick Flag
Quel est le vrai nom de Deadshot ? | Floyd Lawton | Slade Wilson | Digger Harkness | Chato Santana | George Beamon
Quel est le vrai nom de Captain Cold ? | Leonard Snart | Mick Rory | Mark Mardon | Hartley Rathaway | Sam Scudder
Quel est le vrai nom du Nega-Flash (Reverse-Flash) ? | Eobard Thawne | Hunter Zolomon | Edward Clariss | Malcolm Thawne | August Heart
Comment faire repartir Mister Mxyzptlk dans sa dimension ? | Lui faire dire son nom à l'envers | Lui donner de la kryptonite | Lui offrir un chapeau | Éteindre la lumière | Le battre aux échecs
De quelle dimension vient Mister Mxyzptlk ? | La cinquième | La quatrième | La septième | La dixième | La zone fantôme
De quelle planète vient le chasseur de primes Lobo ? | Czarnia | Korugar | Tamaran | Thanagar | Bolovax Vik
De quelle planète vient Starfire ? | Tamaran | Thanagar | Czarnia | Rann | Daxam
Quel démon est le père de Raven ? | Trigon | Etrigan | Neron | Asmodel | Nergal
Quel est le vrai nom de Beast Boy (Changelin) ? | Garfield Logan | Garth Ranzz | Victor Stone | Joseph Wilson | Logan Garrett
Qui est Mogo, membre du corps des Green Lantern ? | {Planète Terre} | {Écureuil} | {Robot} | {Nuage} | {Arbre} // Mogo est une planète vivante !
Quel animal terrestre rappelle le Green Lantern Ch'p ? | {Écureuil} | {Hibou} | {Grenouille} | {Renard} | {Raton laveur}
Quel genre d'animal est le terrible Mister Mind, ennemi de Shazam ? | {Chenille} | {Serpent} | {Corbeau} | {Scorpion} | {Rat}
{Étoile}{Vague}À quel animal marin ressemble Starro, premier ennemi de la Ligue de Justice ? | Une étoile de mer | Une pieuvre | Une méduse | Un oursin | Une raie
Dans SHAZAM, à qui correspond la lettre H ? | Hercule | Hermès | Hadès | Héra | Hector
Dans SHAZAM, à qui correspond la lettre S ? | Salomon | Samson | Socrate | Saturne | Spartacus
De quel siècle vient Booster Gold ? | Le XXVe | Le XXIIe | Le XXXe | Le XXXIe | Le XLe
Comment s'appelle le robot de Booster Gold ? | Skeets | Kelex | L-Ron | Widget | H.E.R.B.I.E.
Comment Zatanna lance-t-elle ses sorts ? | En parlant à l'envers | En chantant | En dansant | En latin | En claquant des doigts
Quel jour est né Solomon Grundy, selon la comptine ? | Un lundi | Un vendredi | Un dimanche | Un mardi | Un samedi
Quel est le vrai nom de Black Manta dans les comics récents ? | David Hyde | Arthur Curry | Orm Marius | Kaldur'ahm | Manuel Ortega
Dans quel État américain se trouve la prison de Belle Reve ? | La Louisiane | La Floride | L'Alaska | Le Nevada | New York
De quel pays vient John Constantine ? | {Royaume-Uni} | {Irlande} | {États-Unis} | {Italie} | {Australie}
De quel pays vient l'héroïne Fire (Beatriz da Costa) ? | {Brésil} | {Portugal} | {Espagne} | {Cuba} | {Colombie}
De quel pays vient l'héroïne Ice (Tora Olafsdotter) ? | {Norvège} | {Islande} | {Finlande} | {Groenland} | {Russie}
Quelle ville Hal Jordan protège-t-il ? | Coast City | Star City | Blüdhaven | Fawcett City | Midway City
Quel réalisateur signe Batman Forever, en 1995 ? | Joel Schumacher | Tim Burton | Christopher Nolan | Richard Donner | Matt Reeves

== autres 1
Comment s'appelle la famille de super-héros de Pixar ? | Les Indestructibles | Les Invincibles | Les Quatre Fantastiques | Les Super Nanas | Les Formidables
Quel est le pouvoir d'Elastigirl dans Les Indestructibles ? | Elle s'étire | Elle vole | Elle est invisible | Elle court vite | Elle crache du feu
Quel est le pouvoir de Violette dans Les Indestructibles ? | Devenir invisible | S'étirer | Courir très vite | Soulever des voitures | Geler l'eau
Quel est le pouvoir de Frozone ? | {Flocon} | {Feu} | {Éclair} | {Aimant} | {Plume}
Quel animal est le symbole de l'héroïne Miraculous de Marinette ? | {Coccinelle} | {Papillon} | {Abeille} | {Renard} | {Araignée}
Qui est le partenaire de Ladybug dans Miraculous ? | Chat Noir | Papillon | Carapace | Tikki | Chien Rouge
{Chat noir}Quel héros de Paris se cache derrière cette image ? | Adrien Agreste | Marinette Dupain-Cheng | Nino Lahiffe | Alya Césaire | Gabriel Agreste
Dans quelle ville se passe Miraculous ? | Paris | Lyon | Londres | New York | Bruxelles
Quel est l'animal des Tortues Ninja ? | {Tortue} | {Rat} | {Lézard} | {Crabe} | {Grenouille}
Quel est le plat préféré des Tortues Ninja ? | {Pizza} | {Hamburger} | {Sushi} | {Taco} | {Spaghettis}
Combien y a-t-il de Tortues Ninja ? | 4 | 3 | 5 | 6 | 7
Quel animal est Splinter, le maître des Tortues Ninja ? | {Rat} | {Tortue} | {Raton laveur} | {Blaireau} | {Singe}
Où vivent les Tortues Ninja ? | Dans les égouts | Dans un phare | Sur une île | Dans un dojo au Japon | Dans un zoo
Quel est le grand ennemi des Tortues Ninja ? | Shredder | Syndrome | Papillon | Megamind | Zurg
Que signifie le mot « zorro » en espagnol ? | {Renard} | {Loup} | {Taureau} | {Corbeau} | {Chat noir}
Quelle lettre Zorro trace-t-il avec son épée ? | Z | S | M | X | O
Quel est le vrai nom de Zorro ? | Don Diego de la Vega | Don Quichotte | Don Juan | Sergent Garcia | Bernardo
Comment s'appelle le cheval noir de Zorro dans la série télé ? | Tornado | Jolly Jumper | Silver | Spirit | Ouragan
Combien de coups suffisent en général à Saitama pour gagner un combat ? | Un seul | Deux | Cinq | Dix | Cent // C'est tout le principe de One Punch Man.
Quelle est la particularité de la tête de Saitama, dans One Punch Man ? | Il est chauve | Il a des cornes | Il a trois yeux | Il a les cheveux verts | Il porte un casque
Qui sont Belle, Bulle et Rebelle ? | Les Super Nanas | Les Totally Spies | Les Winx | Les Pyjamasques | Les Sailor
De quels animaux s'inspirent Yoyo, Bibou et Gluglu, les Pyjamasques ? | Chat, hibou, gecko | Chien, aigle, tortue | Lion, chouette, serpent | Loup, corbeau, crocodile | Souris, pie, grenouille
Quand les Pyjamasques deviennent-ils des héros ? | La nuit | Le midi | À la récré | Le dimanche | Quand il pleut
De quelle couleur est la peau de Megamind ? | Bleue | Verte | Rouge | Jaune | Violette
Comment s'appelle le chien de l'inspecteur Gadget ? | Finot | Milou | Idéfix | Rantanplan | Scooby
Qui aide en secret l'inspecteur Gadget à résoudre ses enquêtes ? | Sa nièce Sophie | Sa sœur Penny | Sa voisine Lola | Sa fille Marie | Le docteur Gang
Quelle est la particularité de Hellboy ? | C'est un démon rouge | C'est un robot | C'est un fantôme | C'est un vampire | C'est un extraterrestre bleu
Que veut dire « Hellboy » en français ? | Garçon de l'enfer | Garçon en bonne santé | Garçon rouge | Garçon cornu | Garçon sauvage
Que veut dire « Moon » dans le nom de l'héroïne Sailor Moon ? | {Pleine lune} | {Soleil} | {Saturne} | {Étoile} | {Comète}
De quelle couleur est le masque du personnage joué par Jim Carrey dans The Mask ? | Vert | Rouge | Bleu | Jaune | Noir
Qu'est-ce qu'Astro Boy ? | {Robot} | {Extraterrestre} | {Fantôme} | {Ninja} | {Zombie}
Comment Bob Parr se fait-il appeler quand il est en costume ? | Mr Indestructible | Captain Bob | Super Papa | Metro Man | Frozone
Selon Edna Mode, quel accessoire ne faut-il jamais mettre sur un costume ? | Une cape | Un masque | Des bottes | Des gants | Une ceinture
Que porte Ben Tennyson au poignet dans Ben 10 ? | {Montre} | {Bague} | {Boussole} | {Smartphone} | {Chaînes} // L'Omnitrix.
Comment distingue-t-on les Power Rangers en costume ? | À la couleur de leur costume | À leur cape | À leur chapeau | À leur moustache | À leur numéro
Que forment les robots des Power Rangers quand ils s'assemblent ? | Un robot géant | Un vaisseau spatial | Un château | Un train | Un sous-marin
Qui est le grand ennemi de Ladybug et Chat Noir ? | Papillon | Shredder | Mojo Jojo | Roméo | Syndrome
Quel animal est Mojo Jojo, l'ennemi des Super Nanas ? | {Singe} | {Rat} | {Hibou} | {Chat noir} | {Crocodile}
Quel est l'habit préféré du Capitaine Superslip ? | Un slip et une cape | Un pyjama rayé | Un kimono | Une armure | Un maillot de foot
Dans le film Hancock, quel acteur joue le super-héros mal luné ? | Will Smith | Eddie Murphy | Denzel Washington | Jamie Foxx | Dwayne Johnson

== autres 2
Quelle est la nourriture préférée de Hellboy, avec le chili et les Baby Ruth ? | {Pancakes} | {Sushi} | {Fromage} | {Croissant} | {Brocoli}
Quel animal est Diable, le fidèle compagnon du Fantôme de la jungle ? | {Loup} | {Tigre} | {Aigle} | {Lion} | {Éléphant}
De quel pays vient la série des Power Rangers à l'origine, avant son adaptation américaine ? | {Japon} | {Corée du Sud} | {Chine} | {France} | {Canada}
Quel animal est lié à Queen Bee dans Miraculous ? | {Abeille} | {Coccinelle} | {Papillon} | {Souris} | {Serpent}
Quel animal est lié à Carapace dans Miraculous ? | {Tortue} | {Escargot} | {Crabe} | {Dragon} | {Scarabée}
Quelle est l'identité secrète d'Invincible ? | Mark Grayson | Rex Splode | Nolan Grayson | Mark Millar | Dick Grayson
Qui est Omni-Man dans Invincible ? | Le père de Mark | Le frère de Mark | Le professeur de Mark | Le voisin de Mark | Un clone de Mark
De quelle planète vient Omni-Man ? | Viltrum | Krypton | Namek | Vulcain | Cybertron
Dans The Boys, comment s'appelle l'entreprise qui gère les super-héros ? | Vought | LexCorp | Oscorp | Umbrella | Wayne Enterprises
Dans The Boys, comment s'appelle le chef des Sept en version originale ? | Homelander | Soldier Boy | Black Noir | Omni-Man | Patriot
Dans The Boys, quel produit donne des super-pouvoirs ? | Le composé V | Le sérum X | Le gaz Titan | Le Mutagène | La potion Z
Quel acteur joue Billy Butcher dans la série The Boys ? | Karl Urban | Antony Starr | Jack Quaid | Jensen Ackles | Simon Pegg
Quel est le vrai nom du héros Deku dans My Hero Academia ? | Izuku Midoriya | Katsuki Bakugo | Shoto Todoroki | Tenya Iida | Toshinori Yagi
Quel est l'alter transmis à Deku ? | One For All | All For One | Dark Shadow | Zéro gravité | Explosion
Qui transmet son pouvoir à Deku ? | All Might | Endeavor | Eraser Head | Hawks | Best Jeanist
Quel est l'alter de Katsuki Bakugo ? | {Bombe} | {Glaçon} | {Éclair} | {Aimant} | {Plume}
Quels sont les deux éléments de Shoto Todoroki ? | Glace et feu | Eau et vent | Terre et foudre | Ombre et lumière | Métal et bois
Quel animal rappelle l'alter de Tsuyu Asui dans My Hero Academia ? | {Grenouille} | {Tortue} | {Lézard} | {Canard} | {Poisson bleu}
Quel cyborg blond devient l'élève de Saitama ? | Genos | Garou | King | Sonic | Mumen Rider
Quelle arme utilise Leonardo, la tortue au bandeau bleu ? | Deux katanas | Un bâton | Des nunchakus | Des saïs | Un arc
Quelle arme utilise Donatello ? | Un bâton | Deux katanas | Des nunchakus | Des saïs | Une fronde
De quelle couleur est le bandeau de Michelangelo ? | Orange | Rouge | Bleu | Violet | Vert
De quelle couleur est le bandeau de Raphaël, la tortue ? | Rouge | Orange | Bleu | Violet | Jaune
Quelle journaliste est l'amie des Tortues Ninja ? | April O'Neil | Lois Lane | Vicki Vale | Irma Langinstein | Karai
Qui a créé Hellboy ? | Mike Mignola | Todd McFarlane | Mark Millar | Robert Kirkman | Frank Miller
Quel acteur joue Hellboy dans les films de Guillermo del Toro ? | Ron Perlman | David Harbour | Doug Jones | Danny Trejo | Vin Diesel
En quoi est faite la main droite de Hellboy ? | {Rocher} | {Diamant} | {Tronc d'arbre} | {Engrenage} | {Os}
Qui a créé Spawn ? | Todd McFarlane | Mike Mignola | Rob Liefeld | Jim Lee | Erik Larsen
Quel est le prénom de Hit-Girl dans Kick-Ass ? | Mindy | Katie | Marty | Chloe | Erika
Quelle est l'identité de Kick-Ass dans le film de 2010 ? | Dave Lizewski | Chris D'Amico | Damon Macready | Todd Haynes | Peter Parker
Comment s'appelle le vilain du premier film Les Indestructibles ? | Syndrome | Le Démolisseur | L'Hypnotiseur | Bomb Voyage | Mirage
Quel est le prénom du bébé des Indestructibles ? | Jack-Jack | Bob-Bob | Tony | Flèche | Junior
Quel est le Kwami de Marinette ? | Tikki | Plagg | Nooroo | Trixx | Wayzz
Quel aliment très odorant adore Plagg, le Kwami de Chat Noir ? | {Fromage} | {Cookie} | {Ail} | {Œuf} | {Bacon} // Du camembert, bien sûr.
Quel animal est lié à Rena Rouge dans Miraculous ? | {Renard} | {Abeille} | {Tortue} | {Serpent} | {Paon}
Quel ingrédient accidentel a donné leurs pouvoirs aux Super Nanas ? | L'agent chimique X | La kryptonite | Le mutagène | Un rayon gamma | Une météorite
Comment s'appelle la chatte noire qui guide Sailor Moon ? | Luna | Artémis | Diana | Jiji | Salem
Quelle planète correspond à Ami, l'intellectuelle des Sailor ? | Mercure | Mars | Jupiter | Vénus | Saturne
Dans quelle ville le juge Dredd fait-il régner la loi ? | Mega-City One | Neo-Tokyo | Detroit | Sin City | Rapture
Dans quelle ville se passe RoboCop ? | Detroit | Chicago | Los Angeles | Houston | Boston
Qui réalise Incassable (2000) ? | M. Night Shyamalan | David Fincher | Christopher Nolan | Steven Spielberg | Ridley Scott
Quel acteur joue le héros du film Incassable ? | Bruce Willis | Samuel L. Jackson | James McAvoy | Mel Gibson | Nicolas Cage
Quelle célèbre légende du kung-fu a joué Kato, l'allié du Frelon Vert ? | Bruce Lee | Jackie Chan | Jet Li | Donnie Yen | Chuck Norris
Combien de Planétaires ont un anneau pour appeler Captain Planet ? | 5 | 3 | 4 | 6 | 7
{Planète Terre}{Feu}{Tornade}{Goutte d'eau}{Cœur rouge}Quel héros écolo apparaît quand ces cinq pouvoirs se réunissent ? | Captain Planet | Astro Boy | Ultraman | Megamind | Freakazoid
Quelle héroïne masquée de la Bibliothèque rose est en réalité l'écolière Françoise ? | Fantômette | Alice | Claudine | Caroline | Bécassine
Quel couvre-chef porte Superdupont ? | Un béret | Un képi | Un haut-de-forme | Un canotier | Un casque à pointe
Quel père adoptif excentrique recueille les enfants de The Umbrella Academy ? | Reginald Hargreeves | Charles Xavier | Hollis Mason | Leonard Peabody | Lamont Cranston
{Parapluie}{École}Quelle série se cache derrière ce rébus ? | The Umbrella Academy | My Hero Academia | Gen V | Misfits | Heroes
Quel est le héros de L'Homme qui valait trois milliards ? | Steve Austin | Jaime Sommers | Michael Knight | Oscar Goldman | David Banner

== autres 3
Dans quel pays a été créé Diabolik, le voleur masqué de BD ? | {Italie} | {Espagne} | {France} | {Grèce} | {Roumanie}
Dans quel pays est né le juge Dredd, côté bande dessinée ? | {Royaume-Uni} | {États-Unis} | {Canada} | {Australie} | {Pays-Bas}
Quel animal est Pogo, l'assistant de Reginald Hargreeves ? | {Singe} | {Chien} | {Perroquet} | {Ours brun} | {Cochon}
Quel dinosaure représente le premier Ranger rouge ? | {Tyrannosaure} | {Diplodocus} | {Mammouth} | {Tigre} | {Rhinocéros}
En quelle année paraît le premier comics des Tortues Ninja ? | 1984 | 1978 | 1987 | 1990 | 1993
Qui a créé les Tortues Ninja ? | Kevin Eastman et Peter Laird | Todd McFarlane et Jim Lee | Mark Millar et John Romita Jr. | Ben Edlund et Dave Sim | Jack Kirby et Joe Simon
Quel est le vrai nom de Spawn ? | Al Simmons | Al Jordan | Terry Fitzgerald | Jason Wynn | Sam Burke
Quel démon transforme Al Simmons en Spawn ? | Malebolgia | Méphisto | Trigon | Azazel | Etrigan
Quel est le nom démoniaque de Hellboy ? | Anung un Rama | Ogdru Jahad | Abe Sapien | Azzael Rex | Baba Yaga
Dans quel bureau travaille Hellboy ? | Le BPRD | Le MIB | Le SHIELD | Le CDC | Le NEST
Quelle maison d'édition publie Hellboy ? | Dark Horse | Image Comics | Marvel | Valiant | IDW
Quel scénariste a créé la bande dessinée The Boys ? | Garth Ennis | Mark Millar | Robert Kirkman | Warren Ellis | Alan Moore
Qui a écrit la bande dessinée Invincible ? | Robert Kirkman | Mark Waid | Garth Ennis | Brian K. Vaughan | Kurt Busiek
Quel est le vrai prénom d'Atom Eve dans Invincible ? | Samantha Eve | Evelyn | Amber | Eva Rose | Debbie
Quel chanteur a écrit The Umbrella Academy ? | Gerard Way | Billie Joe Armstrong | Rob Zombie | Brandon Boyd | Chester Bennington // Le chanteur de My Chemical Romance.
Combien d'enfants naissent mystérieusement le 1er octobre 1989 dans la série The Umbrella Academy ? | 43 | 7 | 12 | 77 | 100
Dans quel magazine britannique le juge Dredd est-il né en 1977 ? | 2000 AD | Eagle | Warrior | The Beano | Heavy Metal
Qui a inventé Zorro en 1919 ? | Johnston McCulley | Alexandre Dumas | Edgar Rice Burroughs | Lee Falk | Walter Gibson
Quel est le titre du premier récit de Zorro ? | Le Fléau de Capistrano | Le Signe du renard | La Marque de Zorro | Le Justicier de Monterey | L'Épée de Californie
Qui a inventé Le Fantôme en 1936 ? | Lee Falk | Alex Raymond | Will Eisner | Chester Gould | Milton Caniff
Quel autre héros Lee Falk a-t-il créé, en 1934 ? | Mandrake | Flash Gordon | Dick Tracy | Le Spirit | Doc Savage
{Haut-de-forme}{Baguette magique}Quel héros de bande dessinée des années 30 combat le crime ainsi ? | Mandrake | Le Fantôme | The Shadow | Le Spirit | Judex
Qui a créé Fantômette ? | Georges Chaulet | Paul-Jacques Bonzon | Enid Blyton | Henri Vernes | Pierre Probst
Dans quelle ville vit Fantômette ? | Framboisy | Champignac | Fouilly-les-Oies | Mortebouse | Groville
Qui a créé Superdupont avec Jacques Lob ? | Gotlib | Uderzo | Franquin | Reiser | Druillet
Qui a créé Astro Boy ? | Osamu Tezuka | Leiji Matsumoto | Go Nagai | Shotaro Ishinomori | Akira Toriyama
Qui a créé Kamen Rider ? | Shotaro Ishinomori | Eiji Tsuburaya | Osamu Tezuka | Go Nagai | Naoko Takeuchi
Quel insecte a inspiré le casque du premier Kamen Rider ? | {Criquet} | {Abeille} | {Fourmi} | {Scarabée} | {Mouche}
Combien de temps environ Ultraman peut-il se battre sur Terre ? | 3 minutes | 30 secondes | 10 minutes | 1 heure | 24 heures
De quelle série japonaise viennent les images des premiers Power Rangers ? | Zyuranger | Goranger | Bioman | Liveman | Jetman
Qui a créé Sailor Moon ? | Naoko Takeuchi | Rumiko Takahashi | Riyoko Ikeda | CLAMP | Kohei Horikoshi
Qui dessine le manga One Punch Man publié en volumes ? | Yusuke Murata | Kohei Horikoshi | Takeshi Obata | Hiro Mashima | Boichi
Qui a créé My Hero Academia ? | Kohei Horikoshi | Tite Kubo | Eiichiro Oda | Yusuke Murata | Masashi Kishimoto
Qui a créé le dessin animé Miraculous ? | Thomas Astruc | Romuald Racioppo | Alexandre Astier | Michel Ocelot | Sébastien Tarrieu
Qui a créé Les Super Nanas ? | Craig McCracken | Genndy Tartakovsky | Butch Hartman | Pendleton Ward | Seth MacFarlane
Quel groupe d'artistes célèbres fonde Image Comics en 1992 ? | D'anciens dessinateurs de Marvel | Des auteurs français | Des dessinateurs de Disney | Des mangakas | Des romanciers britanniques
Quel est le vrai nom de RoboCop ? | Alex Murphy | Clarence Boddicker | Dick Jones | Bob Morton | Robert Copeland
Quel est le vrai nom du Frelon Vert ? | Britt Reid | Lamont Cranston | Denny Colt | Kent Allard | John Reid
Qui a prêté sa voix à The Shadow à la radio en 1937 ? | Orson Welles | Humphrey Bogart | Cary Grant | Clark Gable | Frank Sinatra
Quel est le vrai nom de The Crow au cinéma, en 1994 ? | Eric Draven | Eric Killian | Edward Raven | Ash Corven | Alex Corvis
Dans quel pays a été créé le héros rouge El Chapulín Colorado ? | {Mexique} | {Espagne} | {Pérou} | {Cuba} | {Argentine}
Dans quel pays a été créé le héros de BD Superlópez ? | {Espagne} | {Mexique} | {Chili} | {Italie} | {Colombie}
Dans quel pays a été créé Krrish, super-héros de cinéma ? | {Inde} | {Népal} | {Indonésie} | {Turquie} | {Égypte}
Dans quel pays a été créé Captain Canuck ? | {Canada} | {Royaume-Uni} | {Australie} | {Irlande} | {Danemark}
Dans quel pays ont été créés les héros de BD Photonik et Mikros ? | {France} | {Italie} | {Belgique} | {Allemagne} | {Portugal} // Ils ont été publiés à Lyon par les éditions Lug.
Quel auteur français a imaginé le Nyctalope, un des tout premiers surhommes, avant 1914 ? | Jean de La Hire | Jules Verne | Gaston Leroux | Maurice Leblanc | Gustave Le Rouge
Quelle inspectrice porte le gantelet de Witchblade ? | Sara Pezzini | Angela Spica | Lara Croft | Renee Montoya | Jessica Priest
Quel fan d'aviation devient Rocketeer ? | Cliff Secord | Jenny Blake | Howard Hughes | Buck Rogers | Neville Sinclair
De quel animal est déguisé Arthur, l'acolyte de The Tick ? | Un papillon de nuit | Un lapin | Une tique | Une puce | Un écureuil
Dans South Park, qui se cache sous le masque de Mysterion ? | Kenny | Cartman | Kyle | Stan | Butters
Combien de personnalités, en comptant la Bête, vivent dans Kevin, le héros du film Split ? | 24 | 7 | 12 | 23 | 30
`;
window.QCM_NOMS = {marvel:'Marvel',dc:'DC Comics',autres:'Autres héros'};
/* Nom de l'image dans les questions : nom du fichier dans img/ (sans .webp).
   Images : Fluent Emoji (Microsoft, licence MIT) et flag-icons (licence MIT). */
window.QCM_IMAGES = { "Abeille": "abeille", "Aigle": "aigle", "Ail": "ail", "Aimant": "aimant", "Algérie": "algerie", "Allemagne": "allemagne", "Amphore": "amphore", "Ampoule": "ampoule", "Ancre": "ancre", "Appareil photo": "appareil-photo", "Araignée": "araignee", "Arbre": "arbre", "Arc et flèche": "arc-et-fleche", "Argentine": "argentine", "Australie": "australie", "Autriche": "autriche", "Bacon": "bacon", "Bague": "bague", "Baguette magique": "baguette-magique", "Balai": "balai", "Balance": "balance", "Ballon gonflable": "ballon-gonflable", "Baril de pétrole": "baril-de-petrole", "Belgique": "belgique", "Blaireau": "blaireau", "Bombe": "bombe", "Boomerang": "boomerang", "Bouclier": "bouclier", "Boule de cristal": "boule-de-cristal", "Boussole": "boussole", "Brocoli": "brocoli", "Brésil": "bresil", "Bulgarie": "bulgarie", "Cactus": "cactus", "Canada": "canada", "Canard": "canard", "Carreau": "carreau", "Casque militaire": "casque-militaire", "Cerf": "cerf", "Cerveau": "cerveau", "Champignon": "champignon", "Chat noir": "chat-noir", "Chat roux": "chat-roux", "Chauve-souris": "chauve-souris", "Chaînes": "chaines", "Chenille": "chenille", "Cheval": "cheval", "Chien": "chien", "Chili": "chili", "Chine": "chine", "Chèvre": "chevre", "Clé": "cle", "Clé à molette": "cle-a-molette", "Coccinelle": "coccinelle", "Cochon": "cochon", "Colombie": "colombie", "Comète": "comete", "Cookie": "cookie", "Corbeau": "corbeau", "Corée du Sud": "coree-du-sud", "Couronne": "couronne", "Crabe": "crabe", "Criquet": "criquet", "Crocodile": "crocodile", "Croissant": "croissant", "Croissant de lune": "croissant-de-lune", "Crâne": "crane", "Cuba": "cuba", "Cœur rouge": "coeur-rouge", "Dague": "dague", "Danemark": "danemark", "Diamant": "diamant", "Diplodocus": "diplodocus", "Dragon": "dragon", "Engrenage": "engrenage", "Escargot": "escargot", "Espagne": "espagne", "Extraterrestre": "extraterrestre", "Fantôme": "fantome", "Fauteuil roulant": "fauteuil-roulant", "Feu": "feu", "Finlande": "finlande", "Flocon": "flocon", "Fourmi": "fourmi", "France": "france", "Frisbee": "frisbee", "Fromage": "fromage", "Gant de boxe": "gant-de-boxe", "Garde royal": "garde-royal", "Glaçon": "glacon", "Gorille": "gorille", "Goutte d'eau": "goutte-d-eau", "Grenouille": "grenouille", "Groenland": "groenland", "Grèce": "grece", "Guitare": "guitare", "Hache": "hache", "Hamburger": "hamburger", "Haut-de-forme": "haut-de-forme", "Hibou": "hibou", "Homard": "homard", "Hongrie": "hongrie", "Hélicoptère": "helicoptere", "Inde": "inde", "Indonésie": "indonesie", "Irlande": "irlande", "Islande": "islande", "Italie": "italie", "Japon": "japon", "Joker": "joker", "Lampe torche": "lampe-torche", "Lapin": "lapin", "Lion": "lion", "Loup": "loup", "Loutre": "loutre", "Lézard": "lezard", "Mammouth": "mammouth", "Marteau": "marteau", "Mexique": "mexique", "Montre": "montre", "Moto": "moto", "Mouche": "mouche", "Méduse": "meduse", "Ninja": "ninja", "Norvège": "norvege", "Note de musique": "note-de-musique", "Nuage": "nuage", "Népal": "nepal", "Orage": "orage", "Os": "os", "Ours brun": "ours-brun", "Pancakes": "pancakes", "Paon": "paon", "Papillon": "papillon", "Parapluie": "parapluie", "Pays-Bas": "pays-bas", "Perroquet": "perroquet", "Phoque": "phoque", "Pieuvre": "pieuvre", "Pile": "pile", "Pinceau": "pinceau", "Pingouin": "pingouin", "Pique": "pique", "Pistolet à eau": "pistolet-a-eau", "Pizza": "pizza", "Pièce de monnaie": "piece-de-monnaie", "Plante en pot": "plante-en-pot", "Planète Terre": "planete-terre", "Pleine lune": "pleine-lune", "Plume": "plume", "Point d'interrogation": "point-d-interrogation", "Poisson bleu": "poisson-bleu", "Pologne": "pologne", "Portugal": "portugal", "Princesse": "princesse", "Pérou": "perou", "Rat": "rat", "Raton laveur": "raton-laveur", "Renard": "renard", "Requin": "requin", "Rhinocéros": "rhinoceros", "Robot": "robot", "Rocher": "rocher", "Roumanie": "roumanie", "Royaume-Uni": "royaume-uni", "Russie": "russie", "Sablier": "sablier", "Sanglier": "sanglier", "Saturne": "saturne", "Scarabée": "scarabee", "Scorpion": "scorpion", "Serpent": "serpent", "Singe": "singe", "Skateboard": "skateboard", "Smartphone": "smartphone", "Soleil": "soleil", "Souris": "souris", "Spaghettis": "spaghettis", "Stéthoscope": "stethoscope", "Suisse": "suisse", "Super-héros": "super-heros", "Sushi": "sushi", "Taco": "taco", "Taureau": "taureau", "Tchéquie": "tchequie", "Tigre": "tigre", "Toile d'araignée": "toile-d-araignee", "Tornade": "tornade", "Tortue": "tortue", "Tournesol": "tournesol", "Trident": "trident", "Tronc d'arbre": "tronc-d-arbre", "Trottinette": "trottinette", "Trèfle": "trefle", "Turquie": "turquie", "Tyrannosaure": "tyrannosaure", "Ukraine": "ukraine", "Vague": "vague", "Valise": "valise", "Vampire": "vampire", "Viande à l'os": "viande-a-l-os", "Voiture": "voiture", "Volcan": "volcan", "Vélo": "velo", "Yo-yo": "yo-yo", "Zombie": "zombie", "Éclair": "eclair", "École": "ecole", "Écureuil": "ecureuil", "Égypte": "egypte", "Éléphant": "elephant", "Épées": "epees", "États-Unis": "etats-unis", "Étoile": "etoile", "Œil": "oeil", "Œuf": "oeuf" };

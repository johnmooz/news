/* Quiz Films : la banque de questions (facile à compléter).
   Une ligne = une question :  Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul.
   {Requin} = une image de la liste QCM_IMAGES (tout en bas). Elle marche dans la question comme dans les réponses.
   == genre niveau : action, aventure, fantastique, sf, horreur, comedie, animation ou policier ; 1 facile, 2 moyen, 3 difficile. */
window.QCM_TEXTE = `
== action 1
Quel agent secret porte le matricule 007 ? | James Bond | Ethan Hunt | Jason Bourne | Johnny English | John Wick
Quel acteur joue Ethan Hunt dans Mission : Impossible ? | Tom Cruise | Brad Pitt | Matt Damon | Bruce Willis | Vin Diesel // Il réalise lui-même la plupart de ses cascades.
Qui joue Dominic Toretto dans Fast and Furious ? | Vin Diesel | Jason Statham | Dwayne Johnson | Paul Walker | Mark Wahlberg
Avec quel véhicule les héros de Fast and Furious font-ils la course ? | {Voiture} | {Vélo} | {Tracteur} | {Voilier} | {Cheval}
Dans Speed, quel véhicule ne doit surtout pas ralentir ? | {Autobus} | {Hélicoptère} | {Moto} | {Voilier} | {Tracteur} // Une bombe doit exploser s'il roule trop lentement.
Quel sport pratique Rocky Balboa ? | {Gant de boxe} | {Ballon de basket} | {Tennis} | {Arc et flèche} | {Skis}
Quel acteur joue Rocky ? | Sylvester Stallone | Arnold Schwarzenegger | Bruce Willis | Mel Gibson | Jean-Claude Van Damme // Il a aussi écrit le scénario.
Quel acteur joue John Wick ? | Keanu Reeves | Tom Cruise | Liam Neeson | Nicolas Cage | Matt Damon
Quel animal, cadeau de sa femme, John Wick veut-il venger ? | {Chien} | {Chat noir} | {Cheval} | {Lapin} | {Perroquet}
Que pilote Maverick dans Top Gun ? | {Avion} | {Hélicoptère} | {Fusée} | {Soucoupe volante} | {Montgolfière} // Il pilote un avion de chasse de la marine américaine.
Dans Taken, qui est enlevé à Paris ? | La fille du héros | Le frère du héros | Le chien du héros | Le patron du héros | Le voisin du héros
Qui joue le père prêt à tout dans Taken ? | Liam Neeson | Harrison Ford | Mel Gibson | Sean Connery | Tom Hanks
Qui joue Maximus dans Gladiator ? | Russell Crowe | Brad Pitt | Gerard Butler | Mel Gibson | Kevin Costner
Dans quelle ville se trouve la grande arène de Gladiator ? | Rome | Athènes | Paris | Le Caire | Carthage
Dans quelle ville se passe le film français Taxi, sorti en 1998 ? | Marseille | Lyon | Paris | Lille | Bordeaux
Quel acteur conduit le taxi blanc dans Taxi ? | Samy Naceri | Jean Reno | Gérard Lanvin | Dany Boon | Omar Sy
Que fait faire Monsieur Miyagi à Daniel pour débuter son entraînement dans Karaté Kid ? | Lustrer des voitures | Couper du bois | Laver la vaisselle | Tondre la pelouse | Porter des pierres // Frotter, lustrer : les gestes servent ensuite à parer les coups.
Qui est John Rambo ? | Un ancien soldat | Un boxeur | Un pilote de course | Un chasseur de vampires | Un joueur de poker
Quelle boisson James Bond commande-t-il au shaker, pas à la cuillère ? | {Cocktail} | {Bière} | {Verre de lait} | {Boisson chaude} | {Soda} // Un vodka-martini, bien sûr.
Quelle marque de voiture est liée à James Bond ? | Aston Martin | Ferrari | Peugeot | Volkswagen | Cadillac
Quel acteur forme un duo avec Chris Tucker dans Rush Hour ? | Jackie Chan | Jet Li | Bruce Lee | Chow Yun-fat | Donnie Yen
{Tigre}{Dragon}Quel film de sabre se cache derrière ces images ? | Tigre et Dragon | Le Dernier Samouraï | Kill Bill | Karaté Kid | Opération Dragon
Dans Piège de cristal, quel policier est coincé dans une tour avec des bandits ? | John McClane | Martin Riggs | Jack Traven | Harry Callahan | Axel Foley

== action 2
Qui fut le premier James Bond du cinéma, dans James Bond 007 contre Dr No ? | Sean Connery | Roger Moore | Pierce Brosnan | Timothy Dalton | George Lazenby
Qui joue James Bond dans Casino Royale, en 2006 ? | Daniel Craig | Pierce Brosnan | Roger Moore | Timothy Dalton | Hugh Grant
{Médaille d'or}{Œil}Quel James Bond se cache derrière ces images ? | GoldenEye | Skyfall | Moonraker | Octopussy | Casino Royale // « Eye » veut dire œil en anglais.
Quelle lettre désigne l'inventeur des gadgets de James Bond ? | Q | M | R | X | Z // M, c'est la patronne ou le patron.
Qui joue Furiosa dans Mad Max : Fury Road ? | Charlize Theron | Angelina Jolie | Uma Thurman | Milla Jovovich | Scarlett Johansson
De quelle couleur est la combinaison de la Mariée dans Kill Bill ? | Jaune et noire | Rouge et noire | Toute blanche | Bleue et blanche | Toute verte // C'est un hommage à Bruce Lee.
Qui a réalisé Kill Bill ? | Quentin Tarantino | John Woo | Luc Besson | Ridley Scott | Michael Bay
Pendant quelle fête se passe Piège de cristal ? | {Sapin de Noël} | {Citrouille d'Halloween} | {Gâteau d'anniversaire} | {Feu d'artifice} | {Mariage}
Dans quelle tour se passe Piège de cristal ? | Le Nakatomi Plaza | L'Empire State Building | La tour Montparnasse | La Trump Tower | Le Burj Khalifa
Quelle actrice prend le volant du bus dans Speed ? | Sandra Bullock | Julia Roberts | Demi Moore | Cameron Diaz | Meg Ryan
Que s'échangent les deux ennemis de Volte-face ? | Leur visage | Leur voix | Leur cerveau | Leur maison | Leur montre
De quoi Léon ne se sépare-t-il jamais dans le film de Luc Besson ? | {Plante en pot} | {Ours en peluche} | {Parapluie} | {Guitare} | {Perroquet} // « C'est ma meilleure amie. »
Quel sport pratiquent les braqueurs de Point Break ? | Le surf | Le ski | La boxe | L'escalade | Le golf
Quel empereur est l'ennemi de Maximus dans Gladiator ? | Commode | Néron | Jules César | Auguste | Caligula
De quelle cité grecque viennent les guerriers de 300 ? | Sparte | Athènes | Troie | Corinthe | Thèbes
Quel héros grec Brad Pitt joue-t-il dans Troie ? | Achille | Ulysse | Hector | Pâris | Hercule
Quel oiseau donne son surnom au coéquipier de Maverick dans Top Gun ? | {Oie} | {Aigle} | {Hibou} | {Corbeau} | {Coq} // « Goose » veut dire oie en anglais. Son fils s'appelle Rooster, le coq !
De quoi souffre Jason Bourne au début de La Mémoire dans la peau ? | D'amnésie | De vertige | D'insomnie | De surdité | De claustrophobie
Quel acteur joue Jason Bourne ? | Matt Damon | Ben Affleck | Tom Cruise | Mark Wahlberg | Christian Bale
Quelle discipline pratiquent les héros de Banlieue 13 ? | Le parkour | Le judo | La capoeira | L'escrime | Le sumo
Qui joue le chauffeur Frank Martin dans Le Transporteur ? | Jason Statham | Vin Diesel | Jean Reno | Bruce Willis | Dolph Lundgren
{Tornade}{Vache}Quel film catastrophe se cache derrière ces images ? | Twister | Volcano | Titanic | Le Jour d'après | Armageddon
Dans Il faut sauver le soldat Ryan, pourquoi veut-on ramener Ryan chez lui ? | Ses trois frères sont morts | Il est le fils d'un général | Il connaît un code secret | Il est trop jeune | Il est blessé

== action 3
Qui a réalisé Piège de cristal ? | John McTiernan | Tony Scott | Richard Donner | Michael Bay | Renny Harlin
Quel acteur joue le méchant Hans Gruber dans Piège de cristal ? | Alan Rickman | Jeremy Irons | Gary Oldman | Christopher Walken | Willem Dafoe // Le futur professeur Rogue de Harry Potter.
Qui a réalisé Point Break, en 1991 ? | Kathryn Bigelow | James Cameron | Tony Scott | John Woo | Jan de Bont
Comment s'appelle l'agent du FBI infiltré joué par Keanu Reeves dans Point Break ? | Johnny Utah | Jack Traven | Johnny Dallas | Jack Reno | Tommy Nevada
Comment s'appellent les deux policiers de L'Arme fatale ? | Riggs et Murtaugh | Tango et Cash | Starsky et Hutch | Mills et Somerset | Carter et Lee
De quel pays vient le premier Mad Max, en 1979 ? | {Australie} | {États-Unis} | {Royaume-Uni} | {Canada} | {Afrique du Sud}
Dans quel pays se passe The Raid ? | {Indonésie} | {Thaïlande} | {Philippines} | {Viêt Nam} | {Corée du Sud}
De quel pays vient le film de combat Ong-Bak ? | {Thaïlande} | {Chine} | {Japon} | {Indonésie} | {Inde}
Qui a réalisé Les Sept Samouraïs ? | Akira Kurosawa | Yasujiro Ozu | Takeshi Kitano | Kenji Mizoguchi | Hayao Miyazaki
Quel western est un remake des Sept Samouraïs ? | Les Sept Mercenaires | Rio Bravo | La Horde sauvage | Le Bon, la Brute et le Truand | Il était une fois dans l'Ouest
Quelle voiture conduit Steve McQueen dans la poursuite de Bullitt ? | Une Ford Mustang | Une Chevrolet Camaro | Une Porsche 911 | Une Jaguar Type E | Une Dodge Viper
Quel acteur n'a joué James Bond qu'une seule fois, dans Au service secret de Sa Majesté ? | George Lazenby | Timothy Dalton | Roger Moore | Pierce Brosnan | Daniel Craig
Que lance l'homme de main Oddjob pour tuer dans Goldfinger ? | Son chapeau | Sa chaussure | Son parapluie | Sa montre | Son assiette
Qui joue Scaramanga dans L'Homme au pistolet d'or ? | Christopher Lee | Telly Savalas | Donald Pleasence | Peter Cushing | Orson Welles
Quel animal est brodé sur le blouson du héros de Drive ? | {Scorpion} | {Serpent} | {Dragon} | {Aigle} | {Tigre}
Qui a réalisé Drive, en 2011 ? | Nicolas Winding Refn | David Fincher | Michael Mann | Guy Ritchie | Edgar Wright
Quel est le vrai nom de la Mariée dans Kill Bill ? | Beatrix Kiddo | Elle Driver | Vernita Green | Mia Wallace | Jackie Brown
Qui a réalisé le premier Mission : Impossible, en 1996 ? | Brian De Palma | John Woo | J. J. Abrams | Brad Bird | Tony Scott
Avec quel objet John Wick aurait-il tué trois hommes dans un bar ? | {Crayon} | {Cuillère} | {Parapluie} | {Guitare} | {Poêle}
Quel effet donne l'impression que 1917 se passe d'une seule traite ? | Un faux plan-séquence | Un écran partagé | Des ralentis | Un film muet | Des images d'archives
Quel acteur est mort pendant le tournage de Gladiator ? | Oliver Reed | Richard Harris | Derek Jacobi | Peter O'Toole | Richard Burton // Il jouait Proximo, l'entraîneur des gladiateurs.
Qui joue Ben-Hur dans le film de 1959 ? | Charlton Heston | Kirk Douglas | Yul Brynner | Burt Lancaster | Gregory Peck

== aventure 1
Qui joue Indiana Jones ? | Harrison Ford | Sean Connery | Tom Hanks | Kevin Costner | Mel Gibson
De quel animal Indiana Jones a-t-il une peur bleue ? | {Serpent} | {Rat} | {Araignée} | {Chauve-souris} | {Scorpion}
Quel objet Indiana Jones porte-t-il à la ceinture ? | Un fouet | Une épée | Un lasso électrique | Un boomerang | Une hache
Quel est le vrai métier d'Indiana Jones ? | Professeur d'archéologie | Policier | Pilote d'avion | Médecin | Marchand de tapis
Quel acteur joue le pirate Jack Sparrow ? | Johnny Depp | Orlando Bloom | Brad Pitt | Hugh Jackman | Antonio Banderas
Comment s'appelle le bateau de Jack Sparrow ? | Le Black Pearl | Le Titanic | Le Nautilus | Le Jolly Roger | Le Bounty
Que heurte le Titanic ? | Un iceberg | Une baleine | Un sous-marin | Un phare | Un autre paquebot
Qui joue Jack dans Titanic ? | Leonardo DiCaprio | Brad Pitt | Matt Damon | Johnny Depp | Tom Cruise
Comment s'appelle l'héroïne de Titanic ? | Rose | Marguerite | Violette | Iris | Lily
Quel objet faut-il lancer pour jouer au jeu Jumanji, dans le film de 1995 ? | {Dé} | {Bombe} | {Tennis} | {Boomerang} | {Yo-yo}
Quelle lettre Zorro trace-t-il avec son épée ? | Z | V | X | S | O
Quelle est l'arme préférée de Robin des Bois ? | {Arc et flèche} | {Hache} | {Trident} | {Marteau} | {Boomerang}
Quel ballon devient l'ami du naufragé de Seul au monde ? | {Ballon de volley} | {Ballon de football} | {Ballon de basket} | {Ballon de rugby} | {Tennis} // Il l'appelle Wilson.
Quel animal géant est King Kong ? | {Gorille} | {Tyrannosaure} | {Lézard} | {Ours brun} | {Éléphant}
Dans quelle ville King Kong grimpe-t-il sur un gratte-ciel ? | New York | Tokyo | Londres | Paris | Chicago
Quelle est la devise des Trois Mousquetaires ? | Un pour tous, tous pour un | Liberté, égalité, fraternité | À l'abordage | Toujours prêts | Plus vite, plus haut, plus fort
{Planète Terre}{Montgolfière}Quelle aventure se cache derrière ces images ? | Le Tour du monde en 80 jours | Voyage au centre de la Terre | Vingt Mille Lieues sous les mers | L'Île au trésor | Seul au monde
Dans Belle et Sébastien, qui est Belle ? | {Chien} | {Cheval} | {Chèvre} | {Chat noir} | {Vache} // Une grande chienne blanche des montagnes.
Avec quel animal le héros de L'Odyssée de Pi partage-t-il son canot ? | {Tigre} | {Lion} | {Crocodile} | {Ours brun} | {Gorille}
Quelle partie de son visage complexe Cyrano de Bergerac ? | {Nez} | {Oreille} | {Œil} | {Bouche} | {Dent}
Quel animal Willy est-il dans Sauvez Willy ? | Une orque | Un dauphin | Un phoque | Un requin | Une otarie
Quel jeune mousquetaire rejoint Athos, Porthos et Aramis ? | D'Artagnan | Cyrano | Zorro | Lagardère | Fantômas
Quels animaux ont élevé Mowgli dans Le Livre de la jungle de 2016 ? | {Loup} | {Tigre} | {Ours brun} | {Singe} | {Éléphant}

== aventure 2
Que cherche Indiana Jones dans son tout premier film ? | L'Arche d'alliance | Le Saint Graal | Un crâne de cristal | La toison d'or | L'épée Excalibur
Que cherche Indiana Jones dans La Dernière Croisade ? | Le Saint Graal | L'Arche d'alliance | Les pierres de Sankara | L'Atlantide | Le trésor des Templiers
Quel acteur joue le père d'Indiana Jones ? | Sean Connery | Michael Caine | Anthony Hopkins | Clint Eastwood | Robert Redford
Quel objet de Jack Sparrow montre ce qu'on désire le plus ? | {Boussole} | {Montre} | {Miroir} | {Boule de cristal} | {Télescope}
À quel animal ressemble le visage de Davy Jones dans Pirates des Caraïbes ? | {Pieuvre} | {Requin} | {Homard} | {Tortue} | {Méduse} // Un de ses marins a une tête de requin-marteau.
Quel animal accompagne le capitaine Barbossa ? | {Singe} | {Perroquet} | {Chien} | {Rat} | {Chat noir} // Il s'appelle Jack, juste pour agacer Sparrow.
Quelle actrice joue Elizabeth Swann dans Pirates des Caraïbes ? | Keira Knightley | Kate Winslet | Natalie Portman | Emma Watson | Penélope Cruz
Qui a réalisé Titanic ? | James Cameron | Steven Spielberg | Ridley Scott | George Lucas | Peter Jackson
Comment s'appelle le collier de Titanic ? | Le Cœur de l'Océan | L'Étoile du Nord | La Larme de Lune | Le Saphir royal | La Perle noire
Quel acteur se retrouve sur une île déserte dans Seul au monde ? | Tom Hanks | Harrison Ford | Robin Williams | Kevin Costner | Matt Damon
Quel acteur combat La Momie dans le film de 1999 ? | Brendan Fraser | Nicolas Cage | Tom Cruise | Dwayne Johnson | Hugh Jackman
Que vole Nicolas Cage dans Benjamin Gates et le Trésor des Templiers ? | La Déclaration d'indépendance | La Joconde | La couronne d'Angleterre | La statue de la Liberté | Un tank
Qui porte Le Masque de Zorro en 1998 ? | Antonio Banderas | Johnny Depp | Javier Bardem | Andy Garcia | Orlando Bloom
Dans quel pays vit Crocodile Dundee au début du film ? | {Australie} | {États-Unis} | {Brésil} | {Afrique du Sud} | {Inde}
Dans quel pays se passe Le Dernier Samouraï ? | {Japon} | {Chine} | {Corée du Sud} | {Viêt Nam} | {Mongolie}
Pour quel pays William Wallace se bat-il dans Braveheart ? | {Écosse} | {Irlande} | {Angleterre} | {Pays de Galles} | {Islande}
Quel animal fascine Jacques Mayol dans Le Grand Bleu ? | {Dauphin} | {Requin} | {Pieuvre} | {Tortue} | {Phoque}
Dans Into the Wild, où le héros s'installe-t-il en Alaska ? | {Autobus} | {Tente} | {Hutte} | {Voilier} | {Voiture} // Un vieux bus abandonné, surnommé le « Magic Bus ».
Quel animal attaque Leonardo DiCaprio dans The Revenant ? | {Ours brun} | {Loup} | {Bison} | {Serpent} | {Aigle}
Quel trésor cherchent les enfants des Goonies ? | Celui de Willy le Borgne | Celui de Barbe-Noire | Celui de Rackham le Rouge | Celui du capitaine Crochet | Celui de Long John Silver
Qui joue Edmond Dantès dans Le Comte de Monte-Cristo de 2024 ? | Pierre Niney | François Civil | Romain Duris | Vincent Cassel | Louis Garrel
Qui joue l'alpiniste de Sept Ans au Tibet ? | Brad Pitt | Tom Cruise | Leonardo DiCaprio | Kevin Costner | Richard Gere
Dans Jumanji : Bienvenue dans la jungle, en 2017, qu'est devenu le jeu ? | Un jeu vidéo | Un jeu de cartes | Une appli de téléphone | Un puzzle | Un livre

== aventure 3
Qui a composé la musique d'Indiana Jones ? | John Williams | Hans Zimmer | Ennio Morricone | Danny Elfman | Howard Shore
De quel compagnon Indiana Jones a-t-il pris le nom, selon son père ? | {Chien} | {Cheval} | {Souris} | {Perroquet} | {Chat noir} // Indiana, c'était le chien de la famille !
Avec quel objet le père d'Indiana Jones effraie-t-il des oiseaux pour abattre un avion ? | {Parapluie} | {Trompette} | {Lampe torche} | {Cloche} | {Tambour}
Qui sont les deux vedettes de L'Odyssée de l'African Queen ? | Humphrey Bogart et Katharine Hepburn | Cary Grant et Grace Kelly | Clark Gable et Vivien Leigh | James Stewart et Kim Novak | Gary Cooper et Ingrid Bergman
Qui joue Lawrence d'Arabie ? | Peter O'Toole | Omar Sharif | Alec Guinness | Richard Burton | Laurence Olivier
Quel animal monte Lawrence d'Arabie pour traverser le désert ? | {Chameau} | {Éléphant} | {Zèbre} | {Âne} | {Bison}
Qui a réalisé L'Homme de Rio, avec Belmondo ? | Philippe de Broca | Gérard Oury | Henri Verneuil | Claude Lelouch | Jean-Pierre Melville
Que fait hisser Fitzcarraldo par-dessus une colline ? | Un bateau | Une locomotive | Un opéra | Une statue | Un canon // Le réalisateur Werner Herzog l'a fait pour de vrai.
Qui commande le navire de Master and Commander ? | Russell Crowe | Mel Gibson | Colin Firth | Hugh Jackman | Ralph Fiennes
Qui a réalisé The Revenant ? | Alejandro González Iñárritu | Alfonso Cuarón | Guillermo del Toro | Terrence Malick | Paul Thomas Anderson
Comment s'appelle le prêtre maudit de La Momie, en 1999 ? | Imhotep | Anubis | Toutânkhamon | Ramsès | Osiris
Comment s'appelle le tigre de L'Odyssée de Pi ? | Richard Parker | Shere Khan | Rajah | Henry Morgan | Edward Drake
Qui a réalisé L'Odyssée de Pi ? | Ang Lee | Danny Boyle | Peter Weir | Zhang Yimou | Ridley Scott
Qui a réalisé Into the Wild ? | Sean Penn | Clint Eastwood | Robert Redford | Ben Affleck | George Clooney
Combien d'Oscars Titanic a-t-il gagnés ? | 11 | 5 | 7 | 9 | 14 // Record partagé avec Ben-Hur et Le Retour du roi.
Qui joue Œil-de-Faucon dans Le Dernier des Mohicans ? | Daniel Day-Lewis | Kevin Costner | Mel Gibson | Liam Neeson | Jeremy Irons
Qui a composé la musique de Mission, avec Robert De Niro ? | Ennio Morricone | John Barry | Maurice Jarre | Vangelis | Nino Rota
Dans quel pays se passe Out of Africa ? | {Kenya} | {Afrique du Sud} | {Maroc} | {Égypte} | {Algérie}
Quel tatouage donne son surnom au bagnard joué par Steve McQueen en 1973 ? | {Papillon} | {Scorpion} | {Araignée} | {Aigle} | {Serpent}
Dans quel pays règne Le Dernier Empereur, de Bertolucci ? | {Chine} | {Japon} | {Corée du Sud} | {Russie} | {Inde}
Qui a réalisé L'Ours et La Guerre du feu ? | Jean-Jacques Annaud | Luc Besson | Jacques Perrin | Nicolas Vanier | Régis Wargnier
Qui joue D'Artagnan dans Les Trois Mousquetaires de 2023 ? | François Civil | Pierre Niney | Pio Marmaï | Romain Duris | Vincent Lacoste

== fantastique 1
Quel animal apporte le courrier de Harry Potter ? | {Hibou} | {Chat noir} | {Corbeau} | {Aigle} | {Chauve-souris}
Quelle forme a la cicatrice de Harry Potter ? | {Éclair} | {Étoile} | {Croissant de lune} | {Cœur rouge} | {Flocon}
Sur quoi vole-t-on pour jouer au Quidditch ? | {Balai} | {Dragon} | {Skateboard} | {Parapluie} | {Avion}
Comment s'appelle l'école de sorciers de Harry Potter ? | Poudlard | Beauxbâtons | Durmstrang | Azkaban | Pré-au-Lard
Dans quelle maison est Harry Potter ? | Gryffondor | Serpentard | Serdaigle | Poufsouffle | Dumbledore
Quel acteur joue Harry Potter ? | Daniel Radcliffe | Rupert Grint | Tom Felton | Elijah Wood | Robert Pattinson
Quel méchant n'ose-t-on pas nommer dans Harry Potter ? | Voldemort | Sauron | Dumbledore | Saroumane | Dobby
Quel objet Frodon doit-il détruire dans Le Seigneur des anneaux ? | {Bague} | {Couronne} | {Dague} | {Livre} | {Boule de cristal}
Quel genre de petit être est Frodon ? | Un hobbit | Un nain | Un elfe | Un gobelin | Un lutin
Quel magicien aide Frodon ? | Gandalf | Merlin | Dumbledore | Jafar | Panoramix
Comment Gollum appelle-t-il l'anneau ? | Mon précieux | Mon trésor | Mon petit | Mon joli | Mon ami
Quelle créature dort sur un tas d'or dans Le Hobbit ? | {Dragon} | {Troll} | {Araignée} | {Fantôme} | {Loup}
Où Charlie trouve-t-il son ticket d'or ? | {Tablette de chocolat} | {Glace} | {Sucette} | {Gâteau d'anniversaire} | {Beignet}
Qui dirige la chocolaterie de Charlie ? | Willy Wonka | Harry Potter | Monsieur Jack | Edward | Peter Pan
Par quel meuble entre-t-on dans le monde de Narnia ? | Une armoire | Un lit | Une table | Un bureau | Un coffre à jouets
Quel animal est Aslan dans Le Monde de Narnia ? | {Lion} | {Tigre} | {Loup} | {Ours brun} | {Aigle}
Que porte Edward à la place des mains, dans le film de Tim Burton ? | {Ciseaux} | {Fourchette et couteau} | {Marteau} | {Clé à molette} | {Aimant}
Quelle créature est Edward Cullen dans Twilight ? | {Vampire} | {Zombie} | {Fantôme} | {Troll} | {Génie}
En quoi se transforme Jacob dans Twilight ? | {Loup} | {Ours brun} | {Chauve-souris} | {Tigre} | {Corbeau}
Quel animal pressé Alice suit-elle au pays des merveilles ? | {Lapin} | {Écureuil} | {Souris} | {Renard} | {Hérisson}
Qu'est-ce qui emporte la maison de Dorothy dans Le Magicien d'Oz ? | {Tornade} | {Vague} | {Dragon} | {Montgolfière} | {Volcan}
De quelle couleur est la peau d'Elphaba dans Wicked ? | Verte | Bleue | Rose | Violette | Orange
Quelle actrice joue Maléfique en 2014 ? | Angelina Jolie | Emma Watson | Nicole Kidman | Julia Roberts | Cate Blanchett
Quel numéro porte la voie du Poudlard Express ? | 9 ¾ | 7 ½ | 10 | 12 ¼ | 3 ⅓

== fantastique 2
Quel est l'animal du Patronus de Harry Potter ? | {Cerf} | {Loup} | {Lion} | {Hibou} | {Cheval}
Quel est l'animal du Patronus d'Hermione ? | {Loutre} | {Chat noir} | {Lapin} | {Écureuil} | {Cygne}
En quel animal Sirius Black se transforme-t-il ? | {Chien} | {Cerf} | {Rat} | {Loup} | {Corbeau}
En quel animal Peter Pettigrow s'est-il caché pendant des années ? | {Rat} | {Souris} | {Chat noir} | {Crapaud} | {Hérisson} // C'était Croûtard, le rat de Ron.
De quel animal Ron Weasley a-t-il horreur ? | {Araignée} | {Serpent} | {Rat} | {Chauve-souris} | {Scorpion}
Quelle actrice joue Hermione Granger ? | Emma Watson | Keira Knightley | Emma Stone | Emily Blunt | Kristen Stewart
Comment s'appelle l'elfe de maison libéré par une chaussette ? | Dobby | Kreattur | Winky | Norbert | Hedwige
Qui a réalisé Le Seigneur des anneaux ? | Peter Jackson | Chris Columbus | Tim Burton | Ridley Scott | Guillermo del Toro
Dans quel pays Le Seigneur des anneaux a-t-il été tourné ? | {Nouvelle-Zélande} | {Irlande} | {Canada} | {Islande} | {Écosse}
Combien sont les membres de la Communauté de l'anneau ? | 9 | 5 | 7 | 12 | 13
Quel acteur joue Aragorn ? | Viggo Mortensen | Orlando Bloom | Sean Bean | Ian McKellen | Hugo Weaving
Que voudrait l'homme de fer-blanc du Magicien d'Oz ? | {Cœur rouge} | {Cerveau} | {Couronne} | {Montre} | {Feu}
Qui a réalisé Edward aux mains d'argent ? | Tim Burton | Terry Gilliam | Steven Spielberg | David Lynch | Joe Dante
Que garde Norbert Dragonneau dans sa valise ? | Des animaux fantastiques | Des potions interdites | Des livres volés | Des baguettes cassées | Des vêtements moldus
Quel acteur devient un fantôme amoureux dans Ghost ? | Patrick Swayze | Richard Gere | Kevin Costner | Tom Hanks | Mel Gibson
Quel petit animal savant vit dans la prison de La Ligne verte ? | {Souris} | {Hérisson} | {Grenouille} | {Perroquet} | {Écureuil}
Qu'a d'étrange Benjamin Button ? | Il rajeunit avec le temps | Il lit dans les pensées | Il ne dort jamais | Il parle aux morts | Il devient invisible
« Il ne peut en rester qu'un » : de quel film vient cette phrase ? | Highlander | Conan le Barbare | Excalibur | Willow | Le Treizième Guerrier
De quel dieu grec Percy Jackson est-il le fils ? | Poséidon | Zeus | Hadès | Arès | Apollon
Que manque-t-il au cavalier de Sleepy Hollow ? | Sa tête | Son cheval | Son ombre | Son bras | Sa voix
Quel acteur joue Conan le Barbare en 1982 ? | Arnold Schwarzenegger | Sylvester Stallone | Dolph Lundgren | Christophe Lambert | Kevin Sorbo
Quelle créature géante attaque Frodon près du Mordor ? | {Araignée} | {Pieuvre} | {Serpent} | {Scorpion} | {Dragon}
Dans quel film un garçon lit-il un livre qui raconte sa propre histoire ? | L'Histoire sans fin | Dark Crystal | Peter Pan | La Boussole d'or | Eragon

== fantastique 3
Qui a réalisé Harry Potter et le Prisonnier d'Azkaban ? | Alfonso Cuarón | Chris Columbus | Mike Newell | David Yates | Peter Jackson
Quel est l'animal du Patronus de Luna Lovegood ? | {Lapin} | {Papillon} | {Hibou} | {Cygne} | {Licorne} // Un lièvre, pour être précis.
Quel est l'animal du Patronus de Ron Weasley ? | {Chien} | {Rat} | {Lion} | {Renard} | {Ours brun}
Que contient la baguette de Harry Potter ? | Une plume de phénix | Un crin de licorne | Un ventricule de dragon | Une dent de basilic | Un poil de troll
Dans quel coffre de Gringotts est cachée la pierre philosophale ? | Le 713 | Le 394 | Le 687 | Le 999 | Le 221
Comment s'appelle l'épée de Frodon ? | Dard | Andúril | Glamdring | Excalibur | Orcrist
Combien d'Oscars Le Retour du roi a-t-il gagnés ? | 11 | 4 | 6 | 8 | 13 // Il a gagné dans toutes les catégories où il était nommé.
Quel acteur se cache derrière Gollum ? | Andy Serkis | Doug Jones | Martin Freeman | Billy Boyd | Benedict Cumberbatch
Qui a composé la musique du Seigneur des anneaux ? | Howard Shore | Hans Zimmer | John Williams | James Horner | Danny Elfman
Comment s'appelle le cheval blanc de Gandalf ? | Gripoil | Bucéphale | Brego | Artax | Sleipnir
En quelle année est sorti Le Magicien d'Oz avec Judy Garland ? | 1939 | 1925 | 1948 | 1955 | 1961
Que voudrait l'épouvantail du Magicien d'Oz ? | {Cerveau} | {Cœur rouge} | {Haut-de-forme} | {Livre} | {Corbeau}
Dans La vie est belle de Frank Capra, quel objet sonne quand un ange gagne ses ailes ? | {Cloche} | {Téléphone} | {Réveil} | {Trompette} | {Note de musique}
À quel jeu le chevalier affronte-t-il la Mort dans Le Septième Sceau ? | {Pion d'échecs} | {Dé} | {Joker} | {Bowling} | {Fléchettes}
Dans quel pays se passe Le Labyrinthe de Pan ? | {Espagne} | {Mexique} | {Italie} | {Portugal} | {Argentine}
Quel chanteur joue le roi des gobelins dans Labyrinthe, en 1986 ? | David Bowie | Mick Jagger | Sting | Freddie Mercury | Elton John
Qui a réalisé Princess Bride ? | Rob Reiner | Ron Howard | Joe Dante | Richard Donner | Robert Zemeckis
Que répond toujours Westley à la princesse dans Princess Bride ? | Comme vous voudrez | Jusqu'à la mort | À votre service | Pour l'honneur | Je reviendrai
Quel acteur joue la Bête dans le film de Jean Cocteau ? | Jean Marais | Jean Gabin | Gérard Philipe | Louis Jouvet | Michel Simon
Qui a réalisé La Forme de l'eau ? | Guillermo del Toro | Tim Burton | Alfonso Cuarón | Terry Gilliam | Jean-Pierre Jeunet
Qui a réalisé Excalibur, en 1981 ? | John Boorman | Ridley Scott | John Milius | Terry Gilliam | Ron Howard
Au-dessus de quelle ville veillent les anges des Ailes du désir ? | Berlin | Vienne | Paris | Prague | Rome
Qui a créé les marionnettes de Dark Crystal ? | Jim Henson | Ray Harryhausen | Stan Winston | Nick Park | Rick Baker // Le père des Muppets.
Dans quelle petite ville se passe Twilight ? | Forks | Twin Peaks | Hawkins | Derry | Salem

== sf 1
Quel méchant annonce à Luke Skywalker qu'il est son père ? | Dark Vador | L'Empereur | Boba Fett | Dark Maul | Jabba le Hutt
Quelle est l'arme des Jedi ? | Le sabre laser | Le fouet électrique | L'arc à photons | Le marteau magnétique | Le boomerang
De quelle couleur est Yoda ? | Vert | Bleu | Rouge | Jaune | Gris
Qui est le meilleur ami poilu de Han Solo ? | Chewbacca | Jar Jar Binks | R2-D2 | Yoda | Greedo
{Robot}{Poubelle}À quel petit robot de Star Wars ces images font-elles penser ? | R2-D2 | C-3PO | Dark Vador | Jabba le Hutt | L'Empereur
Sur quoi le héros de E.T. s'envole-t-il devant la Lune ? | {Vélo} | {Skateboard} | {Balai} | {Trottinette} | {Moto}
Quel objet E.T. réclame-t-il pour contacter sa maison ? | {Téléphone} | {Radio} | {Télévision} | {Lampe torche} | {Livre}
Quel animal est la vedette de Jurassic Park ? | {Tyrannosaure} | {Mammouth} | {Dragon} | {Crocodile} | {Gorille}
Quel véhicule sert à voyager dans le temps dans Retour vers le futur ? | {Voiture} | {Locomotive} | {Avion} | {Vélo} | {Soucoupe volante} // Une DeLorean. Le train volant n'arrive qu'à la toute fin du troisième film.
Qui joue Marty McFly dans Retour vers le futur ? | Michael J. Fox | Tom Cruise | Johnny Depp | Matthew Broderick | Tom Hanks
Quelles sont les couleurs des deux pilules de Matrix ? | Rouge et bleue | Verte et jaune | Noire et blanche | Orange et violette | Rose et grise
De quelle couleur sont les Na'vi dans Avatar ? | Bleus | Verts | Rouges | Violets | Jaunes
Comment s'appelle la lune où se passe Avatar ? | Pandora | Tatooine | Krypton | Arrakis | Solaris
Quel acteur joue Terminator ? | Arnold Schwarzenegger | Sylvester Stallone | Bruce Willis | Jean-Claude Van Damme | Vin Diesel
Que mettent les Men in Black pour ne pas perdre la mémoire ? | {Lunettes de soleil} | {Haut-de-forme} | {Gants} | {Écharpe} | {Casque audio}
{Planète Terre}{Singe}Quel film se cache derrière ces images ? | La Planète des singes | King Kong | L'Armée des 12 singes | Jumanji | Tarzan
{Voiture}{Horloge}{Éclair}Quel film se cache derrière ces images ? | Retour vers le futur | Fast and Furious | Transformers | Taxi | Interstellar
Que cultive le héros de Seul sur Mars pour survivre ? | {Pomme de terre} | {Carotte} | {Tomate} | {Maïs} | {Champignon}
Quelle est l'arme de Katniss dans Hunger Games ? | {Arc et flèche} | {Trident} | {Hache} | {Épées} | {Bombe}
En quoi se transforment souvent les robots de Transformers ? | {Voiture} | {Vélo} | {Dragon} | {Maison} | {Arbre}
Quelle créature géante vit sous le sable dans Dune ? | {Ver} | {Scorpion} | {Serpent} | {Fourmi} | {Crabe}
Qui devient l'ami d'Elliott dans le film de Steven Spielberg ? | {Extraterrestre} | {Robot} | {Fantôme} | {Vampire} | {Troll}
Comment s'appelle le vaisseau de Han Solo ? | Le Faucon Millenium | L'Étoile de la Mort | L'Enterprise | Le Nautilus | Le Nostromo

== sf 2
Sur quelle planète Luke Skywalker a-t-il grandi ? | Tatooine | Hoth | Endor | Naboo | Coruscant
Qui a créé Star Wars ? | George Lucas | Steven Spielberg | James Cameron | Ridley Scott | J. J. Abrams
Quel était le nom de Dark Vador avant de changer de camp ? | Anakin Skywalker | Ben Kenobi | Qui-Gon Jinn | Lando Calrissian | Poe Dameron
À quoi ressemblent les Ewoks ? | {Ours en peluche} | {Pingouin} | {Lapin} | {Koala} | {Paresseux}
Dans quoi Han Solo est-il figé à la fin de L'Empire contre-attaque ? | La carbonite | La glace | Le béton | L'ambre | Le cristal
À quelle vitesse la DeLorean voyage-t-elle dans le temps ? | 88 miles à l'heure | 50 miles à l'heure | 100 miles à l'heure | 142 miles à l'heure | 200 miles à l'heure // Soit environ 142 km/h.
En quelle année Marty arrive-t-il dans le premier Retour vers le futur ? | 1955 | 1885 | 1945 | 1969 | 2015
Quel objet volant Marty utilise-t-il en 2015 ? | {Skateboard} | {Vélo} | {Trottinette} | {Patin à roulettes} | {Moto}
Quel animal blanc Neo doit-il suivre au début de Matrix ? | {Lapin} | {Chat noir} | {Hibou} | {Souris} | {Cheval} // Un tatouage en forme de lapin blanc.
Qui propose les deux pilules à Neo ? | Morpheus | L'agent Smith | Trinity | L'Oracle | Cypher
Quel insecte a permis de recréer les dinosaures de Jurassic Park ? | {Moustique} | {Abeille} | {Mouche} | {Fourmi} | {Papillon} // Il était conservé dans de l'ambre.
Où se cache l'avocat de Jurassic Park quand le T. rex arrive ? | {Toilettes} | {Voiture} | {Tente} | {Arbre} | {Hutte}
Qui a réalisé Jurassic Park ? | Steven Spielberg | George Lucas | James Cameron | Joe Johnston | Robert Zemeckis
Quel objet permet au héros d'Inception de savoir s'il rêve ? | Une toupie | Une pièce | Un miroir | Une montre | Un briquet
Qui a réalisé Inception et Interstellar ? | Christopher Nolan | Denis Villeneuve | David Fincher | Ridley Scott | Neill Blomkamp
Quel véhicule volant conduit Korben Dallas dans Le Cinquième Élément ? | {Taxi} | {Autobus} | {Ambulance} | {Voiture de police} | {Moto}
Quelle actrice joue Leeloo dans Le Cinquième Élément ? | Milla Jovovich | Natalie Portman | Uma Thurman | Charlize Theron | Anne Parillaud
Qui joue Ripley dans Alien ? | Sigourney Weaver | Jodie Foster | Linda Hamilton | Carrie Fisher | Jamie Lee Curtis
Quel animal est Frank, l'agent bavard de Men in Black ? | {Chien} | {Chat roux} | {Perroquet} | {Souris} | {Lapin} // Un carlin qui aime chanter.
Dans quoi vivent les survivants de Snowpiercer ? | {Train} | {Fusée} | {Paquebot} | {Avion} | {Autobus}
Quelle ruine célèbre découvre-t-on à la fin de La Planète des singes, en 1968 ? | {Statue de la Liberté} | {Tour de Tokyo} | {Château} | {Moaï} | {Temple}
Qui joue Paul Atréides dans Dune, de Denis Villeneuve ? | Timothée Chalamet | Tom Holland | Robert Pattinson | Austin Butler | Ansel Elgort
Sur quelle planète se passe une grande partie de Total Recall ? | Mars | Vénus | Saturne | Jupiter | Pluton
Quel jour a lieu la grande contre-attaque d'Independence Day ? | Le 4 juillet | Le 14 juillet | Le 1er janvier | Le 25 décembre | Le 31 octobre

== sf 3
Qui a réalisé 2001, l'Odyssée de l'espace ? | Stanley Kubrick | Ridley Scott | George Lucas | Andreï Tarkovski | Fritz Lang
Quel objet lancé en l'air par un singe devient un vaisseau dans 2001 ? | {Os} | {Rocher} | {Plume} | {Banane} | {Bûche}
Comment s'appelle l'ordinateur de 2001 en version originale ? | HAL 9000 | Skynet | Mother | WOPR | Deep Thought
Quel animal en papier plié trouve Deckard à la fin de Blade Runner ? | {Licorne} | {Cygne} | {Dragon} | {Hibou} | {Grenouille}
Quel écrivain a inspiré Blade Runner, Total Recall et Minority Report ? | Philip K. Dick | Isaac Asimov | Ray Bradbury | Arthur C. Clarke | Frank Herbert
Qui a réalisé Metropolis, en 1927 ? | Fritz Lang | F. W. Murnau | Charlie Chaplin | Georges Méliès | Sergueï Eisenstein
Qui a réalisé Le Voyage dans la Lune, en 1902 ? | Georges Méliès | Louis Lumière | Louis Feuillade | Abel Gance | Charles Pathé
Quel animal vit à bord du vaisseau dans Alien ? | {Chat roux} | {Chien} | {Souris} | {Perroquet} | {Tortue} // Il s'appelle Jones.
Où est cachée la galaxie dans Men in Black ? | Au collier d'un chat | Dans une montre | Dans une valise | Dans une bague | Dans un œil
Qui joue le T-1000 dans Terminator 2 ? | Robert Patrick | Michael Biehn | Edward Furlong | Lance Henriksen | Kyle MacLachlan
Quel film court français a inspiré L'Armée des 12 singes ? | La Jetée | Le Ballon rouge | Le Dernier Combat | Entr'acte | Foutaises
Que sculpte Roy avec sa purée dans Rencontres du troisième type ? | Une montagne | Une soucoupe | Un visage | Une fusée | Un château
Quel cinéaste français joue un savant dans Rencontres du troisième type ? | François Truffaut | Jean-Luc Godard | Claude Chabrol | Jacques Tati | Louis Malle
Qui a réalisé L'Empire contre-attaque ? | Irvin Kershner | George Lucas | Richard Marquand | Steven Spielberg | Ron Howard
Qui joue Obi-Wan Kenobi dans le tout premier Star Wars ? | Alec Guinness | Peter Cushing | Christopher Lee | Ewan McGregor | Peter O'Toole
Combien de formes de communication connaît C-3PO ? | Plus de 6 millions | Plus de 1 000 | Plus de 50 000 | Plus de 200 | Plus de 1 milliard
Qui a réalisé Solaris et Stalker ? | Andreï Tarkovski | Sergueï Eisenstein | Andrzej Zulawski | Milos Forman | Mikhaïl Kalatozov
Dans quel pays se passe District 9 ? | {Afrique du Sud} | {États-Unis} | {Australie} | {Brésil} | {Inde}
Qu'est-ce qui vient à bout des Martiens dans « Mars Attacks! » ? | Une chanson | L'eau salée | Le froid | Un virus informatique | Le chocolat
Dans quelle ville patrouille RoboCop ? | Detroit | Chicago | New York | Los Angeles | Dallas
Quel acteur joue Snake Plissken dans New York 1997 ? | Kurt Russell | Mel Gibson | Clint Eastwood | Charles Bronson | Lee Van Cleef
Quel est le métier de l'héroïne de Premier Contact ? | Linguiste | Pilote | Médecin | Informaticienne | Astronaute
Que libère vraiment l'Armée des 12 singes ? | Les animaux du zoo | Un virus mortel | Des prisonniers | Des robots | Un savant fou
Avec quel aliment Elliott attire-t-il E.T. chez lui ? | {Bonbon} | {Pizza} | {Carotte} | {Banane} | {Fromage} // Des Reese's Pieces : leurs ventes ont bondi !
Que veut protéger le héros de Silent Running dans l'espace ? | {Arbre} | {Chat noir} | {Livre} | {Guitare} | {Diamant} // Les dernières forêts de la Terre.

== horreur 1
Quel animal terrorise la plage dans Les Dents de la mer ? | {Requin} | {Pieuvre} | {Crocodile} | {Crabe} | {Méduse}
Sous quelle apparence se montre le monstre de Ça ? | {Clown} | {Père Noël} | {Robot} | {Vampire} | {Poupées}
Quel objet rouge accompagne souvent le clown de Ça ? | {Ballon gonflable} | {Parapluie} | {Rose} | {Bougie} | {Sucette}
Quel aliment fait fuir Dracula ? | {Ail} | {Oignon} | {Carotte} | {Fromage} | {Piment}
En quel animal Dracula aime-t-il se changer ? | {Chauve-souris} | {Chat noir} | {Hibou} | {Araignée} | {Corbeau}
Qu'est-ce que Chucky ? | Une poupée tueuse | Un chien enragé | Un fantôme | Un vampire | Un extraterrestre
Où Freddy Krueger attaque-t-il ses victimes ? | Dans leurs rêves | À la plage | Au supermarché | Dans l'espace | Dans le métro
Que porte Freddy Krueger à la main ? | Un gant à lames | Une hache | Une lanterne | Un crochet | Une montre
Quel masque porte Jason dans Vendredi 13 ? | Un masque de hockey | Un masque de clown | Un masque de plongée | Un masque de loup | Un masque de chat
Avec quel objet le tueur de Scream fait-il d'abord peur à ses victimes ? | {Téléphone} | {Lettre} | {Radio} | {Télévision} | {Miroir}
Quel objet maudit faut-il éviter de regarder dans The Ring ? | {Cassette vidéo} | {Livre} | {Miroir} | {Tableau} | {Montre}
Qu'est-ce qui transforme un loup-garou ? | {Pleine lune} | {Soleil} | {Orage} | {Neige} | {Arc-en-ciel}
Qui est Frankenstein ? | Le savant qui crée le monstre | Le monstre lui-même | Un vampire | Un loup-garou | Une momie // On se trompe souvent : la créature n'a pas de nom.
Quel animal géant attaque dans Anaconda ? | {Serpent} | {Araignée} | {Crocodile} | {Requin} | {Rat}
Quel animal envahit la ville dans Arachnophobie ? | {Araignée} | {Cafard} | {Fourmi} | {Rat} | {Scorpion}
En quel insecte se transforme un savant joué par Jeff Goldblum ? | {Mouche} | {Fourmi} | {Abeille} | {Moustique} | {Papillon}
Que ne faut-il surtout pas faire avec un Mogwai, dans Gremlins ? | Le nourrir après minuit | Lui parler | Le caresser | Lui lire une histoire | Le mettre au lit
Qu'est-ce qui fait se multiplier les Gremlins ? | {Goutte d'eau} | {Feu} | {Glaçon} | {Soleil} | {Note de musique}
Quelle règle faut-il suivre pour survivre dans Sans un bruit ? | Rester silencieux | Fermer les yeux | Ne pas dormir | Ne pas bouger | Allumer la lumière
Qu'est-ce qu'Annabelle ? | Une poupée hantée | Une maison hantée | Une voiture hantée | Une sorcière | Une île
Que réclament les zombies du Retour des morts-vivants ? | {Cerveau} | {Pizza} | {Os} | {Carotte} | {Hamburger}
Qui est possédé par un démon dans L'Exorciste ? | Une fillette | Un policier | Un chien | Un pianiste | Un boulanger
Quel réalisateur a filmé Les Oiseaux et Psychose ? | Alfred Hitchcock | Steven Spielberg | Tim Burton | Stanley Kubrick | Wes Craven

== horreur 2
Quel acteur joue Jack Torrance dans Shining ? | Jack Nicholson | Anthony Hopkins | Robert De Niro | Al Pacino | Christopher Walken
Avec quel outil Jack défonce-t-il la porte dans Shining ? | {Hache} | {Marteau} | {Scie} | {Pioche} | {Clé à molette}
Où se passe Shining ? | Dans un hôtel | Dans un hôpital | Dans une école | Sur un bateau | Dans un château
Où a lieu la scène la plus célèbre de Psychose ? | {Douche} | {Lit} | {Voiture} | {Ascenseur} | {Tente}
Quel écrivain a imaginé Shining, Ça et Carrie ? | Stephen King | Bram Stoker | Edgar Allan Poe | H. P. Lovecraft | Agatha Christie
Quelle phrase dit le petit garçon de Sixième Sens ? | Je vois des gens qui sont morts | Ils sont là | Il fait noir ici | Ne te retourne pas | Tout le monde flotte
Qui joue le psychologue de Sixième Sens ? | Bruce Willis | Tom Hanks | Mel Gibson | Harrison Ford | Richard Gere
Le sang de quel animal tombe sur Carrie au bal ? | {Cochon} | {Vache} | {Poulet} | {Mouton} | {Cheval}
Quel animal devient fou dans Cujo ? | {Chien} | {Chat noir} | {Cheval} | {Rat} | {Ours brun}
Qu'est-ce que Christine, dans le film de John Carpenter ? | {Voiture} | {Maison} | {Poupées} | {Ordinateur} | {Paquebot} // Une Plymouth Fury rouge.
Quel objet donne son surnom au tueur de Saw ? | {Pièce de puzzle} | {Dé} | {Joker} | {Pion d'échecs} | {Fléchettes} // Jigsaw veut dire puzzle.
De quel pays vient Dernier Train pour Busan ? | {Corée du Sud} | {Japon} | {Chine} | {Thaïlande} | {Viêt Nam}
Dans quel pays se passe la fête de Midsommar ? | {Suède} | {Danemark} | {Finlande} | {Norvège} | {Islande}
De quel pays vient le film de zombies [REC] ? | {Espagne} | {Italie} | {France} | {Mexique} | {Argentine}
« Dans l'espace, personne ne vous entend crier » : c'est l'accroche de quel film ? | Alien | The Thing | Event Horizon | Gravity | Life
Où se passe Le Projet Blair Witch ? | Dans une forêt | Dans un désert | Dans une prison | Sur une île | Dans un musée
Devant quel objet faut-il répéter le nom de Candyman ? | {Miroir} | {Bougie} | {Télévision} | {Porte} | {Horloge}
Comment s'appelle le tueur masqué d'Halloween ? | Michael Myers | Freddy Krueger | Jason Voorhees | Norman Bates | Leatherface
Dans quel lieu se passe Vendredi 13 ? | Le camp de Crystal Lake | L'hôtel Overlook | Elm Street | Le motel Bates | Haddonfield
Quel couple d'enquêteurs suit-on dans Conjuring ? | Les Warren | Les Torrance | Les Freeling | Les Lutz | Les Lambert
Avec quoi la mère de Get Out hypnotise-t-elle Chris ? | {Boisson chaude} | {Montre} | {Bougie} | {Boule de cristal} | {Note de musique} // Elle tourne sa cuillère dans une tasse de thé.
Quelle actrice protège ses enfants de la lumière dans Les Autres ? | Nicole Kidman | Julianne Moore | Naomi Watts | Toni Collette | Cate Blanchett
Que dit le chef Brody en voyant le requin des Dents de la mer ? | Il faudrait un plus gros bateau | Tous à l'eau | On rentre au port | Je déteste la mer | Ce n'est qu'un poisson

== horreur 3
Quel est le numéro de la chambre interdite dans le film Shining ? | 237 | 217 | 101 | 666 | 1408 // C'est la 217 dans le roman.
Avec quoi Hitchcock a-t-il imité le sang dans Psychose ? | Du sirop de chocolat | Du ketchup | Du jus de tomate | De l'encre | Du vin rouge // Le film est en noir et blanc !
Quelle actrice est la victime de la scène de la douche dans Psychose ? | Janet Leigh | Tippi Hedren | Grace Kelly | Kim Novak | Vera Miles
Sur quel visage a été moulé le masque de Michael Myers dans Halloween ? | Celui du capitaine Kirk | Celui de Clint Eastwood | Celui d'Elvis Presley | Celui de Richard Nixon | Celui de Frankenstein // Un masque de William Shatner repeint en blanc.
Qui est la tueuse du premier Vendredi 13 ? | La mère de Jason | La sœur de Jason | La cuisinière | L'infirmière | Une policière
Qui a réalisé La Nuit des morts-vivants, en 1968 ? | George A. Romero | John Carpenter | Wes Craven | Tobe Hooper | Lucio Fulci
Qui a réalisé Nosferatu, en 1922 ? | F. W. Murnau | Fritz Lang | Tod Browning | Robert Wiene | Carl Theodor Dreyer
Qui a réalisé L'Exorciste ? | William Friedkin | Roman Polanski | Richard Donner | Brian De Palma | Stuart Rosenberg
Quels insectes accompagnent Candyman ? | {Abeille} | {Mouche} | {Cafard} | {Fourmi} | {Papillon}
Quel animal inquiétant est Black Phillip dans The Witch ? | {Chèvre} | {Corbeau} | {Chat noir} | {Loup} | {Cheval} // Un grand bouc noir.
Quel animal remplit les souterrains de Us ? | {Lapin} | {Rat} | {Chat noir} | {Corbeau} | {Serpent}
De quel pays vient Morse, l'histoire d'une petite vampire ? | {Suède} | {Danemark} | {Norvège} | {Allemagne} | {Finlande}
Dans quel pays se passe 28 Jours plus tard ? | {Royaume-Uni} | {États-Unis} | {France} | {Australie} | {Canada}
Quel animal apporte la créature à la base dans The Thing ? | {Chien} | {Pingouin} | {Phoque} | {Ours brun} | {Rat}
Qui a réalisé Suspiria, en 1977 ? | Dario Argento | Mario Bava | Lucio Fulci | Sergio Leone | Federico Fellini
Quelle actrice joue l'admiratrice terrifiante de Misery ? | Kathy Bates | Sissy Spacek | Glenn Close | Jessica Lange | Piper Laurie
Quelle île est attaquée par le requin des Dents de la mer ? | Amity | Nantucket | Alcatraz | Tortuga | Shutter Island
Dans quelle ville se passe Les Oiseaux d'Hitchcock ? | Bodega Bay | San Diego | Monterey | Santa Mira | Malibu
Qui a réalisé Scream ? | Wes Craven | John Carpenter | Sam Raimi | Sean S. Cunningham | James Wan
Quelle actrice est la future maman de Rosemary's Baby ? | Mia Farrow | Catherine Deneuve | Faye Dunaway | Jane Fonda | Julie Christie
Qui a réalisé Grave, en 2016 ? | Julia Ducournau | Coralie Fargeat | Céline Sciamma | Claire Denis | Marina de Van
Quel objet ouvre la porte des Cénobites dans Hellraiser ? | Un cube à énigmes | Une bague | Un livre | Une clé d'or | Un miroir
Qui a réalisé Get Out ? | Jordan Peele | Ari Aster | James Wan | Robert Eggers | Spike Lee

== comedie 1
Qui joue Jacquouille dans Les Visiteurs ? | Christian Clavier | Jean Reno | Gérard Jugnot | Thierry Lhermitte | Michel Blanc
De quelle époque viennent Les Visiteurs ? | Du Moyen Âge | De la préhistoire | Du futur | De la Révolution | De la Rome antique
Que trempe-t-on dans le café dans Bienvenue chez les Ch'tis ? | {Fromage} | {Croissant} | {Bacon} | {Œuf} | {Frites} // Une tartine de maroilles.
Que livrent Philippe et Antoine dans Bienvenue chez les Ch'tis ? | {Lettre} | {Pizza} | {Bouquet de fleurs} | {Pain} | {Verre de lait}
Qui a réalisé Bienvenue chez les Ch'tis ? | Dany Boon | Kad Merad | Franck Dubosc | Alain Chabat | Gad Elmaleh
{Maison}{Avion}Quel film de Noël se cache derrière ces images ? | Maman, j'ai raté l'avion ! | Le Grinch | Elf | La Course au jouet | Le Père Noël est une ordure
Comment s'appelle le garçon de « Maman, j'ai raté l'avion ! » ? | Kevin | Brian | Steven | Dylan | Jason
De quelle couleur est le visage de The Mask ? | Vert | Bleu | Jaune | Rouge | Violet
Quel acteur joue The Mask et Ace Ventura ? | Jim Carrey | Robin Williams | Eddie Murphy | Adam Sandler | Ben Stiller
Quel est le doudou de Mister Bean ? | {Ours en peluche} | {Lapin} | {Canard} | {Éléphant} | {Souris}
Sur quoi se déplace Philippe dans Intouchables ? | {Fauteuil roulant} | {Trottinette} | {Skateboard} | {Vélo} | {Cheval}
Qui joue Driss dans Intouchables ? | Omar Sy | Jamel Debbouze | Kad Merad | Jean Dujardin | Gad Elmaleh
Quel acteur joue le gendarme de Saint-Tropez ? | Louis de Funès | Bourvil | Fernandel | Coluche | Pierre Richard
Qui forme le duo de La Grande Vadrouille ? | Bourvil et Louis de Funès | Laurel et Hardy | Clavier et Reno | Éric et Ramzy | Omar et Fred
Qu'attend Brice de Nice toute la journée ? | {Vague} | {Neige} | {Autobus} | {Pizza} | {Pleine lune}
Quel animal est Babe, dans le film de 1995 ? | {Cochon} | {Mouton} | {Canard} | {Chien} | {Vache}
Quel animal est Beethoven, dans le film de 1992 ? | {Chien} | {Cheval} | {Singe} | {Perroquet} | {Phoque}
{Interdit}{Fantôme}Quel film se cache derrière ces images ? | SOS Fantômes | Casper | La Famille Addams | Beetlejuice | Scary Movie
Quel est le plat préféré des Tuche ? | {Frites} | {Pizza} | {Sushi} | {Brocoli} | {Spaghettis}
Comment Les Tuche deviennent-ils riches ? | En gagnant au loto | En trouvant du pétrole | En braquant une banque | En chantant | En inventant une machine
En quoi se déguise Robin Williams dans Madame Doubtfire ? | En nounou | En policière | En infirmière | En mariée | En sorcière
Quelle est la couleur préférée de Barbie dans son film ? | Le rose | Le bleu | Le vert | Le noir | Le jaune
Dans quel pays Astérix part-il en Mission Cléopâtre ? | {Égypte} | {Italie} | {Grèce} | {Royaume-Uni} | {Suisse}
Quel squelette joue comme un chiot dans La Nuit au musée ? | {Tyrannosaure} | {Mammouth} | {Baleine} | {Éléphant} | {Cheval}

== comedie 2
Qui joue l'architecte Numérobis dans Astérix et Obélix : Mission Cléopâtre ? | Jamel Debbouze | Gérard Darmon | Édouard Baer | Alain Chabat | Claude Rich
Quel animal élève-t-on dans la fausse société d'OSS 117 au Caire ? | {Poulet} | {Chameau} | {Mouton} | {Crocodile} | {Lapin} // La SCEP, Société cairote d'élevage de poulets.
Quel acteur joue OSS 117 et Brice de Nice ? | Jean Dujardin | Gilles Lellouche | Franck Dubosc | Clovis Cornillac | Gad Elmaleh
Dans quoi tombe Louis de Funès dans Les Aventures de Rabbi Jacob ? | Une cuve de chewing-gum | Une cuve de peinture | Une piscine de soupe | Un tas de farine | Un étang
Avec quoi François Pignon fait-il ses maquettes dans Le Dîner de cons ? | Des allumettes | Des bouchons | Des trombones | Du carton | Des pâtes
Qui a réalisé Le Corniaud, La Grande Vadrouille et Rabbi Jacob ? | Gérard Oury | Claude Zidi | Francis Veber | Georges Lautner | Jean Girault
Dans quelle ville se passe Very Bad Trip ? | Las Vegas | Miami | Los Angeles | Bangkok | New York
Quel animal les héros de Very Bad Trip trouvent-ils dans la salle de bain ? | {Tigre} | {Crocodile} | {Singe} | {Chameau} | {Serpent} // Il appartient à Mike Tyson.
À quel animal ressemble la camionnette de Dumb and Dumber ? | {Chien} | {Cochon} | {Souris} | {Lapin} | {Vache}
Dans quel service téléphonique se passe Le Père Noël est une ordure ? | SOS Détresse Amitié | SOS Médecins | Allô Pizza | Les Renseignements | Allô Cinéma
Quel animal Mimi-Siku garde-t-il avec lui dans Un Indien dans la ville ? | {Araignée} | {Serpent} | {Perroquet} | {Singe} | {Grenouille}
Quel animal mignon est en fait terrible dans « Monty Python : Sacré Graal ! » ? | {Lapin} | {Souris} | {Mouton} | {Canard} | {Hérisson}
Quel jeu passionne le héros de The Big Lebowski ? | {Bowling} | {Billard} | {Fléchettes} | {Pion d'échecs} | {Ping-pong}
Dans quel quartier de Paris travaille Amélie Poulain ? | Montmartre | Le Marais | Belleville | Montparnasse | La Défense
Quel acteur revit la même journée dans Un jour sans fin ? | Bill Murray | Tom Hanks | Steve Martin | Dan Aykroyd | Chevy Chase
Quel guide dirige Louis de Funès dans L'Aile ou la Cuisse ? | Le guide Duchemin | Le guide Michelin | Le guide du Routard | Le guide Tricatel | Le guide Septime
En quelle voiture part Bourvil au début du Corniaud ? | Une 2CV | Une 4L | Une Cadillac | Une DS | Une Coccinelle // « Elle va marcher beaucoup moins bien, forcément ! »
Quel prénom choque toute la famille dans Le Prénom ? | Adolphe | Napoléon | Attila | Néron | Staline
Quel sport pratique l'équipe masculine du Grand Bain ? | La natation synchronisée | Le water-polo | Le plongeon | L'aviron | Le patinage
Combien de filles ont les Verneuil dans « Qu'est-ce qu'on a fait au Bon Dieu ? » ? | 4 | 2 | 3 | 5 | 7
Que mange Charlot affamé dans La Ruée vers l'or ? | {Chaussure} | {Chapeau} | {Livre} | {Bougie} | {Écharpe} // Elle était en réglisse.
Quel acteur français a reçu l'Oscar pour The Artist ? | Jean Dujardin | Omar Sy | Vincent Cassel | Gérard Depardieu | Romain Duris
Qui joue Ken dans Barbie ? | Ryan Gosling | Chris Evans | Zac Efron | Channing Tatum | Bradley Cooper
De quel groupe d'humoristes vient La Cité de la peur ? | Les Nuls | Les Inconnus | Le Splendid | Les Robins des Bois | Les Charlots

== comedie 3
Qui a écrit les dialogues des Tontons flingueurs ? | Michel Audiard | Francis Veber | Jacques Prévert | Marcel Pagnol | Bertrand Blier
Qui a réalisé Les Tontons flingueurs ? | Georges Lautner | Henri Verneuil | Gérard Oury | Jean-Pierre Melville | Claude Sautet
Quel fruit imite le galop des chevaux dans « Monty Python : Sacré Graal ! » ? | {Noix de coco} | {Banane} | {Ananas} | {Pastèque} | {Pomme rouge}
Qu'est-ce que la Panthère rose, dans le premier film ? | {Diamant} | {Couronne} | {Tableau} | {Chat roux} | {Voiture}
Qui joue l'inspecteur Clouseau à l'origine ? | Peter Sellers | David Niven | Rowan Atkinson | Alec Guinness | Steve Martin
Quel plat rend tout le monde malade dans « Y a-t-il un pilote dans l'avion ? » ? | {Poisson bleu} | {Poulet} | {Hamburger} | {Spaghettis} | {Pizza}
Quelle est la dernière réplique de Certains l'aiment chaud ? | Personne n'est parfait | Que le spectacle commence | Embrasse-moi, idiot | Demain est un autre jour | C'est la vie
Qui a réalisé Certains l'aiment chaud ? | Billy Wilder | Howard Hawks | Ernst Lubitsch | Frank Capra | Blake Edwards
Quel instrument joue Marilyn Monroe dans Certains l'aiment chaud ? | Un ukulélé | Un violon | Un piano | Une trompette | Une harpe
Que fait danser Charlot au bout de deux fourchettes dans La Ruée vers l'or ? | {Pain} | {Carotte} | {Bougie} | {Fromage} | {Pomme de terre} // La célèbre danse des petits pains.
Que serre Charlot à la chaîne dans Les Temps modernes ? | Des boulons | Des bouchons | Des lacets | Des cravates | Des fromages
Quel personnage Jacques Tati joue-t-il dans Playtime et Mon oncle ? | Monsieur Hulot | Monsieur Loyal | Monsieur Pignon | Monsieur Jourdain | Monsieur Klein
Quelle boisson boit sans cesse le Dude de The Big Lebowski ? | Un White Russian | Un mojito | Un Bloody Mary | Une piña colada | Un martini
Avec quel objet de sport Shaun repousse-t-il les zombies dans Shaun of the Dead ? | {Batte de cricket} | {Gant de boxe} | {Boule de bowling} | {Tennis} | {Skis}
Qui joue Odile Deray dans La Cité de la peur ? | Chantal Lauby | Valérie Lemercier | Josiane Balasko | Anémone | Dominique Lavanant
Quel objet Amélie Poulain fait-elle voyager autour du monde ? | Un nain de jardin | Un parapluie | Un ours en peluche | Une valise | Un vélo
Que casse Amélie Poulain à la petite cuillère ? | Une crème brûlée | Un œuf au plat | Une meringue | Un miroir | Une noix
Qui est l'ennemi de la bonne cuisine dans L'Aile ou la Cuisse ? | Tricatel | Duchemin | Saroyan | Gargamel | Farès
Qui joue l'adjudant Gerber face à Louis de Funès dans Le Gendarme de Saint-Tropez ? | Michel Galabru | Jean Lefebvre | Bernard Blier | Claude Rich | Jacques Balutin
Qui a réalisé To Be or Not to Be, en 1942 ? | Ernst Lubitsch | Charlie Chaplin | Billy Wilder | Mel Brooks | Frank Capra
Quel animal cherche-t-on dans L'Impossible Monsieur Bébé, avec Cary Grant ? | {Léopard} | {Tigre} | {Ours brun} | {Singe} | {Zèbre} // Bébé est un léopard apprivoisé.
À quoi Harold Lloyd reste-t-il suspendu au-dessus de la rue dans « Monte là-dessus ! » ? | {Horloge} | {Parapluie} | {Échelle} | {Hélicoptère} | {Montgolfière}
Qui a réalisé La Vie de Brian ? | Terry Jones | Terry Gilliam | John Cleese | Mel Brooks | Michael Palin
Quel acteur joue trois rôles dans Docteur Folamour ? | Peter Sellers | George C. Scott | Jerry Lewis | Alec Guinness | Jack Lemmon

== animation 1
Quel animal est Simba ? | {Lion} | {Tigre} | {Ours brun} | {Loup} | {Singe}
Comment s'appelle l'oncle cruel de Simba ? | Scar | Mufasa | Rafiki | Zazu | Timon
Quel genre de poisson est Nemo ? | Un poisson-clown | Un poisson rouge | Un requin | Un thon | Un poisson-lune
Quel est le problème de Dory ? | Elle oublie tout | Elle a peur de l'eau | Elle ne sait pas lire | Elle dort tout le temps | Elle ronfle
Comment s'appelle le cow-boy de Toy Story ? | Woody | Buzz | Andy | Rex | Zigzag
Que sait créer Elsa dans La Reine des neiges ? | {Flocon} | {Feu} | {Éclair} | {Tornade} | {Tournesol}
Qui est Olaf dans La Reine des neiges ? | {Bonhomme de neige} | {Cerf} | {Pingouin} | {Troll} | {Ours brun}
Quel animal bavard accompagne Shrek ? | {Âne} | {Cheval} | {Cochon} | {Perroquet} | {Chien}
Quel animal cuisine dans Ratatouille ? | {Rat} | {Souris} | {Écureuil} | {Lapin} | {Chat roux}
Qu'est-ce qui fait s'envoler la maison de Là-haut ? | {Ballon gonflable} | {Hélicoptère} | {Fusée} | {Dragon} | {Tornade}
Quel animal est Dumbo ? | {Éléphant} | {Souris} | {Lapin} | {Lion} | {Girafe}
Quel fruit empoisonné croque Blanche-Neige ? | {Pomme rouge} | {Poire} | {Banane} | {Fraise} | {Cerises}
En quoi est changé le carrosse de Cendrillon à minuit ? | {Citrouille d'Halloween} | {Pomme rouge} | {Pastèque} | {Carotte} | {Champignon}
Quel animal est Po, le Guerrier dragon ? | {Panda} | {Ours brun} | {Singe} | {Koala} | {Tigre}
Quel fruit adorent les Minions ? | {Banane} | {Ananas} | {Fraise} | {Citron} | {Raisin}
Quelle fleur magique perd ses pétales dans La Belle et la Bête ? | {Rose} | {Tournesol} | {Tulipe} | {Hibiscus} | {Bouquet de fleurs}
Qu'est-ce qui s'allonge quand Pinocchio ment ? | {Nez} | {Oreille} | {Bouche} | {Jambe} | {Main}
Quel animal est Judy Hopps dans Zootopie ? | {Lapin} | {Renard} | {Souris} | {Mouton} | {Chat roux}
Quel animal est Manny dans L'Âge de glace ? | {Mammouth} | {Rhinocéros} | {Bison} | {Paresseux} | {Tigre}
{Renard}{Chien}Quel dessin animé de Disney se cache derrière ces images ? | Rox et Rouky | La Belle et le Clochard | Robin des Bois | Zootopie | Les 101 Dalmatiens
Quel animal est Baloo dans Le Livre de la jungle ? | {Ours brun} | {Singe} | {Éléphant} | {Tigre} | {Serpent}
Qui sort de la lampe d'Aladdin ? | Un génie | Un dragon | Un fantôme | Un lutin | Un serpent
Combien de nains vivent avec Blanche-Neige ? | 7 | 3 | 5 | 6 | 9
Quel animal est Sébastien dans La Petite Sirène ? | {Crabe} | {Homard} | {Pieuvre} | {Tortue} | {Poisson tropical}
Comment s'appelle la voiture rouge de Cars ? | Flash McQueen | Martin | Sally | Doc Hudson | Speed Racer

== animation 2
En quel animal sont changés les parents de Chihiro ? | {Cochon} | {Grenouille} | {Rat} | {Oie} | {Vache}
Qui a réalisé Mon voisin Totoro ? | Hayao Miyazaki | Isao Takahata | Makoto Shinkai | Mamoru Hosoda | Katsuhiro Otomo
Quel instrument joue Miguel dans Coco ? | {Guitare} | {Violon} | {Trompette} | {Tambour} | {Accordéon}
Dans quel pays se passe Coco ? | {Mexique} | {Espagne} | {Argentine} | {Colombie} | {Cuba}
En quel animal est changée la mère de Mérida dans Rebelle ? | {Ours brun} | {Cheval} | {Loup} | {Cerf} | {Cygne}
En quel animal est changé l'empereur Kuzco ? | {Lama} | {Âne} | {Chèvre} | {Singe} | {Chameau}
Quel animal est Iago, le compagnon de Jafar ? | {Perroquet} | {Singe} | {Serpent} | {Corbeau} | {Tigre}
Quel animal est Rajah, l'ami de Jasmine ? | {Tigre} | {Lion} | {Singe} | {Éléphant} | {Cheval}
Que protège WALL-E dans une vieille chaussure ? | {Jeune pousse} | {Diamant} | {Œuf} | {Clé} | {Bougie}
Avec quoi Raiponce assomme-t-elle Flynn ? | {Poêle} | {Marteau} | {Balai} | {Livre} | {Parapluie}
Quel animal très lent travaille au guichet dans Zootopie ? | {Paresseux} | {Escargot} | {Tortue} | {Hippopotame} | {Koala}
Quel animal rusé est Nick dans Zootopie ? | {Renard} | {Loup} | {Raton laveur} | {Blaireau} | {Lapin}
Que veut voler Gru dans Moi, moche et méchant ? | {Pleine lune} | {Soleil} | {Couronne} | {Tableau} | {Planète Terre}
De quelle émotion s'occupe le personnage rouge de Vice-versa ? | La colère | La peur | La joie | Le dégoût | La tristesse
Que récoltent Bob et Sulli dans Monstres & Cie ? | Des cris d'enfants | Des rêves | Des dents de lait | Des jouets | Des chaussettes
Dans quelle ville Nemo est-il emmené ? | Sydney | Miami | Honolulu | San Francisco | Auckland
Quel animal est Crush, le surfeur du Monde de Nemo ? | {Tortue} | {Requin} | {Dauphin} | {Phoque} | {Baleine}
Comment s'appelle le dragon noir de Harold dans Dragons ? | Krokmou | Mushu | Smaug | Drogon | Falkor
Quel aliment adore Wallace, l'ami de Gromit ? | {Fromage} | {Pizza} | {Tablette de chocolat} | {Frites} | {Bacon}
Quel animal est Archimède dans Merlin l'Enchanteur ? | {Hibou} | {Corbeau} | {Chat noir} | {Souris} | {Écureuil}
Quel fut le premier long métrage tout en images de synthèse ? | Toy Story | Shrek | 1001 Pattes | Fourmiz | Le Roi Lion // Il est sorti en 1995.
Quel minuscule héros affronte la sorcière Karaba ? | Kirikou | Tom Pouce | Azur | Arthur | Mowgli
Comment s'appelle le chef dont Rémy lit le livre dans Ratatouille ? | Auguste Gusteau | Paul Bocuse | Anton Ego | Skinner | Linguini
Quel animal est Robin des Bois dans le dessin animé de Disney ? | {Renard} | {Loup} | {Chien} | {Lion} | {Blaireau}

== animation 3
En quelle année est sorti Blanche-Neige et les Sept Nains ? | 1937 | 1928 | 1945 | 1950 | 1961
Que contient la petite boîte de Setsuko dans Le Tombeau des lucioles ? | {Bonbon} | {Clé} | {Bague} | {Plume} | {Diamant}
Qui a réalisé Le Tombeau des lucioles ? | Isao Takahata | Hayao Miyazaki | Satoshi Kon | Mamoru Oshii | Osamu Tezuka
Quel véhicule rouge conduit Kaneda dans Akira ? | {Moto} | {Voiture} | {Hélicoptère} | {Trottinette} | {Fusée}
Quel animal est Jiji, le compagnon de Kiki la petite sorcière ? | {Chat noir} | {Hibou} | {Corbeau} | {Rat} | {Grenouille}
Quel est le visage du pilote Porco Rosso ? | {Cochon} | {Sanglier} | {Chien} | {Ours brun} | {Renard}
Quel animal a élevé Princesse Mononoké ? | {Loup} | {Sanglier} | {Cerf} | {Ours brun} | {Singe}
Qu'est-ce que Calcifer dans Le Château ambulant ? | {Feu} | {Fantôme} | {Chien} | {Nuage} | {Vampire}
Que mangent Les Triplettes de Belleville ? | {Grenouille} | {Escargot} | {Rat} | {Homard} | {Poulet}
Qui a réalisé Les Triplettes de Belleville ? | Sylvain Chomet | Michel Ocelot | Jacques-Rémy Girerd | Paul Grimault | René Laloux
Quel poète a écrit Le Roi et l'Oiseau avec Paul Grimault ? | Jacques Prévert | Jean Cocteau | Paul Éluard | Raymond Queneau | Louis Aragon
Dans quel pays a grandi l'héroïne de Persepolis ? | {Iran} | {Turquie} | {Égypte} | {Inde} | {Grèce}
Qui a réalisé Kirikou et la Sorcière ? | Michel Ocelot | Sylvain Chomet | Jean-François Laguionie | Luc Besson | Paul Grimault
Qui a réalisé La Planète sauvage, en 1973 ? | René Laloux | Moebius | Paul Grimault | Enki Bilal | Jean Image
Qui a réalisé L'Étrange Noël de monsieur Jack ? | Henry Selick | Tim Burton | Nick Park | Brad Bird | Don Bluth // Tim Burton l'a imaginé et produit, mais pas réalisé.
Qui a réalisé Le Géant de fer et Les Indestructibles ? | Brad Bird | John Lasseter | Pete Docter | Andrew Stanton | Don Bluth
Quel est le nom de famille des Indestructibles ? | Parr | Jones | Smith | Powers | Fredricksen
Qui a réalisé Your Name ? | Makoto Shinkai | Mamoru Hosoda | Hayao Miyazaki | Satoshi Kon | Goro Miyazaki
Quel animal est le héros de Flow, sorti en 2024 ? | {Chat noir} | {Chien} | {Renard} | {Loutre} | {Lapin}
De quel pays vient Flow, Oscar du meilleur film d'animation ? | {Lettonie} | {Finlande} | {Pologne} | {Estonie} | {Danemark}
Qui a réalisé Fantastic Mr. Fox ? | Wes Anderson | Tim Burton | Spike Jonze | Nick Park | Henry Selick
Quel objet se multiplie quand Mickey joue au magicien dans Fantasia ? | {Balai} | {Haut-de-forme} | {Étoile} | {Livre} | {Bougie}
Quel studio britannique a créé Wallace et Gromit ? | Aardman | Laika | Pixar | Ghibli | Folimage
Quel animal danse en tutu dans Fantasia ? | {Hippopotame} | {Ours brun} | {Lion} | {Girafe} | {Vache}

== policier 1
Quel docteur aide Sherlock Holmes ? | Watson | Moriarty | House | Strange | Knock
Quel objet aide Sherlock Holmes à trouver des indices ? | {Loupe} | {Marteau} | {Boule de cristal} | {Aimant} | {Trompette}
Dans quelle ville vit Sherlock Holmes ? | Londres | Paris | New York | Rome | Dublin
Quel acteur joue Sherlock Holmes dans les films de Guy Ritchie ? | Robert Downey Jr. | Jude Law | Johnny Depp | Hugh Jackman | Daniel Craig
Où a lieu le crime de l'Orient-Express ? | {Train} | {Paquebot} | {Avion} | {Autobus} | {Hôtel}
Quelle est la fierté du détective Hercule Poirot ? | Sa moustache | Son chapeau | Sa pipe | Sa voiture | Son accent
Dans quel pays se passe Mort sur le Nil ? | {Égypte} | {Inde} | {Turquie} | {Grèce} | {Maroc}
Quelle romancière a créé Hercule Poirot et Miss Marple ? | Agatha Christie | Mary Higgins Clark | J. K. Rowling | Fred Vargas | Patricia Cornwell
Quels lieux braque la bande d'Ocean's Eleven ? | Des casinos | Des musées | Des bijouteries | Des trains | Des écoles // Trois casinos de Las Vegas le même soir.
Combien sont les complices réunis dans Ocean's Eleven ? | 11 | 5 | 7 | 9 | 13
Quel objet résume le métier des voleurs d'Insaisissables ? | {Baguette magique} | {Pinceau} | {Stéthoscope} | {Guitare} | {Clé à molette} // Ce sont des magiciens.
Quel animal est le détective Basil, chez Disney ? | {Souris} | {Chien} | {Chat roux} | {Renard} | {Hibou}
Quel animal est Roger Rabbit, accusé de meurtre ? | {Lapin} | {Canard} | {Cochon} | {Chat noir} | {Écureuil}
De qui Enola Holmes est-elle la petite sœur ? | Sherlock Holmes | Hercule Poirot | Arsène Lupin | James Bond | Harry Potter
Quel est le métier d'Arsène Lupin ? | Gentleman cambrioleur | Inspecteur de police | Avocat | Juge | Boulanger
De quoi s'occupe la famille du Parrain ? | De la mafia | D'un cirque | D'un restaurant de sushis | D'une école | D'un zoo
Quel pouvoir a l'espèce de Détective Pikachu ? | {Éclair} | {Feu} | {Vague} | {Glaçon} | {Rocher}
Quel est le grand ennemi de Sherlock Holmes ? | Moriarty | Lupin | Watson | Lestrade | Fantômas
De quel instrument joue Sherlock Holmes ? | {Violon} | {Guitare} | {Trompette} | {Accordéon} | {Tambour}
Dans Arrête-moi si tu peux, quel uniforme Frank porte-t-il pour voyager gratis ? | Pilote de ligne | Policier | Cuisinier | Facteur | Pompier
Quel acteur joue le faussaire d'Arrête-moi si tu peux ? | Leonardo DiCaprio | Tom Hanks | Brad Pitt | Matt Damon | Ben Affleck
Quel couple de braqueurs est devenu célèbre au cinéma en 1967 ? | Bonnie et Clyde | Roméo et Juliette | Thelma et Louise | Tristan et Iseut | Rose et Jack
{Train}{Dague}Quel film se cache derrière ces images ? | Le Crime de l'Orient-Express | Mort sur le Nil | À couteaux tirés | Ocean's Eleven | Arrête-moi si tu peux

== policier 2
Quel acteur joue Don Vito Corleone dans Le Parrain ? | Marlon Brando | Al Pacino | Robert De Niro | James Caan | Joe Pesci
Quel animal perd la tête dans Le Parrain ? | {Cheval} | {Cochon} | {Chien} | {Mouton} | {Taureau}
Quel animal figure sur l'affiche du Silence des agneaux ? | {Papillon} | {Mouton} | {Araignée} | {Corbeau} | {Serpent}
Qui joue Hannibal Lecter dans Le Silence des agneaux ? | Anthony Hopkins | Jack Nicholson | Gary Oldman | Kevin Spacey | Christopher Lee
De quoi s'inspire le tueur de Seven ? | Des sept péchés capitaux | Des sept merveilles du monde | Des sept nains | Des sept jours de la semaine | Des sept notes de musique
Quels surnoms portent les gangsters de Reservoir Dogs ? | Des couleurs | Des animaux | Des villes | Des fruits | Des chiffres
Quelle est la première règle du Fight Club ? | Ne pas parler du Fight Club | Ne jamais perdre | Garder ses chaussures | Payer d'avance | Venir seul
Que fabrique et vend Tyler Durden dans Fight Club ? | {Savon} | {Bougie} | {Tablette de chocolat} | {Chaussure} | {Bière}
De quel objet se sert le héros amnésique de Memento pour se souvenir ? | {Appareil photo} | {Radio} | {Smartphone} | {Réveil} | {Lampe torche}
Quel détective joue Daniel Craig dans À couteaux tirés ? | Benoit Blanc | Hercule Poirot | Philip Marlowe | Sam Spade | Jules Maigret
Quel acteur joue Tony Montana dans Scarface ? | Al Pacino | Robert De Niro | Andy Garcia | Ray Liotta | Joe Pesci
Qui a réalisé Les Affranchis et Casino ? | Martin Scorsese | Francis Ford Coppola | Brian De Palma | Quentin Tarantino | Michael Mann
Qui a réalisé Pulp Fiction ? | Quentin Tarantino | Guy Ritchie | David Fincher | Oliver Stone | Joel Coen
Avec quel petit outil de géologue Andy creuse-t-il son tunnel dans Les Évadés ? | {Marteau} | {Cuillère} | {Scie} | {Clé à molette} | {Tournevis}
Où est coincé le héros de Fenêtre sur cour ? | {Fauteuil roulant} | {Ascenseur} | {Lit} | {Voiture} | {Toilettes}
Qu'est-ce qui poursuit Cary Grant dans un champ, dans La Mort aux trousses ? | {Petit avion} | {Tracteur} | {Hélicoptère} | {Moto} | {Taureau}
De quel pays vient Parasite, Oscar du meilleur film ? | {Corée du Sud} | {Japon} | {Chine} | {Thaïlande} | {Viêt Nam}
Qui sont les deux enquêteurs des Rivières pourpres ? | Jean Reno et Vincent Cassel | Daniel Auteuil et Gérard Depardieu | Alain Delon et Jean-Paul Belmondo | Omar Sy et Laurent Lafitte | Gilles Lellouche et Karim Leklou
Dans quelle ville se passe BAC Nord ? | Marseille | Lille | Paris | Toulouse | Lyon
Qui a réalisé Anatomie d'une chute, Palme d'or 2023 ? | Justine Triet | Julia Ducournau | Céline Sciamma | Maïwenn | Agnès Jaoui
Où enquête Leonardo DiCaprio dans Shutter Island ? | Dans un hôpital psychiatrique | Dans un casino | Dans un monastère | Dans une école | Dans un musée
Quel mystérieux criminel hante Usual Suspects ? | Keyser Söze | Tony Montana | Hans Gruber | Vincent Vega | Jimmy Conway
Quel acteur joue Arsène Lupin au cinéma en 2004 ? | Romain Duris | Omar Sy | Vincent Cassel | Jean Dujardin | Georges Descrières

== policier 3
Avec quel objet l'héroïne se défend-elle dans Le crime était presque parfait ? | {Ciseaux} | {Marteau} | {Parapluie} | {Poêle} | {Bougie}
Quelle partie du corps de Jack Nicholson est coupée dans Chinatown ? | {Nez} | {Oreille} | {Bouche} | {Jambe} | {Œil}
Quelle partie du corps Mr. Blonde coupe-t-il dans Reservoir Dogs ? | {Oreille} | {Nez} | {Bouche} | {Jambe} | {Dent}
Quel fruit sert à faire renvoyer la gouvernante dans Parasite ? | {Pêche} | {Fraise} | {Kiwi} | {Ananas} | {Cerises}
Quel animal vivant mange le héros d'Old Boy ? | {Pieuvre} | {Crabe} | {Poisson bleu} | {Grenouille} | {Escargot}
Combien de temps le héros d'Old Boy reste-t-il enfermé ? | 15 ans | 5 ans | 10 ans | 20 ans | 30 ans
Dans quel véhicule transporte-t-on la nitroglycérine du Salaire de la peur ? | {Camion} | {Train} | {Voilier} | {Avion} | {Tracteur}
Qui a réalisé Le Salaire de la peur ? | Henri-Georges Clouzot | Jean-Pierre Melville | Jacques Becker | Julien Duvivier | Marcel Carné
Qui a réalisé Le Samouraï, avec Alain Delon ? | Jean-Pierre Melville | Jacques Deray | René Clément | Henri Verneuil | Claude Sautet
Que fait M le maudit qui permet de le reconnaître ? | Il siffle un air | Il boite | Il tousse | Il chante | Il bégaie
Quel acteur mène l'enquête dans Le Faucon maltais, en 1941 ? | Humphrey Bogart | Cary Grant | James Cagney | Robert Mitchum | Orson Welles
Qui a réalisé Chinatown ? | Roman Polanski | Robert Altman | Francis Ford Coppola | Sidney Lumet | William Friedkin
Qui a réalisé Heat, avec Al Pacino et Robert De Niro ? | Michael Mann | Martin Scorsese | Brian De Palma | Tony Scott | Ridley Scott
Qui a réalisé Seven et Zodiac ? | David Fincher | Bryan Singer | Christopher Nolan | Jonathan Demme | Michael Mann
Quelle actrice figure sur la première affiche d'Andy dans Les Évadés ? | Rita Hayworth | Marilyn Monroe | Ava Gardner | Raquel Welch | Grace Kelly
Sur quel monument se termine La Mort aux trousses ? | Le mont Rushmore | La statue de la Liberté | Le Golden Gate | La tour Eiffel | Big Ben
Quel objet inspire le nom « Kobayashi » au suspect de Usual Suspects ? | {Boisson chaude} | {Montre} | {Stylo-plume} | {Chaussure} | {Radio} // La marque était écrite sous la tasse du policier.
Qui a réalisé La Nuit du 12, César du meilleur film 2023 ? | Dominik Moll | Cédric Jimenez | Olivier Marchal | Jacques Audiard | Xavier Giannoli
Dans quel État américain se trouve la ville de Fargo ? | Le Dakota du Nord | Le Texas | Le Minnesota | L'Alaska | Le Montana
Qui a réalisé Prisoners, en 2013 ? | Denis Villeneuve | David Fincher | Ben Affleck | Clint Eastwood | Xavier Dolan
De quoi souffre James Stewart dans Sueurs froides ? | De vertige | D'amnésie | D'insomnie | De surdité | De claustrophobie
Qui joue la policière enceinte de Fargo ? | Frances McDormand | Holly Hunter | Jodie Foster | Kathy Bates | Laura Dern
Qui a réalisé Garde à vue, avec Lino Ventura ? | Claude Miller | Claude Chabrol | Bertrand Tavernier | Alain Corneau | Jacques Deray
Quel animal vit en cage chez Alain Delon dans Le Samouraï ? | {Oiseau} | {Hamster} | {Lapin} | {Serpent} | {Singe}
`;
window.QCM_IMAGES = { "Abeille": "abeille", "Accordéon": "accordeon", "Afrique du Sud": "afrique-du-sud", "Aigle": "aigle", "Ail": "ail", "Aimant": "aimant", "Algérie": "algerie", "Allemagne": "allemagne", "Ambulance": "ambulance", "Ananas": "ananas", "Angleterre": "angleterre", "Appareil photo": "appareil-photo", "Araignée": "araignee", "Arbre": "arbre", "Arc et flèche": "arc-et-fleche", "Arc-en-ciel": "arc-en-ciel", "Argentine": "argentine", "Ascenseur": "ascenseur", "Australie": "australie", "Autobus": "autobus", "Avion": "avion", "Bacon": "bacon", "Bague": "bague", "Baguette magique": "baguette-magique", "Balai": "balai", "Baleine": "baleine", "Ballon de basket": "ballon-de-basket", "Ballon de football": "ballon-de-football", "Ballon de rugby": "ballon-de-rugby", "Ballon de volley": "ballon-de-volley", "Ballon gonflable": "ballon-gonflable", "Banane": "banane", "Batte de cricket": "batte-de-cricket", "Beignet": "beignet", "Billard": "billard", "Bison": "bison", "Bière": "biere", "Blaireau": "blaireau", "Boisson chaude": "boisson-chaude", "Bombe": "bombe", "Bonbon": "bonbon", "Bonhomme de neige": "bonhomme-de-neige", "Boomerang": "boomerang", "Bouche": "bouche", "Bougie": "bougie", "Boule de bowling": "boule-de-bowling", "Boule de cristal": "boule-de-cristal", "Bouquet de fleurs": "bouquet-de-fleurs", "Boussole": "boussole", "Bowling": "bowling", "Brocoli": "brocoli", "Brésil": "bresil", "Bûche": "buche", "Cafard": "cafard", "Camion": "camion", "Canada": "canada", "Canard": "canard", "Carotte": "carotte", "Casque audio": "casque-audio", "Cassette vidéo": "cassette-video", "Cerf": "cerf", "Cerises": "cerises", "Cerveau": "cerveau", "Chameau": "chameau", "Champignon": "champignon", "Chapeau": "chapeau", "Chat noir": "chat-noir", "Chat roux": "chat-roux", "Chaussure": "chaussure", "Chauve-souris": "chauve-souris", "Cheval": "cheval", "Chien": "chien", "Chine": "chine", "Château": "chateau", "Chèvre": "chevre", "Ciseaux": "ciseaux", "Citron": "citron", "Citrouille d'Halloween": "citrouille-d-halloween", "Cloche": "cloche", "Clown": "clown", "Clé": "cle", "Clé à molette": "cle-a-molette", "Cochon": "cochon", "Cocktail": "cocktail", "Colombie": "colombie", "Coq": "coq", "Corbeau": "corbeau", "Corée du Sud": "coree-du-sud", "Couronne": "couronne", "Crabe": "crabe", "Crapaud": "crapaud", "Crayon": "crayon", "Crocodile": "crocodile", "Croissant": "croissant", "Croissant de lune": "croissant-de-lune", "Cuba": "cuba", "Cuillère": "cuillere", "Cygne": "cygne", "Cœur rouge": "coeur-rouge", "Dague": "dague", "Danemark": "danemark", "Dauphin": "dauphin", "Dent": "dent", "Diamant": "diamant", "Douche": "douche", "Dragon": "dragon", "Dé": "de", "Escargot": "escargot", "Espagne": "espagne", "Estonie": "estonie", "Extraterrestre": "extraterrestre", "Fantôme": "fantome", "Fauteuil roulant": "fauteuil-roulant", "Feu": "feu", "Feu d'artifice": "feu-d-artifice", "Finlande": "finlande", "Flocon": "flocon", "Fléchettes": "flechettes", "Fourchette et couteau": "fourchette-et-couteau", "Fourmi": "fourmi", "Fraise": "fraise", "France": "france", "Frites": "frites", "Fromage": "fromage", "Fusée": "fusee", "Gant de boxe": "gant-de-boxe", "Gants": "gants", "Girafe": "girafe", "Glace": "glace", "Glaçon": "glacon", "Gorille": "gorille", "Goutte d'eau": "goutte-d-eau", "Grenouille": "grenouille", "Grèce": "grece", "Guitare": "guitare", "Gâteau d'anniversaire": "gateau-d-anniversaire", "Génie": "genie", "Hache": "hache", "Hamburger": "hamburger", "Hamster": "hamster", "Haut-de-forme": "haut-de-forme", "Hibiscus": "hibiscus", "Hibou": "hibou", "Hippopotame": "hippopotame", "Homard": "homard", "Horloge": "horloge", "Hutte": "hutte", "Hélicoptère": "helicoptere", "Hérisson": "herisson", "Hôtel": "hotel", "Inde": "inde", "Indonésie": "indonesie", "Interdit": "interdit", "Iran": "iran", "Irlande": "irlande", "Islande": "islande", "Italie": "italie", "Jambe": "jambe", "Japon": "japon", "Jeune pousse": "jeune-pousse", "Joker": "joker", "Kenya": "kenya", "Kiwi": "kiwi", "Koala": "koala", "Lama": "lama", "Lampe torche": "lampe-torche", "Lapin": "lapin", "Lettonie": "lettonie", "Lettre": "lettre", "Licorne": "licorne", "Lion": "lion", "Lit": "lit", "Livre": "livre", "Locomotive": "locomotive", "Loup": "loup", "Loupe": "loupe", "Loutre": "loutre", "Lunettes de soleil": "lunettes-de-soleil", "Léopard": "leopard", "Lézard": "lezard", "Main": "main", "Maison": "maison", "Mammouth": "mammouth", "Mariage": "mariage", "Maroc": "maroc", "Marteau": "marteau", "Maïs": "mais", "Mexique": "mexique", "Miroir": "miroir", "Moaï": "moai", "Mongolie": "mongolie", "Montgolfière": "montgolfiere", "Montre": "montre", "Moto": "moto", "Mouche": "mouche", "Moustique": "moustique", "Mouton": "mouton", "Médaille d'or": "medaille-d-or", "Méduse": "meduse", "Neige": "neige", "Nez": "nez", "Noix de coco": "noix-de-coco", "Norvège": "norvege", "Note de musique": "note-de-musique", "Nouvelle-Zélande": "nouvelle-zelande", "Nuage": "nuage", "Oie": "oie", "Oignon": "oignon", "Oiseau": "oiseau", "Orage": "orage", "Ordinateur": "ordinateur", "Oreille": "oreille", "Os": "os", "Ours brun": "ours-brun", "Ours en peluche": "ours-en-peluche", "Pain": "pain", "Panda": "panda", "Papillon": "papillon", "Paquebot": "paquebot", "Parapluie": "parapluie", "Paresseux": "paresseux", "Pastèque": "pasteque", "Patin à roulettes": "patin-a-roulettes", "Pays de Galles": "pays-de-galles", "Perroquet": "perroquet", "Petit avion": "petit-avion", "Philippines": "philippines", "Phoque": "phoque", "Pieuvre": "pieuvre", "Piment": "piment", "Pinceau": "pinceau", "Ping-pong": "ping-pong", "Pingouin": "pingouin", "Pioche": "pioche", "Pion d'échecs": "pion-d-echecs", "Pizza": "pizza", "Pièce de puzzle": "piece-de-puzzle", "Plante en pot": "plante-en-pot", "Planète Terre": "planete-terre", "Pleine lune": "pleine-lune", "Plume": "plume", "Poire": "poire", "Poisson bleu": "poisson-bleu", "Poisson tropical": "poisson-tropical", "Pologne": "pologne", "Pomme de terre": "pomme-de-terre", "Pomme rouge": "pomme-rouge", "Porte": "porte", "Portugal": "portugal", "Poubelle": "poubelle", "Poulet": "poulet", "Poupées": "poupees", "Poêle": "poele", "Père Noël": "pere-noel", "Pêche": "peche", "Radio": "radio", "Raisin": "raisin", "Rat": "rat", "Raton laveur": "raton-laveur", "Renard": "renard", "Requin": "requin", "Rhinocéros": "rhinoceros", "Robot": "robot", "Rocher": "rocher", "Rose": "rose", "Royaume-Uni": "royaume-uni", "Russie": "russie", "Réveil": "reveil", "Sanglier": "sanglier", "Sapin de Noël": "sapin-de-noel", "Savon": "savon", "Scie": "scie", "Scorpion": "scorpion", "Serpent": "serpent", "Singe": "singe", "Skateboard": "skateboard", "Skis": "skis", "Smartphone": "smartphone", "Soda": "soda", "Soleil": "soleil", "Soucoupe volante": "soucoupe-volante", "Souris": "souris", "Spaghettis": "spaghettis", "Statue de la Liberté": "statue-de-la-liberte", "Stylo-plume": "stylo-plume", "Stéthoscope": "stethoscope", "Sucette": "sucette", "Suisse": "suisse", "Sushi": "sushi", "Suède": "suede", "Tableau": "tableau", "Tablette de chocolat": "tablette-de-chocolat", "Tambour": "tambour", "Taureau": "taureau", "Taxi": "taxi", "Temple": "temple", "Tennis": "tennis", "Tente": "tente", "Thaïlande": "thailande", "Tigre": "tigre", "Toilettes": "toilettes", "Tomate": "tomate", "Tornade": "tornade", "Tortue": "tortue", "Tour de Tokyo": "tour-de-tokyo", "Tournesol": "tournesol", "Tournevis": "tournevis", "Tracteur": "tracteur", "Train": "train", "Trident": "trident", "Troll": "troll", "Trompette": "trompette", "Trottinette": "trottinette", "Tulipe": "tulipe", "Turquie": "turquie", "Tyrannosaure": "tyrannosaure", "Télescope": "telescope", "Téléphone": "telephone", "Télévision": "television", "Vache": "vache", "Vague": "vague", "Vampire": "vampire", "Ver": "ver", "Verre de lait": "verre-de-lait", "Violon": "violon", "Viêt Nam": "viet-nam", "Voilier": "voilier", "Voiture": "voiture", "Voiture de police": "voiture-de-police", "Volcan": "volcan", "Vélo": "velo", "Yo-yo": "yo-yo", "Zombie": "zombie", "Zèbre": "zebre", "Âne": "ane", "Écharpe": "echarpe", "Échelle": "echelle", "Éclair": "eclair", "Écosse": "ecosse", "Écureuil": "ecureuil", "Égypte": "egypte", "Éléphant": "elephant", "Épées": "epees", "États-Unis": "etats-unis", "Étoile": "etoile", "Œil": "oeil", "Œuf": "oeuf" };

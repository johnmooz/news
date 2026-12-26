/* Quiz Séries : la banque de questions (facile à compléter).
   Une ligne = une question :  Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul.
   {Dragon} = une image de la liste QCM_IMAGES (tout en bas). Elle marche dans la question comme dans les réponses.
   == période niveau : d80, d90, d00, d10 ou d20 ; 1 facile, 2 moyen, 3 difficile.
   Une série est rangée à la date de son premier épisode : 1980-1989 = d80, 1990-1999 = d90, 2000-2009 = d00, 2010-2019 = d10, ensuite d20. */
window.QCM_TEXTE = `
== d80 1
Comment s'appelle la voiture qui parle dans K 2000 ? | KITT | Christine | Coccinelle | Titine | Bumblebee
{Voiture de sport}{Micro}De quelle série la voiture parlante est-elle la vedette ? | K 2000 | Magnum | Starsky et Hutch | Shérif, fais-moi peur | Supercopter
Dans quel archipel se déroule Magnum ? | Hawaï | Les Bahamas | Les Canaries | Les Maldives | Les Açores
Quel véhicule rouge Magnum adore-t-il conduire ? | Une Ferrari | Une Porsche | Une Lamborghini | Une Jaguar | Une Corvette
De quoi Barracuda a-t-il une peur bleue dans L'Agence tous risques ? | {Avion} | {Araignée} | {Bateau} | {Serpent} | {Souris} // Ses amis doivent l'endormir pour le faire voler.
Que fume Hannibal, le chef de L'Agence tous risques ? | Le cigare | La pipe | Le narguilé | La cigarette électronique | Rien du tout
Que refuse d'utiliser MacGyver ? | Une arme à feu | Une clé à molette | Un trombone | Un vélo | Du ruban adhésif // Il préfère la science et la débrouille.
Quel petit objet MacGyver a-t-il toujours dans sa poche ? | Un couteau suisse | Une boussole | Un yo-yo | Un sifflet | Un jeu de cartes
Quel animal Alf rêve-t-il de manger ? | {Chat roux} | {Chien} | {Lapin} | {Canard} | {Souris}
Qui est Alf ? | Un extraterrestre poilu | Un robot de cuisine | Un ours savant | Un fantôme | Un chien qui parle
De quelle couleur est la peau des Simpson ? | Jaune | Orange | Rose | Verte | Bleue
Quel est le péché mignon d'Homer Simpson ? | {Donut} | {Brocoli} | {Sushi} | {Pomme} | {Croissant}
De quel instrument joue Lisa Simpson ? | {Saxophone} | {Violon} | {Trompette} | {Guitare} | {Tambour}
Dans quelle ville vivent les Simpson ? | Springfield | South Park | Quahog | Riverdale | Hawkins
Comment s'appelle le bébé des Simpson ? | Maggie | Lisa | Marge | Patty | Selma
Quel est le métier des héros d'Alerte à Malibu ? | Sauveteurs en mer | Policiers | Pompiers | Surfeurs professionnels | Pêcheurs
De quelle couleur est le maillot des sauveteurs d'Alerte à Malibu ? | Rouge | Bleu | Jaune | Vert | Blanc
Combien de boules de cristal faut-il réunir dans Dragon Ball ? | 7 | 5 | 6 | 9 | 12
{Boule de cristal}{Dragon}Quel dessin animé se cache derrière ce rébus ? | Dragon Ball | Pokémon | Yu-Gi-Oh! | Les Chevaliers du Zodiaque | Digimon
Sur quoi Sangoku se déplace-t-il quand il est enfant ? | {Nuage} | {Balai} | {Skateboard} | {Dragon} | {Vélo} // Le nuage magique, offert par Tortue Géniale.
Quel sport pratiquent les héros d'Olive et Tom ? | {Football} | {Basket} | {Tennis} | {Rugby} | {Gant de boxe}
Quel sport pratiquent les héros de Jeanne et Serge ? | {Volley} | {Football} | {Basket} | {Tennis} | {Patin à glace}
Quel plat les Tortues Ninja adorent-elles ? | {Pizza} | {Sushi} | {Hamburger} | {Taco} | {Spaghettis}
Où habitent les Tortues Ninja ? | Dans les égouts | Dans un zoo | Sur une île | Dans un temple | Dans un aquarium
De quelle couleur sont les Schtroumpfs ? | Bleus | Verts | Roses | Jaunes | Violets
Quel méchant sorcier poursuit les Schtroumpfs ? | Gargamel | Jafar | Merlin | Skeletor | Voldemort
Comment s'appelle le chat de Gargamel ? | Azraël | Tom | Garfield | Sylvestre | Salem
Quelle est la formule d'Inspecteur Gadget pour sortir ses outils ? | Go go gadgeto ! | Abracadabra ! | Hocus pocus ! | En avant les gadgets ! | Par le pouvoir du gadget !
Qui résout vraiment les enquêtes d'Inspecteur Gadget ? | Sa nièce Sophie et le chien Fino | Le chef Gontier | Le docteur Gang | Sa voisine | Son cousin robot
Quel chevalier du Zodiaque est Seiya ? | Pégase | Dragon | Cygne | Phénix | Andromède
Quel animal est Denver, qui se réveille à notre époque ? | {Dinosaure} | {Mammouth} | {Crocodile} | {Tortue} | {Lézard}
Quel métier fait Jessica Fletcher dans Arabesque ? | Romancière | Juge | Infirmière | Commissaire | Pharmacienne

== d80 2
Quel acteur joue Michael Knight dans K 2000 ? | David Hasselhoff | Tom Selleck | Don Johnson | Richard Dean Anderson | Lee Majors
Quel acteur moustachu joue Thomas Magnum ? | Tom Selleck | Burt Reynolds | Lee Majors | Don Johnson | Bruce Willis
Comment s'appellent les deux dobermans de la propriété où vit Magnum ? | Zeus et Apollon | Castor et Pollux | Romulus et Remus | Tic et Tac | Hector et Achille
Quel engin pilote Terry (T.C.), l'ami de Magnum ? | {Hélicoptère} | {Bateau} | {Camion} | {Train} | {Fusée}
Quel acteur joue Barracuda dans L'Agence tous risques ? | Mister T | Carl Weathers | Michael Dorn | Danny Glover | Philip Michael Thomas
Quel membre de L'Agence tous risques faut-il sortir de l'hôpital psychiatrique ? | Looping | Futé | Hannibal | Barracuda | Higgins
Quel est le vrai prénom de MacGyver ? | Angus | Stuart | Harry | Murdoc | Pete // On ne l'apprend que vers la fin de la série.
Pour quelle fondation travaille MacGyver ? | La Fondation Phoenix | La Fondation Knight | La Fondation Wayne | La Fondation Pegasus | La Fondation Dharma
Quel animal Sonny Crockett garde-t-il sur son bateau dans Deux flics à Miami ? | {Crocodile} | {Perroquet} | {Chien} | {Tortue} | {Serpent} // Un alligator nommé Elvis.
Comment s'appelle le coéquipier de Sonny Crockett dans Deux flics à Miami ? | Ricardo Tubbs | David Starsky | Tony Micelli | Rick Hunter | Mike Donovan
De quelle planète vient Alf ? | Melmac | Vulcain | Namek | Krypton | Cybertron
Comment s'appelle la famille qui héberge Alf ? | Les Tanner | Les Bundy | Les Huxtable | Les Keaton | Les Bower
Quel véhicule est la vedette de Supercopter ? | {Hélicoptère} | {Avion} | {Bateau} | {Moto} | {Voiture de police}
Quel véhicule est la vedette de Tonnerre mécanique ? | {Moto} | {Hélicoptère} | {Voiture de sport} | {Camion} | {Avion}
Quel est le métier d'Al Bundy dans Mariés, deux enfants ? | Vendeur de chaussures | Chauffeur de taxi | Assureur | Barman | Concierge
Quel était l'ancien métier de Tony Micelli, l'homme à tout faire de Madame est servie ? | Joueur de base-ball | Policier | Boxeur | Cuisinier | Pilote
Quelle future star de Charmed joue Samantha dans Madame est servie ? | Alyssa Milano | Shannen Doherty | Holly Marie Combs | Rose McGowan | Kaley Cuoco
Quelle future star d'Hollywood est révélée par 21 Jump Street ? | Johnny Depp | Brad Pitt | Tom Cruise | Keanu Reeves | Leonardo DiCaprio
À quoi ressemblent les Visiteurs de V sous leur fausse peau ? | {Lézard} | {Mouche} | {Pieuvre} | {Robot} | {Loup}
Que mangent les Visiteurs de V, vivant et tout cru ? | {Souris} | {Araignée} | {Escargot} | {Papillon} | {Criquet}
Comment s'appelle la riche famille de Dynastie ? | Les Carrington | Les Ewing | Les Capwell | Les Channing | Les Forrester
Qui commande l'Enterprise dans Star Trek : La Nouvelle Génération ? | Jean-Luc Picard | James T. Kirk | Benjamin Sisko | Kathryn Janeway | Jonathan Archer
Qu'est-ce que Data, dans Star Trek : La Nouvelle Génération ? | Un androïde | Un Klingon | Un Vulcain | Un hologramme | Un clone
Comment s'appelle la voisine dont Kevin est amoureux dans Les Années coup de cœur ? | Winnie Cooper | Kelly Kapowski | Topanga Lawrence | Joey Potter | Becky Katsopolis
Quelles sœurs jumelles ont joué la petite Michelle dans La Fête à la maison ? | Les sœurs Olsen | Les sœurs Mowry | Les sœurs Fanning | Les sœurs Hilton | Les sœurs Deschanel // Mary-Kate et Ashley se partageaient le rôle.
Quel est le nom du dragon qui exauce les vœux dans Dragon Ball ? | Shenron | Dracaufeu | Smaug | Shiryu | Mushu
Qui a créé Dragon Ball ? | Akira Toriyama | Masami Kurumada | Eiichiro Oda | Tsukasa Hojo | Osamu Tezuka
Quelle arme Laura abat-elle sur la tête de Nicky Larson ? | {Marteau} | {Épées} | {Parapluie} | {Hache} | {Guitare}
Que cache le bras gauche de Cobra ? | Un canon laser | Un grappin | Une épée | Une radio | Une bombe // Le fameux psychogun.
{Soleil}{Couronne}{Ville}Que cherchent Esteban, Zia et Tao dans leur dessin animé ? | Les Cités d'or | L'Atlantide | Le Titanic | Les pyramides de Mars | Le trésor de Rackham
Que croque Nono, le petit robot d'Ulysse 31 ? | Des clous | Des piles | Des cailloux | Des bonbons | Des livres
Quel animal monte Musclor dans Les Maîtres de l'univers ? | {Tigre} | {Cheval} | {Lion} | {Dragon} | {Ours brun}

== d80 3
Que signifient les initiales K.I.T.T. en version originale ? | Knight Industries Two Thousand | Knight Intelligent Talking Transport | Kinetic Interactive Turbo Trans-Am | Key Integrated Tactical Transport | Knight International Test Team
Quel modèle de voiture sert de base à KITT ? | Une Pontiac Firebird Trans Am | Une Chevrolet Camaro | Une Ford Mustang | Une Dodge Charger | Une Chevrolet Corvette
Quel écrivain mystérieux possède la propriété où vit Magnum ? | Robin Masters | Jonathan Higgins | Richard Castle | Hank Moody | Rick Wright
De quelle équipe de base-ball Magnum porte-t-il la casquette ? | Les Tigers de Detroit | Les Yankees de New York | Les Red Sox de Boston | Les Dodgers de Los Angeles | Les Cubs de Chicago
Quel est le vrai nom d'Hannibal dans L'Agence tous risques ? | John Smith | John Steed | Templeton Peck | James Phelps | Michael Long
Quel tueur aux mille visages est l'ennemi juré de MacGyver ? | Murdoc | Moriarty | Garthe | Castillo | Diana
Quel musicien a composé le thème de Deux flics à Miami ? | Jan Hammer | Mike Post | Harold Faltermeyer | Giorgio Moroder | Vangelis
Quel est le vrai nom d'Alf ? | Gordon Shumway | Willie Tanner | Alfred Melmac | Larry Appleton | Gary Shepherd
Quel instrument Stringfellow Hawke joue-t-il face aux aigles dans Supercopter ? | Du violoncelle | Du saxophone | De la trompette | De l'accordéon | Du piano
Quel célèbre acteur oscarisé joue Dominic Santini dans Supercopter ? | Ernest Borgnine | George Kennedy | Karl Malden | Telly Savalas | Peter Falk
Dans quelle émission les Simpson sont-ils apparus avant d'avoir leur série ? | Le Tracey Ullman Show | Le Muppet Show | Saturday Night Live | Le Cosby Show | Le Ed Sullivan Show
Qui a créé les Simpson ? | Matt Groening | Seth MacFarlane | Trey Parker | Mike Judge | Tex Avery
Dans quelle ville fictive du Maine habite Jessica Fletcher ? | Cabot Cove | Castle Rock | Capeside | Stars Hollow | Twin Peaks
Combien d'essais Al Bundy se vante-t-il d'avoir marqués dans un seul match de football américain ? | 4 | 2 | 3 | 6 | 10
Quelle actrice joue Alexis dans Dynastie ? | Joan Collins | Linda Evans | Linda Gray | Jane Wyman | Joan Van Ark
Dans quelle ville se déroule Dynastie ? | Denver | Dallas | Houston | Los Angeles | Miami
Quel est le nom de l'ordinateur du projet Code Quantum ? | Ziggy | Hal | Skynet | Gideon | Holly
Quelle chanson des Beatles, reprise par Joe Cocker, ouvre Les Années coup de cœur ? | With a Little Help from My Friends | Come Together | Let It Be | Yesterday | Something
Quelle série des années 80 a rendu Bruce Willis célèbre ? | Clair de lune | Rick Hunter | Fame | Hill Street Blues | L'Homme qui tombe à pic
Quel est le métier de Colt Seavers dans L'Homme qui tombe à pic ? | Cascadeur | Parachutiste | Alpiniste | Trapéziste | Couvreur // Il est aussi chasseur de primes.
Dans quelle ville se trouve le bar de Cheers ? | Boston | Chicago | New York | Seattle | Philadelphie
Quel est le pouvoir du héros de Manimal ? | Se changer en animal | Devenir invisible | Parler aux morts | Voler | Voyager dans le temps
Quel acteur, déjà vu dans La Petite Maison dans la prairie, joue l'ange des Routes du paradis ? | Michael Landon | Victor French | Merlin Olsen | Dean Butler | Matthew Laborteaux
Quel acteur joue Hercule Poirot dans la série britannique lancée en 1989 ? | David Suchet | Peter Ustinov | Albert Finney | Kenneth Branagh | John Malkovich
Quel acteur français joue le commissaire Navarro ? | Roger Hanin | Yves Rénier | Pierre Mondy | Bruno Cremer | Victor Lanoux
{Chien}{Stéthoscope}Dans Marc et Sophie, lui est médecin. Quel est le métier de Sophie ? | Vétérinaire | Dentiste | Pharmacienne | Institutrice | Avocate
Sous quel titre original Nicky Larson est-il connu au Japon ? | City Hunter | Cat's Eye | Space Pirate | Lupin III | Kimagure Orange Road
Quelle constellation dessinent les sept cicatrices de Ken le Survivant ? | La Grande Ourse | Orion | Cassiopée | Le Scorpion | La Croix du Sud
Qui a créé Il était une fois... la Vie ? | Albert Barillé | Jean Chalopin | Peyo | René Laloux | Jean Image
Quel est le vrai nom de Musclor, héros des Maîtres de l'univers ? | Le prince Adam | Le prince Eric | Le prince Philippe | Lion-O | Le prince Valiant
De quel pays part Esteban dans Les Mystérieuses Cités d'or ? | {Espagne} | {Portugal} | {Pérou} | {Italie} | {Mexique} // Il quitte Barcelone en 1532.
De quelle couleur est le bandeau de Donatello dans Les Tortues Ninja ? | Violet | Bleu | Rouge | Orange | Vert
Quelle paire d'animaux présente le journal de Téléchat ? | Un chat et une autruche | Un chat et un chien | Un chat et une souris | Un chat et une girafe | Un chat et un canard // Groucha et Lola.
{Moto}{Éclair}Quelle série avec une moto ultra-rapide se cache derrière ce rébus ? | Tonnerre mécanique | Supercopter | Automan | Rick Hunter | Fame
{Dragon}{Étoile}Quel chevalier du Zodiaque porte l'armure du Dragon ? | Shiryu | Hyoga | Shun | Ikki | Seiya
Quel animal représente l'armure de Hyoga dans Les Chevaliers du Zodiaque ? | {Cygne} | {Dragon} | {Lion} | {Aigle} | {Taureau}

== d90 1
Comment s'appelle le café où se retrouvent les amis de Friends ? | Central Perk | Le Peach Pit | Le Bronze | Chez Moe | Le MacLaren's
Combien sont les amis de Friends ? | 6 | 4 | 5 | 7 | 8
Quel monument se trouve dans la ville des héros de Friends ? | {Statue de la Liberté} | {Château} | {Temple japonais} | {Moaï} | {Mosquée} // Ils vivent à New York.
{Dinosaure}{Os}Quel personnage de Friends a ce métier ? | Ross | Joey | Chandler | Phoebe | Monica // Ross est paléontologue.
Quel est le métier de Monica dans Friends ? | {Cuisinière} | {Policière} | {Médecin} | {Enseignante} | {Pompier}
Que chasse Buffy ? | {Vampire} | {Dragon} | {Extraterrestre} | {Sirène} | {Robot}
Comment s'appellent les deux agents du FBI de X-Files ? | Mulder et Scully | Starsky et Hutch | Castle et Beckett | Cagney et Lacey | Benson et Stabler
{Ovni}{Loupe}Quelle série se cache derrière ce rébus ? | X-Files | Urgences | Friends | Walker, Texas Ranger | Beverly Hills
Qui joue Will dans Le Prince de Bel-Air ? | Will Smith | Eddie Murphy | Jamie Foxx | Chris Rock | Martin Lawrence
Comment s'appelle le majordome du Prince de Bel-Air ? | Geoffrey | Nestor | Alfred | Niles | Higgins
Où travaillent les héros d'Urgences ? | {Hôpital} | {École} | {Banque} | {Usine} | {Château}
Combien de sœurs sorcières sont réunies au début de Charmed ? | 3 | 2 | 4 | 5 | 7
Quel est le métier de Fran Fine dans Une nounou d'enfer ? | Nounou | Secrétaire | Infirmière | Cuisinière | Professeure
Quel est le code postal du quartier chic de Beverly Hills ? | 90210 | 75016 | 10001 | 12345 | 66666
Quel acteur pratique les arts martiaux dans Walker, Texas Ranger ? | Chuck Norris | Jean-Claude Van Damme | Steven Seagal | Jackie Chan | Sylvester Stallone
Comment s'appelle le Pokémon préféré de Sacha ? | Pikachu | Salamèche | Bulbizarre | Miaouss | Rondoudou
{Éclair}{Souris}Quel personnage se cache derrière ce rébus ? | Pikachu | Mickey | Jerry | Speedy Gonzales | Stuart Little
Dans quel fruit habite Bob l'éponge ? | {Ananas} | {Pastèque} | {Pomme} | {Citron} | {Orange}
Quel animal est Patrick, l'ami de Bob l'éponge ? | {Étoile} | {Crabe} | {Poisson bleu} | {Pieuvre} | {Homard} // Patrick est une étoile de mer.
Dans South Park, quel enfant meurt sans arrêt ? | Kenny | Cartman | Stan | Kyle | Butters
Que porte toujours Mr. Bean ? | Une cravate rouge | Un chapeau melon | Un nœud papillon vert | Une cape noire | Une écharpe rayée
Quel objet en peluche Mr. Bean traite-t-il comme un ami ? | {Ours en peluche} | {Lapin} | {Chien} | {Pingouin} | {Singe}
Comment s'appelle le chat bleu poursuivi par des cafards ? | Oggy | Garfield | Félix | Tom | Salem
Que sont les Teletubbies ? | Des créatures avec un écran sur le ventre | Des robots policiers | Des fées des bois | Des poissons parlants | Des dinosaures
Que porte Luffy sur la tête dans le dessin animé One Piece ? | {Chapeau de paille} | {Haut-de-forme} | {Casquette} | {Casque militaire} | {Couronne}
Quel est le prénom de Sailor Moon dans la version française ? | Bunny | Molly | Raya | Lucie | Angélique
Que traverse l'équipe de Stargate SG-1 pour visiter d'autres planètes ? | Une porte des étoiles | Un miroir | Une cabine téléphonique | Une armoire | Un volcan
Quelle guerrière lance le chakram ? | Xena | Buffy | Docteur Quinn | Sabrina | La Femme Nikita
Que joue le groupe d'Hélène et les Garçons ? | De la musique | Au football | Aux échecs | Au théâtre | Au poker
Qui est Joséphine dans la série française avec Mimie Mathy ? | Un ange gardien | Une sorcière | Une commissaire | Une institutrice | Une juge
Quel est le nom du chat noir de Sabrina ? | Salem | Azraël | Isidore | Figaro | Luna
Combien y avait-il de Power Rangers dans la toute première équipe de 1993 ? | 5 | 3 | 4 | 7 | 9

== d90 2
Quel est le prénom de la sœur jumelle de Phoebe dans Friends ? | Ursula | Emily | Janice | Paula | Judy
Quel est le nom de famille de Ross et Monica ? | Geller | Green | Tribbiani | Bing | Buffay
Quel animal Ross a-t-il eu comme compagnon dans Friends ? | {Singe} | {Perroquet} | {Serpent} | {Lapin} | {Tortue} // Il s'appelait Marcel.
De quel instrument joue Phoebe dans Friends ? | {Guitare} | {Piano} | {Violon} | {Accordéon} | {Trompette}
Quel feuilleton Joey tourne-t-il dans Friends ? | Des jours et des vies | Amour, gloire et beauté | Santa Barbara | Hôpital central | Les Feux de l'amour
Dans quelle ville se passe Buffy contre les vampires ? | Sunnydale | Capeside | Roswell | Smallville | Hawkins
Qui est l'observateur chargé de guider Buffy ? | Rupert Giles | Xander Harris | Angel | Riley Finn | Oz
Quelle phrase figure sur l'affiche du bureau de Mulder ? | I want to believe | The truth is dead | Trust everyone | We are alone | Look at the sky
Quel est le prénom de l'agent Scully ? | Dana | Monica | Samantha | Diana | Gillian
Qu'est-il arrivé à la sœur de Fox Mulder quand il était enfant ? | Elle a disparu | Elle est devenue actrice | Elle a rejoint le FBI | Elle a déménagé à Londres | Elle s'est mariée
Dans quelle ville se déroule Urgences ? | Chicago | New York | Boston | Seattle | Miami
Quel acteur joue le docteur Doug Ross dans Urgences ? | George Clooney | Noah Wyle | Anthony Edwards | Eric La Salle | Goran Visnjic
Comment s'appelle l'oncle de Will dans Le Prince de Bel-Air ? | Philip | Carlton | Jazz | Geoffrey | Trevor
De quelle ville vient Will avant d'arriver à Bel-Air ? | Philadelphie | Chicago | Detroit | New York | Baltimore
Comment s'appelle la fille de la famille dans Dinosaures ? | Charlène | Fran | Monique | Betty | Daphné
Quel est le métier de Loïs et Clark ? | Journalistes | Avocats | Médecins | Professeurs | Photographes de mode
Avec quelle arme les immortels de Highlander s'affrontent-ils ? | {Épées} | {Hache} | {Marteau} | {Arc et flèche} | {Trident} // Et il ne peut en rester qu'un !
Quel est le nom de famille de Duncan dans Highlander ? | MacLeod | MacGregor | MacDonald | MacGyver | MacBeth
Quelle est la profession de Carrie Bradshaw dans Sex and the City ? | Chroniqueuse | Avocate | Galeriste | Attachée de presse | Styliste
{Balance}{Bébé}Quelle avocate voit danser un bébé imaginaire ? | Ally McBeal | Jennifer Walters | Alicia Florrick | Annalise Keating | Patty Hewes
Dans quelle ville du Massachusetts vit Dawson ? | Capeside | Sunnydale | Cabot Cove | Stars Hollow | Tree Hill
Quel réalisateur Dawson admire-t-il plus que tout ? | Steven Spielberg | George Lucas | Martin Scorsese | Tim Burton | James Cameron
Dans quel secteur Tony Soprano prétend-il travailler ? | Le traitement des déchets | L'immobilier | La restauration rapide | L'import de vin | Les assurances
Qui Tony Soprano va-t-il voir après ses crises de panique ? | Une psychiatre | Un prêtre | Un avocat | Une voyante | Un cardiologue
Quelle boisson l'agent Cooper savoure-t-il à tout moment dans Twin Peaks ? | {Café} | {Lait} | {Bière} | {Vin} | {Thé} // Un sacrément bon café, avec une part de tarte aux cerises.
Quel cinéaste a créé Twin Peaks avec Mark Frost ? | David Lynch | Tim Burton | Stanley Kubrick | Quentin Tarantino | David Fincher
Quel est le nom du robot de Futurama ? | Bender | Fry | Zoidberg | Nibbler | Marvin
Que livre Fry avant d'être congelé dans Futurama ? | {Pizza} | {Courrier} | {Rose} | {Journal} | {Cadeau} // Il finira livreur dans l'espace, mille ans plus tard.
Comment s'appelle le chien des Griffin ? | Brian | Rex | Milou | Pluto | Buck
Quel acteur joue Jarod dans Le Caméléon ? | Michael T. Weiss | Jerry O'Connell | David Duchovny | Adrian Paul | Richard Dean Anderson
Que contrôlent les héros de Sliders avec leur minuteur ? | Des passages entre mondes parallèles | Les vagues | La météo | Une armée de robots | Un sous-marin
Dans quel lieu se passe la série française H ? | {Hôpital} | {École} | {Château} | {Banque} | {Usine}
Qui joue Julie Lescaut ? | Véronique Genest | Corinne Touzet | Mimie Mathy | Ingrid Chauvin | Line Renaud

== d90 3
Quel est le deuxième prénom de Chandler Bing dans Friends ? | Muriel | Francis | Eustace | Marion | Eugene
Quelle peluche Joey garde-t-il pour dormir dans Friends ? | {Pingouin} | {Ours en peluche} | {Lapin} | {Singe} | {Éléphant}
Sur la mort de quelle lycéenne enquête-t-on dans Twin Peaks ? | Laura Palmer | Audrey Horne | Shelly Johnson | Donna Hayward | Norma Jennings
Dans quel État se trouve la petite ville de Twin Peaks ? | Washington | Oregon | Maine | Montana | Vermont
Qui a créé X-Files ? | Chris Carter | Joss Whedon | Vince Gilligan | J.J. Abrams | Aaron Spelling
Quel objet donne son surnom à l'ennemi mystérieux de Mulder dans X-Files ? | {Cigarette} | {Bière} | {Montre} | {Café} | {Dé} // C'est l'Homme à la cigarette.
Qui a créé Buffy contre les vampires ? | Joss Whedon | Chris Carter | Kevin Williamson | Darren Star | Alan Ball
Quel épisode de Buffy est presque entièrement muet ? | Un silence de mort | Que le spectacle commence | Orphelines | Le Zéro pointé | L'Offrande
Quel écrivain à succès a créé Urgences ? | Michael Crichton | Stephen King | John Grisham | Tom Clancy | Dan Brown
Comment s'appelle l'hôpital d'Urgences ? | Le Cook County | Le Seattle Grace | Le Sacré-Cœur | Le Princeton-Plainsboro | Le Chicago Hope
Dans quel État vit la famille Soprano ? | New Jersey | New York | Floride | Illinois | Nevada
Quels oiseaux installés dans sa piscine bouleversent Tony Soprano ? | {Canard} | {Cygne} | {Pingouin} | {Perroquet} | {Flamant rose}
Quel acteur joue Tony Soprano ? | James Gandolfini | Michael Imperioli | Steve Buscemi | Joe Pantoliano | Ray Liotta
Comment s'appelle le quartier expérimental de la prison dans Oz ? | Emerald City | Death Row | Litchfield | Fox River | Rainbow Block
Qui joue le président Bartlet dans À la Maison-Blanche ? | Martin Sheen | Kevin Spacey | Dennis Haysbert | Bill Pullman | Kiefer Sutherland
Quel scénariste a créé À la Maison-Blanche ? | Aaron Sorkin | David Simon | Beau Willimon | Shonda Rhimes | David E. Kelley
Comment s'appelle le vaisseau de Spike et Jet dans Cowboy Bebop ? | Le Bebop | Le Vogue Merry | L'Arcadia | Le Serenity | Le Nostromo
Qui a composé la musique de Cowboy Bebop ? | Yoko Kanno | Joe Hisaishi | Hiroyuki Sawano | Shunsuke Kikuchi | Yuki Kajiura
Quel est le prénom du pilote de l'Eva-01 dans Neon Genesis Evangelion ? | Shinji | Asuka | Rei | Kaworu | Gendo
Contre quels ennemis se battent les héros d'Evangelion ? | Les Anges | Les Titans | Les Hollows | Les Cylons | Les Akumas
{Moto}{École}Quel ancien voyou devient professeur dans GTO ? | Eikichi Onizuka | Spike Spiegel | Hanamichi Sakuragi | Ryo Saeba | Kenshin Himura
À quel sport se consacre Hanamichi Sakuragi dans Slam Dunk ? | {Basket} | {Football} | {Volley} | {Tennis} | {Gant de boxe}
Dans quelle ville se déroule Docteur Quinn, femme médecin ? | Colorado Springs | Tombstone | Dodge City | Walnut Grove | Santa Fe
Quelle actrice joue le docteur Quinn ? | Jane Seymour | Melissa Gilbert | Lindsay Wagner | Jaclyn Smith | Teri Hatcher
Quelle actrice joue Xena ? | Lucy Lawless | Renee O'Connor | Peta Wilson | Claudia Black | Hudson Leick
Quel acteur joue O'Neill dans Stargate SG-1 ? | Richard Dean Anderson | Kurt Russell | Michael Shanks | Ben Browder | Christopher Judge
Comment s'appellent les parasites qui se font passer pour des dieux dans Stargate SG-1 ? | Les Goa'uld | Les Wraith | Les Borgs | Les Cardassiens | Les Asgard
Quel chanteur de soul prête sa voix à Chef dans South Park en version originale ? | Isaac Hayes | Barry White | Marvin Gaye | Al Green | Curtis Mayfield
Qui a créé South Park avec Matt Stone ? | Trey Parker | Mike Judge | Seth MacFarlane | Matt Groening | Seth Green
Quel était le métier de Stephen Hillenburg, créateur de Bob l'éponge, avant l'animation ? | Professeur de biologie marine | Pêcheur | Cuisinier | Maître-nageur | Marin
Qui forme le couple d'Un gars, une fille en version française ? | Jean Dujardin et Alexandra Lamy | Guillaume de Tonquédec et Valérie Bonneton | Bruno Solo et Yvan Le Bolloc'h | Frédéric Bouraly et Valérie Karsenti | Gérard Hernandez et Marion Game
Dans quelle ville de la Côte d'Azur se déroule Sous le soleil ? | Saint-Tropez | Nice | Cannes | Antibes | Menton
Qui a produit Hélène et les Garçons et Premiers Baisers ? | AB Productions | Hanna-Barbera | Dargaud | Gaumont Télévision | Telfrance
Quel comédien joue Aymé dans la série H ? | Éric Judor | Ramzy Bedia | Jamel Debbouze | Jean-Luc Bideau | Édouard Baer
Quel animal est Ein, le compagnon des héros de Cowboy Bebop ? | {Chien} | {Chat noir} | {Singe} | {Perroquet} | {Tortue}
En quel animal se transforme Oz dans Buffy contre les vampires ? | {Loup} | {Chat noir} | {Chauve-souris} | {Serpent} | {Corbeau}

== d00 1
Quel moyen de transport s'écrase au début de Lost ? | {Avion} | {Hélicoptère} | {Bateau} | {Train} | {Fusée}
Où se retrouvent les survivants de Lost ? | {Île déserte} | {Montagne} | {Désert} | {Volcan} | {Château}
Dans quel lieu est enfermé Michael Scofield dans Prison Break ? | Une prison | Un hôpital | Un sous-marin | Un château | Un zoo
Où Michael Scofield cache-t-il le plan de la prison dans Prison Break ? | Dans ses tatouages | Dans sa chaussure | Dans un livre | Dans une montre | Dans une guitare
Sur quoi s'appuie le docteur House pour marcher ? | Une canne | Une béquille en or | Un déambulateur | Un parapluie | Une épée
Quel est le métier de Gregory House ? | {Médecin} | {Juge} | {Policier} | {Cuisinier} | {Pompier}
Dans quelle rue vivent les Desperate Housewives ? | Wisteria Lane | Privet Drive | Evergreen Terrace | Baker Street | Elm Street
Combien de temps dure l'histoire d'une saison de 24 heures chrono ? | Une journée | Une heure | Une semaine | Un mois | Un an
Quel est le métier de Walter White au début de Breaking Bad ? | Professeur de chimie | Pharmacien | Policier | Plombier | Avocat
{Alambic}{Lunettes}Quelle série avec un professeur de chimie se cache derrière ce rébus ? | Breaking Bad | Dr House | Dexter | Scrubs | Heroes
Quelle est la passion des amis de The Big Bang Theory ? | La science et les comics | La cuisine | Le football | La mode | Le jardinage
Que crie Sheldon quand il a fait une blague dans The Big Bang Theory ? | Bazinga ! | Eurêka ! | Cowabunga ! | Yabba dabba doo ! | Youpi !
Comment s'appelle la voisine blonde de Sheldon et Leonard ? | Penny | Amy | Bernadette | Rachel | Robin
Que raconte Ted à ses enfants pendant des années ? | Comment il a rencontré leur mère | Comment il a gagné au loto | Comment il a construit sa maison | Comment il a appris à conduire | Comment il a perdu ses cheveux
Combien de frères compte la famille de Malcolm au début de la série ? | 4 | 2 | 3 | 5 | 6 // Francis, Reese, Malcolm et Dewey.
Comment s'appelle le père de Malcolm ? | Hal | Homer | Peter | Phil | Al
À la cour de quel roi se déroule Kaamelott ? | Le roi Arthur | Louis XIV | Charlemagne | Dagobert | Henri VIII
{Couronne}{Épées}{Château}Quelle série française se cache derrière ce rébus ? | Kaamelott | Plus belle la vie | Engrenages | Caméra Café | Clem
Devant quelle machine se passent les scènes de Caméra Café ? | Une machine à café | Une photocopieuse | Un ascenseur | Un distributeur de billets | Un flipper
Dans quelle ville se trouve le quartier du Mistral de Plus belle la vie ? | Marseille | Lyon | Lille | Bordeaux | Montpellier
Quel futur super-héros grandit dans Smallville ? | Superman | Batman | Spider-Man | Flash | Hulk
Quel est le métier des héros de Grey's Anatomy ? | {Médecin} | {Policier} | {Cuisinier} | {Enseignante} | {Juge}
Quel animal est enfermé dans le corps de Naruto ? | {Renard} | {Loup} | {Tigre} | {Serpent} | {Dragon} // Le démon renard à neuf queues.
Que veut devenir Naruto ? | Hokage | Roi des pirates | Maître Pokémon | Saiyan | Empereur
Que se passe-t-il si on écrit un nom dans le Death Note ? | La personne meurt | La personne devient riche | La personne tombe amoureuse | La personne disparaît une heure | La personne dit la vérité
Combien d'éléments l'Avatar Aang doit-il maîtriser ? | 4 | 3 | 5 | 6 | 7 // L'eau, la terre, le feu et l'air.
Combien d'espionnes compte le trio de Totally Spies ? | 3 | 2 | 4 | 5 | 6
Quel animal est l'ami de Dora l'exploratrice ? | {Singe} | {Lapin} | {Tigre} | {Perroquet} | {Chien} // Il s'appelle Babouche.
Quel est le secret de Miley dans la série Disney de 2006 ? | Elle est la star Hannah Montana | Elle est une espionne | Elle est une sorcière | Elle vient du futur | Elle est une princesse
Quel animal est Perry, dans Phinéas et Ferb ? | Un ornithorynque | Un castor | Un canard | Une loutre | Un koala
Que chasse la famille Winchester dans Supernatural ? | {Fantôme} | {Requin} | {Ours brun} | {Lapin} | {Canard} // Et toutes sortes de démons et de monstres.
Que boivent les vampires de True Blood pour vivre parmi les humains ? | Du sang de synthèse | Du jus de tomate | Du vin rouge | Du lait | De l'eau bénite

== d00 2
Quels sont les nombres maudits de Lost ? | 4 8 15 16 23 42 | 1 3 7 12 21 33 | 2 4 8 16 32 64 | 6 9 13 27 31 45 | 5 10 18 25 36 50
Quel vol s'écrase au début de Lost ? | Oceanic 815 | Pan Am 103 | Atlantic 316 | Pacific 747 | Oceanic 420
Quel était le handicap de John Locke avant le crash de Lost ? | {Fauteuil roulant} | {Lunettes} | {Oreille} | {Bras mécanique} | {Dent} // Il remarche dès son arrivée sur l'île.
Comment s'appelle le frère que Michael veut sauver dans Prison Break ? | Lincoln Burrows | Fernando Sucre | John Abruzzi | Brad Bellick | Paul Kellerman
Quel est le métier de Michael Scofield avant la prison ? | Ingénieur | Avocat | Médecin | Tatoueur | Pilote
Comment s'appelle le meilleur ami du docteur House ? | James Wilson | Eric Foreman | Robert Chase | Chris Taub | Lawrence Kutner
Quel acteur britannique joue le docteur House ? | Hugh Laurie | Hugh Grant | Colin Firth | Rowan Atkinson | Stephen Fry
Que répète sans cesse le docteur House ? | Tout le monde ment | Tout ira bien | Le client est roi | La nuit porte conseil | Chacun son tour
Quel agent tente de sauver l'Amérique dans 24 heures chrono ? | Jack Bauer | Jack Bristow | Jack Shephard | Michael Westen | Leroy Jethro Gibbs
Que fait Dexter pour la police de Miami ? | Il analyse les taches de sang | Il conduit les voitures | Il dresse les chiens | Il défend les suspects | Il prend les appels
Quelle est la couleur de la drogue fabriquée par Walter White ? | Bleue | Rouge | Verte | Jaune | Noire
Quel est le pseudonyme de Walter White ? | Heisenberg | Einstein | Oppenheimer | Schrödinger | Tesla
Que vend la chaîne de restaurants de Gus Fring dans Breaking Bad ? | {Poulet} | {Pizza} | {Taco} | {Sushi} | {Hamburger} // Los Pollos Hermanos.
Quel est le métier de Don Draper dans Mad Men ? | Publicitaire | Banquier | Architecte | Journaliste | Avocat
Quel personnage de How I Met Your Mother ne quitte jamais son costume ? | Barney Stinson | Ted Mosby | Marshall Eriksen | Lily Aldrin | Robin Scherbatsky
Quel instrument bleu Ted vole-t-il pour Robin dans How I Met Your Mother ? | Un cor d'harmonie | Une trompette | Un saxophone | Un violon | Une guitare
Dans quel bar se retrouvent les amis de How I Met Your Mother ? | Le MacLaren's | Le Central Perk | Le Cheers | Le Paddy's Pub | Le Bada Bing
Quel acteur joue Hal, le père de Malcolm, avant Breaking Bad ? | Bryan Cranston | Frankie Muniz | Bob Odenkirk | Aaron Paul | Ty Burrell
Qui a créé Kaamelott et y joue Arthur ? | Alexandre Astier | Lionnel Astier | Franck Pitiot | Thomas Cousseau | Jean-Christophe Hembert
Que répond Perceval dans Kaamelott quand il ne comprend pas ? | C'est pas faux | C'est quoi ce chantier | Tout va bien | On verra demain | Ça dépend
Où se déroule la première série Les Experts ? | Las Vegas | Miami | Manhattan | Chicago | Los Angeles
Qui est le chef de l'équipe dans NCIS au début de la série ? | Leroy Jethro Gibbs | Anthony DiNozzo | Timothy McGee | Donald Mallard | Leon Vance
Quel métier exerce Temperance Brennan dans Bones ? | Anthropologue judiciaire | Procureure | Psychologue | Balisticienne | Journaliste
Quel est le vrai métier de Richard Castle ? | {Stylo} | {Balance} | {Stéthoscope} | {Pinceau} | {Appareil photo} // Il écrit des romans policiers.
De quoi souffre surtout le détective Adrian Monk ? | De nombreuses phobies et de TOC | D'amnésie | De surdité | D'insomnie | De daltonisme
Que répète-t-on à propos de la cheerleader dans Heroes ? | Sauvez la cheerleader, sauvez le monde | Suivez la cheerleader, trouvez la vérité | Une cheerleader ne meurt jamais | La cheerleader sait tout | Où est la cheerleader ?
Quel est le pouvoir de Hiro Nakamura dans Heroes ? | Plier le temps et l'espace | Voler | Lire dans les pensées | Se régénérer | Traverser les murs
Dans quoi voyage le Docteur de Doctor Who ? | Une cabine de police bleue | Une soucoupe volante | Une DeLorean | Un train à vapeur | Une montgolfière // Le TARDIS.
Comment s'appelle la jeune femme de Mystic Falls dans Vampire Diaries ? | Elena Gilbert | Bella Swan | Sookie Stackhouse | Buffy Summers | Clary Fray
Quel dieu de la mort laisse tomber son cahier dans Death Note ? | Ryuk | Rem | Light | Sidoh | L
Quel animal volant transporte Aang dans Avatar, le dernier maître de l'air ? | Un bison | Un dragon | Un aigle | Une baleine | Un lion // Il s'appelle Appa.
Dans quel monde virtuel plongent les héros de Code Lyoko ? | Lyoko | Xana | Kadic | Cyberia | Oasis
{Avion}{Île déserte}{Ours brun}Quelle série se cache derrière ce rébus ? | Lost | Heroes | Fringe | Alias | Prison Break // Oui, on croise bien un ours sur l'île, et même un ours polaire.
{Fantôme}{Voiture}Quelle série avec deux frères chasseurs de monstres se cache derrière ce rébus ? | Supernatural | Prison Break | Smallville | Bones | Monk
Que réclame Monk dès qu'il a serré une main ? | Une lingette | Un peigne | Un parapluie | Un sifflet | Une loupe
{Crâne}{Loupe}Quelle série avec une spécialiste des squelettes se cache derrière ce rébus ? | Bones | Monk | Castle | Mentalist | Heroes

== d00 3
Quel réalisateur a coécrit et tourné le pilote de Lost ? | J.J. Abrams | Steven Spielberg | David Fincher | Christopher Nolan | Bryan Singer
Quel est le nom de l'organisation scientifique dont on trouve les stations dans Lost ? | Dharma | Phoenix | Hydra | Umbrella | Aperture
Quel est le nom de la prison de Prison Break en saison 1 ? | Fox River | Litchfield | Oswald | Alcatraz | Shawshank
Quel est le surnom de Theodore Bagwell dans Prison Break ? | T-Bag | C-Note | Haywire | Westmoreland | Sucre
Dans quelle ville se déroule Breaking Bad ? | Albuquerque | Phoenix | El Paso | Santa Fe | Tucson
Quelle entreprise Walter White a-t-il cofondée avant Breaking Bad ? | Gray Matter | Madrigal | Massive Dynamic | Pied Piper | Los Pollos
Qui a créé Breaking Bad ? | Vince Gilligan | David Chase | Matthew Weiner | David Simon | Alan Ball
Quel est le métier de Skyler White dans Breaking Bad ? | Comptable | Infirmière | Professeure | Avocate | Coiffeuse
Dans quelle ville se déroule The Wire (Sur écoute) ? | Baltimore | Chicago | Detroit | Philadelphie | Boston
Qui a créé The Wire ? | David Simon | David Chase | Shawn Ryan | Tom Fontana | Dick Wolf
Quelle comptine Omar siffle-t-il dans The Wire ? | The Farmer in the Dell | Yankee Doodle | Greensleeves | Jingle Bells | Twinkle Twinkle Little Star
Quelle entreprise familiale est au cœur de Six Feet Under ? | {Cercueil} | {Pizza} | {Fleur} | {Voiture} | {Diamant} // Les pompes funèbres Fisher.
Comment commence presque chaque épisode de Six Feet Under ? | Par une mort | Par un mariage | Par un rêve | Par un procès | Par un repas
Quel groupe interprète le générique original des Experts ? | The Who | The Rolling Stones | Queen | Pink Floyd | U2 // La chanson s'appelle Who Are You.
Quel est le vrai nom de Don Draper dans Mad Men ? | Dick Whitman | Pete Campbell | Roger Sterling | Bert Cooper | Lane Pryce
Quelle agence emploie Don Draper au début de Mad Men ? | Sterling Cooper | Pearson Hardman | Crane, Poole & Schmidt | McMann & Tate | Wolfram & Hart
Quel hôpital accueille les internes au début de Grey's Anatomy ? | Le Seattle Grace | Le Cook County | Le Chicago Med | Le Sacred Heart | Le St. Eligius
Qui a créé Grey's Anatomy ? | Shonda Rhimes | Marc Cherry | Amy Sherman-Palladino | Bill Lawrence | David Shore
Dans quelle ville de Louisiane se déroule True Blood ? | Bon Temps | Mystic Falls | Forks | Sunnydale | Beacon Hills
Quel est le nom du vaisseau commandé par Malcolm Reynolds dans Firefly ? | Serenity | Galactica | Moya | Voyager | Bebop
Quels robots pourchassent les humains dans Battlestar Galactica ? | Les Cylons | Les Daleks | Les Cybermen | Les Borgs | Les Réplicateurs
Quel acteur relance Doctor Who en 2005 dans le rôle du Docteur ? | Christopher Eccleston | David Tennant | Matt Smith | Peter Capaldi | Tom Baker
Quel acteur joue Tony dans les deux premières saisons de Skins ? | Nicholas Hoult | Dev Patel | Jack O'Connell | Daniel Kaluuya | Joe Dempsie
Quel acteur joue David Brent dans The Office version britannique ? | Ricky Gervais | Martin Freeman | Steve Carell | Mackenzie Crook | Stephen Merchant
Que vend l'entreprise Dunder Mifflin dans The Office version américaine ? | Du papier | Des assurances | Des meubles | Des voitures | Des ordinateurs
Dans quelle ville de Pennsylvanie se trouve l'agence de The Office ? | Scranton | Pittsburgh | Philadelphie | Harrisburg | Allentown
Pendant quelle guerre se déroule Un village français ? | La Seconde Guerre mondiale | La Première Guerre mondiale | La guerre de Cent Ans | La guerre de 1870 | La guerre d'Algérie
Quelle avocate rousse est l'une des vedettes d'Engrenages ? | Joséphine Karlsson | Laure Berthaud | Alice Nevers | Diane Barbier | Marie Kermarrec
Quel personnage enquête sur Kira dans Death Note en mangeant des sucreries ? | L | Near | Mello | Matsuda | Watari
Quel est le métier du père de Light dans Death Note ? | {Policier} | {Médecin} | {Juge} | {Cuisinier} | {Enseignante}
Quel roi est au centre de la série Les Tudors ? | Henri VIII | Henri V | Richard III | Charles Ier | Jacques II
Quel acteur joue Dexter Morgan ? | Michael C. Hall | Peter Krause | James Remar | John Lithgow | Desmond Harrington
Comment s'appellent les deux soldats au cœur de la série Rome ? | Vorenus et Pullo | Romulus et Remus | Brutus et Cassius | Marius et Sylla | Maximus et Commode
Quel savant excentrique sort de l'asile au début de Fringe ? | Walter Bishop | Peter Bishop | William Bell | Phillip Broyles | Emmett Brown
{Crâne}{Livre}Quel anime japonais se cache derrière ce rébus ? | Death Note | Naruto | Bleach | Fullmetal Alchemist | One Piece
Quelle partie du corps d'Edward Elric est en métal dans Fullmetal Alchemist ? | {Bras mécanique} | {Oreille} | {Dent} | {Œil} | {Cerveau} // Et une jambe aussi.
{Fusée}{Cheval}Quelle série mélange vaisseaux spatiaux et western ? | Firefly | Fringe | Heroes | The Shield | Rome

== d10 1
Comment s'appelle le trône que tout le monde veut dans Game of Thrones ? | Le Trône de fer | Le Trône d'or | Le Trône de glace | Le Trône de feu | Le Trône du dragon
Quelles créatures accompagnent Daenerys dans Game of Thrones ? | {Dragon} | {Loup} | {Lion} | {Aigle} | {Licorne}
Quel animal est l'emblème de la famille Stark ? | {Loup} | {Lion} | {Cerf} | {Dragon} | {Ours brun}
Quel animal est l'emblème de la famille Lannister ? | {Lion} | {Tigre} | {Cheval} | {Aigle} | {Loup}
Quelle phrase répète la famille Stark ? | L'hiver vient | L'été arrive | Le feu gagne | La mer monte | La nuit tombe
Que combattent les survivants de The Walking Dead ? | {Zombie} | {Vampire} | {Robot} | {Extraterrestre} | {Dinosaure}
Quel est le métier de Rick Grimes au début de The Walking Dead ? | {Policier} | {Pompier} | {Médecin} | {Cuisinier} | {Agriculteur}
Quel est le surnom de la fille aux pouvoirs dans Stranger Things ? | Onze | Sept | Douze | Zéro | Treize
Quelle nourriture adore Onze dans Stranger Things ? | {Gaufre} | {Pizza} | {Sushi} | {Fromage} | {Taco}
Dans quelle ville se déroule Stranger Things ? | Hawkins | Riverdale | Derry | Smallville | Sunnydale
Quel monstre terrorise la ville dans la première saison de Stranger Things ? | Le Démogorgon | Le Kraken | Le Minotaure | Le Yéti | Le Basilic
De quelle couleur est la combinaison des braqueurs de La Casa de Papel ? | Rouge | Noire | Jaune | Verte | Bleue
Le masque de La Casa de Papel représente quel artiste ? | Salvador Dalí | Pablo Picasso | Vincent van Gogh | Frida Kahlo | Joan Miró
Quel est le surnom du cerveau de La Casa de Papel ? | Le Professeur | Le Docteur | Le Chef | Le Patron | Le Maître
Quels noms portent les braqueurs de La Casa de Papel ? | Des noms de villes | Des noms de fleurs | Des noms de planètes | Des noms d'animaux | Des noms de couleurs
De quel pays vient La Casa de Papel ? | {Espagne} | {Mexique} | {Italie} | {Portugal} | {Argentine}
Quel célèbre détective vit à notre époque avec un smartphone dans une série de la BBC ? | Sherlock Holmes | Hercule Poirot | Arsène Lupin | Maigret | Columbo
De quel pays viennent les guerriers de Vikings, menés par Ragnar ? | De Scandinavie | De Grèce | D'Égypte | De Chine | D'Espagne
Quelle reine est l'héroïne de The Crown ? | Élisabeth II | Victoria | Marie-Antoinette | Cléopâtre | Anne
Que portent les Peaky Blinders sur la tête ? | Une casquette | Un chapeau melon | Un haut-de-forme | Un béret rouge | Un casque
Quel est le nom du petit être vert surnommé « l'Enfant » dans The Mandalorian ? | Grogu | Yoda | Jabba | Ewok | Dobby
Quelle est la profession de Geralt dans The Witcher ? | Chasseur de monstres | Forgeron | Roi | Barde | Marchand
Dans Miraculous, en quelle héroïne Marinette se transforme-t-elle ? | {Coccinelle} | {Papillon} | {Abeille} | {Chat noir} | {Renard} // Ladybug !
Dans quel pays vivent Ladybug et Chat Noir ? | {France} | {Italie} | {États-Unis} | {Japon} | {Canada} // Ils protègent Paris.
Quels animaux sont les héros de La Pat' Patrouille ? | {Chien} | {Chat roux} | {Lapin} | {Pingouin} | {Ours brun}
Qui sont Rick et Morty l'un pour l'autre ? | Un grand-père et son petit-fils | Deux frères | Un père et son fils | Deux voisins | Un oncle et son neveu
Combien de coups de poing suffisent en général au héros de One-Punch Man pour gagner ? | Un | Deux | Trois | Cinq | Dix
Que font les Titans dans L'Attaque des Titans ? | Ils mangent les humains | Ils protègent les villes | Ils construisent des ponts | Ils cultivent la terre | Ils jouent au ballon
Dans quel milieu travaillent les agents de Dix pour cent ? | Le cinéma | Le football | L'immobilier | La mode | La cuisine
Qui joue le Capitaine Marleau ? | Corinne Masiero | Audrey Fleurot | Mimie Mathy | Véronique Genest | Muriel Robin
Quel accessoire ne quitte presque jamais la tête du Capitaine Marleau ? | Une chapka | Un béret | Une casquette | Un turban | Un chapeau de paille
Quelle petite chienne bleue venue d'Australie est la vedette des tout-petits ? | Bluey | Lassie | Peppa | Dora | Masha

== d10 2
Qui a écrit les romans à l'origine de Game of Thrones ? | George R. R. Martin | J. R. R. Tolkien | Andrzej Sapkowski | Stephen King | Robert Jordan
Quel serment prête Jon Snow en arrivant au Mur ? | Celui de la Garde de Nuit | Celui de la Garde Royale | Celui des mestres | Celui des Immaculés | Celui des Fer-nés
Quel personnage ne sait dire que son propre nom dans Game of Thrones ? | Hodor | Bronn | Varys | Podrick | Samwell
Quel objet nomme-t-on Aiguille dans Game of Thrones ? | L'épée d'Arya | La couronne de Cersei | Le bateau de Yara | Le poignard de Sansa | La lance d'Oberyn
Quelle arme porte Daryl dans The Walking Dead ? | Une arbalète | Un katana | Une batte | Une hache | Une fronde
Quelle arme porte Michonne dans The Walking Dead ? | Un katana | Une arbalète | Une batte | Un fouet | Un trident
Comment s'appelle la batte de Negan dans The Walking Dead ? | Lucille | Lucy | Carol | Betty | Martha
Quel jeu de société pratiquent les garçons de Stranger Things ? | Donjons et Dragons | Le Monopoly | Les échecs | Risk | Le Cluedo
Comment appelle-t-on la dimension parallèle de Stranger Things en français ? | Le Monde à l'envers | L'Autre Côté | Le Monde perdu | La Zone noire | Le Monde d'en bas
Avec quoi Joyce communique-t-elle avec son fils Will dans Stranger Things ? | Des guirlandes lumineuses | Un miroir | Une radio de voiture | Un piano | Une boule de cristal
Où a lieu le premier braquage de La Casa de Papel ? | À la Fabrique de la monnaie | À la Banque d'Espagne | Au musée du Prado | Au Palais royal | À la Bourse de Madrid
Quel chant italien est repris dans La Casa de Papel ? | Bella ciao | Volare | O sole mio | Felicità | Santa Lucia
Qui raconte l'histoire de La Casa de Papel ? | Tokyo | Nairobi | Berlin | Rio | Denver
Quel acteur joue Sherlock dans la série de la BBC ? | Benedict Cumberbatch | Martin Freeman | Andrew Scott | Tom Hiddleston | Jonny Lee Miller
Quel est le thème commun des histoires de Black Mirror ? | Les dérives de la technologie | La mythologie grecque | La cuisine du futur | La vie des pirates | Les contes de fées
Dans quelle ville se déroule Peaky Blinders ? | Birmingham | Liverpool | Londres | Manchester | Glasgow
Quel acteur joue Tommy Shelby dans Peaky Blinders ? | Cillian Murphy | Tom Hardy | Paul Anderson | Sam Neill | Joe Cole
Quel trafiquant colombien est au centre des premières saisons de Narcos ? | Pablo Escobar | El Chapo | Tony Montana | Félix Gallardo | Gustavo Fring
Quel est le vrai nom de Saul Goodman dans Better Call Saul ? | Jimmy McGill | Mike Ehrmantraut | Chuck McGill | Howard Hamlin | Kim Wexler
Quel poste vise Frank Underwood dans House of Cards ? | Président des États-Unis | Maire de New York | Juge à la Cour suprême | Directeur du FBI | Gouverneur du Texas
De quelle couleur est l'uniforme des servantes de The Handmaid's Tale ? | Rouge | Bleu | Vert | Blanc | Noir
Quel type de parc visitent les clients de Westworld ? | {Chapeau de cow-boy} | {Dinosaure} | {Pirate} | {Fusée} | {Couronne} // Un parc sur le thème du Far West.
Quelle catastrophe raconte la mini-série Chernobyl ? | {Nucléaire} | {Volcan} | {Tornade} | {Vague} | {Comète} // L'explosion du réacteur 4, en avril 1986.
Pour quel service travaille Malotru dans Le Bureau des légendes ? | La DGSE | La DGSI | Le GIGN | La CIA | Interpol
Quel acteur joue Malotru ? | Mathieu Kassovitz | Vincent Cassel | Romain Duris | Jean Dujardin | François Civil
Qui a créé Bref, série aux épisodes très courts ? | Kyan Khojandi et Navo | Éric et Ramzy | Alexandre Astier | Omar et Fred | Jonathan Cohen
Comment s'appelle la célèbre équipe de super-héros dans The Boys ? | Les Sept | Les Dix | Les Invincibles | Les Intouchables | Les Quatre
Que tient secret le chasseur de primes de The Mandalorian presque toute la saison 1 ? | {Masque} | {Poisson bleu} | {Guitare} | {Dent} | {Gâteau} // Il ne montre jamais son visage : la règle de son clan.
Quel démon dirige le « bon endroit » de The Good Place ? | Michael | Chidi | Jason | Shawn | Trevor
Dans L'Attaque des Titans, qu'est-ce qui protège l'humanité ? | Trois grands murs | Une mer de lave | Un bouclier magique | Des dragons | Une forêt enchantée
Comment s'appelle le héros de My Hero Academia ? | Izuku Midoriya | Eren Jäger | Tanjiro Kamado | Yuji Itadori | Asta
Que transporte Tanjiro sur son dos dans Demon Slayer ? | Sa sœur, dans une boîte | Un tonneau d'eau | Un trésor | Un bébé dragon | Un gong
{Boîte}{Démon}Quel anime avec une sœur transportée dans une boîte se cache derrière ce rébus ? | Demon Slayer | My Hero Academia | One-Punch Man | Assassination Classroom | Tokyo Ghoul

== d10 3
Quel est le nom de la grande épée de Ned Stark ? | Glace | Grand-Griffe | Aiguille | Feuillelige | Veuve-Gémissante
Quel compositeur signe la musique de Game of Thrones ? | Ramin Djawadi | Hans Zimmer | Bear McCreary | John Williams | Howard Shore
Quel est le mot d'ordre valyrien « Valar morghulis » en français ? | Tous les hommes doivent mourir | Tous les hommes doivent servir | Le feu et le sang | L'hiver vient | La nuit est sombre
Quels frères ont créé Stranger Things ? | Les frères Duffer | Les frères Coen | Les frères Russo | Les frères Wachowski | Les frères Safdie
Quelle chanson de Kate Bush sauve Max dans Stranger Things ? | Running Up That Hill | Wuthering Heights | Babooshka | Cloudbusting | Hounds of Love
Dans quel État américain se trouve Hawkins ? | Indiana | Maine | Ohio | Iowa | Illinois
Quel est le vrai prénom du Professeur dans La Casa de Papel ? | Sergio | Andrés | Aníbal | Silene | Martín
Qui a créé Black Mirror ? | Charlie Brooker | Russell T Davies | Steven Moffat | Armando Iannucci | Jesse Armstrong
Quel animal est au cœur du tout premier épisode de Black Mirror ? | {Cochon} | {Cheval} | {Mouton} | {Vache} | {Chèvre}
Quel naufrage ouvre le premier épisode de Downton Abbey ? | Celui du Titanic | Celui du Lusitania | Celui du Britannic | Celui de la Méduse | Celui du Bounty
Quelle famille possède Downton Abbey ? | Les Crawley | Les Bellamy | Les Windsor | Les Shelby | Les Bridgerton
Quel État américain sert de décor à la première saison de True Detective ? | La Louisiane | La Californie | Le Texas | L'Alaska | Le Nevada
Quels acteurs mènent l'enquête dans la première saison de True Detective ? | Matthew McConaughey et Woody Harrelson | Colin Farrell et Vince Vaughn | Mahershala Ali et Stephen Dorff | Brad Pitt et Morgan Freeman | Billy Bob Thornton et Martin Freeman
Quels réalisateurs ont tourné le film qui a inspiré Fargo ? | Joel et Ethan Coen | Lana et Lilly Wachowski | Luc et Jean-Pierre Dardenne | Joe et Anthony Russo | Peter et Bobby Farrelly
Quel acteur joue Elliot dans Mr. Robot ? | Rami Malek | Christian Slater | Robert Sheehan | Jesse Eisenberg | Dev Patel
De quel pays vient la série Dark ? | {Allemagne} | {Danemark} | {Suède} | {Pays-Bas} | {Norvège} // C'est la première série originale allemande de Netflix.
Combien d'années sépare chaque cycle temporel dans Dark ? | 33 ans | 10 ans | 25 ans | 50 ans | 100 ans
Quelle autrice a écrit le roman La Servante écarlate ? | Margaret Atwood | Ursula K. Le Guin | Doris Lessing | Joyce Carol Oates | Virginia Woolf
Quelle actrice joue Élisabeth II dans les deux premières saisons de The Crown ? | Claire Foy | Olivia Colman | Imelda Staunton | Helen Mirren | Emma Corrin
Quel est le nom de la multinationale de The Boys ? | Vought | Umbrella | Oscorp | Waystar Royco | Lumon
Quelle entreprise dirige la famille Roy dans Succession ? | Waystar Royco | Vought | Sterling Cooper | Pied Piper | Dunder Mifflin
Quel écrivain polonais a imaginé The Witcher ? | Andrzej Sapkowski | Stanislas Lem | Olga Tokarczuk | Jacek Dukaj | Witold Gombrowicz
Qui a écrit Fleabag et en joue l'héroïne ? | Phoebe Waller-Bridge | Sharon Horgan | Michaela Coel | Olivia Colman | Jodie Comer
Quelle tueuse à gages est jouée par Jodie Comer dans Killing Eve ? | Villanelle | Eve Polastri | Carolyn Martens | Nikita | Hanna
Dans quelle décennie du XVIIIe siècle Claire est-elle projetée dans Outlander ? | Les années 1740 | Les années 1700 | Les années 1720 | Les années 1770 | Les années 1790
Quel est le nom de l'agence d'artistes de Dix pour cent ? | ASK | CAA | Artmedia | VMA | Star Système
De quelle ville du Nord Philippe Rickwaert est-il le maire au début de Baron noir ? | Dunkerque | Lille | Calais | Roubaix | Valenciennes
Quel groupe écossais a signé la musique des Revenants, série française de 2012 ? | Mogwai | Air | Phoenix | M83 | Justice
À quel corps d'armée appartient Levi dans L'Attaque des Titans ? | Le Bataillon d'exploration | La Garnison | Les Brigades spéciales | La Marine | La Garde royale
De quelle dimension vient Rick dans Rick et Morty ? | C-137 | X-42 | B-612 | T-1000 | D-99
Qui double les deux héros de Rick et Morty en version originale au départ ? | Justin Roiland | Dan Harmon | Seth Green | Chris Parnell | Hank Azaria
Comment Saitama, héros de One-Punch Man, explique-t-il ce qu'il fait ? | Il est héros par loisir | Il est héros par vengeance | Il est héros pour l'argent | Il est héros par erreur | Il est héros pour sa famille
{Œuf}{Dragon}Combien d'œufs de dragon Daenerys reçoit-elle à son mariage ? | 3 | 1 | 2 | 5 | 7
{Vague}{Bateau}{Glaçon}Quelle série s'ouvre sur l'annonce du naufrage du Titanic ? | Downton Abbey | The Crown | Vikings | Outlander | Peaky Blinders
Quel animal est l'emblème de la famille Baratheon ? | {Cerf} | {Sanglier} | {Taureau} | {Ours brun} | {Aigle}

== d20 1
De quelle nationalité est la série Squid Game ? | {Corée du Sud} | {Japon} | {Chine} | {Thaïlande} | {Vietnam}
Quel animal donne son nom à Squid Game ? | {Calmar} | {Crabe} | {Requin} | {Méduse} | {Tortue} // Le « jeu du calmar » est un vrai jeu d'enfants coréen.
De quelle couleur sont les survêtements des joueurs de Squid Game ? | Verts | Roses | Bleus | Jaunes | Noirs
Quelles formes voit-on sur les masques des gardes de Squid Game ? | Rond, triangle, carré | Étoile, lune, soleil | Cœur, pique, trèfle | Croix, losange, cercle | Des chiffres
Quelle famille célèbre est celle de Mercredi ? | La famille Addams | La famille Simpson | La famille Munster | La famille Bridgerton | La famille Stark
Comment s'appelle la main qui aide Mercredi ? | La Chose | Eugene | Cousin Machin | Lurch | Max
De quelles couleurs s'habille Mercredi Addams ? | En noir et blanc | En rose et bleu | En rouge et or | En vert et jaune | En arc-en-ciel
De quel instrument joue Mercredi ? | Du violoncelle | Du piano | De la guitare électrique | De la trompette | De la batterie
Qu'est-ce qui transforme les humains en monstres dans The Last of Us ? | {Champignon} | {Microbe} | {Araignée} | {Serpent} | {Cactus}
Quelle adolescente Joel protège-t-il dans The Last of Us ? | Ellie | Sarah | Tess | Abby | Dina
De quel support la série The Last of Us est-elle adaptée ? | {Manette} | {Livre} | {Disque} | {Clap de cinéma} | {Journal} // C'est un jeu vidéo sorti en 2013.
À quel jeu joue Beth Harmon dans Le Jeu de la dame ? | {Échecs} | {Dé} | {Joker} | {Bowling} | {Billard}
De quelle ville américaine Emily arrive-t-elle dans Emily in Paris ? | Chicago | New York | Los Angeles | Boston | Miami
Dans quel pays s'installe l'Américaine Emily au début de sa série ? | {France} | {Italie} | {Espagne} | {Royaume-Uni} | {Grèce} // Emily in Paris, évidemment.
Quel acteur joue Assane Diop dans Lupin ? | Omar Sy | Jean Dujardin | Tahar Rahim | Jamel Debbouze | Alban Ivanov
Dans quel musée Assane vole-t-il un collier au début de Lupin ? | Le Louvre | Le musée d'Orsay | Le Centre Pompidou | Le British Museum | Le château de Versailles
Qui joue Morgane Alvaro dans HPI ? | Audrey Fleurot | Corinne Masiero | Marie Gillain | Alexandra Lamy | Camille Cottin
Que signifie HPI ? | Haut potentiel intellectuel | Hôtel de police international | Haute police d'investigation | Homicide par imprudence | Hôpital privé intercommunal
Quel était le métier de Morgane avant d'aider la police dans HPI ? | Femme de ménage | Infirmière | Coiffeuse | Institutrice | Chauffeuse de taxi
Quel sport entraîne Ted Lasso en Angleterre ? | {Football} | {Rugby} | {Tennis} | {Basket} | {Golf}
Quel dieu farceur a sa propre série Marvel ? | Loki | Thor | Hadès | Arès | Anubis
Dans quel genre de restaurant commence The Bear ? | Un vendeur de sandwichs | Une crêperie | Un bar à sushis | Une pizzeria | Un salon de thé
Quel est le métier de Carmy dans The Bear ? | {Cuisinier} | {Policier} | {Pompier} | {Médecin} | {Agriculteur}
Quels animaux volants se battent dans House of the Dragon ? | {Dragon} | {Aigle} | {Chauve-souris} | {Hibou} | {Papillon}
De quelle célèbre œuvre Les Anneaux de pouvoir racontent-ils le passé ? | Le Seigneur des anneaux | Harry Potter | Star Wars | Narnia | Percy Jackson
Quels objets forge-t-on dans Les Anneaux de pouvoir ? | {Bague} | {Couronne} | {Clé} | {Bouclier} | {Montre}
Que porte Luffy sur la tête dans la série One Piece avec de vrais acteurs ? | {Chapeau de paille} | {Haut-de-forme} | {Casquette} | {Casque militaire} | {Couronne}
De quel pays et époque s'inspire La Chronique des Bridgerton ? | L'Angleterre du XIXe siècle | La France de 1968 | La Rome antique | L'Amérique des années 50 | L'Écosse du Moyen Âge
Dans quel type d'établissement se déroule Ici tout commence ? | Une école de cuisine | Une école de police | Un hôpital | Un lycée agricole | Un club de danse
Quel métier exerce Philippe Dayan dans En thérapie ? | Psychanalyste | Dentiste | Avocat | Professeur | Chirurgien
Quel jeu vidéo a inspiré Arcane ? | League of Legends | Fortnite | Minecraft | Overwatch | Valorant
De quel abri sort Lucy au début de la série Fallout ? | Un abri souterrain numéroté | Un sous-marin | Un phare | Un igloo | Une grotte sous-marine

== d20 2
Quel numéro porte Gi-hun, le héros de Squid Game ? | 456 | 001 | 067 | 218 | 199
Quelle friandise faut-il découper dans la deuxième épreuve de Squid Game ? | Un biscuit de sucre dalgona | Une guimauve | Une sucette géante | Un chewing-gum | Un nougat
Quelle phrase répète la poupée géante du premier jeu de Squid Game en français ? | Un, deux, trois, soleil | Jacques a dit | Am, stram, gram | Loup, y es-tu ? | Chat perché
Quelle actrice joue Mercredi dans la série de Netflix ? | Jenna Ortega | Christina Ricci | Emma Myers | Millie Bobby Brown | Sadie Sink
Quel réalisateur a tourné plusieurs épisodes de Mercredi ? | Tim Burton | Guillermo del Toro | Wes Anderson | Sam Raimi | Peter Jackson
Comment s'appelle l'école de Mercredi ? | Nevermore | Poudlard | Bayside | Xavier | Brakebills
Quelle créature est Enid, la colocataire de Mercredi ? | {Loup} | {Vampire} | {Sirène} | {Fantôme} | {Zombie} // C'est une louve-garou.
Quel acteur joue Joel dans The Last of Us ? | Pedro Pascal | Oscar Isaac | Diego Luna | Gabriel Luna | Jon Bernthal
Comment s'appelle le champignon qui ravage le monde dans The Last of Us ? | Le cordyceps | La truffe noire | Le bolet | L'amanite | La morille
Quelle famille règne dans House of the Dragon ? | Les Targaryen | Les Stark | Les Lannister | Les Baratheon | Les Greyjoy
Quelle actrice joue Beth Harmon dans Le Jeu de la dame ? | Anya Taylor-Joy | Florence Pugh | Elle Fanning | Saoirse Ronan | Thomasin McKenzie
Où Beth Harmon apprend-elle à jouer aux échecs ? | Dans le sous-sol d'un orphelinat | Dans un club de Moscou | À l'université | Avec son père | Dans un parc de New York
Quel auteur a créé Arsène Lupin, le héros qui inspire Assane Diop ? | Maurice Leblanc | Gaston Leroux | Georges Simenon | Jules Verne | Émile Gaboriau
Quelle ville de Normandie sert de décor à la fin de la première partie de Lupin ? | Étretat | Deauville | Honfleur | Le Havre | Cabourg
Qui commente les scandales dans La Chronique des Bridgerton ? | Lady Whistledown | Lady Danbury | La reine Charlotte | Miss Marple | Gossip Girl
Quel insecte apparaît souvent comme un symbole dans La Chronique des Bridgerton ? | {Abeille} | {Papillon} | {Coccinelle} | {Araignée} | {Scarabée}
Dans quel genre d'émissions vivent Wanda et Vision dans WandaVision ? | Des sitcoms | Des journaux télévisés | Des jeux télévisés | Des matchs de catch | Des dessins animés japonais
Pour quelle organisation du temps travaille Mobius dans Loki ? | Le TVA | Le SHIELD | Le SWORD | L'HYDRA | Le Wakanda
Quel club anglais fictif Ted Lasso entraîne-t-il ? | L'AFC Richmond | L'AFC Sunderland | Le FC Camden | Le Chelsea United | Le FC Nottingham
Que cuisine Ted Lasso chaque matin pour sa présidente ? | Des biscuits | Des crêpes | Des pancakes | Un gâteau au chocolat | Des gaufres
Que sépare l'opération subie par les employés de Severance ? | Les souvenirs du travail et de la vie privée | Le cerveau et le corps | Le jour et la nuit | Les rêves et les cauchemars | La gauche et la droite
Quel acteur joue Mark dans Severance ? | Adam Scott | Ben Stiller | John Turturro | Britt Lower | Zach Cherry
Dans quel archipel se déroule la première saison de The White Lotus ? | Hawaï | Les Maldives | Les Seychelles | Les Canaries | Les Bahamas
Dans quel pays se déroule la deuxième saison de The White Lotus ? | {Italie} | {France} | {Thaïlande} | {Grèce} | {Mexique} // En Sicile.
Quel lien unit Vi et Jinx (Powder) dans Arcane ? | Elles sont sœurs | Elles sont cousines | Elles sont mère et fille | Elles sont rivales d'école | Elles sont jumelles
Où habitent les trois enquêteurs d'Only Murders in the Building ? | Dans le même immeuble | Dans un phare | Sur un bateau | Dans un théâtre | Dans un hôtel de plage
Quelle passion réunit les trois voisins d'Only Murders in the Building ? | Les podcasts criminels | Les échecs | Le jardinage | L'opéra | Les timbres
À quelle époque se déroule Shōgun ? | Le Japon de 1600 | La Chine de 1900 | Le Japon de 1945 | La Corée du Moyen Âge | La Mongolie de Gengis Khan
Quel organe Yuji avale-t-il au début de Jujutsu Kaisen ? | Un doigt | Un œil | Une dent | Un cœur | Une oreille // Un doigt du démon Sukuna.
Quel type d'être est la magicienne Frieren ? | {Elfe} | {Vampire} | {Sirène} | {Robot} | {Zombie}
Quel sport est au centre de l'anime Blue Lock ? | {Football} | {Basket} | {Volley} | {Tennis} | {Gant de boxe}
Dans Chainsaw Man, en quoi se transforme Denji ? | En homme-tronçonneuse | En homme-tigre | En squelette | En robot géant | En renard

== d20 3
Qui a créé et réalisé Squid Game ? | Hwang Dong-hyuk | Bong Joon-ho | Park Chan-wook | Yeon Sang-ho | Na Hong-jin
Quel acteur joue Gi-hun dans Squid Game ? | Lee Jung-jae | Lee Byung-hun | Gong Yoo | Park Hae-soo | Wi Ha-joon
Quelle chanson des Cramps accompagne la danse de Mercredi ? | Goo Goo Muck | Human Fly | Bikini Girls | Garbageman | Surfin' Bird
Quelle actrice de la famille Addams des années 90 revient dans la première saison de Mercredi ? | Christina Ricci | Anjelica Huston | Winona Ryder | Cher | Joan Cusack
Quel studio français a animé Arcane ? | Fortiche | Ankama | Illumination Mac Guff | Xilam | Folimage
Comment s'appelle la ville d'en bas dans Arcane ? | Zaun | Piltover | Noxus | Demacia | Ionia
Quelle entreprise emploie les personnages « dissociés » de Severance ? | Lumon | Vought | Dunder Mifflin | Hooli | Initech
Quel acteur et réalisateur comique a réalisé plusieurs épisodes de Severance ? | Ben Stiller | Adam McKay | Jason Bateman | Bill Hader | Judd Apatow
Quel lieu d'Italie accueille l'hôtel de The White Lotus, saison 2 ? | Taormine | Capri | Portofino | Rimini | Amalfi
Qui a créé The White Lotus ? | Mike White | Jesse Armstrong | Sam Levinson | Craig Mazin | Noah Hawley
Quel compositeur argentin a signé la musique du jeu puis de la série The Last of Us ? | Gustavo Santaolalla | Lalo Schifrin | Astor Piazzolla | Ramin Djawadi | Ludwig Göransson
Quel scénariste de Chernobyl a coécrit The Last of Us ? | Craig Mazin | Damon Lindelof | Vince Gilligan | David Benioff | Noah Hawley
Quel écrivain est l'auteur du roman Le Jeu de la dame, publié en 1983 ? | Walter Tevis | Stefan Zweig | Philip Roth | John Irving | Vladimir Nabokov
Contre quel champion soviétique Beth joue-t-elle à Moscou ? | Vasily Borgov | Garry Kasparov | Anatoli Karpov | Boris Spassky | Mikhaïl Tal
Quel nom porte le dragon de Rhaenyra dans House of the Dragon ? | Syrax | Drogon | Caraxès | Vhagar | Balerion
Combien d'années avant Daenerys se déroule environ House of the Dragon ? | Près de 200 ans | 20 ans | 50 ans | 500 ans | 1 000 ans
Dans quelle ville se déroule The Bear ? | Chicago | New York | Philadelphie | Detroit | Boston
Quel acteur joue Carmy dans The Bear ? | Jeremy Allen White | Ebon Moss-Bachrach | Paul Mescal | Jacob Elordi | Barry Keoghan
Quel auteur a écrit le roman dont est tiré Shōgun ? | James Clavell | Eiji Yoshikawa | Haruki Murakami | Yukio Mishima | Pearl Buck
Quel acteur joue le seigneur Toranaga dans Shōgun ? | Hiroyuki Sanada | Ken Watanabe | Tadanobu Asano | Takeshi Kitano | Toshirō Mifune
Quelle star joue avec Steve Martin et Martin Short dans Only Murders in the Building ? | Selena Gomez | Miley Cyrus | Ariana Grande | Demi Lovato | Taylor Swift
Quel acteur prête ses traits au Goule de la série Fallout ? | Walton Goggins | Kyle MacLachlan | Aaron Moten | Timothy Olyphant | Giancarlo Esposito
Quelle particularité de tournage ont les épisodes d'Adolescence ? | Ils sont filmés en un seul plan | Ils sont en noir et blanc | Ils sont muets | Ils sont filmés avec des téléphones | Ils durent une seule minute
Quel âge a Jamie, le garçon arrêté dans Adolescence ? | 13 ans | 10 ans | 15 ans | 16 ans | 17 ans
Quel acteur, ancien d'Urgences, est la vedette de The Pitt ? | Noah Wyle | George Clooney | Anthony Edwards | Eric La Salle | Goran Visnjic
Quel espion rebelle est le héros de la série Star Wars créée par Tony Gilroy ? | Cassian Andor | Din Djarin | Boba Fett | Poe Dameron | Kanan Jarrus
Quel acteur joue Jackson Lamb dans Slow Horses ? | Gary Oldman | Jack Lowden | Jonathan Pryce | Hugh Laurie | Colin Firth
Quel écrivain a imaginé le cycle Fondation, adapté en série en 2021 ? | Isaac Asimov | Frank Herbert | Arthur C. Clarke | Philip K. Dick | Ray Bradbury
Quel duo de cinéastes a créé la version française d'En thérapie ? | Éric Toledano et Olivier Nakache | Jean-Pierre et Luc Dardenne | Gustave Kervern et Benoît Delépine | Alexandre Astier et Louis Clichy | Dany Boon et Kad Merad
Dans quelle ville du Nord se déroule principalement HPI ? | Lille | Dunkerque | Amiens | Arras | Valenciennes
Quel acteur joue le commandant Karadec dans HPI ? | Mehdi Nebbou | Bruno Sanches | Tahar Rahim | Roschdy Zem | Reda Kateb
Dans Frieren, combien de temps a duré le voyage du groupe de héros pour vaincre le roi des démons ? | 10 ans | 1 an | 3 ans | 25 ans | 100 ans
Qui a créé Mon petit renne et en joue le héros ? | Richard Gadd | Rob Delaney | Daniel Radcliffe | James Acaster | Matt Lucas
Quel super-héros au costume égyptien est joué par Oscar Isaac ? | Moon Knight | Hawkeye | Daredevil | Ghost Rider | Blade
{Hôpital}{Montre}Quelle série médicale suit une seule garde, heure par heure ? | The Pitt | Severance | The Bear | Shōgun | Andor // Chaque épisode de la saison 1 raconte une heure de travail.
Quelle bête de ferme apparaît dans une salle secrète de l'entreprise de Severance ? | {Chèvre} | {Vache} | {Mouton} | {Cochon} | {Cheval}
{Renne}{Courrier}Quelle série Netflix raconte le harcèlement d'un barman par des milliers de messages ? | Mon petit renne | Adolescence | Maid | You | Le Jeu de la dame
{Escargot}{Cheval}Quelle série britannique d'espions ratés se cache derrière ce rébus ? | Slow Horses | The Night Manager | Black Doves | Bodyguard | Killing Eve
{Œil}{Croissant de lune}{Égypte}Quelle série Marvel se cache derrière ce rébus ? | Moon Knight | Loki | Hawkeye | Ms. Marvel | WandaVision
`;
window.QCM_IMAGES = {"Abeille": "abeille", "Accordéon": "accordeon", "Agriculteur": "agriculteur", "Aigle": "aigle", "Alambic": "alambic", "Allemagne": "allemagne", "Ananas": "ananas", "Appareil photo": "appareil-photo", "Araignée": "araignee", "Arc et flèche": "arc-et-fleche", "Argentine": "argentine", "Avion": "avion", "Bague": "bague", "Balai": "balai", "Balance": "balance", "Banque": "banque", "Basket": "basket", "Bateau": "bateau", "Billard": "billard", "Bière": "biere", "Bouclier": "bouclier", "Boule de cristal": "boule-de-cristal", "Bowling": "bowling", "Boîte": "boite", "Bras mécanique": "bras-mecanique", "Brocoli": "brocoli", "Bébé": "bebe", "Cactus": "cactus", "Cadeau": "cadeau", "Café": "cafe", "Calmar": "calmar", "Camion": "camion", "Canada": "canada", "Canard": "canard", "Casque militaire": "casque-militaire", "Casquette": "casquette", "Cercueil": "cercueil", "Cerf": "cerf", "Cerveau": "cerveau", "Champignon": "champignon", "Chapeau de cow-boy": "chapeau-de-cow-boy", "Chapeau de paille": "chapeau-de-paille", "Chat noir": "chat-noir", "Chat roux": "chat-roux", "Chauve-souris": "chauve-souris", "Cheval": "cheval", "Chien": "chien", "Chine": "chine", "Château": "chateau", "Chèvre": "chevre", "Cigarette": "cigarette", "Citron": "citron", "Clap de cinéma": "clap-de-cinema", "Clé": "cle", "Coccinelle": "coccinelle", "Cochon": "cochon", "Comète": "comete", "Corbeau": "corbeau", "Corée du Sud": "coree-du-sud", "Couronne": "couronne", "Courrier": "courrier", "Crabe": "crabe", "Criquet": "criquet", "Crocodile": "crocodile", "Croissant": "croissant", "Croissant de lune": "croissant-de-lune", "Crâne": "crane", "Cuisinier": "cuisinier", "Cuisinière": "cuisiniere", "Cygne": "cygne", "Danemark": "danemark", "Dent": "dent", "Diamant": "diamant", "Dinosaure": "dinosaure", "Disque": "disque", "Donut": "donut", "Dragon": "dragon", "Dé": "de", "Démon": "demon", "Désert": "desert", "Elfe": "elfe", "Enseignante": "enseignante", "Escargot": "escargot", "Espagne": "espagne", "Extraterrestre": "extraterrestre", "Fantôme": "fantome", "Fauteuil roulant": "fauteuil-roulant", "Flamant rose": "flamant-rose", "Fleur": "fleur", "Football": "football", "France": "france", "Fromage": "fromage", "Fusée": "fusee", "Gant de boxe": "gant-de-boxe", "Gaufre": "gaufre", "Glaçon": "glacon", "Golf": "golf", "Grèce": "grece", "Guitare": "guitare", "Gâteau": "gateau", "Hache": "hache", "Hamburger": "hamburger", "Haut-de-forme": "haut-de-forme", "Hibou": "hibou", "Homard": "homard", "Hélicoptère": "helicoptere", "Hôpital": "hopital", "Italie": "italie", "Japon": "japon", "Joker": "joker", "Journal": "journal", "Juge": "juge", "Lait": "lait", "Lapin": "lapin", "Licorne": "licorne", "Lion": "lion", "Livre": "livre", "Loup": "loup", "Loupe": "loupe", "Lunettes": "lunettes", "Lézard": "lezard", "Mammouth": "mammouth", "Manette": "manette", "Marteau": "marteau", "Masque": "masque", "Mexique": "mexique", "Micro": "micro", "Microbe": "microbe", "Moaï": "moai", "Montagne": "montagne", "Montre": "montre", "Mosquée": "mosquee", "Moto": "moto", "Mouche": "mouche", "Mouton": "mouton", "Médecin": "medecin", "Méduse": "meduse", "Norvège": "norvege", "Nuage": "nuage", "Nucléaire": "nucleaire", "Orange": "orange", "Oreille": "oreille", "Os": "os", "Ours brun": "ours-brun", "Ours en peluche": "ours-en-peluche", "Ovni": "ovni", "Papillon": "papillon", "Parapluie": "parapluie", "Pastèque": "pasteque", "Patin à glace": "patin-a-glace", "Pays-Bas": "pays-bas", "Perroquet": "perroquet", "Piano": "piano", "Pieuvre": "pieuvre", "Pinceau": "pinceau", "Pingouin": "pingouin", "Pirate": "pirate", "Pizza": "pizza", "Poisson bleu": "poisson-bleu", "Policier": "policier", "Policière": "policiere", "Pomme": "pomme", "Pompier": "pompier", "Portugal": "portugal", "Poulet": "poulet", "Pérou": "perou", "Renard": "renard", "Renne": "renne", "Requin": "requin", "Robot": "robot", "Rose": "rose", "Royaume-Uni": "royaume-uni", "Rugby": "rugby", "Sanglier": "sanglier", "Saxophone": "saxophone", "Scarabée": "scarabee", "Serpent": "serpent", "Singe": "singe", "Sirène": "sirene", "Skateboard": "skateboard", "Soleil": "soleil", "Souris": "souris", "Spaghettis": "spaghettis", "Statue de la Liberté": "statue-de-la-liberte", "Stylo": "stylo", "Stéthoscope": "stethoscope", "Sushi": "sushi", "Suède": "suede", "Taco": "taco", "Tambour": "tambour", "Taureau": "taureau", "Temple japonais": "temple-japonais", "Tennis": "tennis", "Thaïlande": "thailande", "Thé": "the", "Tigre": "tigre", "Tornade": "tornade", "Tortue": "tortue", "Train": "train", "Trident": "trident", "Trompette": "trompette", "Usine": "usine", "Vache": "vache", "Vague": "vague", "Vampire": "vampire", "Vietnam": "vietnam", "Ville": "ville", "Vin": "vin", "Violon": "violon", "Voiture": "voiture", "Voiture de police": "voiture-de-police", "Voiture de sport": "voiture-de-sport", "Volcan": "volcan", "Volley": "volley", "Vélo": "velo", "Zombie": "zombie", "Échecs": "echecs", "Éclair": "eclair", "École": "ecole", "Égypte": "egypte", "Éléphant": "elephant", "Épées": "epees", "États-Unis": "etats-unis", "Étoile": "etoile", "Île déserte": "ile-deserte", "Œil": "oeil", "Œuf": "oeuf"};

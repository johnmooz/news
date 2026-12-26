/* Quiz Disney : la banque de questions (facile à compléter).
   Une ligne = une question :  Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul.
   {Pomme} = une image de la liste QCM_IMAGES (tout en bas). Elle marche dans la question comme dans les réponses.
   == décennie niveau : a70 (avant 1980), a80, a90, a00, a10 ou a20 (depuis 2020) ; 1 facile, 2 moyen, 3 difficile.
   Un film est rangé selon l'année de sa première sortie au cinéma. */
window.QCM_TEXTE = `
== a70 1
Combien de nains vivent avec Blanche-Neige ? | 7 | 5 | 6 | 8 | 12
Quel fruit empoisonné Blanche-Neige croque-t-elle ? | {Pomme} | {Raisin} | {Banane} | {Fraise} | {Citron}
En quoi est fabriqué Pinocchio ? | En bois | En tissu | En métal | En porcelaine | En paille
Que se passe-t-il quand Pinocchio ment ? | Son nez s'allonge | Ses oreilles rougissent | Il rétrécit | Il devient muet | Ses cheveux tombent
Quel animal est Dumbo ? | {Éléphant} | {Hippopotame} | {Rhinocéros} | {Souris} | {Girafe}
Grâce à quoi Dumbo peut-il voler ? | Ses grandes oreilles | Une cape | Sa trompe | Un tapis magique | De la poudre de fée
Quel animal est Panpan, l'ami de Bambi ? | {Lapin} | {Écureuil} | {Renard} | {Hibou} | {Raton laveur}
Que perd Cendrillon en quittant le bal ? | {Escarpin} | {Bague} | {Couronne} | {Montre} | {Parapluie}
Quel légume la bonne fée change-t-elle en carrosse pour Cendrillon ? | {Citrouille} | {Carotte} | {Brocoli} | {Aubergine} | {Champignon}
À quelle heure Cendrillon doit-elle quitter le bal ? | Minuit | 10 heures du soir | 1 heure du matin | Midi | 6 heures du matin
Quel animal pressé Alice suit-elle dans le terrier ? | {Lapin} | {Chat noir} | {Souris} | {Renard} | {Hérisson} // Le Lapin Blanc est toujours en retard.
Comment s'appelle la petite fée de Peter Pan ? | Clochette | Mélusine | Pâquerette | Wendy | Marraine
Où vit Peter Pan ? | Au Pays imaginaire | Au Pays des merveilles | Dans la forêt de Sherwood | À Agrabah | Dans la jungle
Quel animal poursuit sans cesse le capitaine Crochet ? | {Crocodile} | {Requin} | {Pieuvre} | {Serpent} | {Perroquet} // On l'entend venir : il a avalé un réveil.
Quel plat Belle et Clochard partagent-ils ? | {Spaghettis} | {Pizza} | {Hamburger} | {Sushi} | {Viande à l'os}
Combien de dalmatiens y a-t-il dans le titre du film ? | 101 | 99 | 100 | 102 | 110
Quelle méchante veut voler les chiots dalmatiens ? | Cruella d'Enfer | Maléfique | Ursula | Lady Trémaine | Madame Mim
Quels animaux ont élevé Mowgli ? | {Loup} | {Singe} | {Éléphant} | {Tigre} | {Ours brun}
Quel animal est Baloo ? | {Ours brun} | {Gorille} | {Tigre} | {Éléphant} | {Loup}
Quel animal est Robin des Bois dans le dessin animé Disney ? | {Renard} | {Loup} | {Lion} | {Blaireau} | {Cerf}
Dans quelle ville vivent les Aristochats ? | Paris | Londres | Rome | New York | Vienne
Quelle est la gourmandise préférée de Winnie l'ourson ? | {Pot de miel} | {Cookie} | {Carotte} | {Fromage} | {Poisson bleu}
Sur quoi la princesse Aurore se pique-t-elle le doigt ? | Le fuseau d'un rouet | L'épine d'une rose | Une aiguille à tricoter | Une flèche | Un clou
{Lapin}{Montre}{Haut-de-forme}Quel film se cache derrière ces images ? | Alice au pays des merveilles | Peter Pan | Merlin l'Enchanteur | Les Aristochats | Bambi
{Citrouille}{Horloge}{Escarpin}Quel film se cache derrière ces images ? | Cendrillon | Blanche-Neige | La Belle au bois dormant | Alice au pays des merveilles | Merlin l'Enchanteur
Quel animal est Tigrou, l'ami de Winnie ? | {Tigre} | {Lion} | {Kangourou} | {Chat roux} | {Renard}
Dans quel film une reine jalouse interroge-t-elle son miroir magique ? | Blanche-Neige et les Sept Nains | Cendrillon | La Belle au bois dormant | Alice au pays des merveilles | Merlin l'Enchanteur

== a70 2
Comment s'appelle le criquet qui sert de conscience à Pinocchio ? | Jiminy Cricket | Timothée | Archimède | Figaro | Gédéon
Quel animal avale Geppetto et son bateau ? | {Baleine} | {Requin} | {Pieuvre} | {Crocodile} | {Dragon} // La baleine s'appelle Monstro.
En quel animal les garçons désobéissants se transforment-ils dans Pinocchio ? | En ânes | En cochons | En singes | En grenouilles | En moutons
Quel nain ne parle jamais ? | Simplet | Timide | Dormeur | Atchoum | Prof
Lequel de ces noms n'est pas celui d'un nain de Blanche-Neige ? | Rêveur | Joyeux | Atchoum | Timide | Prof
Comment s'appelle la souris amie de Dumbo ? | Timothée | Gus | Jaq | Roquefort | Bernard
Quel animal est Fleur, l'ami de Bambi ? | Une mouffette | Un blaireau | Une belette | Un hérisson | Une taupe
Comment s'appelle le chat de la belle-mère de Cendrillon ? | Lucifer | Figaro | Dinah | Félix | Berlioz
Comment s'appellent les deux souris les plus proches de Cendrillon ? | Jaq et Gus | Bernard et Bianca | Tic et Tac | Si et Am | Pim et Pam
Quels oiseaux servent de maillets de croquet à la Reine de Cœur ? | {Flamant rose} | {Paon} | {Perroquet} | {Cygne} | {Hibou}
Quels animaux servent de boules de croquet dans Alice ? | {Hérisson} | {Souris} | {Lapin} | {Tortue} | {Escargot}
Que fête-t-on chez le Chapelier Toqué ? | Un non-anniversaire | Un mariage | Noël | Une victoire au croquet | Le printemps
Quel animal garde les enfants Darling dans Peter Pan ? | {Chien} | {Chat roux} | {Perroquet} | {Ours brun} | {Lapin} // C'est la chienne Nana.
Comment s'appelle le fidèle second du capitaine Crochet ? | Monsieur Mouche | Monsieur Smith | Horace | Edgar | Gédéon
Quelle est la race de Lady, l'héroïne de La Belle et le Clochard ? | Un cocker | Un caniche | Un setter | Un teckel | Un épagneul breton
Comment s'appellent les trois bonnes fées de La Belle au bois dormant ? | Flora, Pâquerette et Pimprenelle | Flora, Violette et Marguerite | Rose, Lila et Iris | Pervenche, Capucine et Flora | Clochette, Ondine et Noa
En quel animal Maléfique se transforme-t-elle pour combattre le prince ? | {Dragon} | {Serpent} | {Araignée} | {Loup} | {Corbeau}
Quel est le métier de Roger, le maître de Pongo ? | Musicien | Dentiste | Vétérinaire | Peintre | Policier
Quel animal est Archimède, le compagnon de Merlin ? | {Hibou} | {Corbeau} | {Chat noir} | {Écureuil} | {Aigle}
Quel animal est Shere Khan ? | {Tigre} | {Lion} | {Serpent} | {Léopard} | {Singe}
Quel animal est Kaa, l'hypnotiseur du Livre de la jungle ? | {Serpent} | {Singe} | {Tigre} | {Lézard} | {Paon}
Comment s'appellent les trois chatons de Duchesse ? | Marie, Toulouse et Berlioz | Marie, Mozart et Lautrec | Rose, Toulouse et Chopin | Léa, Napoléon et Berlioz | Marie, Paris et Verdi
Quel est le métier d'Edgar dans Les Aristochats ? | Majordome | Cuisinier | Notaire | Facteur | Policier
Quel animal est le prince Jean dans Robin des Bois ? | {Lion} | {Loup} | {Renard} | {Tigre} | {Serpent} // Un lion qui suce encore son pouce !
{Chien}{Chien}{Spaghettis}Quel film se cache derrière ces images ? | La Belle et le Clochard | Les 101 Dalmatiens | Les Aristochats | Dumbo | Robin des Bois
{Balai}{Seau}{Étoile}Dans quel film Mickey, apprenti sorcier, est-il débordé par ses balais ? | Fantasia | Merlin l'Enchanteur | Steamboat Willie | Mélodie du Sud | Cendrillon
Qui perd régulièrement sa queue dans Winnie l'ourson ? | Bourriquet | Tigrou | Porcinet | Petit Gourou | Coco Lapin

== a70 3
En quelle année sort Blanche-Neige et les Sept Nains, premier long métrage animé de Disney ? | 1937 | 1928 | 1932 | 1942 | 1950
En quelle année Mickey apparaît-il dans Steamboat Willie ? | 1928 | 1919 | 1923 | 1933 | 1937
Quel compositeur a écrit la musique de L'Apprenti sorcier, reprise dans Fantasia ? | Paul Dukas | Maurice Ravel | Claude Debussy | Camille Saint-Saëns | Erik Satie
Quel chef d'orchestre dirige la musique de Fantasia ? | Leopold Stokowski | Arturo Toscanini | Herbert von Karajan | Leonard Bernstein | George Gershwin
Quel compositeur a inspiré la musique de La Belle au bois dormant ? | Tchaïkovski | Mozart | Beethoven | Vivaldi | Chopin // Elle vient de son ballet, créé en 1890.
Quel écrivain italien a créé Pinocchio ? | Carlo Collodi | Italo Calvino | Gianni Rodari | Dante Alighieri | Umberto Eco
De quel pays était l'auteur du roman Bambi, Felix Salten ? | {Autriche} | {Suisse} | {Norvège} | {Pologne} | {Royaume-Uni}
Quel écrivain a créé Le Livre de la jungle ? | Rudyard Kipling | Lewis Carroll | J. M. Barrie | Jack London | Robert Louis Stevenson
Qui a écrit le roman d'origine des 101 Dalmatiens ? | Dodie Smith | Beatrix Potter | Enid Blyton | Roald Dahl | Margery Sharp
Combien de chiots Perdita met-elle au monde ? | 15 | 7 | 9 | 12 | 20
Comment s'appellent les deux voleurs employés par Cruella ? | Horace et Jasper | Horace et Edgar | Jasper et Félix | Bill et John | Néron et Brutus
En quoi Merlin se change-t-il pour vaincre Madame Mim lors du duel ? | En microbe | En dragon | En puce | En éléphant | En phénix
Comment Merlin et sa famille d'accueil appellent-ils le jeune Arthur ? | Moustique | Gringalet | Haricot | Criquet | Puceron
Comment s'appellent les deux chats siamois de La Belle et le Clochard ? | Si et Am | Ping et Pong | Si et Do | Yin et Yang | Mao et Miao
Comment s'appelle le cheval du prince Philippe ? | Samson | Philibert | Maximus | Major | Pégase
Quel oiseau est Diablo, l'espion de Maléfique ? | {Corbeau} | {Hibou} | {Aigle} | {Perroquet} | {Paon}
Quel est le dernier dessin animé produit sous la direction de Walt Disney ? | Le Livre de la jungle | Merlin l'Enchanteur | Les Aristochats | Les 101 Dalmatiens | Robin des Bois // Walt Disney est mort en 1966, un an avant la sortie du film.
Qui a écrit la chanson « Il en faut peu pour être heureux » du Livre de la jungle ? | Terry Gilkyson | Les frères Sherman | Alan Menken | Randy Newman | Phil Collins // Les autres chansons du film sont des frères Sherman.
Quel animal est Roquefort, l'ami des Aristochats ? | {Souris} | {Chien} | {Cheval} | {Oie} | {Hérisson}
Comment s'appellent les deux chiens qui poursuivent Edgar à la campagne ? | Napoléon et Lafayette | Brutus et Néron | Rox et Rouky | César et Jock | Pataud et Médor
Quel animal est frère Tuck dans Robin des Bois ? | {Blaireau} | {Ours brun} | {Sanglier} | {Lapin} | {Tortue}
Quel animal est le shérif de Nottingham ? | {Loup} | {Renard} | {Lion} | {Rhinocéros} | {Aigle}
Quel trésor Madame Médusa cherche-t-elle dans Bernard et Bianca ? | {Diamant} | {Couronne} | {Clé} | {Bague} | {Pièce de monnaie} // C'est l'Œil du Diable, caché dans une grotte de pirates.
Dans quel bâtiment se réunit SOS Société dans Bernard et Bianca ? | Le siège de l'ONU | La statue de la Liberté | Big Ben | La tour Eiffel | L'Empire State Building
Quel oiseau est Orville, le « pilote » de Bernard et Bianca ? | Un albatros | Un pélican | Une cigogne | Une mouette | Un canard
Qu'a de particulier l'Oscar d'honneur remis à Walt Disney pour Blanche-Neige ? | Une grande statuette et sept petites | Une statuette en verre | Une statuette en forme de pomme | Une statuette en bois | Sept statuettes identiques

== a80 1
De quelle couleur sont les cheveux d'Ariel, la petite sirène ? | Rouges | Blonds | Noirs | Bleus | Bruns
Quel animal est Sébastien dans La Petite Sirène ? | {Crabe} | {Pieuvre} | {Poisson bleu} | {Crevette} | {Tortue}
Comment s'appelle le poisson jaune et bleu ami d'Ariel ? | Polochon | Nemo | Cléo | Sébastien | Eurêka
Que donne Ariel à la sorcière pour avoir des jambes ? | Sa voix | Ses cheveux | Sa couronne | Ses souvenirs | Ses yeux
Comment s'appelle la sorcière de La Petite Sirène ? | Ursula | Maléfique | Cruella | Médusa | Miss Tick
Comment s'appelle le prince dont Ariel tombe amoureuse ? | Éric | Philippe | Henri | Louis | Hans
Où vit Ariel avant de rencontrer le prince ? | Au fond de la mer | Dans une forêt | Dans un volcan | Sur un nuage | Dans un désert
Quel objet magique tient le roi Triton ? | {Trident} | {Baguette magique} | {Épées} | {Arc et flèche} | {Marteau}
Quel animal est Rox dans Rox et Rouky ? | {Renard} | {Chien} | {Loup} | {Ours brun} | {Raton laveur}
Quel animal est Rouky dans Rox et Rouky ? | {Chien} | {Renard} | {Loup} | {Lapin} | {Chat roux}
Quel animal est Basil, le détective privé ? | {Souris} | {Chat noir} | {Chien} | {Lapin} | {Renard}
Quel animal est Oliver dans Oliver et Compagnie ? | {Chat roux} | {Chien} | {Souris} | {Renard} | {Lapin}
Dans quelle ville se passe Oliver et Compagnie ? | New York | Londres | Paris | Chicago | San Francisco
De quoi le coffre géant de Picsou est-il rempli ? | {Pièce de monnaie} | {Diamant} | {Fromage} | {Livre} | {Œuf}
Comment s'appellent les trois neveux de Donald ? | Riri, Fifi et Loulou | Riri, Zizi et Lulu | Tic, Tac et Toc | Toto, Lili et Loulou | Rapi, Tapi et Toupi
Quel genre d'animal est Picsou ? | {Canard} | {Oie} | {Coq} | {Hibou} | {Perroquet}
Quel animal est Roger Rabbit ? | {Lapin} | {Souris} | {Renard} | {Écureuil} | {Chat noir}
Quels animaux sont Tic et Tac ? | Des tamias | Des souris | Des lapins | Des loutres | Des castors // Le tamia est un petit cousin rayé de l'écureuil.
{Crabe}{Vague}{Trident}Quel film se cache derrière ces images ? | La Petite Sirène | Basil, détective privé | Taram et le Chaudron magique | Oliver et Compagnie | Rox et Rouky
{Renard}{Chien}{Cœur rouge}Quel film se cache derrière ces images ? | Rox et Rouky | Oliver et Compagnie | Basil, détective privé | La Petite Sirène | Taram et le Chaudron magique
{Souris}{Loupe}{Parapluie}Quel film se cache derrière ces images ? | Basil, détective privé | Oliver et Compagnie | Rox et Rouky | La Petite Sirène | Le Noël de Mickey
Que fait le jus magique des Gummi quand ils le boivent ? | Il les fait rebondir | Il les rend invisibles | Il les fait parler | Il les endort | Il les fait grandir
Quel objet magique donne son nom au film de 1985 avec Taram ? | Un chaudron | Un miroir | Un anneau | Une lampe | Un grimoire
Qui joue le rôle du pauvre employé Bob Cratchit dans Le Noël de Mickey ? | Mickey | Donald | Dingo | Picsou | Pluto
Qui joue le vieil avare dans Le Noël de Mickey ? | Picsou | Donald | Dingo | Pat Hibulaire | Géo Trouvetou
Que collectionne Ariel dans sa grotte secrète ? | Des objets des humains | Des perles noires | Des étoiles de mer | Des dents de requin | Des algues rares

== a80 2
Combien de temps Ariel a-t-elle pour obtenir un baiser du prince ? | 3 jours | 1 jour | 7 jours | Un mois | Une nuit
Avec quel objet Ariel se coiffe-t-elle à la table du prince ? | {Fourchette} | {Pinceau} | {Épées} | {Plume} | {Clé}
Quel animal est Eurêka, l'« expert en humains » d'Ariel ? | Une mouette | Un pélican | Un crabe | Une loutre | Un dauphin
Quels animaux espionnent Ariel pour le compte d'Ursula ? | Deux murènes | Deux requins | Deux crabes | Deux raies | Deux méduses
Quelle créature inspire le bas du corps d'Ursula ? | {Pieuvre} | {Requin} | {Serpent} | {Méduse} | {Crabe}
Quel animal est Max, le compagnon du prince Éric ? | {Chien} | {Cheval} | {Perroquet} | {Chat roux} | {Singe}
Qui est l'ennemi juré de Basil ? | Le professeur Ratigan | Le professeur Moriarty | Le docteur Dawson | Sykes | Amos Slade
Comment s'appelle la petite souris qui demande l'aide de Basil pour retrouver son père ? | Olivia | Penny | Jenny | Bianca | Sophie
Quel animal est Fidget, le complice à la jambe de bois de Ratigan ? | {Chauve-souris} | {Rat} | {Chat noir} | {Lézard} | {Corbeau}
Dans quelle ville se passe Basil, détective privé ? | Londres | Paris | New York | Dublin | Édimbourg
Dans quel monument se termine le combat de Basil et Ratigan ? | Big Ben | La tour Eiffel | Tower Bridge | Le palais de Buckingham | La statue de la Liberté
Quel est le métier d'Amos Slade dans Rox et Rouky ? | Chasseur | Fermier | Bûcheron | Facteur | Pêcheur
Quel animal est Big Mama dans Rox et Rouky ? | {Hibou} | {Ours brun} | {Vache} | {Tortue} | {Oie}
Quel animal attaque Amos Slade à la fin de Rox et Rouky ? | {Ours brun} | {Loup} | {Sanglier} | {Serpent} | {Cerf}
Comment s'appelle le chien débrouillard qui guide Oliver dans la ville ? | Roublard | Clochard | Rouky | Pongo | Volt
Quelle est la race de Tito dans Oliver et Compagnie ? | Un chihuahua | Un caniche | Un bouledogue | Un teckel | Un doberman
Quelle est la race de la très chic Georgette ? | Un caniche | Un chihuahua | Un cocker | Un lévrier | Un dalmatien
Quel animal est Tirelire dans Taram et le Chaudron magique ? | {Cochon} | {Chien} | {Cheval} | {Oie} | {Chèvre} // Ce cochon peut montrer l'avenir.
Quel est le nom de la petite créature poilue et gourmande qui suit Taram ? | Gurki | Gizmo | Stitch | Fidget | Morph
Quel engin Flagada Jones pilote-t-il pour Picsou ? | {Avion} | {Voiture de course} | {Locomotive} | {Voilier} | {Scooter} // C'est le champion des atterrissages ratés.
Quels bandits veulent voler l'or de Picsou ? | Les Rapetou | Les Dalton | Les Gummi | Les Rangers du risque | Les Barbares
Quel objet porte-bonheur Miss Tick veut-elle voler à Picsou ? | Son sou fétiche | Sa canne | Son chapeau | Ses lunettes | Sa montre
Quel aliment rend Jack complètement fou dans Les Rangers du risque ? | {Fromage} | {Pizza} | {Cookie} | {Pomme} | {Pancakes}
Quel est le talent de Gadget dans Les Rangers du risque ? | {Clé à molette} | {Guitare} | {Pinceau} | {Balai} | {Stéthoscope} // Gadget est une inventrice de génie.
Qui est la femme de Roger Rabbit ? | Jessica | Betty | Daisy | Minnie | Lola
Quel est le métier d'Eddie Valiant dans Qui veut la peau de Roger Rabbit ? | Détective privé | Policier | Avocat | Cascadeur | Journaliste

== a80 3
En quelle année sort La Petite Sirène aux États-Unis ? | 1989 | 1985 | 1986 | 1987 | 1988
En quelle année sort Taram et le Chaudron magique ? | 1985 | 1981 | 1983 | 1987 | 1989
En quelle année sort Rox et Rouky aux États-Unis ? | 1981 | 1983 | 1985 | 1986 | 1988
Quel auteur a écrit le conte d'origine de La Petite Sirène ? | Hans Christian Andersen | Charles Perrault | Les frères Grimm | Jean de La Fontaine | Madame d'Aulnoy
De quel pays était l'auteur du conte La Petite Sirène ? | {Danemark} | {Norvège} | {Allemagne} | {Royaume-Uni} | {France}
Quel compositeur signe la musique de La Petite Sirène ? | Alan Menken | Hans Zimmer | Elton John | Phil Collins | Danny Elfman
Quelle chanson de La Petite Sirène a reçu l'Oscar ? | Sous l'océan | Partir là-bas | Embrasse-la | Pauvres âmes en perdition | Les Poissons
Combien de filles le roi Triton a-t-il en tout ? | 7 | 3 | 5 | 9 | 12
Quel prénom prend Ursula déguisée en humaine ? | Vanessa | Morgane | Isabelle | Victoria | Mélissa
Dans quel objet Ursula enferme-t-elle la voix d'Ariel ? | {Coquillage} | {Bague} | {Amphore} | {Boule de cristal} | {Fiole}
Quel roman a inspiré Oliver et Compagnie ? | Oliver Twist | David Copperfield | Tom Sawyer | Sans famille | Les Misérables
Quel chanteur prête sa voix à Roublard dans la version originale d'Oliver et Compagnie ? | Billy Joel | Elton John | Phil Collins | Sting | Bruce Springsteen
Comment s'appelle l'homme sans pitié à qui Fagin doit de l'argent ? | Sykes | Slade | Ratigan | Clayton | Edgar
Quelle est la race des deux chiens de Sykes ? | Des dobermans | Des bergers allemands | Des rottweilers | Des bouledogues | Des dogues allemands
Quel animal est Félicia, l'arme secrète de Ratigan ? | Une grosse chatte | Un serpent | Un bouledogue | Un hibou | Un crocodile
Quel acteur prête sa voix à Ratigan dans la version originale ? | Vincent Price | Christopher Lee | Jeremy Irons | Orson Welles | Peter Cushing
Au-dessus du logis de Basil vit un célèbre humain. Lequel ? | Sherlock Holmes | Jack l'Éventreur | Charles Dickens | Oliver Twist | James Bond
De quels livres Taram et le Chaudron magique est-il tiré ? | Les Chroniques de Prydain | Les Chroniques de Narnia | Le Seigneur des anneaux | Les Contes de Terremer | La Légende du roi Arthur // Une série de romans de Lloyd Alexander.
Que veut créer le Seigneur des Ténèbres avec le chaudron magique ? | Une armée de morts-vivants | Une potion d'amour | De l'or | Un dragon | Un hiver éternel
Qui joue le fantôme de Jacob Marley dans Le Noël de Mickey ? | Dingo | Donald | Mickey | Jiminy Cricket | Pat Hibulaire
Qui joue l'esprit des Noëls passés dans Le Noël de Mickey ? | Jiminy Cricket | Dingo | Donald | La fée Clochette | Pluto
Quel produit peut dissoudre les Toons dans Roger Rabbit ? | La trempette | L'eau bénite | Le vinaigre | L'encre noire | Le savon
Qui réalise Qui veut la peau de Roger Rabbit ? | Robert Zemeckis | Steven Spielberg | Tim Burton | Joe Dante | George Lucas
Quel objet est le héros de Luxo Jr., court métrage de Pixar en 1986 ? | Une lampe de bureau | Un réveil | Un grille-pain | Un téléphone | Un ballon
Quel court métrage de Pixar gagne un Oscar en 1989 ? | Tin Toy | Luxo Jr. | Le Rêve de Rouge | Knick Knack | Geri's Game // C'est le premier film en images de synthèse à recevoir un Oscar.
Pourquoi Donald confie-t-il ses neveux à Picsou au début de La Bande à Picsou ? | Il s'engage dans la marine | Il part en prison | Il se marie | Il devient acteur | Il déménage à Paris
Quel est le premier long métrage animé Disney à utiliser des images de synthèse ? | Taram et le Chaudron magique | Rox et Rouky | La Petite Sirène | Oliver et Compagnie | Basil, détective privé // Pour quelques objets, comme une barque et le chaudron.

Quelle arme magique Taram trouve-t-il dans le château du Seigneur des Ténèbres ? | {Épées} | {Arc et flèche} | {Hache} | {Bouclier} | {Trident}
De quel instrument Basil joue-t-il pour réfléchir ? | {Violon} | {Piano} | {Trompette} | {Guitare} | {Saxophone} // Exactement comme Sherlock Holmes.
Quel objet rappelle le métier du père d'Olivia dans Basil, détective privé ? | {Ours en peluche} | {Pizza} | {Stéthoscope} | {Appareil photo} | {Extincteur} // Il fabrique des jouets.

== a90 1
Quel animal est Simba ? | {Lion} | {Tigre} | {Léopard} | {Singe} | {Ours brun}
Comment s'appelle le père de Simba ? | Mufasa | Scar | Zazu | Rafiki | Pumbaa
Qui est l'oncle jaloux de Simba ? | Scar | Mufasa | Timon | Banzaï | Zazu
Que signifie « Hakuna Matata » ? | Pas de soucis | Bonne nuit | Vive le roi | Merci beaucoup | Au revoir
Combien de vœux le Génie accorde-t-il à Aladdin ? | 3 | 1 | 5 | 7 | 10
Dans quel objet vit le Génie d'Aladdin ? | Une lampe | Un coffre | Une bouteille de verre | Un miroir | Une théière
Quel animal est Abu, l'ami d'Aladdin ? | {Singe} | {Tigre} | {Perroquet} | {Chameau} | {Serpent}
Sur quoi Aladdin et Jasmine s'envolent-ils ? | Un tapis | Un balai | Un dragon | Un cheval ailé | Un nuage
Quelle fleur magique perd ses pétales dans La Belle et la Bête ? | {Rose} | {Tournesol} | {Tulipe} | {Hibiscus} | {Fleur de cerisier}
Quel objet est Lumière, dans La Belle et la Bête ? | {Bougie} | {Horloge} | {Théière} | {Ampoule} | {Balai}
Quel objet est Madame Samovar ? | {Théière} | {Bougie} | {Horloge} | {Tasse} | {Balai}
Quel chasseur prétentieux veut épouser Belle ? | Gaston | Lefou | Clayton | Éric | Philippe
Dans quel pays se passe Mulan ? | {Chine} | {Japon} | {Corée du Sud} | {Népal} | {Inde}
Comment s'appelle le petit dragon de Mulan ? | Mushu | Pascal | Elliott | Sisu | Cri-Kee
Pourquoi Mulan se déguise-t-elle en homme ? | Pour remplacer son père à l'armée | Pour aller au bal | Pour voler un trésor | Pour devenir empereur | Pour fuir un mariage
Quels animaux ont élevé Tarzan ? | {Gorille} | {Loup} | {Éléphant} | {Lion} | {Ours brun}
Comment s'appelle l'amoureuse de Tarzan ? | Jane | Wendy | Belle | Alice | Mégara
Quel jouet est Buzz l'Éclair ? | Un ranger de l'espace | Un cow-boy | Un dinosaure | Un soldat vert | Un robot-chien
Quel est le métier de Woody dans Toy Story ? | Shérif | Pirate | Pompier | Astronaute | Chevalier
Comment s'appelle le garçon à qui appartiennent Woody et Buzz ? | Andy | Sid | Al | Max | Cody
Quel animal est Rex, le jouet peureux de Toy Story ? | {Tyrannosaure} | {Crocodile} | {Lézard} | {Dragon} | {Diplodocus}
Quel monument habite Quasimodo ? | Notre-Dame de Paris | La tour Eiffel | Le Louvre | Le château de Versailles | Le Mont-Saint-Michel
Qui est le père d'Hercule ? | Zeus | Hadès | Poséidon | Apollon | Philoctète
{Chapeau de cow-boy}{Fusée}{Tyrannosaure}Quel film se cache derrière ces images ? | Toy Story | 1001 pattes | Dingo et Max | Hercule | Mulan
{Lion}{Couronne}{Soleil}Quel film se cache derrière ces images ? | Le Roi lion | Aladdin | Tarzan | Hercule | Pocahontas
{Rose}{Théière}{Bougie}Quel film se cache derrière ces images ? | La Belle et la Bête | Aladdin | Mulan | Pocahontas | Le Bossu de Notre-Dame
Quels insectes sont les héros de 1001 pattes ? | {Fourmi} | {Abeille} | {Coccinelle} | {Scarabée} | {Papillon}

== a90 2
Quel animal est Timon dans Le Roi lion ? | Un suricate | Une belette | Un singe | Un furet | Un écureuil
Quel animal est Pumbaa ? | Un phacochère | Un rhinocéros | Un hippopotame | Un tapir | Un buffle
Comment s'appelle le sage singe du Roi lion ? | Rafiki | Zazu | Louie | Abu | Kerchak
De quels animaux Scar fait-il ses complices ? | Des hyènes | Des vautours | Des chacals | Des crocodiles | Des léopards
Comment s'appelle la lionne amie d'enfance de Simba ? | Nala | Kiara | Sarabi | Shenzi | Kala
Quel animal est Iago, le complice de Jafar ? | {Perroquet} | {Singe} | {Serpent} | {Chat noir} | {Scorpion}
Quel animal est Rajah, le compagnon de Jasmine ? | {Tigre} | {Lion} | {Singe} | {Éléphant} | {Cheval}
En quel animal géant Jafar se change-t-il pour combattre Aladdin ? | {Serpent} | {Scorpion} | {Dragon} | {Araignée} | {Crocodile}
Sous quel nom Aladdin se présente-t-il à Jasmine au palais ? | Prince Ali | Prince Omar | Prince Karim | Prince Achmed | Prince Naveen
Comment s'appelle l'horloge de La Belle et la Bête en français ? | Big Ben | Tic-Tac | Cadran | Coucou | Balancier
Comment s'appelle le père de Belle ? | Maurice | Gaston | Marcel | Philibert | Gustave
Quel animal est Meeko, l'ami de Pocahontas ? | {Raton laveur} | {Écureuil} | {Renard} | {Loutre} | {Blaireau}
Quel arbre parlant conseille Pocahontas ? | Grand-mère Feuillage | Mamie Racine | Vieux Chêne | Dame Écorce | Tante Branche
Quel prénom Mulan choisit-elle à l'armée ? | Ping | Shang | Ling | Yao | Chen
Quel insecte porte-bonheur accompagne Mulan ? | {Criquet} | {Coccinelle} | {Papillon} | {Abeille} | {Scarabée}
Qui est le dieu des Enfers dans Hercule ? | Hadès | Zeus | Arès | Hermès | Titan
Comment s'appellent les deux petits démons au service d'Hadès ? | Peine et Panique | Peur et Colère | Tic et Tac | Rage et Panique | Horreur et Frayeur
Quel est le cheval ailé d'Hercule ? | Pégase | Philibert | Khan | Samson | Pile-Poil
Quel juge cruel élève Quasimodo ? | Frollo | Ratcliffe | Clayton | Clopin | Phoebus
Quel animal est Djali, le compagnon d'Esméralda ? | {Chèvre} | {Chat noir} | {Chien} | {Cheval} | {Singe}
Quel voisin d'Andy torture ses jouets ? | Sid | Al | Scott | Max | Bob
Comment s'appelle la cow-girl de Toy Story 2 ? | Jessie | Bonnie | Annie | Dolly | Molly
Quels insectes rackettent les fourmis de 1001 pattes ? | {Criquet} | {Scarabée} | {Abeille} | {Araignée} | {Mouche} // Ce sont des sauterelles.
Quel animal est Tantor, l'ami de Tarzan ? | {Éléphant} | {Gorille} | {Rhinocéros} | {Hippopotame} | {Léopard}
Comment s'appelle le héros squelette de L'Étrange Noël de monsieur Jack ? | Jack Skellington | Jack Frost | Victor Van Dort | Jack Sparrow | Oogie Boogie
De qui Max est-il le fils dans Dingo et Max ? | Dingo | Donald | Mickey | Pat Hibulaire | Picsou
Dans quel pays se passe la deuxième aventure de Bernard et Bianca ? | {Australie} | {États-Unis} | {Canada} | {Brésil} | {Inde}

== a90 3
En quelle année sort Le Roi lion ? | 1994 | 1991 | 1992 | 1995 | 1997
En quelle année sort le premier Toy Story ? | 1995 | 1993 | 1994 | 1997 | 1998
En quelle année sort Mulan ? | 1998 | 1994 | 1995 | 1996 | 1997
Quelle pièce de Shakespeare rappelle l'histoire du Roi lion ? | Hamlet | Roméo et Juliette | Macbeth | Othello | La Tempête
Quel chanteur a composé les chansons du Roi lion ? | Elton John | Phil Collins | Sting | Michael Jackson | George Michael
Qui a composé la musique orchestrale du Roi lion ? | Hans Zimmer | Alan Menken | John Williams | Danny Elfman | Randy Newman
Quel acteur français prête sa voix à Mufasa en 1994 ? | Jean Reno | Gérard Depardieu | Richard Bohringer | Alain Delon | Jean Rochefort
Quel oiseau est Zazu ? | Un calao | Un toucan | Un perroquet | Un héron | Un martin-pêcheur
Comment s'appelle la mère de Simba ? | Sarabi | Nala | Sarafina | Shenzi | Kiara
Quel acteur prête sa voix au Génie dans la version originale d'Aladdin ? | Robin Williams | Jim Carrey | Eddie Murphy | Billy Crystal | Steve Martin
Pendant combien d'années le Génie est-il resté enfermé dans la lampe ? | 10 000 ans | 100 ans | 1 000 ans | 5 000 ans | 100 000 ans
Quel record La Belle et la Bête établit-elle aux Oscars ? | Premier film d'animation nommé meilleur film | Premier film d'animation à gagner 11 Oscars | Premier Oscar du meilleur film d'animation | Premier film d'animation récompensé | Film le plus long de la cérémonie
Comment s'appelle le cheval de Belle et de son père ? | Philibert | Samson | Maximus | Khan | Major
Avant quel anniversaire du prince le sort de la Bête doit-il être brisé ? | 21 ans | 16 ans | 18 ans | 25 ans | 30 ans
Quelle race de chien est Percy, le compagnon de Ratcliffe dans Pocahontas ? | Un carlin | Un caniche | Un teckel | Un bichon | Un chihuahua
Quel oiseau est Flit, l'ami de Pocahontas ? | Un colibri | Un geai | Un moineau | Un pivert | Une hirondelle
Quel peuple envahit la Chine dans Mulan ? | Les Huns | Les Vikings | Les Romains | Les Mongols | Les Perses
Quel acteur français prête sa voix à Mushu ? | José Garcia | Jamel Debbouze | Alain Chabat | Gad Elmaleh | Michaël Youn
Quel artiste chante la bande originale de Tarzan, en anglais comme en français ? | Phil Collins | Elton John | Sting | Bryan Adams | Peter Gabriel
Quel animal est Sabor, l'ennemie des gorilles dans Tarzan ? | {Léopard} | {Lion} | {Serpent} | {Crocodile} | {Tigre}
Quelle créature mythologique est Philoctète dans Hercule ? | Un satyre | Un centaure | Un cyclope | Un minotaure | Un titan
Combien de Muses chantent l'histoire d'Hercule ? | 5 | 3 | 4 | 7 | 9 // Dans la mythologie, elles sont neuf.
Quel écrivain a créé Quasimodo et Esméralda ? | Victor Hugo | Alexandre Dumas | Émile Zola | Honoré de Balzac | Jules Verne
Qui a réalisé L'Étrange Noël de monsieur Jack ? | Henry Selick | Tim Burton | John Lasseter | Nick Park | Danny Elfman // Tim Burton a imaginé l'histoire et produit le film.
Quel oiseau géant le jeune Cody protège-t-il dans Bernard et Bianca au pays des kangourous ? | {Aigle} | {Hibou} | {Cygne} | {Perroquet} | {Paon}
Que mange-t-on au restaurant que visitent Woody et Buzz dans Toy Story ? | {Pizza} | {Hamburger} | {Taco} | {Sushi} | {Pancakes} // C'est le fameux Pizza Planet.
{Avion}{Ours brun}{Valise}Quel ours du Livre de la jungle devient pilote d'hydravion dans une série de 1990 ? | Baloo | Petit Jean | Winnie | Kenai | Koda // La série s'appelle Super Baloo.
{Canard}{Haut-de-forme}{Pleine lune}Quel canard justicier protège la ville de Saint-Canard ? | Myster Mask | Flagada Jones | Donald | Picsou | Géo Trouvetou

== a00 1
Quel animal est Nemo ? | Un poisson-clown | Un poisson rouge | Un hippocampe | Une sardine | Un requin
Quel est le gros problème de Dory ? | Elle oublie tout | Elle a peur de l'eau | Elle ne sait pas nager | Elle mange trop | Elle est sourde
Comment s'appelle le papa de Nemo ? | Marin | Dory | Gill | Bruce | Crush
Combien d'yeux a Bob Razowski dans Monstres & Cie ? | 1 | 2 | 3 | 4 | 8
Comment s'appelle la petite fille de Monstres & Cie ? | Bouh | Lili | Riley | Molly | Jenny
De quelles couleurs est la fourrure de Sulli ? | Bleue et violette | Rouge et jaune | Verte et marron | Noire et blanche | Orange et rose
En quel animal l'empereur Kuzco est-il transformé ? | Un lama | Un âne | Un singe | Un cochon | Un chameau
Dans quelles îles vit Lilo ? | À Hawaï | Aux Canaries | En Corse | Aux Galápagos | Aux Seychelles
De quelle couleur est Stitch ? | Bleu | Vert | Rouge | Jaune | Gris
À bord de quel genre d'engin Stitch arrive-t-il sur Terre ? | {Soucoupe volante} | {Avion} | {Voilier} | {Locomotive} | {Hélicoptère} // C'est un vaisseau spatial, il l'a volé.
Quel objet rappelle le métier dont rêve Rémy, le rat de Ratatouille ? | {Poêle} | {Stéthoscope} | {Pinceau} | {Guitare} | {Clé à molette} // Il rêve d'être chef cuisinier.
Dans quelle ville se passe Ratatouille ? | Paris | Lyon | Rome | Londres | Bruxelles
De quelle couleur est Flash McQueen ? | Rouge | Bleu | Vert | Jaune | Noir
Quel genre de véhicule est Martin, le meilleur ami de Flash ? | Une dépanneuse | Un camion de pompiers | Un tracteur | Un bus | Une ambulance
Quel objet rappelle le travail de WALL-E ? | {Poubelle} | {Pizza} | {Fusée} | {Guitare} | {Extincteur} // Il compacte les déchets sur la Terre.
Comment s'appelle le robot blanc dont WALL-E tombe amoureux ? | Ève | Zoé | Auto | Bip | Nova
Grâce à quoi la maison de Carl s'envole-t-elle dans Là-haut ? | {Ballon gonflable} | {Avion} | {Tornade} | {Hélicoptère} | {Oiseau}
Comment s'appelle le jeune scout de Là-haut ? | Russell | Miguel | Andy | Hiro | Lewis
Quel pouvoir a Hélène, la maman des Indestructibles ? | Elle s'étire | Elle vole | Elle devient invisible | Elle court très vite | Elle lit les pensées
Quel pouvoir a Violette dans Les Indestructibles ? | Elle devient invisible | Elle s'étire | Elle court très vite | Elle crache du feu | Elle parle aux animaux
En quel animal Tiana est-elle transformée ? | {Grenouille} | {Cygne} | {Souris} | {Lézard} | {Chat noir}
Quel animal est Volt, le héros de Volt, star malgré lui ? | {Chien} | {Chat roux} | {Hamster} | {Souris} | {Loup}
{Rat}{Poêle}{Fromage}Quel film se cache derrière ces images ? | Ratatouille | Volt, star malgré lui | Chicken Little | Kuzco | Frère des ours
{Maison}{Ballon gonflable}{Nuage}Quel film se cache derrière ces images ? | Là-haut | Chicken Little | Monstres & Cie | WALL-E | La Planète au trésor
{Voiture de course}{Drapeau à damier}{Trophée}Quel film se cache derrière ces images ? | Cars | Les Indestructibles | WALL-E | Volt, star malgré lui | Ratatouille
Quel animal est Perry dans Phinéas et Ferb ? | Un ornithorynque | Un castor | Une loutre | Un canard | Un perroquet

== a00 2
Quel est le nom du requin qui essaie d'arrêter de manger du poisson ? | Bruce | Lenny | Gill | Crush | Hank
Quel animal est Crush dans Le Monde de Nemo ? | {Tortue} | {Pieuvre} | {Dauphin} | {Crabe} | {Baleine}
Quel est le métier de l'homme qui garde Nemo dans son aquarium ? | Dentiste | Coiffeur | Vétérinaire | Pharmacien | Boulanger
Qu'est-ce que Nemo a de particulier à la naissance ? | Une nageoire plus petite | Un œil en moins | Trois rayures bleues | Deux queues | Pas d'écailles
Quelle énergie remplace les cris d'enfants à la fin de Monstres & Cie ? | Les rires | Les larmes | Les rêves | Les bâillements | Les chansons
Quel monstre de Monstres & Cie peut se rendre invisible ? | Léon | Bob | Sulli | Célia | Germaine
Par où les monstres entrent-ils dans les chambres des enfants ? | {Porte} | {Lit} | {Miroir} | {Télévision} | {Toilettes} // Par la porte du placard.
Quelle ancienne conseillère veut prendre la place de Kuzco ? | Yzma | Médusa | Ursula | Mim | Maléfique
Comment s'appelle le costaud qui aide Yzma en adorant cuisiner ? | Kronk | Pacha | Lefou | Gurki | Gantu
En quel animal Yzma est-elle changée à la fin de Kuzco ? | Un chaton | Une souris | Un serpent | Une araignée | Une poule
Quel chanteur Lilo adore-t-elle ? | Elvis Presley | Michael Jackson | Johnny Hallyday | Bob Marley | Frank Sinatra
Que veut dire « ohana » dans Lilo & Stitch ? | Famille | Amour | Bonjour | Océan | Courage
Quel est le numéro de l'expérience Stitch ? | 626 | 101 | 007 | 429 | 999
Qui est Nani pour Lilo ? | Sa grande sœur | Sa mère | Sa tante | Sa voisine | Sa maîtresse
En quel animal Kenai est-il changé dans Frère des ours ? | {Ours brun} | {Loup} | {Aigle} | {Cerf} | {Poisson bleu}
Quel accessoire Edna Mode interdit-elle aux super-héros ? | La cape | Les gants | Le masque | Les bottes | La ceinture
Quel est le méchant des Indestructibles ? | Syndrome | Zurg | Le Démolisseur | Frozone | Hopper
Quel pouvoir a Frozone ? | {Glaçon} | {Feu} | {Éclair} | {Vague} | {Tornade}
Quel numéro porte Flash McQueen ? | 95 | 43 | 86 | 53 | 7
Dans quelle petite ville perdue Flash McQueen se retrouve-t-il coincé ? | Radiator Springs | Toonville | Donaldville | Pixarville | Motor City
Quel critique gastronomique redouté goûte la ratatouille de Rémy ? | Anton Ego | Auguste Gusteau | Skinner | Linguini | Horst
Comment Rémy dirige-t-il les gestes de Linguini ? | En lui tirant les cheveux | En lui parlant à l'oreille | Avec une télécommande | En lui mordant le doigt | Avec une baguette
Que découvre WALL-E sur la Terre et cache dans une botte ? | {Plante en pot} | {Diamant} | {Œuf} | {Ampoule} | {Clé}
Dans quelle ville se passe La Princesse et la Grenouille ? | La Nouvelle-Orléans | New York | Chicago | Miami | La Havane
Quel instrument joue l'alligator Louis dans La Princesse et la Grenouille ? | {Trompette} | {Violon} | {Guitare} | {Piano} | {Saxophone}
Quel célèbre pirate-cuisinier est un cyborg dans La Planète au trésor ? | John Silver | Jim Hawkins | Barbe-Noire | Billy Bones | Capitaine Flint
Que croit avoir reçu Chicken Little sur la tête ? | Un morceau du ciel | Un morceau d'avion | Un œuf géant | Un ballon de foot | Une pierre de la Lune

== a00 3
En quelle année sort Le Monde de Nemo ? | 2003 | 2000 | 2001 | 2005 | 2006
En quelle année sort Ratatouille ? | 2007 | 2003 | 2004 | 2005 | 2009
En quelle année sort Là-haut ? | 2009 | 2004 | 2006 | 2007 | 2008
Quelle adresse Dory répète-t-elle sans arrêt ? | 42 Wallaby Way, Sydney | 12 Ocean Drive, Sydney | 24 Coral Street, Melbourne | 7 Harbour Road, Perth | 95 Reef Avenue, Brisbane
Quel âge annonce la tortue Crush ? | 150 ans | 30 ans | 80 ans | 100 ans | 300 ans
Quel code d'alerte signale un objet humain sur un monstre dans Monstres & Cie ? | 2319 | 1984 | 1138 | 626 | 4242
Comment s'appelle le directeur aux allures de crabe dans Monstres & Cie ? | Waternoose | Fungus | Smitty | Razowski | Hardscrabble
Quel plat est la spécialité de Kronk dans Kuzco ? | Les feuilletés aux épinards | Les crêpes au fromage | La soupe de lama | Les tacos au poulet | La tarte aux pommes
Que veut construire Kuzco à la place de la maison de Pacha ? | Une résidence d'été avec piscine | Une prison | Un temple | Un stade | Un zoo
Quel animal nourrit Lilo avec des sandwichs parce qu'il « contrôle la météo » ? | {Poisson bleu} | {Tortue} | {Perroquet} | {Chien} | {Crabe}
Quel est l'ancien métier de Cobra Bubbles, l'assistant social ? | Agent de la CIA | Catcheur | Policier | Pilote | Pompier
Quel roman a inspiré La Planète au trésor ? | L'Île au trésor | Robinson Crusoé | Vingt mille lieues sous les mers | Moby Dick | Peter Pan
Quel est le métier de Milo au début d'Atlantide, l'empire perdu ? | Il travaille dans un musée | Il est capitaine de sous-marin | Il est médecin | Il est professeur de piano | Il est mécanicien
Comment s'appelle la princesse d'Atlantide ? | Kida | Vaiana | Ariel | Nani | Amelia
Quelle espèce de dinosaure est Aladar dans Dinosaure ? | Un iguanodon | Un diplodocus | Un vélociraptor | Un tricératops | Un stégosaure
Quels animaux élèvent Aladar dans Dinosaure ? | Des lémuriens | Des gorilles | Des oiseaux | Des tortues | Des rats
Quels animaux sont les héroïnes de La ferme se rebelle ? | {Vache} | {Poule} | {Cochon} | {Chèvre} | {Cheval}
Quel animal est Truc, l'inséparable copain de Muche dans Frère des ours ? | Un élan | Un mammouth | Un castor | Un ours | Un bélier
Quelle voiture est Sally dans Cars ? | Une Porsche | Une Ferrari | Une Coccinelle | Une Mustang | Une Corvette
Quelle voiture italienne est Luigi, le marchand de pneus de Cars ? | Une Fiat 500 | Une Maserati | Une Ferrari | Une Alfa Romeo | Une Lancia
Sur quelle route mythique se trouve Radiator Springs ? | La Route 66 | La Route 1 | La Route 101 | La Route 95 | La Route 50
Quel animal est l'ami fidèle de WALL-E sur la Terre ? | Un cafard | Une souris | Une araignée | Un pigeon | Une fourmi
Quelle comédie musicale WALL-E regarde-t-il en boucle ? | Hello, Dolly! | Chantons sous la pluie | Grease | Mary Poppins | West Side Story
Comment s'appelle le vaisseau des humains dans WALL-E ? | L'Axiom | L'Enterprise | L'Ulysse | Le Nautilus | L'Odyssée
Quel objet rappelle l'ancien métier de Carl dans Là-haut ? | {Ballon gonflable} | {Avion} | {Boussole} | {Appareil photo} | {Marteau} // Il vendait des ballons.
Pourquoi le nom de l'oiseau Kevin est-il surprenant dans Là-haut ? | C'est une femelle | C'est un robot | C'est un chien déguisé | Il ne vole pas la nuit | C'est le nom de Muntz
Quel animal est Rhino, le plus grand fan de Volt ? | {Hamster} | {Rhinocéros} | {Chat noir} | {Colombe} | {Lapin}
Quel animal est Rufus, le compagnon de poche dans la série Kim Possible ? | Un rat-taupe nu | Un hamster | Une gerbille | Un furet | Un caméléon

== a10 1
Quel pouvoir a Elsa dans La Reine des neiges ? | {Flocon} | {Feu} | {Éclair} | {Fleur de cerisier} | {Tornade}
Comment s'appelle la petite sœur d'Elsa ? | Anna | Merida | Raiponce | Olga | Ariel
Qu'est-ce qu'Olaf ? | {Bonhomme de neige} | {Pingouin} | {Ours en peluche} | {Fantôme} | {Phoque}
Que rêve de connaître Olaf ? | L'été | L'école | La mer | Noël | La ville
Quel animal est Sven, le compagnon de Kristoff ? | Un renne | Un cheval | Un loup | Un ours | Un chien
Qu'est-ce que Raiponce a d'extraordinaire ? | De très longs cheveux magiques | Des ailes | Une voix qui endort | Une force incroyable | Un miroir magique
Avec quel ustensile Raiponce se défend-elle ? | {Poêle} | {Balai} | {Fourchette} | {Parapluie} | {Marteau}
Quel animal est Pascal, l'ami de Raiponce ? | Un caméléon | Une grenouille | Un gecko | Un écureuil | Un serpent
Avec quelle arme Merida, l'héroïne de Rebelle, est-elle la meilleure ? | {Arc et flèche} | {Épées} | {Hache} | {Trident} | {Bouclier}
Quel animal devient la mère de Merida ? | {Ours brun} | {Loup} | {Cerf} | {Renard} | {Cygne}
Quel animal est Judy Hopps dans Zootopie ? | {Lapin} | {Renard} | {Souris} | {Mouton} | {Écureuil}
Quel animal est Nick Wilde dans Zootopie ? | {Renard} | {Loup} | {Lapin} | {Raton laveur} | {Chat roux}
Quel animal très, très lent travaille aux cartes grises de Zootopie ? | {Paresseux} | {Tortue} | {Escargot} | {Koala} | {Panda}
De quelle couleur est Colère dans Vice-Versa ? | Rouge | Bleu | Vert | Jaune | Violet
De quelle couleur est Tristesse dans Vice-Versa ? | Bleue | Rouge | Verte | Jaune | Grise
Comment s'appelle la petite fille de Vice-Versa ? | Riley | Bonnie | Bouh | Miguel | Vanellope
Sur quoi voyage Vaiana ? | {Voilier} | {Avion} | {Cheval} | {Fusée} | {Vélo}
Quel animal est Heihei dans Vaiana ? | {Coq} | {Cochon} | {Perroquet} | {Chien} | {Crabe}
Quel demi-dieu accompagne Vaiana ? | Maui | Hercule | Tamatoa | Moni | Tui
Dans quel pays se passe Coco ? | {Mexique} | {Espagne} | {Brésil} | {Argentine} | {Cuba}
De quel instrument Miguel joue-t-il dans Coco ? | {Guitare} | {Trompette} | {Violon} | {Piano} | {Accordéon}
Quel est le métier de Ralph dans son jeu vidéo Les Mondes de Ralph ? | Il casse tout | Il répare tout | Il conduit une voiture | Il sauve la princesse | Il fait des gâteaux
Quel ours en peluche rose règne sur la crèche de Toy Story 3 ? | Lotso | Winnie | Baloo | Koda | Ken
En quoi est fabriqué Fourchette, le nouveau jouet de Toy Story 4 ? | Une cuillère-fourchette en plastique | Une vraie fourchette en argent | Une peluche | Du bois | Du carton
{Flocon}{Carotte}{Bonhomme de neige}Quel film se cache derrière ces images ? | La Reine des neiges | Rebelle | Raiponce | Zootopie | Vaiana
{Crâne}{Guitare}{Bougie}Quel film se cache derrière ces images ? | Coco | Vaiana | Frankenweenie | Rebelle | Monstres Academy
{Lapin}{Carotte}{Voiture de police}Quel film se cache derrière ces images ? | Zootopie | Les Nouveaux Héros | Planes | Cars 2 | Le Voyage d'Arlo

== a10 2
Comment s'appelle le royaume d'Elsa et Anna ? | Arendelle | Corona | Rosas | Atlantica | Dunbroch
Quel prince trahit Anna ? | Hans | Éric | Kristoff | Flynn | Naveen
Quel est le vrai nom de Flynn Rider ? | Eugène Fitzherbert | Eugène Hawkins | Philippe Rider | Henri Fitzgerald | Gustave Flynn
Qui garde Raiponce prisonnière dans une tour ? | Mère Gothel | Lady Trémaine | Yzma | Maléfique | Ursula
Que voit Raiponce dans le ciel à chacun de ses anniversaires ? | {Lanterne} | {Comète} | {Feu d'artifice} | {Ballon gonflable} | {Arc-en-ciel}
Quel animal est Maximus dans Raiponce ? | {Cheval} | {Chien} | {Cerf} | {Aigle} | {Lion}
Dans quel pays se passe Rebelle ? | L'Écosse | L'Irlande | La Norvège | L'Angleterre | L'Islande
Combien de petits frères turbulents a Merida ? | 3 | 1 | 2 | 4 | 6
Que donne la sorcière à Merida pour changer sa mère ? | {Gâteau} | {Pomme} | {Fiole} | {Bague} | {Champignon}
Comment s'appelle la petite pilote de course des Mondes de Ralph ? | Vanellope | Calhoun | Félicie | Riley | Penny
De quoi est fait le décor du jeu de Vanellope, Sugar Rush ? | {Bonbon} | {Glaçon} | {Rocher} | {Fromage} | {Plante en pot}
Où voyage Ralph dans le deuxième film ? | Dans Internet | Dans l'espace | Au fond de la mer | À Paris | Dans le passé
Qui a fabriqué Baymax dans Les Nouveaux Héros ? | Tadashi, le frère de Hiro | Hiro | Le professeur Callaghan | Fred | Krei
Quel objet rappelle le métier de Baymax ? | {Stéthoscope} | {Poêle} | {Extincteur} | {Balai} | {Clé à molette} // C'est un robot infirmier.
Comment s'appelle l'ami imaginaire de Riley ? | Bing Bong | Ding Dong | Ping Pong | Bob | Pouchy
Quel légume dégoûte Riley, même sur une pizza ? | {Brocoli} | {Carotte} | {Champignon} | {Aubergine} | {Tomate}
Quel sport pratique Riley ? | Le hockey | Le football | Le basket | La danse | Le ski
Quel objet magique appartient à Maui ? | {Hameçon} | {Trident} | {Marteau} | {Bouclier} | {Épées}
Que doit rendre Vaiana à la déesse Te Fiti ? | Son cœur | Sa couronne | Sa voix | Son collier de perles | Son ombre
Quel animal couvert de trésors chante dans Vaiana ? | {Crabe} | {Pieuvre} | {Requin} | {Tortue} | {Homard}
Que fabrique la famille de Miguel dans Coco ? | {Chaussure} | {Guitare} | {Haut-de-forme} | {Bougie} | {Gâteau}
Qui est Coco dans le film du même nom ? | L'arrière-grand-mère de Miguel | Le chien de Miguel | La petite sœur de Miguel | La mère de Miguel | Une chanteuse célèbre
Quel animal est Hank dans Le Monde de Dory ? | {Pieuvre} | {Tortue} | {Phoque} | {Crabe} | {Baleine}
Quelle odeur a Lotso dans Toy Story 3 ? | {Fraise} | {Banane} | {Citron} | {Rose} | {Chocolat}
À qui Andy donne-t-il ses jouets à la fin de Toy Story 3 ? | Bonnie | Molly | Sid | Riley | Jessie
Quelle créature Arlo adopte-t-il dans Le Voyage d'Arlo ? | Un petit garçon | Un chien | Un bébé dinosaure | Un oiseau | Un lézard
Quelle célèbre chanteuse gazelle les habitants de Zootopie adorent-ils ? | Gazelle | Bellwether | Duchesse | Dory | Mei

== a10 3
En quelle année sort La Reine des neiges ? | 2013 | 2010 | 2011 | 2012 | 2015
En quelle année sort Raiponce aux États-Unis ? | 2010 | 2012 | 2013 | 2014 | 2016
En quelle année sort Coco ? | 2017 | 2013 | 2014 | 2015 | 2019
Combien de frères aînés a le prince Hans ? | 12 | 3 | 7 | 9 | 15
Quelle chanteuse interprète « Libérée, délivrée » dans la version française ? | Anaïs Delva | Cerise Calixte | Jenifer | Louane | Céline Dion
Quelle actrice prête sa voix à Elsa dans la version originale ? | Idina Menzel | Kristen Bell | Mandy Moore | Auli'i Cravalho | Lea Salonga
Quel conte a inspiré La Reine des neiges ? | Un conte d'Andersen | Un conte de Perrault | Un conte des frères Grimm | Une légende viking | Une fable de La Fontaine
Quel animal est Bruni, l'esprit du feu de La Reine des neiges 2 ? | Une salamandre | Un dragon | Un renard | Un phénix | Un chat
Quelle forme prend l'esprit de l'eau dans La Reine des neiges 2 ? | {Cheval} | {Dauphin} | {Serpent} | {Phoque} | {Cygne}
Quelle particularité a Raiponce dans l'histoire des studios Disney ? | C'est leur 50e long métrage d'animation | C'est leur premier film en couleurs | C'est leur 100e film | C'est leur premier film en 3D relief | C'est leur film le plus court
Comment s'appelle la mère de Merida ? | Elinor | Fergus | Mor'du | Laurel | Alma
Qui est en réalité Sa Sucrerie dans Les Mondes de Ralph ? | Turbo | Félix Fixe | Zangief | Un virus informatique | Le Dr Robotnik
Comment s'appelle la ville des Nouveaux Héros ? | San Fransokyo | Neo Tokyo | New Yorkyo | Los Angelosaka | Tokyopolis
Comment s'appelle le chat des Nouveaux Héros ? | Mochi | Sushi | Mitaine | Figaro | Sox
Dans quelle ville Riley déménage-t-elle dans Vice-Versa ? | San Francisco | New York | Los Angeles | Chicago | Seattle
De quel État vient la famille de Riley ? | Le Minnesota | Le Texas | La Floride | L'Alaska | Le Colorado
Quelles fleurs rendent les animaux sauvages dans Zootopie ? | Les hurleurs nocturnes | Les roses de minuit | Les lys rouges | Les orchidées noires | Les herbes à chat
Quel animal est Bellwether, l'adjointe au maire de Zootopie ? | {Mouton} | {Chèvre} | {Lapin} | {Lion} | {Vache}
Quel animal est le redoutable Mr. Big de Zootopie ? | Une musaraigne | Un ours polaire | Un rhinocéros | Un éléphant | Un loup
Comment s'appelle l'île natale de Vaiana ? | Motunui | Te Fiti | Lalotai | Motufetu | Kauai
Quel est le titre original de Vaiana aux États-Unis ? | Moana | Maui | Oceania | Tala | Leilani
De quoi les pirates Kakamora de Vaiana se servent-ils comme armure ? | {Noix de coco} | {Coquillage} | {Tortue} | {Ananas} | {Os}
Quelle race de chien est Dante dans Coco ? | Un chien nu mexicain | Un chihuahua | Un dalmatien | Un lévrier | Un labrador // On l'appelle aussi xoloitzcuintle.
Comment meurt le célèbre chanteur Ernesto de la Cruz ? | Écrasé par une cloche | Noyé | Dans un accident d'avion | Empoisonné | De vieillesse
Combien de tentacules reste-t-il à Hank dans Le Monde de Dory ? | 7 | 5 | 6 | 8 | 10
Comment s'appelle la fraternité de Bob et Sulli dans Monstres Academy ? | Oozma Kappa | Roar Omega Roar | Slugma Kappa | Jaws Theta Chi | Delta Monstra
Quelle peur a Dusty, l'avion épandeur de Planes ? | La peur du vide | La peur de l'eau | La peur du noir | La peur de l'orage | La peur des oiseaux
{Chien}{Éclair}Qui a réalisé Frankenweenie, l'histoire du chien Sparky ? | Tim Burton | Henry Selick | Brad Bird | John Lasseter | Pete Docter
{Arbre}{Loupe}Comment s'appellent les jumeaux de la série Souvenirs de Gravity Falls ? | Dipper et Mabel | Phinéas et Ferb | Hiro et Tadashi | Ian et Barley | Luca et Giulia

== a20 1
Dans quel pays vit la famille Madrigal d'Encanto ? | {Colombie} | {Mexique} | {Brésil} | {Pérou} | {Argentine}
Comment s'appelle l'héroïne à lunettes d'Encanto ? | Mirabel | Isabela | Luisa | Dolores | Alma
Quelle est la particularité de Mirabel dans sa famille ? | Elle n'a pas reçu de don magique | Elle parle aux animaux | Elle est invisible | Elle voit l'avenir | Elle ne dort jamais
De quel oncle les Madrigal ne veulent-ils pas parler ? | Bruno | Félix | Camilo | Agustín | Pedro
Quel don a Luisa dans Encanto ? | Une force incroyable | Faire pousser des fleurs | Changer de visage | Guérir les blessures | Parler aux animaux
En quel animal Mei se transforme-t-elle dans Alerte rouge ? | Un panda roux géant | Un ours brun | Un renard | Un tigre | Un dragon
Que se passe-t-il pour que Mei se transforme ? | Une forte émotion | La pleine lune | De l'eau froide | Un mot magique | Une pomme
Que devient Luca quand il est mouillé ? | Un monstre marin | Un poisson rouge | Une statue | Un crabe | Un fantôme
Dans quel pays se passe Luca ? | {Italie} | {France} | {Espagne} | {Grèce} | {Portugal}
Quel véhicule Luca et Alberto rêvent-ils de posséder ? | {Scooter} | {Voiture} | {Vélo} | {Avion} | {Voilier}
De quel instrument joue Joe dans Soul ? | {Piano} | {Guitare} | {Violon} | {Trompette} | {Saxophone}
Quel animal cherche Raya pour sauver le monde ? | {Dragon} | {Tigre} | {Phénix} | {Éléphant} | {Serpent}
De quel élément est Flam, l'héroïne d'Élémentaire ? | {Feu} | {Goutte d'eau} | {Nuage} | {Plante en pot} | {Éclair}
De quel élément est Flack dans Élémentaire ? | {Goutte d'eau} | {Feu} | {Nuage} | {Plante en pot} | {Rocher}
De quelle couleur est Anxiété dans Vice-Versa 2 ? | Orange | Bleue | Verte | Rouge | Violette
Quelle créature sont Ian et Barley dans En avant ? | Des elfes | Des trolls | Des nains | Des lutins | Des ogres
Quelle partie de leur père les frères d'En avant font-ils apparaître ? | Les jambes | La tête | Les bras | Les mains | Le dos
Quel animal est Gary, le nouveau venu de Zootopie 2 ? | {Serpent} | {Castor} | {Lézard} | {Crocodile} | {Raton laveur}
Dans la peau de quel animal Mabel se glisse-t-elle dans Jumpers ? | {Castor} | {Loutre} | {Lapin} | {Écureuil} | {Hérisson}
Quel objet moderne menace les jouets dans Toy Story 5 ? | Une tablette | Une console de jeux | Une télévision | Un robot aspirateur | Un drone
Où Elio est-il emmené ? | Dans l'espace | Au fond de la mer | Au centre de la Terre | Au pôle Nord | Dans le futur
Qui descend du ciel pour aider Asha dans Wish ? | {Étoile} | {Pleine lune} | {Soleil} | {Comète} | {Nuage}
{Papillon}{Bougie}{Maison}Quel film se cache derrière ces images ? | Encanto, la fantastique famille Madrigal | Luca | Wish, Asha et la bonne étoile | Avalonia, l'étrange voyage | Elio
{Feu}{Goutte d'eau}{Cœur rouge}Quel film se cache derrière ces images ? | Élémentaire | Soul | Vaiana 2 | En avant | Raya et le Dernier Dragon
{Piano}{Fantôme}{Chat roux}Quel film se cache derrière ces images ? | Soul | Luca | Alerte rouge | Vice-Versa 2 | Buzz l'Éclair
Quel animal est Sox, le compagnon robot de Buzz l'Éclair ? | {Chat roux} | {Chien} | {Souris} | {Lapin} | {Hibou}
Quel demi-dieu retrouve Vaiana dans Vaiana 2 ? | Maui | Hercule | Moni | Tui | Nalo

== a20 2
Quel don a Isabela dans Encanto ? | {Rose} | {Orage} | {Tigre} | {Gâteau} | {Œil} // Elle fait pousser des fleurs.
Que provoque l'humeur de Pepa dans Encanto ? | {Orage} | {Feu} | {Volcan} | {Rose} | {Note de musique}
Quel don a Dolores dans Encanto ? | Elle entend tout, même de très loin | Elle vole | Elle voit l'avenir | Elle change de forme | Elle lit dans les pensées
Avec quoi Julieta guérit-elle les blessures ? | Sa cuisine | Ses larmes | Ses chansons | Des herbes séchées | Une baguette
Quel est le don d'Antonio, le plus jeune des Madrigal ? | Parler aux animaux | Devenir invisible | Courir très vite | Contrôler le feu | Se rendre minuscule
Quel objet contient le miracle de la famille Madrigal ? | {Bougie} | {Miroir} | {Livre} | {Clé} | {Bague}
Dans quelle ville vit Mei, l'héroïne d'Alerte rouge ? | Toronto | New York | Vancouver | San Francisco | Pékin
Comment s'appelle le boys band adoré par Mei et ses amies ? | 4*Town | 5 Stars | Backstreet Pandas | Boyz4U | Red Panda
Comment s'appelle le village de Luca ? | Portorosso | Portofino | Portobello | Agrabah | Villa Rossa
Quel plat faut-il avaler pendant la grande course de Luca ? | {Spaghettis} | {Pizza} | {Sushi} | {Pancakes} | {Taco} // Les trois épreuves : nager, manger des pâtes et pédaler.
Quel est le surnom de l'âme qui ne veut pas naître dans Soul ? | 22 | 7 | 42 | 13 | 101
Quel est le métier de Joe dans Soul, avant son grand concert ? | Professeur de musique | Coiffeur | Chauffeur de taxi | Vendeur de pizzas | Accordeur
Dans le corps de quel animal Joe se retrouve-t-il ? | Un chat | Un chien | Un rat | Un pigeon | Un perroquet
Comment s'appelle la dragonne de Raya ? | Sisu | Mushu | Pua | Tuk Tuk | Namaari
Que font les Druun aux êtres vivants dans Raya ? | Ils les changent en pierre | Ils les endorment | Ils les gèlent | Ils les brûlent | Ils les rétrécissent
Quelle nouvelle émotion passe sa vie sur le canapé avec son téléphone dans Vice-Versa 2 ? | Ennui | Envie | Embarras | Anxiété | Nostalgie
Quel âge a Riley dans Vice-Versa 2 ? | 13 ans | 9 ans | 11 ans | 16 ans | 18 ans
Quel roi règne sur Rosas dans Wish ? | Magnifico | Triton | Stéphane | Fergus | Agnarr
Quel animal est Valentino, le compagnon d'Asha ? | {Chèvre} | {Lapin} | {Chien} | {Coq} | {Cochon}
Combien d'éléments cohabitent dans la ville d'Élémentaire ? | 4 | 3 | 5 | 6 | 7
Comment s'appelle la petite sœur de Vaiana ? | Simea | Tala | Sina | Loto | Leilani
Quel animal est Nibbles, l'alliée de Judy et Nick dans Zootopie 2 ? | {Castor} | {Loutre} | {Souris} | {Raton laveur} | {Hamster}
Quel jouet dirige la chambre de Bonnie dans Toy Story 5 ? | Jessie | Woody | Rex | Lotso | Zig Zag
Quel animal inspire la forme de la tablette Lilypad dans Toy Story 5 ? | {Grenouille} | {Chat roux} | {Panda} | {Lapin} | {Tortue}
Que devient Elio par erreur aux yeux des extraterrestres ? | Le chef de la Terre | Un criminel | Un super-héros | Un cuisinier | Un robot
Quel est le métier de Searcher dans Avalonia, l'étrange voyage ? | Agriculteur | Explorateur | Pilote | Professeur | Médecin
Quel titre porte Georges, l'ami castor de Mabel dans Jumpers ? | Roi | Capitaine | Docteur | Shérif | Président

== a20 3
En quelle année sort Encanto ? | 2021 | 2020 | 2022 | 2023 | 2024
En quelle année sort Vice-Versa 2 ? | 2024 | 2020 | 2021 | 2022 | 2023
En quelle année sort Élémentaire ? | 2023 | 2020 | 2021 | 2022 | 2025
En quelle année sort Zootopie 2 ? | 2025 | 2021 | 2022 | 2023 | 2024
Qui a écrit les chansons d'Encanto ? | Lin-Manuel Miranda | Alan Menken | Elton John | Robert Lopez | Randy Newman
Quel est le lien entre Bruno, Pepa et Julieta ? | Ils sont triplés | Ils sont cousins | Ils sont voisins | Bruno est leur père | Pepa est leur tante
Quels animaux tiennent compagnie à Bruno dans les murs de la maison ? | {Rat} | {Araignée} | {Chauve-souris} | {Chat noir} | {Perroquet}
Comment s'appelle le grand-père de Mirabel, mort avant sa naissance ? | Pedro | Félix | Mariano | Agustín | Camilo
Qui a réalisé Alerte rouge ? | Domee Shi | Pete Docter | Enrico Casarosa | Jennifer Lee | Brenda Chapman // Elle avait gagné un Oscar avec le court métrage Bao.
En quelle année se passe l'histoire d'Alerte rouge ? | 2002 | 1985 | 1995 | 2012 | 2022
Combien de chanteurs compte le groupe 4*Town ? | 5 | 3 | 4 | 6 | 7 // Oui, malgré le 4 dans leur nom !
Qui a réalisé Luca ? | Enrico Casarosa | Domee Shi | Pete Docter | Peter Sohn | Andrew Stanton
Quel est le nom du chat méfiant de Giulia dans Luca ? | Machiavelli | Figaro | Garibaldi | Pavarotti | Caruso
Comment s'appelle le tyran prétentieux qui gagne toujours la course dans Luca ? | Ercole | Massimo | Alberto | Ugo | Ciccio
Quel acteur prête sa voix à Joe dans la version française de Soul ? | Omar Sy | Jamel Debbouze | Gad Elmaleh | Kad Merad | JoeyStarr
Quel musicien de jazz a composé les morceaux de piano de Soul ? | Jon Batiste | Herbie Hancock | Stevie Wonder | Wynton Marsalis | Ray Charles
De quel instrument joue Dorothea Williams dans Soul ? | {Saxophone} | {Trompette} | {Piano} | {Violon} | {Guitare}
Comment s'appelle l'ancien royaume uni dans Raya et le Dernier Dragon ? | Kumandra | Arendelle | Kauai | Rosas | Prydain
Sur quel animal géant qui se roule en boule Raya se déplace-t-elle ? | Tuk Tuk | Pua | Sisu | Sven | Splat
Comment s'appelle le van de Barley dans En avant ? | Guinevere | Excalibur | Lancelot | Morgane | Pégase
Quel acteur prête sa voix à Buzz dans la version originale de Buzz l'Éclair (2022) ? | Chris Evans | Tim Allen | Tom Hanks | Chris Pratt | Chris Pine
Qui se cache sous l'armure de Zurg dans Buzz l'Éclair ? | Un Buzz plus âgé | Son père | Un robot vide | Izzy | Le commandant Burnside
Que découvre-t-on sur le pays d'Avalonia ? | Il est posé sur une créature géante vivante | Il est sous la mer | Il est sur la Lune | C'est un rêve | C'est un jeu vidéo
Pour quel anniversaire des studios Disney sort Wish ? | Les 100 ans | Les 50 ans | Les 75 ans | Les 90 ans | Les 120 ans
Comment s'appelle le dieu des tempêtes dans Vaiana 2 ? | Nalo | Tamatoa | Te Kā | Maui | Matangi
Quel petit extraterrestre devient le meilleur ami d'Elio ? | Glordon | Grigon | Gurki | Gantu | Morph
Quel comédien prête sa voix au serpent Gary dans la version française de Zootopie 2 ? | Baptiste Lecaplain | Artus | Omar Sy | Fred Testot | Pascal Elbé
Quel humoriste prête sa voix au roi Georges dans la version française de Jumpers ? | Artus | Baptiste Lecaplain | Kev Adams | Kad Merad | Franck Dubosc
{Note de musique}{Zèbre}Quelle chanteuse interprète « Zoo » dans Zootopie 2 ? | Shakira | Beyoncé | Dua Lipa | Ariana Grande | Rihanna
{Castor}{Robot}{Arbre}Qui a réalisé Jumpers ? | Daniel Chong | Domee Shi | Peter Sohn | Andrew Stanton | Pete Docter
De quel pays vient la famille de Mei dans Alerte rouge ? | {Chine} | {Japon} | {Corée du Sud} | {Népal} | {Inde}
Quel aliment sert le jeune Boun sur son bateau-restaurant dans Raya ? | {Crevette} | {Pizza} | {Hamburger} | {Fromage} | {Pancakes}
Quel aliment fait découvrir le plaisir du goût à 22 dans Soul ? | {Pizza} | {Sushi} | {Taco} | {Fraise} | {Cookie}
`;
window.QCM_IMAGES = {"Abeille": "abeille", "Accordéon": "accordeon", "Aigle": "aigle", "Allemagne": "allemagne", "Amphore": "amphore", "Ampoule": "ampoule", "Ananas": "ananas", "Appareil photo": "appareil-photo", "Araignée": "araignee", "Arbre": "arbre", "Arc et flèche": "arc-et-fleche", "Arc-en-ciel": "arc-en-ciel", "Argentine": "argentine", "Aubergine": "aubergine", "Australie": "australie", "Autriche": "autriche", "Avion": "avion", "Bague": "bague", "Baguette magique": "baguette-magique", "Balai": "balai", "Baleine": "baleine", "Ballon gonflable": "ballon-gonflable", "Banane": "banane", "Blaireau": "blaireau", "Bonbon": "bonbon", "Bonhomme de neige": "bonhomme-de-neige", "Bouclier": "bouclier", "Bougie": "bougie", "Boule de cristal": "boule-de-cristal", "Boussole": "boussole", "Brocoli": "brocoli", "Brésil": "bresil", "Canada": "canada", "Canard": "canard", "Carotte": "carotte", "Castor": "castor", "Cerf": "cerf", "Chameau": "chameau", "Champignon": "champignon", "Chapeau de cow-boy": "chapeau-de-cow-boy", "Chat noir": "chat-noir", "Chat roux": "chat-roux", "Chaussure": "chaussure", "Chauve-souris": "chauve-souris", "Cheval": "cheval", "Chien": "chien", "Chine": "chine", "Chocolat": "chocolat", "Chèvre": "chevre", "Citron": "citron", "Citrouille": "citrouille", "Clé": "cle", "Clé à molette": "cle-a-molette", "Coccinelle": "coccinelle", "Cochon": "cochon", "Colombe": "colombe", "Colombie": "colombie", "Comète": "comete", "Cookie": "cookie", "Coq": "coq", "Coquillage": "coquillage", "Corbeau": "corbeau", "Corée du Sud": "coree-du-sud", "Couronne": "couronne", "Crabe": "crabe", "Crevette": "crevette", "Criquet": "criquet", "Crocodile": "crocodile", "Crâne": "crane", "Cuba": "cuba", "Cygne": "cygne", "Cœur rouge": "coeur-rouge", "Danemark": "danemark", "Dauphin": "dauphin", "Diamant": "diamant", "Diplodocus": "diplodocus", "Dragon": "dragon", "Drapeau à damier": "drapeau-a-damier", "Escargot": "escargot", "Escarpin": "escarpin", "Espagne": "espagne", "Extincteur": "extincteur", "Fantôme": "fantome", "Feu": "feu", "Feu d'artifice": "feu-d-artifice", "Fiole": "fiole", "Flamant rose": "flamant-rose", "Fleur de cerisier": "fleur-de-cerisier", "Flocon": "flocon", "Fourchette": "fourchette", "Fourmi": "fourmi", "Fraise": "fraise", "France": "france", "Fromage": "fromage", "Fusée": "fusee", "Girafe": "girafe", "Glaçon": "glacon", "Gorille": "gorille", "Goutte d'eau": "goutte-d-eau", "Grenouille": "grenouille", "Grèce": "grece", "Guitare": "guitare", "Gâteau": "gateau", "Hache": "hache", "Hamburger": "hamburger", "Hameçon": "hamecon", "Hamster": "hamster", "Haut-de-forme": "haut-de-forme", "Hibiscus": "hibiscus", "Hibou": "hibou", "Hippopotame": "hippopotame", "Homard": "homard", "Horloge": "horloge", "Hélicoptère": "helicoptere", "Hérisson": "herisson", "Inde": "inde", "Italie": "italie", "Japon": "japon", "Kangourou": "kangourou", "Koala": "koala", "Lanterne": "lanterne", "Lapin": "lapin", "Lion": "lion", "Lit": "lit", "Livre": "livre", "Locomotive": "locomotive", "Loup": "loup", "Loupe": "loupe", "Loutre": "loutre", "Léopard": "leopard", "Lézard": "lezard", "Maison": "maison", "Marteau": "marteau", "Mexique": "mexique", "Miroir": "miroir", "Montre": "montre", "Mouche": "mouche", "Mouton": "mouton", "Méduse": "meduse", "Noix de coco": "noix-de-coco", "Norvège": "norvege", "Note de musique": "note-de-musique", "Nuage": "nuage", "Népal": "nepal", "Oie": "oie", "Oiseau": "oiseau", "Orage": "orage", "Os": "os", "Ours brun": "ours-brun", "Ours en peluche": "ours-en-peluche", "Pancakes": "pancakes", "Panda": "panda", "Paon": "paon", "Papillon": "papillon", "Parapluie": "parapluie", "Paresseux": "paresseux", "Perroquet": "perroquet", "Phoque": "phoque", "Phénix": "phenix", "Piano": "piano", "Pieuvre": "pieuvre", "Pinceau": "pinceau", "Pingouin": "pingouin", "Pizza": "pizza", "Pièce de monnaie": "piece-de-monnaie", "Plante en pot": "plante-en-pot", "Pleine lune": "pleine-lune", "Plume": "plume", "Poisson bleu": "poisson-bleu", "Pologne": "pologne", "Pomme": "pomme", "Porte": "porte", "Portugal": "portugal", "Pot de miel": "pot-de-miel", "Poubelle": "poubelle", "Poule": "poule", "Poêle": "poele", "Pérou": "perou", "Raisin": "raisin", "Rat": "rat", "Raton laveur": "raton-laveur", "Renard": "renard", "Requin": "requin", "Rhinocéros": "rhinoceros", "Robot": "robot", "Rocher": "rocher", "Rose": "rose", "Royaume-Uni": "royaume-uni", "Sanglier": "sanglier", "Saxophone": "saxophone", "Scarabée": "scarabee", "Scooter": "scooter", "Scorpion": "scorpion", "Seau": "seau", "Serpent": "serpent", "Singe": "singe", "Soleil": "soleil", "Soucoupe volante": "soucoupe-volante", "Souris": "souris", "Spaghettis": "spaghettis", "Stéthoscope": "stethoscope", "Suisse": "suisse", "Sushi": "sushi", "Taco": "taco", "Tasse": "tasse", "Théière": "theiere", "Tigre": "tigre", "Toilettes": "toilettes", "Tomate": "tomate", "Tornade": "tornade", "Tortue": "tortue", "Tournesol": "tournesol", "Trident": "trident", "Trompette": "trompette", "Trophée": "trophee", "Tulipe": "tulipe", "Tyrannosaure": "tyrannosaure", "Télévision": "television", "Vache": "vache", "Vague": "vague", "Valise": "valise", "Viande à l'os": "viande-a-l-os", "Violon": "violon", "Voilier": "voilier", "Voiture": "voiture", "Voiture de course": "voiture-de-course", "Voiture de police": "voiture-de-police", "Volcan": "volcan", "Vélo": "velo", "Zèbre": "zebre", "Éclair": "eclair", "Écureuil": "ecureuil", "Éléphant": "elephant", "Épées": "epees", "États-Unis": "etats-unis", "Étoile": "etoile", "Œil": "oeil", "Œuf": "oeuf"};

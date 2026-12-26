/* Quiz Sport : la banque de questions (facile à compléter).
   Une ligne = une question :  Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul.
   {Coq} = une image de la liste QCM_IMAGES (tout en bas). Elle marche dans la question comme dans les réponses.
   == thème niveau : foot, ballons, jo, roues ou glisse ; 1 facile, 2 moyen, 3 difficile. */
window.QCM_TEXTE = `
== foot 1
Combien de joueurs de chaque équipe sont sur le terrain au coup d'envoi ? | 11 | 9 | 10 | 12 | 15
Quel carton l'arbitre sort-il pour expulser un joueur ? | {Carton rouge} | {Carton jaune} | {Carton vert} | {Carton bleu} | {Carton blanc}
Quel carton l'arbitre sort-il pour avertir un joueur ? | {Carton jaune} | {Carton rouge} | {Carton vert} | {Carton bleu} | {Carton blanc} // Deux avertissements dans le même match, et c'est l'expulsion.
Combien de temps dure un match, sans les arrêts de jeu ni la prolongation ? | 90 minutes | 60 minutes | 80 minutes | 100 minutes | 120 minutes
Quel joueur a le droit de prendre le ballon à la main dans sa surface ? | Le gardien | Le capitaine | L'avant-centre | Le libéro | Le numéro 10
Avec quel ballon joue-t-on au football ? | {Ballon de foot} | {Ballon de basket} | {Ballon de volley} | {Ballon de rugby} | {Ballon de football américain}
Quelle équipe en maillot jaune a gagné cinq fois la Coupe du monde ? | {Brésil} | {Colombie} | {Australie} | {Suède} | {Ukraine}
De quel pays vient Lionel Messi ? | {Argentine} | {Espagne} | {Brésil} | {Uruguay} | {Chili}
De quel pays vient Cristiano Ronaldo ? | {Portugal} | {Espagne} | {Italie} | {Brésil} | {Mexique}
De quel pays vient Erling Haaland ? | {Norvège} | {Suède} | {Danemark} | {Allemagne} | {Finlande}
Quel animal figure sur le maillot de l'équipe de France ? | {Coq} | {Lion} | {Aigle} | {Taureau} | {Loup}
En quelles années la France a-t-elle gagné la Coupe du monde masculine ? | 1998 et 2018 | 1998 et 2006 | 2000 et 2018 | 1986 et 2018 | 2018 et 2022
Quel est le surnom de Zinédine Zidane ? | Zizou | Titi | Platoche | Kyky | Zazie
Dans quelle ville joue l'OM ? | Marseille | Lyon | Monaco | Montpellier | Metz
Dans quel stade joue le Paris Saint-Germain ? | Le Parc des Princes | Le Vélodrome | Le Stade de France | Bollaert | La Beaujoire
Comment s'appelle le tir accordé pour une faute dans la surface de réparation ? | Un penalty | Un corner | Une touche | Un coup d'envoi | Un drop
Comment dit-on quand un joueur marque dans son propre but ? | Un but contre son camp | Un but en or | Un but fantôme | Un but à l'envers | Un but de la main
Qui a gagné la Coupe du monde 2026 ? | {Espagne} | {Argentine} | {France} | {Angleterre} | {Brésil} // L'Espagne a battu l'Argentine 1-0 après prolongation.
Tous les combien d'années a lieu la Coupe du monde ? | 4 ans | 1 an | 2 ans | 3 ans | 5 ans
Comment remet-on le ballon en jeu avec les mains quand il sort sur le côté ? | Par une touche | Par un corner | Par un penalty | Par une mêlée | Par un service
Comment appelle-t-on trois buts marqués par le même joueur dans un match ? | Un triplé | Un doublé | Un tiercé | Un trio | Une triplette
Un attaquant est trop avancé, derrière les défenseurs, au départ de la passe. Que siffle l'arbitre ? | Le hors-jeu | Le corner | La mi-temps | Le tacle | L'avantage
{Terrain de football}Quel sport se joue sur ce terrain ? | Le football | Le handball | Le tennis | Le basket | Le volley
Quel trophée récompense chaque année le meilleur joueur du monde ? | Le Ballon d'Or | Le Soulier de cristal | Le Gant noir | La Coupe Davis | Le Maillot jaune
De quelle couleur est le maillot principal de l'Italie ? | Bleu | Vert | Rouge | Blanc | Jaune // C'était la couleur de l'ancienne famille royale italienne, la maison de Savoie.
De quelle couleur est le maillot principal des Pays-Bas ? | Orange | Bleu | Blanc | Vert | Violet
Quels pays ont organisé ensemble la Coupe du monde 2026 ? | États-Unis, Canada et Mexique | Espagne, Portugal et Maroc | Brésil, Argentine et Chili | Japon, Corée et Chine | France, Belgique et Suisse
Quel numéro porte Kylian Mbappé en équipe de France depuis 2018 ? | 10 | 7 | 9 | 11 | 29
Que permet la VAR ? | Revoir une action en vidéo | Mesurer la vitesse du ballon | Changer de gardien | Arrêter le chrono | Compter les passes
Que protège-t-on sous les chaussettes ? | Les tibias | Les genoux | Les orteils | Les mollets | Les cuisses
D'où tire-t-on un corner ? | Du coin du terrain | Du rond central | Du point de penalty | De la ligne médiane | De la ligne de but, entre les poteaux
{Portugal}{Couronne}Quel joueur cinq fois Ballon d'Or se cache derrière ce rébus ? | Cristiano Ronaldo | Lionel Messi | Luka Modric | Neymar | Karim Benzema

== foot 2
Qui a marqué deux buts de la tête en finale de la Coupe du monde 1998 ? | Zinédine Zidane | Thierry Henry | Lilian Thuram | Emmanuel Petit | Youri Djorkaeff
Quel était le score de la finale France-Brésil en 1998 ? | 3-0 | 2-0 | 3-1 | 1-0 | 4-2
Quelle équipe la France a-t-elle battue en finale en 2018 ? | {Croatie} | {Belgique} | {Argentine} | {Uruguay} | {Angleterre} // Score final : 4-2.
Quelle équipe a battu la France en finale en 2022 ? | {Argentine} | {Brésil} | {Maroc} | {Croatie} | {Espagne} // Après un incroyable 3-3, tout s'est joué aux tirs au but.
Qui a marqué trois buts en finale de la Coupe du monde 2022 ? | Kylian Mbappé | Lionel Messi | Ángel Di María | Olivier Giroud | Julián Álvarez
Quel pays a organisé la toute première Coupe du monde, en 1930 ? | {Uruguay} | {Brésil} | {Italie} | {France} | {Argentine} // Et il l'a gagnée !
Quel pays a organisé la Coupe du monde 2022 ? | {Qatar} | {Russie} | {Japon} | {Maroc} | {Turquie}
Qui était le sélectionneur des Bleus champions du monde en 1998 ? | Aimé Jacquet | Roger Lemerre | Michel Platini | Raymond Domenech | Gérard Houllier
Qui a été champion du monde comme capitaine en 1998, puis comme sélectionneur en 2018 ? | Didier Deschamps | Laurent Blanc | Marcel Desailly | Zinédine Zidane | Patrick Vieira
Quel club l'OM a-t-il battu en finale de la Ligue des champions 1993 ? | L'AC Milan | La Juventus | Le Bayern Munich | Le FC Barcelone | Le FC Porto
Qui a marqué le but de l'OM en finale de la Ligue des champions 1993 ? | Basile Boli | Jean-Pierre Papin | Didier Deschamps | Abedi Pelé | Rudi Völler
Quel est le score de la première Ligue des champions gagnée par le PSG, en 2025 ? | 5-0 contre l'Inter Milan | 1-0 contre le Bayern | 3-2 contre Liverpool | 2-1 contre Arsenal | 4-1 contre Barcelone
Contre qui le PSG a-t-il gagné sa deuxième Ligue des champions, en 2026 ? | Arsenal | Le Bayern Munich | Le Real Madrid | L'Inter Milan | Liverpool // Aux tirs au but, à Budapest.
Quel club a gagné le plus de Ligues des champions ? | Le Real Madrid | L'AC Milan | Liverpool | Le Bayern Munich | Le FC Barcelone
Dans quelle ville joue la Juventus ? | Turin | Milan | Rome | Naples | Florence
Quel club joue à Old Trafford ? | Manchester United | Manchester City | Liverpool | Chelsea | Arsenal
Quel club joue à Anfield ? | Liverpool | Everton | Tottenham | Newcastle | Aston Villa
À quel club appartient le Camp Nou ? | Le FC Barcelone | Le Real Madrid | L'Atlético de Madrid | Le Séville FC | Valence
Qui a été le meilleur buteur de la Coupe du monde 2026 ? | Kylian Mbappé | Lionel Messi | Erling Haaland | Harry Kane | Lamine Yamal // Avec 10 buts.
Quel joueur a reçu le Ballon d'Or 2025 ? | Ousmane Dembélé | Lamine Yamal | Kylian Mbappé | Vitinha | Mohamed Salah
De quel pays vient Luka Modric, Ballon d'Or 2018 ? | {Croatie} | {Serbie} | {Slovénie} | {Tchéquie} | {Pologne}
À quelle distance du but se trouve le point de penalty ? | 11 mètres | 9 mètres | 10 mètres | 12 mètres | 16 mètres
Quel est le surnom des joueurs du RC Lens ? | Les Sang et Or | Les Canaris | Les Merlus | Les Aiglons | Les Verts
Quel animal est l'emblème du LOSC, le club de Lille ? | Un dogue | Un coq | Un lion | Un merlu | Un canari
Quelle est la couleur mythique de l'AS Saint-Étienne ? | Le vert | Le rouge | Le bleu ciel | Le jaune | Le violet
De quel pays vient Zlatan Ibrahimovic ? | {Suède} | {Norvège} | {Croatie} | {Serbie} | {Danemark}
De quel pays vient Mohamed Salah ? | {Égypte} | {Maroc} | {Algérie} | {Sénégal} | {Ghana}
À qui Zidane a-t-il donné un coup de tête en finale en 2006 ? | Marco Materazzi | Fabio Cannavaro | Gennaro Gattuso | Francesco Totti | Andrea Pirlo
Combien de Coupes du monde Pelé a-t-il gagnées comme joueur ? | 3 | 1 | 2 | 4 | 5 // 1958, 1962 et 1970 : personne n'a fait mieux.
Qui a marqué le but de la « main de Dieu » en 1986 ? | Diego Maradona | Thierry Henry | Pelé | Gary Lineker | Johan Cruyff
Quel animal donne son surnom à l'équipe de Côte d'Ivoire ? | {Éléphant} | {Lion} | {Aigle} | {Crocodile} | {Rhinocéros}
Quel animal, « indomptable », donne son surnom à l'équipe du Cameroun ? | {Lion} | {Éléphant} | {Gorille} | {Taureau} | {Tigre}
Quelle équipe est surnommée les Samouraïs bleus ? | {Japon} | {Corée du Sud} | {Chine} | {Italie} | {Finlande}
Quelle équipe est surnommée les Diables rouges ? | {Belgique} | {Suisse} | {Danemark} | {Canada} | {Turquie}
Comment s'appelle un penalty tiré tout doucement, en cloche, au milieu du but ? | Une panenka | Une roulette | Une aile de pigeon | Une bicyclette | Un petit pont
Que réussit-on en faisant passer le ballon entre les jambes d'un adversaire ? | Un petit pont | Un grand pont | Un sombrero | Une roulette | Une talonnade

== foot 3
Combien de buts Just Fontaine a-t-il marqués à la Coupe du monde 1958 ? | 13 | 9 | 10 | 11 | 16 // En six matchs seulement, un record sur une édition.
Qui détenait le record de buts en Coupe du monde avant l'édition 2026 ? | Miroslav Klose | Ronaldo | Gerd Müller | Pelé | Just Fontaine // Klose en avait marqué 16. Mbappé et Messi l'ont dépassé en 2026.
Dans quel pays s'est jouée la Coupe du monde 1958, la première de Pelé ? | {Suède} | {Suisse} | {Chili} | {Mexique} | {Angleterre}
Quel pays a gagné sa seule Coupe du monde masculine en 1966, à domicile ? | {Angleterre} | {Allemagne} | {Portugal} | {Italie} | {Hongrie}
Qui a reçu le tout premier Ballon d'Or, en 1956 ? | Stanley Matthews | Alfredo Di Stéfano | Raymond Kopa | Ferenc Puskás | Bobby Charlton
Quel est le seul gardien à avoir reçu le Ballon d'Or ? | Lev Yachine | Gianluigi Buffon | Oliver Kahn | Manuel Neuer | Dino Zoff
Quel pays a créé la surprise en gagnant l'Euro 2004 ? | {Grèce} | {Portugal} | {Tchéquie} | {Danemark} | {Pays-Bas}
Quel pays, repêché à la dernière minute, a gagné l'Euro 1992 ? | {Danemark} | {Suède} | {Allemagne} | {Écosse} | {Pays-Bas} // Il remplaçait la Yougoslavie, exclue à cause de la guerre.
Qui a marqué le but en or de la finale de l'Euro 2000 ? | David Trezeguet | Sylvain Wiltord | Thierry Henry | Zinédine Zidane | Robert Pirès
Qui a marqué le but de la victoire en finale de la Coupe du monde 2010 ? | Andrés Iniesta | David Villa | Xavi | Fernando Torres | Sergio Ramos
Sur quel score l'Allemagne a-t-elle battu le Brésil en demi-finale en 2014 ? | 7-1 | 4-0 | 5-1 | 6-2 | 3-0
Quel pays a fait pleurer tout le Maracanã en battant le Brésil en 1950 ? | {Uruguay} | {Argentine} | {Paraguay} | {Italie} | {Chili}
Combien de Ballons d'Or Lionel Messi a-t-il reçus ? | 8 | 5 | 6 | 7 | 9
Quel pays George Weah, Ballon d'Or 1995, a-t-il ensuite présidé ? | {Liberia} | {Ghana} | {Cameroun} | {Nigeria} | {Sénégal}
Qui est le meilleur buteur de l'histoire du championnat de France, avec 299 buts ? | Delio Onnis | Bernard Lacombe | Jean-Pierre Papin | Edinson Cavani | Carlos Bianchi
Quel Français a reçu le Ballon d'Or 1991 ? | Jean-Pierre Papin | Éric Cantona | Michel Platini | Alain Giresse | David Ginola
Contre quelle équipe Laurent Blanc a-t-il marqué un but en or en 1998 ? | {Paraguay} | {Italie} | {Croatie} | {Danemark} | {Arabie saoudite}
Qui a marqué le seul but de la finale de la Coupe du monde 2026 ? | Ferran Torres | Lamine Yamal | Rodri | Dani Olmo | Pedri
Qui a reçu le Ballon d'Or masculin 2026 ? | Harry Kane | Kylian Mbappé | Lamine Yamal | Rodri | Ousmane Dembélé
Quel était le score du match pour la 3e place France-Angleterre en 2026 ? | 6-4 pour l'Angleterre | 2-1 pour la France | 1-0 pour l'Angleterre | 3-3, puis tirs au but | 5-0 pour la France
De quel pays vient Ada Hegerberg, premier Ballon d'Or féminin en 2018 ? | {Norvège} | {Suède} | {Allemagne} | {Danemark} | {Pays-Bas}
Quel pays a gagné la Coupe du monde féminine 2023 ? | {Espagne} | {Angleterre} | {États-Unis} | {Suède} | {Australie}
Dans quelle ville s'est jouée la finale de la Coupe du monde féminine 2019 ? | Lyon | Paris | Nice | Marseille | Lille
Quelle ville se partage entre le Celtic et les Rangers ? | Glasgow | Édimbourg | Dublin | Belfast | Liverpool
Dans quelle ville joue Boca Juniors ? | Buenos Aires | Rio de Janeiro | Montevideo | São Paulo | Santiago
Quel numéro mythique portait Johan Cruyff ? | 14 | 7 | 9 | 10 | 21
En 1966, le trophée de la Coupe du monde a été volé. Qui l'a retrouvé ? | {Chien} | {Chat} | {Cheval} | {Renard} | {Cochon} // Le chien Pickles l'a déniché au pied d'une haie, à Londres.
Quel âge avait Roger Milla quand il a marqué à la Coupe du monde 1994 ? | 42 ans | 36 ans | 38 ans | 40 ans | 45 ans
De quel pays vient la joueuse Marta ? | {Brésil} | {Argentine} | {Portugal} | {Colombie} | {Espagne}
Pour quel pays Hakan Sükür a-t-il marqué après 11 secondes de jeu en 2002 ? | {Turquie} | {Grèce} | {Hongrie} | {Tunisie} | {Bulgarie}
Quelle est la largeur intérieure d'un but de football ? | 7,32 mètres | 6,50 mètres | 7 mètres | 8 mètres | 8,15 mètres
Combien de buts Michel Platini a-t-il marqués à l'Euro 1984 ? | 9 | 5 | 6 | 7 | 11 // En cinq matchs, dont deux triplés.
Dans quelle ville s'est jouée la finale de la Coupe du monde 2006 ? | Berlin | Munich | Dortmund | Hambourg | Francfort

== ballons 1
Combien de joueurs par équipe sont sur le terrain au basket ? | 5 | 4 | 6 | 7 | 11
Combien de points vaut un panier marqué de très loin, derrière l'arc ? | 3 | 1 | 2 | 4 | 5
Combien de joueurs compte une équipe de rugby à XV sur le terrain ? | 15 | 11 | 13 | 14 | 7
Avec quel ballon joue-t-on au rugby à XV ? | {Ballon de rugby} | {Ballon de football américain} | {Ballon de foot} | {Ballon de volley} | {Ballon de basket}
Comment appelle-t-on le fait de poser le ballon derrière la ligne au rugby ? | Un essai | Un but | Un panier | Un point | Un service
Au tennis, que marque-t-on après 15 et 30 ? | 40 | 45 | 50 | 60 | 35
Sur quelle surface joue-t-on à Roland-Garros ? | La terre battue | L'herbe | Le sable | Le parquet | La moquette
Dans quelle ville se trouve Roland-Garros ? | Paris | Lyon | Nice | Bordeaux | Monaco
Combien de joueurs par équipe sont sur le terrain au volley-ball ? | 6 | 5 | 7 | 8 | 4
Combien de joueurs par équipe, gardien compris, au handball ? | 7 | 5 | 6 | 8 | 11
Avec quoi joue-t-on en tapant dans un volant ? | {Badminton} | {Ping-pong} | {Crosse de lacrosse} | {Hockey sur gazon} | {Batte de cricket}
Combien de trous compte un parcours de golf complet ? | 18 | 9 | 10 | 12 | 24
{Drapeau de golf}Dans quel sport vise-t-on ce drapeau ? | Le golf | Le ski | Le tir à l'arc | La pétanque | Le croquet
Dans quel sport Michael Jordan est-il une légende ? | {Ballon de basket} | {Ballon de football américain} | {Balle de baseball} | {Gant de boxe} | {Ballon de foot}
Dans quel sport brille Antoine Dupont ? | {Ballon de rugby} | {Ballon de foot} | {Ballon de volley} | {Ping-pong} | {Ballon de basket}
De quel pays vient Rafael Nadal ? | {Espagne} | {Portugal} | {Argentine} | {Italie} | {Mexique}
De quel pays vient Roger Federer ? | {Suisse} | {Autriche} | {Allemagne} | {Belgique} | {Suède}
De quel pays vient Novak Djokovic ? | {Serbie} | {Croatie} | {Russie} | {Slovénie} | {Slovaquie}
Quel sport pratiquait Tony Parker ? | Le basket | Le tennis | Le rugby | Le handball | Le golf
Quel sport pratiquait Nikola Karabatic ? | Le handball | Le basket | Le volley | Le rugby | Le tennis
Quel sport pratiquent les frères Félix et Alexis Lebrun ? | {Ping-pong} | {Badminton} | {Balle de tennis} | {Hockey sur glace} | {Ballon de volley}
De quel pays sont les All Blacks ? | {Nouvelle-Zélande} | {Australie} | {Afrique du Sud} | {Angleterre} | {Fidji}
Comment s'appelle la danse des All Blacks avant le match ? | Le haka | La samba | Le limbo | La capoeira | Le tamouré
Au rugby, dans quel sens a-t-on le droit de passer le ballon à la main ? | Vers l'arrière | Vers l'avant | Vers le haut seulement | Dans tous les sens | Vers le banc
Que doit faire un basketteur pour avancer avec le ballon ? | Dribbler | Courir en le portant | Le cacher sous son maillot | Sauter à cloche-pied | Le pousser du pied
{Terrain de basket}Quel sport se joue sur ce terrain ? | Le basket | Le handball | Le volley | Le tennis | Le badminton
{Terrain de tennis}Quel sport se joue sur ce terrain ? | Le tennis | Le volley | Le basket | Le squash | Le handball
De quel pays vient le géant Victor Wembanyama ? | {France} | {États-Unis} | {Canada} | {Belgique} | {Sénégal} // Il mesure plus de 2,20 m !
{Boule de bowling}Combien de quilles faut-il faire tomber d'un coup pour un strike ? | 10 | 6 | 8 | 9 | 12
Comment appelle-t-on un service gagnant que l'adversaire ne touche pas ? | Un ace | Un smash | Un lob | Un let | Un slice
Dans quel sport peut-on frapper un home run ? | {Balle de baseball} | {Ballon de volley} | {Ballon de basket} | {Boule de billard} | {Drapeau de golf}
Au tennis, comment s'appelle le score quand les deux joueurs sont à 40 ? | Égalité | Match nul | Prolongation | Pat | Mi-temps
Avec quoi un joueur de volley touche-t-il surtout le ballon ? | Les mains | Une raquette | Une batte | Une crosse | Les coudes seulement
Dans quoi tombe la boule numéro 8 pour finir la partie ? | Une poche du billard | Un trou de golf | Un panier | Un filet | Une rigole

== ballons 2
À quelle hauteur se trouve le cercle d'un panier de basket ? | 3,05 m | 2,50 m | 2,80 m | 3,50 m | 4 m
Combien de points vaut un essai au rugby à XV ? | 5 | 3 | 4 | 6 | 7
Combien de points rapporte la transformation d'un essai ? | 2 | 1 | 3 | 4 | 5
Quel pays ne joue pas le Tournoi des Six Nations ? | {Géorgie} | {Italie} | {Écosse} | {Pays de Galles} | {Irlande}
Quel est l'emblème du XV d'Angleterre ? | {Rose} | {Trèfle} | {Coq} | {Lion} | {Tournesol}
Quel est l'emblème du XV d'Irlande ? | {Trèfle} | {Rose} | {Tulipe} | {Coq} | {Feuille d'érable}
Quel animal ressemble le plus à celui des Wallabies, les rugbymen australiens ? | {Kangourou} | {Koala} | {Cerf} | {Tigre} | {Taureau}
Quel pays joue sous le nom de Springboks ? | {Afrique du Sud} | {Nouvelle-Zélande} | {Australie} | {Argentine} | {Géorgie}
Quel animal est l'emblème de l'équipe NBA de Chicago ? | {Taureau} | {Ours} | {Loup} | {Cerf} | {Cheval} // Bulls veut dire taureaux.
Quel animal est l'emblème de l'équipe NBA de Toronto ? | {Dinosaure} | {Ours} | {Aigle} | {Loup} | {Tigre} // Les Raptors sont nés juste après la sortie d'un célèbre film de dinosaures.
Quel animal est l'emblème de l'équipe NBA de Milwaukee ? | {Cerf} | {Taureau} | {Cheval} | {Ours} | {Lion} // Un « buck » est un cerf mâle.
Quel animal est l'emblème de l'équipe NBA de Memphis ? | {Ours} | {Loup} | {Tigre} | {Taureau} | {Éléphant} // Les Grizzlies jouaient à l'origine à Vancouver.
Quelle équipe NBA joue à Los Angeles en violet et or ? | Les Lakers | Les Celtics | Les Knicks | Les Bulls | Les Spurs
Dans quelle ville jouent les Celtics ? | Boston | Chicago | Miami | Dallas | Détroit
Dans quelle équipe NBA Victor Wembanyama a-t-il été choisi en 2023 ? | San Antonio Spurs | Los Angeles Lakers | Golden State Warriors | Miami Heat | Chicago Bulls
Quelle équipe a gagné le titre NBA 2026, 53 ans après le précédent ? | Les New York Knicks | Les San Antonio Spurs | Les Boston Celtics | Les Phoenix Suns | Les Chicago Bulls
Combien de temps dure un quart-temps en NBA ? | 12 minutes | 8 minutes | 10 minutes | 15 minutes | 20 minutes
Combien de temps dure une mi-temps au handball ? | 30 minutes | 20 minutes | 25 minutes | 40 minutes | 45 minutes
En combien de points se joue un set normal au volley-ball ? | 25 | 11 | 15 | 20 | 21
Au volley, comment s'appelle le défenseur qui porte un maillot différent ? | Le libéro | Le pivot | Le demi | Le talon | Le meneur
Quel tournoi du Grand Chelem se joue sur gazon ? | Wimbledon | Roland-Garros | L'US Open | L'Open d'Australie | Monte-Carlo
Quel fruit mange-t-on traditionnellement avec de la crème à Wimbledon ? | {Fraise} | {Pêche} | {Pomme} | {Cerises} | {Banane}
Dans quelle ville se joue l'US Open de tennis ? | New York | Los Angeles | Miami | Chicago | Boston
Dans quelle ville se joue l'Open d'Australie ? | Melbourne | Sydney | Brisbane | Perth | Canberra
Combien de fois Rafael Nadal a-t-il gagné Roland-Garros ? | 14 | 8 | 10 | 12 | 16
Quel Français a gagné Roland-Garros en 1983 ? | Yannick Noah | Henri Leconte | Guy Forget | Cédric Pioline | Jo-Wilfried Tsonga
Quel tournoi du Grand Chelem Marion Bartoli a-t-elle gagné en 2013 ? | Wimbledon | Roland-Garros | L'US Open | L'Open d'Australie | Aucun
Au golf, comment appelle-t-on un coup de moins que le par ? | Un birdie | Un bogey | Un putt | Un swing | Un green
Quel oiseau donne son nom à un score de deux coups sous le par ? | {Aigle} | {Canard} | {Hibou} | {Paon} | {Perroquet} // On dit un « eagle ».
Comment s'appelle la grande finale du football américain ? | Le Super Bowl | La Stanley Cup | Les World Series | La Ryder Cup | Le Final Four
Combien de points vaut un touchdown ? | 6 | 3 | 5 | 7 | 10
De quel pays venait la star du rugby Jonah Lomu ? | {Nouvelle-Zélande} | {Australie} | {Fidji} | {Afrique du Sud} | {Angleterre}
{Terrain de handball}Quel sport se joue sur ce terrain ? | Le handball | Le basket | Le volley | Le tennis | Le football
{Terrain de volley}Quel sport se joue sur ce terrain ? | Le volley | Le tennis | Le handball | Le basket | Le badminton
{Terrain de baseball}Quel sport se joue sur ce terrain ? | Le baseball | Le cricket | Le golf | Le rugby | Le hockey sur gazon
{Poteaux de rugby}Dans quel sport trouve-t-on ces poteaux ? | Le rugby | Le football américain | Le handball | Le hockey | Le football
Quel trophée soulève le champion de France de rugby ? | Le Bouclier de Brennus | Le Saladier d'argent | La Coupe Webb Ellis | Le Ballon d'Or | La Coupe Stanley
Quel numéro porte le demi de mêlée au rugby ? | 9 | 7 | 10 | 12 | 15

== ballons 3
Qui a inventé le basket en 1891 ? | James Naismith | William Morgan | Webb Ellis | Abner Doubleday | Walter Camp
Quels fruits contenaient les paniers utilisés pour le premier match de basket ? | {Pêche} | {Pomme} | {Cerises} | {Raisin} | {Banane} // Il fallait monter à l'échelle pour récupérer le ballon !
Quel était le premier nom du volley-ball ? | Mintonette | Poona | Netball | Sphairistikè | Rounders
Qui a marqué 100 points dans un seul match NBA, en 1962 ? | Wilt Chamberlain | Bill Russell | Michael Jordan | Kareem Abdul-Jabbar | Kobe Bryant
Combien de temps a duré le match de tennis Isner-Mahut à Wimbledon en 2010 ? | 11 h 05 | 6 h 33 | 7 h 42 | 8 h 11 | 9 h 58 // Sur trois jours !
Quel était le score du dernier set entre Isner et Mahut ? | 70-68 | 22-20 | 38-36 | 50-48 | 101-99
Quel pays a battu la France 8-7 en finale de la Coupe du monde de rugby 2011 ? | {Nouvelle-Zélande} | {Australie} | {Afrique du Sud} | {Angleterre} | {Pays de Galles}
Quel pays a gagné la Coupe du monde de rugby 2023 en France ? | {Afrique du Sud} | {Nouvelle-Zélande} | {Angleterre} | {Irlande} | {Argentine} // 12-11 en finale contre les All Blacks.
Qui a offert la Coupe du monde 2003 à l'Angleterre d'un drop du pied droit ? | Jonny Wilkinson | Martin Johnson | Lawrence Dallaglio | Owen Farrell | Dan Carter
Quel président a remis la Coupe du monde de rugby 1995 en maillot des Springboks ? | Nelson Mandela | Frederik de Klerk | Thabo Mbeki | Desmond Tutu | Jacques Chirac
Quel pays a gagné la première Coupe du monde de rugby, en 1987 ? | {Nouvelle-Zélande} | {France} | {Australie} | {Pays de Galles} | {Angleterre} // La France avait perdu la finale.
De quel pays était Rod Laver, auteur de deux Grands Chelems complets ? | {Australie} | {États-Unis} | {Royaume-Uni} | {Nouvelle-Zélande} | {Suède}
Qui a réussi le Grand Chelem et l'or olympique la même année, en 1988 ? | Steffi Graf | Martina Navratilova | Chris Evert | Monica Seles | Gabriela Sabatini
Quelle championne de tennis des années 1920 était surnommée « la Divine » ? | Suzanne Lenglen | Simonne Mathieu | Helen Wills | Françoise Dürr | Margaret Court
Quel animal était le surnom du joueur de tennis René Lacoste ? | {Crocodile} | {Tigre} | {Lion} | {Requin} | {Aigle}
Que reçoit le vainqueur du Masters de golf à Augusta ? | Une veste verte | Un maillot jaune | Une ceinture | Un chapeau blanc | Une cravate rouge
Quel sport oppose l'Europe aux États-Unis dans la Ryder Cup ? | Le golf | Le tennis | La voile | Le basket | Le billard
Dans quel pays se trouve St Andrews, le « berceau du golf » ? | {Écosse} | {Angleterre} | {Irlande} | {Pays de Galles} | {États-Unis}
Comment appelle-t-on au golf trois coups sous le par sur un trou ? | Un albatros | Un condor | Un eagle | Un bogey | Un mulligan
Aux Jeux de quelle ville a joué la « Dream Team » de basket ? | Barcelone 1992 | Séoul 1988 | Atlanta 1996 | Los Angeles 1984 | Sydney 2000
Quelle équipe de France a gagné l'or olympique à Tokyo, puis encore à Paris ? | Le volley masculin | Le basket masculin | Le handball masculin | Le rugby à 7 féminin | Le football masculin
Combien de titres de champion du monde l'équipe de France masculine de handball a-t-elle gagnés de 1995 à 2017 ? | 6 | 3 | 4 | 5 | 8
Quelle est la longueur d'un court de tennis ? | 23,77 m | 18 m | 20,50 m | 26 m | 28 m
De quel pays vient Jan-Ove Waldner, le « Mozart » du tennis de table ? | {Suède} | {Allemagne} | {Norvège} | {Autriche} | {Danemark}
Dans quel pays des officiers britanniques ont-ils découvert le poona, ancêtre du badminton ? | {Inde} | {Chine} | {Japon} | {Indonésie} | {Égypte}
Comment s'appelle le grand gant d'osier de la pelote basque ? | Le chistera | Le fronton | Le makila | Le trinquet | La pala
Quelle équipe la France a-t-elle battue à la dernière seconde à Twickenham en novembre 2026 ? | {Afrique du Sud} | {Nouvelle-Zélande} | {Angleterre} | {Irlande} | {Argentine} // Sur un essai de Théo Attissogbe, à treize contre quinze.
Qui a été élu meilleur joueur des finales NBA 2026 ? | Jalen Brunson | Victor Wembanyama | Karl-Anthony Towns | Stephen Curry | Jayson Tatum
En quelle année Tony Parker a-t-il été élu meilleur joueur des finales NBA ? | 2007 | 2003 | 2005 | 2010 | 2014
{Batte de cricket}Au cricket, combien de courses faut-il pour réussir un « century » ? | 100 | 10 | 20 | 50 | 1 000
Quel club a gagné le plus de titres de champion de France de rugby ? | Le Stade toulousain | Le Stade français | L'AS Béziers | Le SU Agen | L'ASM Clermont
{Poteaux de football américain}Dans quel sport trouve-t-on ces poteaux ? | Le football américain | Le rugby | Le hockey | Le football | Le cricket
{Terrain de badminton}Quel sport se joue sur ce terrain ? | Le badminton | Le volley | Le tennis | Le handball | Le basket

== jo 1
Combien y a-t-il d'anneaux olympiques ? | 5 | 3 | 4 | 6 | 7
Que reçoit le premier d'une épreuve olympique ? | {Médaille d'or} | {Médaille d'argent} | {Médaille de bronze} | {Coupe} | {Couronne}
Que reçoit le deuxième d'une épreuve olympique ? | {Médaille d'argent} | {Médaille d'or} | {Médaille de bronze} | {Coupe} | {Rosette}
Que reçoit le troisième d'une épreuve olympique ? | {Médaille de bronze} | {Médaille d'argent} | {Médaille d'or} | {Coupe} | {Couronne}
Tous les combien d'années ont lieu les Jeux d'été ? | 4 ans | 1 an | 2 ans | 5 ans | 10 ans
Quelle ville a accueilli les Jeux d'été 2024 ? | Paris | Londres | Tokyo | Rio | Los Angeles
Quel pays a inventé les Jeux olympiques dans l'Antiquité ? | {Grèce} | {Italie} | {Égypte} | {Turquie} | {France}
Que transporte-t-on de main en main jusqu'à la ville des Jeux ? | {Feu} | {Médaille d'or} | {Ballon de foot} | {Couronne} | {Épées}
De quel pays vient Usain Bolt ? | {Jamaïque} | {États-Unis} | {Kenya} | {Cuba} | {Canada}
Quelle course est la plus longue ? | Le marathon | Le 100 mètres | Le 800 mètres | Le 1 500 mètres | Le 10 000 mètres
Que se passent les coureurs d'un relais ? | Un témoin | Un ballon | Une médaille | Un drapeau | Un dossard
{Haltérophile}Quel sport pratique ce personnage ? | L'haltérophilie | La lutte | La gymnastique | Le lancer du poids | L'aviron
Quel sport pratique Léon Marchand ? | {Nageur} | {Cycliste} | {Coureur} | {Surfeur} | {Rameur}
Dans quelle épreuve atterrit-on dans un bac à sable ? | Le saut en longueur | Le saut en hauteur | Le saut à la perche | Le 110 mètres haies | Le trampoline
Combien d'épreuves y a-t-il dans un décathlon ? | 10 | 5 | 7 | 8 | 12
Quel sport pratique l'Américaine Simone Biles ? | La gymnastique | La natation | Le tennis | Le judo | L'escalade
Quel pays a accueilli les Jeux d'hiver 2026 ? | {Italie} | {France} | {Suisse} | {Norvège} | {Canada} // À Milan et Cortina d'Ampezzo.
Quelle distance fait un tour de piste d'athlétisme ? | 400 mètres | 100 mètres | 200 mètres | 500 mètres | 1 000 mètres
Que lance-t-on qui ressemble à une lance ? | Le javelot | Le disque | Le poids | Le marteau | Le témoin
{Piste d'athlétisme}À quoi sert cet équipement ? | À courir | À nager | À patiner | À jouer au golf | À faire du ski
Quelle couleur n'est pas celle d'un anneau olympique ? | Violet | Bleu | Jaune | Vert | Rouge // Les cinq couleurs sont bleu, jaune, noir, vert et rouge.
Où a eu lieu la cérémonie d'ouverture des Jeux de Paris 2024 ? | Sur la Seine | Au Stade de France | Au Parc des Princes | Au château de Versailles | Sur la Loire
Quel pays accueille les Jeux d'été 2028 ? | {États-Unis} | {Australie} | {Allemagne} | {Inde} | {Brésil} // À Los Angeles.
Avec quel objet mesure-t-on le temps d'un sprinteur ? | {Chronomètre} | {Boussole} | {Balance} | {Appareil photo} | {Ampoule}
Qu'utilise-t-on pour passer une barre à plus de 5 mètres de haut ? | Une perche | Un tremplin | Un trampoline | Une corde | Une échelle
Sur quoi les sprinteurs appuient-ils leurs pieds au départ ? | Des starting-blocks | Des haies | Des coussins | Des ressorts | Des patins
Quelle mascotte rouge a représenté les Jeux de Paris 2024 ? | La Phryge | La Marmotte | Le Coq Footix | Bidule le chat | L'Ours Misha // C'est un bonnet phrygien, symbole de liberté.
Comment s'appellent les Jeux des athlètes en situation de handicap ? | Les Jeux paralympiques | Les Jeux parallèles | Les Jeux mondiaux | Les Jeux de la jeunesse | Les Jeux d'hiver
{Coureur}{Coureur}{Coureur}{Coureur}Quelle épreuve se cache derrière ce rébus ? | Le relais 4 × 100 mètres | Le marathon | Le décathlon | Le 4 heures du Mans | Le pentathlon
Sur quel agrès étroit les gymnastes font-elles des saltos ? | La poutre | Le cerceau | Le tapis roulant | L'échelle | La corde à sauter
Que se passe-t-il quand un sprinteur part trop tôt ? | C'est un faux départ | Il gagne une seconde | Il court à reculons | Il change de couloir | Il repart dernier

== jo 2
Qui a relancé les Jeux olympiques à l'époque moderne ? | Pierre de Coubertin | Jules Rimet | Henri Desgrange | Gustave Eiffel | Jules Verne
Dans quelle ville ont eu lieu les premiers Jeux modernes, en 1896 ? | Athènes | Paris | Londres | Rome | Berlin
Quel est le record du monde du 100 mètres d'Usain Bolt ? | 9 s 58 | 9 s 38 | 9 s 69 | 9 s 79 | 10 s 02
Dans quelle ville Usain Bolt a-t-il établi son record du 100 mètres en 2009 ? | Berlin | Pékin | Londres | Rio | Paris
Combien de fois Paris a-t-elle accueilli les Jeux d'été ? | 3 | 1 | 2 | 4 | 5 // 1900, 1924 et 2024.
Quel pays a accueilli les Jeux « 2020 », disputés en 2021 ? | {Japon} | {Chine} | {Brésil} | {Corée du Sud} | {Russie}
Quel pays a accueilli les Jeux d'été 2008 ? | {Chine} | {Grèce} | {Japon} | {Royaume-Uni} | {Australie}
Quel pays a accueilli les Jeux d'été 2016 ? | {Brésil} | {Argentine} | {Mexique} | {Espagne} | {Royaume-Uni}
Combien de médailles d'or individuelles Léon Marchand a-t-il gagnées à Paris 2024 ? | 4 | 1 | 2 | 3 | 5
Combien de médailles d'or olympiques compte Michael Phelps ? | 23 | 9 | 13 | 18 | 28 // Et 28 médailles au total.
Quelle Française a gagné le 200 et le 400 mètres à Atlanta en 1996 ? | Marie-José Pérec | Colette Besson | Christine Arron | Muriel Hurtis | Eunice Barber
Dans quelle épreuve Renaud Lavillenie a-t-il été champion olympique en 2012 ? | Le saut à la perche | Le saut en hauteur | Le décathlon | Le triple saut | Le 110 mètres haies
Pour quel pays saute Armand Duplantis ? | {Suède} | {États-Unis} | {Norvège} | {France} | {Danemark}
D'où vient le nom du marathon ? | D'une bataille grecque | D'un roi perse | D'un plat grec | D'un dieu du vent | D'un journaliste
Quelle est la distance exacte du marathon ? | 42,195 km | 40 km | 41,5 km | 42 km | 45,195 km
Dans quelle épreuve Kevin Mayer a-t-il battu le record du monde en 2018 ? | Le décathlon | Le marathon | Le saut à la perche | Le lancer du disque | Le 400 mètres haies
Quel est le poids de la boule lancée par les hommes ? | 7,26 kg | 4 kg | 5 kg | 6,50 kg | 10 kg
Combien de haies y a-t-il sur un 110 mètres haies ? | 10 | 6 | 8 | 12 | 15
Quelle épreuve Dick Fosbury a-t-il révolutionnée en sautant sur le dos ? | Le saut en hauteur | Le saut en longueur | Le saut à la perche | Le triple saut | Le plongeon
Dans quel ordre se déroule un triathlon ? | Natation, vélo, course | Vélo, natation, course | Course, vélo, natation | Natation, course, vélo | Vélo, course, natation
Combien de médailles la France a-t-elle gagnées aux Jeux d'hiver 2026, un record ? | 23 | 9 | 14 | 15 | 31
Quel pays a terminé en tête des médailles aux Jeux d'hiver 2026 ? | {Norvège} | {États-Unis} | {Italie} | {Allemagne} | {Pays-Bas} // 41 médailles, dont 18 en or.
Quel pays accueillera les Jeux d'hiver 2030 ? | {France} | {Suisse} | {Suède} | {États-Unis} | {Japon} // Dans les Alpes françaises.
Quel pays accueillera les Jeux d'été 2032 ? | {Australie} | {Inde} | {Allemagne} | {Canada} | {Afrique du Sud} // À Brisbane.
De quel pays vient la gymnaste Nadia Comaneci ? | {Roumanie} | {Bulgarie} | {Hongrie} | {Russie} | {Ukraine}
Quel pays défile toujours en premier à la cérémonie d'ouverture ? | {Grèce} | {France} | {États-Unis} | {Allemagne} | {Suisse}
Quelle discipline a fait sa première apparition aux Jeux à Paris en 2024 ? | Le breaking | Le skateboard | L'escalade | Le surf | Le BMX
Lequel de ces sports est entré aux Jeux à Tokyo en 2021 ? | {Skateboard} | {Arc et flèche} | {Ballon de basket} | {Badminton} | {Gant de boxe}
Avec l'aide de quoi allume-t-on la flamme olympique à Olympie ? | {Soleil} | {Éclair} | {Volcan} | {Ampoule} | {Bougie} // Un miroir creux concentre ses rayons.
Quel est le premier homme passé sous les 2 heures au marathon en course officielle ? | Sabastian Sawe | Eliud Kipchoge | Kelvin Kiptum | Haile Gebrselassie | Kenenisa Bekele // 1 h 59 min 30 s à Londres, le 26 avril 2026.
Quels sont les deux mouvements de l'haltérophilie olympique ? | L'arraché et l'épaulé-jeté | Le squat et le développé | La traction et le soulevé | Le levé et le porté | La fente et le jeté-battu
Combien d'épreuves compte l'heptathlon ? | 7 | 5 | 6 | 8 | 9
Combien d'agrès y a-t-il en gymnastique artistique masculine ? | 6 | 3 | 4 | 5 | 8
Quel animal les Jeux de Paris 2024 ont-ils accueilli au château de Versailles ? | {Cheval} | {Chien} | {Taureau} | {Aigle} | {Lion} // Pour les épreuves d'équitation.

== jo 3
Quel saut a rendu Bob Beamon célèbre aux Jeux de Mexico en 1968 ? | 8,90 m en longueur | 2,24 m en hauteur | 17,39 m au triple saut | 5,40 m à la perche | 8,35 m en longueur
Qui détient le record du monde du saut en longueur depuis 1991, avec 8,95 m ? | Mike Powell | Carl Lewis | Bob Beamon | Iván Pedroso | Jesse Owens
Combien de médailles d'or Jesse Owens a-t-il gagnées à Berlin en 1936 ? | 4 | 2 | 3 | 5 | 6
De quel pays vient Javier Sotomayor, recordman du saut en hauteur avec 2,45 m ? | {Cuba} | {Espagne} | {Mexique} | {Colombie} | {Argentine}
Qui détient le record du triple saut avec 18,29 m ? | Jonathan Edwards | Christian Taylor | Teddy Tamgho | Pedro Pichardo | Willie Banks
De quel pays venait Abebe Bikila, vainqueur du marathon de Rome pieds nus ? | {Éthiopie} | {Kenya} | {Maroc} | {Ouganda} | {Algérie}
Quel exploit Emil Zátopek a-t-il réussi aux Jeux de 1952 ? | Gagner le 5 000, le 10 000 et le marathon | Gagner cinq médailles en un jour | Courir le marathon à reculons | Battre le record du 100 mètres | Gagner en course et en natation
Quelle hauteur Armand Duplantis a-t-il franchie en mars 2026 ? | 6,31 m | 6,17 m | 6,20 m | 6,25 m | 6,40 m
Pour quel pays court Sabastian Sawe, recordman du marathon ? | {Kenya} | {Éthiopie} | {Ouganda} | {Maroc} | {Érythrée}
Dans quelle station ont eu lieu les premiers Jeux d'hiver, en 1924 ? | Chamonix | Grenoble | Albertville | Saint-Moritz | Megève
Quelle ville française a accueilli les Jeux d'hiver 1992 ? | Albertville | Grenoble | Chamonix | Annecy | Gap
Combien de médailles d'or Mark Spitz a-t-il gagnées à Munich en 1972 ? | 7 | 4 | 5 | 6 | 8 // Phelps a fait mieux en 2008, avec 8.
De quel pays venait Paavo Nurmi, neuf fois champion olympique de course à pied ? | {Finlande} | {Suède} | {Norvège} | {Estonie} | {Danemark}
Pour quel pays courait Ben Johnson, disqualifié pour dopage en 1988 ? | {Canada} | {États-Unis} | {Jamaïque} | {Royaume-Uni} | {Australie}
Quel pays représentait Sergueï Bubka à la fin de sa carrière ? | {Ukraine} | {Russie} | {Pologne} | {Bulgarie} | {Biélorussie}
Qui détient le record du monde féminin du 100 mètres depuis 1988, en 10 s 49 ? | Florence Griffith-Joyner | Marion Jones | Shelly-Ann Fraser-Pryce | Elaine Thompson-Herah | Gail Devers
De quel pays vient David Rudisha, auteur d'un 800 mètres de légende en 2012 ? | {Kenya} | {Éthiopie} | {Afrique du Sud} | {Nigeria} | {Jamaïque}
Quel sport était olympique de 1900 à 1920 ? | Le tir à la corde | Le saut à l'élastique | Le lancer de tronc | La pétanque | La course en sac
Jusqu'en 1948, dans quel domaine donnait-on aussi des médailles olympiques ? | Les arts | La cuisine | Les échecs | La danse de salon | Le jardinage // Peinture, sculpture, musique, littérature et architecture.
Combien de médailles d'or le fondeur Johannes Klæbo a-t-il gagnées aux Jeux de 2026 ? | 6 | 3 | 4 | 5 | 7 // Six courses, six titres.
Pourquoi les Jeux de 1916 n'ont-ils pas eu lieu ? | À cause de la guerre | À cause d'une épidémie | Faute d'argent | À cause d'un volcan | À cause d'une grève
Pour quels Jeux a-t-on organisé le premier relais de la flamme ? | Berlin 1936 | Paris 1924 | Amsterdam 1928 | Los Angeles 1932 | Londres 1948
Dans quel pays le drapeau aux cinq anneaux a-t-il flotté pour la première fois aux Jeux, en 1920 ? | {Belgique} | {France} | {Suède} | {Royaume-Uni} | {Suisse} // C'était à Anvers.
Quelle Française a gagné le 400 mètres à Mexico en 1968 ? | Colette Besson | Marie-José Pérec | Monique Noirot | Nicole Duclos | Kiki Caron
Quelle course Alain Mimoun a-t-il gagnée aux Jeux de Melbourne en 1956 ? | Le marathon | Le 5 000 mètres | Le 10 000 mètres | Le 3 000 mètres steeple | Le 1 500 mètres
Dans quelle épreuve Guy Drut a-t-il gagné l'or à Montréal en 1976 ? | Le 110 mètres haies | Le 400 mètres haies | Le 100 mètres | Le décathlon | Le saut à la perche
Quel Français a gagné la perche aux Jeux d'Atlanta en 1996 ? | Jean Galfione | Thierry Vigneron | Pierre Quinon | Renaud Lavillenie | Romain Mesnil
En 1956, dans quel pays a-t-on organisé l'équitation des Jeux de Melbourne ? | {Suède} | {Royaume-Uni} | {Nouvelle-Zélande} | {France} | {Pays-Bas} // La quarantaine australienne empêchait de faire venir les chevaux.
De quel instrument jouait Micheline Ostermeyer, championne olympique du poids en 1948 ? | {Piano} | {Violon} | {Guitare} | {Trompette} | {Tambour}
Combien pèse un javelot masculin ? | 800 g | 400 g | 600 g | 1 kg | 1,5 kg
Quelle Française a gagné le triathlon à Paris en 2024 ? | Cassandre Beaugrand | Emma Lombardi | Pauline Ferrand-Prévot | Léonie Périault | Clarisse Agbégnénou
Qu'a affiché le tableau quand Nadia Comaneci a obtenu le premier 10 parfait, en 1976 ? | 1.00 | 10.0 | 0.10 | 9.99 | Rien du tout // Le tableau n'était pas prévu pour afficher un 10.
De quel pays venait Dorando Pietri, aidé par les juges à finir le marathon de 1908 ? | {Italie} | {Grèce} | {Espagne} | {Argentine} | {Portugal}

== roues 1
Quel maillot porte le premier du classement général du Tour de France ? | {Maillot jaune} | {Maillot vert} | {Maillot à pois} | {Maillot blanc} | {Maillot rose}
Quel maillot porte le meilleur grimpeur du Tour de France ? | {Maillot à pois} | {Maillot jaune} | {Maillot vert} | {Maillot blanc} | {Maillot arc-en-ciel}
Quel drapeau annonce la fin d'une course automobile ? | {Drapeau à damier} | {Drapeau rouge} | {Drapeau jaune} | {Drapeau bleu} | {Drapeau vert}
Quel drapeau arrête la course en Formule 1 ? | {Drapeau rouge} | {Drapeau vert} | {Drapeau bleu} | {Drapeau jaune} | {Drapeau à damier}
Avec quel véhicule court-on en Formule 1 ? | {Voiture de course} | {Moto} | {Vélo} | {Tracteur} | {Voiture}
De quel pays vient Lewis Hamilton ? | {Royaume-Uni} | {États-Unis} | {Australie} | {Canada} | {Irlande}
De quel pays vient Tadej Pogacar ? | {Slovénie} | {Slovaquie} | {Croatie} | {Pologne} | {Danemark}
De quel pays vient Max Verstappen ? | {Pays-Bas} | {Allemagne} | {Belgique} | {Danemark} | {Autriche}
De quel pays vient Charles Leclerc ? | {Monaco} | {France} | {Italie} | {Suisse} | {Espagne}
Combien d'heures dure la célèbre course du Mans ? | 24 | 6 | 10 | 12 | 48
Où les pilotes de F1 s'arrêtent-ils pour changer de pneus ? | Aux stands | Au garage du coin | Sur le podium | Dans la chicane | À la station-service
Quelle est la couleur historique des Ferrari de course ? | Rouge | Bleu | Vert | Argent | Orange
Quel animal figure sur l'écusson de Ferrari ? | {Cheval} | {Taureau} | {Lion} | {Aigle} | {Tigre}
Comment appelle-t-on la première place sur la grille de départ ? | La pole position | Le podium | La chicane | Le fast lap | La première ligne droite
Comment appelle-t-on le grand groupe de coureurs cyclistes ? | Le peloton | Le troupeau | Le convoi | La meute | Le wagon
Pendant quel mois se court surtout le Tour de France ? | Juillet | Avril | Mai | Septembre | Octobre
Sur quelle avenue se termine le plus souvent le Tour de France ? | Les Champs-Élysées | La Promenade des Anglais | La Canebière | L'avenue Foch | Le boulevard Périphérique
Que veut dire VTT ? | Vélo tout-terrain | Vélo très technique | Vitesse tout temps | Vélo de tourisme | Vite tout droit
Dans un rallye, qui lit les notes à côté du pilote ? | Le copilote | Le mécanicien | L'arbitre | Le capitaine | Le navigateur du Tour
Comment appelle-t-on la piste ovale où l'on court à vélo ? | Un vélodrome | Un hippodrome | Un autodrome | Un aérodrome | Un boulodrome
Quel Grand Prix de F1 se court dans les rues, au bord de la Méditerranée ? | {Monaco} | {Belgique} | {Royaume-Uni} | {Japon} | {Autriche}
Quel sport se pratique sur une moto avec des bosses et de la boue ? | Le motocross | Le karting | Le keirin | Le drift | Le side-car
Comment appelle-t-on une étape où chacun part seul contre le chronomètre ? | Un contre-la-montre | Un critérium | Une échappée | Un prologue de groupe | Un sprint
Quel véhicule pilote Fabio Quartararo ? | {Moto} | {Voiture de course} | {Vélo} | {Hors-bord} | {Tracteur}
Dans quelle discipline Sébastien Loeb est-il devenu une légende ? | Le rallye | La Formule 1 | La moto | Le cyclisme | Le karting
Que fait la voiture de sécurité en Formule 1 ? | Elle ralentit la course | Elle double tout le monde | Elle apporte l'essence | Elle filme la course | Elle remorque le dernier
Quel équipement est obligatoire sur la tête d'un pilote ? | Un casque | Une casquette | Un bonnet | Un chapeau | Un bandeau
{Cycliste VTT}Quel sport pratique ce personnage ? | Le VTT | Le motocross | Le cyclisme sur piste | L'équitation | Le skateboard
{Drapeau à damier}{Voiture de course}Quel sport se cache derrière ce rébus ? | La Formule 1 | Les échecs | Le vélo | Le rallye à pied | Le golf
Quel petit véhicule les futurs pilotes conduisent-ils dès l'enfance ? | Un kart | Un quad de police | Un camion | Une caravane | Un tracteur
Comment appelle-t-on un petit groupe parti devant le peloton ? | Une échappée | Une bordure | Une cassure | Une voiture-balai | Une musette

== roues 2
Combien d'étapes compte le Tour de France masculin d'aujourd'hui ? | 21 | 10 | 15 | 18 | 25
Quel maillot porte le premier du classement par points du Tour de France ? | {Maillot vert} | {Maillot jaune} | {Maillot à pois} | {Maillot blanc} | {Maillot rouge}
Quel maillot porte le meilleur jeune du Tour de France ? | {Maillot blanc} | {Maillot vert} | {Maillot jaune} | {Maillot rose} | {Maillot à pois}
Quel maillot porte le leader du Tour d'Italie ? | {Maillot rose} | {Maillot jaune} | {Maillot rouge} | {Maillot vert} | {Maillot blanc} // La couleur du journal sportif italien qui a créé la course.
Quel maillot porte le leader du Tour d'Espagne ? | {Maillot rouge} | {Maillot rose} | {Maillot jaune} | {Maillot vert} | {Maillot blanc}
Quel maillot porte le champion du monde de cyclisme ? | {Maillot arc-en-ciel} | {Maillot jaune} | {Maillot rose} | {Maillot à pois} | {Maillot rouge}
Comment appelle-t-on le dernier du classement général du Tour de France ? | La lanterne rouge | La voiture-balai | Le bonnet d'âne | Le maillot noir | La queue de comète
Quel est le surnom de la course Paris-Roubaix ? | L'enfer du Nord | La Doyenne | La Primavera | La reine des neiges | Le géant de Provence
Quel trophée reçoit le vainqueur de Paris-Roubaix ? | Un pavé | Un vase | Une chope | Un beffroi en or | Un guidon
Combien de virages numérotés compte la montée de l'Alpe d'Huez ? | 21 | 11 | 15 | 18 | 27
Quel animal était le surnom de Bernard Hinault ? | {Blaireau} | {Renard} | {Aigle} | {Loup} | {Sanglier}
De quel pays vient Eddy Merckx, surnommé « le Cannibale » ? | {Belgique} | {Pays-Bas} | {Luxembourg} | {France} | {Suisse}
Quel coureur adoré des Français n'a jamais gagné le Tour, malgré huit podiums ? | Raymond Poulidor | Jacques Anquetil | Laurent Fignon | Louison Bobet | Richard Virenque
De quel pays vient Kimi Antonelli, champion du monde de F1 en 2026 ? | {Italie} | {Finlande} | {Espagne} | {Brésil} | {Argentine} // À 20 ans et 68 jours, il est le plus jeune champion de l'histoire.
Qui a été champion du monde de Formule 1 en 2025 ? | Lando Norris | Max Verstappen | Oscar Piastri | Charles Leclerc | George Russell
Combien de titres mondiaux ont gagné Michael Schumacher et Lewis Hamilton, à égalité ? | 7 | 4 | 5 | 6 | 8
De quel pays venait Ayrton Senna ? | {Brésil} | {Argentine} | {Portugal} | {Espagne} | {Italie}
Combien de titres de champion du monde Alain Prost a-t-il gagnés ? | 4 | 1 | 2 | 3 | 5
Dans quel pays se trouve le circuit de Spa-Francorchamps ? | {Belgique} | {France} | {Allemagne} | {Pays-Bas} | {Luxembourg}
Dans quel pays se trouve le circuit de Monza ? | {Italie} | {Espagne} | {Monaco} | {Brésil} | {Portugal}
Dans quel pays se trouve le circuit de Suzuka ? | {Japon} | {Chine} | {Corée du Sud} | {Singapour} | {Malaisie}
Quel drapeau demande à un pilote de F1 de se laisser dépasser ? | {Drapeau bleu} | {Drapeau jaune} | {Drapeau vert} | {Drapeau rouge} | {Drapeau noir}
Quel drapeau signale un danger sur la piste ? | {Drapeau jaune} | {Drapeau bleu} | {Drapeau vert} | {Drapeau à damier} | {Drapeau noir}
Combien de points rapporte une victoire en Grand Prix de F1 depuis 2010 ? | 25 | 10 | 15 | 20 | 30
Combien de titres mondiaux des rallyes Sébastien Loeb a-t-il gagnés ? | 9 | 5 | 6 | 7 | 12
Quel numéro portait la légende de la moto Valentino Rossi ? | 46 | 1 | 27 | 58 | 93
De quel pays vient le pilote de moto Marc Márquez ? | {Espagne} | {Italie} | {Portugal} | {Argentine} | {Mexique}
Quel Français a été champion du monde MotoGP en 2021 ? | Fabio Quartararo | Johann Zarco | Loris Baz | Randy de Puniet | Olivier Jacque
De quel pays Dakar, arrivée du célèbre rallye, est-elle la capitale ? | {Sénégal} | {Mali} | {Maroc} | {Tunisie} | {Mauritanie}
En quelle année a eu lieu le premier Tour de France ? | 1903 | 1889 | 1896 | 1910 | 1919
À quoi sert le « halo » d'une Formule 1 ? | À protéger la tête du pilote | À éclairer la piste | À refroidir le moteur | À communiquer par radio | À freiner plus fort
Quelle Française a gagné le Tour de France Femmes 2025 ? | Pauline Ferrand-Prévot | Juliette Labous | Jeannie Longo | Audrey Cordon-Ragot | Évita Muzic
Quelle montagne est surnommée le Géant de Provence ? | Le mont Ventoux | Le Galibier | Le Tourmalet | Le puy de Dôme | L'Izoard
Combien de Tours de France Tadej Pogacar comptait-il après sa victoire de 2026 ? | 5 | 2 | 3 | 4 | 6
Quelle course de moto de 24 heures est l'une des plus anciennes de France ? | Le Bol d'or | Le Super Bowl | Le Tourist Trophy | La Primavera | Le Trophée Andros

== roues 3
Qui a gagné le premier Tour de France, en 1903 ? | Maurice Garin | Henri Desgrange | Lucien Petit-Breton | Octave Lapize | Eugène Christophe
Quel métier exerçait Maurice Garin, premier vainqueur du Tour, dans sa jeunesse ? | Ramoneur | Boulanger | Facteur | Mineur | Forgeron
De combien de secondes LeMond a-t-il battu Fignon sur le Tour 1989 ? | 8 | 1 | 23 | 38 | 58
Qui détient le record de victoires d'étape sur le Tour de France, avec 35 ? | Mark Cavendish | Eddy Merckx | Bernard Hinault | Peter Sagan | André Leducq
Pourquoi le maillot du leader du Tour est-il jaune ? | Comme le papier du journal L'Auto | Comme le soleil de juillet | Comme les tournesols | Comme l'or olympique | Comme le blé des champs
Qui fut le premier à gagner cinq Tours de France ? | Jacques Anquetil | Eddy Merckx | Louison Bobet | Fausto Coppi | Bernard Hinault
De quel pays vient Miguel Indurain, vainqueur de cinq Tours d'affilée ? | {Espagne} | {Colombie} | {Italie} | {Portugal} | {Mexique}
De quel pays venait Juan Manuel Fangio, cinq fois champion du monde de F1 ? | {Argentine} | {Italie} | {Brésil} | {Uruguay} | {Espagne}
Qui fut le premier champion du monde de Formule 1, en 1950 ? | Giuseppe Farina | Juan Manuel Fangio | Alberto Ascari | Stirling Moss | Jack Brabham
Sur quel circuit Ayrton Senna a-t-il trouvé la mort en 1994 ? | Imola | Monza | Interlagos | Silverstone | Estoril
Qui était le plus jeune champion du monde de F1 avant Kimi Antonelli ? | Sebastian Vettel | Lewis Hamilton | Max Verstappen | Fernando Alonso | Emerson Fittipaldi
Pour quelle écurie Kimi Antonelli a-t-il été champion en 2026 ? | Mercedes | Ferrari | McLaren | Red Bull | Alpine
Quelle particularité avait la Tyrrell P34 de 1976 ? | Six roues | Deux moteurs | Pas de volant | Trois sièges | Un toit vitré
Qui est le seul pilote à avoir gagné la triple couronne du sport automobile ? | Graham Hill | Juan Pablo Montoya | Fernando Alonso | Jim Clark | Mario Andretti // Monaco (ou le titre de F1), les 500 miles d'Indianapolis et Le Mans.
De quel pays vient Tom Kristensen, neuf fois vainqueur des 24 Heures du Mans ? | {Danemark} | {Suède} | {Allemagne} | {Norvège} | {Pays-Bas}
Quel Français a gagné le Grand Prix de Monaco 1996, terminé par trois voitures ? | Olivier Panis | Jean Alesi | Alain Prost | Jacques Laffite | Romain Grosjean
Sur quel circuit Pierre Gasly a-t-il gagné son premier Grand Prix, en 2020 ? | Monza | Spa | Monaco | Silverstone | Bakou
De quel pays vient Giacomo Agostini, quinze fois champion du monde de moto ? | {Italie} | {Espagne} | {Brésil} | {Suisse} | {Argentine}
Qui a créé le rallye Paris-Dakar ? | Thierry Sabine | Hubert Auriol | Cyril Neveu | Jean Todt | Gérard Larrousse
Quel pilote est surnommé « Monsieur Dakar » ? | Stéphane Peterhansel | Ari Vatanen | Luc Alphand | Sébastien Loeb | Cyril Despres // Il a gagné à moto et en voiture.
Pour quel pays Filippo Ganna a-t-il battu le record de l'heure cycliste en 2022 ? | {Italie} | {Belgique} | {Suisse} | {Espagne} | {Royaume-Uni} // 56,792 km en une heure.
Dans quelle ville Bernard Hinault est-il devenu champion du monde en 1980 ? | Sallanches | Plouay | Chambéry | Besançon | Roubaix
De quel pays vient Stephen Roche, vainqueur du Giro, du Tour et du Mondial en 1987 ? | {Irlande} | {Écosse} | {Australie} | {États-Unis} | {Angleterre}
Quel jeune Français a gagné le Tour de Lombardie en octobre 2026 ? | Paul Seixas | Lenny Martinez | Romain Grégoire | Kévin Vauquelin | Julian Alaphilippe // À 20 ans, le plus jeune vainqueur de la course.
Quel objet résume le surnom du Tour de Lombardie, couru en octobre ? | {Feuille morte} | {Tournesol} | {Rose} | {Soleil} | {Flocon} // C'est la « classique des feuilles mortes ».
De quel pays vient Wout van Aert, vainqueur de Paris-Roubaix 2026 ? | {Belgique} | {Pays-Bas} | {Danemark} | {Allemagne} | {Luxembourg}
Quelle course traverse la trouée d'Arenberg ? | Paris-Roubaix | Milan-San Remo | Liège-Bastogne-Liège | Le Tour des Flandres | Paris-Nice
Combien de fois Ayrton Senna a-t-il gagné le Grand Prix de Monaco ? | 6 | 3 | 4 | 5 | 8
Que boit traditionnellement le vainqueur des 500 miles d'Indianapolis ? | {Verre de lait} | {Champagne} | {Café} | {Thé} | {Jus de fruits}
Que doit faire un pilote qui voit un drapeau noir à rond orange avec son numéro ? | Rentrer au stand, sa voiture est abîmée | Laisser passer le premier | Accélérer | Abandonner pour tricherie | Changer de pilote
De quelle couleur sont marqués les pneus F1 pour forte pluie ? | Bleu | Rouge | Jaune | Vert | Blanc // Le vert est réservé aux pneus intermédiaires.
Dans quelle discipline sur piste les cyclistes suivent-ils d'abord un petit cyclomoteur ? | Le keirin | L'américaine | L'omnium | La poursuite | Le kilomètre
Quel col le Tour de France a-t-il franchi pour la première fois en 1910 ? | Le Tourmalet | Le Galibier | L'Izoard | Le Ventoux | L'Alpe d'Huez // Octave Lapize aurait traité les organisateurs d'assassins !

== glisse 1
Quel vêtement porte Teddy Riner pour son sport ? | {Kimono} | {Gant de boxe} | {Patin à glace} | {Maillot de bain} | {Maillot de course}
Dans quel pays le judo a-t-il été inventé ? | {Japon} | {Chine} | {Corée du Sud} | {Brésil} | {Thaïlande}
Quelle ceinture porte un débutant au judo ? | {Ceinture blanche} | {Ceinture noire} | {Ceinture verte} | {Ceinture bleue} | {Ceinture marron}
Quelle ceinture vient après la ceinture marron au judo ? | {Ceinture noire} | {Ceinture bleue} | {Ceinture orange} | {Ceinture jaune} | {Ceinture verte}
Quel sport se pratique debout sur une planche, sur les vagues ? | {Surfeur} | {Snowboardeur} | {Rameur} | {Nageur} | {Skieur}
Que porte un boxeur aux mains ? | {Gant de boxe} | {Chaussons de danse} | {Bague} | {Montre} | {Bouclier}
Comment s'appelle l'endroit où combattent les boxeurs ? | Un ring | Un tatami | Un court | Une piste | Un bassin
Quelle est la couleur des pistes de ski les plus faciles ? | Verte | Bleue | Rouge | Noire | Jaune
Quelle est la couleur des pistes de ski les plus difficiles ? | Noire | Verte | Bleue | Rouge | Violette
Quel animal donne son nom à une nage ? | {Papillon} | {Requin} | {Pieuvre} | {Tortue} | {Pingouin}
À quel animal fait penser le mouvement des jambes en brasse ? | {Grenouille} | {Cheval} | {Serpent} | {Canard} | {Crabe}
Comment s'appelle la nage où l'on regarde le plafond ? | Le dos crawlé | La brasse | Le papillon | Le crawl | La nage indienne
Que porte-t-on aux pieds pour le hockey sur glace ? | {Patin à glace} | {Patins à roulettes} | {Skis} | {Chaussure de course} | {Chaussons de danse}
Que frappe-t-on au hockey sur glace ? | Un palet | Une balle jaune | Un volant | Une boule | Un ballon
Avec quoi frotte-t-on la glace au curling ? | {Balai} | {Hockey sur glace} | {Pinceau} | {Hache} | {Skis}
{Pierre de curling}Dans quel sport fait-on glisser cet objet ? | Le curling | Le bowling | La pétanque | Le hockey | Le billard
{Escrimeur}Quel sport pratique ce personnage ? | L'escrime | Le karaté | Le tir à l'arc | La boxe | Le golf
Avec quel animal pratique-t-on l'équitation ? | {Cheval} | {Taureau} | {Chien} | {Cerf} | {Éléphant}
{Voilier}Quel sport pratique-t-on avec ce bateau ? | La voile | L'aviron | Le canoë | Le surf | Le ski nautique
Quel pays est célèbre pour ses lutteurs de sumo ? | {Japon} | {Chine} | {Inde} | {Corée du Sud} | {Russie}
Quelle course fait le tour du monde à la voile en solitaire ? | Le Vendée Globe | Le Tour de France | La Coupe Davis | Le Dakar | La Transjurassienne
{Grimpeur}Quel sport pratique ce personnage ? | L'escalade | La spéléologie | Le parachutisme | La gymnastique | Le trampoline
Quels sont les deux sports du biathlon ? | Le ski de fond et le tir | Le ski et la luge | La course et le vélo | La natation et le tir | Le patin et le saut
Comment avance un skieur nautique ? | Un bateau le tire | Il rame | Une voile le pousse | Un cheval le tire | Il bat des jambes
Quel objet permet de descendre doucement du ciel après un saut d'avion ? | {Parachute} | {Cerf-volant} | {Parapluie} | {Ballon gonflable} | {Frisbee}
Avec quoi un plongeur regarde-t-il sous l'eau ? | {Masque de plongée} | {Appareil photo} | {Lampe torche} | {Boule de cristal} | {Bouclier}
Quel sport a rendu célèbres Laure et Florent Manaudou ? | La natation | Le judo | Le ski | L'escrime | La voile
Que tient-on dans les mains pour avancer en canoë ? | Une pagaie | Un gouvernail | Une perche de saut | Un volant | Une crosse
Que veut dire K.-O. à la boxe ? | L'adversaire ne se relève pas à temps | Le combat est nul | Le round est fini | Le gant est cassé | L'arbitre a gagné
Quel sport consiste à passer entre des piquets le plus vite possible à ski ? | Le slalom | Le saut à ski | Le ski de fond | Le biathlon | Le curling
{Water-polo}Où se joue ce sport de ballon ? | Dans une piscine | Sur la plage | Sur la glace | Dans un gymnase | Dans une rivière
Que cherche-t-on à toucher au tir à l'arc ? | {Cible} | {Pomme} | {Ballon gonflable} | {Bouclier} | {Étoile}

== glisse 2
Comment s'appelle la victoire parfaite et immédiate au judo ? | L'ippon | Le waza-ari | Le hajime | Le kata | Le dan
Quelle ceinture vient juste après l'orange au judo en France ? | {Ceinture verte} | {Ceinture bleue} | {Ceinture jaune} | {Ceinture marron} | {Ceinture noire}
Comment s'appelle le tapis sur lequel combattent les judokas ? | Le tatami | Le dojo | Le futon | Le ring | Le sensei
De quel pays vient la capoeira ? | {Brésil} | {Portugal} | {Cuba} | {Mexique} | {Sénégal}
De quel pays vient la boxe muay-thaï ? | {Thaïlande} | {Vietnam} | {Japon} | {Indonésie} | {Chine}
De quel pays vient le taekwondo ? | {Corée du Sud} | {Japon} | {Chine} | {Thaïlande} | {Vietnam}
Quel était le nom de naissance de Mohamed Ali ? | Cassius Clay | Joe Frazier | George Foreman | Sonny Liston | Malcolm Little
{Papillon}{Abeille}Quel boxeur disait flotter comme l'un et piquer comme l'autre ? | Mohamed Ali | Mike Tyson | Rocky Marciano | Marcel Cerdan | Joe Louis
Combien de temps dure un round de boxe professionnelle masculine ? | 3 minutes | 1 minute | 2 minutes | 5 minutes | 10 minutes
Quelles sont les trois armes de l'escrime ? | Fleuret, épée et sabre | Dague, épée et lance | Fleuret, rapière et hache | Sabre, katana et épée | Épée, bâton et bouclier
Quelle est l'épreuve la plus rapide du ski alpin ? | La descente | Le slalom | Le slalom géant | Le super-G | Le combiné
Combien de cibles un biathlète vise-t-il à chaque passage au tir ? | 5 | 3 | 4 | 6 | 10
Quel sport pratiquait Martin Fourcade ? | Le biathlon | Le ski alpin | Le snowboard | Le saut à ski | Le patinage
Combien de médailles d'or Jean-Claude Killy a-t-il gagnées à Grenoble en 1968 ? | 3 | 1 | 2 | 4 | 5
Dans quel pays se court la terrible descente de Kitzbühel ? | {Autriche} | {Suisse} | {Allemagne} | {Italie} | {France}
De quel pays vient le curling ? | {Écosse} | {Canada} | {Suède} | {Suisse} | {Norvège}
De quel pays vient Kelly Slater, onze fois champion du monde de surf ? | {États-Unis} | {Australie} | {Brésil} | {Afrique du Sud} | {France}
Où ont eu lieu les épreuves de surf des Jeux de Paris 2024 ? | À Tahiti | À Biarritz | À Lacanau | À La Réunion | À Hawaï // Sur la vague de Teahupo'o, à plus de 15 000 km de Paris.
Quel Français a gagné l'or en surf en 2024 ? | Kauli Vaast | Jérémy Florès | Joan Duru | Michel Bourez | Justin Becret
Par quelle nage commence une course individuelle de quatre nages ? | Le papillon | Le dos | La brasse | Le crawl | La nage libre
Quelle est la longueur d'un bassin olympique ? | 50 mètres | 25 mètres | 33 mètres | 75 mètres | 100 mètres
De quel port part le Vendée Globe ? | Les Sables-d'Olonne | Saint-Malo | Brest | La Rochelle | Le Havre
Sur quelle île arrive la Route du Rhum ? | La Guadeloupe | La Martinique | La Réunion | Cuba | La Corse
Quel était le nom des bateaux d'Éric Tabarly ? | Pen Duick | Kon-Tiki | Calypso | Belem | Hermione
Quel sport Jacques Mayol, qui a inspiré « Le Grand Bleu », pratiquait-il ? | L'apnée | La voile | Le surf | Le plongeon | Le water-polo
De quel sport Tony Hawk est-il une légende ? | {Skateboard} | {Patins à roulettes} | {Snowboardeur} | {Surfeur} | {Vélo}
Dans quel sport réussit-on un « ollie » ? | {Skateboard} | {Patin à glace} | {Kimono} | {Voilier} | {Skis}
Dans quel sport saute-t-on un « triple axel » ? | {Patin à glace} | {Skateboard} | {Skis} | {Patins à roulettes} | {Chaussons de danse}
De quel côté se trouve bâbord quand on regarde vers l'avant du bateau ? | À gauche | À droite | À l'avant | À l'arrière | En bas
En aviron, comment s'appelle celui qui dirige le bateau sans ramer ? | Le barreur | Le skipper | Le rameur de pointe | Le mousse | Le pilote
Combien de joueurs par équipe, gardien compris, au hockey sur glace ? | 6 | 5 | 7 | 8 | 11
{Patinoire de hockey}Quel sport se joue sur ce terrain ? | Le hockey sur glace | Le handball | Le football | Le curling | Le futsal
De quelle couleur est le centre d'une cible de tir à l'arc aux Jeux ? | Jaune | Rouge | Bleu | Noir | Blanc
Dans quoi combattent les champions de l'UFC, en MMA ? | Une cage à huit côtés | Un ring rond | Un bac à sable | Une piste de glace | Un tatami carré
Quelles épreuves composent le concours complet d'équitation ? | Dressage, cross et saut d'obstacles | Galop, trot et pas | Polo, voltige et course | Dressage, tir et course | Cross, natation et saut
Avec quel pays la Chine partage-t-elle le sommet de l'Everest ? | {Népal} | {Inde} | {Pakistan} | {Mongolie} | {Bhoutan}

== glisse 3
Qui a fondé le judo en 1882 ? | Jigoro Kano | Gichin Funakoshi | Morihei Ueshiba | Miyamoto Musashi | Yasuhiro Yamashita
De quel pays vient Kokoro Kageura, qui a mis fin à la série de victoires de Riner en 2020 ? | {Japon} | {Corée du Sud} | {Mongolie} | {Géorgie} | {Brésil} // Teddy Riner n'avait plus perdu depuis presque dix ans.
Combien de titres mondiaux Teddy Riner comptait-il à la fin de 2023 ? | 11 | 5 | 7 | 8 | 14
Combien de médailles d'or olympiques David Douillet a-t-il gagnées ? | 2 | 1 | 3 | 4 | Aucune // Atlanta 1996 et Sydney 2000.
Dans quel pays Mohamed Ali a-t-il battu George Foreman en 1974 ? | {RD Congo} | {Afrique du Sud} | {Philippines} | {États-Unis} | {Nigeria} // À Kinshasa, dans l'ancien Zaïre.
Qu'a mordu Mike Tyson en plein combat en 1997 ? | {Oreille} | {Gant de boxe} | {Pied} | {Main} | {Nez} // Un morceau de celle d'Evander Holyfield.
Quel boxeur français est devenu champion du monde des moyens en 1948 ? | Marcel Cerdan | Georges Carpentier | Jean-Claude Bouttier | Fabrice Tiozzo | Brahim Asloum
Quel poids lourd a pris sa retraite invaincu, avec 49 victoires ? | Rocky Marciano | Joe Louis | Larry Holmes | Sonny Liston | Jack Dempsey
Quelle patineuse française est célèbre pour son salto arrière sur une seule lame ? | Surya Bonaly | Maé-Bérénice Méité | Laëtitia Hubert | Isabelle Duchesnay | Anne-Sophie Calvez
De quel pays vient Midori Ito, première femme à réussir un triple axel aux Jeux ? | {Japon} | {Chine} | {Corée du Sud} | {États-Unis} | {Canada}
Pour quel pays sautait « Eddie the Eagle » aux Jeux de 1988 ? | {Royaume-Uni} | {États-Unis} | {Canada} | {Norvège} | {Finlande}
Quel pays tropical a étonné tout le monde en bobsleigh aux Jeux de 1988 ? | {Jamaïque} | {Cuba} | {Brésil} | {Kenya} | {Fidji} // Un film s'en est inspiré : Rasta Rockett.
Comment s'appelle la réception avec un pied devant l'autre au saut à ski ? | Le télémark | Le schuss | Le chasse-neige | Le stem | La conversion
Dans quel sport descend-on la piste de glace à plat ventre, tête la première ? | Le skeleton | La luge | Le bobsleigh | Le curling | Le short-track
De quel pays vient Ingemar Stenmark, 86 victoires en Coupe du monde de ski ? | {Suède} | {Norvège} | {Autriche} | {Suisse} | {Finlande}
D'où vient le nom de la Coupe de l'America ? | D'un bateau vainqueur | Du pays organisateur | D'un amiral | D'une île | D'un sponsor // La goélette America a gagné la première course en 1851.
En combien de jours Charlie Dalin a-t-il gagné le Vendée Globe 2024-2025 ? | 64 | 45 | 74 | 80 | 100
En combien de jours Sodebo a-t-il gagné le Trophée Jules Verne en janvier 2026 ? | 40 | 30 | 50 | 57 | 80 // Thomas Coville et son équipage : 40 jours, 10 heures et 45 minutes.
Avec combien d'avance Mike Birch a-t-il gagné la première Route du Rhum, en 1978 ? | 98 secondes | 12 heures | 3 jours | 45 minutes | 5 secondes
Quelle navigatrice a gagné la Route du Rhum en 1990 ? | Florence Arthaud | Isabelle Autissier | Ellen MacArthur | Clarisse Crémer | Catherine Chabaud
Quel Français a gagné le 100 mètres nage libre aux Jeux de Pékin en 2008 ? | Alain Bernard | Frédérick Bousquet | Amaury Leveaux | Camille Lacourt | Yannick Agnel
Quelle course Laure Manaudou a-t-elle gagnée aux Jeux d'Athènes en 2004 ? | Le 400 mètres nage libre | Le 100 mètres dos | Le 200 mètres papillon | Le 50 mètres nage libre | Le 100 mètres brasse
À qui Léon Marchand a-t-il pris le record du monde du 400 mètres quatre nages en 2023 ? | Michael Phelps | Ryan Lochte | Mark Spitz | Ian Thorpe | Daiya Seto
De quelle nage le papillon est-il issu ? | La brasse | Le crawl | Le dos | La nage indienne | L'ondulation
Quel alpiniste a gravi le premier les quatorze sommets de plus de 8 000 mètres ? | Reinhold Messner | Jerzy Kukuczka | Edmund Hillary | Walter Bonatti | Kilian Jornet
Avec qui Edmund Hillary a-t-il atteint le sommet de l'Everest en 1953 ? | Tenzing Norgay | George Mallory | Maurice Herzog | Reinhold Messner | Lionel Terray
Quel premier sommet de plus de 8 000 mètres Herzog et Lachenal ont-ils gravi en 1950 ? | L'Annapurna | L'Everest | Le K2 | Le Makalu | Le Nanga Parbat
Quel grimpeur français a popularisé l'escalade à mains nues dans les années 1980 ? | Patrick Edlinger | Gaston Rébuffat | Roger Frison-Roche | Patrick Gabarrou | Jean-Christophe Lafaille
Quel était le surnom de l'escrimeuse Laura Flessel ? | La Guêpe | La Panthère | La Flèche | Le Cobra | La Tigresse
Avec quelle arme d'escrime peut-on aussi toucher avec le tranchant ? | Le sabre | Le fleuret | L'épée | Les trois | Aucune
Quel animal était Jappeloup, champion olympique en 1988 avec Pierre Durand ? | {Cheval} | {Chien} | {Taureau} | {Loup} | {Aigle}
Où le surf est-il né ? | En Polynésie, dont Hawaï | En Californie | En Australie | Au Pays basque | Au Japon
Quel champion olympique de natation hawaïen a fait connaître le surf dans le monde ? | Duke Kahanamoku | Johnny Weissmuller | Kelly Slater | Eddie Aikau | Gerry Lopez
{Ceinture blanche}{Ceinture jaune}{Ceinture orange}{Ceinture verte}Combien de couleurs reste-t-il avant la ceinture noire ? | 2 | 1 | 3 | 4 | 5 // La bleue et la marron.
Quel nageur devenu acteur a incarné Tarzan au cinéma ? | Johnny Weissmuller | Mark Spitz | Buster Crabbe | Duke Kahanamoku | Errol Flynn
`;
window.QCM_IMAGES = {"Abeille": "abeille", "Afrique du Sud": "afrique-du-sud", "Aigle": "aigle", "Algérie": "algerie", "Allemagne": "allemagne", "Ampoule": "ampoule", "Angleterre": "angleterre", "Appareil photo": "appareil-photo", "Arabie saoudite": "arabie-saoudite", "Arc et flèche": "arc-et-fleche", "Argentine": "argentine", "Australie": "australie", "Autriche": "autriche", "Badminton": "badminton", "Bague": "bague", "Balai": "balai", "Balance": "balance", "Balle de baseball": "balle-de-baseball", "Balle de tennis": "balle-de-tennis", "Ballon de basket": "ballon-de-basket", "Ballon de foot": "ballon-de-foot", "Ballon de football américain": "ballon-de-football-americain", "Ballon de rugby": "ballon-de-rugby", "Ballon de volley": "ballon-de-volley", "Ballon gonflable": "ballon-gonflable", "Banane": "banane", "Batte de cricket": "batte-de-cricket", "Belgique": "belgique", "Bhoutan": "bhoutan", "Biélorussie": "bielorussie", "Blaireau": "blaireau", "Bouclier": "bouclier", "Bougie": "bougie", "Boule de billard": "boule-de-billard", "Boule de bowling": "boule-de-bowling", "Boule de cristal": "boule-de-cristal", "Boussole": "boussole", "Brésil": "bresil", "Bulgarie": "bulgarie", "Café": "cafe", "Cameroun": "cameroun", "Canada": "canada", "Canard": "canard", "Carton blanc": "carton-blanc", "Carton bleu": "carton-bleu", "Carton jaune": "carton-jaune", "Carton rouge": "carton-rouge", "Carton vert": "carton-vert", "Ceinture blanche": "ceinture-blanche", "Ceinture bleue": "ceinture-bleue", "Ceinture jaune": "ceinture-jaune", "Ceinture marron": "ceinture-marron", "Ceinture noire": "ceinture-noire", "Ceinture orange": "ceinture-orange", "Ceinture verte": "ceinture-verte", "Cerf": "cerf", "Cerf-volant": "cerf-volant", "Cerises": "cerises", "Champagne": "champagne", "Chat": "chat", "Chaussons de danse": "chaussons-de-danse", "Chaussure de course": "chaussure-de-course", "Cheval": "cheval", "Chien": "chien", "Chili": "chili", "Chine": "chine", "Chronomètre": "chronometre", "Cible": "cible", "Cochon": "cochon", "Colombie": "colombie", "Coq": "coq", "Corée du Sud": "coree-du-sud", "Coupe": "coupe", "Coureur": "coureur", "Couronne": "couronne", "Crabe": "crabe", "Croatie": "croatie", "Crocodile": "crocodile", "Crosse de lacrosse": "crosse-de-lacrosse", "Cuba": "cuba", "Cycliste": "cycliste", "Cycliste VTT": "cycliste-vtt", "Danemark": "danemark", "Dinosaure": "dinosaure", "Drapeau bleu": "drapeau-bleu", "Drapeau de golf": "drapeau-de-golf", "Drapeau jaune": "drapeau-jaune", "Drapeau noir": "drapeau-noir", "Drapeau rouge": "drapeau-rouge", "Drapeau vert": "drapeau-vert", "Drapeau à damier": "drapeau-a-damier", "Escrimeur": "escrimeur", "Espagne": "espagne", "Estonie": "estonie", "Feu": "feu", "Feuille d'érable": "feuille-d-erable", "Feuille morte": "feuille-morte", "Fidji": "fidji", "Finlande": "finlande", "Flocon": "flocon", "Fraise": "fraise", "France": "france", "Frisbee": "frisbee", "Gant de boxe": "gant-de-boxe", "Ghana": "ghana", "Gorille": "gorille", "Grenouille": "grenouille", "Grimpeur": "grimpeur", "Grèce": "grece", "Guitare": "guitare", "Géorgie": "georgie", "Hache": "hache", "Haltérophile": "halterophile", "Hibou": "hibou", "Hockey sur gazon": "hockey-sur-gazon", "Hockey sur glace": "hockey-sur-glace", "Hongrie": "hongrie", "Hors-bord": "hors-bord", "Inde": "inde", "Indonésie": "indonesie", "Irlande": "irlande", "Italie": "italie", "Jamaïque": "jamaique", "Japon": "japon", "Jus de fruits": "jus-de-fruits", "Kangourou": "kangourou", "Kenya": "kenya", "Kimono": "kimono", "Koala": "koala", "Lampe torche": "lampe-torche", "Liberia": "liberia", "Lion": "lion", "Loup": "loup", "Luxembourg": "luxembourg", "Maillot arc-en-ciel": "maillot-arc-en-ciel", "Maillot blanc": "maillot-blanc", "Maillot de bain": "maillot-de-bain", "Maillot de course": "maillot-de-course", "Maillot jaune": "maillot-jaune", "Maillot rose": "maillot-rose", "Maillot rouge": "maillot-rouge", "Maillot vert": "maillot-vert", "Maillot à pois": "maillot-a-pois", "Main": "main", "Malaisie": "malaisie", "Mali": "mali", "Maroc": "maroc", "Masque de plongée": "masque-de-plongee", "Mauritanie": "mauritanie", "Mexique": "mexique", "Monaco": "monaco", "Mongolie": "mongolie", "Montre": "montre", "Moto": "moto", "Médaille d'argent": "medaille-d-argent", "Médaille d'or": "medaille-d-or", "Médaille de bronze": "medaille-de-bronze", "Nageur": "nageur", "Nez": "nez", "Nigeria": "nigeria", "Norvège": "norvege", "Nouvelle-Zélande": "nouvelle-zelande", "Népal": "nepal", "Oreille": "oreille", "Ouganda": "ouganda", "Ours": "ours", "Pakistan": "pakistan", "Paon": "paon", "Papillon": "papillon", "Parachute": "parachute", "Paraguay": "paraguay", "Parapluie": "parapluie", "Patin à glace": "patin-a-glace", "Patinoire de hockey": "patinoire-de-hockey", "Patins à roulettes": "patins-a-roulettes", "Pays de Galles": "pays-de-galles", "Pays-Bas": "pays-bas", "Perroquet": "perroquet", "Philippines": "philippines", "Piano": "piano", "Pied": "pied", "Pierre de curling": "pierre-de-curling", "Pieuvre": "pieuvre", "Pinceau": "pinceau", "Ping-pong": "ping-pong", "Pingouin": "pingouin", "Piste d'athlétisme": "piste-d-athletisme", "Pologne": "pologne", "Pomme": "pomme", "Portugal": "portugal", "Poteaux de football américain": "poteaux-de-football-americain", "Poteaux de rugby": "poteaux-de-rugby", "Pêche": "peche", "Qatar": "qatar", "RD Congo": "rd-congo", "Raisin": "raisin", "Rameur": "rameur", "Renard": "renard", "Requin": "requin", "Rhinocéros": "rhinoceros", "Rose": "rose", "Rosette": "rosette", "Roumanie": "roumanie", "Royaume-Uni": "royaume-uni", "Russie": "russie", "Sanglier": "sanglier", "Serbie": "serbie", "Serpent": "serpent", "Singapour": "singapour", "Skateboard": "skateboard", "Skieur": "skieur", "Skis": "skis", "Slovaquie": "slovaquie", "Slovénie": "slovenie", "Snowboardeur": "snowboardeur", "Soleil": "soleil", "Suisse": "suisse", "Surfeur": "surfeur", "Suède": "suede", "Sénégal": "senegal", "Tambour": "tambour", "Taureau": "taureau", "Tchéquie": "tchequie", "Terrain de badminton": "terrain-de-badminton", "Terrain de baseball": "terrain-de-baseball", "Terrain de basket": "terrain-de-basket", "Terrain de football": "terrain-de-football", "Terrain de handball": "terrain-de-handball", "Terrain de tennis": "terrain-de-tennis", "Terrain de volley": "terrain-de-volley", "Thaïlande": "thailande", "Thé": "the", "Tigre": "tigre", "Tortue": "tortue", "Tournesol": "tournesol", "Tracteur": "tracteur", "Trompette": "trompette", "Trèfle": "trefle", "Tulipe": "tulipe", "Tunisie": "tunisie", "Turquie": "turquie", "Ukraine": "ukraine", "Uruguay": "uruguay", "Verre de lait": "verre-de-lait", "Vietnam": "vietnam", "Violon": "violon", "Voilier": "voilier", "Voiture": "voiture", "Voiture de course": "voiture-de-course", "Volcan": "volcan", "Vélo": "velo", "Water-polo": "water-polo", "Éclair": "eclair", "Écosse": "ecosse", "Égypte": "egypte", "Éléphant": "elephant", "Épées": "epees", "Érythrée": "erythree", "États-Unis": "etats-unis", "Éthiopie": "ethiopie", "Étoile": "etoile"};

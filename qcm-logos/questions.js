/* Quiz Logos : la banque de questions (facile à compléter).
   Une ligne = une question :  Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul.
   {Renault} = un logo de la liste QCM_IMAGES (tout en bas). Il marche dans la question comme dans les réponses.
   == catégorie niveau marque : auto, mode, manger, magasins, tech, web, jeux, voyage, medias ou banque ; 1 facile, 2 moyen, 3 difficile ;
   la marque (facultative) évite de tomber deux fois sur la même dans une partie. */
window.QCM_TEXTE = `
== auto 1
Combien d'anneaux y a-t-il sur le logo Audi ? | 4 | 3 | 5 | 6 | 2
Quel animal est sur le logo Peugeot ? | Un lion | Un tigre | Un cheval | Un aigle | Un taureau
Quel animal est sur le logo Ferrari ? | Un cheval | Un taureau | Un lion | Un jaguar | Un aigle
Quel animal est sur le logo Lamborghini ? | Un taureau | Un cheval | Un bison | Un bélier | Un lion
Quelle forme a le logo Renault ? | Un losange | Un carré | Un cercle | Une étoile | Un triangle
Combien de branches a l'étoile de Mercedes ? | 3 | 4 | 5 | 6 | 8
Quel inventeur a donné son nom à la marque Tesla ? | Nikola Tesla | Thomas Tesla | Albert Tesla | Isaac Tesla | Gustave Tesla
Combien de chevrons dessinent le logo Citroën ? | 2 | 1 | 3 | 4 | 5
== auto 1 Renault
{Renault}À qui appartient ce logo ? | Renault | Dacia | Ferrari | Porsche | Smart // Pays d'origine : France.
Quel logo correspond à Renault ? | {Renault} | {Lamborghini} | {Hyundai} | {Toyota} | {Ferrari}
{Renault}De quel pays vient Renault ? | France | Danemark | Chine | Allemagne | Japon
== auto 1 Peugeot
{Peugeot}De quel pays vient Peugeot ? | France | Italie | Allemagne | Danemark | États-Unis
== auto 1 Citroën
{Citroën}À qui appartient ce logo ? | Citroën | Tesla | Kia | Toyota | Lamborghini // Pays d'origine : France.
Quel logo correspond à Citroën ? | {Citroën} | {Dacia} | {Renault} | {Volkswagen} | {Opel}
{Citroën}De quel pays vient Citroën ? | France | Royaume-Uni | États-Unis | Canada | Italie
== auto 1 Dacia
{Dacia}À qui appartient ce logo ? | Dacia | Porsche | Volkswagen | Hyundai | Toyota // Pays d'origine : Roumanie.
Quel logo correspond à Dacia ? | {Dacia} | {Honda} | {Hyundai} | {Ferrari} | {Tesla}
{Dacia}De quel pays vient Dacia ? | Roumanie | Suisse | Italie | Royaume-Uni | Allemagne
== auto 1 BMW
{BMW}De quel pays vient BMW ? | Allemagne | Espagne | Italie | Suède | Royaume-Uni
== auto 1 Audi
{Audi}À qui appartient ce logo ? | Audi | Jeep | Kia | Mini | Toyota // Pays d'origine : Allemagne.
Quel logo correspond à Audi ? | {Audi} | {Opel} | {Toyota} | {Volkswagen} | {Seat}
{Audi}De quel pays vient Audi ? | Allemagne | Espagne | France | Suisse | Japon
== auto 1 Volkswagen
{Volkswagen}À qui appartient ce logo ? | Volkswagen | Renault | Kia | Audi | Smart // Pays d'origine : Allemagne.
Quel logo correspond à Volkswagen ? | {Volkswagen} | {Lamborghini} | {Smart} | {Ferrari} | {Honda}
{Volkswagen}De quel pays vient Volkswagen ? | Allemagne | Chine | France | Danemark | États-Unis
== auto 1 Porsche
{Porsche}De quel pays vient Porsche ? | Allemagne | Espagne | Danemark | Japon | États-Unis
== auto 1 Ferrari
{Ferrari}À qui appartient ce logo ? | Ferrari | Fiat | Kia | Mini | Seat // Pays d'origine : Italie.
Quel logo correspond à Ferrari ? | {Ferrari} | {Renault} | {Hyundai} | {Smart} | {Honda}
{Ferrari}De quel pays vient Ferrari ? | Italie | Allemagne | Royaume-Uni | Belgique | France
== auto 1 Lamborghini
{Lamborghini}À qui appartient ce logo ? | Lamborghini | Dacia | Audi | Peugeot | Porsche // Pays d'origine : Italie.
Quel logo correspond à Lamborghini ? | {Lamborghini} | {Renault} | {Dacia} | {Tesla} | {Opel}
{Lamborghini}De quel pays vient Lamborghini ? | Italie | France | Espagne | Royaume-Uni | États-Unis
== auto 1 Fiat
{Fiat}De quel pays vient Fiat ? | Italie | Espagne | Royaume-Uni | Corée du Sud | Canada
== auto 1 Toyota
{Toyota}À qui appartient ce logo ? | Toyota | Hyundai | Dacia | Citroën | Smart // Pays d'origine : Japon.
Quel logo correspond à Toyota ? | {Toyota} | {Lamborghini} | {Dacia} | {Honda} | {Audi}
{Toyota}De quel pays vient Toyota ? | Japon | Belgique | États-Unis | Allemagne | Corée du Sud
== auto 1 Honda
{Honda}À qui appartient ce logo ? | Honda | Opel | Porsche | Renault | Nissan // Pays d'origine : Japon.
Quel logo correspond à Honda ? | {Honda} | {Lamborghini} | {Seat} | {Volkswagen} | {Smart}
{Honda}De quel pays vient Honda ? | Japon | Canada | États-Unis | Italie | France
== auto 1 Nissan
{Nissan}De quel pays vient Nissan ? | Japon | Danemark | Suisse | Royaume-Uni | Allemagne
== auto 1 Hyundai
{Hyundai}À qui appartient ce logo ? | Hyundai | Renault | Dacia | Volkswagen | Audi // Pays d'origine : Corée du Sud.
Quel logo correspond à Hyundai ? | {Hyundai} | {Honda} | {Tesla} | {Smart} | {Toyota}
{Hyundai}De quel pays vient Hyundai ? | Corée du Sud | États-Unis | Italie | Royaume-Uni | Canada
== auto 1 Kia
{Kia}De quel pays vient Kia ? | Corée du Sud | France | Royaume-Uni | Belgique | États-Unis
== auto 1 Ford
{Ford}De quel pays vient Ford ? | États-Unis | France | Belgique | Espagne | Corée du Sud
== auto 1 Jeep
{Jeep}De quel pays vient Jeep ? | États-Unis | Espagne | France | Canada | Suisse
== auto 1 Tesla
{Tesla}À qui appartient ce logo ? | Tesla | BMW | Kia | Fiat | Hyundai // Pays d'origine : États-Unis.
Quel logo correspond à Tesla ? | {Tesla} | {Hyundai} | {Opel} | {Dacia} | {Audi}
{Tesla}De quel pays vient Tesla ? | États-Unis | Suisse | Allemagne | Suède | Royaume-Uni
== auto 1 Volvo
{Volvo}De quel pays vient Volvo ? | Suède | États-Unis | Allemagne | Pays-Bas | Espagne
== auto 1 Seat
{Seat}À qui appartient ce logo ? | Seat | Lamborghini | Volkswagen | Honda | Smart // Pays d'origine : Espagne.
Quel logo correspond à Seat ? | {Seat} | {Citroën} | {Hyundai} | {Lamborghini} | {Renault}
{Seat}De quel pays vient Seat ? | Espagne | Chine | Suisse | Japon | Royaume-Uni
== auto 1 Opel
{Opel}À qui appartient ce logo ? | Opel | Tesla | Hyundai | Mini | Volkswagen // Pays d'origine : Allemagne.
Quel logo correspond à Opel ? | {Opel} | {Dacia} | {Toyota} | {Renault} | {Ferrari}
{Opel}De quel pays vient Opel ? | Allemagne | Royaume-Uni | Pays-Bas | Belgique | États-Unis
== auto 1 Mini
{Mini}De quel pays vient Mini ? | Royaume-Uni | Allemagne | Canada | Danemark | Belgique
== auto 1 Smart
{Smart}À qui appartient ce logo ? | Smart | Ford | Ferrari | Peugeot | Kia
Quel logo correspond à Smart ? | {Smart} | {Ferrari} | {Audi} | {Honda} | {Volkswagen}
== auto 1 Vespa
{Vespa}De quel pays vient Vespa ? | Italie | Japon | Chine | Canada | Royaume-Uni
{Vespa}Que propose surtout Vespa ? | Des scooters | Des camions | De la mode à petit prix | Des radios publiques | Partager des images
== auto 2
Que rappellent les chevrons de Citroën ? | Des engrenages | Des toits de Paris | Des flèches de cathédrale | Des montagnes | Des grades militaires // André Citroën fabriquait des engrenages en forme de V avant de construire des voitures.
Que représentent les anneaux d'Audi ? | Quatre constructeurs réunis | Les quatre roues | Les quatre saisons | Quatre villes allemandes | Quatre victoires en course // Audi, DKW, Horch et Wanderer se sont associés en 1932.
Quelle arme de Neptune sert de logo à Maserati ? | Le trident | Le harpon | L'épée | L'arc | La lance // Il vient de la fontaine de Neptune, à Bologne.
Quel amas d'étoiles voit-on sur le logo Subaru ? | Les Pléiades | La Grande Ourse | Orion | Cassiopée | La Croix du Sud // Subaru est leur nom japonais.
Que veut dire « Mitsubishi » ? | Trois losanges | Trois étoiles | Trois montagnes | Trois frères | Trois fleurs
Que veut dire « Volkswagen » en allemand ? | La voiture du peuple | La voiture rapide | La voiture du futur | Le wagon de la ville | La voiture du voyageur
Que porte la flèche du logo Škoda ? | Des ailes | Une couronne | Des flammes | Une étoile | Une roue
Quelle marque italienne a un serpent sur son logo ? | Alfa Romeo | Lancia | Fiat | Maserati | Abarth // C'est l'emblème de la famille Visconti, à Milan.
Quel est le surnom du logo Chevrolet ? | Le nœud papillon | La croix d'or | Le ruban | L'éclair | La clé
Que symbolise l'étoile de Mercedes ? | La terre, la mer et l'air | Passé, présent, futur | Trois frères | Trois usines | Vitesse, luxe, sécurité // Les moteurs Daimler devaient équiper voitures, bateaux et avions.
== auto 2 Renault
{Détail Renault}À quel logo appartient ce détail agrandi ? | Renault | Volkswagen | Porsche | Mini | Nissan
Laquelle de ces marques est française ? | {Renault} | {Volkswagen} | {Honda} | {Audi} | {Opel}
== auto 2 Peugeot
{Détail Peugeot}À quel logo appartient ce détail agrandi ? | Peugeot | Ford | Opel | Fiat | Dacia
== auto 2 Citroën
{Détail Citroën}À quel logo appartient ce détail agrandi ? | Citroën | Volkswagen | Ferrari | Audi | Porsche
Laquelle de ces marques est française ? | {Citroën} | {Hyundai} | {Lamborghini} | {Toyota} | {Tesla}
== auto 2 DS
{DS}À qui appartient ce logo ? | DS | Rolls-Royce | Mazda | Mitsubishi | Lada // Pays d'origine : France.
Quel logo correspond à DS ? | {DS} | {Rolls-Royce} | {Škoda} | {Mazda} | {Subaru}
{DS}De quel pays vient DS ? | France | Italie | Danemark | Pays-Bas | Espagne
== auto 2 BMW
{Détail BMW}À quel logo appartient ce détail agrandi ? | BMW | Ford | Renault | Honda | Nissan
== auto 2 Audi
Laquelle de ces marques est allemande ? | {Audi} | {Hyundai} | {Seat} | {Citroën} | {Honda}
== auto 2 Volkswagen
{Détail Volkswagen}À quel logo appartient ce détail agrandi ? | Volkswagen | Hyundai | Peugeot | Citroën | Dacia
Laquelle de ces marques est allemande ? | {Volkswagen} | {Citroën} | {Tesla} | {Honda} | {Ferrari}
== auto 2 Porsche
{Détail Porsche}À quel logo appartient ce détail agrandi ? | Porsche | Kia | Seat | Citroën | Mini
== auto 2 Ferrari
{Détail Ferrari}À quel logo appartient ce détail agrandi ? | Ferrari | Fiat | Mini | Renault | Dacia
== auto 2 Lamborghini
{Détail Lamborghini}À quel logo appartient ce détail agrandi ? | Lamborghini | Peugeot | Smart | Renault | Ford
Laquelle de ces marques est italienne ? | {Lamborghini} | {Seat} | {Volkswagen} | {Audi} | {Toyota}
== auto 2 Maserati
{Maserati}À qui appartient ce logo ? | Maserati | Škoda | Suzuki | Cadillac | Mazda // Pays d'origine : Italie.
Quel logo correspond à Maserati ? | {Maserati} | {Lada} | {Mitsubishi} | {Škoda} | {Rolls-Royce}
{Maserati}De quel pays vient Maserati ? | Italie | France | Belgique | Japon | États-Unis
== auto 2 Toyota
{Détail Toyota}À quel logo appartient ce détail agrandi ? | Toyota | Citroën | Seat | Volvo | Smart
Laquelle de ces marques est japonaise ? | {Toyota} | {Seat} | {Tesla} | {Dacia} | {Opel}
== auto 2 Honda
{Détail Honda}À quel logo appartient ce détail agrandi ? | Honda | Toyota | Jeep | Mini | Citroën
== auto 2 Mazda
{Mazda}À qui appartient ce logo ? | Mazda | Rolls-Royce | Bentley | Mitsubishi | Lada // Pays d'origine : Japon.
Quel logo correspond à Mazda ? | {Mazda} | {Chevrolet} | {Rolls-Royce} | {Škoda} | {DS}
{Mazda}De quel pays vient Mazda ? | Japon | France | Allemagne | Italie | Canada
== auto 2 Mitsubishi
{Mitsubishi}À qui appartient ce logo ? | Mitsubishi | Cadillac | DS | Škoda | Bentley // Pays d'origine : Japon.
Quel logo correspond à Mitsubishi ? | {Mitsubishi} | {Suzuki} | {Mazda} | {Bentley} | {Cadillac}
{Mitsubishi}De quel pays vient Mitsubishi ? | Japon | Royaume-Uni | Chine | Danemark | Espagne
== auto 2 Subaru
{Subaru}À qui appartient ce logo ? | Subaru | DS | McLaren | Mazda | Maserati // Pays d'origine : Japon.
Quel logo correspond à Subaru ? | {Subaru} | {Mitsubishi} | {Cadillac} | {Mazda} | {DS}
{Subaru}De quel pays vient Subaru ? | Japon | Suisse | Espagne | Italie | Allemagne
== auto 2 Suzuki
{Suzuki}À qui appartient ce logo ? | Suzuki | McLaren | MG | Subaru | DS // Pays d'origine : Japon.
Quel logo correspond à Suzuki ? | {Suzuki} | {DS} | {Chevrolet} | {Mitsubishi} | {Subaru}
{Suzuki}De quel pays vient Suzuki ? | Japon | Royaume-Uni | Belgique | Pays-Bas | Corée du Sud
== auto 2 Hyundai
{Détail Hyundai}À quel logo appartient ce détail agrandi ? | Hyundai | Peugeot | Honda | Tesla | Volkswagen
== auto 2 Chevrolet
{Chevrolet}À qui appartient ce logo ? | Chevrolet | MG | Škoda | Lada | Mazda // Pays d'origine : États-Unis.
Quel logo correspond à Chevrolet ? | {Chevrolet} | {Lada} | {Mitsubishi} | {Subaru} | {Maserati}
{Chevrolet}De quel pays vient Chevrolet ? | États-Unis | Suisse | Allemagne | Pays-Bas | France
== auto 2 Cadillac
{Cadillac}À qui appartient ce logo ? | Cadillac | Chevrolet | DS | Bentley | Subaru // Pays d'origine : États-Unis.
Quel logo correspond à Cadillac ? | {Cadillac} | {Maserati} | {Chevrolet} | {Subaru} | {Bentley}
{Cadillac}De quel pays vient Cadillac ? | États-Unis | Suisse | France | Corée du Sud | Suède
== auto 2 Tesla
{Détail Tesla}À quel logo appartient ce détail agrandi ? | Tesla | BMW | Jeep | Seat | Nissan
== auto 2 Volvo
{Détail Volvo}À quel logo appartient ce détail agrandi ? | Volvo | Audi | Seat | Nissan | Porsche
== auto 2 Škoda
{Škoda}À qui appartient ce logo ? | Škoda | Mitsubishi | Chevrolet | Mazda | McLaren // Pays d'origine : Tchéquie.
Quel logo correspond à Škoda ? | {Škoda} | {Mazda} | {Chevrolet} | {DS} | {Maserati}
{Škoda}De quel pays vient Škoda ? | Tchéquie | France | Allemagne | Espagne | Chine
== auto 2 Seat
{Détail Seat}À quel logo appartient ce détail agrandi ? | Seat | Ferrari | Fiat | Jeep | Toyota
== auto 2 Opel
{Détail Opel}À quel logo appartient ce détail agrandi ? | Opel | Tesla | Jeep | Audi | Kia
Laquelle de ces marques est allemande ? | {Opel} | {Seat} | {Renault} | {Toyota} | {Hyundai}
== auto 2 Smart
{Détail Smart}À quel logo appartient ce détail agrandi ? | Smart | Fiat | Ford | Kia | Tesla
== auto 2 MG
{MG}De quel pays vient MG ? | Royaume-Uni | Belgique | Chine | États-Unis | Allemagne
== auto 2 Bentley
{Bentley}À qui appartient ce logo ? | Bentley | Maserati | Mazda | Škoda | Chevrolet // Pays d'origine : Royaume-Uni.
Quel logo correspond à Bentley ? | {Bentley} | {Mazda} | {Cadillac} | {Škoda} | {DS}
{Bentley}De quel pays vient Bentley ? | Royaume-Uni | France | Danemark | Suisse | Italie
== auto 2 Rolls-Royce
{Rolls-Royce}À qui appartient ce logo ? | Rolls-Royce | Mitsubishi | Subaru | Maserati | McLaren // Pays d'origine : Royaume-Uni.
Quel logo correspond à Rolls-Royce ? | {Rolls-Royce} | {Mitsubishi} | {Mazda} | {Cadillac} | {Subaru}
{Rolls-Royce}De quel pays vient Rolls-Royce ? | Royaume-Uni | Suisse | Danemark | Corée du Sud | Canada
== auto 2 McLaren
{McLaren}De quel pays vient McLaren ? | Royaume-Uni | Italie | France | Canada | Corée du Sud
== auto 2 Lada
{Lada}À qui appartient ce logo ? | Lada | Mitsubishi | Škoda | Suzuki | MG // Pays d'origine : Russie.
Quel logo correspond à Lada ? | {Lada} | {Subaru} | {Suzuki} | {Škoda} | {Chevrolet}
{Lada}De quel pays vient Lada ? | Russie | Royaume-Uni | États-Unis | Suède | Corée du Sud
== auto 2 Ducati
{Ducati}De quel pays vient Ducati ? | Italie | Japon | Royaume-Uni | Espagne | France
{Ducati}Que propose surtout Ducati ? | Des motos | Des engins de chantier | Des box et routeurs wifi | Des fusées | Du son pour le cinéma
== auto 2 KTM
{KTM}De quel pays vient KTM ? | Autriche | Espagne | Danemark | Italie | France
{KTM}Que propose surtout KTM ? | Des motos | Des engins de chantier | Des ventes privées | Des paniers-repas à cuisiner | Envoyer de gros fichiers
== auto 2 Yamaha
{Yamaha}À qui appartient ce logo ? | Yamaha | KTM | Ducati | Chevrolet | Subaru // Pays d'origine : Japon.
Quel logo correspond à Yamaha ? | {Yamaha} | {DS} | {Lada} | {John Deere} | {Rolls-Royce}
{Yamaha}De quel pays vient Yamaha ? | Japon | Suède | Italie | Royaume-Uni | Allemagne
{Yamaha}Que propose surtout Yamaha ? | Des motos | Des engins de chantier | Des bons de réduction | Des réservations d'hôtels | Des films et séries
== auto 2 Iveco
{Iveco}De quel pays vient Iveco ? | Italie | Royaume-Uni | Belgique | France | Pays-Bas
{Iveco}Que propose surtout Iveco ? | Des camions et utilitaires | Des scooters | Une messagerie | Les transports de la région parisienne | Une base de données du cinéma
== auto 2 John Deere
{John Deere}À qui appartient ce logo ? | John Deere | Maserati | Bentley | McLaren | Cadillac // Pays d'origine : États-Unis.
Quel logo correspond à John Deere ? | {John Deere} | {Chevrolet} | {Maserati} | {Rolls-Royce} | {DS}
{John Deere}De quel pays vient John Deere ? | États-Unis | Suède | Royaume-Uni | Espagne | Canada
{John Deere}Que propose surtout John Deere ? | Des tracteurs | Des motos | Une cryptomonnaie | Des smartphones | Des enchères en ligne
== auto 2 Caterpillar
{Caterpillar}De quel pays vient Caterpillar ? | États-Unis | Suède | Allemagne | France | Royaume-Uni
{Caterpillar}Que propose surtout Caterpillar ? | Des engins de chantier | Des motos | Des GPS et montres de sport | Une messagerie d'équipe | Des avions
== auto 3
Pourquoi un taureau pour Lamborghini ? | C'est le signe astrologique du fondateur | Il élevait des taureaux | C'est l'emblème de Turin | C'était le nom de son premier modèle | Il était torero // Ferruccio Lamborghini était né un 28 avril.
De quelle ville le cheval du logo Porsche est-il l'emblème ? | Stuttgart | Munich | Berlin | Hambourg | Francfort
Quel ancien symbole reprend le cercle fléché de Volvo ? | Celui du fer | Celui de l'or | Celui du soleil | Celui du feu | Celui de la victoire // Un clin d'œil à l'acier suédois.
Chez Hyundai, que figure le H penché, selon la marque ? | Deux personnes qui se serrent la main | Une route de montagne | Un pont | Un pilote au volant | Un oiseau en vol
De quel aviateur vient le cheval cabré de Ferrari ? | Francesco Baracca | Italo Balbo | Roland Garros | Manfred von Richthofen | Georges Guynemer
Que veut dire « Audi » en latin ? | Écoute | Avance | Roule | Ose | Regarde // C'est la traduction de Horch, le nom du fondateur.
Que voit-on sur le logo Lada ? | Un bateau à voile | Un ours | Une étoile | Un aigle | Une vague
Quelle créature est sur le logo Vauxhall ? | Un griffon | Un dragon | Un phénix | Une licorne | Un sphinx
Quelle ville américaine a été fondée par le Français qui a donné son nom à Cadillac ? | Detroit | Chicago | La Nouvelle-Orléans | Boston | Cleveland
Dans quel pays est né Louis Chevrolet ? | La Suisse | La France | La Belgique | Le Canada | Les États-Unis
Comment s'écrivait le nom de la famille fondatrice de Toyota ? | Toyoda | Toyama | Toyohashi | Tayota | Toyosu
== auto 3 DS
{Détail DS}À quel logo appartient ce détail agrandi ? | DS | Chevrolet | Suzuki | Škoda | MG
Laquelle de ces marques est française ? | {DS} | {Subaru} | {Bentley} | {Lada} | {Mazda}
== auto 3 Maserati
{Détail Maserati}À quel logo appartient ce détail agrandi ? | Maserati | Škoda | Mitsubishi | Subaru | Rolls-Royce
Laquelle de ces marques est italienne ? | {Maserati} | {Lada} | {Cadillac} | {Mitsubishi} | {Mazda}
== auto 3 Mazda
{Détail Mazda}À quel logo appartient ce détail agrandi ? | Mazda | Škoda | Bentley | DS | Lada
== auto 3 Mitsubishi
{Détail Mitsubishi}À quel logo appartient ce détail agrandi ? | Mitsubishi | Lada | Rolls-Royce | Maserati | DS
== auto 3 Subaru
{Détail Subaru}À quel logo appartient ce détail agrandi ? | Subaru | MG | Chevrolet | Mitsubishi | Cadillac
Laquelle de ces marques est japonaise ? | {Subaru} | {Bentley} | {DS} | {Cadillac} | {Škoda}
== auto 3 Suzuki
{Détail Suzuki}À quel logo appartient ce détail agrandi ? | Suzuki | McLaren | DS | Subaru | Mitsubishi
Laquelle de ces marques est japonaise ? | {Suzuki} | {Rolls-Royce} | {Bentley} | {Chevrolet} | {DS}
== auto 3 Škoda
{Détail Škoda}À quel logo appartient ce détail agrandi ? | Škoda | DS | Subaru | McLaren | Rolls-Royce
== auto 3 Vauxhall
{Vauxhall}À qui appartient ce logo ? | Vauxhall | Infiniti | Acura | Polestar | Koenigsegg // Pays d'origine : Royaume-Uni.
Quel logo correspond à Vauxhall ? | {Vauxhall} | {Acura} | {Bugatti} | {Rimac} | {Tata}
{Vauxhall}De quel pays vient Vauxhall ? | Royaume-Uni | Japon | Belgique | États-Unis | Corée du Sud
Laquelle de ces marques est britannique ? | {Vauxhall} | {Polestar} | {Tata} | {Koenigsegg} | {Infiniti}
== auto 3 Aston Martin
{Aston Martin}De quel pays vient Aston Martin ? | Royaume-Uni | France | Allemagne | Belgique | Italie
== auto 3 Bentley
Laquelle de ces marques est britannique ? | {Bentley} | {DS} | {Maserati} | {Mitsubishi} | {Suzuki}
== auto 3 Rolls-Royce
{Détail Rolls-Royce}À quel logo appartient ce détail agrandi ? | Rolls-Royce | Subaru | Maserati | Mazda | Mitsubishi
== auto 3 Bugatti
{Bugatti}À qui appartient ce logo ? | Bugatti | Tata | Aston Martin | Rimac | Koenigsegg // Pays d'origine : France.
Quel logo correspond à Bugatti ? | {Bugatti} | {Polestar} | {Rimac} | {Tata} | {Infiniti}
{Bugatti}De quel pays vient Bugatti ? | France | Espagne | Italie | États-Unis | Allemagne
== auto 3 Koenigsegg
{Koenigsegg}À qui appartient ce logo ? | Koenigsegg | Infiniti | Bugatti | Tata | Vauxhall // Pays d'origine : Suède.
Quel logo correspond à Koenigsegg ? | {Koenigsegg} | {Vauxhall} | {Rimac} | {Infiniti} | {Polestar}
{Koenigsegg}De quel pays vient Koenigsegg ? | Suède | Corée du Sud | Espagne | Allemagne | France
== auto 3 Acura
{Acura}À qui appartient ce logo ? | Acura | Koenigsegg | Bugatti | Tata | Infiniti
Quel logo correspond à Acura ? | {Acura} | {Bugatti} | {Koenigsegg} | {Vauxhall} | {Polestar}
== auto 3 Infiniti
{Infiniti}À qui appartient ce logo ? | Infiniti | Acura | Vauxhall | Aston Martin | Rimac // Pays d'origine : Japon.
Quel logo correspond à Infiniti ? | {Infiniti} | {Tata} | {Bugatti} | {Vauxhall} | {Acura}
{Infiniti}De quel pays vient Infiniti ? | Japon | Italie | Canada | Royaume-Uni | Allemagne
== auto 3 Polestar
{Polestar}À qui appartient ce logo ? | Polestar | Rimac | Vauxhall | Koenigsegg | Infiniti // Pays d'origine : Suède.
Quel logo correspond à Polestar ? | {Polestar} | {Koenigsegg} | {Infiniti} | {Tata} | {Acura}
{Polestar}De quel pays vient Polestar ? | Suède | Royaume-Uni | France | États-Unis | Espagne
== auto 3 Rimac
{Rimac}À qui appartient ce logo ? | Rimac | Bugatti | Infiniti | Tata | Acura // Pays d'origine : Croatie.
Quel logo correspond à Rimac ? | {Rimac} | {Bugatti} | {Polestar} | {Vauxhall} | {Infiniti}
{Rimac}De quel pays vient Rimac ? | Croatie | Italie | Allemagne | France | Espagne
== auto 3 Yamaha
{Détail Yamaha}À quel logo appartient ce détail agrandi ? | Yamaha | Ducati | KTM | Chevrolet | John Deere
== auto 3 Scania
{Scania}À qui appartient ce logo ? | Scania | DAF | Infiniti | Polestar | Bugatti // Pays d'origine : Suède.
Quel logo correspond à Scania ? | {Scania} | {Vauxhall} | {Bugatti} | {Acura} | {Koenigsegg}
{Scania}De quel pays vient Scania ? | Suède | Corée du Sud | Canada | Royaume-Uni | France
{Scania}Que propose surtout Scania ? | Des camions | Des scooters | Des ordinateurs et imprimantes | Le paiement en plusieurs fois | Des disques durs
Laquelle de ces marques est suédoise ? | {Scania} | {Infiniti} | {Rimac} | {Bugatti} | {Tata}
== auto 3 DAF
{DAF}De quel pays vient DAF ? | Pays-Bas | États-Unis | Italie | Suisse | France
{DAF}Que propose surtout DAF ? | Des camions | Des motos | Des drones | Du matériel pour joueurs | Des casques de réalité virtuelle
== auto 3 Tata
{Tata}À qui appartient ce logo ? | Tata | Polestar | Infiniti | Vauxhall | Bugatti // Pays d'origine : Inde.
Quel logo correspond à Tata ? | {Tata} | {Rimac} | {Polestar} | {Koenigsegg} | {Acura}
{Tata}De quel pays vient Tata ? | Inde | Chine | Italie | Espagne | France
== auto 3 John Deere
{Détail John Deere}À quel logo appartient ce détail agrandi ? | John Deere | Bentley | Subaru | McLaren | DS
Laquelle de ces marques est américaine ? | {John Deere} | {Mazda} | {Škoda} | {Bentley} | {Lada}
== auto 3 JCB
{JCB}De quel pays vient JCB ? | Royaume-Uni | Suisse | Chine | États-Unis | Italie
{JCB}Que propose surtout JCB ? | Des engins de chantier | Des motos | De l'outillage et de l'électroménager | Une boutique de jeux PC | Une suite bureautique gratuite
== mode 1
Combien de bandes font la signature d'Adidas ? | 3 | 2 | 4 | 5 | 1
Quel animal est le logo de Lacoste ? | Un crocodile | Un lézard | Un coq | Un requin | Un serpent
Quel animal est le logo de Puma ? | Un félin qui bondit | Un cheval au galop | Un loup | Un oiseau | Un cerf
Quel sportif voit-on en silhouette sur le logo Jordan ? | Michael Jordan | LeBron James | Magic Johnson | Kobe Bryant | Tony Parker
Quelles lettres se croisent sur le logo Chanel ? | Deux C | Deux G | L et V | C et H | Deux F
Quelle marque a pour logo les lettres L et V entrelacées ? | Louis Vuitton | Lanvin | Levi's | Longchamp | Valentino
Quel animal sert de logo au Coq Sportif ? | Un coq | Une poule | Un paon | Un aigle | Un cygne
Quel dessin est sur le logo Timberland ? | Un arbre | Une chaussure | Une montagne | Un ours | Une hache
Quelle marque a pour logo un cavalier qui joue au polo ? | Ralph Lauren | Lacoste | Tommy Hilfiger | Hugo Boss | Gant
Que voit-on sur l'écusson des Converse montantes ? | Une étoile | Un éclair | Un ballon | Une couronne | Une flèche
== mode 1 Adidas
{Adidas}À qui appartient ce logo ? | Adidas | Fila | Puma | Nike | Jordan // Pays d'origine : Allemagne.
Quel logo correspond à Adidas ? | {Adidas} | {Nike} | {Puma} | {Jordan} | {Reebok}
== mode 1 Nike
{Nike}À qui appartient ce logo ? | Nike | Puma | Fila | Jordan | Adidas // Pays d'origine : États-Unis.
Quel logo correspond à Nike ? | {Nike} | {Puma} | {Jordan} | {Adidas} | {New Balance}
== mode 1 Puma
{Puma}À qui appartient ce logo ? | Puma | Jordan | Nike | Adidas | Fila // Pays d'origine : Allemagne.
Quel logo correspond à Puma ? | {Puma} | {Nike} | {Jordan} | {Adidas} | {Under Armour}
== mode 1 Jordan
{Jordan}À qui appartient ce logo ? | Jordan | Puma | Nike | Fila | Adidas // Pays d'origine : États-Unis.
Quel logo correspond à Jordan ? | {Jordan} | {Adidas} | {Puma} | {Nike} | {Reebok}
== mode 1 The North Face
{The North Face}Que propose surtout The North Face ? | Des vêtements de montagne | Des snowboards | Des chaussures | Des voitures avec chauffeur | Un outil pour créer sa boutique en ligne
== mode 1 H&M
{H&M}Que propose surtout H&M ? | De la mode à petit prix | Des snowboards | Des chaussures | Des courses automobiles | Du matériel électrique
== mode 1 Zara
{Zara}Que propose surtout Zara ? | De la mode | Des snowboards | Des chaussures | Un réseau professionnel | La santé dans le monde
== mode 1 Dior
{Dior}Que propose surtout Dior ? | De la haute couture et des parfums | Des snowboards | Des chaussures | Des rencontres | Des fusées
== mode 2
Comment s'appelle la virgule de Nike ? | Le swoosh | Le flash | Le wave | Le tick | Le boost
Qui est Niké dans la mythologie grecque ? | La déesse de la victoire | La déesse de la chasse | La déesse de la sagesse | La reine des Amazones | La messagère des dieux
Quel lien unissait les fondateurs d'Adidas et de Puma ? | Ils étaient frères | Ils étaient cousins | Ils étaient père et fils | Ils étaient coéquipiers | Ils ne se connaissaient pas // Adolf et Rudolf Dassler se sont fâchés, et chacun a créé sa marque.
D'où vient le nom Adidas ? | Du nom de son fondateur, Adi Dassler | D'une ville allemande | Du mot latin pour courir | D'un cri de supporters | D'un champion olympique
Quelles lettres se superposent dans le logo Under Armour ? | U et A | U et R | H et U | N et A | O et X
Quel personnage de la mythologie orne le logo Versace ? | Méduse | Vénus | Athéna | Apollon | Hercule
Que montre le logo Kappa ? | Un homme et une femme dos à dos | Deux lutteurs | Deux ailes | Un arbre et son reflet | Deux coureurs
Quelles lettres sont entrelacées sur le logo Gucci ? | Deux G | Deux C | G et U | Deux O | G et I
Que cachent les initiales H&M ? | Hennes & Mauritz | Hans & Martin | Hugo & Maria | Helsinki & Malmö | Homme & Mode
== mode 2 Adidas
{Détail Adidas}À quel logo appartient ce détail agrandi ? | Adidas | Puma | Fila | Jordan | Nike
{Adidas}De quel pays vient Adidas ? | Allemagne | Danemark | Italie | Royaume-Uni | Espagne
== mode 2 Nike
{Nike}De quel pays vient Nike ? | États-Unis | France | Allemagne | Suisse | Italie
== mode 2 Puma
{Détail Puma}À quel logo appartient ce détail agrandi ? | Puma | Adidas | Jordan | Nike | Fila
{Puma}De quel pays vient Puma ? | Allemagne | États-Unis | Belgique | Corée du Sud | Suède
== mode 2 Reebok
{Reebok}À qui appartient ce logo ? | Reebok | Under Armour | New Balance | Burton | Bata
Quel logo correspond à Reebok ? | {Reebok} | {Under Armour} | {New Balance} | {Burton} | {Puma}
== mode 2 New Balance
{New Balance}À qui appartient ce logo ? | New Balance | Reebok | Under Armour | Burton | Adidas // Pays d'origine : États-Unis.
Quel logo correspond à New Balance ? | {New Balance} | {Reebok} | {Under Armour} | {Jordan} | {Helly Hansen}
== mode 2 Fila
{Fila}De quel pays vient Fila ? | Italie | France | Suède | Japon | Allemagne
== mode 2 Jordan
{Détail Jordan}À quel logo appartient ce détail agrandi ? | Jordan | Puma | Fila | Nike | Adidas
{Jordan}De quel pays vient Jordan ? | États-Unis | Espagne | Suisse | Suède | Danemark
Laquelle de ces marques est américaine ? | {Jordan} | {Puma} | {Adidas} | {Helly Hansen} | {Uniqlo}
== mode 2 Under Armour
{Under Armour}À qui appartient ce logo ? | Under Armour | Reebok | New Balance | Uniqlo | Fila // Pays d'origine : États-Unis.
Quel logo correspond à Under Armour ? | {Under Armour} | {Reebok} | {New Balance} | {Burton} | {Adidas}
== mode 2 The North Face
{The North Face}De quel pays vient The North Face ? | États-Unis | Royaume-Uni | Italie | Allemagne | Chine
== mode 2 Helly Hansen
{Helly Hansen}À qui appartient ce logo ? | Helly Hansen | Under Armour | New Balance | Uniqlo | Reebok // Pays d'origine : Norvège.
Quel logo correspond à Helly Hansen ? | {Helly Hansen} | {Burton} | {Under Armour} | {Reebok} | {Uniqlo}
{Helly Hansen}Que propose surtout Helly Hansen ? | Des vêtements de mer et de montagne | Des snowboards | Des chaussures | Des surgelés | Une suite bureautique gratuite
== mode 2 H&M
{H&M}De quel pays vient H&M ? | Suède | Allemagne | Canada | Italie | États-Unis
== mode 2 Zara
{Zara}De quel pays vient Zara ? | Espagne | Canada | Royaume-Uni | Belgique | Suède
== mode 2 Uniqlo
{Uniqlo}À qui appartient ce logo ? | Uniqlo | Reebok | Burton | Bata | Under Armour // Pays d'origine : Japon.
Quel logo correspond à Uniqlo ? | {Uniqlo} | {Reebok} | {Burton} | {New Balance} | {Under Armour}
{Uniqlo}Que propose surtout Uniqlo ? | Des vêtements basiques | Des chaussures | Des snowboards | Une boutique de jeux PC | Des super-héros
== mode 2 Dior
{Dior}De quel pays vient Dior ? | France | Royaume-Uni | Suisse | Pays-Bas | Corée du Sud
== mode 2 Bata
{Bata}Que propose surtout Bata ? | Des chaussures | Des snowboards | De la mode | Du son pour le cinéma | Des tracteurs
== mode 2 Burton
{Burton}À qui appartient ce logo ? | Burton | Bata | Under Armour | Uniqlo | Helly Hansen // Pays d'origine : États-Unis.
Quel logo correspond à Burton ? | {Burton} | {Under Armour} | {Reebok} | {Uniqlo} | {New Balance}
{Burton}Que propose surtout Burton ? | Des snowboards | Des vêtements de montagne | Des chaussures | Des paniers-repas à cuisiner | Des avis sur les commerces
== mode 3
Combien l'étudiante qui a dessiné le logo de Nike a-t-elle d'abord été payée ? | 35 dollars | 3 500 dollars | 350 dollars | 35 000 dollars | Rien du tout // Carolyn Davidson a reçu plus tard des actions Nike en remerciement.
Quel rocher célèbre a inspiré le logo The North Face ? | Le Half Dome, au Yosemite | Le Cervin | Le mont Rushmore | L'Everest | Le Pain de Sucre
Que tirent les deux chevaux du logo de Levi's ? | Un jean | Une charrue | Une diligence | Un tronc d'arbre | Une charrette de foin // Une façon de montrer que le pantalon ne craque pas.
De quelle devise latine vient le nom Asics ? | Un esprit sain dans un corps sain | Plus vite, plus haut, plus fort | La chance sourit aux audacieux | Je pense donc je suis | Qui va doucement va loin // Anima sana in corpore sano.
Quel animal est sur le logo Moncler ? | Un coq | Un ours | Un aigle | Un bouquetin | Un husky
Dans quelle ville allemande sont nées Adidas et Puma ? | Herzogenaurach | Nuremberg | Munich | Stuttgart | Dortmund
== mode 3 New Balance
{Détail New Balance}À quel logo appartient ce détail agrandi ? | New Balance | Under Armour | Reebok | Bata | Fila
{New Balance}De quel pays vient New Balance ? | États-Unis | Italie | Suède | Espagne | Chine
== mode 3 Under Armour
{Détail Under Armour}À quel logo appartient ce détail agrandi ? | Under Armour | New Balance | Reebok | Burton | Helly Hansen
{Under Armour}De quel pays vient Under Armour ? | États-Unis | Royaume-Uni | Danemark | Canada | Japon
== mode 3 Helly Hansen
{Détail Helly Hansen}À quel logo appartient ce détail agrandi ? | Helly Hansen | Reebok | Uniqlo | New Balance | Bata
{Helly Hansen}De quel pays vient Helly Hansen ? | Norvège | Allemagne | États-Unis | Espagne | Japon
== mode 3 Uniqlo
{Détail Uniqlo}À quel logo appartient ce détail agrandi ? | Uniqlo | Helly Hansen | New Balance | Under Armour | Burton
{Uniqlo}De quel pays vient Uniqlo ? | Japon | Espagne | Italie | Allemagne | Canada
Laquelle de ces marques est japonaise ? | {Uniqlo} | {Helly Hansen} | {Under Armour} | {Burton} | {New Balance}
== mode 3 Bata
{Bata}De quel pays vient Bata ? | Tchéquie | Suède | Royaume-Uni | États-Unis | Canada
== mode 3 Burton
{Détail Burton}À quel logo appartient ce détail agrandi ? | Burton | Reebok | New Balance | Bata | Under Armour
{Burton}De quel pays vient Burton ? | États-Unis | Allemagne | Japon | Suède | Pays-Bas
== mode 3 Anta
{Anta}De quel pays vient Anta ? | Chine | Canada | Allemagne | France | Italie
{Anta}Que propose surtout Anta ? | Des vêtements de sport | Des snowboards | Des chaussures | Des livres, de la musique et du multimédia | Des bons de réduction
== mode 3 Li-Ning
{Li-Ning}À qui appartient ce logo ? | Li-Ning | Anta | Reebok | Bata | New Balance // Pays d'origine : Chine.
Quel logo correspond à Li-Ning ? | {Li-Ning} | {New Balance} | {Reebok} | {Burton} | {Uniqlo}
{Li-Ning}De quel pays vient Li-Ning ? | Chine | Suisse | Italie | Allemagne | Danemark
{Li-Ning}Que propose surtout Li-Ning ? | Des vêtements de sport | Des snowboards | Des chaussures | Des achats en ligne | Reconnaître une chanson
Laquelle de ces marques est chinoise ? | {Li-Ning} | {Burton} | {Under Armour} | {New Balance} | {Uniqlo}
== manger 1
Qui est le vieux monsieur à barbichette du logo KFC ? | Le colonel Sanders | Le capitaine Kentucky | Le général Grant | Le chef Boyardee | Le docteur Pepper
Que veulent dire les lettres KFC ? | Kentucky Fried Chicken | Kansas Fast Chicken | King of Fried Chicken | Kitchen For Children | Kentucky Fresh Cooking
Quels animaux s'affrontent sur la canette Red Bull ? | Deux taureaux | Deux béliers | Deux cerfs | Deux lions | Deux coqs
Que porte aux oreilles La vache qui rit ? | Des boîtes de fromage | Des cloches | Des fleurs | Des anneaux d'or | Des marguerites
Quelle est la couleur de la vache Milka ? | Violette | Rouge | Bleue | Verte | Orange
Quel animal est la mascotte de Nesquik ? | Un lapin | Un ours | Un tigre | Une vache | Un écureuil
Que porte le personnage du logo Pringles ? | Une moustache | Un chapeau | Des lunettes | Une casquette | Une barbe
De quelle couleur est le logo Coca-Cola ? | Rouge | Bleu | Vert | Jaune | Violet
Quel objet voit-on sur le logo Taco Bell ? | Une cloche | Un sombrero | Un cactus | Un piment | Une guitare
Quel est le surnom des deux arches jaunes de McDonald's ? | Les arches dorées | Les portes du soleil | Les ponts jaunes | Les frites géantes | Les ailes d'or
Quel logo de fast-food se trouve entre deux pains ? | Burger King | McDonald's | KFC | Subway | Domino's
== manger 1 McDonald's
{McDonald's}À qui appartient ce logo ? | McDonald's | Coca-Cola | Uber Eats | Red Bull | Starbucks // Pays d'origine : États-Unis.
Quel logo correspond à McDonald's ? | {McDonald's} | {Red Bull} | {Deliveroo} | {Starbucks} | {Taco Bell}
== manger 1 Burger King
{Burger King}Que propose surtout Burger King ? | Des hamburgers | Des paniers-repas à cuisiner | Des sucettes | Des cafés | Une boisson énergisante
== manger 1 KFC
{KFC}Que propose surtout KFC ? | Du poulet frit | Des hamburgers | Des paniers-repas à cuisiner | Des produits alimentaires et ménagers | Des cafés
== manger 1 Starbucks
{Starbucks}À qui appartient ce logo ? | Starbucks | KFC | Burger King | Coca-Cola | McDonald's // Pays d'origine : États-Unis.
Quel logo correspond à Starbucks ? | {Starbucks} | {McDonald's} | {Red Bull} | {Deliveroo} | {Taco Bell}
{Starbucks}Que propose surtout Starbucks ? | Des cafés | Des sodas | Des hamburgers | La livraison de repas | Une boisson énergisante
== manger 1 Coca-Cola
{Coca-Cola}Que propose surtout Coca-Cola ? | Des sodas | Des cafés | Des produits alimentaires et ménagers | La livraison de repas | Une boisson énergisante
== manger 1 Red Bull
{Red Bull}À qui appartient ce logo ? | Red Bull | Deliveroo | McDonald's | Coca-Cola | Starbucks // Pays d'origine : Autriche.
Quel logo correspond à Red Bull ? | {Red Bull} | {Starbucks} | {Deliveroo} | {McDonald's} | {Taco Bell}
{Red Bull}Que propose surtout Red Bull ? | Une boisson énergisante | Des sucettes | Des hamburgers | La livraison de repas | Des produits alimentaires et ménagers
== manger 1 Chupa Chups
{Chupa Chups}Que propose surtout Chupa Chups ? | Des sucettes | Des sodas | Du poulet frit | Des produits alimentaires et ménagers | Une boisson énergisante
== manger 1 Uber Eats
{Uber Eats}Que propose surtout Uber Eats ? | La livraison de repas | Des hamburgers | Du poulet frit | Des sodas | Des cafés
== manger 1 Deliveroo
{Deliveroo}À qui appartient ce logo ? | Deliveroo | Uber Eats | Red Bull | Burger King | Starbucks // Pays d'origine : Royaume-Uni.
Quel logo correspond à Deliveroo ? | {Deliveroo} | {Starbucks} | {McDonald's} | {Just Eat} | {Red Bull}
{Deliveroo}Que propose surtout Deliveroo ? | La livraison de repas | Des hamburgers | Du poulet frit | Des produits alimentaires et ménagers | Une boisson énergisante
== manger 2
Quel personnage est au centre du logo Starbucks ? | Une sirène | Une reine | Une déesse grecque | Une fée | Une princesse inca
Quel peintre a dessiné le logo Chupa Chups ? | Salvador Dalí | Pablo Picasso | Joan Miró | Andy Warhol | Henri Matisse
Quel animal se cache dans la montagne du logo Toblerone ? | Un ours | Un loup | Un aigle | Un chamois | Un renard // L'ours est l'emblème de Berne.
Que voit-on sur le logo Nestlé ? | Un nid d'oiseaux | Une ruche | Un chalet | Une vache | Une goutte de lait // Nestlé veut dire « petit nid » en allemand de Souabe.
Quel animal est la mascotte des Corn Flakes de Kellogg's ? | Un coq | Un tigre | Un toucan | Un singe | Une abeille
Qui vend le Whopper ? | Burger King | McDonald's | KFC | Quick | Subway
Quel slogan accompagne Red Bull ? | Il donne des ailes | Il réveille le lion en toi | Bois et cours | Le goût du risque | Toujours plus haut
== manger 2 McDonald's
{Détail McDonald's}À quel logo appartient ce détail agrandi ? | McDonald's | KFC | Red Bull | Uber Eats | Starbucks
{McDonald's}De quel pays vient McDonald's ? | États-Unis | Japon | Royaume-Uni | Canada | Allemagne
Laquelle de ces marques est américaine ? | {McDonald's} | {Deliveroo} | {Red Bull} | {HelloFresh} | {Glovo}
== manger 2 Burger King
{Burger King}De quel pays vient Burger King ? | États-Unis | Italie | Belgique | France | Royaume-Uni
== manger 2 KFC
{KFC}De quel pays vient KFC ? | États-Unis | France | Espagne | Belgique | Japon
== manger 2 Taco Bell
{Taco Bell}À qui appartient ce logo ? | Taco Bell | Just Eat | HelloFresh | Burger King | DoorDash // Pays d'origine : États-Unis.
Quel logo correspond à Taco Bell ? | {Taco Bell} | {HelloFresh} | {Just Eat} | {Foodpanda} | {Deliveroo}
{Taco Bell}Que propose surtout Taco Bell ? | De la cuisine tex-mex | Des produits alimentaires et ménagers | Des cafés | Des sodas | Une boisson énergisante
== manger 2 Starbucks
{Détail Starbucks}À quel logo appartient ce détail agrandi ? | Starbucks | Coca-Cola | Uber Eats | KFC | Deliveroo
{Starbucks}De quel pays vient Starbucks ? | États-Unis | Royaume-Uni | Allemagne | Italie | Espagne
== manger 2 Coca-Cola
{Coca-Cola}De quel pays vient Coca-Cola ? | États-Unis | Italie | Suisse | France | Allemagne
== manger 2 Red Bull
{Détail Red Bull}À quel logo appartient ce détail agrandi ? | Red Bull | Starbucks | Burger King | Coca-Cola | KFC
{Red Bull}De quel pays vient Red Bull ? | Autriche | France | Italie | Chine | Royaume-Uni
== manger 2 Chupa Chups
{Chupa Chups}De quel pays vient Chupa Chups ? | Espagne | Italie | Royaume-Uni | Belgique | Corée du Sud
== manger 2 Uber Eats
{Uber Eats}De quel pays vient Uber Eats ? | États-Unis | Japon | Royaume-Uni | Pays-Bas | Chine
== manger 2 Deliveroo
{Détail Deliveroo}À quel logo appartient ce détail agrandi ? | Deliveroo | Uber Eats | Starbucks | Red Bull | Burger King
{Deliveroo}De quel pays vient Deliveroo ? | Royaume-Uni | Belgique | Pays-Bas | Italie | Allemagne
== manger 2 Just Eat
{Just Eat}À qui appartient ce logo ? | Just Eat | DoorDash | Glovo | Taco Bell | Deliveroo
Quel logo correspond à Just Eat ? | {Just Eat} | {Taco Bell} | {Foodpanda} | {Glovo} | {Deliveroo}
{Just Eat}Que propose surtout Just Eat ? | La livraison de repas | Des sucettes | Une boisson énergisante | Des produits alimentaires et ménagers | De la cuisine tex-mex
== manger 2 HelloFresh
{HelloFresh}À qui appartient ce logo ? | HelloFresh | Just Eat | Taco Bell | McDonald's | Coca-Cola // Pays d'origine : Allemagne.
Quel logo correspond à HelloFresh ? | {HelloFresh} | {Just Eat} | {Taco Bell} | {Foodpanda} | {Red Bull}
{HelloFresh}Que propose surtout HelloFresh ? | Des paniers-repas à cuisiner | Du poulet frit | Une boisson énergisante | Des produits alimentaires et ménagers | Des cafés
== manger 3
De quel roman vient le nom Starbucks ? | Moby Dick | L'Île au trésor | Robinson Crusoé | Vingt mille lieues sous les mers | Le Vieil Homme et la Mer
Que veut dire Haribo ? | Hans Riegel, Bonn | Harald Richter, Bochum | Happy Ribbon Bonbon | Hambourg, Riga, Bonn | Haricot et bonbon
À quoi correspondent les deux M de M&M's ? | Mars et Murrie | Milk et Mint | Mars et Milky | Mom et Me | Marie et Max
Quel métier faisait John Pemberton, l'inventeur du Coca-Cola ? | Pharmacien | Boulanger | Marin | Avocat | Fermier
D'où vient le nom Danone ? | De Daniel, le fils du fondateur | Du Danube | D'un village du Jura | Du mot danois pour lait | D'une race de vache
Dans quel pays est née la marque Häagen-Dazs ? | Aux États-Unis | Au Danemark | En Suède | En Allemagne | Aux Pays-Bas // Le nom a été inventé pour sonner danois.
== manger 3 Taco Bell
{Détail Taco Bell}À quel logo appartient ce détail agrandi ? | Taco Bell | HelloFresh | Just Eat | Uber Eats | Hungry Jack's
{Taco Bell}De quel pays vient Taco Bell ? | États-Unis | Suisse | Espagne | Danemark | Corée du Sud
Laquelle de ces marques est américaine ? | {Taco Bell} | {HelloFresh} | {Deliveroo} | {Glovo} | {Red Bull}
== manger 3 Just Eat
{Détail Just Eat}À quel logo appartient ce détail agrandi ? | Just Eat | HelloFresh | Deliveroo | DoorDash | Uber Eats
== manger 3 HelloFresh
{Détail HelloFresh}À quel logo appartient ce détail agrandi ? | HelloFresh | Taco Bell | Just Eat | KFC | McDonald's
{HelloFresh}De quel pays vient HelloFresh ? | Allemagne | Espagne | Italie | Danemark | Belgique
Laquelle de ces marques est allemande ? | {HelloFresh} | {Taco Bell} | {McDonald's} | {Deliveroo} | {Red Bull}
== manger 3 DoorDash
{DoorDash}À qui appartient ce logo ? | DoorDash | Glovo | Foodpanda | Hungry Jack's | Just Eat // Pays d'origine : États-Unis.
Quel logo correspond à DoorDash ? | {DoorDash} | {Glovo} | {Foodpanda} | {Unilever} | {Just Eat}
{DoorDash}De quel pays vient DoorDash ? | États-Unis | Royaume-Uni | Pays-Bas | Danemark | Chine
{DoorDash}Que propose surtout DoorDash ? | La livraison de repas | De la cuisine tex-mex | Des cafés | Une boisson énergisante | Des produits alimentaires et ménagers
== manger 3 Unilever
{Unilever}À qui appartient ce logo ? | Unilever | Hungry Jack's | Glovo | Foodpanda | DoorDash
Quel logo correspond à Unilever ? | {Unilever} | {Foodpanda} | {DoorDash} | {Glovo} | {HelloFresh}
{Unilever}Que propose surtout Unilever ? | Des produits alimentaires et ménagers | Des cafés | Du poulet frit | Des sodas | Des sucettes
== manger 3 Glovo
{Glovo}À qui appartient ce logo ? | Glovo | Foodpanda | DoorDash | Hungry Jack's | Just Eat // Pays d'origine : Espagne.
Quel logo correspond à Glovo ? | {Glovo} | {DoorDash} | {Foodpanda} | {Unilever} | {Just Eat}
{Glovo}De quel pays vient Glovo ? | Espagne | États-Unis | Suisse | Allemagne | Danemark
{Glovo}Que propose surtout Glovo ? | La livraison de repas | Des hamburgers | Des produits alimentaires et ménagers | Des sodas | Une boisson énergisante
Laquelle de ces marques est espagnole ? | {Glovo} | {DoorDash} | {Taco Bell} | {Deliveroo} | {HelloFresh}
== manger 3 Foodpanda
{Foodpanda}À qui appartient ce logo ? | Foodpanda | Glovo | DoorDash | Hungry Jack's | Just Eat
Quel logo correspond à Foodpanda ? | {Foodpanda} | {Glovo} | {DoorDash} | {Just Eat} | {Unilever}
{Foodpanda}Que propose surtout Foodpanda ? | La livraison de repas | Des produits alimentaires et ménagers | Des hamburgers | Des cafés | Des sucettes
== manger 3 Hungry Jack's
{Hungry Jack's}De quel pays vient Hungry Jack's ? | Australie | Corée du Sud | Suède | États-Unis | France
{Hungry Jack's}Que propose surtout Hungry Jack's ? | Des hamburgers | Des cafés | La livraison de repas | Des produits alimentaires et ménagers | De la cuisine tex-mex
== magasins 1
Quelles sont les deux couleurs d'IKEA ? | Bleu et jaune | Rouge et blanc | Vert et jaune | Bleu et blanc | Noir et orange // Comme le drapeau suédois.
Quel animal est sur le logo Auchan ? | Un oiseau | Un chat | Un poisson | Un écureuil | Un lapin
Quel dessin sert de logo à Picard ? | Un flocon | Un pingouin | Un glaçon | Une montagne | Un ours blanc
Quel fruit est sur le logo Franprix ? | Une pomme | Une poire | Une fraise | Une banane | Une cerise
Que forme la flèche sous le nom Amazon ? | Un sourire | Un pont | Une vague | Un arc-en-ciel | Un hameçon
Quelle est la couleur du logo Leroy Merlin ? | Vert | Bleu | Rouge | Orange | Violet
Quelle est la couleur du site Leboncoin ? | Orange | Bleu | Vert | Violet | Rose
Quel supermarché a pour logo une grande lettre rouge dans un cercle ? | Magasins U | Lidl | Casino | Carrefour | Monoprix
== magasins 1 Carrefour
{Carrefour}À qui appartient ce logo ? | Carrefour | Intermarché | E.Leclerc | Lidl | Auchan // Pays d'origine : France.
Quel logo correspond à Carrefour ? | {Carrefour} | {Magasins U} | {Auchan} | {E.Leclerc} | {Zalando}
{Carrefour}De quel pays vient Carrefour ? | France | Japon | Canada | Suisse | Italie
== magasins 1 Auchan
{Auchan}À qui appartient ce logo ? | Auchan | Aldi | Magasins U | Carrefour | Lidl // Pays d'origine : France.
Quel logo correspond à Auchan ? | {Auchan} | {E.Leclerc} | {Carrefour} | {Magasins U} | {Vinted}
{Auchan}De quel pays vient Auchan ? | France | Chine | Royaume-Uni | Corée du Sud | Canada
== magasins 1 E.Leclerc
{E.Leclerc}À qui appartient ce logo ? | E.Leclerc | Carrefour | Magasins U | Auchan | Intermarché // Pays d'origine : France.
Quel logo correspond à E.Leclerc ? | {E.Leclerc} | {Magasins U} | {Auchan} | {Carrefour} | {Boulanger}
{E.Leclerc}De quel pays vient E.Leclerc ? | France | Royaume-Uni | États-Unis | Corée du Sud | Pays-Bas
== magasins 1 Intermarché
{Intermarché}De quel pays vient Intermarché ? | France | Royaume-Uni | Canada | Suisse | Pays-Bas
== magasins 1 Magasins U
{Magasins U}À qui appartient ce logo ? | Magasins U | E.Leclerc | Auchan | Aldi | Lidl // Pays d'origine : France.
Quel logo correspond à Magasins U ? | {Magasins U} | {Auchan} | {E.Leclerc} | {Carrefour} | {Vinted}
{Magasins U}De quel pays vient Magasins U ? | France | Royaume-Uni | Belgique | Japon | Espagne
== magasins 1 Lidl
{Lidl}De quel pays vient Lidl ? | Allemagne | France | Pays-Bas | Danemark | États-Unis
== magasins 1 Aldi
{Aldi}De quel pays vient Aldi ? | Allemagne | France | Canada | Royaume-Uni | Pays-Bas
== magasins 1 Picard
{Picard}À qui appartient ce logo ? | Picard | Lidl | Castorama | Intermarché | Magasins U // Pays d'origine : France.
Quel logo correspond à Picard ? | {Picard} | {Vinted} | {Zalando} | {Castorama} | {Carrefour}
{Picard}De quel pays vient Picard ? | France | États-Unis | Italie | Allemagne | Belgique
{Picard}Que propose surtout Picard ? | Des surgelés | Des enchères en ligne | Des produits de droguerie | Des livres et des loisirs créatifs | Des meubles
== magasins 1 Grand Frais
{Grand Frais}De quel pays vient Grand Frais ? | France | Allemagne | Corée du Sud | Pays-Bas | Italie
{Grand Frais}Que propose surtout Grand Frais ? | Des fruits et légumes | Des livres et des loisirs créatifs | De l'électroménager et du multimédia | Des objets faits main | Des produits de droguerie
== magasins 1 Boulanger
{Boulanger}À qui appartient ce logo ? | Boulanger | Darty | Aldi | Picard | Lidl // Pays d'origine : France.
Quel logo correspond à Boulanger ? | {Boulanger} | {Carrefour} | {E.Leclerc} | {Zalando} | {MediaMarkt}
{Boulanger}De quel pays vient Boulanger ? | France | Royaume-Uni | Suisse | Allemagne | Chine
{Boulanger}Que propose surtout Boulanger ? | De l'électroménager et du multimédia | Des livres et des loisirs créatifs | Des produits de droguerie | Des ventes privées | Des surgelés
== magasins 1 Darty
{Darty}De quel pays vient Darty ? | France | Royaume-Uni | Canada | Italie | Pays-Bas
{Darty}Que propose surtout Darty ? | De l'électroménager et du multimédia | Des produits de droguerie | Des objets faits main | Des surgelés | Des fruits et légumes
== magasins 1 Fnac
{Fnac}De quel pays vient Fnac ? | France | Japon | Corée du Sud | Pays-Bas | Belgique
{Fnac}Que propose surtout Fnac ? | Des livres, de la musique et du multimédia | Des produits de droguerie | Des vêtements et chaussures en ligne | Des surgelés | Des fruits et légumes
== magasins 1 Cultura
{Cultura}De quel pays vient Cultura ? | France | Canada | États-Unis | Italie | Royaume-Uni
{Cultura}Que propose surtout Cultura ? | Des livres et des loisirs créatifs | De l'électroménager et du multimédia | Des produits de droguerie | Des fruits et légumes | Des bons de réduction
== magasins 1 Leroy Merlin
{Leroy Merlin}De quel pays vient Leroy Merlin ? | France | Danemark | Royaume-Uni | Suède | Espagne
{Leroy Merlin}Que propose surtout Leroy Merlin ? | Du bricolage | Un outil pour créer sa boutique en ligne | Des surgelés | Des fruits et légumes | Des produits de droguerie
== magasins 1 Castorama
{Castorama}À qui appartient ce logo ? | Castorama | Leroy Merlin | Fnac | Vinted | Magasins U // Pays d'origine : France.
Quel logo correspond à Castorama ? | {Castorama} | {Carrefour} | {Auchan} | {Picard} | {Vinted}
{Castorama}De quel pays vient Castorama ? | France | États-Unis | Suède | Allemagne | Danemark
{Castorama}Que propose surtout Castorama ? | Du bricolage | Des achats en ligne | Des surgelés | Des livres et des loisirs créatifs | Des fruits et légumes
== magasins 1 IKEA
{IKEA}De quel pays vient IKEA ? | Suède | Italie | Pays-Bas | Royaume-Uni | France
{IKEA}Que propose surtout IKEA ? | Des meubles | Des livres et des loisirs créatifs | Des fruits et légumes | Des surgelés | Des produits de droguerie
== magasins 1 Vinted
{Vinted}À qui appartient ce logo ? | Vinted | AliExpress | Lidl | Darty | Carrefour // Pays d'origine : Lituanie.
Quel logo correspond à Vinted ? | {Vinted} | {Picard} | {Boulanger} | {E.Leclerc} | {Auchan}
{Vinted}De quel pays vient Vinted ? | Lituanie | Allemagne | Italie | Royaume-Uni | Suède
{Vinted}Que propose surtout Vinted ? | Des vêtements d'occasion | Des fruits et légumes | Des produits de droguerie | De l'électroménager et du multimédia | Des livres et des loisirs créatifs
== magasins 1 eBay
{eBay}De quel pays vient eBay ? | États-Unis | Suisse | Pays-Bas | Japon | Allemagne
{eBay}Que propose surtout eBay ? | Des enchères en ligne | Des livres et des loisirs créatifs | Des produits de droguerie | Du bricolage | Des surgelés
== magasins 1 Zalando
{Zalando}À qui appartient ce logo ? | Zalando | Cultura | Vinted | Aldi | Leroy Merlin // Pays d'origine : Allemagne.
Quel logo correspond à Zalando ? | {Zalando} | {Castorama} | {E.Leclerc} | {Carrefour} | {Picard}
{Zalando}De quel pays vient Zalando ? | Allemagne | États-Unis | Pays-Bas | Suède | Suisse
{Zalando}Que propose surtout Zalando ? | Des vêtements et chaussures en ligne | Des meubles | Des livres et des loisirs créatifs | Des produits de droguerie | Des fruits et légumes
== magasins 1 AliExpress
{AliExpress}De quel pays vient AliExpress ? | Chine | Allemagne | Pays-Bas | Corée du Sud | Italie
{AliExpress}Que propose surtout AliExpress ? | Des achats en ligne | Des livres et des loisirs créatifs | Des produits de droguerie | De l'électroménager et du multimédia | Des fruits et légumes
== magasins 2
Quelle lettre se cache en blanc dans le logo Carrefour ? | C | F | R | O | A
Quelles lettres relie la flèche d'Amazon ? | A et Z | A et M | M et N | A et N | O et N // Pour dire qu'on y trouve tout, de A à Z.
Quels héros représentent Intermarché ? | Les Mousquetaires | Les Chevaliers | Les Corsaires | Les Gaulois | Les Pompiers
Dans quelle ville bretonne est né le premier magasin E.Leclerc ? | Landerneau | Brest | Quimper | Lorient | Vannes
Que veut dire « Target », et que montre son logo ? | Une cible | Un panier | Un trésor | Une étoile | Un ticket
À combien d'épreuves sportives le nom Decathlon fait-il référence ? | 10 | 5 | 7 | 12 | 20
== magasins 2 Carrefour
{Détail Carrefour}À quel logo appartient ce détail agrandi ? | Carrefour | Auchan | Magasins U | Lidl | Aldi
== magasins 2 Auchan
{Détail Auchan}À quel logo appartient ce détail agrandi ? | Auchan | Carrefour | E.Leclerc | Aldi | Intermarché
== magasins 2 E.Leclerc
{Détail E.Leclerc}À quel logo appartient ce détail agrandi ? | E.Leclerc | Lidl | Carrefour | Intermarché | Auchan
== magasins 2 Magasins U
{Détail Magasins U}À quel logo appartient ce détail agrandi ? | Magasins U | Lidl | E.Leclerc | Auchan | Carrefour
== magasins 2 Monoprix
{Monoprix}À qui appartient ce logo ? | Monoprix | Target | Franprix | Tesco | Rakuten // Pays d'origine : France.
Quel logo correspond à Monoprix ? | {Monoprix} | {Franprix} | {Target} | {Alibaba} | {Macy's}
{Monoprix}De quel pays vient Monoprix ? | France | Allemagne | Japon | États-Unis | Danemark
== magasins 2 Franprix
{Franprix}À qui appartient ce logo ? | Franprix | Tesco | Target | Monoprix | Wish // Pays d'origine : France.
Quel logo correspond à Franprix ? | {Franprix} | {Monoprix} | {Target} | {Wish} | {Rakuten}
{Franprix}De quel pays vient Franprix ? | France | Pays-Bas | Japon | Corée du Sud | Chine
== magasins 2 Picard
{Détail Picard}À quel logo appartient ce détail agrandi ? | Picard | Fnac | Boulanger | eBay | Vinted
Laquelle de ces marques est française ? | {Picard} | {Zalando} | {Vinted} | {Wish} | {Target}
== magasins 2 Boulanger
{Détail Boulanger}À quel logo appartient ce détail agrandi ? | Boulanger | Darty | Lidl | AliExpress | Intermarché
Laquelle de ces marques est française ? | {Boulanger} | {MediaMarkt} | {Vinted} | {Zalando} | {Rakuten}
== magasins 2 Castorama
{Détail Castorama}À quel logo appartient ce détail agrandi ? | Castorama | Leroy Merlin | AliExpress | Magasins U | Grand Frais
Laquelle de ces marques est française ? | {Castorama} | {Vinted} | {Zalando} | {Target} | {Etsy}
== magasins 2 Vinted
{Détail Vinted}À quel logo appartient ce détail agrandi ? | Vinted | Darty | Intermarché | E.Leclerc | Aldi
== magasins 2 Etsy
{Etsy}À qui appartient ce logo ? | Etsy | Groupon | Wish | Franprix | Monoprix // Pays d'origine : États-Unis.
Quel logo correspond à Etsy ? | {Etsy} | {Franprix} | {Alibaba} | {Veepee} | {Monoprix}
{Etsy}De quel pays vient Etsy ? | États-Unis | France | Danemark | Italie | Suisse
{Etsy}Que propose surtout Etsy ? | Des objets faits main | Des livres, de la musique et du multimédia | Des surgelés | Des produits de droguerie | Des fruits et légumes
== magasins 2 Zalando
{Détail Zalando}À quel logo appartient ce détail agrandi ? | Zalando | Aldi | Boulanger | AliExpress | Picard
Laquelle de ces marques est allemande ? | {Zalando} | {Picard} | {Carrefour} | {Magasins U} | {Auchan}
== magasins 2 Alibaba
{Alibaba}À qui appartient ce logo ? | Alibaba | Rakuten | Wish | Monoprix | Groupon // Pays d'origine : Chine.
Quel logo correspond à Alibaba ? | {Alibaba} | {Wish} | {Rakuten} | {Etsy} | {Galaxus}
{Alibaba}De quel pays vient Alibaba ? | Chine | Suède | Danemark | Canada | États-Unis
{Alibaba}Que propose surtout Alibaba ? | Des achats en ligne | Des livres et des loisirs créatifs | De l'électroménager et du multimédia | Des surgelés | Des produits de droguerie
== magasins 2 Target
{Target}À qui appartient ce logo ? | Target | Monoprix | Franprix | Tesco | Rakuten // Pays d'origine : États-Unis.
Quel logo correspond à Target ? | {Target} | {Monoprix} | {Franprix} | {Alibaba} | {E.Leclerc}
{Target}De quel pays vient Target ? | États-Unis | Royaume-Uni | Canada | France | Danemark
== magasins 2 Tesco
{Tesco}De quel pays vient Tesco ? | Royaume-Uni | États-Unis | Espagne | Danemark | France
== magasins 2 MediaMarkt
{MediaMarkt}À qui appartient ce logo ? | MediaMarkt | Veepee | Etsy | Monoprix | Darty // Pays d'origine : Allemagne.
Quel logo correspond à MediaMarkt ? | {MediaMarkt} | {Monoprix} | {Wish} | {Rakuten} | {Etsy}
{MediaMarkt}De quel pays vient MediaMarkt ? | Allemagne | Italie | Royaume-Uni | États-Unis | France
{MediaMarkt}Que propose surtout MediaMarkt ? | De l'électroménager et du multimédia | Des objets faits main | Des fruits et légumes | Des produits de droguerie | Des surgelés
== magasins 2 Veepee
{Veepee}À qui appartient ce logo ? | Veepee | Shopify | Alibaba | Wish | Rakuten // Pays d'origine : France.
Quel logo correspond à Veepee ? | {Veepee} | {Alibaba} | {MediaMarkt} | {Monoprix} | {Etsy}
{Veepee}De quel pays vient Veepee ? | France | Italie | Belgique | Canada | Espagne
{Veepee}Que propose surtout Veepee ? | Des ventes privées | Du bricolage | Des fruits et légumes | Des produits de droguerie | Des surgelés
== magasins 2 Shopify
{Shopify}À qui appartient ce logo ? | Shopify | Groupon | MediaMarkt | Monoprix | Tesco // Pays d'origine : Canada.
Quel logo correspond à Shopify ? | {Shopify} | {Monoprix} | {Groupon} | {Target} | {Veepee}
{Shopify}De quel pays vient Shopify ? | Canada | Japon | États-Unis | Chine | France
{Shopify}Que propose surtout Shopify ? | Un outil pour créer sa boutique en ligne | Des produits de droguerie | Des livres et des loisirs créatifs | Des surgelés | Des fruits et légumes
== magasins 2 Rakuten
{Rakuten}À qui appartient ce logo ? | Rakuten | Wish | Alibaba | Monoprix | Veepee // Pays d'origine : Japon.
Quel logo correspond à Rakuten ? | {Rakuten} | {Alibaba} | {Wish} | {Veepee} | {Franprix}
{Rakuten}De quel pays vient Rakuten ? | Japon | France | États-Unis | Italie | Canada
{Rakuten}Que propose surtout Rakuten ? | Des achats en ligne | Des livres, de la musique et du multimédia | Des surgelés | Des produits de droguerie | Des fruits et légumes
== magasins 2 Wish
{Wish}À qui appartient ce logo ? | Wish | Rakuten | Alibaba | MediaMarkt | Etsy // Pays d'origine : États-Unis.
Quel logo correspond à Wish ? | {Wish} | {Alibaba} | {Rakuten} | {Franprix} | {Groupon}
{Wish}De quel pays vient Wish ? | États-Unis | Danemark | Suisse | Allemagne | Royaume-Uni
{Wish}Que propose surtout Wish ? | Des achats en ligne | Des livres et des loisirs créatifs | De l'électroménager et du multimédia | Des fruits et légumes | Des produits de droguerie
== magasins 2 Groupon
{Groupon}À qui appartient ce logo ? | Groupon | Alibaba | Etsy | Monoprix | Target // Pays d'origine : États-Unis.
Quel logo correspond à Groupon ? | {Groupon} | {Franprix} | {Shopify} | {Target} | {Monoprix}
{Groupon}De quel pays vient Groupon ? | États-Unis | Royaume-Uni | France | Suisse | Italie
{Groupon}Que propose surtout Groupon ? | Des bons de réduction | Des meubles | Des fruits et légumes | Des produits de droguerie | Des livres et des loisirs créatifs
== magasins 3
Que veut dire « Aldi » ? | Albrecht Diskont | Alles Direkt | Alfred Dietrich | Allemagne Distribution | Alt und Billig
Que désignent le I et le K d'IKEA ? | Les initiales du fondateur | Deux villes suédoises | Deux mots pour maison | Les prénoms de ses enfants | Une marque de bois // Ingvar Kamprad, puis Elmtaryd, sa ferme, et Agunnaryd, son village.
D'où vient le nom Auchan ? | D'un quartier de Roubaix, les Hauts-Champs | D'un village breton | Du nom du fondateur | D'un marché chinois | D'une ferme normande
À qui s'adressait la Fnac à ses débuts, d'après son sigle ? | Aux cadres | Aux étudiants | Aux musiciens | Aux professeurs | Aux ouvriers // Fédération nationale d'achats des cadres.
D'où vient le nom Carrefour ? | D'un magasin situé à un croisement de routes | Du nom du fondateur | D'un jeu de cartes | D'une place de Paris | De quatre associés
== magasins 3 Monoprix
{Détail Monoprix}À quel logo appartient ce détail agrandi ? | Monoprix | Target | Tesco | Franprix | Shopify
Laquelle de ces marques est française ? | {Monoprix} | {Target} | {Groupon} | {MediaMarkt} | {Kaufland}
== magasins 3 Franprix
{Détail Franprix}À quel logo appartient ce détail agrandi ? | Franprix | Tesco | Monoprix | Target | MediaMarkt
Laquelle de ces marques est française ? | {Franprix} | {Target} | {Rakuten} | {Kaufland} | {Shopify}
== magasins 3 Etsy
{Détail Etsy}À quel logo appartient ce détail agrandi ? | Etsy | Groupon | Franprix | Veepee | Monoprix
== magasins 3 Alibaba
{Détail Alibaba}À quel logo appartient ce détail agrandi ? | Alibaba | Wish | Rakuten | Veepee | Tesco
== magasins 3 Target
{Détail Target}À quel logo appartient ce détail agrandi ? | Target | Monoprix | Franprix | Tesco | Rakuten
Laquelle de ces marques est américaine ? | {Target} | {Franprix} | {Monoprix} | {Rakuten} | {Kaufland}
== magasins 3 MediaMarkt
{Détail MediaMarkt}À quel logo appartient ce détail agrandi ? | MediaMarkt | Franprix | Tesco | Etsy | Rakuten
Laquelle de ces marques est allemande ? | {MediaMarkt} | {Shopify} | {Etsy} | {Rakuten} | {Franprix}
== magasins 3 Veepee
{Détail Veepee}À quel logo appartient ce détail agrandi ? | Veepee | Tesco | Alibaba | Wish | Groupon
Laquelle de ces marques est française ? | {Veepee} | {Groupon} | {Shopify} | {Rakuten} | {MediaMarkt}
== magasins 3 Shopee
{Shopee}À qui appartient ce logo ? | Shopee | Galaxus | Rossmann | Kaufland | Continente // Pays d'origine : Singapour.
Quel logo correspond à Shopee ? | {Shopee} | {Galaxus} | {Kaufland} | {Rakuten} | {Rossmann}
{Shopee}De quel pays vient Shopee ? | Singapour | Corée du Sud | Royaume-Uni | Italie | Suisse
{Shopee}Que propose surtout Shopee ? | Des achats en ligne | Des livres, de la musique et du multimédia | Des surgelés | Des produits de droguerie | Des fruits et légumes
== magasins 3 Shopify
{Détail Shopify}À quel logo appartient ce détail agrandi ? | Shopify | Wish | Alibaba | Franprix | Target
== magasins 3 Rakuten
{Détail Rakuten}À quel logo appartient ce détail agrandi ? | Rakuten | Alibaba | Wish | MediaMarkt | Shopify
== magasins 3 Rossmann
{Rossmann}À qui appartient ce logo ? | Rossmann | Macy's | Galaxus | Shopee | Kaufland // Pays d'origine : Allemagne.
Quel logo correspond à Rossmann ? | {Rossmann} | {Shopee} | {Kaufland} | {Galaxus} | {Continente}
{Rossmann}De quel pays vient Rossmann ? | Allemagne | Espagne | États-Unis | Suisse | Suède
{Rossmann}Que propose surtout Rossmann ? | Des produits de droguerie | Des fruits et légumes | Des livres et des loisirs créatifs | Des meubles | Des enchères en ligne
Laquelle de ces marques est allemande ? | {Rossmann} | {Galaxus} | {Continente} | {Macy's} | {Shopee}
== magasins 3 Kaufland
{Kaufland}À qui appartient ce logo ? | Kaufland | Macy's | Continente | Target | Shopee // Pays d'origine : Allemagne.
Quel logo correspond à Kaufland ? | {Kaufland} | {Macy's} | {Continente} | {Rossmann} | {Franprix}
{Kaufland}De quel pays vient Kaufland ? | Allemagne | Chine | Royaume-Uni | Japon | Corée du Sud
Laquelle de ces marques est allemande ? | {Kaufland} | {Continente} | {Macy's} | {Shopee} | {Monoprix}
== magasins 3 Wish
{Détail Wish}À quel logo appartient ce détail agrandi ? | Wish | Rakuten | Alibaba | Target | AliExpress
Laquelle de ces marques est américaine ? | {Wish} | {Rakuten} | {Alibaba} | {Monoprix} | {Shopee}
== magasins 3 Galaxus
{Galaxus}À qui appartient ce logo ? | Galaxus | Shopee | Rossmann | Rakuten | Alibaba // Pays d'origine : Suisse.
Quel logo correspond à Galaxus ? | {Galaxus} | {Shopee} | {Macy's} | {Rossmann} | {Continente}
{Galaxus}De quel pays vient Galaxus ? | Suisse | Canada | Italie | États-Unis | Allemagne
{Galaxus}Que propose surtout Galaxus ? | Des achats en ligne | Du bricolage | Des produits de droguerie | Des fruits et légumes | Des surgelés
== magasins 3 Continente
{Continente}À qui appartient ce logo ? | Continente | Macy's | Kaufland | Galaxus | Rossmann // Pays d'origine : Portugal.
Quel logo correspond à Continente ? | {Continente} | {Macy's} | {Kaufland} | {Shopee} | {Target}
{Continente}De quel pays vient Continente ? | Portugal | Allemagne | Pays-Bas | Chine | États-Unis
== magasins 3 Groupon
{Détail Groupon}À quel logo appartient ce détail agrandi ? | Groupon | Target | Shopify | Monoprix | Franprix
== magasins 3 Macy's
{Macy's}À qui appartient ce logo ? | Macy's | Kaufland | Continente | Shopee | Target // Pays d'origine : États-Unis.
Quel logo correspond à Macy's ? | {Macy's} | {Kaufland} | {Continente} | {Rossmann} | {Galaxus}
{Macy's}De quel pays vient Macy's ? | États-Unis | Danemark | Allemagne | Espagne | France
Laquelle de ces marques est américaine ? | {Macy's} | {Kaufland} | {Continente} | {Shopee} | {Galaxus}
== tech 1
Quel fruit croqué sert de logo à Apple ? | Une pomme | Une poire | Une cerise | Une pêche | Une fraise
Quel animal est la mascotte de Linux ? | Un manchot | Un ours | Un renard | Un gnou | Un chat // Il s'appelle Tux.
De quelle couleur est le petit robot Android ? | Vert | Bleu | Rouge | Violet | Orange
Combien de carrés forment le logo Microsoft ? | 4 | 2 | 3 | 6 | 9
Quel objet sert de logo à VLC ? | Un cône de chantier | Un clap de cinéma | Une bobine | Un chapeau de fête | Un phare
Quel fruit est le logo du Raspberry Pi ? | Une framboise | Une mûre | Une fraise | Un raisin | Une cerise
Quel animal est le logo du langage Python ? | Un serpent | Un crocodile | Un dragon | Un lézard | Une anguille
Que veulent dire les lettres HP ? | Hewlett-Packard | High Power | Home Printer | Harvard Processor | Hyper Performance
De quelle créature vient la tête du logo Alienware ? | Un extraterrestre | Un robot | Un zombie | Un dragon | Un fantôme
== tech 1 Apple
{Apple}À qui appartient ce logo ? | Apple | Linux | Nokia | Android | Windows // Pays d'origine : États-Unis.
Quel logo correspond à Apple ? | {Apple} | {Windows} | {Motorola} | {Xiaomi} | {Huawei}
== tech 1 Microsoft
{Microsoft}À qui appartient ce logo ? | Microsoft | Samsung | Bluetooth | LG | Apple // Pays d'origine : États-Unis.
Quel logo correspond à Microsoft ? | {Microsoft} | {Motorola} | {Apple} | {Xiaomi} | {Android}
== tech 1 Windows
{Windows}À qui appartient ce logo ? | Windows | Panasonic | Samsung | Sony | Huawei
Quel logo correspond à Windows ? | {Windows} | {Huawei} | {Xiaomi} | {Bluetooth} | {Apple}
== tech 1 HP
{HP}À qui appartient ce logo ? | HP | TomTom | ChatGPT | Lenovo | Bosch // Pays d'origine : États-Unis.
Quel logo correspond à HP ? | {HP} | {Bluetooth} | {Windows} | {ChatGPT} | {Motorola}
{HP}Que propose surtout HP ? | Des ordinateurs et imprimantes | Des disques durs | Des pellicules photo | Des enceintes et casques audio | Des smartphones
== tech 1 Dell
{Dell}Que propose surtout Dell ? | Des ordinateurs | Des machines à café | Un lecteur vidéo | Des caméras à 360 degrés | Des réseaux téléphoniques
== tech 1 Lenovo
{Lenovo}Que propose surtout Lenovo ? | Des ordinateurs | Des GPS | Des drones | Des smartphones réparables | Des imprimantes
== tech 1 Asus
{Asus}Que propose surtout Asus ? | Des ordinateurs | Une intelligence artificielle | Des GPS et montres de sport | Des casques audio | Des réseaux téléphoniques
== tech 1 Acer
{Acer}Que propose surtout Acer ? | Des ordinateurs | Des smartphones réparables | Des robots aspirateurs | Des réseaux téléphoniques | Des GPS et montres de sport
== tech 1 Intel
{Intel}Que propose surtout Intel ? | Des processeurs | Des bracelets d'activité | Un lecteur vidéo | Des casques et micros | Des box et routeurs wifi
== tech 1 Huawei
{Huawei}À qui appartient ce logo ? | Huawei | Panasonic | Microsoft | Apple | Linux // Pays d'origine : Chine.
Quel logo correspond à Huawei ? | {Huawei} | {Microsoft} | {Android} | {Motorola} | {Apple}
== tech 1 Xiaomi
{Xiaomi}À qui appartient ce logo ? | Xiaomi | Huawei | Windows | Nokia | Samsung // Pays d'origine : Chine.
Quel logo correspond à Xiaomi ? | {Xiaomi} | {Linux} | {Huawei} | {Apple} | {Microsoft}
== tech 1 Motorola
{Motorola}À qui appartient ce logo ? | Motorola | Windows | Linux | Android | Bluetooth // Pays d'origine : États-Unis.
Quel logo correspond à Motorola ? | {Motorola} | {Huawei} | {Windows} | {Bluetooth} | {Xiaomi}
== tech 1 Android
{Android}À qui appartient ce logo ? | Android | Sony | Panasonic | Apple | Huawei
Quel logo correspond à Android ? | {Android} | {Motorola} | {Apple} | {Bluetooth} | {Windows}
== tech 1 Bose
{Bose}Que propose surtout Bose ? | Des enceintes et casques audio | Des bracelets d'activité | Du son pour le cinéma | Des robots aspirateurs | Du matériel pour joueurs
== tech 1 JBL
{JBL}Que propose surtout JBL ? | Des enceintes et casques audio | Un lecteur vidéo | Des bracelets d'activité | Des logiciels de création | Des robots aspirateurs
== tech 1 Beats
{Beats}À qui appartient ce logo ? | Beats | Android | Apple | Intel | Microsoft // Pays d'origine : États-Unis.
Quel logo correspond à Beats ? | {Beats} | {Linux} | {Android} | {TomTom} | {Bluetooth}
{Beats}Que propose surtout Beats ? | Des casques audio | Du matériel électrique | Des GPS et montres de sport | Une intelligence artificielle | Du son pour le cinéma
== tech 1 Nikon
{Nikon}Que propose surtout Nikon ? | Des appareils photo | Des cartes graphiques | Une intelligence artificielle | Des drones | Des smartphones
== tech 1 TomTom
{TomTom}À qui appartient ce logo ? | TomTom | Intel | Huawei | Linux | Sony // Pays d'origine : Pays-Bas.
Quel logo correspond à TomTom ? | {TomTom} | {Motorola} | {Apple} | {Linux} | {Android}
{TomTom}Que propose surtout TomTom ? | Des GPS | Des casques et micros | Une suite bureautique gratuite | Des réseaux téléphoniques | De l'outillage et de l'électroménager
== tech 1 Bluetooth
{Bluetooth}À qui appartient ce logo ? | Bluetooth | Apple | LG | Huawei | Windows
Quel logo correspond à Bluetooth ? | {Bluetooth} | {Linux} | {Windows} | {Android} | {Xiaomi}
== tech 1 Bosch
{Bosch}À qui appartient ce logo ? | Bosch | Acer | Android | Lenovo | TomTom // Pays d'origine : Allemagne.
Quel logo correspond à Bosch ? | {Bosch} | {Motorola} | {ChatGPT} | {VLC} | {Apple}
{Bosch}Que propose surtout Bosch ? | De l'outillage et de l'électroménager | Des imprimantes | Des machines à café | Du matériel pour joueurs | Des appareils photo
== tech 1 Linux
{Linux}À qui appartient ce logo ? | Linux | Windows | Bluetooth | Xiaomi | Huawei
Quel logo correspond à Linux ? | {Linux} | {Huawei} | {Xiaomi} | {Bluetooth} | {Motorola}
== tech 1 VLC
{VLC}À qui appartient ce logo ? | VLC | TomTom | Linux | Nikon | Panasonic // Pays d'origine : France.
Quel logo correspond à VLC ? | {VLC} | {Linux} | {HP} | {Bosch} | {TomTom}
{VLC}Que propose surtout VLC ? | Un lecteur vidéo | Des logiciels de création | Des smartphones réparables | Des GPS | Des casques audio
== tech 1 ChatGPT
{ChatGPT}À qui appartient ce logo ? | ChatGPT | Samsung | Dell | Panasonic | Nikon // Pays d'origine : États-Unis.
Quel logo correspond à ChatGPT ? | {ChatGPT} | {VLC} | {Bosch} | {Apple} | {Xiaomi}
{ChatGPT}Que propose surtout ChatGPT ? | Une intelligence artificielle | Des smartphones réparables | Des logiciels de création | Des box et routeurs wifi | Des GPS
== tech 2
Que réunit le symbole Bluetooth ? | Les initiales d'un roi viking en runes | Deux flèches et un éclair | Les lettres B et L | Un papillon et une antenne | Une clé et une serrure // Harald à la dent bleue, roi du Danemark.
Quel monument évoquent les barres du logo Cisco ? | Le pont du Golden Gate | La tour Eiffel | Le Capitole | Le pont de Brooklyn | L'Empire State Building // Cisco vient de San Francisco.
Que dessine le logo de Nvidia ? | Un œil | Un escargot | Une vague | Une fleur | Un coquillage
Que veulent dire les lettres IBM ? | International Business Machines | Intel Binary Memory | Industrial Bureau of Machines | Internet Business Model | Inter Bank Machines
D'où vient le nom Nokia ? | D'une ville finlandaise | D'un lac suédois | Du fondateur | D'un mot japonais | D'une forêt norvégienne
Quel est le logo du langage Java ? | Une tasse de café | Une île | Un palmier | Un volcan | Un dauphin
Quel animal porte les conteneurs sur le logo Docker ? | Une baleine | Un éléphant | Une tortue | Un dauphin | Un chameau
Que montre le logo Ubuntu ? | Trois personnes en cercle | Trois planètes | Trois fleurs | Un soleil | Une roue de vélo // Ubuntu parle d'humanité envers les autres.
Que voit-on sur le logo MSI ? | Un dragon | Un phénix | Un loup | Un taureau | Un serpent
== tech 2 Apple
{Détail Apple}À quel logo appartient ce détail agrandi ? | Apple | Microsoft | Motorola | LG | Xiaomi
{Apple}De quel pays vient Apple ? | États-Unis | Italie | Chine | Corée du Sud | Danemark
== tech 2 Microsoft
{Détail Microsoft}À quel logo appartient ce détail agrandi ? | Microsoft | Nokia | Xiaomi | LG | Motorola
{Microsoft}De quel pays vient Microsoft ? | États-Unis | France | Danemark | Corée du Sud | Suède
Laquelle de ces marques est américaine ? | {Microsoft} | {Xiaomi} | {Huawei} | {VLC} | {TomTom}
== tech 2 Windows
{Détail Windows}À quel logo appartient ce détail agrandi ? | Windows | Motorola | Sony | Panasonic | LG
== tech 2 Samsung
{Samsung}De quel pays vient Samsung ? | Corée du Sud | Danemark | Espagne | Allemagne | Royaume-Uni
== tech 2 Sony
{Sony}De quel pays vient Sony ? | Japon | Allemagne | France | États-Unis | Belgique
== tech 2 LG
{Détail LG}À quel logo appartient ce détail agrandi ? | LG | Panasonic | Android | Sony | Bluetooth
{LG}De quel pays vient LG ? | Corée du Sud | Royaume-Uni | Allemagne | France | Chine
== tech 2 HP
{Détail HP}À quel logo appartient ce détail agrandi ? | HP | VLC | Sony | Linux | Bose
{HP}De quel pays vient HP ? | États-Unis | Suisse | Royaume-Uni | Allemagne | Canada
== tech 2 Dell
{Dell}De quel pays vient Dell ? | États-Unis | France | Espagne | Corée du Sud | Danemark
== tech 2 Lenovo
{Lenovo}De quel pays vient Lenovo ? | Chine | Suisse | France | Pays-Bas | États-Unis
== tech 2 Asus
{Asus}De quel pays vient Asus ? | Taïwan | Canada | France | États-Unis | Suisse
== tech 2 Acer
{Acer}De quel pays vient Acer ? | Taïwan | États-Unis | Japon | France | Espagne
== tech 2 Intel
{Intel}De quel pays vient Intel ? | États-Unis | Corée du Sud | Espagne | Allemagne | France
== tech 2 AMD
{AMD}Que propose surtout AMD ? | Des processeurs | Des robots aspirateurs | Des caméras à 360 degrés | Des disques durs | Des box et routeurs wifi
== tech 2 Nvidia
{Nvidia}À qui appartient ce logo ? | Nvidia | MSI | Adobe | Fairphone | Garmin // Pays d'origine : États-Unis.
Quel logo correspond à Nvidia ? | {Nvidia} | {Python} | {OnePlus} | {BlackBerry} | {Alienware}
{Nvidia}Que propose surtout Nvidia ? | Des cartes graphiques | Des robots aspirateurs | Des appareils photo | Des machines à café | Des enceintes et casques audio
== tech 2 Huawei
{Détail Huawei}À quel logo appartient ce détail agrandi ? | Huawei | Windows | Xiaomi | Android | Motorola
{Huawei}De quel pays vient Huawei ? | Chine | Allemagne | France | Belgique | Italie
== tech 2 Xiaomi
{Détail Xiaomi}À quel logo appartient ce détail agrandi ? | Xiaomi | Huawei | Android | Panasonic | Windows
{Xiaomi}De quel pays vient Xiaomi ? | Chine | Italie | Royaume-Uni | Corée du Sud | États-Unis
== tech 2 OnePlus
{OnePlus}À qui appartient ce logo ? | OnePlus | Epson | Kodak | Adobe | Python // Pays d'origine : Chine.
Quel logo correspond à OnePlus ? | {OnePlus} | {Python} | {GitHub} | {Dolby} | {Ubuntu}
{OnePlus}Que propose surtout OnePlus ? | Des smartphones | Des caméras à 360 degrés | Des machines à café | Des ordinateurs pour joueurs | Des enceintes et casques audio
== tech 2 Nokia
{Nokia}De quel pays vient Nokia ? | Finlande | Belgique | Canada | Italie | Suisse
== tech 2 Motorola
{Détail Motorola}À quel logo appartient ce détail agrandi ? | Motorola | LG | Samsung | Microsoft | Apple
{Motorola}De quel pays vient Motorola ? | États-Unis | Italie | Suède | Pays-Bas | Corée du Sud
== tech 2 Android
{Détail Android}À quel logo appartient ce détail agrandi ? | Android | Xiaomi | Motorola | Huawei | Apple
== tech 2 Bose
{Bose}De quel pays vient Bose ? | États-Unis | Belgique | Italie | Suède | Suisse
== tech 2 JBL
{JBL}De quel pays vient JBL ? | États-Unis | Italie | Chine | Suisse | France
== tech 2 Beats
{Détail Beats}À quel logo appartient ce détail agrandi ? | Beats | Nikon | Sony | Asus | Apple
{Beats}De quel pays vient Beats ? | États-Unis | Danemark | Italie | Canada | Corée du Sud
== tech 2 Nikon
{Nikon}De quel pays vient Nikon ? | Japon | Danemark | Royaume-Uni | États-Unis | Chine
== tech 2 Kodak
{Kodak}Que propose surtout Kodak ? | Des pellicules photo | Des machines à café | Du matériel électrique | Des casques et platines vinyle | Des box et routeurs wifi
== tech 2 Leica
{Leica}Que propose surtout Leica ? | Des appareils photo | Des casques audio | Des mini-ordinateurs | Des robots aspirateurs | Une intelligence artificielle
== tech 2 Garmin
{Garmin}Que propose surtout Garmin ? | Des GPS et montres de sport | Des casques audio | Des caméras à 360 degrés | Du matériel électrique | Des smartphones réparables
== tech 2 TomTom
{Détail TomTom}À quel logo appartient ce détail agrandi ? | TomTom | Linux | Microsoft | Apple | LG
{TomTom}De quel pays vient TomTom ? | Pays-Bas | Corée du Sud | Espagne | États-Unis | Suisse
== tech 2 Panasonic
{Panasonic}De quel pays vient Panasonic ? | Japon | Italie | Allemagne | France | Royaume-Uni
== tech 2 Epson
{Epson}Que propose surtout Epson ? | Des imprimantes | Des GPS et montres de sport | Des smartphones réparables | Une suite bureautique gratuite | Du son pour le cinéma
== tech 2 Bluetooth
{Détail Bluetooth}À quel logo appartient ce détail agrandi ? | Bluetooth | Xiaomi | Microsoft | Sony | Android
== tech 2 Razer
{Razer}À qui appartient ce logo ? | Razer | Ubuntu | Python | BlackBerry | GitHub
Quel logo correspond à Razer ? | {Razer} | {BlackBerry} | {Ubuntu} | {GitHub} | {Python}
== tech 2 DJI
{DJI}Que propose surtout DJI ? | Des drones | Un lecteur vidéo | Des imprimantes | Des casques et micros | Des box et routeurs wifi
== tech 2 Bosch
{Détail Bosch}À quel logo appartient ce détail agrandi ? | Bosch | Nokia | Lenovo | Microsoft | Panasonic
{Bosch}De quel pays vient Bosch ? | Allemagne | Royaume-Uni | Chine | Canada | France
Laquelle de ces marques est allemande ? | {Bosch} | {Beats} | {Microsoft} | {HP} | {Apple}
== tech 2 De'Longhi
{De'Longhi}Que propose surtout De'Longhi ? | Des machines à café | Des réseaux téléphoniques | Du matériel électrique | Des casques et micros | Des smartphones réparables
== tech 2 Linux
{Détail Linux}À quel logo appartient ce détail agrandi ? | Linux | Sony | LG | Xiaomi | Motorola
== tech 2 Ubuntu
{Ubuntu}À qui appartient ce logo ? | Ubuntu | Java | Python | BlackBerry | GitHub
Quel logo correspond à Ubuntu ? | {Ubuntu} | {GitHub} | {Java} | {BlackBerry} | {Razer}
== tech 2 Raspberry Pi
{Raspberry Pi}À qui appartient ce logo ? | Raspberry Pi | Leica | Razer | MSI | Fairphone // Pays d'origine : Royaume-Uni.
Quel logo correspond à Raspberry Pi ? | {Raspberry Pi} | {Java} | {GitHub} | {Claude} | {Razer}
{Raspberry Pi}Que propose surtout Raspberry Pi ? | Des mini-ordinateurs | Des smartphones réparables | Des bracelets d'activité | Des caméras à 360 degrés | Des GPS
== tech 2 BlackBerry
{BlackBerry}À qui appartient ce logo ? | BlackBerry | Python | Java | GitHub | Ubuntu // Pays d'origine : Canada.
Quel logo correspond à BlackBerry ? | {BlackBerry} | {Razer} | {Java} | {Ubuntu} | {Python}
== tech 2 Fairphone
{Fairphone}Que propose surtout Fairphone ? | Des smartphones réparables | Des robots aspirateurs | Du son pour le cinéma | Des GPS | Des pellicules photo
== tech 2 MSI
{MSI}À qui appartient ce logo ? | MSI | Alienware | Adobe | Dolby | Garmin // Pays d'origine : Taïwan.
Quel logo correspond à MSI ? | {MSI} | {Alienware} | {LibreOffice} | {Dolby} | {Nvidia}
{MSI}Que propose surtout MSI ? | Des ordinateurs pour joueurs | Des appareils photo | Des drones | Des robots aspirateurs | Des machines à café
== tech 2 Alienware
{Alienware}À qui appartient ce logo ? | Alienware | MSI | Adobe | AMD | BlackBerry // Pays d'origine : États-Unis.
Quel logo correspond à Alienware ? | {Alienware} | {MSI} | {Java} | {Adobe} | {Razer}
{Alienware}Que propose surtout Alienware ? | Des ordinateurs pour joueurs | Des smartphones | Des drones | Des enceintes et casques audio | Une intelligence artificielle
== tech 2 TP-Link
{TP-Link}À qui appartient ce logo ? | TP-Link | AMD | Python | Claude | Leica // Pays d'origine : Chine.
Quel logo correspond à TP-Link ? | {TP-Link} | {Razer} | {OnePlus} | {Dolby} | {Nvidia}
{TP-Link}Que propose surtout TP-Link ? | Des box et routeurs wifi | Des ordinateurs | Des robots aspirateurs | Une intelligence artificielle | Des casques et micros
== tech 2 Dolby
{Dolby}À qui appartient ce logo ? | Dolby | Nvidia | DJI | MSI | Python // Pays d'origine : États-Unis.
Quel logo correspond à Dolby ? | {Dolby} | {Adobe} | {Python} | {BlackBerry} | {Alienware}
{Dolby}Que propose surtout Dolby ? | Du son pour le cinéma | Des cartes électroniques | Des casques et micros | Des robots aspirateurs | Des pellicules photo
== tech 2 Adobe
{Adobe}À qui appartient ce logo ? | Adobe | BlackBerry | Kodak | Epson | OnePlus // Pays d'origine : États-Unis.
Quel logo correspond à Adobe ? | {Adobe} | {Nvidia} | {Java} | {Alienware} | {Claude}
{Adobe}Que propose surtout Adobe ? | Des logiciels de création | Des bracelets d'activité | Des pellicules photo | Des GPS | Des smartphones
== tech 2 VLC
{Détail VLC}À quel logo appartient ce détail agrandi ? | VLC | Bosch | Microsoft | JBL | Xiaomi
{VLC}De quel pays vient VLC ? | France | États-Unis | Royaume-Uni | Espagne | Belgique
== tech 2 LibreOffice
{LibreOffice}À qui appartient ce logo ? | LibreOffice | OnePlus | Ubuntu | Python | Claude
Quel logo correspond à LibreOffice ? | {LibreOffice} | {Claude} | {Raspberry Pi} | {Ubuntu} | {TP-Link}
{LibreOffice}Que propose surtout LibreOffice ? | Une suite bureautique gratuite | Des bracelets d'activité | De l'outillage et de l'électroménager | Des enceintes et casques audio | Des caméras à 360 degrés
== tech 2 ChatGPT
{Détail ChatGPT}À quel logo appartient ce détail agrandi ? | ChatGPT | Panasonic | HP | Xiaomi | Dell
{ChatGPT}De quel pays vient ChatGPT ? | États-Unis | Italie | Chine | Suisse | Espagne
Laquelle de ces marques est américaine ? | {ChatGPT} | {VLC} | {Bosch} | {Xiaomi} | {Huawei}
== tech 2 Claude
{Claude}À qui appartient ce logo ? | Claude | Nvidia | ChatGPT | Fairphone | Alienware // Pays d'origine : États-Unis.
Quel logo correspond à Claude ? | {Claude} | {TP-Link} | {GitHub} | {Dolby} | {Grok}
{Claude}Que propose surtout Claude ? | Une intelligence artificielle | Des mini-ordinateurs | Des réseaux téléphoniques | Des casques et platines vinyle | Un lecteur vidéo
== tech 2 Python
{Python}À qui appartient ce logo ? | Python | Razer | Ubuntu | Java | BlackBerry
Quel logo correspond à Python ? | {Python} | {Razer} | {Java} | {BlackBerry} | {GitHub}
== tech 2 Java
{Java}À qui appartient ce logo ? | Java | GitHub | Python | BlackBerry | Razer
Quel logo correspond à Java ? | {Java} | {GitHub} | {Razer} | {BlackBerry} | {Ubuntu}
== tech 2 GitHub
{GitHub}À qui appartient ce logo ? | GitHub | BlackBerry | Java | Python | Razer
Quel logo correspond à GitHub ? | {GitHub} | {Python} | {Java} | {Razer} | {BlackBerry}
== tech 3
Qui figurait sur le tout premier logo d'Apple ? | Isaac Newton | Albert Einstein | Adam et Ève | Steve Jobs | Guillaume Tell // Il lisait sous son pommier.
Que veut dire « Samsung » en coréen ? | Trois étoiles | Grand dragon | Nouvelle vague | Lumière du matin | Tigre blanc
De quelles marques viennent les lettres LG ? | Lucky et Goldstar | Life et Good | Light et Glass | London et Geneva | Leader et Global
De quelle divinité vient le nom Canon ? | Kannon, déesse de la miséricorde | Raijin, dieu du tonnerre | Amaterasu, déesse du soleil | Inari, dieu du riz | Ebisu, dieu des pêcheurs
Que racontent les lettres du logo Vaio, de Sony ? | Une onde analogique puis un 1 et un 0 | Un train et deux gares | Une montagne et le mont Fuji | Un éclair et une pile | Une note et un silence
Combien de bandes horizontales découpent le logo IBM actuel ? | 8 | 5 | 6 | 10 | 13
Comment s'appelle le personnage mi-chat mi-pieuvre de GitHub ? | Octocat | Gitty | Kittypus | Tentacat | Purrgit
== tech 3 AMD
{AMD}De quel pays vient AMD ? | États-Unis | Corée du Sud | Royaume-Uni | Suède | Belgique
== tech 3 Nvidia
{Détail Nvidia}À quel logo appartient ce détail agrandi ? | Nvidia | Claude | Dolby | GitHub | MSI
{Nvidia}De quel pays vient Nvidia ? | États-Unis | Danemark | Belgique | Allemagne | Chine
Laquelle de ces marques est américaine ? | {Nvidia} | {TP-Link} | {BlackBerry} | {OnePlus} | {MSI}
== tech 3 OnePlus
{Détail OnePlus}À quel logo appartient ce détail agrandi ? | OnePlus | Razer | BlackBerry | GitHub | Python
{OnePlus}De quel pays vient OnePlus ? | Chine | Allemagne | Italie | Royaume-Uni | Suède
Laquelle de ces marques est chinoise ? | {OnePlus} | {Alienware} | {Nvidia} | {Adobe} | {Raspberry Pi}
== tech 3 Sennheiser
{Sennheiser}À qui appartient ce logo ? | Sennheiser | Arduino | Mistral AI | Commodore | Ericsson // Pays d'origine : Allemagne.
Quel logo correspond à Sennheiser ? | {Sennheiser} | {Insta360} | {Ericsson} | {Perplexity} | {Corsair}
{Sennheiser}De quel pays vient Sennheiser ? | Allemagne | Suède | Espagne | Suisse | Danemark
{Sennheiser}Que propose surtout Sennheiser ? | Des casques et micros | Un lecteur vidéo | De l'outillage et de l'électroménager | Des machines à café | Des appareils photo
== tech 3 Audio-Technica
{Audio-Technica}À qui appartient ce logo ? | Audio-Technica | Seagate | JavaScript | Insta360 | SteelSeries // Pays d'origine : Japon.
Quel logo correspond à Audio-Technica ? | {Audio-Technica} | {Insta360} | {JavaScript} | {Corsair} | {Seagate}
{Audio-Technica}De quel pays vient Audio-Technica ? | Japon | Italie | Canada | États-Unis | Suède
{Audio-Technica}Que propose surtout Audio-Technica ? | Des casques et platines vinyle | Des box et routeurs wifi | Des ordinateurs et imprimantes | Des robots aspirateurs | Des réseaux téléphoniques
Laquelle de ces marques est japonaise ? | {Audio-Technica} | {Corsair} | {Ericsson} | {Sennheiser} | {SteelSeries}
== tech 3 Kodak
{Détail Kodak}À quel logo appartient ce détail agrandi ? | Kodak | GitHub | Nvidia | Razer | Epson
{Kodak}De quel pays vient Kodak ? | États-Unis | Japon | Chine | France | Belgique
== tech 3 Leica
{Leica}De quel pays vient Leica ? | Allemagne | États-Unis | Italie | Corée du Sud | Japon
== tech 3 Epson
{Epson}De quel pays vient Epson ? | Japon | Suède | Allemagne | Pays-Bas | France
== tech 3 Razer
{Détail Razer}À quel logo appartient ce détail agrandi ? | Razer | Java | BlackBerry | GitHub | Ubuntu
== tech 3 DJI
{DJI}De quel pays vient DJI ? | Chine | Royaume-Uni | Italie | Belgique | Japon
== tech 3 Insta360
{Insta360}À qui appartient ce logo ? | Insta360 | Audio-Technica | Docker | Grok | Fitbit // Pays d'origine : Chine.
Quel logo correspond à Insta360 ? | {Insta360} | {Ericsson} | {Grok} | {Fitbit} | {Corsair}
{Insta360}De quel pays vient Insta360 ? | Chine | États-Unis | Corée du Sud | Danemark | Royaume-Uni
{Insta360}Que propose surtout Insta360 ? | Des caméras à 360 degrés | Des mini-ordinateurs | Des machines à café | Des appareils photo | Des smartphones
Laquelle de ces marques est chinoise ? | {Insta360} | {iRobot} | {Fitbit} | {Corsair} | {SteelSeries}
== tech 3 Schneider Electric
{Schneider Electric}À qui appartient ce logo ? | Schneider Electric | Mistral AI | JavaScript | Fitbit | Ericsson // Pays d'origine : France.
Quel logo correspond à Schneider Electric ? | {Schneider Electric} | {JavaScript} | {Corsair} | {Perplexity} | {SteelSeries}
{Schneider Electric}De quel pays vient Schneider Electric ? | France | Royaume-Uni | Italie | Allemagne | Canada
{Schneider Electric}Que propose surtout Schneider Electric ? | Du matériel électrique | Un lecteur vidéo | Des bracelets d'activité | Des réseaux téléphoniques | Des box et routeurs wifi
Laquelle de ces marques est française ? | {Schneider Electric} | {Corsair} | {Perplexity} | {Ericsson} | {Grok}
== tech 3 De'Longhi
{De'Longhi}De quel pays vient De'Longhi ? | Italie | Corée du Sud | Canada | Royaume-Uni | Danemark
== tech 3 Ubuntu
{Détail Ubuntu}À quel logo appartient ce détail agrandi ? | Ubuntu | Razer | GitHub | BlackBerry | Java
== tech 3 Raspberry Pi
{Détail Raspberry Pi}À quel logo appartient ce détail agrandi ? | Raspberry Pi | TP-Link | Kodak | Leica | Garmin
{Raspberry Pi}De quel pays vient Raspberry Pi ? | Royaume-Uni | Suède | Belgique | Allemagne | Chine
== tech 3 Arduino
{Arduino}À qui appartient ce logo ? | Arduino | Mistral AI | Docker | iRobot | JavaScript // Pays d'origine : Italie.
Quel logo correspond à Arduino ? | {Arduino} | {iRobot} | {Audio-Technica} | {Schneider Electric} | {Grok}
{Arduino}De quel pays vient Arduino ? | Italie | Espagne | Corée du Sud | Royaume-Uni | Danemark
{Arduino}Que propose surtout Arduino ? | Des cartes électroniques | Des machines à café | Des caméras à 360 degrés | Des drones | Des box et routeurs wifi
== tech 3 BlackBerry
{Détail BlackBerry}À quel logo appartient ce détail agrandi ? | BlackBerry | Python | Razer | GitHub | Java
{BlackBerry}De quel pays vient BlackBerry ? | Canada | Royaume-Uni | France | Japon | Pays-Bas
== tech 3 Fitbit
{Fitbit}À qui appartient ce logo ? | Fitbit | Sennheiser | SteelSeries | iRobot | Grok // Pays d'origine : États-Unis.
Quel logo correspond à Fitbit ? | {Fitbit} | {iRobot} | {SteelSeries} | {Insta360} | {Corsair}
{Fitbit}De quel pays vient Fitbit ? | États-Unis | Chine | France | Suède | Italie
{Fitbit}Que propose surtout Fitbit ? | Des bracelets d'activité | Des GPS | Des robots aspirateurs | Des cartes graphiques | Une intelligence artificielle
Laquelle de ces marques est américaine ? | {Fitbit} | {Sennheiser} | {Arduino} | {SteelSeries} | {Ericsson}
== tech 3 iRobot
{iRobot}À qui appartient ce logo ? | iRobot | Commodore | Docker | Audio-Technica | SteelSeries // Pays d'origine : États-Unis.
Quel logo correspond à iRobot ? | {iRobot} | {Corsair} | {JavaScript} | {Audio-Technica} | {Docker}
{iRobot}De quel pays vient iRobot ? | États-Unis | Italie | France | Royaume-Uni | Suède
{iRobot}Que propose surtout iRobot ? | Des robots aspirateurs | Des casques et platines vinyle | Des GPS | Des processeurs | Un lecteur vidéo
Laquelle de ces marques est américaine ? | {iRobot} | {Sennheiser} | {SteelSeries} | {Ericsson} | {Audio-Technica}
== tech 3 Fairphone
{Fairphone}De quel pays vient Fairphone ? | Pays-Bas | Italie | Corée du Sud | Canada | Allemagne
== tech 3 Corsair
{Corsair}À qui appartient ce logo ? | Corsair | SteelSeries | Commodore | JavaScript | Fitbit // Pays d'origine : États-Unis.
Quel logo correspond à Corsair ? | {Corsair} | {SteelSeries} | {Schneider Electric} | {Sennheiser} | {Insta360}
{Corsair}De quel pays vient Corsair ? | États-Unis | Allemagne | Canada | Italie | Pays-Bas
{Corsair}Que propose surtout Corsair ? | Du matériel pour joueurs | Des disques durs | Des smartphones | Des GPS | Des réseaux téléphoniques
Laquelle de ces marques est américaine ? | {Corsair} | {SteelSeries} | {Sennheiser} | {Insta360} | {Ericsson}
== tech 3 MSI
{Détail MSI}À quel logo appartient ce détail agrandi ? | MSI | Alienware | BlackBerry | DJI | Epson
{MSI}De quel pays vient MSI ? | Taïwan | Espagne | Corée du Sud | Royaume-Uni | France
== tech 3 Alienware
{Détail Alienware}À quel logo appartient ce détail agrandi ? | Alienware | MSI | Kodak | Nvidia | Ubuntu
{Alienware}De quel pays vient Alienware ? | États-Unis | Danemark | Suède | Italie | Suisse
== tech 3 SteelSeries
{SteelSeries}À qui appartient ce logo ? | SteelSeries | Corsair | Audio-Technica | Grok | Ericsson // Pays d'origine : Danemark.
Quel logo correspond à SteelSeries ? | {SteelSeries} | {Corsair} | {Docker} | {Ericsson} | {Sennheiser}
{SteelSeries}De quel pays vient SteelSeries ? | Danemark | Corée du Sud | Italie | Royaume-Uni | Allemagne
{SteelSeries}Que propose surtout SteelSeries ? | Du matériel pour joueurs | Des box et routeurs wifi | Une intelligence artificielle | Des machines à café | Des smartphones réparables
== tech 3 Seagate
{Seagate}À qui appartient ce logo ? | Seagate | Commodore | Docker | Ericsson | Arduino // Pays d'origine : États-Unis.
Quel logo correspond à Seagate ? | {Seagate} | {Schneider Electric} | {Corsair} | {Fitbit} | {SteelSeries}
{Seagate}De quel pays vient Seagate ? | États-Unis | Belgique | Allemagne | Chine | Royaume-Uni
{Seagate}Que propose surtout Seagate ? | Des disques durs | Des box et routeurs wifi | Des robots aspirateurs | Des pellicules photo | Des processeurs
Laquelle de ces marques est américaine ? | {Seagate} | {Sennheiser} | {Insta360} | {SteelSeries} | {Audio-Technica}
== tech 3 TP-Link
{Détail TP-Link}À quel logo appartient ce détail agrandi ? | TP-Link | LibreOffice | Dolby | Leica | De'Longhi
{TP-Link}De quel pays vient TP-Link ? | Chine | États-Unis | Royaume-Uni | Japon | Pays-Bas
== tech 3 Ericsson
{Ericsson}À qui appartient ce logo ? | Ericsson | Arduino | Insta360 | Fitbit | Seagate // Pays d'origine : Suède.
Quel logo correspond à Ericsson ? | {Ericsson} | {Perplexity} | {JavaScript} | {Grok} | {Schneider Electric}
{Ericsson}De quel pays vient Ericsson ? | Suède | Italie | Canada | Royaume-Uni | Suisse
{Ericsson}Que propose surtout Ericsson ? | Des réseaux téléphoniques | Des ordinateurs et imprimantes | Des GPS | Une intelligence artificielle | Des robots aspirateurs
== tech 3 Dolby
{Détail Dolby}À quel logo appartient ce détail agrandi ? | Dolby | AMD | LibreOffice | GitHub | Raspberry Pi
{Dolby}De quel pays vient Dolby ? | États-Unis | Italie | Danemark | Chine | Allemagne
== tech 3 Commodore
{Commodore}À qui appartient ce logo ? | Commodore | JavaScript | Docker | Mistral AI | iRobot // Pays d'origine : États-Unis.
Quel logo correspond à Commodore ? | {Commodore} | {JavaScript} | {Docker} | {Insta360} | {Perplexity}
{Commodore}De quel pays vient Commodore ? | États-Unis | Allemagne | Danemark | Royaume-Uni | Suisse
== tech 3 Adobe
{Détail Adobe}À quel logo appartient ce détail agrandi ? | Adobe | AMD | Kodak | Razer | Fairphone
{Adobe}De quel pays vient Adobe ? | États-Unis | Espagne | Japon | Italie | France
Laquelle de ces marques est américaine ? | {Adobe} | {TP-Link} | {MSI} | {OnePlus} | {BlackBerry}
== tech 3 LibreOffice
{Détail LibreOffice}À quel logo appartient ce détail agrandi ? | LibreOffice | GitHub | Alienware | AMD | Java
== tech 3 Claude
{Détail Claude}À quel logo appartient ce détail agrandi ? | Claude | Leica | DJI | De'Longhi | Alienware
{Claude}De quel pays vient Claude ? | États-Unis | Pays-Bas | Royaume-Uni | Allemagne | Corée du Sud
Laquelle de ces marques est américaine ? | {Claude} | {TP-Link} | {Mistral AI} | {MSI} | {OnePlus}
== tech 3 Mistral AI
{Mistral AI}À qui appartient ce logo ? | Mistral AI | Grok | Perplexity | Sennheiser | Ericsson // Pays d'origine : France.
Quel logo correspond à Mistral AI ? | {Mistral AI} | {Grok} | {Perplexity} | {Insta360} | {Fitbit}
{Mistral AI}De quel pays vient Mistral AI ? | France | Italie | Suisse | Japon | États-Unis
{Mistral AI}Que propose surtout Mistral AI ? | Une intelligence artificielle | Des casques et micros | Des logiciels de création | Des GPS et montres de sport | Des disques durs
== tech 3 Perplexity
{Perplexity}À qui appartient ce logo ? | Perplexity | Grok | Mistral AI | Fitbit | JavaScript // Pays d'origine : États-Unis.
Quel logo correspond à Perplexity ? | {Perplexity} | {Grok} | {Mistral AI} | {Seagate} | {Corsair}
{Perplexity}De quel pays vient Perplexity ? | États-Unis | Allemagne | Suisse | Danemark | France
{Perplexity}Que propose surtout Perplexity ? | Une intelligence artificielle | Des GPS | Des enceintes et casques audio | Des ordinateurs et imprimantes | Des smartphones réparables
== tech 3 Grok
{Grok}À qui appartient ce logo ? | Grok | Perplexity | Mistral AI | Sennheiser | SteelSeries // Pays d'origine : États-Unis.
Quel logo correspond à Grok ? | {Grok} | {Perplexity} | {Mistral AI} | {Fitbit} | {Corsair}
{Grok}De quel pays vient Grok ? | États-Unis | Pays-Bas | Belgique | Italie | Royaume-Uni
{Grok}Que propose surtout Grok ? | Une intelligence artificielle | Du matériel pour joueurs | Des robots aspirateurs | Des GPS | Des drones
Laquelle de ces marques est américaine ? | {Grok} | {Mistral AI} | {Schneider Electric} | {SteelSeries} | {Ericsson}
== tech 3 Python
{Détail Python}À quel logo appartient ce détail agrandi ? | Python | Java | Ubuntu | GitHub | BlackBerry
== tech 3 JavaScript
{JavaScript}À qui appartient ce logo ? | JavaScript | Commodore | Docker | iRobot | Java
Quel logo correspond à JavaScript ? | {JavaScript} | {Docker} | {Commodore} | {Seagate} | {Schneider Electric}
== tech 3 Java
{Détail Java}À quel logo appartient ce détail agrandi ? | Java | GitHub | Ubuntu | Python | Razer
== tech 3 Docker
{Docker}À qui appartient ce logo ? | Docker | Commodore | JavaScript | Insta360 | Fitbit
Quel logo correspond à Docker ? | {Docker} | {Commodore} | {JavaScript} | {Grok} | {Fitbit}
== tech 3 GitHub
{Détail GitHub}À quel logo appartient ce détail agrandi ? | GitHub | Python | Razer | BlackBerry | Java
== web 1
Quel animal était le logo de Twitter ? | Un oiseau bleu | Un papillon | Un chat | Un poisson | Une abeille
Par quelle lettre le nom Twitter a-t-il été remplacé ? | X | T | Z | Y | W
Quel personnage est sur le logo Snapchat ? | Un fantôme | Un robot | Un nuage | Un pingouin | Un alien
Quel animal s'enroule sur le logo de Firefox ? | Un renard | Un panda | Un loup | Un dragon | Un chat
Quel animal est la mascotte de Duolingo ? | Un hibou vert | Un perroquet rouge | Une grenouille | Un caméléon | Un toucan
Quel objet montre le logo Safari ? | Une boussole | Un compas | Une montre | Une jeep | Une longue-vue
Quel objet est dessiné sur le logo Instagram ? | Un appareil photo | Une télévision | Un téléphone | Un œil | Un miroir
Quel insecte est le logo de Bluesky ? | Un papillon | Une abeille | Une libellule | Une coccinelle | Une luciole
Que montre le logo Tinder ? | Une flamme | Un cœur | Une rose | Une bague | Une flèche
De quelle couleur est le logo Spotify ? | Vert | Bleu | Violet | Orange | Rouge
En quoi est fait le globe du logo Wikipédia ? | En pièces de puzzle | En briques | En livres | En verre | En fils de laine
== web 1 Google
{Google}À qui appartient ce logo ? | Google | Discord | Instagram | Snapchat | Twitter // Pays d'origine : États-Unis.
Quel logo correspond à Google ? | {Google} | {X} | {Snapchat} | {Instagram} | {Facebook}
== web 1 Facebook
{Facebook}À qui appartient ce logo ? | Facebook | Twitter | Discord | Snapchat | Google // Pays d'origine : États-Unis.
Quel logo correspond à Facebook ? | {Facebook} | {Discord} | {Twitter} | {Instagram} | {Snapchat}
== web 1 Instagram
{Instagram}À qui appartient ce logo ? | Instagram | Discord | Google | Snapchat | Twitter // Pays d'origine : États-Unis.
Quel logo correspond à Instagram ? | {Instagram} | {X} | {Facebook} | {Snapchat} | {Google}
== web 1 WhatsApp
{WhatsApp}À qui appartient ce logo ? | WhatsApp | Messenger | Telegram | Pinterest | LinkedIn // Pays d'origine : États-Unis.
Quel logo correspond à WhatsApp ? | {WhatsApp} | {Telegram} | {Messenger} | {Spotify} | {Discord}
{WhatsApp}Que propose surtout WhatsApp ? | Une messagerie | Suivre ses sorties sportives | Envoyer de gros fichiers | Noter ses films | Dessiner des interfaces
== web 1 Snapchat
{Snapchat}À qui appartient ce logo ? | Snapchat | Instagram | Google | X | Yahoo // Pays d'origine : États-Unis.
Quel logo correspond à Snapchat ? | {Snapchat} | {X} | {Instagram} | {Discord} | {Facebook}
== web 1 TikTok
{TikTok}À qui appartient ce logo ? | TikTok | Gmail | Instagram | Reddit | Google Maps // Pays d'origine : Chine.
Quel logo correspond à TikTok ? | {TikTok} | {Pinterest} | {LinkedIn} | {Teams} | {Waze}
{TikTok}Que propose surtout TikTok ? | Des vidéos courtes | Une chasse au trésor avec GPS | Des idées en images | Des avis sur les commerces | Des tableaux pour s'organiser
== web 1 X
{X}À qui appartient ce logo ? | X | Facebook | Discord | Yahoo | Instagram
Quel logo correspond à X ? | {X} | {Snapchat} | {Google} | {Facebook} | {Discord}
== web 1 Twitter
{Twitter}À qui appartient ce logo ? | Twitter | Yahoo | Instagram | Discord | Facebook // Pays d'origine : États-Unis.
Quel logo correspond à Twitter ? | {Twitter} | {Snapchat} | {Facebook} | {Discord} | {Google}
== web 1 YouTube
{YouTube}À qui appartient ce logo ? | YouTube | Pinterest | Firefox | Google Maps | X // Pays d'origine : États-Unis.
Quel logo correspond à YouTube ? | {YouTube} | {Google Drive} | {Google Maps} | {Snapchat} | {TikTok}
{YouTube}Que propose surtout YouTube ? | Des vidéos | Des cartes et itinéraires | Des réunions en ligne | Des avis sur les commerces | Soutenir des créateurs
== web 1 Spotify
{Spotify}À qui appartient ce logo ? | Spotify | Deezer | Snapchat | Google Play | Pinterest // Pays d'origine : Suède.
Quel logo correspond à Spotify ? | {Spotify} | {Deezer} | {Duolingo} | {YouTube} | {Instagram}
{Spotify}Que propose surtout Spotify ? | De la musique | Une messagerie d'équipe | Lire et écrire des histoires | Des cartes et itinéraires | Apprendre les langues
== web 1 Deezer
{Deezer}À qui appartient ce logo ? | Deezer | Spotify | Microsoft Edge | Reddit | Google // Pays d'origine : France.
Quel logo correspond à Deezer ? | {Deezer} | {Spotify} | {Telegram} | {Twitter} | {Instagram}
{Deezer}Que propose surtout Deezer ? | De la musique | Une chasse au trésor avec GPS | Apprendre les langues | Des critiques de livres | Une messagerie
== web 1 Shazam
{Shazam}À qui appartient ce logo ? | Shazam | Chrome | Teams | Microsoft Edge | Telegram // Pays d'origine : Royaume-Uni.
Quel logo correspond à Shazam ? | {Shazam} | {Reddit} | {YouTube} | {Snapchat} | {Messenger}
{Shazam}Que propose surtout Shazam ? | Reconnaître une chanson | Une messagerie | Apprendre les langues | Des livres audio | Du stockage de fichiers
== web 1 Discord
{Discord}À qui appartient ce logo ? | Discord | Yahoo | Facebook | X | Snapchat // Pays d'origine : États-Unis.
Quel logo correspond à Discord ? | {Discord} | {Instagram} | {Snapchat} | {Google} | {Twitter}
== web 1 Telegram
{Telegram}À qui appartient ce logo ? | Telegram | WhatsApp | Messenger | Teams | X
Quel logo correspond à Telegram ? | {Telegram} | {WhatsApp} | {Messenger} | {Facebook} | {Shazam}
{Telegram}Que propose surtout Telegram ? | Une messagerie | Soutenir des créateurs | Envoyer de gros fichiers | Apprendre les langues | Une encyclopédie
== web 1 Messenger
{Messenger}À qui appartient ce logo ? | Messenger | Telegram | WhatsApp | App Store | Internet Explorer
Quel logo correspond à Messenger ? | {Messenger} | {Telegram} | {WhatsApp} | {Google Maps} | {YouTube}
{Messenger}Que propose surtout Messenger ? | Une messagerie | Des idées en images | Des avis sur les commerces | Une boîte mail | Du stockage de fichiers
== web 1 Skype
{Skype}À qui appartient ce logo ? | Skype | Chrome | Google Play | Messenger | Tinder
Quel logo correspond à Skype ? | {Skype} | {LinkedIn} | {Teams} | {WhatsApp} | {Gmail}
{Skype}Que propose surtout Skype ? | Des appels vidéo | De la musique | Du stockage de photos | Une boîte mail | L'entraide entre programmeurs
== web 1 Pinterest
{Pinterest}À qui appartient ce logo ? | Pinterest | Deezer | Microsoft Edge | X | Chrome // Pays d'origine : États-Unis.
Quel logo correspond à Pinterest ? | {Pinterest} | {Reddit} | {Google Maps} | {Deezer} | {Spotify}
{Pinterest}Que propose surtout Pinterest ? | Des idées en images | Des réunions en ligne | Lire et écrire des histoires | Des cartes et itinéraires | Apprendre les langues
== web 1 Reddit
{Reddit}À qui appartient ce logo ? | Reddit | Safari | Waze | Discord | WhatsApp // Pays d'origine : États-Unis.
Quel logo correspond à Reddit ? | {Reddit} | {YouTube} | {Shazam} | {Firefox} | {Safari}
{Reddit}Que propose surtout Reddit ? | Des forums de discussion | Dessiner des interfaces | Des vidéos courtes | Soutenir des créateurs | Des notes et de l'organisation
== web 1 LinkedIn
{LinkedIn}À qui appartient ce logo ? | LinkedIn | Internet Explorer | Tinder | Telegram | YouTube // Pays d'origine : États-Unis.
Quel logo correspond à LinkedIn ? | {LinkedIn} | {Duolingo} | {Shazam} | {Discord} | {Safari}
{LinkedIn}Que propose surtout LinkedIn ? | Un réseau professionnel | Une encyclopédie | Une chasse au trésor avec GPS | Soutenir des créateurs | Envoyer de gros fichiers
== web 1 Wikipédia
{Wikipédia}À qui appartient ce logo ? | Wikipédia | Twitter | Facebook | Microsoft Edge | Google Maps
Quel logo correspond à Wikipédia ? | {Wikipédia} | {Microsoft Edge} | {Telegram} | {Twitter} | {Chrome}
{Wikipédia}Que propose surtout Wikipédia ? | Une encyclopédie | Des rencontres | Envoyer de gros fichiers | Une messagerie d'équipe | Des avis sur les commerces
== web 1 Firefox
{Firefox}À qui appartient ce logo ? | Firefox | Internet Explorer | Microsoft Edge | Chrome | Safari
Quel logo correspond à Firefox ? | {Firefox} | {Internet Explorer} | {Microsoft Edge} | {Chrome} | {Safari}
{Firefox}Que propose surtout Firefox ? | Un navigateur internet | Partager des images | Des avis sur les commerces | Suivre ses sorties sportives | Des vidéos courtes
== web 1 Chrome
{Chrome}À qui appartient ce logo ? | Chrome | Firefox | Safari | Internet Explorer | Microsoft Edge
Quel logo correspond à Chrome ? | {Chrome} | {Firefox} | {Safari} | {Internet Explorer} | {Microsoft Edge}
{Chrome}Que propose surtout Chrome ? | Un navigateur internet | Des idées en images | Des avis sur les commerces | Suivre ses sorties sportives | Des blogs
== web 1 Safari
{Safari}À qui appartient ce logo ? | Safari | Microsoft Edge | Internet Explorer | Firefox | Chrome
Quel logo correspond à Safari ? | {Safari} | {Internet Explorer} | {Firefox} | {Chrome} | {Microsoft Edge}
{Safari}Que propose surtout Safari ? | Un navigateur internet | Une boutique d'applications | Des itinéraires routiers | Des blogs | Des critiques de livres
== web 1 Microsoft Edge
{Microsoft Edge}À qui appartient ce logo ? | Microsoft Edge | Internet Explorer | Firefox | Safari | Chrome
Quel logo correspond à Microsoft Edge ? | {Microsoft Edge} | {Safari} | {Firefox} | {Internet Explorer} | {Chrome}
{Microsoft Edge}Que propose surtout Microsoft Edge ? | Un navigateur internet | Soutenir des créateurs | Du stockage de photos | Des notes et de l'organisation | Des appels vidéo
== web 1 Internet Explorer
{Internet Explorer}À qui appartient ce logo ? | Internet Explorer | Safari | Microsoft Edge | Chrome | Firefox
Quel logo correspond à Internet Explorer ? | {Internet Explorer} | {Chrome} | {Safari} | {Firefox} | {Microsoft Edge}
{Internet Explorer}Que propose surtout Internet Explorer ? | Un navigateur internet | Des avis sur les commerces | Des itinéraires de randonnée | De la musique | Créer un site web
== web 1 Google Maps
{Google Maps}À qui appartient ce logo ? | Google Maps | TikTok | Instagram | Facebook | Duolingo
Quel logo correspond à Google Maps ? | {Google Maps} | {Instagram} | {Google Play} | {Messenger} | {Telegram}
{Google Maps}Que propose surtout Google Maps ? | Des cartes et itinéraires | Des rencontres | Une messagerie | Créer un site web | Des critiques de livres
== web 1 Waze
{Waze}À qui appartient ce logo ? | Waze | Skype | Internet Explorer | Gmail | Deezer // Pays d'origine : Israël.
Quel logo correspond à Waze ? | {Waze} | {Twitter} | {Duolingo} | {YouTube} | {WhatsApp}
{Waze}Que propose surtout Waze ? | Des itinéraires routiers | Du stockage de fichiers | Dessiner des interfaces | Partager des images | Une boutique d'applications
== web 1 Gmail
{Gmail}À qui appartient ce logo ? | Gmail | App Store | Teams | YouTube | Twitter
Quel logo correspond à Gmail ? | {Gmail} | {Facebook} | {Discord} | {Telegram} | {TikTok}
{Gmail}Que propose surtout Gmail ? | Une boîte mail | Des vidéos | Une boutique d'applications | L'entraide entre programmeurs | Des idées en images
== web 1 Google Drive
{Google Drive}À qui appartient ce logo ? | Google Drive | WhatsApp | Safari | Snapchat | Yahoo
Quel logo correspond à Google Drive ? | {Google Drive} | {Messenger} | {Telegram} | {Teams} | {Instagram}
{Google Drive}Que propose surtout Google Drive ? | Du stockage de fichiers | Apprendre les langues | De la musique | Une chasse au trésor avec GPS | Une encyclopédie
== web 1 Google Play
{Google Play}À qui appartient ce logo ? | Google Play | App Store | Wikipédia | Snapchat | WhatsApp
Quel logo correspond à Google Play ? | {Google Play} | {App Store} | {Twitter} | {Tinder} | {Pinterest}
{Google Play}Que propose surtout Google Play ? | Une boutique d'applications | Un réseau professionnel | De la musique | Une encyclopédie | Des blogs
== web 1 App Store
{App Store}À qui appartient ce logo ? | App Store | Google Play | X | Tinder | Spotify
Quel logo correspond à App Store ? | {App Store} | {Google Play} | {Google Maps} | {Microsoft Edge} | {Internet Explorer}
{App Store}Que propose surtout App Store ? | Une boutique d'applications | Une chasse au trésor avec GPS | Apprendre les langues | Un moteur de recherche qui plante des arbres | Du stockage de photos
== web 1 Teams
{Teams}À qui appartient ce logo ? | Teams | Skype | Messenger | Duolingo | LinkedIn
Quel logo correspond à Teams ? | {Teams} | {X} | {Spotify} | {Firefox} | {Waze}
{Teams}Que propose surtout Teams ? | Des réunions en ligne | Des livres audio | Une chasse au trésor avec GPS | Dessiner des interfaces | Une encyclopédie
== web 1 Duolingo
{Duolingo}À qui appartient ce logo ? | Duolingo | Instagram | Yahoo | Skype | App Store // Pays d'origine : États-Unis.
Quel logo correspond à Duolingo ? | {Duolingo} | {Pinterest} | {TikTok} | {Safari} | {Spotify}
{Duolingo}Que propose surtout Duolingo ? | Apprendre les langues | Des notes et de l'organisation | Une encyclopédie | Des réunions en ligne | Partager des images
== web 1 Tinder
{Tinder}À qui appartient ce logo ? | Tinder | Pinterest | Firefox | Spotify | Wikipédia // Pays d'origine : États-Unis.
Quel logo correspond à Tinder ? | {Tinder} | {Chrome} | {Teams} | {Google Play} | {TikTok}
{Tinder}Que propose surtout Tinder ? | Des rencontres | Un navigateur internet | De la musique | Des idées en images | Des vidéos courtes
== web 2
De quelle couleur est le deuxième « o » de Google ? | Jaune | Rouge | Bleu | Vert | Orange
Quel animal est le logo d'Evernote ? | Un éléphant | Un rhinocéros | Une souris | Un tapir | Un chameau
Quel objet se cache dans le P de Pinterest ? | Une épingle | Un parapluie | Un pinceau | Une clé | Un crayon
Quel animal est le logo du navigateur Brave ? | Un lion | Un tigre | Un ours | Un aigle | Un loup
En quelle année Skype s'est-il arrêté ? | 2025 | 2015 | 2018 | 2020 | 2022
Quel animal est sur le logo de DuckDuckGo ? | Un canard | Une oie | Un cygne | Une poule | Un manchot
Quel géant possède Instagram et WhatsApp ? | Meta | Google | Microsoft | Apple | Amazon
Quel symbole reprend le logo de Meta ? | L'infini | Le yin et le yang | Un nœud marin | Un masque | Une onde
Que figure le « t » du logo TikTok ? | Une note de musique | Une horloge | Un micro | Une danseuse | Un casque
== web 2 Google
{Détail Google}À quel logo appartient ce détail agrandi ? | Google | Twitter | Discord | Snapchat | Instagram
{Google}De quel pays vient Google ? | États-Unis | Royaume-Uni | Danemark | Japon | France
Laquelle de ces marques est américaine ? | {Google} | {Shazam} | {Waze} | {TikTok} | {Spotify}
== web 2 Facebook
{Détail Facebook}À quel logo appartient ce détail agrandi ? | Facebook | Twitter | Snapchat | Yahoo | Discord
{Facebook}De quel pays vient Facebook ? | États-Unis | Espagne | Allemagne | Italie | France
== web 2 Instagram
{Détail Instagram}À quel logo appartient ce détail agrandi ? | Instagram | Google | Facebook | Snapchat | X
{Instagram}De quel pays vient Instagram ? | États-Unis | France | Danemark | Allemagne | Japon
Laquelle de ces marques est américaine ? | {Instagram} | {Shazam} | {Deezer} | {TikTok} | {Spotify}
== web 2 WhatsApp
{Détail WhatsApp}À quel logo appartient ce détail agrandi ? | WhatsApp | Telegram | Messenger | Duolingo | Instagram
{WhatsApp}De quel pays vient WhatsApp ? | États-Unis | Corée du Sud | France | Royaume-Uni | Suède
== web 2 Snapchat
{Détail Snapchat}À quel logo appartient ce détail agrandi ? | Snapchat | Facebook | Yahoo | X | Instagram
{Snapchat}De quel pays vient Snapchat ? | États-Unis | Suède | Suisse | Canada | France
Laquelle de ces marques est américaine ? | {Snapchat} | {Spotify} | {Waze} | {TikTok} | {Deezer}
== web 2 TikTok
{Détail TikTok}À quel logo appartient ce détail agrandi ? | TikTok | Yahoo | Google | Facebook | Tinder
{TikTok}De quel pays vient TikTok ? | Chine | Japon | Suisse | Allemagne | États-Unis
== web 2 X
{Détail X}À quel logo appartient ce détail agrandi ? | X | Discord | Instagram | Yahoo | Facebook
== web 2 Twitter
{Détail Twitter}À quel logo appartient ce détail agrandi ? | Twitter | Yahoo | Google | Facebook | Discord
{Twitter}De quel pays vient Twitter ? | États-Unis | Chine | France | Belgique | Suisse
== web 2 YouTube
{YouTube}De quel pays vient YouTube ? | États-Unis | Italie | Canada | Royaume-Uni | Danemark
Laquelle de ces marques est américaine ? | {YouTube} | {Deezer} | {Dailymotion} | {TikTok} | {Spotify}
== web 2 Spotify
{Détail Spotify}À quel logo appartient ce détail agrandi ? | Spotify | Deezer | X | Google Maps | Google Play
{Spotify}De quel pays vient Spotify ? | Suède | États-Unis | France | Royaume-Uni | Allemagne
Laquelle de ces marques est suédoise ? | {Spotify} | {Deezer} | {Shazam} | {Reddit} | {Twitter}
== web 2 Deezer
{Détail Deezer}À quel logo appartient ce détail agrandi ? | Deezer | Spotify | Google Drive | LinkedIn | Pinterest
{Deezer}De quel pays vient Deezer ? | France | Royaume-Uni | Chine | Danemark | Allemagne
Laquelle de ces marques est française ? | {Deezer} | {Spotify} | {LinkedIn} | {Discord} | {Duolingo}
== web 2 SoundCloud
{SoundCloud}À qui appartient ce logo ? | SoundCloud | Apple Music | Bluesky | Qwant | Signal
Quel logo correspond à SoundCloud ? | {SoundCloud} | {Apple Music} | {Strava} | {Dailymotion} | {Viber}
{SoundCloud}Que propose surtout SoundCloud ? | De la musique | Des livres audio | Des rencontres | Un réseau professionnel | Une encyclopédie
== web 2 Apple Music
{Apple Music}À qui appartient ce logo ? | Apple Music | SoundCloud | BeReal | WeTransfer | Threads // Pays d'origine : États-Unis.
Quel logo correspond à Apple Music ? | {Apple Music} | {SoundCloud} | {Viber} | {Dailymotion} | {Brave}
{Apple Music}Que propose surtout Apple Music ? | De la musique | Des vidéos | Des blogs | Du stockage de fichiers | Dessiner des interfaces
== web 2 Shazam
{Détail Shazam}À quel logo appartient ce détail agrandi ? | Shazam | Duolingo | Skype | Google Drive | X
{Shazam}De quel pays vient Shazam ? | Royaume-Uni | France | Japon | Italie | Danemark
== web 2 Discord
{Détail Discord}À quel logo appartient ce détail agrandi ? | Discord | Twitter | Snapchat | Instagram | Google
{Discord}De quel pays vient Discord ? | États-Unis | Suède | Chine | Royaume-Uni | Japon
Laquelle de ces marques est américaine ? | {Discord} | {Deezer} | {Spotify} | {Waze} | {Shazam}
== web 2 Telegram
{Détail Telegram}À quel logo appartient ce détail agrandi ? | Telegram | WhatsApp | Messenger | Shazam | Instagram
== web 2 Signal
{Signal}À qui appartient ce logo ? | Signal | Viber | BeReal | Kahoot! | Wattpad // Pays d'origine : États-Unis.
Quel logo correspond à Signal ? | {Signal} | {Viber} | {Bluesky} | {Dailymotion} | {Dropbox}
{Signal}Que propose surtout Signal ? | Une messagerie | Du stockage de fichiers | Un moteur de recherche | Des rencontres | Des avis sur les commerces
== web 2 Messenger
{Détail Messenger}À quel logo appartient ce détail agrandi ? | Messenger | Telegram | WhatsApp | Spotify | Pinterest
== web 2 Viber
{Viber}À qui appartient ce logo ? | Viber | Signal | Apple Music | Strava | BeReal
Quel logo correspond à Viber ? | {Viber} | {Signal} | {OneDrive} | {Qwant} | {Threads}
{Viber}Que propose surtout Viber ? | Une messagerie | Une boutique d'applications | Soutenir des créateurs | Des blogs | Une chasse au trésor avec GPS
== web 2 Skype
{Détail Skype}À quel logo appartient ce détail agrandi ? | Skype | Snapchat | Spotify | Telegram | Microsoft Edge
== web 2 Pinterest
{Détail Pinterest}À quel logo appartient ce détail agrandi ? | Pinterest | Duolingo | Tinder | Gmail | YouTube
{Pinterest}De quel pays vient Pinterest ? | États-Unis | Belgique | Suède | Allemagne | Royaume-Uni
Laquelle de ces marques est américaine ? | {Pinterest} | {Waze} | {TikTok} | {Deezer} | {Shazam}
== web 2 Reddit
{Détail Reddit}À quel logo appartient ce détail agrandi ? | Reddit | Twitter | Firefox | Pinterest | Telegram
{Reddit}De quel pays vient Reddit ? | États-Unis | Corée du Sud | Suède | Royaume-Uni | France
== web 2 LinkedIn
{Détail LinkedIn}À quel logo appartient ce détail agrandi ? | LinkedIn | Microsoft Edge | Snapchat | Internet Explorer | Messenger
{LinkedIn}De quel pays vient LinkedIn ? | États-Unis | Italie | Corée du Sud | Royaume-Uni | Allemagne
Laquelle de ces marques est américaine ? | {LinkedIn} | {Spotify} | {Shazam} | {Deezer} | {TikTok}
== web 2 Tumblr
{Tumblr}À qui appartient ce logo ? | Tumblr | Meta | Wattpad | Brave | Kahoot! // Pays d'origine : États-Unis.
Quel logo correspond à Tumblr ? | {Tumblr} | {Signal} | {WordPress} | {Dropbox} | {Vimeo}
{Tumblr}Que propose surtout Tumblr ? | Des blogs | Des notes et de l'organisation | Des réunions en ligne | Du stockage de photos | Une boutique d'applications
== web 2 Bluesky
{Bluesky}À qui appartient ce logo ? | Bluesky | Meta | BeReal | Threads | DuckDuckGo // Pays d'origine : États-Unis.
Quel logo correspond à Bluesky ? | {Bluesky} | {Meta} | {Threads} | {Dailymotion} | {Opera}
== web 2 Threads
{Threads}À qui appartient ce logo ? | Threads | Meta | Bluesky | BeReal | Wattpad // Pays d'origine : États-Unis.
Quel logo correspond à Threads ? | {Threads} | {Meta} | {Bluesky} | {SoundCloud} | {Strava}
== web 2 Vimeo
{Vimeo}À qui appartient ce logo ? | Vimeo | Dailymotion | Dropbox | Bluesky | Google Photos // Pays d'origine : États-Unis.
Quel logo correspond à Vimeo ? | {Vimeo} | {Dailymotion} | {Google Photos} | {Threads} | {Qwant}
{Vimeo}Que propose surtout Vimeo ? | Des vidéos | Dessiner des interfaces | Envoyer de gros fichiers | Des réunions en ligne | Des itinéraires de randonnée
== web 2 Dailymotion
{Dailymotion}À qui appartient ce logo ? | Dailymotion | Vimeo | Bluesky | OneDrive | Brave // Pays d'origine : France.
Quel logo correspond à Dailymotion ? | {Dailymotion} | {Vimeo} | {WordPress} | {Bluesky} | {Strava}
{Dailymotion}Que propose surtout Dailymotion ? | Des vidéos | Créer un site web | Des rencontres | Des cartes et itinéraires | Des blogs
== web 2 Wikipédia
{Détail Wikipédia}À quel logo appartient ce détail agrandi ? | Wikipédia | Google | Teams | YouTube | Pinterest
== web 2 Firefox
{Détail Firefox}À quel logo appartient ce détail agrandi ? | Firefox | Microsoft Edge | Chrome | Safari | Internet Explorer
== web 2 Chrome
{Détail Chrome}À quel logo appartient ce détail agrandi ? | Chrome | Microsoft Edge | Safari | Firefox | Internet Explorer
== web 2 Safari
{Détail Safari}À quel logo appartient ce détail agrandi ? | Safari | Chrome | Microsoft Edge | Internet Explorer | Firefox
== web 2 Microsoft Edge
{Détail Microsoft Edge}À quel logo appartient ce détail agrandi ? | Microsoft Edge | Chrome | Firefox | Safari | Internet Explorer
== web 2 Internet Explorer
{Détail Internet Explorer}À quel logo appartient ce détail agrandi ? | Internet Explorer | Microsoft Edge | Chrome | Firefox | Safari
== web 2 Opera
{Opera}À qui appartient ce logo ? | Opera | Brave | WordPress | DuckDuckGo | BeReal // Pays d'origine : Norvège.
Quel logo correspond à Opera ? | {Opera} | {Brave} | {Strava} | {Tumblr} | {Bing}
{Opera}Que propose surtout Opera ? | Un navigateur internet | Des notes et de l'organisation | De la musique | Une chasse au trésor avec GPS | Des vidéos courtes
== web 2 Brave
{Brave}À qui appartient ce logo ? | Brave | Opera | Viber | BeReal | Meta // Pays d'origine : États-Unis.
Quel logo correspond à Brave ? | {Brave} | {Opera} | {DuckDuckGo} | {Tumblr} | {Internet Explorer}
{Brave}Que propose surtout Brave ? | Un navigateur internet | Une boîte mail | Lire et écrire des histoires | Des quiz en classe | Apprendre les langues
== web 2 Bing
{Bing}À qui appartient ce logo ? | Bing | Qwant | DuckDuckGo | WordPress | Brave
Quel logo correspond à Bing ? | {Bing} | {Qwant} | {DuckDuckGo} | {Bluesky} | {WordPress}
{Bing}Que propose surtout Bing ? | Un moteur de recherche | Partager des images | Des vidéos courtes | Suivre ses sorties sportives | Des quiz en classe
== web 2 Qwant
{Qwant}À qui appartient ce logo ? | Qwant | Bing | DuckDuckGo | OneDrive | Signal // Pays d'origine : France.
Quel logo correspond à Qwant ? | {Qwant} | {Bing} | {DuckDuckGo} | {Signal} | {Slack}
{Qwant}Que propose surtout Qwant ? | Un moteur de recherche | Du stockage de fichiers | Des livres audio | Des quiz en classe | Une chasse au trésor avec GPS
== web 2 DuckDuckGo
{DuckDuckGo}À qui appartient ce logo ? | DuckDuckGo | Qwant | Bing | Threads | Meta // Pays d'origine : États-Unis.
Quel logo correspond à DuckDuckGo ? | {DuckDuckGo} | {Bing} | {Qwant} | {Opera} | {Bluesky}
{DuckDuckGo}Que propose surtout DuckDuckGo ? | Un moteur de recherche | Des notes et de l'organisation | Des vidéos | Créer un site web | Des itinéraires routiers
== web 2 Google Maps
{Détail Google Maps}À quel logo appartient ce détail agrandi ? | Google Maps | Deezer | YouTube | Messenger | Google Drive
== web 2 Waze
{Détail Waze}À quel logo appartient ce détail agrandi ? | Waze | Deezer | Facebook | Google Play | Discord
{Waze}De quel pays vient Waze ? | Israël | États-Unis | Canada | Italie | Belgique
== web 2 Gmail
{Détail Gmail}À quel logo appartient ce détail agrandi ? | Gmail | Facebook | Skype | Telegram | Snapchat
== web 2 Google Drive
{Détail Google Drive}À quel logo appartient ce détail agrandi ? | Google Drive | Microsoft Edge | Skype | Internet Explorer | Reddit
== web 2 Google Photos
{Google Photos}À qui appartient ce logo ? | Google Photos | Bluesky | Slack | Dailymotion | Dropbox
Quel logo correspond à Google Photos ? | {Google Photos} | {Strava} | {OneDrive} | {Wattpad} | {Signal}
{Google Photos}Que propose surtout Google Photos ? | Du stockage de photos | Lire et écrire des histoires | Des vidéos | Des réunions en ligne | Suivre ses sorties sportives
== web 2 Google Play
{Détail Google Play}À quel logo appartient ce détail agrandi ? | Google Play | App Store | Facebook | Waze | Safari
== web 2 App Store
{Détail App Store}À quel logo appartient ce détail agrandi ? | App Store | Google Play | Tinder | Instagram | Microsoft Edge
== web 2 OneDrive
{OneDrive}À qui appartient ce logo ? | OneDrive | Dropbox | WeTransfer | Google Drive | Brave
Quel logo correspond à OneDrive ? | {OneDrive} | {Dropbox} | {Vimeo} | {WordPress} | {Bluesky}
{OneDrive}Que propose surtout OneDrive ? | Du stockage de fichiers | Des blogs | Des quiz en classe | Partager des images | Une chasse au trésor avec GPS
== web 2 Dropbox
{Dropbox}À qui appartient ce logo ? | Dropbox | OneDrive | Opera | Bing | Vimeo // Pays d'origine : États-Unis.
Quel logo correspond à Dropbox ? | {Dropbox} | {OneDrive} | {Wattpad} | {Brave} | {Slack}
{Dropbox}Que propose surtout Dropbox ? | Du stockage de fichiers | Une boîte mail | Des livres audio | Des vidéos courtes | Une messagerie d'équipe
== web 2 Teams
{Détail Teams}À quel logo appartient ce détail agrandi ? | Teams | App Store | Chrome | Gmail | Internet Explorer
== web 2 Slack
{Slack}À qui appartient ce logo ? | Slack | Strava | Qwant | Bluesky | WordPress // Pays d'origine : États-Unis.
Quel logo correspond à Slack ? | {Slack} | {Threads} | {SoundCloud} | {Viber} | {Google Photos}
{Slack}Que propose surtout Slack ? | Une messagerie d'équipe | Des avis sur les commerces | Des notes et de l'organisation | Dessiner des interfaces | Des vidéos
== web 2 Duolingo
{Détail Duolingo}À quel logo appartient ce détail agrandi ? | Duolingo | Instagram | Google Drive | X | Snapchat
{Duolingo}De quel pays vient Duolingo ? | États-Unis | Corée du Sud | Allemagne | France | Danemark
== web 2 Tinder
{Détail Tinder}À quel logo appartient ce détail agrandi ? | Tinder | Facebook | Google Drive | App Store | Internet Explorer
{Tinder}De quel pays vient Tinder ? | États-Unis | Espagne | Royaume-Uni | Chine | Canada
Laquelle de ces marques est américaine ? | {Tinder} | {Spotify} | {Shazam} | {TikTok} | {Deezer}
== web 2 Strava
{Strava}À qui appartient ce logo ? | Strava | Kahoot! | Dailymotion | Threads | Google Photos // Pays d'origine : États-Unis.
Quel logo correspond à Strava ? | {Strava} | {Qwant} | {Dropbox} | {Tumblr} | {Dailymotion}
{Strava}Que propose surtout Strava ? | Suivre ses sorties sportives | Apprendre les langues | L'entraide entre programmeurs | Des notes et de l'organisation | Un réseau professionnel
== web 2 WordPress
{WordPress}À qui appartient ce logo ? | WordPress | DuckDuckGo | Strava | Bluesky | Opera // Pays d'origine : États-Unis.
Quel logo correspond à WordPress ? | {WordPress} | {Vimeo} | {Tumblr} | {WeTransfer} | {Meta}
{WordPress}Que propose surtout WordPress ? | Créer un site web | Du stockage de photos | Des cartes et itinéraires | Des vidéos | L'entraide entre programmeurs
== web 2 Wattpad
{Wattpad}À qui appartient ce logo ? | Wattpad | WeTransfer | BeReal | Dropbox | Qwant // Pays d'origine : Canada.
Quel logo correspond à Wattpad ? | {Wattpad} | {Bing} | {SoundCloud} | {Google Photos} | {Apple Music}
{Wattpad}Que propose surtout Wattpad ? | Lire et écrire des histoires | Des rencontres | Un moteur de recherche qui plante des arbres | Un réseau professionnel | Des avis sur les commerces
== web 2 WeTransfer
{WeTransfer}À qui appartient ce logo ? | WeTransfer | Slack | Viber | SoundCloud | Google Photos // Pays d'origine : Pays-Bas.
Quel logo correspond à WeTransfer ? | {WeTransfer} | {Bluesky} | {Kahoot!} | {Meta} | {Dailymotion}
{WeTransfer}Que propose surtout WeTransfer ? | Envoyer de gros fichiers | Des notes et de l'organisation | Des forums de discussion | Une boîte mail | Un navigateur internet
== web 2 Kahoot!
{Kahoot!}À qui appartient ce logo ? | Kahoot! | Meta | Dailymotion | Opera | BeReal // Pays d'origine : Norvège.
Quel logo correspond à Kahoot! ? | {Kahoot!} | {Signal} | {Apple Music} | {Opera} | {Bluesky}
{Kahoot!}Que propose surtout Kahoot! ? | Des quiz en classe | Des vidéos | Une boutique d'applications | De la musique | Envoyer de gros fichiers
== web 2 Meta
{Meta}À qui appartient ce logo ? | Meta | BeReal | Threads | Bluesky | Vimeo // Pays d'origine : États-Unis.
Quel logo correspond à Meta ? | {Meta} | {Bluesky} | {Threads} | {Google Photos} | {Viber}
== web 2 Yahoo
{Yahoo}De quel pays vient Yahoo ? | États-Unis | Canada | Italie | France | Belgique
== web 3
Comment s'appelle l'extraterrestre de Reddit ? | Snoo | Reddy | Orbit | Zork | Bleep
Comment s'appelait l'oiseau de Twitter ? | Larry | Tweety | Jack | Bluey | Birdie // En hommage au basketteur Larry Bird.
Pourquoi le bleu domine-t-il sur Facebook ? | Mark Zuckerberg distingue mal le rouge et le vert | C'était l'encre la moins chère | C'est la couleur de Harvard | Un vote des utilisateurs | Il aimait la mer
Quel était le nom d'origine du site Google ? | BackRub | Yahoogle | Searchy | WebFinder | PageOne
Quel animal préhistorique a donné son nom à un réseau social ? | Le mastodonte | Le mammouth | Le raptor | Le dodo | Le mégalodon
== web 3 SoundCloud
{Détail SoundCloud}À quel logo appartient ce détail agrandi ? | SoundCloud | Apple Music | Dropbox | Dailymotion | DuckDuckGo
== web 3 Tidal
{Tidal}À qui appartient ce logo ? | Tidal | Stack Overflow | Audible | Patreon | Babelio
Quel logo correspond à Tidal ? | {Tidal} | {Notion} | {Evernote} | {Yelp} | {Picasa}
{Tidal}Que propose surtout Tidal ? | De la musique | Une chasse au trésor avec GPS | Des appels vidéo | Apprendre les langues | Lire et écrire des histoires
== web 3 Apple Music
{Détail Apple Music}À quel logo appartient ce détail agrandi ? | Apple Music | SoundCloud | Qwant | Viber | Opera
{Apple Music}De quel pays vient Apple Music ? | États-Unis | Chine | Canada | Italie | Royaume-Uni
Laquelle de ces marques est américaine ? | {Apple Music} | {Spotify} | {Dailymotion} | {Opera} | {WeTransfer}
== web 3 Signal
{Détail Signal}À quel logo appartient ce détail agrandi ? | Signal | Viber | Brave | Bing | Slack
{Signal}De quel pays vient Signal ? | États-Unis | Italie | Belgique | Pays-Bas | Corée du Sud
Laquelle de ces marques est américaine ? | {Signal} | {Qwant} | {WeTransfer} | {WeChat} | {Dailymotion}
== web 3 Viber
{Détail Viber}À quel logo appartient ce détail agrandi ? | Viber | Signal | Google Photos | BeReal | Bing
== web 3 WeChat
{WeChat}À qui appartient ce logo ? | WeChat | Line | Patreon | Ecosia | Komoot // Pays d'origine : Chine.
Quel logo correspond à WeChat ? | {WeChat} | {Notion} | {Babelio} | {Picasa} | {Letterboxd}
{WeChat}De quel pays vient WeChat ? | Chine | Italie | Allemagne | Pays-Bas | Royaume-Uni
{WeChat}Que propose surtout WeChat ? | Une messagerie | Des tableaux pour s'organiser | Une encyclopédie | Noter ses films | Des idées en images
== web 3 Line
{Line}De quel pays vient Line ? | Japon | États-Unis | Canada | Espagne | Italie
{Line}Que propose surtout Line ? | Une messagerie | Une chasse au trésor avec GPS | Un moteur de recherche | Du stockage de photos | Des avis sur les commerces
== web 3 Tumblr
{Détail Tumblr}À quel logo appartient ce détail agrandi ? | Tumblr | Bing | Dropbox | Qwant | Google Photos
{Tumblr}De quel pays vient Tumblr ? | États-Unis | Canada | France | Suède | Allemagne
Laquelle de ces marques est américaine ? | {Tumblr} | {WeTransfer} | {Dailymotion} | {Wattpad} | {Kahoot!}
== web 3 Mastodon
{Mastodon}À qui appartient ce logo ? | Mastodon | Picasa | Patreon | Babelio | Threads // Pays d'origine : Allemagne.
Quel logo correspond à Mastodon ? | {Mastodon} | {Picasa} | {Tor} | {Imgur} | {Ecosia}
{Mastodon}De quel pays vient Mastodon ? | Allemagne | Corée du Sud | Canada | États-Unis | France
== web 3 Bluesky
{Détail Bluesky}À quel logo appartient ce détail agrandi ? | Bluesky | Meta | BeReal | Threads | WeTransfer
{Bluesky}De quel pays vient Bluesky ? | États-Unis | Espagne | Chine | Royaume-Uni | Italie
== web 3 Threads
{Détail Threads}À quel logo appartient ce détail agrandi ? | Threads | Bluesky | Meta | BeReal | Qwant
{Threads}De quel pays vient Threads ? | États-Unis | Pays-Bas | Royaume-Uni | Belgique | Suisse
Laquelle de ces marques est américaine ? | {Threads} | {Dailymotion} | {WeTransfer} | {Opera} | {Kahoot!}
== web 3 BeReal
{BeReal}De quel pays vient BeReal ? | France | Belgique | Allemagne | Danemark | Italie
== web 3 Vimeo
{Détail Vimeo}À quel logo appartient ce détail agrandi ? | Vimeo | Dailymotion | Signal | Qwant | Bluesky
{Vimeo}De quel pays vient Vimeo ? | États-Unis | Suède | Italie | Suisse | Canada
Laquelle de ces marques est américaine ? | {Vimeo} | {Dailymotion} | {Wattpad} | {Kahoot!} | {WeTransfer}
== web 3 Dailymotion
{Détail Dailymotion}À quel logo appartient ce détail agrandi ? | Dailymotion | Vimeo | Signal | Slack | Apple Music
{Dailymotion}De quel pays vient Dailymotion ? | France | Italie | Corée du Sud | Suède | Espagne
Laquelle de ces marques est française ? | {Dailymotion} | {Vimeo} | {WeTransfer} | {Brave} | {Apple Music}
== web 3 Opera
{Détail Opera}À quel logo appartient ce détail agrandi ? | Opera | Brave | Bing | WeTransfer | SoundCloud
{Opera}De quel pays vient Opera ? | Norvège | Suisse | Espagne | États-Unis | Allemagne
== web 3 Brave
{Détail Brave}À quel logo appartient ce détail agrandi ? | Brave | Opera | Dailymotion | Tumblr | SoundCloud
{Brave}De quel pays vient Brave ? | États-Unis | Italie | Allemagne | Belgique | Pays-Bas
Laquelle de ces marques est américaine ? | {Brave} | {Opera} | {Wattpad} | {Kahoot!} | {Dailymotion}
== web 3 Vivaldi
{Vivaldi}À qui appartient ce logo ? | Vivaldi | Tor | WeChat | Patreon | Trello // Pays d'origine : Norvège.
Quel logo correspond à Vivaldi ? | {Vivaldi} | {Tor} | {Babelio} | {Picasa} | {Notion}
{Vivaldi}De quel pays vient Vivaldi ? | Norvège | France | Pays-Bas | Suède | Allemagne
{Vivaldi}Que propose surtout Vivaldi ? | Un navigateur internet | Des critiques de livres | Un réseau professionnel | Reconnaître une chanson | Du stockage de fichiers
== web 3 Tor
{Tor}À qui appartient ce logo ? | Tor | Vivaldi | Ecosia | Yelp | Line
Quel logo correspond à Tor ? | {Tor} | {Vivaldi} | {Patreon} | {WeChat} | {Ecosia}
{Tor}Que propose surtout Tor ? | Un navigateur internet | Envoyer de gros fichiers | Des livres audio | Des itinéraires routiers | Des appels vidéo
== web 3 Bing
{Détail Bing}À quel logo appartient ce détail agrandi ? | Bing | Qwant | DuckDuckGo | Bluesky | Apple Music
== web 3 Qwant
{Détail Qwant}À quel logo appartient ce détail agrandi ? | Qwant | Bing | DuckDuckGo | Dropbox | Brave
{Qwant}De quel pays vient Qwant ? | France | États-Unis | Pays-Bas | Corée du Sud | Canada
== web 3 DuckDuckGo
{Détail DuckDuckGo}À quel logo appartient ce détail agrandi ? | DuckDuckGo | Qwant | Bing | OneDrive | WeTransfer
{DuckDuckGo}De quel pays vient DuckDuckGo ? | États-Unis | Allemagne | Corée du Sud | Espagne | Suisse
Laquelle de ces marques est américaine ? | {DuckDuckGo} | {Qwant} | {WeTransfer} | {Opera} | {Kahoot!}
== web 3 Ecosia
{Ecosia}À qui appartient ce logo ? | Ecosia | Audible | Imgur | Evernote | Tor // Pays d'origine : Allemagne.
Quel logo correspond à Ecosia ? | {Ecosia} | {Komoot} | {Figma} | {Babelio} | {Geocaching}
{Ecosia}De quel pays vient Ecosia ? | Allemagne | Italie | Danemark | Belgique | Canada
{Ecosia}Que propose surtout Ecosia ? | Un moteur de recherche qui plante des arbres | Des blogs | Des vidéos courtes | Des forums de discussion | Des critiques de livres
Laquelle de ces marques est allemande ? | {Ecosia} | {Patreon} | {Imgur} | {Notion} | {Trello}
== web 3 Google Photos
{Détail Google Photos}À quel logo appartient ce détail agrandi ? | Google Photos | Opera | OneDrive | Viber | Vimeo
== web 3 OneDrive
{Détail OneDrive}À quel logo appartient ce détail agrandi ? | OneDrive | Dropbox | WordPress | Brave | BeReal
== web 3 Dropbox
{Détail Dropbox}À quel logo appartient ce détail agrandi ? | Dropbox | OneDrive | Slack | Tumblr | WeTransfer
{Dropbox}De quel pays vient Dropbox ? | États-Unis | Suisse | Royaume-Uni | Italie | Japon
Laquelle de ces marques est américaine ? | {Dropbox} | {Wattpad} | {Dailymotion} | {Qwant} | {Kahoot!}
== web 3 Slack
{Détail Slack}À quel logo appartient ce détail agrandi ? | Slack | Tumblr | Kahoot! | DuckDuckGo | Opera
{Slack}De quel pays vient Slack ? | États-Unis | Allemagne | Canada | Chine | Japon
== web 3 Trello
{Trello}À qui appartient ce logo ? | Trello | Letterboxd | Vivaldi | Figma | Mastodon // Pays d'origine : États-Unis.
Quel logo correspond à Trello ? | {Trello} | {Yelp} | {Evernote} | {Mastodon} | {Picasa}
{Trello}De quel pays vient Trello ? | États-Unis | Italie | Allemagne | Royaume-Uni | Espagne
{Trello}Que propose surtout Trello ? | Des tableaux pour s'organiser | Des vidéos | Soutenir des créateurs | Des idées en images | L'entraide entre programmeurs
Laquelle de ces marques est américaine ? | {Trello} | {Babelio} | {Mastodon} | {Letterboxd} | {WeChat}
== web 3 Notion
{Notion}À qui appartient ce logo ? | Notion | Evernote | Trello | Geocaching | Tor // Pays d'origine : États-Unis.
Quel logo correspond à Notion ? | {Notion} | {Evernote} | {Geocaching} | {Mastodon} | {Trello}
{Notion}De quel pays vient Notion ? | États-Unis | France | Belgique | Allemagne | Italie
{Notion}Que propose surtout Notion ? | Des notes et de l'organisation | Des appels vidéo | Des quiz en classe | Des idées en images | Lire et écrire des histoires
Laquelle de ces marques est américaine ? | {Notion} | {Ecosia} | {Vivaldi} | {Mastodon} | {WeChat}
== web 3 Evernote
{Evernote}À qui appartient ce logo ? | Evernote | Notion | Badoo | Mastodon | Imgur // Pays d'origine : États-Unis.
Quel logo correspond à Evernote ? | {Evernote} | {Notion} | {Mastodon} | {Ecosia} | {Imgur}
{Evernote}De quel pays vient Evernote ? | États-Unis | Italie | Japon | Suisse | Royaume-Uni
{Evernote}Que propose surtout Evernote ? | Des notes et de l'organisation | Une boutique d'applications | Des avis sur les commerces | Envoyer de gros fichiers | Une boîte mail
== web 3 Badoo
{Badoo}À qui appartient ce logo ? | Badoo | Babelio | Ecosia | Line | Komoot
Quel logo correspond à Badoo ? | {Badoo} | {Trello} | {Imgur} | {WeChat} | {Mastodon}
{Badoo}Que propose surtout Badoo ? | Des rencontres | Des avis sur les commerces | De la musique | Des notes et de l'organisation | Des quiz en classe
== web 3 Strava
{Détail Strava}À quel logo appartient ce détail agrandi ? | Strava | Signal | Google Photos | Qwant | Vimeo
{Strava}De quel pays vient Strava ? | États-Unis | France | Italie | Suède | Belgique
== web 3 Komoot
{Komoot}À qui appartient ce logo ? | Komoot | Notion | Badoo | Mastodon | Ecosia // Pays d'origine : Allemagne.
Quel logo correspond à Komoot ? | {Komoot} | {Tor} | {Yelp} | {WeChat} | {Mastodon}
{Komoot}De quel pays vient Komoot ? | Allemagne | Royaume-Uni | États-Unis | Belgique | Suède
{Komoot}Que propose surtout Komoot ? | Des itinéraires de randonnée | Des avis sur les commerces | Noter ses films | Partager des images | Envoyer de gros fichiers
== web 3 Geocaching
{Geocaching}À qui appartient ce logo ? | Geocaching | Yelp | Imgur | WeChat | Babelio // Pays d'origine : États-Unis.
Quel logo correspond à Geocaching ? | {Geocaching} | {Tidal} | {Trello} | {Vivaldi} | {Patreon}
{Geocaching}De quel pays vient Geocaching ? | États-Unis | France | Suisse | Italie | Belgique
{Geocaching}Que propose surtout Geocaching ? | Une chasse au trésor avec GPS | Des quiz en classe | Une boîte mail | Apprendre les langues | Partager des images
== web 3 WordPress
{Détail WordPress}À quel logo appartient ce détail agrandi ? | WordPress | Apple Music | WeTransfer | Brave | Signal
{WordPress}De quel pays vient WordPress ? | États-Unis | Chine | France | Allemagne | Japon
== web 3 Audible
{Audible}À qui appartient ce logo ? | Audible | Trello | Geocaching | Notion | Line // Pays d'origine : États-Unis.
Quel logo correspond à Audible ? | {Audible} | {Tidal} | {Babelio} | {Trello} | {Komoot}
{Audible}De quel pays vient Audible ? | États-Unis | Chine | France | Royaume-Uni | Allemagne
{Audible}Que propose surtout Audible ? | Des livres audio | Des quiz en classe | Des itinéraires de randonnée | Dessiner des interfaces | Des réunions en ligne
Laquelle de ces marques est américaine ? | {Audible} | {WeChat} | {Komoot} | {Mastodon} | {Vivaldi}
== web 3 Babelio
{Babelio}À qui appartient ce logo ? | Babelio | Trello | Line | Vivaldi | Komoot // Pays d'origine : France.
Quel logo correspond à Babelio ? | {Babelio} | {Ecosia} | {WeChat} | {Tidal} | {Geocaching}
{Babelio}De quel pays vient Babelio ? | France | États-Unis | Allemagne | Canada | Italie
{Babelio}Que propose surtout Babelio ? | Des critiques de livres | Des rencontres | Des itinéraires de randonnée | Partager des images | Une boîte mail
Laquelle de ces marques est française ? | {Babelio} | {Mastodon} | {Notion} | {Letterboxd} | {Trello}
== web 3 Wattpad
{Détail Wattpad}À quel logo appartient ce détail agrandi ? | Wattpad | Signal | Dailymotion | WeTransfer | Meta
{Wattpad}De quel pays vient Wattpad ? | Canada | France | États-Unis | Chine | Belgique
== web 3 Patreon
{Patreon}À qui appartient ce logo ? | Patreon | Imgur | Mastodon | Stack Overflow | Vivaldi // Pays d'origine : États-Unis.
Quel logo correspond à Patreon ? | {Patreon} | {Figma} | {Babelio} | {Trello} | {Tidal}
{Patreon}De quel pays vient Patreon ? | États-Unis | Italie | Canada | Japon | Royaume-Uni
{Patreon}Que propose surtout Patreon ? | Soutenir des créateurs | Des idées en images | Des cartes et itinéraires | Des rencontres | Des livres audio
== web 3 WeTransfer
{Détail WeTransfer}À quel logo appartient ce détail agrandi ? | WeTransfer | SoundCloud | DuckDuckGo | Google Photos | BeReal
{WeTransfer}De quel pays vient WeTransfer ? | Pays-Bas | Belgique | Italie | Allemagne | Danemark
== web 3 Kahoot!
{Détail Kahoot!}À quel logo appartient ce détail agrandi ? | Kahoot! | Brave | Threads | Viber | Slack
{Kahoot!}De quel pays vient Kahoot! ? | Norvège | Danemark | France | Belgique | Allemagne
== web 3 Yelp
{Yelp}À qui appartient ce logo ? | Yelp | Mastodon | Babelio | Geocaching | Tor // Pays d'origine : États-Unis.
Quel logo correspond à Yelp ? | {Yelp} | {Babelio} | {Mastodon} | {Tor} | {WeChat}
{Yelp}De quel pays vient Yelp ? | États-Unis | France | Suisse | Belgique | Italie
{Yelp}Que propose surtout Yelp ? | Des avis sur les commerces | Du stockage de photos | Des rencontres | Des vidéos courtes | Des blogs
Laquelle de ces marques est américaine ? | {Yelp} | {Vivaldi} | {Komoot} | {Ecosia} | {WeChat}
== web 3 Letterboxd
{Letterboxd}À qui appartient ce logo ? | Letterboxd | Komoot | Badoo | Tidal | Tor // Pays d'origine : Nouvelle-Zélande.
Quel logo correspond à Letterboxd ? | {Letterboxd} | {Vivaldi} | {Mastodon} | {Komoot} | {Audible}
{Letterboxd}De quel pays vient Letterboxd ? | Nouvelle-Zélande | Italie | Royaume-Uni | États-Unis | Belgique
{Letterboxd}Que propose surtout Letterboxd ? | Noter ses films | Une boutique d'applications | Suivre ses sorties sportives | L'entraide entre programmeurs | De la musique
== web 3 Meta
{Détail Meta}À quel logo appartient ce détail agrandi ? | Meta | BeReal | Bluesky | Threads | WordPress
{Meta}De quel pays vient Meta ? | États-Unis | Danemark | Suède | Royaume-Uni | Chine
Laquelle de ces marques est américaine ? | {Meta} | {Wattpad} | {Mastodon} | {Dailymotion} | {Kahoot!}
== web 3 Stack Overflow
{Stack Overflow}À qui appartient ce logo ? | Stack Overflow | Komoot | Geocaching | Imgur | Evernote // Pays d'origine : États-Unis.
Quel logo correspond à Stack Overflow ? | {Stack Overflow} | {Letterboxd} | {Tor} | {Mastodon} | {WeChat}
{Stack Overflow}De quel pays vient Stack Overflow ? | États-Unis | Espagne | Corée du Sud | Belgique | Allemagne
{Stack Overflow}Que propose surtout Stack Overflow ? | L'entraide entre programmeurs | Des blogs | Des notes et de l'organisation | Apprendre les langues | Une encyclopédie
== web 3 Figma
{Figma}À qui appartient ce logo ? | Figma | Mastodon | Picasa | Stack Overflow | Yelp // Pays d'origine : États-Unis.
Quel logo correspond à Figma ? | {Figma} | {Mastodon} | {Evernote} | {Picasa} | {Ecosia}
{Figma}De quel pays vient Figma ? | États-Unis | Chine | France | Italie | Corée du Sud
{Figma}Que propose surtout Figma ? | Dessiner des interfaces | L'entraide entre programmeurs | Des quiz en classe | Du stockage de photos | Des tableaux pour s'organiser
== web 3 Imgur
{Imgur}À qui appartient ce logo ? | Imgur | Yelp | Geocaching | Line | Trello // Pays d'origine : États-Unis.
Quel logo correspond à Imgur ? | {Imgur} | {Ecosia} | {Evernote} | {Badoo} | {Tor}
{Imgur}De quel pays vient Imgur ? | États-Unis | France | Suisse | Japon | Danemark
{Imgur}Que propose surtout Imgur ? | Partager des images | Noter ses films | Une chasse au trésor avec GPS | Soutenir des créateurs | Une boîte mail
Laquelle de ces marques est américaine ? | {Imgur} | {Ecosia} | {Mastodon} | {Komoot} | {WeChat}
== web 3 Picasa
{Picasa}À qui appartient ce logo ? | Picasa | Mastodon | Line | Imgur | Yelp
Quel logo correspond à Picasa ? | {Picasa} | {Mastodon} | {Badoo} | {Figma} | {WeChat}
== jeux 1
Quel symbole n'existe pas sur une manette PlayStation ? | L'étoile | Le rond | La croix | Le carré | Le triangle
De quelle couleur est le logo Xbox ? | Vert | Rouge | Bleu | Orange | Violet
Quel animal est la mascotte de Sega ? | Un hérisson bleu | Un renard roux | Un lapin blanc | Un chat noir | Une tortue verte // C'est Sonic.
Quelle lettre est sur la casquette de Mario ? | M | N | S | L | P
Quelle pièce d'échecs est le logo de Chess.com ? | Un pion | Un roi | Une reine | Une tour | Un cavalier
Que voit-on à côté du R de Rockstar Games ? | Une étoile | Une guitare | Un éclair | Une couronne | Une flamme
De quelles couleurs est une Poké Ball classique ? | Rouge et blanche | Bleue et blanche | Jaune et noire | Verte et blanche | Rouge et noire
Que tient la silhouette du logo Counter-Strike ? | Une arme | Une bombe | Un drapeau | Un bouclier | Un talkie-walkie
== jeux 1 PlayStation
{PlayStation}À qui appartient ce logo ? | PlayStation | EA | Steam | Rockstar Games | Counter-Strike // Pays d'origine : Japon.
Quel logo correspond à PlayStation ? | {PlayStation} | {Twitch} | {Sega} | {Rockstar Games} | {Ubisoft}
{PlayStation}Que propose surtout PlayStation ? | Des consoles | Des casques de réalité virtuelle | Des livres, de la musique et du multimédia | Des voitures avec chauffeur | De la haute couture et des parfums
== jeux 1 Steam
{Steam}À qui appartient ce logo ? | Steam | Fortnite | Sega | Epic Games | Twitch // Pays d'origine : États-Unis.
Quel logo correspond à Steam ? | {Steam} | {Sega} | {Counter-Strike} | {Fortnite} | {Rockstar Games}
{Steam}Que propose surtout Steam ? | Une boutique de jeux PC | Des casques de réalité virtuelle | Le courrier | Du stockage de photos | Des robots aspirateurs
== jeux 1 Ubisoft
{Ubisoft}À qui appartient ce logo ? | Ubisoft | Fortnite | Counter-Strike | EA | Epic Games // Pays d'origine : France.
Quel logo correspond à Ubisoft ? | {Ubisoft} | {Roblox} | {Fortnite} | {Rockstar Games} | {Counter-Strike}
== jeux 1 Rockstar Games
{Rockstar Games}À qui appartient ce logo ? | Rockstar Games | Sega | Fortnite | Roblox | Ubisoft // Pays d'origine : États-Unis.
Quel logo correspond à Rockstar Games ? | {Rockstar Games} | {Sega} | {Counter-Strike} | {Roblox} | {Fortnite}
== jeux 1 Sega
{Sega}À qui appartient ce logo ? | Sega | Epic Games | Rockstar Games | Ubisoft | EA // Pays d'origine : Japon.
Quel logo correspond à Sega ? | {Sega} | {Ubisoft} | {Roblox} | {Counter-Strike} | {Rockstar Games}
== jeux 1 Roblox
{Roblox}À qui appartient ce logo ? | Roblox | Counter-Strike | Epic Games | Ubisoft | EA // Pays d'origine : États-Unis.
Quel logo correspond à Roblox ? | {Roblox} | {Ubisoft} | {Sega} | {Counter-Strike} | {Rockstar Games}
== jeux 1 Fortnite
{Fortnite}À qui appartient ce logo ? | Fortnite | EA | Counter-Strike | Ubisoft | Roblox
Quel logo correspond à Fortnite ? | {Fortnite} | {Ubisoft} | {Roblox} | {Counter-Strike} | {Sega}
== jeux 1 Counter-Strike
{Counter-Strike}À qui appartient ce logo ? | Counter-Strike | Rockstar Games | Roblox | EA | Ubisoft
Quel logo correspond à Counter-Strike ? | {Counter-Strike} | {Roblox} | {Rockstar Games} | {Ubisoft} | {Fortnite}
== jeux 1 Twitch
{Twitch}À qui appartient ce logo ? | Twitch | Ubisoft | Roblox | EA | Steam // Pays d'origine : États-Unis.
Quel logo correspond à Twitch ? | {Twitch} | {Ubisoft} | {Steam} | {Rockstar Games} | {Roblox}
{Twitch}Que propose surtout Twitch ? | Des parties en direct | Des casques de réalité virtuelle | Des critiques de livres | Des terminaux de paiement | Des radios publiques
== jeux 2
Quelle famille bretonne a fondé Ubisoft ? | Les Guillemot | Les Leclerc | Les Bolloré | Les Le Gall | Les Rocher
Quelle pièce d'échecs est le logo de Lichess ? | Un cavalier | Une tour | Un fou | Un pion | Une reine
Que montre le logo du jeu Undertale ? | Un cœur en pixels | Un crâne | Une fleur | Une épée | Une clé
Quel animal se cache dans l'esperluette de Dungeons & Dragons ? | Un dragon | Un serpent | Un griffon | Un phénix | Un loup
Qui a créé Fortnite ? | Epic Games | Ubisoft | EA | Riot Games | Valve
Qui a créé League of Legends ? | Riot Games | Blizzard | Valve | Epic Games | Supercell
Quelle entreprise est derrière Steam ? | Valve | Sony | Microsoft | EA | Nintendo
Quel objet porte-t-on sur le logo de PUBG ? | Un casque | Un sac à dos | Un gilet | Des lunettes | Un masque à gaz
== jeux 2 PlayStation
{Détail PlayStation}À quel logo appartient ce détail agrandi ? | PlayStation | Fortnite | EA | Counter-Strike | Epic Games
{PlayStation}De quel pays vient PlayStation ? | Japon | États-Unis | Italie | Allemagne | Royaume-Uni
Laquelle de ces marques est japonaise ? | {PlayStation} | {Twitch} | {Steam} | {Ubisoft} | {Roblox}
== jeux 2 Steam
{Détail Steam}À quel logo appartient ce détail agrandi ? | Steam | Ubisoft | EA | Roblox | Sega
{Steam}De quel pays vient Steam ? | États-Unis | Allemagne | Corée du Sud | Danemark | Canada
Laquelle de ces marques est américaine ? | {Steam} | {Ubisoft} | {Sega} | {PlayStation} | {Gameloft}
== jeux 2 Epic Games
{Epic Games}De quel pays vient Epic Games ? | États-Unis | Royaume-Uni | Italie | Chine | France
== jeux 2 EA
{EA}De quel pays vient EA ? | États-Unis | Italie | Chine | Corée du Sud | Allemagne
== jeux 2 Ubisoft
{Détail Ubisoft}À quel logo appartient ce détail agrandi ? | Ubisoft | Counter-Strike | Sega | Rockstar Games | Roblox
{Ubisoft}De quel pays vient Ubisoft ? | France | Japon | États-Unis | Suède | Corée du Sud
Laquelle de ces marques est française ? | {Ubisoft} | {Sega} | {Roblox} | {Rockstar Games} | {Steam}
== jeux 2 Rockstar Games
{Détail Rockstar Games}À quel logo appartient ce détail agrandi ? | Rockstar Games | Roblox | Counter-Strike | Fortnite | Sega
{Rockstar Games}De quel pays vient Rockstar Games ? | États-Unis | Royaume-Uni | Italie | France | Chine
Laquelle de ces marques est américaine ? | {Rockstar Games} | {Ubisoft} | {Sega} | {PlayStation} | {Bohemia Interactive}
== jeux 2 Sega
{Détail Sega}À quel logo appartient ce détail agrandi ? | Sega | Epic Games | Fortnite | Ubisoft | Counter-Strike
{Sega}De quel pays vient Sega ? | Japon | Suisse | États-Unis | Suède | Royaume-Uni
Laquelle de ces marques est japonaise ? | {Sega} | {Rockstar Games} | {Ubisoft} | {Roblox} | {Twitch}
== jeux 2 Atari
{Atari}À qui appartient ce logo ? | Atari | Riot Games | Konami | PUBG | Valve // Pays d'origine : États-Unis.
Quel logo correspond à Atari ? | {Atari} | {Valorant} | {PUBG} | {Battle.net} | {League of Legends}
== jeux 2 Roblox
{Détail Roblox}À quel logo appartient ce détail agrandi ? | Roblox | Ubisoft | EA | Counter-Strike | Rockstar Games
{Roblox}De quel pays vient Roblox ? | États-Unis | France | Chine | Royaume-Uni | Suisse
Laquelle de ces marques est américaine ? | {Roblox} | {Sega} | {Ubisoft} | {PlayStation} | {Square Enix}
== jeux 2 League of Legends
{League of Legends}À qui appartient ce logo ? | League of Legends | Konami | Valve | Atari | Supercell
Quel logo correspond à League of Legends ? | {League of Legends} | {Riot Games} | {Battle.net} | {PUBG} | {Valorant}
== jeux 2 Valorant
{Valorant}À qui appartient ce logo ? | Valorant | League of Legends | Supercell | 2K | Atari
Quel logo correspond à Valorant ? | {Valorant} | {PUBG} | {Battle.net} | {Riot Games} | {Atari}
== jeux 2 Riot Games
{Riot Games}À qui appartient ce logo ? | Riot Games | PUBG | League of Legends | Activision | Battle.net // Pays d'origine : États-Unis.
Quel logo correspond à Riot Games ? | {Riot Games} | {League of Legends} | {Atari} | {Battle.net} | {Valorant}
== jeux 2 Counter-Strike
{Détail Counter-Strike}À quel logo appartient ce détail agrandi ? | Counter-Strike | EA | Rockstar Games | Epic Games | Ubisoft
== jeux 2 Battle.net
{Battle.net}À qui appartient ce logo ? | Battle.net | Konami | Valve | Supercell | Activision
Quel logo correspond à Battle.net ? | {Battle.net} | {Atari} | {League of Legends} | {PUBG} | {Valorant}
== jeux 2 Oculus
{Oculus}À qui appartient ce logo ? | Oculus | Valorant | Activision | Vive | League of Legends // Pays d'origine : États-Unis.
Quel logo correspond à Oculus ? | {Oculus} | {Gameloft} | {League of Legends} | {Battle.net} | {Chess.com}
{Oculus}Que propose surtout Oculus ? | Des casques de réalité virtuelle | Des jeux de stratégie | Des tracteurs | Un championnat de basket | Partager des images
== jeux 2 PUBG
{PUBG}À qui appartient ce logo ? | PUBG | 2K | Konami | Atari | Supercell
Quel logo correspond à PUBG ? | {PUBG} | {League of Legends} | {Riot Games} | {Valorant} | {Atari}
== jeux 2 Gameloft
{Gameloft}À qui appartient ce logo ? | Gameloft | PUBG | 2K | Riot Games | Oculus // Pays d'origine : France.
Quel logo correspond à Gameloft ? | {Gameloft} | {Battle.net} | {League of Legends} | {PUBG} | {Chess.com}
{Gameloft}Que propose surtout Gameloft ? | Des jeux sur téléphone | Des casques de réalité virtuelle | Un lecteur vidéo | Des critiques de livres | Reconnaître une chanson
== jeux 2 Chess.com
{Chess.com}À qui appartient ce logo ? | Chess.com | Battle.net | Oculus | PUBG | Donjons et Dragons // Pays d'origine : États-Unis.
Quel logo correspond à Chess.com ? | {Chess.com} | {Donjons et Dragons} | {League of Legends} | {Valorant} | {Riot Games}
{Chess.com}Que propose surtout Chess.com ? | Des parties d'échecs en ligne | Des casques de réalité virtuelle | Des logements entre particuliers | La Coupe du monde de football | Des cartes électroniques
== jeux 2 Donjons et Dragons
{Donjons et Dragons}À qui appartient ce logo ? | Donjons et Dragons | Valorant | Supercell | 2K | Gameloft // Pays d'origine : États-Unis.
Quel logo correspond à Donjons et Dragons ? | {Donjons et Dragons} | {Oculus} | {Valorant} | {Gameloft} | {Chess.com}
{Donjons et Dragons}Que propose surtout Donjons et Dragons ? | Un jeu de rôle | Des casques de réalité virtuelle | De l'information en continu | De la mode | Des fusées
== jeux 2 Twitch
{Détail Twitch}À quel logo appartient ce détail agrandi ? | Twitch | Fortnite | Counter-Strike | Rockstar Games | Epic Games
{Twitch}De quel pays vient Twitch ? | États-Unis | Japon | Allemagne | Italie | France
Laquelle de ces marques est américaine ? | {Twitch} | {PlayStation} | {Ubisoft} | {Sega} | {Gameloft}
== jeux 3
Quel est le surnom du logo Atari ? | Fuji | Sakura | Katana | Pagode | Tokyo
De quels mots vient le nom Sega ? | Service Games | Super Entertainment Games | Seattle Games | Second Generation | Secret Arcade
De quelle pièce de théâtre vient le nom du moteur Godot ? | En attendant Godot | Le Roi se meurt | Huis clos | Rhinocéros | Cyrano de Bergerac
Quel oiseau est sur le logo de CD Projekt ? | Un cardinal | Un aigle | Une cigogne | Un corbeau | Un paon
Que voulait dire « Atari » au départ ? | Un terme du jeu de go | Une montagne japonaise | Un cri de samouraï | Un poisson | Une salutation
Quels mots sont abrégés dans EA ? | Electronic Arts | Epic Adventures | Entertainment America | Easy Action | Euro Arcade
== jeux 3 Atari
{Détail Atari}À quel logo appartient ce détail agrandi ? | Atari | Valorant | Activision | League of Legends | PUBG
{Atari}De quel pays vient Atari ? | États-Unis | France | Royaume-Uni | Belgique | Suède
== jeux 3 League of Legends
{Détail League of Legends}À quel logo appartient ce détail agrandi ? | League of Legends | Activision | PUBG | Konami | Battle.net
== jeux 3 Valorant
{Détail Valorant}À quel logo appartient ce détail agrandi ? | Valorant | Supercell | PUBG | 2K | Battle.net
== jeux 3 Riot Games
{Détail Riot Games}À quel logo appartient ce détail agrandi ? | Riot Games | Valve | Valorant | Activision | Battle.net
{Riot Games}De quel pays vient Riot Games ? | États-Unis | Chine | Japon | Corée du Sud | Royaume-Uni
== jeux 3 Unity
{Unity}À qui appartient ce logo ? | Unity | Undertale | RetroArch | Dota 2 | Godot
Quel logo correspond à Unity ? | {Unity} | {Undertale} | {Bungie} | {Unreal Engine} | {Bohemia Interactive}
== jeux 3 Square Enix
{Square Enix}À qui appartient ce logo ? | Square Enix | Unreal Engine | RetroArch | Godot | Undertale // Pays d'origine : Japon.
Quel logo correspond à Square Enix ? | {Square Enix} | {Dota 2} | {Godot} | {CD Projekt} | {RetroArch}
{Square Enix}De quel pays vient Square Enix ? | Japon | Italie | Allemagne | Corée du Sud | Royaume-Uni
Laquelle de ces marques est japonaise ? | {Square Enix} | {CD Projekt} | {Bohemia Interactive} | {Bungie} | {Paradox Interactive}
== jeux 3 Konami
{Konami}De quel pays vient Konami ? | Japon | France | États-Unis | Espagne | Suisse
== jeux 3 Activision
{Activision}De quel pays vient Activision ? | États-Unis | Belgique | Italie | Canada | Royaume-Uni
== jeux 3 Bungie
{Bungie}À qui appartient ce logo ? | Bungie | Dota 2 | Bohemia Interactive | RetroArch | Undertale // Pays d'origine : États-Unis.
Quel logo correspond à Bungie ? | {Bungie} | {Bohemia Interactive} | {Godot} | {Square Enix} | {CD Projekt}
{Bungie}De quel pays vient Bungie ? | États-Unis | Royaume-Uni | Suisse | Espagne | Italie
== jeux 3 CD Projekt
{CD Projekt}À qui appartient ce logo ? | CD Projekt | Dota 2 | Unity | Undertale | Square Enix // Pays d'origine : Pologne.
Quel logo correspond à CD Projekt ? | {CD Projekt} | {Dota 2} | {Undertale} | {Square Enix} | {Unity}
{CD Projekt}De quel pays vient CD Projekt ? | Pologne | Japon | Royaume-Uni | Italie | Belgique
== jeux 3 Supercell
{Supercell}De quel pays vient Supercell ? | Finlande | Royaume-Uni | Suède | France | Canada
== jeux 3 Dota 2
{Dota 2}À qui appartient ce logo ? | Dota 2 | Unreal Engine | RetroArch | Bungie | Bohemia Interactive
Quel logo correspond à Dota 2 ? | {Dota 2} | {Square Enix} | {Undertale} | {Unity} | {Bohemia Interactive}
== jeux 3 Battle.net
{Détail Battle.net}À quel logo appartient ce détail agrandi ? | Battle.net | Valorant | Atari | Activision | PUBG
== jeux 3 Oculus
{Détail Oculus}À quel logo appartient ce détail agrandi ? | Oculus | Atari | Valorant | Riot Games | Konami
{Oculus}De quel pays vient Oculus ? | États-Unis | Canada | Japon | Chine | Royaume-Uni
== jeux 3 Vive
{Vive}À qui appartient ce logo ? | Vive | Lichess | Bohemia Interactive | Bungie | Undertale // Pays d'origine : Taïwan.
Quel logo correspond à Vive ? | {Vive} | {Bohemia Interactive} | {Undertale} | {Dota 2} | {Bungie}
{Vive}De quel pays vient Vive ? | Taïwan | Suisse | Royaume-Uni | Allemagne | Danemark
{Vive}Que propose surtout Vive ? | Des casques de réalité virtuelle | Un jeu de rôle | Une cryptomonnaie | Des tracteurs | La Coupe du monde de football
== jeux 3 Undertale
{Undertale}À qui appartient ce logo ? | Undertale | CD Projekt | Bohemia Interactive | Bungie | Unity
Quel logo correspond à Undertale ? | {Undertale} | {Dota 2} | {RetroArch} | {Bungie} | {Bohemia Interactive}
== jeux 3 PUBG
{Détail PUBG}À quel logo appartient ce détail agrandi ? | PUBG | Atari | Valve | Battle.net | League of Legends
== jeux 3 Gameloft
{Détail Gameloft}À quel logo appartient ce détail agrandi ? | Gameloft | Oculus | Chess.com | Valve | League of Legends
{Gameloft}De quel pays vient Gameloft ? | France | Canada | Royaume-Uni | Pays-Bas | Suède
Laquelle de ces marques est française ? | {Gameloft} | {Riot Games} | {Oculus} | {Chess.com} | {Atari}
== jeux 3 Valve
{Valve}De quel pays vient Valve ? | États-Unis | Espagne | Italie | Allemagne | France
== jeux 3 Unreal Engine
{Unreal Engine}À qui appartient ce logo ? | Unreal Engine | Godot | Bungie | Dota 2 | CD Projekt
Quel logo correspond à Unreal Engine ? | {Unreal Engine} | {Bohemia Interactive} | {Bungie} | {Godot} | {RetroArch}
== jeux 3 IGN
{IGN}À qui appartient ce logo ? | IGN | Square Enix | Bohemia Interactive | Vive | Lichess // Pays d'origine : États-Unis.
Quel logo correspond à IGN ? | {IGN} | {Square Enix} | {Dota 2} | {Unity} | {Paradox Interactive}
{IGN}De quel pays vient IGN ? | États-Unis | Royaume-Uni | Allemagne | France | Corée du Sud
{IGN}Que propose surtout IGN ? | De l'actualité des jeux vidéo | Des casques de réalité virtuelle | Un festival de musique électro | Des courses automobiles | Des produits de droguerie
== jeux 3 Itch.io
{Itch.io}À qui appartient ce logo ? | Itch.io | BoardGameGeek | Paradox Interactive | Unity | Square Enix
Quel logo correspond à Itch.io ? | {Itch.io} | {Vive} | {IGN} | {Undertale} | {Dota 2}
{Itch.io}Que propose surtout Itch.io ? | Des jeux indépendants | Des casques de réalité virtuelle | Des animés japonais | Des forums de discussion | Des avions
== jeux 3 Chess.com
{Détail Chess.com}À quel logo appartient ce détail agrandi ? | Chess.com | Gameloft | Riot Games | Atari | Battle.net
{Chess.com}De quel pays vient Chess.com ? | États-Unis | Royaume-Uni | France | Allemagne | Belgique
Laquelle de ces marques est américaine ? | {Chess.com} | {Gameloft} | {Lichess} | {Bohemia Interactive} | {CD Projekt}
== jeux 3 Lichess
{Lichess}À qui appartient ce logo ? | Lichess | CD Projekt | Dota 2 | Square Enix | Undertale // Pays d'origine : France.
Quel logo correspond à Lichess ? | {Lichess} | {Paradox Interactive} | {IGN} | {RetroArch} | {Godot}
{Lichess}De quel pays vient Lichess ? | France | Belgique | Espagne | Allemagne | Suisse
{Lichess}Que propose surtout Lichess ? | Des parties d'échecs en ligne | Des casques de réalité virtuelle | Des vêtements de sport | Des terminaux de paiement | Des camions
Laquelle de ces marques est française ? | {Lichess} | {Vive} | {Square Enix} | {Bohemia Interactive} | {BoardGameGeek}
== jeux 3 Paradox Interactive
{Paradox Interactive}À qui appartient ce logo ? | Paradox Interactive | RetroArch | CD Projekt | Bohemia Interactive | Undertale // Pays d'origine : Suède.
Quel logo correspond à Paradox Interactive ? | {Paradox Interactive} | {Bohemia Interactive} | {CD Projekt} | {Lichess} | {BoardGameGeek}
{Paradox Interactive}De quel pays vient Paradox Interactive ? | Suède | Italie | Danemark | Pays-Bas | France
{Paradox Interactive}Que propose surtout Paradox Interactive ? | Des jeux de stratégie | Des casques de réalité virtuelle | Des avions | Des ordinateurs et imprimantes | Un navigateur internet
== jeux 3 Donjons et Dragons
{Détail Donjons et Dragons}À quel logo appartient ce détail agrandi ? | Donjons et Dragons | Riot Games | Valve | Chess.com | Battle.net
{Donjons et Dragons}De quel pays vient Donjons et Dragons ? | États-Unis | Canada | Royaume-Uni | Espagne | France
Laquelle de ces marques est américaine ? | {Donjons et Dragons} | {Gameloft} | {Paradox Interactive} | {CD Projekt} | {PlayStation}
== jeux 3 RetroArch
{RetroArch}À qui appartient ce logo ? | RetroArch | Undertale | Bungie | Bohemia Interactive | Dota 2
Quel logo correspond à RetroArch ? | {RetroArch} | {Unreal Engine} | {Square Enix} | {Godot} | {Dota 2}
== jeux 3 Godot
{Godot}À qui appartient ce logo ? | Godot | Undertale | Unreal Engine | Unity | Square Enix
Quel logo correspond à Godot ? | {Godot} | {RetroArch} | {Unity} | {Bungie} | {CD Projekt}
== jeux 3 BoardGameGeek
{BoardGameGeek}À qui appartient ce logo ? | BoardGameGeek | Dota 2 | Vive | Unreal Engine | Bohemia Interactive // Pays d'origine : États-Unis.
Quel logo correspond à BoardGameGeek ? | {BoardGameGeek} | {Itch.io} | {Paradox Interactive} | {Undertale} | {IGN}
{BoardGameGeek}De quel pays vient BoardGameGeek ? | États-Unis | Pays-Bas | France | Italie | Suède
{BoardGameGeek}Que propose surtout BoardGameGeek ? | Un guide des jeux de société | Des casques de réalité virtuelle | Envoyer de gros fichiers | L'hébergement de sites web | Des itinéraires routiers
Laquelle de ces marques est américaine ? | {BoardGameGeek} | {Vive} | {Bohemia Interactive} | {Lichess} | {CD Projekt}
== jeux 3 Bohemia Interactive
{Bohemia Interactive}À qui appartient ce logo ? | Bohemia Interactive | Godot | CD Projekt | Unreal Engine | Bungie // Pays d'origine : Tchéquie.
Quel logo correspond à Bohemia Interactive ? | {Bohemia Interactive} | {Dota 2} | {Unreal Engine} | {Bungie} | {Square Enix}
{Bohemia Interactive}De quel pays vient Bohemia Interactive ? | Tchéquie | France | Pays-Bas | Suède | Italie
== jeux 3 2K
{2K}De quel pays vient 2K ? | États-Unis | Japon | Corée du Sud | Suisse | Royaume-Uni
== voyage 1
Quel animal est sur la queue des avions Qantas ? | Un kangourou | Un koala | Un émeu | Un requin | Un dingo
Que montre le logo Air Canada ? | Une feuille d'érable | Un caribou | Un castor | Un ours | Un sapin
Que montre le logo Shell ? | Un coquillage | Un soleil | Une vague | Un éventail | Une goutte
Quel animal est le logo de Tripadvisor ? | Un hibou | Un toucan | Un chat | Un singe | Une tortue
Que dessinent les trois lettres du logo TUI ? | Un sourire | Un avion | Un palmier | Une valise | Un soleil
Qui est le bonhomme fait de pneus ? | Bibendum | Gonflette | Pneumax | Monsieur Rondeau | Michelino
Quel objet est caché en blanc dans le logo FedEx ? | Une flèche | Un avion | Un colis | Une étoile | Un camion // Regarde entre le E et le x.
== voyage 1 Air France
{Air France}À qui appartient ce logo ? | Air France | Air Canada | Ryanair | Qantas | easyJet // Pays d'origine : France.
Quel logo correspond à Air France ? | {Air France} | {Qantas} | {Ryanair} | {Air Canada} | {British Airways}
{Air France}Que propose surtout Air France ? | Une compagnie aérienne | La livraison de colis | Des avis de voyageurs | Des trains | De l'essence
== voyage 1 easyJet
{easyJet}Que propose surtout easyJet ? | Une compagnie aérienne | Des réservations d'hôtels | Les transports de la région parisienne | De l'essence | La livraison de colis
== voyage 1 Ryanair
{Ryanair}À qui appartient ce logo ? | Ryanair | easyJet | Air Canada | Air France | Qantas // Pays d'origine : Irlande.
Quel logo correspond à Ryanair ? | {Ryanair} | {Qantas} | {Air Canada} | {Air France} | {TUI}
{Ryanair}Que propose surtout Ryanair ? | Une compagnie aérienne | De l'essence | Des logements entre particuliers | La livraison de colis | Les transports de la région parisienne
== voyage 1 Air Canada
{Air Canada}À qui appartient ce logo ? | Air Canada | easyJet | Ryanair | Air France | Qantas // Pays d'origine : Canada.
Quel logo correspond à Air Canada ? | {Air Canada} | {Qantas} | {Air France} | {Ryanair} | {Shell}
{Air Canada}Que propose surtout Air Canada ? | Une compagnie aérienne | Des trains | Le courrier | Des logements entre particuliers | De l'essence
== voyage 1 Qantas
{Qantas}À qui appartient ce logo ? | Qantas | Ryanair | easyJet | Air Canada | Air France // Pays d'origine : Australie.
Quel logo correspond à Qantas ? | {Qantas} | {Ryanair} | {Air Canada} | {Air France} | {Booking.com}
{Qantas}Que propose surtout Qantas ? | Une compagnie aérienne | Des trains | La livraison de colis | Des avis de voyageurs | De l'essence
== voyage 1 SNCF
{SNCF}Que propose surtout SNCF ? | Des trains | Des logements entre particuliers | L'exploration spatiale | Le courrier | De l'essence
== voyage 1 Métro de Paris
{Métro de Paris}À qui appartient ce logo ? | Métro de Paris | FedEx | Airbus | Qantas | Ryanair
Quel logo correspond à Métro de Paris ? | {Métro de Paris} | {Ryanair} | {Air France} | {Shell} | {Tripadvisor}
== voyage 1 Airbnb
{Airbnb}À qui appartient ce logo ? | Airbnb | Shell | Qantas | Métro de Paris | DHL // Pays d'origine : États-Unis.
Quel logo correspond à Airbnb ? | {Airbnb} | {Tripadvisor} | {Booking.com} | {Ryanair} | {Air France}
{Airbnb}Que propose surtout Airbnb ? | Des logements entre particuliers | La livraison de colis | Des avions d'affaires | De l'essence | Des trains
== voyage 1 Booking.com
{Booking.com}À qui appartient ce logo ? | Booking.com | Air France | Tripadvisor | easyJet | FedEx // Pays d'origine : Pays-Bas.
Quel logo correspond à Booking.com ? | {Booking.com} | {Tripadvisor} | {Métro de Paris} | {Qantas} | {Airbnb}
{Booking.com}Que propose surtout Booking.com ? | Des réservations d'hôtels | Une compagnie aérienne | Des voitures avec chauffeur | La livraison de colis | De l'essence
== voyage 1 Tripadvisor
{Tripadvisor}À qui appartient ce logo ? | Tripadvisor | Uber | Ryanair | Métro de Paris | Booking.com // Pays d'origine : États-Unis.
Quel logo correspond à Tripadvisor ? | {Tripadvisor} | {Booking.com} | {Airbnb} | {Qantas} | {Air France}
{Tripadvisor}Que propose surtout Tripadvisor ? | Des avis de voyageurs | Le courrier | Une compagnie aérienne | De l'essence | Des voitures avec chauffeur
== voyage 1 TUI
{TUI}À qui appartient ce logo ? | TUI | Air France | DHL | SNCF | UPS // Pays d'origine : Allemagne.
Quel logo correspond à TUI ? | {TUI} | {Air Canada} | {Air France} | {Airbnb} | {Qantas}
{TUI}Que propose surtout TUI ? | Des séjours de vacances | Le courrier | Les transports de la région parisienne | Des fusées | De l'essence
== voyage 1 Uber
{Uber}Que propose surtout Uber ? | Des voitures avec chauffeur | La livraison de colis | Des avions | Des réservations d'hôtels | De l'essence
== voyage 1 Airbus
{Airbus}Que propose surtout Airbus ? | Des avions | Des trains | Des avis de voyageurs | La livraison de colis | De l'essence
== voyage 1 Shell
{Shell}À qui appartient ce logo ? | Shell | Tripadvisor | Métro de Paris | Air France | Airbnb
Quel logo correspond à Shell ? | {Shell} | {Ryanair} | {Air France} | {Qantas} | {Métro de Paris}
{Shell}Que propose surtout Shell ? | De l'essence | Des logements entre particuliers | Des fusées | Des trains | La livraison de colis
== voyage 1 DHL
{DHL}Que propose surtout DHL ? | La livraison de colis | Des logements entre particuliers | Les transports de la région parisienne | De l'essence | Des avions d'affaires
== voyage 1 FedEx
{FedEx}Que propose surtout FedEx ? | La livraison de colis | Des fusées | Des logements entre particuliers | Les transports de la région parisienne | De l'essence
== voyage 1 UPS
{UPS}Que propose surtout UPS ? | La livraison de colis | Des voitures avec chauffeur | Une compagnie aérienne | De l'essence | Des séjours de vacances
== voyage 2
{FedEx}Entre quelles lettres se cache la flèche ? | E et x | F et e | e et d | d et E | Nulle part
Quel oiseau est sur le logo Lufthansa ? | Une grue | Une cigogne | Un aigle | Un cygne | Une mouette
Quel oiseau est sur le logo de Japan Airlines ? | Une grue rouge | Un héron bleu | Un faucon | Un paon | Une oie
Quel instrument est sur le logo Ryanair ? | Une harpe | Une flûte | Un violon | Une cornemuse | Un tambour // La harpe est l'emblème de l'Irlande.
Quel animal est sur le logo Qatar Airways ? | Un oryx | Un faucon | Un chameau | Un cheval | Une gazelle
Que porte le logo KLM ? | Une couronne | Une tulipe | Un moulin | Un lion | Une étoile
Que voit-on dans le logo de la RATP ? | Un visage tourné vers le ciel | Une tour Eiffel | Un ticket | Un tunnel | Un escalier // Son profil est aussi le tracé de la Seine.
De quelle couleur sont les camions UPS ? | Marron | Jaunes | Verts | Blancs | Bleus
De quelles couleurs est DHL ? | Jaune et rouge | Bleu et blanc | Vert et noir | Orange et bleu | Violet et orange
== voyage 2 Air France
{Détail Air France}À quel logo appartient ce détail agrandi ? | Air France | Air Canada | easyJet | Ryanair | Qantas
{Air France}De quel pays vient Air France ? | France | Allemagne | Belgique | Espagne | Italie
Laquelle de ces marques est française ? | {Air France} | {Qantas} | {Ryanair} | {Air Canada} | {TUI}
== voyage 2 Lufthansa
{Lufthansa}À qui appartient ce logo ? | Lufthansa | Qatar Airways | American Airlines | British Airways | Iberia // Pays d'origine : Allemagne.
Quel logo correspond à Lufthansa ? | {Lufthansa} | {Iberia} | {British Airways} | {Turkish Airlines} | {Japan Airlines}
{Lufthansa}Que propose surtout Lufthansa ? | Une compagnie aérienne | La livraison de colis | Des logements entre particuliers | Des trains | De l'essence
== voyage 2 easyJet
{easyJet}De quel pays vient easyJet ? | Royaume-Uni | Italie | Belgique | Allemagne | Suède
== voyage 2 Ryanair
{Détail Ryanair}À quel logo appartient ce détail agrandi ? | Ryanair | easyJet | Air Canada | Air France | Qantas
{Ryanair}De quel pays vient Ryanair ? | Irlande | Italie | Corée du Sud | Suède | Espagne
== voyage 2 KLM
{KLM}Que propose surtout KLM ? | Une compagnie aérienne | Des réservations d'hôtels | La livraison de colis | Des trains | De l'essence
== voyage 2 Emirates
{Emirates}À qui appartient ce logo ? | Emirates | British Airways | Iberia | Lufthansa | KLM // Pays d'origine : Émirats arabes unis.
Quel logo correspond à Emirates ? | {Emirates} | {Japan Airlines} | {American Airlines} | {Lufthansa} | {Qatar Airways}
{Emirates}Que propose surtout Emirates ? | Une compagnie aérienne | Des réservations d'hôtels | Des trains | La livraison de colis | De l'essence
== voyage 2 Qatar Airways
{Qatar Airways}À qui appartient ce logo ? | Qatar Airways | Wizz Air | Japan Airlines | Emirates | British Airways // Pays d'origine : Qatar.
Quel logo correspond à Qatar Airways ? | {Qatar Airways} | {British Airways} | {Japan Airlines} | {American Airlines} | {Lufthansa}
{Qatar Airways}Que propose surtout Qatar Airways ? | Une compagnie aérienne | Un comparateur d'hôtels | Le courrier | Les transports de la région parisienne | De l'essence
== voyage 2 British Airways
{British Airways}À qui appartient ce logo ? | British Airways | American Airlines | Lufthansa | Iberia | Qatar Airways // Pays d'origine : Royaume-Uni.
Quel logo correspond à British Airways ? | {British Airways} | {Lufthansa} | {Japan Airlines} | {American Airlines} | {Iberia}
{British Airways}Que propose surtout British Airways ? | Une compagnie aérienne | Le courrier | Des hôtels | Les transports de la région parisienne | De l'essence
== voyage 2 Iberia
{Iberia}À qui appartient ce logo ? | Iberia | American Airlines | British Airways | Emirates | Japan Airlines // Pays d'origine : Espagne.
Quel logo correspond à Iberia ? | {Iberia} | {Emirates} | {British Airways} | {Japan Airlines} | {Turkish Airlines}
{Iberia}Que propose surtout Iberia ? | Une compagnie aérienne | Des logements entre particuliers | Des trains | De l'essence | La livraison de colis
== voyage 2 Turkish Airlines
{Turkish Airlines}À qui appartient ce logo ? | Turkish Airlines | Wizz Air | British Airways | Emirates | American Airlines // Pays d'origine : Turquie.
Quel logo correspond à Turkish Airlines ? | {Turkish Airlines} | {Lufthansa} | {Iberia} | {Qatar Airways} | {Japan Airlines}
{Turkish Airlines}Que propose surtout Turkish Airlines ? | Une compagnie aérienne | Des séjours de vacances | De l'essence | La livraison de colis | Des voitures avec chauffeur
== voyage 2 American Airlines
{American Airlines}À qui appartient ce logo ? | American Airlines | Turkish Airlines | Lufthansa | KLM | Qatar Airways // Pays d'origine : États-Unis.
Quel logo correspond à American Airlines ? | {American Airlines} | {British Airways} | {Qatar Airways} | {Emirates} | {Japan Airlines}
{American Airlines}Que propose surtout American Airlines ? | Une compagnie aérienne | Des trains | La livraison de colis | De l'essence | Des réservations de voyages
== voyage 2 Air Canada
{Détail Air Canada}À quel logo appartient ce détail agrandi ? | Air Canada | easyJet | Air France | Qantas | Ryanair
{Air Canada}De quel pays vient Air Canada ? | Canada | Allemagne | Italie | États-Unis | Danemark
== voyage 2 Japan Airlines
{Japan Airlines}À qui appartient ce logo ? | Japan Airlines | American Airlines | Iberia | Emirates | Lufthansa // Pays d'origine : Japon.
Quel logo correspond à Japan Airlines ? | {Japan Airlines} | {Emirates} | {Lufthansa} | {British Airways} | {Qatar Airways}
{Japan Airlines}Que propose surtout Japan Airlines ? | Une compagnie aérienne | Des séjours de vacances | Des voitures avec chauffeur | La livraison de colis | De l'essence
== voyage 2 Qantas
{Détail Qantas}À quel logo appartient ce détail agrandi ? | Qantas | Ryanair | easyJet | Air Canada | Air France
{Qantas}De quel pays vient Qantas ? | Australie | France | Royaume-Uni | Espagne | Danemark
== voyage 2 Wizz Air
{Wizz Air}Que propose surtout Wizz Air ? | Une compagnie aérienne | Des réservations de voyages | De l'essence | Des voitures avec chauffeur | La livraison de colis
== voyage 2 SNCF
{SNCF}De quel pays vient SNCF ? | France | Allemagne | Royaume-Uni | Espagne | Corée du Sud
== voyage 2 Deutsche Bahn
{Deutsche Bahn}À qui appartient ce logo ? | Deutsche Bahn | American Airlines | Emirates | Turkish Airlines | Boeing // Pays d'origine : Allemagne.
Quel logo correspond à Deutsche Bahn ? | {Deutsche Bahn} | {SpaceX} | {Trivago} | {Japan Airlines} | {Métro de Londres}
{Deutsche Bahn}Que propose surtout Deutsche Bahn ? | Des trains | Une compagnie aérienne | Des réservations d'hôtels | De l'essence | La livraison de colis
== voyage 2 Métro de Paris
{Détail Métro de Paris}À quel logo appartient ce détail agrandi ? | Métro de Paris | TUI | Airbus | easyJet | Air Canada
== voyage 2 Île-de-France Mobilités
{Île-de-France Mobilités}À qui appartient ce logo ? | Île-de-France Mobilités | Emirates | SpaceX | British Airways | American Airlines // Pays d'origine : France.
Quel logo correspond à Île-de-France Mobilités ? | {Île-de-France Mobilités} | {Turkish Airlines} | {Trivago} | {Lufthansa} | {Deutsche Bahn}
{Île-de-France Mobilités}Que propose surtout Île-de-France Mobilités ? | Les transports de la région parisienne | Des réservations de voyages | L'exploration spatiale | De l'essence | Le courrier
== voyage 2 Métro de Londres
{Métro de Londres}À qui appartient ce logo ? | Métro de Londres | Wizz Air | Boeing | DPD | Japan Airlines
Quel logo correspond à Métro de Londres ? | {Métro de Londres} | {SpaceX} | {Île-de-France Mobilités} | {Emirates} | {Trivago}
== voyage 2 Airbnb
{Détail Airbnb}À quel logo appartient ce détail agrandi ? | Airbnb | Tripadvisor | Métro de Paris | Qantas | SNCF
{Airbnb}De quel pays vient Airbnb ? | États-Unis | Corée du Sud | Allemagne | Italie | Royaume-Uni
== voyage 2 Booking.com
{Détail Booking.com}À quel logo appartient ce détail agrandi ? | Booking.com | Shell | SNCF | Airbnb | Tripadvisor
{Booking.com}De quel pays vient Booking.com ? | Pays-Bas | France | Italie | Allemagne | Espagne
== voyage 2 Tripadvisor
{Détail Tripadvisor}À quel logo appartient ce détail agrandi ? | Tripadvisor | Airbus | SNCF | Booking.com | easyJet
{Tripadvisor}De quel pays vient Tripadvisor ? | États-Unis | Suède | Pays-Bas | France | Italie
Laquelle de ces marques est américaine ? | {Tripadvisor} | {Booking.com} | {TUI} | {Air France} | {Qantas}
== voyage 2 Trivago
{Trivago}À qui appartient ce logo ? | Trivago | Qatar Airways | Île-de-France Mobilités | Deutsche Bahn | SpaceX // Pays d'origine : Allemagne.
Quel logo correspond à Trivago ? | {Trivago} | {Boeing} | {Deutsche Bahn} | {DPD} | {Iberia}
{Trivago}Que propose surtout Trivago ? | Un comparateur d'hôtels | Des avions d'affaires | De l'essence | Des trains | La livraison de colis
== voyage 2 TUI
{Détail TUI}À quel logo appartient ce détail agrandi ? | TUI | Métro de Paris | UPS | Uber | FedEx
{TUI}De quel pays vient TUI ? | Allemagne | France | Danemark | États-Unis | Corée du Sud
== voyage 2 Uber
{Uber}De quel pays vient Uber ? | États-Unis | Italie | France | Espagne | Allemagne
== voyage 2 Boeing
{Boeing}À qui appartient ce logo ? | Boeing | Île-de-France Mobilités | British Airways | Wizz Air | KLM // Pays d'origine : États-Unis.
Quel logo correspond à Boeing ? | {Boeing} | {Emirates} | {Deutsche Bahn} | {Iberia} | {DPD}
{Boeing}Que propose surtout Boeing ? | Des avions | Des séjours de vacances | Le courrier | Des trains | De l'essence
== voyage 2 Shell
{Détail Shell}À quel logo appartient ce détail agrandi ? | Shell | Tripadvisor | DHL | Qantas | Airbnb
== voyage 2 DHL
{DHL}De quel pays vient DHL ? | Allemagne | Corée du Sud | Canada | Suède | Danemark
== voyage 2 FedEx
{FedEx}De quel pays vient FedEx ? | États-Unis | Italie | Royaume-Uni | Suisse | France
== voyage 2 UPS
{UPS}De quel pays vient UPS ? | États-Unis | Chine | Suède | Royaume-Uni | Canada
== voyage 2 DPD
{DPD}À qui appartient ce logo ? | DPD | Japan Airlines | Iberia | Emirates | Métro de Londres
Quel logo correspond à DPD ? | {DPD} | {Métro de Londres} | {Iberia} | {Turkish Airlines} | {Japan Airlines}
{DPD}Que propose surtout DPD ? | La livraison de colis | Des voitures avec chauffeur | Des avions | Des hôtels | De l'essence
== voyage 2 SpaceX
{SpaceX}À qui appartient ce logo ? | SpaceX | Deutsche Bahn | Japan Airlines | Iberia | KLM // Pays d'origine : États-Unis.
Quel logo correspond à SpaceX ? | {SpaceX} | {Deutsche Bahn} | {Trivago} | {Boeing} | {Turkish Airlines}
{SpaceX}Que propose surtout SpaceX ? | Des fusées | Des trains | Des réservations d'hôtels | Le courrier | De l'essence
== voyage 3
Quel est le surnom du logo rouge de la NASA fait de quatre lettres ondulées ? | Le ver | La fusée | La vague | Le serpent | Le laser // L'autre, rond et bleu, est surnommé la boulette.
Quel oiseau est le logo de Turkish Airlines ? | Une oie sauvage | Un faucon | Une hirondelle | Un cygne | Un albatros
Comment Airbnb a-t-il nommé son logo ? | Bélo | Homi | Nesto | Casa | Airo
D'où vient le nom Qantas ? | D'un sigle australien | D'un mot aborigène | D'une île | Du fondateur | D'un oiseau // Queensland and Northern Territory Aerial Services.
Que vendait la famille fondatrice de Shell avant le pétrole ? | Des coquillages | Des parapluies | Du thé | Des tapis | Des bateaux
== voyage 3 Lufthansa
{Détail Lufthansa}À quel logo appartient ce détail agrandi ? | Lufthansa | Iberia | Emirates | Turkish Airlines | Wizz Air
{Lufthansa}De quel pays vient Lufthansa ? | Allemagne | Corée du Sud | Italie | Royaume-Uni | États-Unis
== voyage 3 KLM
{KLM}De quel pays vient KLM ? | Pays-Bas | Allemagne | Japon | Corée du Sud | Suisse
== voyage 3 Emirates
{Détail Emirates}À quel logo appartient ce détail agrandi ? | Emirates | Turkish Airlines | British Airways | Iberia | KLM
{Emirates}De quel pays vient Emirates ? | Émirats arabes unis | États-Unis | Italie | Royaume-Uni | Allemagne
== voyage 3 Qatar Airways
{Détail Qatar Airways}À quel logo appartient ce détail agrandi ? | Qatar Airways | Emirates | British Airways | KLM | American Airlines
{Qatar Airways}De quel pays vient Qatar Airways ? | Qatar | États-Unis | Pays-Bas | Canada | Espagne
== voyage 3 British Airways
{British Airways}De quel pays vient British Airways ? | Royaume-Uni | Suisse | Canada | Allemagne | Italie
Laquelle de ces marques est britannique ? | {British Airways} | {Emirates} | {Turkish Airlines} | {Japan Airlines} | {Lufthansa}
== voyage 3 Iberia
{Détail Iberia}À quel logo appartient ce détail agrandi ? | Iberia | Wizz Air | American Airlines | Japan Airlines | Turkish Airlines
{Iberia}De quel pays vient Iberia ? | Espagne | États-Unis | Chine | Allemagne | Royaume-Uni
== voyage 3 Turkish Airlines
{Détail Turkish Airlines}À quel logo appartient ce détail agrandi ? | Turkish Airlines | Qatar Airways | Wizz Air | KLM | Iberia
{Turkish Airlines}De quel pays vient Turkish Airlines ? | Turquie | Chine | Suède | États-Unis | Suisse
== voyage 3 American Airlines
{Détail American Airlines}À quel logo appartient ce détail agrandi ? | American Airlines | Iberia | Emirates | Wizz Air | Turkish Airlines
{American Airlines}De quel pays vient American Airlines ? | États-Unis | Chine | Italie | Pays-Bas | France
Laquelle de ces marques est américaine ? | {American Airlines} | {Turkish Airlines} | {British Airways} | {Japan Airlines} | {Iberia}
== voyage 3 Japan Airlines
{Détail Japan Airlines}À quel logo appartient ce détail agrandi ? | Japan Airlines | KLM | Wizz Air | American Airlines | Emirates
{Japan Airlines}De quel pays vient Japan Airlines ? | Japon | France | Espagne | Italie | Chine
== voyage 3 Singapore Airlines
{Singapore Airlines}À qui appartient ce logo ? | Singapore Airlines | Southwest Airlines | Air China | Air India | LOT // Pays d'origine : Singapour.
Quel logo correspond à Singapore Airlines ? | {Singapore Airlines} | {Air India} | {LOT} | {Aeroflot} | {Air China}
{Singapore Airlines}De quel pays vient Singapore Airlines ? | Singapour | Allemagne | Italie | France | États-Unis
{Singapore Airlines}Que propose surtout Singapore Airlines ? | Une compagnie aérienne | Un comparateur d'hôtels | Le courrier | De l'essence | Les transports de la région parisienne
== voyage 3 LOT
{LOT}À qui appartient ce logo ? | LOT | Aeroflot | Norwegian | Air India | Southwest Airlines // Pays d'origine : Pologne.
Quel logo correspond à LOT ? | {LOT} | {Air China} | {Aeroflot} | {Southwest Airlines} | {Air India}
{LOT}De quel pays vient LOT ? | Pologne | États-Unis | Chine | Italie | Royaume-Uni
{LOT}Que propose surtout LOT ? | Une compagnie aérienne | Des trains | Des séjours de vacances | De l'essence | Le courrier
== voyage 3 Norwegian
{Norwegian}À qui appartient ce logo ? | Norwegian | Southwest Airlines | Air India | Singapore Airlines | Aeroflot // Pays d'origine : Norvège.
Quel logo correspond à Norwegian ? | {Norwegian} | {Singapore Airlines} | {Aeroflot} | {Air India} | {LOT}
{Norwegian}De quel pays vient Norwegian ? | Norvège | Royaume-Uni | Chine | Italie | États-Unis
{Norwegian}Que propose surtout Norwegian ? | Une compagnie aérienne | Les transports de la région parisienne | Des hôtels | La livraison de colis | De l'essence
== voyage 3 Wizz Air
{Wizz Air}De quel pays vient Wizz Air ? | Hongrie | Danemark | Japon | Allemagne | Italie
== voyage 3 Air India
{Air India}À qui appartient ce logo ? | Air India | Aeroflot | Norwegian | Southwest Airlines | Singapore Airlines // Pays d'origine : Inde.
Quel logo correspond à Air India ? | {Air India} | {Norwegian} | {Southwest Airlines} | {LOT} | {Singapore Airlines}
{Air India}De quel pays vient Air India ? | Inde | France | Allemagne | Royaume-Uni | Belgique
{Air India}Que propose surtout Air India ? | Une compagnie aérienne | Le courrier | Des réservations d'hôtels | Des voitures avec chauffeur | De l'essence
== voyage 3 Air China
{Air China}À qui appartient ce logo ? | Air China | Singapore Airlines | Aeroflot | Norwegian | Southwest Airlines // Pays d'origine : Chine.
Quel logo correspond à Air China ? | {Air China} | {Southwest Airlines} | {Aeroflot} | {Air India} | {Singapore Airlines}
{Air China}De quel pays vient Air China ? | Chine | Japon | Danemark | Italie | France
{Air China}Que propose surtout Air China ? | Une compagnie aérienne | Des hôtels | De l'essence | Des voitures avec chauffeur | Le courrier
== voyage 3 Aeroflot
{Aeroflot}À qui appartient ce logo ? | Aeroflot | Singapore Airlines | Norwegian | Air China | Southwest Airlines // Pays d'origine : Russie.
Quel logo correspond à Aeroflot ? | {Aeroflot} | {Singapore Airlines} | {Air China} | {LOT} | {Southwest Airlines}
{Aeroflot}De quel pays vient Aeroflot ? | Russie | Suède | Allemagne | Japon | Italie
{Aeroflot}Que propose surtout Aeroflot ? | Une compagnie aérienne | Des séjours de vacances | Les transports de la région parisienne | De l'essence | Le courrier
== voyage 3 Southwest Airlines
{Southwest Airlines}À qui appartient ce logo ? | Southwest Airlines | Air India | Air China | Norwegian | Aeroflot // Pays d'origine : États-Unis.
Quel logo correspond à Southwest Airlines ? | {Southwest Airlines} | {Aeroflot} | {Air India} | {LOT} | {Singapore Airlines}
{Southwest Airlines}De quel pays vient Southwest Airlines ? | États-Unis | Royaume-Uni | Allemagne | Italie | Canada
{Southwest Airlines}Que propose surtout Southwest Airlines ? | Une compagnie aérienne | Des trains | Le courrier | Des logements entre particuliers | De l'essence
== voyage 3 Deutsche Bahn
{Détail Deutsche Bahn}À quel logo appartient ce détail agrandi ? | Deutsche Bahn | Métro de Londres | DPD | Trivago | SpaceX
{Deutsche Bahn}De quel pays vient Deutsche Bahn ? | Allemagne | France | États-Unis | Suisse | Chine
== voyage 3 Île-de-France Mobilités
{Détail Île-de-France Mobilités}À quel logo appartient ce détail agrandi ? | Île-de-France Mobilités | British Airways | Boeing | Trivago | Iberia
{Île-de-France Mobilités}De quel pays vient Île-de-France Mobilités ? | France | Suède | Japon | Royaume-Uni | Italie
== voyage 3 Métro de Londres
{Détail Métro de Londres}À quel logo appartient ce détail agrandi ? | Métro de Londres | Trivago | Île-de-France Mobilités | American Airlines | Turkish Airlines
== voyage 3 Trivago
{Détail Trivago}À quel logo appartient ce détail agrandi ? | Trivago | British Airways | SpaceX | Lufthansa | Japan Airlines
{Trivago}De quel pays vient Trivago ? | Allemagne | Danemark | Italie | Espagne | Suède
Laquelle de ces marques est allemande ? | {Trivago} | {Emirates} | {Turkish Airlines} | {Île-de-France Mobilités} | {SpaceX}
== voyage 3 Expedia
{Expedia}À qui appartient ce logo ? | Expedia | Air India | Aeroflot | LOT | Southwest Airlines // Pays d'origine : États-Unis.
Quel logo correspond à Expedia ? | {Expedia} | {Aeroflot} | {Bombardier} | {CNES} | {Air China}
{Expedia}De quel pays vient Expedia ? | États-Unis | Allemagne | France | Suisse | Chine
{Expedia}Que propose surtout Expedia ? | Des réservations de voyages | De l'essence | Le courrier | Des avions d'affaires | Des voitures avec chauffeur
== voyage 3 Hotels.com
{Hotels.com}À qui appartient ce logo ? | Hotels.com | Southwest Airlines | LOT | Air China | Marriott // Pays d'origine : États-Unis.
Quel logo correspond à Hotels.com ? | {Hotels.com} | {Norwegian} | {Singapore Airlines} | {Marriott} | {CNES}
{Hotels.com}De quel pays vient Hotels.com ? | États-Unis | Danemark | Chine | Canada | France
{Hotels.com}Que propose surtout Hotels.com ? | Des réservations d'hôtels | Des avions d'affaires | Les transports de la région parisienne | De l'essence | Le courrier
== voyage 3 Marriott
{Marriott}À qui appartient ce logo ? | Marriott | Air India | Southwest Airlines | Deutsche Post | Lyft // Pays d'origine : États-Unis.
Quel logo correspond à Marriott ? | {Marriott} | {Singapore Airlines} | {Bombardier} | {Air China} | {Southwest Airlines}
{Marriott}De quel pays vient Marriott ? | États-Unis | Danemark | Allemagne | Royaume-Uni | Pays-Bas
{Marriott}Que propose surtout Marriott ? | Des hôtels | De l'essence | Des voitures avec chauffeur | Le courrier | L'exploration spatiale
Laquelle de ces marques est américaine ? | {Marriott} | {Air China} | {Bombardier} | {Air India} | {LOT}
== voyage 3 Lyft
{Lyft}De quel pays vient Lyft ? | États-Unis | Canada | Suisse | Pays-Bas | Allemagne
{Lyft}Que propose surtout Lyft ? | Des voitures avec chauffeur | Des séjours de vacances | Des avions | De l'essence | La livraison de colis
== voyage 3 Boeing
{Détail Boeing}À quel logo appartient ce détail agrandi ? | Boeing | Métro de Londres | American Airlines | Wizz Air | British Airways
{Boeing}De quel pays vient Boeing ? | États-Unis | Canada | Belgique | Chine | Royaume-Uni
Laquelle de ces marques est américaine ? | {Boeing} | {Turkish Airlines} | {British Airways} | {Lufthansa} | {Trivago}
== voyage 3 Bombardier
{Bombardier}À qui appartient ce logo ? | Bombardier | Aral | Lyft | Air India | Hotels.com // Pays d'origine : Canada.
Quel logo correspond à Bombardier ? | {Bombardier} | {Deutsche Post} | {Norwegian} | {Southwest Airlines} | {Air India}
{Bombardier}De quel pays vient Bombardier ? | Canada | Belgique | Allemagne | Corée du Sud | Italie
{Bombardier}Que propose surtout Bombardier ? | Des avions d'affaires | Des trains | Des réservations de voyages | Le courrier | De l'essence
== voyage 3 Aral
{Aral}De quel pays vient Aral ? | Allemagne | Royaume-Uni | Japon | Suède | Belgique
{Aral}Que propose surtout Aral ? | De l'essence | Des voitures avec chauffeur | La livraison de colis | Une compagnie aérienne | Des réservations d'hôtels
== voyage 3 DPD
{Détail DPD}À quel logo appartient ce détail agrandi ? | DPD | Deutsche Bahn | Boeing | Emirates | KLM
== voyage 3 Deutsche Post
{Deutsche Post}À qui appartient ce logo ? | Deutsche Post | LOT | Aral | Expedia | Singapore Airlines // Pays d'origine : Allemagne.
Quel logo correspond à Deutsche Post ? | {Deutsche Post} | {Bombardier} | {Hotels.com} | {Air China} | {Southwest Airlines}
{Deutsche Post}De quel pays vient Deutsche Post ? | Allemagne | Suède | Japon | France | Danemark
{Deutsche Post}Que propose surtout Deutsche Post ? | Le courrier | Des trains | Une compagnie aérienne | Des avis de voyageurs | De l'essence
== voyage 3 SpaceX
{SpaceX}De quel pays vient SpaceX ? | États-Unis | Espagne | Danemark | Allemagne | Japon
== voyage 3 CNES
{CNES}À qui appartient ce logo ? | CNES | Lyft | Aeroflot | Air China | LOT // Pays d'origine : France.
Quel logo correspond à CNES ? | {CNES} | {Aeroflot} | {Southwest Airlines} | {Air India} | {Norwegian}
{CNES}De quel pays vient CNES ? | France | États-Unis | Italie | Allemagne | Espagne
{CNES}Que propose surtout CNES ? | L'exploration spatiale | Des réservations de voyages | Les transports de la région parisienne | De l'essence | La livraison de colis
Laquelle de ces marques est française ? | {CNES} | {Expedia} | {Marriott} | {Hotels.com} | {Norwegian}
== medias 1
Combien d'anneaux y a-t-il sur le logo olympique ? | 5 | 4 | 6 | 7 | 3
Quel animal est le logo du WWF ? | Un panda | Un ours polaire | Un tigre | Un gorille | Une baleine
Quel objet saute sur le I du logo Pixar ? | Une lampe | Un jouet | Une balle | Un crayon | Une horloge
Quel animal rugit au début des films MGM ? | Un lion | Un tigre | Un ours | Un dinosaure | Un loup
Que montre le logo Paramount ? | Une montagne | Une vague | Un château | Un globe | Une étoile filante
Que montre le célèbre logo des Rolling Stones ? | Une bouche qui tire la langue | Une guitare en feu | Une pierre qui roule | Un crâne | Un cœur percé
Quel animal est le logo de la Premier League ? | Un lion | Un aigle | Un coq | Un taureau | Un loup
De quelle couleur est la lettre du logo Netflix ? | Rouge | Bleue | Verte | Blanche | Jaune
Quel sport voit-on sur le logo de la NBA ? | Le basket | Le baseball | Le hockey | Le football américain | Le tennis
== medias 1 Netflix
{Netflix}À qui appartient ce logo ? | Netflix | Premier League | Formule 1 | ONU | UFC // Pays d'origine : États-Unis.
Quel logo correspond à Netflix ? | {Netflix} | {Formule 1} | {Paramount+} | {Premier League} | {Union européenne}
{Netflix}Que propose surtout Netflix ? | Des films et séries | Un journal | Un championnat de football | Un catalogue de disques | La météo
== medias 1 L'Équipe
{L'Équipe}Que propose surtout L'Équipe ? | De l'actualité sportive | Des notes sur les films et jeux | Un catalogue de disques | La météo | La santé dans le monde
== medias 1 CNN
{CNN}Que propose surtout CNN ? | De l'information en continu | La santé dans le monde | Une base de données du cinéma | Un championnat de football | La météo
== medias 1 WWE
{WWE}À qui appartient ce logo ? | WWE | DC Comics | L'Équipe | Union européenne | Netflix // Pays d'origine : États-Unis.
Quel logo correspond à WWE ? | {WWE} | {Premier League} | {DC Comics} | {NBA} | {Formule 1}
{WWE}Que propose surtout WWE ? | Des combats de catch | Des articles et des tests | Une chaîne de télévision | La santé dans le monde | Un catalogue de disques
== medias 1 NBA
{NBA}À qui appartient ce logo ? | NBA | L'Équipe | FIFA | Netflix | Premier League // Pays d'origine : États-Unis.
Quel logo correspond à NBA ? | {NBA} | {DC Comics} | {Formule 1} | {ONU} | {Netflix}
{NBA}Que propose surtout NBA ? | Un championnat de basket | Suivre la musique qu'on écoute | Une chaîne de télévision | Des super-héros | La météo
== medias 1 Formule 1
{Formule 1}À qui appartient ce logo ? | Formule 1 | FIFA | Premier League | Netflix | WWE
Quel logo correspond à Formule 1 ? | {Formule 1} | {NBA} | {Union européenne} | {DC Comics} | {Netflix}
{Formule 1}Que propose surtout Formule 1 ? | Des courses automobiles | Des films d'auteur | Un festival de musique électro | Un journal | Des radios publiques
== medias 1 UFC
{UFC}Que propose surtout UFC ? | Des combats de MMA | Des super-héros | Un magazine d'actualité | Des documentaires animaliers | Un festival de musique électro
== medias 1 Premier League
{Premier League}À qui appartient ce logo ? | Premier League | WWE | Union européenne | L'Équipe | FIFA
Quel logo correspond à Premier League ? | {Premier League} | {DC Comics} | {Union européenne} | {NBA} | {ONU}
{Premier League}Que propose surtout Premier League ? | Un championnat de football | Suivre la musique qu'on écoute | Des films et séries | Des radios publiques | Un journal
== medias 1 FIFA
{FIFA}Que propose surtout FIFA ? | La Coupe du monde de football | Des documentaires animaliers | Des conférences | Suivre la musique qu'on écoute | Des radios publiques
== medias 1 DC Comics
{DC Comics}À qui appartient ce logo ? | DC Comics | ONU | WWE | CNN | L'Équipe // Pays d'origine : États-Unis.
Quel logo correspond à DC Comics ? | {DC Comics} | {Formule 1} | {Premier League} | {Netflix} | {NBA}
{DC Comics}Que propose surtout DC Comics ? | Des super-héros | Des animés japonais | Des articles et des tests | Suivre la musique qu'on écoute | Des courses automobiles
== medias 1 Union européenne
{Union européenne}À qui appartient ce logo ? | Union européenne | ONU | FIFA | DC Comics | L'Équipe
Quel logo correspond à Union européenne ? | {Union européenne} | {ONU} | {Star Trek} | {Netflix} | {DC Comics}
== medias 1 ONU
{ONU}À qui appartient ce logo ? | ONU | Union européenne | FIFA | Premier League | UFC
Quel logo correspond à ONU ? | {ONU} | {Union européenne} | {Formule 1} | {DC Comics} | {Premier League}
== medias 2
Quel animal est le logo de la chaîne NBC ? | Un paon | Un perroquet | Un papillon | Un toucan | Un caméléon
Combien d'étoiles a le drapeau de l'Union européenne ? | 12 | 10 | 15 | 27 | 28 // Un symbole d'unité : ce n'est pas le nombre de pays.
Quelles branches entourent le globe du logo de l'ONU ? | Des branches d'olivier | Des épis de blé | Des branches de laurier | Des palmes | Des branches de chêne
Quel joueur a inspiré la silhouette du logo NBA ? | Jerry West | Michael Jordan | Bill Russell | Larry Bird | Wilt Chamberlain
Sur quoi est assis l'enfant du logo DreamWorks ? | Un croissant de lune | Un nuage | Une étoile | Un dragon | Un ballon
Que tient la femme du logo Columbia Pictures ? | Une torche | Une épée | Une balance | Une couronne | Un livre
Que montre le logo de la chaîne CBS ? | Un œil | Une oreille | Un globe | Une antenne | Une bouche
De quel fruit pourri un célèbre site de critiques tire-t-il son nom ? | La tomate | La pomme | La banane | L'orange | La fraise
== medias 2 Netflix
{Détail Netflix}À quel logo appartient ce détail agrandi ? | Netflix | CNN | L'Équipe | UFC | FIFA
{Netflix}De quel pays vient Netflix ? | États-Unis | France | Pays-Bas | Italie | Allemagne
Laquelle de ces marques est américaine ? | {Netflix} | {Tomorrowland} | {Radio France} | {Channel 4} | {Last.fm}
== medias 2 Paramount+
{Paramount+}À qui appartient ce logo ? | Paramount+ | HBO | OMS | Radio France | Netflix // Pays d'origine : États-Unis.
Quel logo correspond à Paramount+ ? | {Paramount+} | {Tomorrowland} | {Radio France} | {Crunchyroll} | {Star Trek}
{Paramount+}Que propose surtout Paramount+ ? | Des films et séries | Des courses automobiles | De l'information en continu | Un festival de musique électro | Des radios publiques
== medias 2 Crunchyroll
{Crunchyroll}À qui appartient ce logo ? | Crunchyroll | Radio France | Star Trek | NHL | IMDb // Pays d'origine : États-Unis.
Quel logo correspond à Crunchyroll ? | {Crunchyroll} | {Paramount+} | {NBC} | {Rotten Tomatoes} | {Tomorrowland}
{Crunchyroll}Que propose surtout Crunchyroll ? | Des animés japonais | Un festival de musique électro | Des combats de catch | Des articles et des tests | Des super-héros
== medias 2 HBO
{HBO}Que propose surtout HBO ? | Des films et séries | De l'information en continu | Un championnat de baseball | Un catalogue de disques | La météo
== medias 2 DAZN
{DAZN}Que propose surtout DAZN ? | Du sport en direct | Des documentaires animaliers | Des articles et des tests | La santé dans le monde | Un catalogue de disques
== medias 2 Radio France
{Radio France}À qui appartient ce logo ? | Radio France | OMS | HBO | Star Trek | NBC // Pays d'origine : France.
Quel logo correspond à Radio France ? | {Radio France} | {MLB} | {Star Trek} | {Rotten Tomatoes} | {Crunchyroll}
{Radio France}Que propose surtout Radio France ? | Des radios publiques | La santé dans le monde | Un magazine d'actualité | Des avis sur les films | Un championnat de basket
== medias 2 L'Équipe
{L'Équipe}De quel pays vient L'Équipe ? | France | Chine | Danemark | Royaume-Uni | Allemagne
== medias 2 CNN
{CNN}De quel pays vient CNN ? | États-Unis | Belgique | France | Italie | Royaume-Uni
== medias 2 NBC
{NBC}À qui appartient ce logo ? | NBC | Rotten Tomatoes | Star Trek | Paramount+ | OMS // Pays d'origine : États-Unis.
Quel logo correspond à NBC ? | {NBC} | {Tomorrowland} | {Star Trek} | {ProSieben} | {Rotten Tomatoes}
{NBC}Que propose surtout NBC ? | Une chaîne de télévision | Des conférences | Des courses automobiles | Des super-héros | Un festival de musique électro
== medias 2 WWE
{Détail WWE}À quel logo appartient ce détail agrandi ? | WWE | DC Comics | Netflix | Union européenne | L'Équipe
{WWE}De quel pays vient WWE ? | États-Unis | Chine | France | Royaume-Uni | Pays-Bas
== medias 2 NBA
{Détail NBA}À quel logo appartient ce détail agrandi ? | NBA | Netflix | DC Comics | Formule 1 | CNN
{NBA}De quel pays vient NBA ? | États-Unis | Royaume-Uni | Chine | Italie | Japon
Laquelle de ces marques est américaine ? | {NBA} | {Tomorrowland} | {Radio France} | {Channel 4} | {ProSieben}
== medias 2 NHL
{NHL}Que propose surtout NHL ? | Un championnat de hockey sur glace | La météo | Suivre la musique qu'on écoute | Une base de données du cinéma | Un magazine d'actualité
== medias 2 MLB
{MLB}À qui appartient ce logo ? | MLB | Crunchyroll | Radio France | HBO | TED
Quel logo correspond à MLB ? | {MLB} | {Star Trek} | {Rotten Tomatoes} | {Radio France} | {OMS}
{MLB}Que propose surtout MLB ? | Un championnat de baseball | Des animés japonais | La météo | Un journal | Suivre la musique qu'on écoute
== medias 2 UFC
{UFC}De quel pays vient UFC ? | États-Unis | France | Italie | Canada | Pays-Bas
== medias 2 Premier League
{Détail Premier League}À quel logo appartient ce détail agrandi ? | Premier League | Union européenne | WWE | NBA | UFC
== medias 2 Star Trek
{Star Trek}À qui appartient ce logo ? | Star Trek | Radio France | Paramount+ | TED | Tomorrowland
Quel logo correspond à Star Trek ? | {Star Trek} | {OMS} | {ONU} | {MLB} | {NBC}
== medias 2 DC Comics
{Détail DC Comics}À quel logo appartient ce détail agrandi ? | DC Comics | UFC | Formule 1 | FIFA | ONU
{DC Comics}De quel pays vient DC Comics ? | États-Unis | Canada | France | Espagne | Belgique
Laquelle de ces marques est américaine ? | {DC Comics} | {Tomorrowland} | {Radio France} | {Das Erste} | {Last.fm}
== medias 2 TED
{TED}Que propose surtout TED ? | Des conférences | Un championnat de hockey sur glace | La météo | Des animés japonais | Un festival de musique électro
== medias 2 Rotten Tomatoes
{Rotten Tomatoes}À qui appartient ce logo ? | Rotten Tomatoes | NBC | Star Trek | HBO | Paramount+ // Pays d'origine : États-Unis.
Quel logo correspond à Rotten Tomatoes ? | {Rotten Tomatoes} | {Crunchyroll} | {MLB} | {NBC} | {Tomorrowland}
{Rotten Tomatoes}Que propose surtout Rotten Tomatoes ? | Des avis sur les films | Un magazine d'actualité | Un championnat de hockey sur glace | La météo | Des super-héros
== medias 2 IMDb
{IMDb}Que propose surtout IMDb ? | Une base de données du cinéma | De l'information en continu | Des super-héros | La santé dans le monde | Des courses automobiles
== medias 2 Tomorrowland
{Tomorrowland}À qui appartient ce logo ? | Tomorrowland | Crunchyroll | Rotten Tomatoes | DAZN | NHL // Pays d'origine : Belgique.
Quel logo correspond à Tomorrowland ? | {Tomorrowland} | {Rotten Tomatoes} | {MLB} | {Star Trek} | {Paramount+}
{Tomorrowland}Que propose surtout Tomorrowland ? | Un festival de musique électro | Un championnat de hockey sur glace | De l'information en continu | Des notes sur les films et jeux | La météo
== medias 2 ONU
{Détail ONU}À quel logo appartient ce détail agrandi ? | ONU | Union européenne | Netflix | UFC | NBA
== medias 2 OMS
{OMS}À qui appartient ce logo ? | OMS | Rotten Tomatoes | MLB | Star Trek | Tomorrowland
Quel logo correspond à OMS ? | {OMS} | {NBC} | {Star Trek} | {Rotten Tomatoes} | {Crunchyroll}
{OMS}Que propose surtout OMS ? | La santé dans le monde | Des courses automobiles | La météo | Des films d'auteur | Des articles et des tests
== medias 3
Quel chiffre se cachait en blanc dans l'ancien logo de la Formule 1 ? | 1 | 0 | 7 | 3 | 8
Combien de plumes a le paon de NBC aujourd'hui ? | 6 | 5 | 7 | 8 | 11
Sur le logo de l'OMS, à quel dieu grec appartient le bâton au serpent ? | Asclépios | Zeus | Poséidon | Dionysos | Arès // C'est le dieu de la médecine.
Qui a dessiné la bouche des Rolling Stones ? | John Pasche | Andy Warhol | Mick Jagger | Peter Blake | Banksy
Comment s'appelait le premier panda qui a inspiré le WWF ? | Chi-Chi | Ling-Ling | Yuan Meng | Bao Bao | Po
Comment s'appelle la petite lampe de Pixar ? | Luxo Jr. | Lumi | Sparky | Wattson | Lampy
== medias 3 Paramount+
{Détail Paramount+}À quel logo appartient ce détail agrandi ? | Paramount+ | HBO | Crunchyroll | NBC | OMS
{Paramount+}De quel pays vient Paramount+ ? | États-Unis | Belgique | Pays-Bas | Italie | Royaume-Uni
== medias 3 Crunchyroll
{Détail Crunchyroll}À quel logo appartient ce détail agrandi ? | Crunchyroll | MLB | Star Trek | TED | Rotten Tomatoes
{Crunchyroll}De quel pays vient Crunchyroll ? | États-Unis | Espagne | Pays-Bas | Royaume-Uni | France
Laquelle de ces marques est américaine ? | {Crunchyroll} | {Radio France} | {Tomorrowland} | {ProSieben} | {Last.fm}
== medias 3 HBO
{HBO}De quel pays vient HBO ? | États-Unis | Belgique | Corée du Sud | France | Danemark
== medias 3 Radio France
{Détail Radio France}À quel logo appartient ce détail agrandi ? | Radio France | MLB | TED | NHL | HBO
{Radio France}De quel pays vient Radio France ? | France | Belgique | Chine | Italie | Japon
Laquelle de ces marques est française ? | {Radio France} | {Crunchyroll} | {NBC} | {Tomorrowland} | {Paramount+}
== medias 3 NBC
{Détail NBC}À quel logo appartient ce détail agrandi ? | NBC | Paramount+ | NHL | DAZN | CBS
{NBC}De quel pays vient NBC ? | États-Unis | Royaume-Uni | Pays-Bas | Canada | Allemagne
== medias 3 CBS
{CBS}À qui appartient ce logo ? | CBS | ProSieben | Das Erste | Channel 4 | Metacritic // Pays d'origine : États-Unis.
Quel logo correspond à CBS ? | {CBS} | {ProSieben} | {Channel 4} | {Das Erste} | {Last.fm}
{CBS}De quel pays vient CBS ? | États-Unis | France | Belgique | Italie | Suède
{CBS}Que propose surtout CBS ? | Une chaîne de télévision | Suivre la musique qu'on écoute | Des super-héros | Des combats de catch | La santé dans le monde
Laquelle de ces marques est américaine ? | {CBS} | {Channel 4} | {Das Erste} | {ProSieben} | {Last.fm}
== medias 3 Das Erste
{Das Erste}À qui appartient ce logo ? | Das Erste | CBS | Channel 4 | ProSieben | Discogs // Pays d'origine : Allemagne.
Quel logo correspond à Das Erste ? | {Das Erste} | {ProSieben} | {CBS} | {Channel 4} | {Discogs}
{Das Erste}De quel pays vient Das Erste ? | Allemagne | Pays-Bas | Suède | Suisse | Italie
{Das Erste}Que propose surtout Das Erste ? | Une chaîne de télévision | Des combats de catch | Suivre la musique qu'on écoute | Des conférences | La santé dans le monde
== medias 3 ProSieben
{ProSieben}À qui appartient ce logo ? | ProSieben | Channel 4 | Das Erste | CBS | The Guardian // Pays d'origine : Allemagne.
Quel logo correspond à ProSieben ? | {ProSieben} | {Channel 4} | {CBS} | {Das Erste} | {Animal Planet}
{ProSieben}De quel pays vient ProSieben ? | Allemagne | États-Unis | Royaume-Uni | Chine | Italie
{ProSieben}Que propose surtout ProSieben ? | Une chaîne de télévision | Un festival de musique électro | Des conférences | Un journal | Un championnat de football
Laquelle de ces marques est allemande ? | {ProSieben} | {Channel 4} | {CBS} | {Discogs} | {Animal Planet}
== medias 3 Channel 4
{Channel 4}À qui appartient ce logo ? | Channel 4 | Das Erste | CBS | ProSieben | The Guardian // Pays d'origine : Royaume-Uni.
Quel logo correspond à Channel 4 ? | {Channel 4} | {ProSieben} | {CBS} | {Das Erste} | {Discogs}
{Channel 4}De quel pays vient Channel 4 ? | Royaume-Uni | Belgique | Italie | Japon | Allemagne
{Channel 4}Que propose surtout Channel 4 ? | Une chaîne de télévision | Du sport en direct | De l'information en continu | La santé dans le monde | Un catalogue de disques
Laquelle de ces marques est britannique ? | {Channel 4} | {ProSieben} | {Das Erste} | {CBS} | {Discogs}
== medias 3 Animal Planet
{Animal Planet}À qui appartient ce logo ? | Animal Planet | CBS | Der Spiegel | BuzzFeed | Last.fm // Pays d'origine : États-Unis.
Quel logo correspond à Animal Planet ? | {Animal Planet} | {Das Erste} | {Mubi} | {Last.fm} | {BuzzFeed}
{Animal Planet}De quel pays vient Animal Planet ? | États-Unis | Royaume-Uni | Suède | Espagne | Canada
{Animal Planet}Que propose surtout Animal Planet ? | Des documentaires animaliers | Suivre la musique qu'on écoute | La santé dans le monde | La météo | Des combats de MMA
Laquelle de ces marques est américaine ? | {Animal Planet} | {Channel 4} | {Last.fm} | {Das Erste} | {ProSieben}
== medias 3 New York Times
{New York Times}À qui appartient ce logo ? | New York Times | The Guardian | Animal Planet | Mubi | Last.fm // Pays d'origine : États-Unis.
Quel logo correspond à New York Times ? | {New York Times} | {ProSieben} | {Das Erste} | {Metacritic} | {Discogs}
{New York Times}De quel pays vient New York Times ? | États-Unis | Italie | Danemark | France | Suisse
{New York Times}Que propose surtout New York Times ? | Un journal | Des documentaires animaliers | Un championnat de basket | Un catalogue de disques | Des radios publiques
== medias 3 The Guardian
{The Guardian}De quel pays vient The Guardian ? | Royaume-Uni | Espagne | Chine | Pays-Bas | Allemagne
{The Guardian}Que propose surtout The Guardian ? | Un journal | Des films d'auteur | Des radios publiques | Des super-héros | Des courses automobiles
== medias 3 Der Spiegel
{Der Spiegel}De quel pays vient Der Spiegel ? | Allemagne | Espagne | Danemark | Suède | Chine
{Der Spiegel}Que propose surtout Der Spiegel ? | Un magazine d'actualité | Des combats de MMA | Des avis sur les films | Un festival de musique électro | Des conférences
== medias 3 MLB
{Détail MLB}À quel logo appartient ce détail agrandi ? | MLB | NHL | HBO | Paramount+ | TED
== medias 3 Star Trek
{Détail Star Trek}À quel logo appartient ce détail agrandi ? | Star Trek | IMDb | Crunchyroll | Paramount+ | Union européenne
== medias 3 TED
{TED}De quel pays vient TED ? | États-Unis | Suisse | Japon | Suède | Danemark
== medias 3 Rotten Tomatoes
{Détail Rotten Tomatoes}À quel logo appartient ce détail agrandi ? | Rotten Tomatoes | OMS | DAZN | Tomorrowland | NBC
{Rotten Tomatoes}De quel pays vient Rotten Tomatoes ? | États-Unis | Italie | Allemagne | Canada | Pays-Bas
Laquelle de ces marques est américaine ? | {Rotten Tomatoes} | {Radio France} | {Tomorrowland} | {Das Erste} | {Last.fm}
== medias 3 Metacritic
{Metacritic}À qui appartient ce logo ? | Metacritic | Der Spiegel | The Guardian | AccuWeather | Mubi // Pays d'origine : États-Unis.
Quel logo correspond à Metacritic ? | {Metacritic} | {Channel 4} | {Animal Planet} | {Das Erste} | {BuzzFeed}
{Metacritic}De quel pays vient Metacritic ? | États-Unis | Chine | Royaume-Uni | Italie | Japon
{Metacritic}Que propose surtout Metacritic ? | Des notes sur les films et jeux | Un festival de musique électro | Un championnat de football | La météo | Des articles et des tests
Laquelle de ces marques est américaine ? | {Metacritic} | {ProSieben} | {Das Erste} | {Last.fm} | {Channel 4}
== medias 3 Mubi
{Mubi}À qui appartient ce logo ? | Mubi | CBS | BuzzFeed | Discogs | Der Spiegel
Quel logo correspond à Mubi ? | {Mubi} | {Channel 4} | {New York Times} | {Last.fm} | {Animal Planet}
{Mubi}Que propose surtout Mubi ? | Des films d'auteur | La météo | Des conférences | Un championnat de hockey sur glace | De l'information en continu
== medias 3 IMDb
{IMDb}De quel pays vient IMDb ? | États-Unis | Allemagne | Royaume-Uni | Japon | Corée du Sud
== medias 3 Last.fm
{Last.fm}À qui appartient ce logo ? | Last.fm | ProSieben | Mubi | Metacritic | Das Erste // Pays d'origine : Royaume-Uni.
Quel logo correspond à Last.fm ? | {Last.fm} | {Channel 4} | {New York Times} | {Animal Planet} | {Mubi}
{Last.fm}De quel pays vient Last.fm ? | Royaume-Uni | Canada | Italie | Danemark | États-Unis
{Last.fm}Que propose surtout Last.fm ? | Suivre la musique qu'on écoute | Des documentaires animaliers | Des super-héros | Un journal | Des conférences
== medias 3 Discogs
{Discogs}À qui appartient ce logo ? | Discogs | AccuWeather | Last.fm | New York Times | CBS // Pays d'origine : États-Unis.
Quel logo correspond à Discogs ? | {Discogs} | {Last.fm} | {Das Erste} | {Channel 4} | {Animal Planet}
{Discogs}De quel pays vient Discogs ? | États-Unis | France | Pays-Bas | Italie | Danemark
{Discogs}Que propose surtout Discogs ? | Un catalogue de disques | Un championnat de hockey sur glace | Des avis sur les films | La santé dans le monde | Des radios publiques
Laquelle de ces marques est américaine ? | {Discogs} | {Das Erste} | {Channel 4} | {ProSieben} | {Last.fm}
== medias 3 AccuWeather
{AccuWeather}À qui appartient ce logo ? | AccuWeather | New York Times | The Guardian | Mubi | CBS // Pays d'origine : États-Unis.
Quel logo correspond à AccuWeather ? | {AccuWeather} | {Last.fm} | {New York Times} | {ProSieben} | {Mubi}
{AccuWeather}De quel pays vient AccuWeather ? | États-Unis | Belgique | Allemagne | Espagne | Italie
{AccuWeather}Que propose surtout AccuWeather ? | La météo | Un festival de musique électro | Une chaîne de télévision | Des courses automobiles | Des conférences
Laquelle de ces marques est américaine ? | {AccuWeather} | {Channel 4} | {Das Erste} | {Last.fm} | {ProSieben}
== medias 3 BuzzFeed
{BuzzFeed}À qui appartient ce logo ? | BuzzFeed | Metacritic | New York Times | Der Spiegel | The Guardian // Pays d'origine : États-Unis.
Quel logo correspond à BuzzFeed ? | {BuzzFeed} | {Animal Planet} | {New York Times} | {Metacritic} | {CBS}
{BuzzFeed}De quel pays vient BuzzFeed ? | États-Unis | France | Corée du Sud | Allemagne | Pays-Bas
{BuzzFeed}Que propose surtout BuzzFeed ? | Des articles et des tests | Des super-héros | Une base de données du cinéma | La Coupe du monde de football | Des radios publiques
== medias 3 Tomorrowland
{Détail Tomorrowland}À quel logo appartient ce détail agrandi ? | Tomorrowland | IMDb | TED | Radio France | Paramount+
{Tomorrowland}De quel pays vient Tomorrowland ? | Belgique | Canada | Italie | Royaume-Uni | Suisse
== medias 3 OMS
{Détail OMS}À quel logo appartient ce détail agrandi ? | OMS | Paramount+ | DAZN | HBO | Tomorrowland
== banque 1
Combien de cercles forment le logo Mastercard ? | 2 | 3 | 1 | 4 | 5
Quel animal est le symbole de la Caisse d'Épargne ? | Un écureuil | Un hamster | Un castor | Un lapin | Une fourmi
Quelle est la couleur du logo SFR ? | Rouge | Bleu | Vert | Jaune | Violet
Quelles sont les deux couleurs du logo Société Générale ? | Rouge et noir | Bleu et blanc | Vert et noir | Jaune et rouge | Orange et gris
Quelle forme a le logo Orange ? | Un carré | Un cercle | Un fruit | Un triangle | Une étoile
Quelle lettre est au centre du logo Bitcoin ? | B | C | T | E | X
Quel animal est l'emblème du Dogecoin ? | Un chien | Un chat | Un singe | Un taureau | Un renard
== banque 1 Visa
{Visa}Que propose surtout Visa ? | Des cartes bancaires | L'hébergement de sites web | Le téléphone et internet | Des documentaires animaliers | Partager des images
== banque 1 Mastercard
{Mastercard}À qui appartient ce logo ? | Mastercard | American Express | Visa | Orange | Bitcoin // Pays d'origine : États-Unis.
Quel logo correspond à Mastercard ? | {Mastercard} | {Orange} | {PayPal} | {Bitcoin} | {HSBC}
{Mastercard}Que propose surtout Mastercard ? | Des cartes bancaires | Le téléphone et internet | L'hébergement de sites web | La Coupe du monde de football | Des réunions en ligne
== banque 1 American Express
{American Express}Que propose surtout American Express ? | Des cartes bancaires | L'hébergement de sites web | Le téléphone et internet | De l'actualité des jeux vidéo | Une boisson énergisante
== banque 1 PayPal
{PayPal}À qui appartient ce logo ? | PayPal | Bitcoin | American Express | Visa | Mastercard // Pays d'origine : États-Unis.
Quel logo correspond à PayPal ? | {PayPal} | {Mastercard} | {Orange} | {Bitcoin} | {HSBC}
{PayPal}Que propose surtout PayPal ? | Le paiement en ligne | L'hébergement de sites web | Le téléphone et internet | Des vêtements de montagne | Des blogs
== banque 1 Bitcoin
{Bitcoin}À qui appartient ce logo ? | Bitcoin | American Express | Visa | Orange | Dogecoin
Quel logo correspond à Bitcoin ? | {Bitcoin} | {PayPal} | {Orange} | {Dogecoin} | {Ethereum}
{Bitcoin}Que propose surtout Bitcoin ? | Une cryptomonnaie | Le téléphone et internet | L'hébergement de sites web | Des articles et des tests | Un guide des jeux de société
== banque 1 Orange
{Orange}À qui appartient ce logo ? | Orange | Visa | American Express | PayPal | Movistar // Pays d'origine : France.
Quel logo correspond à Orange ? | {Orange} | {Bitcoin} | {Deutsche Telekom} | {PayPal} | {Vodafone}
{Orange}Que propose surtout Orange ? | Le téléphone et internet | Des terminaux de paiement | L'hébergement de sites web | Des radios publiques | Des GPS
== banque 2
Quel oiseau est le logo de Barclays ? | Un aigle | Un corbeau | Un faucon | Un cygne | Une colombe
Quel soldat est représenté sur les cartes American Express ? | Un centurion romain | Un samouraï | Un chevalier | Un Viking | Un mousquetaire
Quel animal est le logo de la banque ING ? | Un lion | Un taureau | Un aigle | Un cheval | Un ours
Quel signe de ponctuation a inspiré le logo Vodafone ? | Un guillemet | Une virgule | Un point | Un accent | Une parenthèse // Pour évoquer la conversation.
Quelle est la couleur fétiche de Deutsche Telekom ? | Le magenta | Le bleu | Le vert | Le jaune | Le turquoise
Quel objet est le logo de l'application Robinhood ? | Une plume | Un arc | Une flèche | Un chapeau | Une bourse
Que désigne O2 en chimie ? | L'oxygène | L'eau | L'ozone | L'hydrogène | L'azote
== banque 2 Visa
{Visa}De quel pays vient Visa ? | États-Unis | Italie | Royaume-Uni | Espagne | Allemagne
== banque 2 Mastercard
{Mastercard}De quel pays vient Mastercard ? | États-Unis | Italie | Pays-Bas | Royaume-Uni | Canada
== banque 2 American Express
{American Express}De quel pays vient American Express ? | États-Unis | Allemagne | Royaume-Uni | Belgique | France
== banque 2 PayPal
{Détail PayPal}À quel logo appartient ce détail agrandi ? | PayPal | Orange | Visa | American Express | Bitcoin
{PayPal}De quel pays vient PayPal ? | États-Unis | France | Allemagne | Chine | Suède
Laquelle de ces marques est américaine ? | {PayPal} | {Orange} | {Vodafone} | {Movistar} | {Revolut}
== banque 2 Revolut
{Revolut}À qui appartient ce logo ? | Revolut | N26 | Ethereum | Dogecoin | Movistar // Pays d'origine : Royaume-Uni.
Quel logo correspond à Revolut ? | {Revolut} | {Vodafone} | {Barclays} | {HSBC} | {Western Union}
{Revolut}Que propose surtout Revolut ? | Une banque sur téléphone | L'hébergement de sites web | Une messagerie d'équipe | Un magazine d'actualité | Des jeux indépendants
== banque 2 N26
{N26}Que propose surtout N26 ? | Une banque sur téléphone | L'hébergement de sites web | Des combats de catch | Un comparateur d'hôtels | Une chasse au trésor avec GPS
== banque 2 Lydia
{Lydia}À qui appartient ce logo ? | Lydia | Dogecoin | HSBC | Vodafone | Deutsche Telekom // Pays d'origine : France.
Quel logo correspond à Lydia ? | {Lydia} | {Revolut} | {HSBC} | {Movistar} | {Deutsche Bank}
{Lydia}Que propose surtout Lydia ? | Se rembourser entre amis | Le téléphone et internet | L'hébergement de sites web | Des avions d'affaires | Une base de données du cinéma
== banque 2 Western Union
{Western Union}À qui appartient ce logo ? | Western Union | Deutsche Telekom | N26 | Lydia | Vodafone // Pays d'origine : États-Unis.
Quel logo correspond à Western Union ? | {Western Union} | {Dogecoin} | {Ethereum} | {Deutsche Bank} | {HSBC}
{Western Union}Que propose surtout Western Union ? | Les transferts d'argent | L'hébergement de sites web | Le téléphone et internet | De la mode | Des machines à café
== banque 2 HSBC
{HSBC}À qui appartient ce logo ? | HSBC | Barclays | Deutsche Bank | Deutsche Telekom | Chase // Pays d'origine : Royaume-Uni.
Quel logo correspond à HSBC ? | {HSBC} | {Deutsche Bank} | {Barclays} | {Bank of America} | {Revolut}
{HSBC}Que propose surtout HSBC ? | Une banque | Le téléphone et internet | L'hébergement de sites web | Des super-héros | De l'essence
== banque 2 Barclays
{Barclays}À qui appartient ce logo ? | Barclays | Deutsche Bank | HSBC | Dogecoin | Vodafone // Pays d'origine : Royaume-Uni.
Quel logo correspond à Barclays ? | {Barclays} | {Deutsche Bank} | {HSBC} | {Vodafone} | {Deutsche Telekom}
{Barclays}Que propose surtout Barclays ? | Une banque | Le téléphone et internet | L'hébergement de sites web | Des enchères en ligne | Des casques et platines vinyle
== banque 2 Deutsche Bank
{Deutsche Bank}À qui appartient ce logo ? | Deutsche Bank | HSBC | Barclays | Lydia | Ethereum // Pays d'origine : Allemagne.
Quel logo correspond à Deutsche Bank ? | {Deutsche Bank} | {HSBC} | {Barclays} | {Revolut} | {Bank of America}
{Deutsche Bank}Que propose surtout Deutsche Bank ? | Une banque | L'hébergement de sites web | Le téléphone et internet | Une boutique d'applications | Des rencontres
== banque 2 Bitcoin
{Détail Bitcoin}À quel logo appartient ce détail agrandi ? | Bitcoin | American Express | PayPal | Mastercard | Visa
== banque 2 Ethereum
{Ethereum}À qui appartient ce logo ? | Ethereum | Dogecoin | HSBC | Movistar | Revolut
Quel logo correspond à Ethereum ? | {Ethereum} | {Dogecoin} | {Movistar} | {Deutsche Bank} | {Revolut}
{Ethereum}Que propose surtout Ethereum ? | Une cryptomonnaie | Le téléphone et internet | L'hébergement de sites web | Des logiciels de création | Des cartes et itinéraires
== banque 2 Dogecoin
{Dogecoin}À qui appartient ce logo ? | Dogecoin | Ethereum | N26 | Bitcoin | Barclays
Quel logo correspond à Dogecoin ? | {Dogecoin} | {Ethereum} | {Movistar} | {Deutsche Telekom} | {Revolut}
{Dogecoin}Que propose surtout Dogecoin ? | Une cryptomonnaie | L'hébergement de sites web | Le téléphone et internet | Des blogs | De l'information en continu
== banque 2 Orange
{Détail Orange}À quel logo appartient ce détail agrandi ? | Orange | PayPal | Movistar | Mastercard | Bitcoin
{Orange}De quel pays vient Orange ? | France | Royaume-Uni | Pays-Bas | Allemagne | Espagne
== banque 2 Vodafone
{Vodafone}À qui appartient ce logo ? | Vodafone | O2 | Deutsche Telekom | Movistar | Dogecoin // Pays d'origine : Royaume-Uni.
Quel logo correspond à Vodafone ? | {Vodafone} | {Deutsche Telekom} | {Movistar} | {Deutsche Bank} | {Orange}
{Vodafone}Que propose surtout Vodafone ? | Le téléphone et internet | Le paiement en plusieurs fois | L'hébergement de sites web | Des tracteurs | Des scooters
== banque 2 O2
{O2}Que propose surtout O2 ? | Le téléphone et internet | Acheter des cryptomonnaies | L'hébergement de sites web | Un outil pour créer sa boutique en ligne | Un catalogue de disques
== banque 2 Deutsche Telekom
{Deutsche Telekom}À qui appartient ce logo ? | Deutsche Telekom | Vodafone | Movistar | O2 | Barclays // Pays d'origine : Allemagne.
Quel logo correspond à Deutsche Telekom ? | {Deutsche Telekom} | {Movistar} | {Vodafone} | {HSBC} | {Revolut}
{Deutsche Telekom}Que propose surtout Deutsche Telekom ? | Le téléphone et internet | Le paiement en plusieurs fois | L'hébergement de sites web | Des super-héros | Des sucettes
== banque 2 Movistar
{Movistar}À qui appartient ce logo ? | Movistar | Vodafone | O2 | Deutsche Telekom | Telenor // Pays d'origine : Espagne.
Quel logo correspond à Movistar ? | {Movistar} | {Vodafone} | {Deutsche Telekom} | {Dogecoin} | {AT&T}
{Movistar}Que propose surtout Movistar ? | Le téléphone et internet | Investir en bourse | L'hébergement de sites web | Des casques de réalité virtuelle | Des idées en images
== banque 3
À quel artiste doit-on l'étoile du logo CaixaBank ? | Joan Miró | Pablo Picasso | Antoni Gaudí | Salvador Dalí | Antoni Tàpies
En quoi se transforment les étoiles du logo BNP Paribas ? | En oiseaux | En feuilles | En pièces | En fleurs | En poissons
Quel animal est l'emblème de la banque Lloyds ? | Un cheval noir | Un lion doré | Un taureau rouge | Un cygne blanc | Un renard roux
Quelle race de chien est le Dogecoin ? | Un shiba | Un husky | Un labrador | Un carlin | Un corgi
Dans quel pays la marque Orange est-elle née ? | Au Royaume-Uni | En France | En Belgique | En Suisse | En Espagne // France Télécom l'a rachetée en 2000.
Que veut dire le premier mot de HSBC ? | Hongkong | Holland | Hamburg | Harvard | Henry // The Hongkong and Shanghai Banking Corporation.
== banque 3 Diners Club
{Diners Club}À qui appartient ce logo ? | Diners Club | CaixaBank | Nubank | Stripe | Square // Pays d'origine : États-Unis.
Quel logo correspond à Diners Club ? | {Diners Club} | {Nubank} | {OVHcloud} | {Sparkasse} | {MoneyGram}
{Diners Club}De quel pays vient Diners Club ? | États-Unis | Royaume-Uni | Allemagne | Italie | Chine
{Diners Club}Que propose surtout Diners Club ? | Des cartes bancaires | Le téléphone et internet | L'hébergement de sites web | Des ordinateurs et imprimantes | Des combats de MMA
Laquelle de ces marques est américaine ? | {Diners Club} | {Alipay} | {Nubank} | {Wise} | {Commerzbank}
== banque 3 Revolut
{Détail Revolut}À quel logo appartient ce détail agrandi ? | Revolut | N26 | Ethereum | HSBC | Western Union
{Revolut}De quel pays vient Revolut ? | Royaume-Uni | Danemark | Espagne | Allemagne | États-Unis
Laquelle de ces marques est britannique ? | {Revolut} | {Western Union} | {Nubank} | {Deutsche Bank} | {Lydia}
== banque 3 N26
{N26}De quel pays vient N26 ? | Allemagne | Suisse | Danemark | Belgique | France
== banque 3 Lydia
{Détail Lydia}À quel logo appartient ce détail agrandi ? | Lydia | Deutsche Bank | Deutsche Telekom | Movistar | Ethereum
{Lydia}De quel pays vient Lydia ? | France | Japon | Chine | Royaume-Uni | Canada
== banque 3 Klarna
{Klarna}À qui appartient ce logo ? | Klarna | CaixaBank | MoneyGram | Commerzbank | Alipay // Pays d'origine : Suède.
Quel logo correspond à Klarna ? | {Klarna} | {OVHcloud} | {Sparkasse} | {Alipay} | {AT&T}
{Klarna}De quel pays vient Klarna ? | Suède | Pays-Bas | Italie | Corée du Sud | États-Unis
{Klarna}Que propose surtout Klarna ? | Le paiement en plusieurs fois | Le téléphone et internet | L'hébergement de sites web | Des achats en ligne | Des avions
== banque 3 Stripe
{Stripe}À qui appartient ce logo ? | Stripe | CaixaBank | Wise | Verizon | Klarna
Quel logo correspond à Stripe ? | {Stripe} | {MoneyGram} | {Sparkasse} | {Robinhood} | {Telenor}
{Stripe}Que propose surtout Stripe ? | Le paiement en ligne | L'hébergement de sites web | Le téléphone et internet | Des vêtements de sport | Des vidéos
== banque 3 Wise
{Wise}À qui appartient ce logo ? | Wise | Square | Telenor | Alipay | Verizon // Pays d'origine : Royaume-Uni.
Quel logo correspond à Wise ? | {Wise} | {Binance} | {Nubank} | {Diners Club} | {Chase}
{Wise}De quel pays vient Wise ? | Royaume-Uni | États-Unis | Danemark | Allemagne | Belgique
{Wise}Que propose surtout Wise ? | Les virements à l'étranger | L'hébergement de sites web | Le téléphone et internet | Des itinéraires de randonnée | Des vêtements de montagne
Laquelle de ces marques est britannique ? | {Wise} | {Nubank} | {Klarna} | {AT&T} | {Sparkasse}
== banque 3 Western Union
{Détail Western Union}À quel logo appartient ce détail agrandi ? | Western Union | Lydia | O2 | N26 | Barclays
{Western Union}De quel pays vient Western Union ? | États-Unis | Allemagne | Royaume-Uni | Japon | France
== banque 3 MoneyGram
{MoneyGram}À qui appartient ce logo ? | MoneyGram | OVHcloud | Chase | Verizon | Klarna // Pays d'origine : États-Unis.
Quel logo correspond à MoneyGram ? | {MoneyGram} | {Alipay} | {Diners Club} | {Robinhood} | {Telenor}
{MoneyGram}De quel pays vient MoneyGram ? | États-Unis | Royaume-Uni | France | Pays-Bas | Canada
{MoneyGram}Que propose surtout MoneyGram ? | Les transferts d'argent | L'hébergement de sites web | Le téléphone et internet | Des produits alimentaires et ménagers | Des livres audio
== banque 3 HSBC
{Détail HSBC}À quel logo appartient ce détail agrandi ? | HSBC | Barclays | Deutsche Bank | Lydia | Dogecoin
{HSBC}De quel pays vient HSBC ? | Royaume-Uni | États-Unis | Pays-Bas | Italie | Espagne
Laquelle de ces marques est britannique ? | {HSBC} | {Deutsche Bank} | {Western Union} | {Deutsche Telekom} | {Bank of America}
== banque 3 Barclays
{Détail Barclays}À quel logo appartient ce détail agrandi ? | Barclays | Deutsche Bank | HSBC | Vodafone | Commerzbank
{Barclays}De quel pays vient Barclays ? | Royaume-Uni | Belgique | Canada | France | Danemark
Laquelle de ces marques est britannique ? | {Barclays} | {Deutsche Bank} | {Movistar} | {Bank of America} | {Lydia}
== banque 3 Deutsche Bank
{Détail Deutsche Bank}À quel logo appartient ce détail agrandi ? | Deutsche Bank | HSBC | Barclays | Dogecoin | Lydia
{Deutsche Bank}De quel pays vient Deutsche Bank ? | Allemagne | Suède | Danemark | France | Belgique
Laquelle de ces marques est allemande ? | {Deutsche Bank} | {Barclays} | {HSBC} | {Bank of America} | {CaixaBank}
== banque 3 Commerzbank
{Commerzbank}À qui appartient ce logo ? | Commerzbank | Sparkasse | Chase | CaixaBank | Bank of America // Pays d'origine : Allemagne.
Quel logo correspond à Commerzbank ? | {Commerzbank} | {Sparkasse} | {Chase} | {CaixaBank} | {Bank of America}
{Commerzbank}De quel pays vient Commerzbank ? | Allemagne | Suède | Chine | Danemark | Italie
{Commerzbank}Que propose surtout Commerzbank ? | Une banque | Le téléphone et internet | L'hébergement de sites web | Des drones | Des machines à café
Laquelle de ces marques est allemande ? | {Commerzbank} | {Chase} | {CaixaBank} | {Bank of America} | {AT&T}
== banque 3 Sparkasse
{Sparkasse}À qui appartient ce logo ? | Sparkasse | Commerzbank | CaixaBank | Chase | Bank of America // Pays d'origine : Allemagne.
Quel logo correspond à Sparkasse ? | {Sparkasse} | {Commerzbank} | {Bank of America} | {CaixaBank} | {Chase}
{Sparkasse}De quel pays vient Sparkasse ? | Allemagne | Japon | Espagne | Danemark | Royaume-Uni
{Sparkasse}Que propose surtout Sparkasse ? | Une banque | Le téléphone et internet | L'hébergement de sites web | Des hamburgers | Des casques et platines vinyle
Laquelle de ces marques est allemande ? | {Sparkasse} | {Chase} | {CaixaBank} | {Bank of America} | {OVHcloud}
== banque 3 CaixaBank
{CaixaBank}À qui appartient ce logo ? | CaixaBank | Commerzbank | Bank of America | Sparkasse | Chase // Pays d'origine : Espagne.
Quel logo correspond à CaixaBank ? | {CaixaBank} | {Sparkasse} | {Commerzbank} | {Chase} | {Bank of America}
{CaixaBank}De quel pays vient CaixaBank ? | Espagne | Royaume-Uni | Suisse | Allemagne | Belgique
{CaixaBank}Que propose surtout CaixaBank ? | Une banque | Le téléphone et internet | L'hébergement de sites web | Du son pour le cinéma | Des trains
Laquelle de ces marques est espagnole ? | {CaixaBank} | {Bank of America} | {Chase} | {Sparkasse} | {Commerzbank}
== banque 3 Bank of America
{Bank of America}À qui appartient ce logo ? | Bank of America | CaixaBank | Commerzbank | Chase | Sparkasse // Pays d'origine : États-Unis.
Quel logo correspond à Bank of America ? | {Bank of America} | {Chase} | {Commerzbank} | {CaixaBank} | {Sparkasse}
{Bank of America}De quel pays vient Bank of America ? | États-Unis | Pays-Bas | Italie | Royaume-Uni | Canada
{Bank of America}Que propose surtout Bank of America ? | Une banque | Le téléphone et internet | L'hébergement de sites web | Des jeux de stratégie | De l'électroménager et du multimédia
Laquelle de ces marques est américaine ? | {Bank of America} | {Sparkasse} | {Commerzbank} | {CaixaBank} | {Deutsche Bank}
== banque 3 Chase
{Chase}À qui appartient ce logo ? | Chase | Sparkasse | CaixaBank | Bank of America | Commerzbank // Pays d'origine : États-Unis.
Quel logo correspond à Chase ? | {Chase} | {Bank of America} | {Sparkasse} | {CaixaBank} | {Commerzbank}
{Chase}De quel pays vient Chase ? | États-Unis | Pays-Bas | Royaume-Uni | Canada | Espagne
{Chase}Que propose surtout Chase ? | Une banque | L'hébergement de sites web | Le téléphone et internet | Des appareils photo | Des ordinateurs et imprimantes
Laquelle de ces marques est américaine ? | {Chase} | {Sparkasse} | {Commerzbank} | {CaixaBank} | {Alipay}
== banque 3 Nubank
{Nubank}À qui appartient ce logo ? | Nubank | OVHcloud | CaixaBank | Klarna | AT&T // Pays d'origine : Brésil.
Quel logo correspond à Nubank ? | {Nubank} | {Robinhood} | {Sparkasse} | {AT&T} | {OVHcloud}
{Nubank}De quel pays vient Nubank ? | Brésil | Allemagne | Espagne | Royaume-Uni | Japon
{Nubank}Que propose surtout Nubank ? | Une banque sur téléphone | L'hébergement de sites web | Un comparateur d'hôtels | Un navigateur internet | Une base de données du cinéma
== banque 3 Robinhood
{Robinhood}À qui appartient ce logo ? | Robinhood | Diners Club | MoneyGram | Stripe | Telenor // Pays d'origine : États-Unis.
Quel logo correspond à Robinhood ? | {Robinhood} | {Square} | {CaixaBank} | {Sparkasse} | {Nubank}
{Robinhood}De quel pays vient Robinhood ? | États-Unis | Corée du Sud | Royaume-Uni | Allemagne | France
{Robinhood}Que propose surtout Robinhood ? | Investir en bourse | Le téléphone et internet | L'hébergement de sites web | De l'actualité sportive | Des fruits et légumes
== banque 3 Ethereum
{Détail Ethereum}À quel logo appartient ce détail agrandi ? | Ethereum | Dogecoin | HSBC | Deutsche Telekom | Barclays
== banque 3 Dogecoin
{Détail Dogecoin}À quel logo appartient ce détail agrandi ? | Dogecoin | Ethereum | Revolut | Deutsche Bank | Barclays
== banque 3 Binance
{Binance}À qui appartient ce logo ? | Binance | Robinhood | Wise | Verizon | Telenor
Quel logo correspond à Binance ? | {Binance} | {Commerzbank} | {Diners Club} | {Verizon} | {Bank of America}
{Binance}Que propose surtout Binance ? | Acheter des cryptomonnaies | Le téléphone et internet | L'hébergement de sites web | Des super-héros | Des ordinateurs
== banque 3 Vodafone
{Détail Vodafone}À quel logo appartient ce détail agrandi ? | Vodafone | Movistar | Deutsche Telekom | O2 | Lydia
{Vodafone}De quel pays vient Vodafone ? | Royaume-Uni | Allemagne | Canada | France | États-Unis
Laquelle de ces marques est britannique ? | {Vodafone} | {Deutsche Telekom} | {Movistar} | {Orange} | {AT&T}
== banque 3 O2
{O2}De quel pays vient O2 ? | Royaume-Uni | Belgique | Italie | France | Espagne
== banque 3 Deutsche Telekom
{Détail Deutsche Telekom}À quel logo appartient ce détail agrandi ? | Deutsche Telekom | Vodafone | O2 | Movistar | N26
{Deutsche Telekom}De quel pays vient Deutsche Telekom ? | Allemagne | Japon | Danemark | Suisse | France
== banque 3 Movistar
{Détail Movistar}À quel logo appartient ce détail agrandi ? | Movistar | Deutsche Telekom | O2 | Vodafone | Ethereum
{Movistar}De quel pays vient Movistar ? | Espagne | France | États-Unis | Belgique | Allemagne
Laquelle de ces marques est espagnole ? | {Movistar} | {Vodafone} | {Deutsche Telekom} | {Lydia} | {Revolut}
== banque 3 AT&T
{AT&T}À qui appartient ce logo ? | AT&T | Verizon | Telenor | CaixaBank | Alipay // Pays d'origine : États-Unis.
Quel logo correspond à AT&T ? | {AT&T} | {Verizon} | {Telenor} | {Diners Club} | {Wise}
{AT&T}De quel pays vient AT&T ? | États-Unis | Royaume-Uni | Allemagne | Italie | France
{AT&T}Que propose surtout AT&T ? | Le téléphone et internet | Les virements à l'étranger | L'hébergement de sites web | Des idées en images | Du stockage de fichiers
Laquelle de ces marques est américaine ? | {AT&T} | {Telenor} | {Wise} | {Vodafone} | {Commerzbank}
== banque 3 Verizon
{Verizon}À qui appartient ce logo ? | Verizon | AT&T | Telenor | Commerzbank | Robinhood // Pays d'origine : États-Unis.
Quel logo correspond à Verizon ? | {Verizon} | {AT&T} | {Telenor} | {Wise} | {Binance}
{Verizon}De quel pays vient Verizon ? | États-Unis | Corée du Sud | France | Danemark | Suisse
{Verizon}Que propose surtout Verizon ? | Le téléphone et internet | Acheter des cryptomonnaies | L'hébergement de sites web | Des casques et platines vinyle | Des engins de chantier
== banque 3 Telenor
{Telenor}À qui appartient ce logo ? | Telenor | AT&T | Verizon | Binance | CaixaBank // Pays d'origine : Norvège.
Quel logo correspond à Telenor ? | {Telenor} | {AT&T} | {Verizon} | {Klarna} | {Alipay}
{Telenor}De quel pays vient Telenor ? | Norvège | États-Unis | Pays-Bas | Danemark | Royaume-Uni
{Telenor}Que propose surtout Telenor ? | Le téléphone et internet | L'hébergement de sites web | Des terminaux de paiement | Des casques de réalité virtuelle | Du bricolage
== banque 3 OVHcloud
{OVHcloud}À qui appartient ce logo ? | OVHcloud | Chase | Commerzbank | Diners Club | Robinhood // Pays d'origine : France.
Quel logo correspond à OVHcloud ? | {OVHcloud} | {Binance} | {Verizon} | {Robinhood} | {Stripe}
{OVHcloud}De quel pays vient OVHcloud ? | France | Chine | Suède | Allemagne | États-Unis
{OVHcloud}Que propose surtout OVHcloud ? | L'hébergement de sites web | Une banque | Le téléphone et internet | Des mini-ordinateurs | Des appels vidéo
Laquelle de ces marques est française ? | {OVHcloud} | {Alipay} | {Chase} | {Nubank} | {CaixaBank}
== banque 3 Square
{Square}À qui appartient ce logo ? | Square | Sparkasse | Klarna | Diners Club | MoneyGram // Pays d'origine : États-Unis.
Quel logo correspond à Square ? | {Square} | {Chase} | {CaixaBank} | {Binance} | {Sparkasse}
{Square}De quel pays vient Square ? | États-Unis | Allemagne | Belgique | Danemark | France
{Square}Que propose surtout Square ? | Des terminaux de paiement | Le téléphone et internet | L'hébergement de sites web | Des réservations de voyages | Des scooters
Laquelle de ces marques est américaine ? | {Square} | {Sparkasse} | {CaixaBank} | {Klarna} | {Nubank}
== banque 3 Alipay
{Alipay}À qui appartient ce logo ? | Alipay | AT&T | Chase | Klarna | Commerzbank // Pays d'origine : Chine.
Quel logo correspond à Alipay ? | {Alipay} | {Binance} | {Diners Club} | {Verizon} | {Klarna}
{Alipay}De quel pays vient Alipay ? | Chine | Allemagne | Corée du Sud | Italie | Pays-Bas
{Alipay}Que propose surtout Alipay ? | Le paiement par téléphone | L'hébergement de sites web | Des cartes électroniques | Des séjours de vacances | Une boutique d'applications
Laquelle de ces marques est chinoise ? | {Alipay} | {Nubank} | {Robinhood} | {Commerzbank} | {Chase}
`;
window.QCM_IMAGES = {"Renault": "l001", "Détail Renault": "l001z", "Peugeot": "l002", "Détail Peugeot": "l002z", "Citroën": "l003", "Détail Citroën": "l003z", "DS": "l004", "Détail DS": "l004z", "Dacia": "l005", "BMW": "l006", "Détail BMW": "l006z", "Audi": "l007", "Volkswagen": "l008", "Détail Volkswagen": "l008z", "Porsche": "l009", "Détail Porsche": "l009z", "Ferrari": "l010", "Détail Ferrari": "l010z", "Lamborghini": "l011", "Détail Lamborghini": "l011z", "Maserati": "l012", "Détail Maserati": "l012z", "Fiat": "l013", "Toyota": "l014", "Détail Toyota": "l014z", "Honda": "l015", "Détail Honda": "l015z", "Nissan": "l016", "Mazda": "l017", "Détail Mazda": "l017z", "Mitsubishi": "l018", "Détail Mitsubishi": "l018z", "Subaru": "l019", "Détail Subaru": "l019z", "Suzuki": "l020", "Détail Suzuki": "l020z", "Hyundai": "l021", "Détail Hyundai": "l021z", "Kia": "l022", "Ford": "l023", "Chevrolet": "l024", "Cadillac": "l025", "Jeep": "l026", "Tesla": "l027", "Détail Tesla": "l027z", "Volvo": "l028", "Détail Volvo": "l028z", "Škoda": "l029", "Détail Škoda": "l029z", "Seat": "l030", "Détail Seat": "l030z", "Opel": "l031", "Détail Opel": "l031z", "Vauxhall": "l032", "Mini": "l033", "Smart": "l034", "Détail Smart": "l034z", "MG": "l035", "Aston Martin": "l036", "Bentley": "l037", "Rolls-Royce": "l038", "Détail Rolls-Royce": "l038z", "Bugatti": "l039", "McLaren": "l040", "Koenigsegg": "l041", "Acura": "l042", "Infiniti": "l043", "Lada": "l044", "Polestar": "l045", "Rimac": "l046", "Ducati": "l047", "KTM": "l048", "Yamaha": "l049", "Détail Yamaha": "l049z", "Vespa": "l050", "Scania": "l051", "DAF": "l052", "Iveco": "l053", "Tata": "l054", "John Deere": "l055", "Détail John Deere": "l055z", "Caterpillar": "l056", "JCB": "l057", "Adidas": "l058", "Détail Adidas": "l058z", "Nike": "l059", "Puma": "l060", "Détail Puma": "l060z", "Reebok": "l061", "New Balance": "l062", "Détail New Balance": "l062z", "Fila": "l063", "Jordan": "l064", "Détail Jordan": "l064z", "Under Armour": "l065", "Détail Under Armour": "l065z", "The North Face": "l066", "Helly Hansen": "l067", "Détail Helly Hansen": "l067z", "H&M": "l068", "Zara": "l069", "Uniqlo": "l070", "Détail Uniqlo": "l070z", "Dior": "l071", "Bata": "l072", "Burton": "l073", "Détail Burton": "l073z", "Anta": "l074", "Li-Ning": "l075", "McDonald's": "l076", "Détail McDonald's": "l076z", "Burger King": "l077", "KFC": "l078", "Taco Bell": "l079", "Détail Taco Bell": "l079z", "Starbucks": "l080", "Détail Starbucks": "l080z", "Coca-Cola": "l081", "Red Bull": "l082", "Détail Red Bull": "l082z", "Chupa Chups": "l083", "Uber Eats": "l084", "Deliveroo": "l085", "Détail Deliveroo": "l085z", "Just Eat": "l086", "Détail Just Eat": "l086z", "HelloFresh": "l087", "Détail HelloFresh": "l087z", "DoorDash": "l088", "Unilever": "l089", "Glovo": "l090", "Foodpanda": "l091", "Hungry Jack's": "l092", "Carrefour": "l093", "Détail Carrefour": "l093z", "Auchan": "l094", "Détail Auchan": "l094z", "E.Leclerc": "l095", "Détail E.Leclerc": "l095z", "Intermarché": "l096", "Magasins U": "l097", "Détail Magasins U": "l097z", "Monoprix": "l098", "Détail Monoprix": "l098z", "Franprix": "l099", "Détail Franprix": "l099z", "Lidl": "l100", "Aldi": "l101", "Picard": "l102", "Détail Picard": "l102z", "Grand Frais": "l103", "Boulanger": "l104", "Détail Boulanger": "l104z", "Darty": "l105", "Fnac": "l106", "Cultura": "l107", "Leroy Merlin": "l108", "Castorama": "l109", "Détail Castorama": "l109z", "IKEA": "l110", "Vinted": "l111", "Détail Vinted": "l111z", "eBay": "l112", "Etsy": "l113", "Détail Etsy": "l113z", "Zalando": "l114", "Détail Zalando": "l114z", "AliExpress": "l115", "Alibaba": "l116", "Détail Alibaba": "l116z", "Target": "l117", "Détail Target": "l117z", "Tesco": "l118", "MediaMarkt": "l119", "Détail MediaMarkt": "l119z", "Veepee": "l120", "Détail Veepee": "l120z", "Shopee": "l121", "Shopify": "l122", "Détail Shopify": "l122z", "Rakuten": "l123", "Détail Rakuten": "l123z", "Rossmann": "l124", "Kaufland": "l125", "Wish": "l126", "Détail Wish": "l126z", "Galaxus": "l127", "Continente": "l128", "Groupon": "l129", "Détail Groupon": "l129z", "Macy's": "l130", "Apple": "l131", "Détail Apple": "l131z", "Microsoft": "l132", "Détail Microsoft": "l132z", "Windows": "l133", "Détail Windows": "l133z", "Samsung": "l134", "Sony": "l135", "LG": "l136", "Détail LG": "l136z", "HP": "l137", "Détail HP": "l137z", "Dell": "l138", "Lenovo": "l139", "Asus": "l140", "Acer": "l141", "Intel": "l142", "AMD": "l143", "Nvidia": "l144", "Détail Nvidia": "l144z", "Huawei": "l145", "Détail Huawei": "l145z", "Xiaomi": "l146", "Détail Xiaomi": "l146z", "OnePlus": "l147", "Détail OnePlus": "l147z", "Nokia": "l148", "Motorola": "l149", "Détail Motorola": "l149z", "Android": "l150", "Détail Android": "l150z", "Bose": "l151", "JBL": "l152", "Beats": "l153", "Détail Beats": "l153z", "Sennheiser": "l154", "Audio-Technica": "l155", "Nikon": "l156", "Kodak": "l157", "Détail Kodak": "l157z", "Leica": "l158", "Garmin": "l159", "TomTom": "l160", "Détail TomTom": "l160z", "Panasonic": "l161", "Epson": "l162", "Bluetooth": "l163", "Détail Bluetooth": "l163z", "Razer": "l164", "Détail Razer": "l164z", "DJI": "l165", "Insta360": "l166", "Bosch": "l167", "Détail Bosch": "l167z", "Schneider Electric": "l168", "De'Longhi": "l169", "Linux": "l170", "Détail Linux": "l170z", "Ubuntu": "l171", "Détail Ubuntu": "l171z", "Raspberry Pi": "l172", "Détail Raspberry Pi": "l172z", "Arduino": "l173", "BlackBerry": "l174", "Détail BlackBerry": "l174z", "Fitbit": "l175", "iRobot": "l176", "Fairphone": "l177", "Corsair": "l178", "MSI": "l179", "Détail MSI": "l179z", "Alienware": "l180", "Détail Alienware": "l180z", "SteelSeries": "l181", "Seagate": "l182", "TP-Link": "l183", "Détail TP-Link": "l183z", "Ericsson": "l184", "Dolby": "l185", "Détail Dolby": "l185z", "Commodore": "l186", "Adobe": "l187", "Détail Adobe": "l187z", "VLC": "l188", "Détail VLC": "l188z", "LibreOffice": "l189", "Détail LibreOffice": "l189z", "ChatGPT": "l190", "Détail ChatGPT": "l190z", "Claude": "l191", "Détail Claude": "l191z", "Mistral AI": "l192", "Perplexity": "l193", "Grok": "l194", "Python": "l195", "Détail Python": "l195z", "JavaScript": "l196", "Java": "l197", "Détail Java": "l197z", "Docker": "l198", "GitHub": "l199", "Détail GitHub": "l199z", "Google": "l200", "Détail Google": "l200z", "Facebook": "l201", "Détail Facebook": "l201z", "Instagram": "l202", "Détail Instagram": "l202z", "WhatsApp": "l203", "Détail WhatsApp": "l203z", "Snapchat": "l204", "Détail Snapchat": "l204z", "TikTok": "l205", "Détail TikTok": "l205z", "X": "l206", "Détail X": "l206z", "Twitter": "l207", "Détail Twitter": "l207z", "YouTube": "l208", "Spotify": "l209", "Détail Spotify": "l209z", "Deezer": "l210", "Détail Deezer": "l210z", "SoundCloud": "l211", "Détail SoundCloud": "l211z", "Tidal": "l212", "Apple Music": "l213", "Détail Apple Music": "l213z", "Shazam": "l214", "Détail Shazam": "l214z", "Discord": "l215", "Détail Discord": "l215z", "Telegram": "l216", "Détail Telegram": "l216z", "Signal": "l217", "Détail Signal": "l217z", "Messenger": "l218", "Détail Messenger": "l218z", "Viber": "l219", "Détail Viber": "l219z", "WeChat": "l220", "Line": "l221", "Skype": "l222", "Détail Skype": "l222z", "Pinterest": "l223", "Détail Pinterest": "l223z", "Reddit": "l224", "Détail Reddit": "l224z", "LinkedIn": "l225", "Détail LinkedIn": "l225z", "Tumblr": "l226", "Détail Tumblr": "l226z", "Mastodon": "l227", "Bluesky": "l228", "Détail Bluesky": "l228z", "Threads": "l229", "Détail Threads": "l229z", "BeReal": "l230", "Vimeo": "l231", "Détail Vimeo": "l231z", "Dailymotion": "l232", "Détail Dailymotion": "l232z", "Wikipédia": "l233", "Détail Wikipédia": "l233z", "Firefox": "l234", "Détail Firefox": "l234z", "Chrome": "l235", "Détail Chrome": "l235z", "Safari": "l236", "Détail Safari": "l236z", "Microsoft Edge": "l237", "Détail Microsoft Edge": "l237z", "Internet Explorer": "l238", "Détail Internet Explorer": "l238z", "Opera": "l239", "Détail Opera": "l239z", "Brave": "l240", "Détail Brave": "l240z", "Vivaldi": "l241", "Tor": "l242", "Bing": "l243", "Détail Bing": "l243z", "Qwant": "l244", "Détail Qwant": "l244z", "DuckDuckGo": "l245", "Détail DuckDuckGo": "l245z", "Ecosia": "l246", "Google Maps": "l247", "Détail Google Maps": "l247z", "Waze": "l248", "Détail Waze": "l248z", "Gmail": "l249", "Détail Gmail": "l249z", "Google Drive": "l250", "Détail Google Drive": "l250z", "Google Photos": "l251", "Détail Google Photos": "l251z", "Google Play": "l252", "Détail Google Play": "l252z", "App Store": "l253", "Détail App Store": "l253z", "OneDrive": "l254", "Détail OneDrive": "l254z", "Dropbox": "l255", "Détail Dropbox": "l255z", "Teams": "l256", "Détail Teams": "l256z", "Slack": "l257", "Détail Slack": "l257z", "Trello": "l258", "Notion": "l259", "Evernote": "l260", "Duolingo": "l261", "Détail Duolingo": "l261z", "Tinder": "l262", "Détail Tinder": "l262z", "Badoo": "l263", "Strava": "l264", "Détail Strava": "l264z", "Komoot": "l265", "Geocaching": "l266", "WordPress": "l267", "Détail WordPress": "l267z", "Audible": "l268", "Babelio": "l269", "Wattpad": "l270", "Détail Wattpad": "l270z", "Patreon": "l271", "WeTransfer": "l272", "Détail WeTransfer": "l272z", "Kahoot!": "l273", "Détail Kahoot!": "l273z", "Yelp": "l274", "Letterboxd": "l275", "Meta": "l276", "Détail Meta": "l276z", "Stack Overflow": "l277", "Figma": "l278", "Imgur": "l279", "Picasa": "l280", "Yahoo": "l281", "PlayStation": "l282", "Détail PlayStation": "l282z", "Steam": "l283", "Détail Steam": "l283z", "Epic Games": "l284", "EA": "l285", "Ubisoft": "l286", "Détail Ubisoft": "l286z", "Rockstar Games": "l287", "Détail Rockstar Games": "l287z", "Sega": "l288", "Détail Sega": "l288z", "Atari": "l289", "Détail Atari": "l289z", "Roblox": "l290", "Détail Roblox": "l290z", "Fortnite": "l291", "League of Legends": "l292", "Détail League of Legends": "l292z", "Valorant": "l293", "Détail Valorant": "l293z", "Riot Games": "l294", "Détail Riot Games": "l294z", "Unity": "l295", "Square Enix": "l296", "Konami": "l297", "Activision": "l298", "Bungie": "l299", "CD Projekt": "l300", "Supercell": "l301", "Counter-Strike": "l302", "Détail Counter-Strike": "l302z", "Dota 2": "l303", "Battle.net": "l304", "Détail Battle.net": "l304z", "Oculus": "l305", "Détail Oculus": "l305z", "Vive": "l306", "Undertale": "l307", "PUBG": "l308", "Détail PUBG": "l308z", "Gameloft": "l309", "Détail Gameloft": "l309z", "Valve": "l310", "Unreal Engine": "l311", "IGN": "l312", "Itch.io": "l313", "Chess.com": "l314", "Détail Chess.com": "l314z", "Lichess": "l315", "Paradox Interactive": "l316", "Donjons et Dragons": "l317", "Détail Donjons et Dragons": "l317z", "Twitch": "l318", "Détail Twitch": "l318z", "RetroArch": "l319", "Godot": "l320", "BoardGameGeek": "l321", "Bohemia Interactive": "l322", "2K": "l323", "Air France": "l324", "Détail Air France": "l324z", "Lufthansa": "l325", "Détail Lufthansa": "l325z", "easyJet": "l326", "Ryanair": "l327", "Détail Ryanair": "l327z", "KLM": "l328", "Emirates": "l329", "Détail Emirates": "l329z", "Qatar Airways": "l330", "Détail Qatar Airways": "l330z", "British Airways": "l331", "Iberia": "l332", "Détail Iberia": "l332z", "Turkish Airlines": "l333", "Détail Turkish Airlines": "l333z", "American Airlines": "l334", "Détail American Airlines": "l334z", "Air Canada": "l335", "Détail Air Canada": "l335z", "Japan Airlines": "l336", "Détail Japan Airlines": "l336z", "Qantas": "l337", "Détail Qantas": "l337z", "Singapore Airlines": "l338", "LOT": "l339", "Norwegian": "l340", "Wizz Air": "l341", "Air India": "l342", "Air China": "l343", "Aeroflot": "l344", "Southwest Airlines": "l345", "SNCF": "l346", "Deutsche Bahn": "l347", "Détail Deutsche Bahn": "l347z", "Métro de Paris": "l348", "Détail Métro de Paris": "l348z", "Île-de-France Mobilités": "l349", "Détail Île-de-France Mobilités": "l349z", "Métro de Londres": "l350", "Détail Métro de Londres": "l350z", "Airbnb": "l351", "Détail Airbnb": "l351z", "Booking.com": "l352", "Détail Booking.com": "l352z", "Tripadvisor": "l353", "Détail Tripadvisor": "l353z", "Trivago": "l354", "Détail Trivago": "l354z", "Expedia": "l355", "Hotels.com": "l356", "TUI": "l357", "Détail TUI": "l357z", "Marriott": "l358", "Uber": "l359", "Lyft": "l360", "Boeing": "l361", "Détail Boeing": "l361z", "Airbus": "l362", "Bombardier": "l363", "Shell": "l364", "Détail Shell": "l364z", "Aral": "l365", "DHL": "l366", "FedEx": "l367", "UPS": "l368", "DPD": "l369", "Détail DPD": "l369z", "Deutsche Post": "l370", "SpaceX": "l371", "CNES": "l372", "Netflix": "l373", "Détail Netflix": "l373z", "Paramount+": "l374", "Détail Paramount+": "l374z", "Crunchyroll": "l375", "Détail Crunchyroll": "l375z", "HBO": "l376", "DAZN": "l377", "Radio France": "l378", "Détail Radio France": "l378z", "L'Équipe": "l379", "CNN": "l380", "NBC": "l381", "Détail NBC": "l381z", "CBS": "l382", "Das Erste": "l383", "ProSieben": "l384", "Channel 4": "l385", "Animal Planet": "l386", "New York Times": "l387", "The Guardian": "l388", "Der Spiegel": "l389", "WWE": "l390", "Détail WWE": "l390z", "NBA": "l391", "Détail NBA": "l391z", "NHL": "l392", "MLB": "l393", "Détail MLB": "l393z", "Formule 1": "l394", "UFC": "l395", "Premier League": "l396", "Détail Premier League": "l396z", "FIFA": "l397", "Star Trek": "l398", "Détail Star Trek": "l398z", "DC Comics": "l399", "Détail DC Comics": "l399z", "TED": "l400", "Rotten Tomatoes": "l401", "Détail Rotten Tomatoes": "l401z", "Metacritic": "l402", "Mubi": "l403", "IMDb": "l404", "Last.fm": "l405", "Discogs": "l406", "AccuWeather": "l407", "BuzzFeed": "l408", "Tomorrowland": "l409", "Détail Tomorrowland": "l409z", "Union européenne": "l410", "ONU": "l411", "Détail ONU": "l411z", "OMS": "l412", "Détail OMS": "l412z", "Visa": "l413", "Mastercard": "l414", "American Express": "l415", "Diners Club": "l416", "PayPal": "l417", "Détail PayPal": "l417z", "Revolut": "l418", "Détail Revolut": "l418z", "N26": "l419", "Lydia": "l420", "Détail Lydia": "l420z", "Klarna": "l421", "Stripe": "l422", "Wise": "l423", "Western Union": "l424", "Détail Western Union": "l424z", "MoneyGram": "l425", "HSBC": "l426", "Détail HSBC": "l426z", "Barclays": "l427", "Détail Barclays": "l427z", "Deutsche Bank": "l428", "Détail Deutsche Bank": "l428z", "Commerzbank": "l429", "Sparkasse": "l430", "CaixaBank": "l431", "Bank of America": "l432", "Chase": "l433", "Nubank": "l434", "Robinhood": "l435", "Bitcoin": "l436", "Détail Bitcoin": "l436z", "Ethereum": "l437", "Détail Ethereum": "l437z", "Dogecoin": "l438", "Détail Dogecoin": "l438z", "Binance": "l439", "Orange": "l440", "Détail Orange": "l440z", "Vodafone": "l441", "Détail Vodafone": "l441z", "O2": "l442", "Deutsche Telekom": "l443", "Détail Deutsche Telekom": "l443z", "Movistar": "l444", "Détail Movistar": "l444z", "AT&T": "l445", "Verizon": "l446", "Telenor": "l447", "OVHcloud": "l448", "Square": "l449", "Alipay": "l450"};

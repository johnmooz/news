/* Quiz Acteurs : la banque de questions (facile à compléter).
   Une ligne = une question :  Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul.
   {Requin} = une image de la liste QCM_IMAGES (tout en bas). Elle marche dans la question comme dans les réponses.
   {photo:nom.jpg} = une photo que tu ajoutes toi-même dans le dossier qcm-acteurs/photos/, par exemple :
     {photo:portrait1.jpg}Qui est cet acteur ? | bonne réponse | faux | faux | faux | faux
   == genres décennie niveau film : act (action), ave (aventure), fan (fantastique), sf, hor (horreur), com (comédie), pol (policier), dra (drame),
   séparés par des virgules ; 1970, 1980, 1990, 2000, 2010 ou 2020 ; 1 facile, 2 moyen, 3 difficile ; le film est facultatif
   (il évite que le même film revienne sans arrêt dans une partie). */
window.QCM_TEXTE = `
== act 1970 1
De quel art martial Bruce Lee est-il le fondateur ? | Le jeet kune do | Le judo | L'aïkido | Le karaté | Le taekwondo
Quel acteur a joué James Bond dans sept films, de 1973 à 1985 ? | Roger Moore | Sean Connery | Timothy Dalton | George Lazenby | Pierce Brosnan
== com 1970 1
Quel humoriste forme un célèbre duo avec Louis de Funès dans « L'Aile ou la Cuisse » ? | Coluche | Bourvil | Pierre Richard | Fernandel | Guy Bedos
Quel acteur forme un duo avec Bud Spencer dans de nombreux films ? | Terence Hill | Clint Eastwood | Lee Van Cleef | Franco Nero | Charles Bronson // Tous deux sont italiens : leurs vrais noms sont Mario Girotti et Carlo Pedersoli.
== dra 1970 1
{Hélicoptère}{Surfeur}Quel acteur joue un colonel fou de surf dans ce film de 1979 ? | Robert Duvall | Marlon Brando | Martin Sheen | Harrison Ford | Dennis Hopper // « Apocalypse Now ».
== act,pol 1970 2
Quel acteur français était connu pour faire lui-même ses cascades, comme dans « Peur sur la ville » ? | Jean-Paul Belmondo | Alain Delon | Lino Ventura | Yves Montand | Philippe Noiret
== com 1970 2
Quel sport Bud Spencer a-t-il pratiqué aux Jeux olympiques ? | {Nageur} | {Gant de boxe} | {Haltérophile} | {Escrimeur} | {Cycliste} // Il a nagé pour l'Italie aux Jeux de 1952 et de 1956.
== hor 1970 2
Quelle actrice est la fille de Janet Leigh, la victime sous la douche de « Psychose » ? | Jamie Lee Curtis | Sissy Spacek | Linda Blair | Margot Kidder | Jodie Foster
== act 1970 3
Quelle course automobile a inspiré un film à Steve McQueen en 1971 ? | Les 24 Heures du Mans | Le Grand Prix de Monaco | Le Paris-Dakar | Les 500 Miles d'Indianapolis | Le Rallye Monte-Carlo
== dra 1970 3
Pour quel film Jack Nicholson a-t-il reçu son premier Oscar ? | Vol au-dessus d'un nid de coucou | Chinatown | Easy Rider | Shining | Profession : reporter
== sf,hor 1970 1 Alien, le huitième passager
Quelle actrice joue Ellen Ripley dans « Alien, le huitième passager » (1979) ? | Sigourney Weaver | Margot Kidder | Carrie Fisher | Sissy Spacek | Julie Christie // Aussi dans « Aliens, le retour » (1986).
Quel rôle joue Sigourney Weaver dans « Alien, le huitième passager » (1979) ? | Ellen Ripley | Lucy Harker | Loïs Lane | Kathy Lutz | Jessica 6
Dans quel film Sigourney Weaver joue-t-elle Ellen Ripley ? | Alien, le huitième passager | Avatar | SOS Fantômes | Moonraker | Carrie au bal du diable // Sorti en 1979.
Quel film réunit Sigourney Weaver et Tom Skerritt ? | Alien, le huitième passager | Mad Max | Massacre à la tronçonneuse | Moonraker | L'Âge de cristal // Sorti en 1979.
{Chat roux}{Fusée}Quelle actrice sauve ce chat dans l'espace en 1979 ? | Sigourney Weaver | Carrie Fisher | Jane Fonda | Faye Dunaway | Sissy Spacek // Le chat d'« Alien » s'appelle Jones.
== sf,hor 1970 2 Alien, le huitième passager
Quel acteur joue le capitaine Dallas dans « Alien, le huitième passager » (1979) ? | Tom Skerritt | John Hurt | Ian Holm | Donald Pleasence | Gene Hackman
Quel rôle joue Tom Skerritt dans « Alien, le huitième passager » (1979) ? | Le capitaine Dallas | Kane | Ash | Le sergent Howie | James Bond
Dans quel film Tom Skerritt joue-t-il le capitaine Dallas ? | Alien, le huitième passager | Massacre à la tronçonneuse | Les Dents de la mer | Mad Max | Halloween, la nuit des masques // Sorti en 1979.
Quel acteur joue Kane dans « Alien, le huitième passager » (1979) ? | John Hurt | Tom Skerritt | Ian Holm | Gene Wilder | William Shatner // Aussi dans « Elephant Man » (1980).
Quel rôle joue John Hurt dans « Alien, le huitième passager » (1979) ? | Kane | Le capitaine Dallas | Ash | Le chef Brody | Lex Luthor
Quel acteur joue Ash dans « Alien, le huitième passager » (1979) ? | Ian Holm | Tom Skerritt | John Hurt | Richard Dreyfuss | Peter Boyle // Aussi dans « Greystoke, la légende de Tarzan » (1984).
Quel rôle joue Ian Holm dans « Alien, le huitième passager » (1979) ? | Ash | Le capitaine Dallas | Kane | Leatherface | George Lutz
== hor 1970 2 Amityville, la maison du diable
Quel acteur joue George Lutz dans « Amityville, la maison du diable » (1979) ? | James Brolin | Klaus Kinski | Gene Wilder | Christopher Lee | Roy Scheider // Aussi dans « Mondwest » (1973).
Quel rôle joue James Brolin dans « Amityville, la maison du diable » (1979) ? | George Lutz | Le sergent Howie | Le capitaine Dallas | Billy Nolan | Robert Thorn
Dans quel film James Brolin joue-t-il George Lutz ? | Amityville, la maison du diable | Mondwest | Halloween, la nuit des masques | Ne vous retournez pas | Phantom of the Paradise // Sorti en 1979.
Quelle actrice joue Kathy Lutz dans « Amityville, la maison du diable » (1979) ? | Margot Kidder | Isabelle Adjani | Jamie Lee Curtis | Marilyn Burns | Linda Blair // Aussi dans « Superman » (1978).
Quel rôle joue Margot Kidder dans « Amityville, la maison du diable » (1979) ? | Kathy Lutz | Laura Baxter | Katherine Thorn | Ellen Ripley | Regan
Dans quel film Margot Kidder joue-t-elle Kathy Lutz ? | Amityville, la maison du diable | Superman | The Wicker Man | Nosferatu, fantôme de la nuit | Phantom of the Paradise // Sorti en 1979.
Quel film réunit James Brolin et Margot Kidder ? | Amityville, la maison du diable | Phantom of the Paradise | L'Exorciste | Massacre à la tronçonneuse | Ne vous retournez pas // Sorti en 1979.
== com,dra 1970 2 Annie Hall
Quelle actrice joue Annie Hall dans « Annie Hall » (1977) ? | Diane Keaton | Olivia Newton-John | Josiane Balasko | Louise Fletcher | Marisa Berenson // Aussi dans « Le Parrain » (1972).
Quel film réunit Diane Keaton et Woody Allen ? | Annie Hall | Les Valseuses | Grease | Taxi Driver | Vol au-dessus d'un nid de coucou // Sorti en 1977.
== com,dra 1970 3 Annie Hall
Quel acteur joue Alvy Singer dans « Annie Hall » (1977) ? | Woody Allen | Gérard Depardieu | David Tomlinson | Dustin Hoffman | Christopher Walken
Quel rôle joue Woody Allen dans « Annie Hall » (1977) ? | Alvy Singer | François Perrin | Le capitaine Willard | D'Artagnan | Don Salluste
Dans quel film Woody Allen joue-t-il Alvy Singer ? | Annie Hall | Les Valseuses | Grease | Délivrance | César et Rosalie // Sorti en 1977.
== dra 1970 3 Annie Hall
Quelle actrice joue à la fois dans « Annie Hall » et dans « Le Parrain » ? | Diane Keaton | Miou-Miou | Olivia Newton-John | Louise Fletcher | Angela Lansbury
== dra,act 1970 1 Apocalypse Now
Quel acteur joue le colonel Kurtz dans « Apocalypse Now » (1979) ? | Marlon Brando | Martin Sheen | Robert Duvall | Paul Newman | Burgess Meredith // Aussi dans « Superman » (1978).
Quel rôle joue Marlon Brando dans « Apocalypse Now » (1979) ? | Le colonel Kurtz | Le capitaine Willard | Le colonel Kilgore | Mickey | John Baxter
Dans quel film Marlon Brando joue-t-il le colonel Kurtz ? | Apocalypse Now | Superman | Le Parrain | Rocky | La Tour infernale // Sorti en 1979.
Quel film réunit Marlon Brando et Martin Sheen ? | Apocalypse Now | La Tour infernale | Rocky | Vol au-dessus d'un nid de coucou | César et Rosalie // Sorti en 1979.
== dra,act 1970 2 Apocalypse Now
Quel acteur joue le capitaine Willard dans « Apocalypse Now » (1979) ? | Martin Sheen | Marlon Brando | Robert Duvall | Steve McQueen | Sylvester Stallone
Quel rôle joue Martin Sheen dans « Apocalypse Now » (1979) ? | Le capitaine Willard | Le colonel Kurtz | Le colonel Kilgore | Apollo Creed | Le chef des pompiers O'Hallorhan
Dans quel film Martin Sheen joue-t-il le capitaine Willard ? | Apocalypse Now | La Tour infernale | Rocky | Vol au-dessus d'un nid de coucou | Jeremiah Johnson // Sorti en 1979.
Quel acteur joue le colonel Kilgore dans « Apocalypse Now » (1979) ? | Robert Duvall | Marlon Brando | Martin Sheen | Paul Newman | Sylvester Stallone // Aussi dans « Le Parrain » (1972).
Quel rôle joue Robert Duvall dans « Apocalypse Now » (1979) ? | Le colonel Kilgore | Le colonel Kurtz | Le capitaine Willard | Le chef des pompiers O'Hallorhan | Mickey
== dra,ave 1970 2 Barry Lyndon
Quel acteur joue Redmond Barry dans « Barry Lyndon » (1975) ? | Ryan O'Neal | Robert Redford | Steve McQueen | Burt Reynolds | Gérard Depardieu // Aussi dans « Love Story » (1970).
Quel film réunit Ryan O'Neal et Marisa Berenson ? | Barry Lyndon | Délivrance | Papillon | Jeremiah Johnson | La Fièvre du samedi soir // Sorti en 1975.
== dra,ave 1970 3 Barry Lyndon
Quelle actrice joue Lady Lyndon dans « Barry Lyndon » (1975) ? | Marisa Berenson | Faye Dunaway | Jessica Lange | Ali MacGraw | Romy Schneider
== pol 1970 1 Borsalino
Quel acteur joue François Capella dans « Borsalino » (1970) ? | Jean-Paul Belmondo | Alain Delon | Peter Ustinov | Albert Finney | Al Pacino // Aussi dans « L'As des as » (1982).
Quel rôle joue Jean-Paul Belmondo dans « Borsalino » (1970) ? | François Capella | Roch Siffredi | Hercule Poirot | Henry Gondorff | Sonny Wortzik
Dans quel film Jean-Paul Belmondo joue-t-il François Capella ? | Borsalino | Le Professionnel | Peur sur la ville | French Connection | Mort sur le Nil // Sorti en 1970.
Quel acteur joue Roch Siffredi dans « Borsalino » (1970) ? | Alain Delon | Jean-Paul Belmondo | Charlton Heston | Robert De Niro | Al Pacino // Aussi dans « Soleil rouge » (1971).
Quel rôle joue Alain Delon dans « Borsalino » (1970) ? | Roch Siffredi | François Capella | Alain Charnier | Le jeune Vito Corleone | Hercule Poirot
Dans quel film Alain Delon joue-t-il Roch Siffredi ? | Borsalino | Le Cercle rouge | Soleil rouge | Chinatown | Le Parrain 2 // Sorti en 1970.
Quel film réunit Jean-Paul Belmondo et Alain Delon ? | Borsalino | Mort sur le Nil | Serpico | Chinatown | Le Crime de l'Orient-Express // Sorti en 1970.
== fan,hor 1970 1 Carrie au bal du diable
{Couronne}{Seau}Quelle actrice vit ce terrible bal de fin d'année en 1976 ? | Sissy Spacek | Linda Blair | Jessica Lange | Jodie Foster | Jamie Lee Curtis // « Carrie au bal du diable ».
== hor,fan 1970 1 Carrie au bal du diable
Quelle actrice joue Carrie White dans « Carrie au bal du diable » (1976) ? | Sissy Spacek | Piper Laurie | Jessica Harper | Marilyn Burns | Diana Ross
Quel film réunit Sissy Spacek et Piper Laurie ? | Carrie au bal du diable | Nosferatu, fantôme de la nuit | Phantom of the Paradise | Alien, le huitième passager | The Wiz // Sorti en 1976.
== hor,fan 1970 2 Carrie au bal du diable
Quelle actrice joue Margaret White dans « Carrie au bal du diable » (1976) ? | Piper Laurie | Sissy Spacek | Isabelle Adjani | Sigourney Weaver | Margot Kidder
Quel rôle joue Piper Laurie dans « Carrie au bal du diable » (1976) ? | Margaret White | Lucy Harker | Phoenix | Laura Baxter | Dwan
Dans quel film Piper Laurie joue-t-elle Margaret White ? | Carrie au bal du diable | Phantom of the Paradise | Nosferatu, fantôme de la nuit | Halloween, la nuit des masques | Alien, le huitième passager // Sorti en 1976.
Quel acteur joue Billy Nolan dans « Carrie au bal du diable » (1976) ? | John Travolta | Paul Williams | Bruno Ganz | Gregory Peck | Tom Skerritt // Aussi dans « La Fièvre du samedi soir » (1977).
Quel rôle joue John Travolta dans « Carrie au bal du diable » (1976) ? | Billy Nolan | Jonathan Harker | Winslow Leach | Emelius Browne | Lord Summerisle
== fan,com 1970 1 Charlie et la Chocolaterie
Quel acteur joue Willy Wonka dans « Charlie et la Chocolaterie » (1971) ? | Gene Wilder | Peter Ostrum | Jack Albertson | David Tomlinson | John Cleese // Aussi dans « Frankenstein Junior » (1974).
Quel rôle joue Gene Wilder dans « Charlie et la Chocolaterie » (1971) ? | Willy Wonka | Grand-père Joe | Le roi Arthur | Emelius Browne | Joe Pendleton
Dans quel film Gene Wilder joue-t-il Willy Wonka ? | Charlie et la Chocolaterie | Frankenstein Junior | Un vendredi dingue, dingue, dingue | L'Apprentie sorcière | Monty Python : Sacré Graal ! // Sorti en 1971.
Quel film réunit Gene Wilder et Peter Ostrum ? | Charlie et la Chocolaterie | L'Apprentie sorcière | Monty Python : Sacré Graal ! | Un vendredi dingue, dingue, dingue | Le ciel peut attendre // Sorti en 1971.
== com 1970 2 Charlie et la Chocolaterie
Quel acteur joue à la fois dans « Charlie et la Chocolaterie » et dans « Frankenstein Junior » ? | Gene Wilder | Jack Albertson | Marty Feldman | Graham Chapman | Louis de Funès
== fan,com 1970 2 Charlie et la Chocolaterie
Quel acteur joue Charlie Bucket dans « Charlie et la Chocolaterie » (1971) ? | Peter Ostrum | Gene Wilder | Jack Albertson | Graham Chapman | David Tomlinson
Quel acteur joue grand-père Joe dans « Charlie et la Chocolaterie » (1971) ? | Jack Albertson | Gene Wilder | Peter Ostrum | Warren Beatty | John Cleese
Quel rôle joue Jack Albertson dans « Charlie et la Chocolaterie » (1971) ? | Grand-père Joe | Willy Wonka | Le roi Arthur | Don Salluste | Victor Pivert
== pol 1970 2 Chinatown
Quel acteur joue Jake Gittes dans « Chinatown » (1974) ? | Jack Nicholson | John Huston | Jean-Paul Belmondo | Sean Connery | Al Pacino // Aussi dans « Les Infiltrés » (2006).
Quel rôle joue Jack Nicholson dans « Chinatown » (1974) ? | Jake Gittes | Noah Cross | Le colonel Arbuthnot | Michael Corleone | Popeye Doyle
Dans quel film Jack Nicholson joue-t-il Jake Gittes ? | Chinatown | Vol au-dessus d'un nid de coucou | Shining | Le Parrain 2 | Soleil vert // Sorti en 1974.
Quelle actrice joue Evelyn Mulwray dans « Chinatown » (1974) ? | Faye Dunaway | Jane Birkin | Lauren Bacall | Cybill Shepherd | Sigourney Weaver // Aussi dans « La Tour infernale » (1974).
Quel rôle joue Faye Dunaway dans « Chinatown » (1974) ? | Evelyn Mulwray | Mme Hubbard | Lucy Harker | Regan | Annabel Andrews
Dans quel film Faye Dunaway joue-t-elle Evelyn Mulwray ? | Chinatown | Les Trois Mousquetaires | La Tour infernale | Le Cercle rouge | Un après-midi de chien // Sorti en 1974.
Quel film réunit Jack Nicholson et Faye Dunaway ? | Chinatown | French Connection | L'Arnaque | Soleil vert | Borsalino // Sorti en 1974.
== pol 1970 3 Chinatown
Quel acteur joue Noah Cross dans « Chinatown » (1974) ? | John Huston | Jack Nicholson | Peter Ustinov | Clint Eastwood | Bourvil
Quel rôle joue John Huston dans « Chinatown » (1974) ? | Noah Cross | Jake Gittes | Travis Bickle | Popeye Doyle | Le commissaire Mattei
== dra 1970 2 César et Rosalie
Quel acteur joue César dans « César et Rosalie » (1972) ? | Yves Montand | Sami Frey | Steve McQueen | Al Pacino | Marlon Brando // Aussi dans « Le Cercle rouge » (1970).
Quelle actrice joue Rosalie dans « César et Rosalie » (1972) ? | Romy Schneider | Julie Christie | Miou-Miou | Meryl Streep | Marisa Berenson // Aussi dans « Garde à vue » (1981).
Quel film réunit Yves Montand et Romy Schneider ? | César et Rosalie | Vol au-dessus d'un nid de coucou | Grease | Love Story | Taxi Driver // Sorti en 1972.
== dra 1970 3 César et Rosalie
Quel acteur joue David dans « César et Rosalie » (1972) ? | Sami Frey | Yves Montand | Marlon Brando | Robert Duvall | John Travolta
Quel rôle joue Sami Frey dans « César et Rosalie » (1972) ? | David | Fredo Corleone | Mickey | Le chef des pompiers O'Hallorhan | McMurphy
== ave,dra 1970 2 Délivrance
Quel acteur joue Lewis Medlock dans « Délivrance » (1972) ? | Burt Reynolds | Jon Voight | Steve McQueen | Ryan O'Neal | Robert Redford
Quel rôle joue Burt Reynolds dans « Délivrance » (1972) ? | Lewis Medlock | Ed Gentry | Louis Dega | Le capitaine Willard | Pierrot
Dans quel film Burt Reynolds joue-t-il Lewis Medlock ? | Délivrance | Jeremiah Johnson | Barry Lyndon | Papillon | Taxi Driver // Sorti en 1972.
Quel acteur joue Ed Gentry dans « Délivrance » (1972) ? | Jon Voight | Burt Reynolds | Dustin Hoffman | Al Pacino | Mark Hamill // Aussi dans « Mission : Impossible » (1996).
Quel rôle joue Jon Voight dans « Délivrance » (1972) ? | Ed Gentry | Lewis Medlock | Louis Dega | Bambino | Sonny Wortzik
Dans quel film Jon Voight joue-t-il Ed Gentry ? | Délivrance | Tomb Raider | Mission : Impossible | Jeremiah Johnson | Barry Lyndon // Sorti en 1972.
Quel film réunit Burt Reynolds et Jon Voight ? | Délivrance | Jeremiah Johnson | Barry Lyndon | Papillon | L'Espion qui m'aimait // Sorti en 1972.
== com,hor 1970 2 Frankenstein Junior
Quel acteur joue le docteur Frankenstein dans « Frankenstein Junior » (1974) ? | Gene Wilder | Marty Feldman | Peter Boyle | Gérard Depardieu | Michel Blanc // Aussi dans « Charlie et la Chocolaterie » (1971).
Quel film réunit Gene Wilder et Marty Feldman ? | Frankenstein Junior | Grease | Mon nom est Personne | La Malédiction | Les Valseuses // Sorti en 1974.
== com,hor 1970 3 Frankenstein Junior
Quel acteur joue Igor dans « Frankenstein Junior » (1974) ? | Marty Feldman | Gene Wilder | Peter Boyle | Paul Newman | Peter Ostrum
Quel rôle joue Marty Feldman dans « Frankenstein Junior » (1974) ? | Igor | Le monstre | Leatherface | Le capitaine Dallas | Le docteur Loomis
Dans quel film Marty Feldman joue-t-il Igor ? | Frankenstein Junior | La Folie des grandeurs | L'Arnaque | Le Grand Blond avec une chaussure noire | L'Exorciste // Sorti en 1974.
Quel acteur joue le monstre dans « Frankenstein Junior » (1974) ? | Peter Boyle | Gene Wilder | Marty Feldman | Louis de Funès | Michael York
Quel rôle joue Peter Boyle dans « Frankenstein Junior » (1974) ? | Le monstre | Igor | François Perrin | Jack Beauregard | Gérard Duchemin
== pol,act 1970 2 French Connection
Quel acteur joue Popeye Doyle dans « French Connection » (1971) ? | Gene Hackman | Roy Scheider | Fernando Rey | John Saxon | Robert De Niro // Aussi dans « Superman » (1978).
Quel rôle joue Gene Hackman dans « French Connection » (1971) ? | Popeye Doyle | Buddy Russo | Alain Charnier | Johnny Hooker | Jonathan E.
Dans quel film Gene Hackman joue-t-il Popeye Doyle ? | French Connection | Superman | L'Inspecteur Harry | Peur sur la ville | Serpico // Sorti en 1971.
Quel acteur joue Buddy Russo dans « French Connection » (1971) ? | Roy Scheider | Gene Hackman | Fernando Rey | Alain Delon | Bourvil // Aussi dans « Les Dents de la mer » (1975).
Quel rôle joue Roy Scheider dans « French Connection » (1971) ? | Buddy Russo | Popeye Doyle | Alain Charnier | Le commissaire Letellier | Hercule Poirot
Dans quel film Roy Scheider joue-t-il Buddy Russo ? | French Connection | Les Dents de la mer | Peur sur la ville | L'Inspecteur Harry | Le Parrain 2 // Sorti en 1971.
Quel film réunit Gene Hackman et Roy Scheider ? | French Connection | Peur sur la ville | L'Inspecteur Harry | Vivre et laisser mourir | Taxi Driver // Sorti en 1971.
== pol,act 1970 3 French Connection
Quel acteur joue Alain Charnier dans « French Connection » (1971) ? | Fernando Rey | Gene Hackman | Roy Scheider | Jean-Paul Belmondo | Clint Eastwood
Quel rôle joue Fernando Rey dans « French Connection » (1971) ? | Alain Charnier | Popeye Doyle | Buddy Russo | Le commissaire Letellier | Sonny Wortzik
== com,dra 1970 1 Grease
Quel acteur joue Danny Zuko dans « Grease » (1978) ? | John Travolta | Woody Allen | Patrick Dewaere | Warren Beatty | Michel Blanc // Aussi dans « La Fièvre du samedi soir » (1977).
Quel rôle joue John Travolta dans « Grease » (1978) ? | Danny Zuko | Jean-Claude | Alex DeLarge | Oliver Barrett | Don Salluste
Dans quel film John Travolta joue-t-il Danny Zuko ? | Grease | La Fièvre du samedi soir | Volte-face | Annie Hall | Les Valseuses // Sorti en 1978.
Quel film réunit John Travolta et Olivia Newton-John ? | Grease | Annie Hall | Les Valseuses | Vol au-dessus d'un nid de coucou | Serpico // Sorti en 1978.
== dra 1970 1 Grease
Quel acteur joue à la fois dans « Grease » et dans « La Fièvre du samedi soir » ? | John Travolta | Gérard Depardieu | Woody Allen | Jack Nicholson | Bud Spencer
== com,dra 1970 2 Grease
Quelle actrice joue Sandy dans « Grease » (1978) ? | Olivia Newton-John | Stockard Channing | Diane Keaton | Miou-Miou | Meryl Streep
Quel rôle joue Olivia Newton-John dans « Grease » (1978) ? | Sandy | Betty Rizzo | Marie-Ange | Adrian | Susan Franklin
Dans quel film Olivia Newton-John joue-t-elle Sandy ? | Grease | Les Valseuses | Annie Hall | Apocalypse Now | Charlie et la Chocolaterie // Sorti en 1978.
Quelle actrice joue Betty Rizzo dans « Grease » (1978) ? | Stockard Channing | Olivia Newton-John | Diane Keaton | Miou-Miou | Meryl Streep
Quel rôle joue Stockard Channing dans « Grease » (1978) ? | Betty Rizzo | Sandy | Annabel Andrews | Linda | Nathalie
== hor 1970 1 Halloween, la nuit des masques
Quelle actrice joue Laurie Strode dans « Halloween, la nuit des masques » (1978) ? | Jamie Lee Curtis | Sigourney Weaver | Jessica Harper | Isabelle Adjani | Lee Remick // Aussi dans « True Lies » (1994).
Quel rôle joue Jamie Lee Curtis dans « Halloween, la nuit des masques » (1978) ? | Laurie Strode | Lucy Harker | Regan | Laura Baxter | Dona Juana
Dans quel film Jamie Lee Curtis joue-t-elle Laurie Strode ? | Halloween, la nuit des masques | Un fauteuil pour deux | À couteaux tirés | Massacre à la tronçonneuse | Amityville, la maison du diable // Sorti en 1978.
Quel film réunit Jamie Lee Curtis et Donald Pleasence ? | Halloween, la nuit des masques | La Malédiction | L'Exorciste | Ne vous retournez pas | The Wicker Man // Sorti en 1978.
{Citrouille d'Halloween}{Dague}Quelle actrice a été révélée par ce film d'horreur de 1978 ? | Jamie Lee Curtis | Sissy Spacek | Linda Blair | Sigourney Weaver | Mia Farrow // « Halloween », de John Carpenter.
== hor 1970 2 Halloween, la nuit des masques
Quel acteur joue le docteur Loomis dans « Halloween, la nuit des masques » (1978) ? | Donald Pleasence | Gunnar Hansen | Gregory Peck | Jason Miller | John Travolta
Quel rôle joue Donald Pleasence dans « Halloween, la nuit des masques » (1978) ? | Le docteur Loomis | George Lutz | Le sergent Howie | Le monstre | Leatherface
Dans quel film Donald Pleasence joue-t-il le docteur Loomis ? | Halloween, la nuit des masques | Ne vous retournez pas | La Malédiction | Les Dents de la mer | Amityville, la maison du diable // Sorti en 1978.
== ave,dra 1970 2 Jeremiah Johnson
Quel acteur joue Jeremiah Johnson dans « Jeremiah Johnson » (1972) ? | Robert Redford | Ryan O'Neal | Dustin Hoffman | Michael York | Richard Kiel // Aussi dans « L'Arnaque » (1973).
== ave,fan 1970 1 King Kong
Quelle actrice joue Dwan dans « King Kong » (1976) ? | Jessica Lange | Carrie Fisher | Alice Sapritch | Jessica Harper | Jodie Foster // Aussi dans « Tootsie » (1982).
Quel rôle joue Jessica Lange dans « King Kong » (1976) ? | Dwan | Margiana | Anya Amasova | Betty Logan | Cristina
Dans quel film Jessica Lange joue-t-elle Dwan ? | King Kong | Tootsie | Superman | Le Voyage fantastique de Sinbad | Monty Python : Sacré Graal ! // Sorti en 1976.
Quel acteur joue Jack Prescott dans « King Kong » (1976) ? | Jeff Bridges | Charles Grodin | Tom Baker | Graham Chapman | Gene Hackman // Aussi dans « Tron » (1982).
Quel rôle joue Jeff Bridges dans « King Kong » (1976) ? | Jack Prescott | Fred Wilson | Le sorcier Koura | Lex Luthor | Le roi Arthur
Dans quel film Jeff Bridges joue-t-il Jack Prescott ? | King Kong | Iron Man | The Big Lebowski | Le Voyage fantastique de Sinbad | Monty Python : Sacré Graal ! // Sorti en 1976.
Quel film réunit Jessica Lange et Jeff Bridges ? | King Kong | Superman | Monty Python : Sacré Graal ! | Le Voyage fantastique de Sinbad | Les Trois Mousquetaires // Sorti en 1976.
{Gorille}{États-Unis}Quelle actrice a débuté au cinéma dans ce film en 1976 ? | Jessica Lange | Meryl Streep | Sigourney Weaver | Faye Dunaway | Diane Keaton // Le film est « King Kong ».
== ave,fan 1970 2 King Kong
Quel acteur joue Fred Wilson dans « King Kong » (1976) ? | Charles Grodin | Jeff Bridges | Christopher Reeve | Graham Chapman | Tom Baker
Quel rôle joue Charles Grodin dans « King Kong » (1976) ? | Fred Wilson | Jack Prescott | Jor-El | Le sorcier Koura | Lancelot
== dra 1970 1 Kramer contre Kramer
Quel acteur joue Ted Kramer dans « Kramer contre Kramer » (1979) ? | Dustin Hoffman | Robert Redford | Al Pacino | Robert De Niro | Donald Sutherland // Aussi dans « Papillon » (1973).
Quelle actrice joue Joanna Kramer dans « Kramer contre Kramer » (1979) ? | Meryl Streep | Miou-Miou | Marisa Berenson | Romy Schneider | Diane Keaton // Aussi dans « Don't Look Up : Déni cosmique » (2021).
Quel film réunit Dustin Hoffman et Meryl Streep ? | Kramer contre Kramer | La Tour infernale | Vol au-dessus d'un nid de coucou | Le Parrain | Délivrance // Sorti en 1979.
== com 1970 1 L'Aile ou la Cuisse
Quel acteur joue Charles Duchemin dans « L'Aile ou la Cuisse » (1976) ? | Louis de Funès | Coluche | Julien Guiomar | David Tomlinson | Claude Brasseur // Aussi dans « La Soupe aux choux » (1981).
Quel rôle joue Louis de Funès dans « L'Aile ou la Cuisse » (1976) ? | Charles Duchemin | Gérard Duchemin | Jacques Tricatel | Le roi Arthur | François Perrin
Dans quel film Louis de Funès joue-t-il Charles Duchemin ? | L'Aile ou la Cuisse | La Folie des grandeurs | La Soupe aux choux | Un éléphant ça trompe énormément | Annie Hall // Sorti en 1976.
Quel acteur joue Gérard Duchemin dans « L'Aile ou la Cuisse » (1976) ? | Coluche | Louis de Funès | Julien Guiomar | Gene Wilder | Paul Newman // Aussi dans « Tchao Pantin » (1983).
Quel rôle joue Coluche dans « L'Aile ou la Cuisse » (1976) ? | Gérard Duchemin | Charles Duchemin | Jacques Tricatel | Danny Zuko | Willy Wonka
Dans quel film Coluche joue-t-il Gérard Duchemin ? | L'Aile ou la Cuisse | Tchao Pantin | Le Grand Blond avec une chaussure noire | Les Bronzés font du ski | Grease // Sorti en 1976.
Quel film réunit Louis de Funès et Coluche ? | L'Aile ou la Cuisse | Les Bronzés font du ski | Un éléphant ça trompe énormément | Monty Python : Sacré Graal ! | La Cage aux folles // Sorti en 1976.
Quel acteur joue à la fois dans « L'Aile ou la Cuisse » et dans « La Folie des grandeurs » ? | Louis de Funès | Julien Guiomar | Coluche | Paul Newman | Charlton Heston
== com 1970 2 L'Aile ou la Cuisse
Quel acteur joue Jacques Tricatel dans « L'Aile ou la Cuisse » (1976) ? | Julien Guiomar | Louis de Funès | Coluche | David Tomlinson | Jean Rochefort
Quel rôle joue Julien Guiomar dans « L'Aile ou la Cuisse » (1976) ? | Jacques Tricatel | Charles Duchemin | Gérard Duchemin | Bambino | François Perrin
== fan,com 1970 2 L'Apprentie sorcière
Quelle actrice joue Eglantine Price dans « L'Apprentie sorcière » (1971) ? | Angela Lansbury | Julie Christie | Jodie Foster | Faye Dunaway | Jessica Lange
Quel rôle joue Angela Lansbury dans « L'Apprentie sorcière » (1971) ? | Eglantine Price | Annabel Andrews | Betty Logan | Dwan | Phoenix
Dans quel film Angela Lansbury joue-t-elle Eglantine Price ? | L'Apprentie sorcière | Un vendredi dingue, dingue, dingue | Charlie et la Chocolaterie | Monty Python : Sacré Graal ! | Le ciel peut attendre // Sorti en 1971.
Quel film réunit Angela Lansbury et David Tomlinson ? | L'Apprentie sorcière | Un vendredi dingue, dingue, dingue | Monty Python : Sacré Graal ! | Le ciel peut attendre | Charlie et la Chocolaterie // Sorti en 1971.
== fan,com 1970 3 L'Apprentie sorcière
Quel acteur joue Emelius Browne dans « L'Apprentie sorcière » (1971) ? | David Tomlinson | Graham Chapman | Warren Beatty | Patrick Dewaere | Donald Sutherland
Quel rôle joue David Tomlinson dans « L'Apprentie sorcière » (1971) ? | Emelius Browne | Le roi Arthur | Willy Wonka | Victor Pivert | Winslow Leach
Dans quel film David Tomlinson joue-t-il Emelius Browne ? | L'Apprentie sorcière | Monty Python : Sacré Graal ! | Charlie et la Chocolaterie | Un vendredi dingue, dingue, dingue | Le ciel peut attendre // Sorti en 1971.
== com,pol 1970 1 L'Arnaque
Quel acteur joue Henry Gondorff dans « L'Arnaque » (1973) ? | Paul Newman | Robert Redford | Robert Shaw | Warren Beatty | Louis de Funès // Aussi dans « La Tour infernale » (1974).
Quel rôle joue Paul Newman dans « L'Arnaque » (1973) ? | Henry Gondorff | Johnny Hooker | Doyle Lonnegan | Jack Beauregard | Igor
Dans quel film Paul Newman joue-t-il Henry Gondorff ? | L'Arnaque | La Tour infernale | Mort sur le Nil | Les Trois Mousquetaires | Monty Python : Sacré Graal ! // Sorti en 1973.
Quel acteur joue Johnny Hooker dans « L'Arnaque » (1973) ? | Robert Redford | Paul Newman | Robert Shaw | Louis de Funès | Donald Sutherland // Aussi dans « Out of Africa » (1985).
Quel rôle joue Robert Redford dans « L'Arnaque » (1973) ? | Johnny Hooker | Henry Gondorff | Doyle Lonnegan | Jake Gittes | Michael Corleone
Dans quel film Robert Redford joue-t-il Johnny Hooker ? | L'Arnaque | Out of Africa | Jeremiah Johnson | L'Aile ou la Cuisse | Mon nom est Personne // Sorti en 1973.
Quel film réunit Paul Newman et Robert Redford ? | L'Arnaque | L'Apprentie sorcière | Les Valseuses | L'Inspecteur Harry | Peur sur la ville // Sorti en 1973.
== com,pol 1970 2 L'Arnaque
Quel acteur joue Doyle Lonnegan dans « L'Arnaque » (1973) ? | Robert Shaw | Paul Newman | Robert Redford | John Huston | Gene Wilder // Aussi dans « Les Dents de la mer » (1975).
Quel rôle joue Robert Shaw dans « L'Arnaque » (1973) ? | Doyle Lonnegan | Henry Gondorff | Johnny Hooker | Sal | Salomon
== act 1970 2 L'Espion qui m'aimait
Quel acteur joue à la fois dans « L'Espion qui m'aimait » et dans « L'Homme au pistolet d'or » ? | Roger Moore | Christopher Lee | Richard Kiel | Jean-Paul Belmondo | Martin Sheen
== act,ave 1970 2 L'Espion qui m'aimait
Quel acteur joue James Bond dans « L'Espion qui m'aimait » (1977) ? | Roger Moore | Richard Kiel | Alain Delon | Clint Eastwood | Dustin Hoffman // Aussi dans « Moonraker » (1979).
Quel rôle joue Roger Moore dans « L'Espion qui m'aimait » (1977) ? | James Bond | Requin | Gauche | Bambino | Le colonel Kurtz
Dans quel film Roger Moore joue-t-il James Bond ? | L'Espion qui m'aimait | Soleil rouge | Mon nom est Personne | Superman | L'Homme qui voulut être roi // Sorti en 1977.
Quel film réunit Roger Moore et Barbara Bach ? | L'Espion qui m'aimait | Soleil rouge | La Folie des grandeurs | Little Big Man | La Guerre des étoiles // Sorti en 1977.
== act,ave 1970 3 L'Espion qui m'aimait
Quelle actrice joue Anya Amasova dans « L'Espion qui m'aimait » (1977) ? | Barbara Bach | Faye Dunaway | Talia Shire | Caroline Munro | Marisa Berenson
Quel rôle joue Barbara Bach dans « L'Espion qui m'aimait » (1977) ? | Anya Amasova | Constance Bonacieux | Solitaire | Dona Juana | La princesse Leia
Dans quel film Barbara Bach joue-t-elle Anya Amasova ? | L'Espion qui m'aimait | Soleil rouge | Barry Lyndon | La Guerre des étoiles | Le Voyage fantastique de Sinbad // Sorti en 1977.
Quel acteur joue Requin dans « L'Espion qui m'aimait » (1977) ? | Richard Kiel | Roger Moore | Alain Delon | Robert Redford | Michael York
Quel rôle joue Richard Kiel dans « L'Espion qui m'aimait » (1977) ? | Requin | James Bond | Gauche | Le chef Brody | Don Salluste
== hor 1970 1 L'Exorciste
Quelle actrice joue Regan dans « L'Exorciste » (1973) ? | Linda Blair | Ellen Burstyn | Julie Christie | Jessica Harper | Jamie Lee Curtis
Quel rôle joue Linda Blair dans « L'Exorciste » (1973) ? | Regan | Chris MacNeil | Phoenix | Laura Baxter | Kathy Lutz
Dans quel film Linda Blair joue-t-elle Regan ? | L'Exorciste | Carrie au bal du diable | La Malédiction | Ne vous retournez pas | Nosferatu, fantôme de la nuit // Sorti en 1973.
Quel film réunit Linda Blair et Max von Sydow ? | L'Exorciste | Les Dents de la mer | Alien, le huitième passager | Ne vous retournez pas | Halloween, la nuit des masques // Sorti en 1973.
== hor 1970 2 L'Exorciste
Quel acteur joue le père Merrin dans « L'Exorciste » (1973) ? | Max von Sydow | Jason Miller | Gene Wilder | Paul Williams | John Travolta
Quel rôle joue Max von Sydow dans « L'Exorciste » (1973) ? | Le père Merrin | Le père Karras | Dracula | Matt Hooper | John Baxter
Dans quel film Max von Sydow joue-t-il le père Merrin ? | L'Exorciste | Nosferatu, fantôme de la nuit | La Malédiction | Carrie au bal du diable | Phantom of the Paradise // Sorti en 1973.
Quelle actrice joue Chris MacNeil dans « L'Exorciste » (1973) ? | Ellen Burstyn | Linda Blair | Jamie Lee Curtis | Jessica Harper | Julie Christie
Quel rôle joue Ellen Burstyn dans « L'Exorciste » (1973) ? | Chris MacNeil | Regan | Laura Baxter | Margaret White | Phoenix
== hor 1970 3 L'Exorciste
Quel acteur joue le père Karras dans « L'Exorciste » (1973) ? | Jason Miller | Max von Sydow | James Brolin | Richard Dreyfuss | Gene Wilder
Quel rôle joue Jason Miller dans « L'Exorciste » (1973) ? | Le père Karras | Le père Merrin | George Lutz | Swan | Le docteur Loomis
== act 1970 2 L'Homme au pistolet d'or
Quel acteur joue James Bond dans « L'Homme au pistolet d'or » (1974) ? | Roger Moore | Christopher Lee | Mel Gibson | Bruce Lee | Clint Eastwood // Aussi dans « L'Espion qui m'aimait » (1977).
Quel rôle joue Roger Moore dans « L'Homme au pistolet d'or » (1974) ? | James Bond | Francisco Scaramanga | Jonathan E. | Requin | Le chef des pompiers O'Hallorhan
Dans quel film Roger Moore joue-t-il James Bond ? | L'Homme au pistolet d'or | French Connection | Mad Max | Apocalypse Now | Peur sur la ville // Sorti en 1974.
Quel acteur joue Francisco Scaramanga dans « L'Homme au pistolet d'or » (1974) ? | Christopher Lee | Roger Moore | Mel Gibson | Martin Sheen | Clint Eastwood // Aussi dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001).
Quel rôle joue Christopher Lee dans « L'Homme au pistolet d'or » (1974) ? | Francisco Scaramanga | James Bond | Le colonel Kilgore | Lee | Popeye Doyle
Dans quel film Christopher Lee joue-t-il Francisco Scaramanga ? | L'Homme au pistolet d'or | Le Seigneur des anneaux : La Communauté de l'anneau | The Wicker Man | Apocalypse Now | Vivre et laisser mourir // Sorti en 1974.
Quel film réunit Roger Moore et Christopher Lee ? | L'Homme au pistolet d'or | L'Opération Dragon | French Connection | Peur sur la ville | Apocalypse Now // Sorti en 1974.
== act 1970 3 L'Homme au pistolet d'or
Quelle actrice joue Mary Goodnight dans « L'Homme au pistolet d'or » (1974) ? | Britt Ekland | Faye Dunaway | Jane Seymour | Talia Shire | Marisa Berenson
Quel rôle joue Britt Ekland dans « L'Homme au pistolet d'or » (1974) ? | Mary Goodnight | Anya Amasova | Solitaire | Cristina | Adrian
== ave 1970 2 L'Homme qui voulut être roi
Quel acteur joue Daniel Dravot dans « L'Homme qui voulut être roi » (1975) ? | Sean Connery | Michael Caine | Christopher Plummer | Robert Redford | Jeff Bridges // Aussi dans « Le Nom de la rose » (1986).
Quel rôle joue Sean Connery dans « L'Homme qui voulut être roi » (1975) ? | Daniel Dravot | Peachy Carnehan | Rudyard Kipling | Lewis Medlock | Jack Prescott
Dans quel film Sean Connery joue-t-il Daniel Dravot ? | L'Homme qui voulut être roi | Le Nom de la rose | Highlander | Little Big Man | Les Dents de la mer // Sorti en 1975.
Quel acteur joue Peachy Carnehan dans « L'Homme qui voulut être roi » (1975) ? | Michael Caine | Sean Connery | Christopher Plummer | Christopher Reeve | William Shatner // Aussi dans « Les Fils de l'homme » (2006).
Quel rôle joue Michael Caine dans « L'Homme qui voulut être roi » (1975) ? | Peachy Carnehan | Daniel Dravot | Rudyard Kipling | Jack Prescott | Le roi Arthur
Dans quel film Michael Caine joue-t-il Peachy Carnehan ? | L'Homme qui voulut être roi | Les Fils de l'homme | The Dark Knight | Les Trois Mousquetaires | Barry Lyndon // Sorti en 1975.
Quel film réunit Sean Connery et Michael Caine ? | L'Homme qui voulut être roi | La Guerre des étoiles | Papillon | L'Espion qui m'aimait | Les Dents de la mer // Sorti en 1975.
== ave 1970 3 L'Homme qui voulut être roi
Quel acteur joue Rudyard Kipling dans « L'Homme qui voulut être roi » (1975) ? | Christopher Plummer | Sean Connery | Michael Caine | Steve McQueen | Christopher Reeve // Aussi dans « À couteaux tirés » (2019).
Quel rôle joue Christopher Plummer dans « L'Homme qui voulut être roi » (1975) ? | Rudyard Kipling | Daniel Dravot | Peachy Carnehan | Jack Prescott | Ed Gentry
== act,pol 1970 1 L'Inspecteur Harry
Quel acteur joue Harry Callahan dans « L'Inspecteur Harry » (1971) ? | Clint Eastwood | Gene Hackman | Bruce Lee | Christopher Lee | Richard Benjamin // Aussi dans « Million Dollar Baby » (2004).
== act 1970 2 L'Opération Dragon
Quel acteur joue Lee dans « L'Opération Dragon » (1973) ? | Bruce Lee | John Saxon | Jim Kelly | Sylvester Stallone | Clint Eastwood
Quel rôle joue Bruce Lee dans « L'Opération Dragon » (1973) ? | Lee | Roper | Williams | Link | L'architecte Doug Roberts
Dans quel film Bruce Lee joue-t-il Lee ? | L'Opération Dragon | La Tour infernale | Apocalypse Now | Peur sur la ville | Vivre et laisser mourir // Sorti en 1973.
Quel film réunit Bruce Lee et John Saxon ? | L'Opération Dragon | La Tour infernale | Peur sur la ville | L'Homme au pistolet d'or | French Connection // Sorti en 1973.
== act 1970 3 L'Opération Dragon
Quel acteur joue Roper dans « L'Opération Dragon » (1973) ? | John Saxon | Bruce Lee | Jim Kelly | Mel Gibson | James Caan
Quel rôle joue John Saxon dans « L'Opération Dragon » (1973) ? | Roper | Lee | Williams | Kuroda | Le docteur Kananga
Dans quel film John Saxon joue-t-il Roper ? | L'Opération Dragon | L'Homme au pistolet d'or | Rocky | Mondwest | Mad Max // Sorti en 1973.
Quel acteur joue Williams dans « L'Opération Dragon » (1973) ? | Jim Kelly | Bruce Lee | John Saxon | Gene Hackman | Roger Moore
Quel rôle joue Jim Kelly dans « L'Opération Dragon » (1973) ? | Williams | Lee | Roper | Max Rockatansky | Popeye Doyle
== sf 1970 3 L'Âge de cristal
Quel acteur joue Logan 5 dans « L'Âge de cristal » (1976) ? | Michael York | Peter Ustinov | Christopher Reeve | Yul Brynner | William Shatner // Aussi dans « Les Trois Mousquetaires » (1973).
Quel rôle joue Michael York dans « L'Âge de cristal » (1976) ? | Logan 5 | Le Vieil Homme | Claude Lacombe | Kane | Max Rockatansky
Dans quel film Michael York joue-t-il Logan 5 ? | L'Âge de cristal | Les Trois Mousquetaires | Orange mécanique | Star Trek, le film | Mad Max // Sorti en 1976.
Quelle actrice joue Jessica 6 dans « L'Âge de cristal » (1976) ? | Jenny Agutter | Joanne Samuel | Sigourney Weaver | Lois Chiles | Raquel Welch // Aussi dans « Le Loup-garou de Londres » (1981).
Quel rôle joue Jenny Agutter dans « L'Âge de cristal » (1976) ? | Jessica 6 | Loïs Lane | Ellen Ripley | La princesse Leia | Holly Goodhead
Dans quel film Jenny Agutter joue-t-elle Jessica 6 ? | L'Âge de cristal | Le Loup-garou de Londres | Alien, le huitième passager | Mondwest | Rencontres du troisième type // Sorti en 1976.
Quel acteur joue le Vieil Homme dans « L'Âge de cristal » (1976) ? | Peter Ustinov | Michael York | Yul Brynner | James Caan | Marlon Brando // Aussi dans « Mort sur le Nil » (1978).
Quel rôle joue Peter Ustinov dans « L'Âge de cristal » (1976) ? | Le Vieil Homme | Logan 5 | Le docteur McCoy | Robert Thorn | James Bond
Quel film réunit Michael York et Jenny Agutter ? | L'Âge de cristal | Orange mécanique | La Guerre des étoiles | Mondwest | Superman // Sorti en 1976.
== com 1970 1 La Cage aux folles
Quel acteur joue Albin dans « La Cage aux folles » (1978) ? | Michel Serrault | Ugo Tognazzi | Gene Wilder | Donald Sutherland | Peter Boyle // Aussi dans « Garde à vue » (1981).
Quel rôle joue Michel Serrault dans « La Cage aux folles » (1978) ? | Albin | Renato | Emelius Browne | François Perrin | Grand-père Joe
Dans quel film Michel Serrault joue-t-il Albin ? | La Cage aux folles | Garde à vue | Grease | Les Bronzés font du ski | Le Grand Blond avec une chaussure noire // Sorti en 1978.
Quel film réunit Michel Serrault et Ugo Tognazzi ? | La Cage aux folles | Les Bronzés font du ski | Monty Python : Sacré Graal ! | L'Apprentie sorcière | Les Valseuses // Sorti en 1978.
== com 1970 2 La Cage aux folles
Quel acteur joue Renato dans « La Cage aux folles » (1978) ? | Ugo Tognazzi | Michel Serrault | Coluche | Claude Brasseur | Peter Ostrum
Quel rôle joue Ugo Tognazzi dans « La Cage aux folles » (1978) ? | Renato | Albin | Emelius Browne | Johnny Hooker | Le roi Arthur
Dans quel film Ugo Tognazzi joue-t-il Renato ? | La Cage aux folles | On l'appelle Trinita | Frankenstein Junior | Mon nom est Personne | Les Trois Mousquetaires // Sorti en 1978.
== dra 1970 1 La Fièvre du samedi soir
Quel acteur joue Tony Manero dans « La Fièvre du samedi soir » (1977) ? | John Travolta | Robert De Niro | Sami Frey | Steve McQueen | Jack Nicholson // Aussi dans « Volte-face » (1997).
Quel rôle joue John Travolta dans « La Fièvre du samedi soir » (1977) ? | Tony Manero | Le colonel Kurtz | Michael Corleone | Travis Bickle | Chef Bromden
Dans quel film John Travolta joue-t-il Tony Manero ? | La Fièvre du samedi soir | Volte-face | Pulp Fiction | César et Rosalie | Grease // Sorti en 1977.
== com,ave 1970 1 La Folie des grandeurs
Quel acteur joue Don Salluste dans « La Folie des grandeurs » (1971) ? | Louis de Funès | Yves Montand | Terence Hill | Michael York | Graham Chapman // Aussi dans « L'Aile ou la Cuisse » (1976).
Quel rôle joue Louis de Funès dans « La Folie des grandeurs » (1971) ? | Don Salluste | Blaze | Jack Crabb | D'Artagnan | Jack Beauregard
Dans quel film Louis de Funès joue-t-il Don Salluste ? | La Folie des grandeurs | L'Aile ou la Cuisse | La Soupe aux choux | Les Trois Mousquetaires | Monty Python : Sacré Graal ! // Sorti en 1971.
Quel acteur joue Blaze dans « La Folie des grandeurs » (1971) ? | Yves Montand | Louis de Funès | Eric Idle | Dustin Hoffman | Oliver Reed // Aussi dans « Le Cercle rouge » (1970).
Quel rôle joue Yves Montand dans « La Folie des grandeurs » (1971) ? | Blaze | Don Salluste | D'Artagnan | Jack Crabb | Sir Robin
Dans quel film Yves Montand joue-t-il Blaze ? | La Folie des grandeurs | Jean de Florette | César et Rosalie | On l'appelle Trinita | Monty Python : Sacré Graal ! // Sorti en 1971.
Quel film réunit Louis de Funès et Yves Montand ? | La Folie des grandeurs | Les Trois Mousquetaires | Mon nom est Personne | On l'appelle Trinita | Little Big Man // Sorti en 1971.
== com,ave 1970 2 La Folie des grandeurs
Quelle actrice joue Dona Juana dans « La Folie des grandeurs » (1971) ? | Alice Sapritch | Faye Dunaway | Raquel Welch | Caroline Munro | Miou-Miou
Quel rôle joue Alice Sapritch dans « La Folie des grandeurs » (1971) ? | Dona Juana | Milady de Winter | Betty Rizzo | Eglantine Price | Anya Amasova
== sf,ave 1970 1 La Guerre des étoiles
Quel acteur joue Han Solo dans « La Guerre des étoiles » (1977) ? | Harrison Ford | Mark Hamill | Alec Guinness | William Shatner | Gene Hackman // Aussi dans « Indiana Jones et la Dernière Croisade » (1989).
Quel rôle joue Harrison Ford dans « La Guerre des étoiles » (1977) ? | Han Solo | Luke Skywalker | Obi-Wan Kenobi | Lex Luthor | Le capitaine Kirk
Dans quel film Harrison Ford joue-t-il Han Solo ? | La Guerre des étoiles | Indiana Jones et le Temple maudit | Witness | Star Trek, le film | Superman // Sorti en 1977.
Quel acteur joue Luke Skywalker dans « La Guerre des étoiles » (1977) ? | Mark Hamill | Harrison Ford | Alec Guinness | Gene Hackman | William Shatner // Aussi dans « L'Empire contre-attaque » (1980).
Quel rôle joue Mark Hamill dans « La Guerre des étoiles » (1977) ? | Luke Skywalker | Han Solo | Obi-Wan Kenobi | Lex Luthor | Spock
Dans quel film Mark Hamill joue-t-il Luke Skywalker ? | La Guerre des étoiles | Star Trek, le film | Superman | Moonraker | Papillon // Sorti en 1977.
Quel film réunit Harrison Ford et Mark Hamill ? | La Guerre des étoiles | Superman | Star Trek, le film | L'Âge de cristal | L'Homme qui voulut être roi // Sorti en 1977.
Quel métier faisait Harrison Ford avant de devenir célèbre avec « La Guerre des étoiles » ? | Menuisier | Boulanger | Pilote de ligne | Facteur | Dentiste
== sf,ave 1970 2 La Guerre des étoiles
Quelle actrice joue la princesse Leia dans « La Guerre des étoiles » (1977) ? | Carrie Fisher | Caroline Munro | Faye Dunaway | Sigourney Weaver | Marisa Berenson // Aussi dans « Les Blues Brothers » (1980).
Quel rôle joue Carrie Fisher dans « La Guerre des étoiles » (1977) ? | La princesse Leia | Anya Amasova | Holly Goodhead | Constance Bonacieux | Dona Juana
== sf,ave 1970 3 La Guerre des étoiles
Quel acteur joue Obi-Wan Kenobi dans « La Guerre des étoiles » (1977) ? | Alec Guinness | Harrison Ford | Mark Hamill | William Shatner | Christopher Reeve
Quel rôle joue Alec Guinness dans « La Guerre des étoiles » (1977) ? | Obi-Wan Kenobi | Han Solo | Luke Skywalker | Jor-El | Le docteur McCoy
Quel acteur joue le gouverneur Tarkin dans « La Guerre des étoiles » (1977) ? | Peter Cushing | Harrison Ford | Mark Hamill | Christopher Reeve | DeForest Kelley
== hor 1970 2 La Malédiction
Quel acteur joue Robert Thorn dans « La Malédiction » (1976) ? | Gregory Peck | James Brolin | John Travolta | Paul Williams | Tom Skerritt
Quel rôle joue Gregory Peck dans « La Malédiction » (1976) ? | Robert Thorn | Dracula | John Baxter | Le père Merrin | Le chef Brody
Dans quel film Gregory Peck joue-t-il Robert Thorn ? | La Malédiction | L'Exorciste | Carrie au bal du diable | Nosferatu, fantôme de la nuit | Massacre à la tronçonneuse // Sorti en 1976.
Quel film réunit Gregory Peck et Lee Remick ? | La Malédiction | Halloween, la nuit des masques | Amityville, la maison du diable | Alien, le huitième passager | Nosferatu, fantôme de la nuit // Sorti en 1976.
== hor 1970 3 La Malédiction
Quelle actrice joue Katherine Thorn dans « La Malédiction » (1976) ? | Lee Remick | Marilyn Burns | Linda Blair | Sigourney Weaver | Jessica Harper
Quel rôle joue Lee Remick dans « La Malédiction » (1976) ? | Katherine Thorn | Laurie Strode | Regan | Laura Baxter | Lucy Harker
Dans quel film Lee Remick joue-t-elle Katherine Thorn ? | La Malédiction | Massacre à la tronçonneuse | Amityville, la maison du diable | Carrie au bal du diable | Alien, le huitième passager // Sorti en 1976.
== act,dra 1970 1 La Tour infernale
Quel acteur joue le chef des pompiers O'Hallorhan dans « La Tour infernale » (1974) ? | Steve McQueen | Paul Newman | Sylvester Stallone | Marlon Brando | Donald Sutherland // Aussi dans « Papillon » (1973).
Quel rôle joue Steve McQueen dans « La Tour infernale » (1974) ? | Le chef des pompiers O'Hallorhan | L'architecte Doug Roberts | Mickey | Le colonel Kurtz | Le commissaire Letellier
Dans quel film Steve McQueen joue-t-il le chef des pompiers O'Hallorhan ? | La Tour infernale | Papillon | Apocalypse Now | Rocky | Ne vous retournez pas // Sorti en 1974.
Quel acteur joue l'architecte Doug Roberts dans « La Tour infernale » (1974) ? | Paul Newman | Steve McQueen | Marlon Brando | Sylvester Stallone | Robert De Niro // Aussi dans « L'Arnaque » (1973).
Quel rôle joue Paul Newman dans « La Tour infernale » (1974) ? | L'architecte Doug Roberts | Le chef des pompiers O'Hallorhan | Le capitaine Willard | Mickey | Oliver Barrett
Dans quel film Paul Newman joue-t-il l'architecte Doug Roberts ? | La Tour infernale | L'Arnaque | Apocalypse Now | Rocky | Orange mécanique // Sorti en 1974.
Quel film réunit Steve McQueen et Paul Newman ? | La Tour infernale | Apocalypse Now | Rocky | L'Inspecteur Harry | Voyage au bout de l'enfer // Sorti en 1974.
== dra 1970 1 La Tour infernale
Quel acteur joue à la fois dans « La Tour infernale » et dans « Papillon » ? | Steve McQueen | Paul Newman | Dustin Hoffman | Marlon Brando | Burt Young
== act,dra 1970 2 La Tour infernale
Quelle actrice joue Susan Franklin dans « La Tour infernale » (1974) ? | Faye Dunaway | Barbara Bach | Diane Keaton | Julie Christie | Meryl Streep // Aussi dans « Les Trois Mousquetaires » (1973).
Quel rôle joue Faye Dunaway dans « La Tour infernale » (1974) ? | Susan Franklin | Adrian | Mary Goodnight | Anya Amasova | Iris
== pol 1970 2 Le Cercle rouge
Quel acteur joue Corey dans « Le Cercle rouge » (1970) ? | Alain Delon | Bourvil | Yves Montand | Robert Redford | Robert De Niro // Aussi dans « Borsalino » (1970).
Quel rôle joue Alain Delon dans « Le Cercle rouge » (1970) ? | Corey | Le commissaire Mattei | Jansen | Vito Corleone | Alain Charnier
Dans quel film Alain Delon joue-t-il Corey ? | Le Cercle rouge | Borsalino | Soleil rouge | L'Arnaque | Soleil vert // Sorti en 1970.
Quel film réunit Alain Delon et Bourvil ? | Le Cercle rouge | Le Parrain 2 | Chinatown | Mort sur le Nil | Le Crime de l'Orient-Express // Sorti en 1970.
Quel acteur joue à la fois dans « Le Cercle rouge » et dans « Borsalino » ? | Alain Delon | Bourvil | Jean-Paul Belmondo | Clint Eastwood | Paul Newman
== pol 1970 3 Le Cercle rouge
Quel acteur joue le commissaire Mattei dans « Le Cercle rouge » (1970) ? | Bourvil | Alain Delon | Yves Montand | Albert Finney | Al Pacino
Quel rôle joue Bourvil dans « Le Cercle rouge » (1970) ? | Le commissaire Mattei | Corey | Jansen | Hercule Poirot | Le commissaire Letellier
Dans quel film Bourvil joue-t-il le commissaire Mattei ? | Le Cercle rouge | Le Parrain 2 | Le Crime de l'Orient-Express | French Connection | Un après-midi de chien // Sorti en 1970.
Quel acteur joue Jansen dans « Le Cercle rouge » (1970) ? | Yves Montand | Alain Delon | Bourvil | Harvey Keitel | Robert Shaw // Aussi dans « Jean de Florette » (1986).
Quel rôle joue Yves Montand dans « Le Cercle rouge » (1970) ? | Jansen | Corey | Le commissaire Mattei | Sport | Le colonel Arbuthnot
== pol 1970 2 Le Crime de l'Orient-Express
Quel acteur joue Hercule Poirot dans « Le Crime de l'Orient-Express » (1974) ? | Albert Finney | Sean Connery | Alain Delon | Clint Eastwood | Gene Hackman // Aussi dans « Erin Brockovich, seule contre tous » (2000).
Quel rôle joue Albert Finney dans « Le Crime de l'Orient-Express » (1974) ? | Hercule Poirot | Le colonel Arbuthnot | Jansen | François Capella | Robert Thorn
Dans quel film Albert Finney joue-t-il Hercule Poirot ? | Le Crime de l'Orient-Express | Big Fish | Erin Brockovich, seule contre tous | Borsalino | Serpico // Sorti en 1974.
Quel film réunit Albert Finney et Lauren Bacall ? | Le Crime de l'Orient-Express | L'Arnaque | Le Parrain | Le Cercle rouge | Borsalino // Sorti en 1974.
== pol 1970 3 Le Crime de l'Orient-Express
Quelle actrice joue Mme Hubbard dans « Le Crime de l'Orient-Express » (1974) ? | Lauren Bacall | Ingrid Bergman | Jodie Foster | Faye Dunaway | Julie Christie
Quel rôle joue Lauren Bacall dans « Le Crime de l'Orient-Express » (1974) ? | Mme Hubbard | Greta Ohlsson | Jacqueline de Bellefort | Kay Adams | Evelyn Mulwray
Dans quel film Lauren Bacall joue-t-elle Mme Hubbard ? | Le Crime de l'Orient-Express | Le Parrain | Serpico | L'Arnaque | Le Cercle rouge // Sorti en 1974.
Quel acteur joue le colonel Arbuthnot dans « Le Crime de l'Orient-Express » (1974) ? | Sean Connery | Albert Finney | James Caan | Peter Ustinov | Jean-Paul Belmondo // Aussi dans « Rock » (1996).
Quel rôle joue Sean Connery dans « Le Crime de l'Orient-Express » (1974) ? | Le colonel Arbuthnot | Hercule Poirot | Travis Bickle | François Capella | Sonny Wortzik
Quelle actrice joue Greta Ohlsson dans « Le Crime de l'Orient-Express » (1974) ? | Ingrid Bergman | Lauren Bacall | Mia Farrow | Diane Keaton | Jodie Foster
Quel rôle joue Ingrid Bergman dans « Le Crime de l'Orient-Express » (1974) ? | Greta Ohlsson | Mme Hubbard | Evelyn Mulwray | Jacqueline de Bellefort | Iris
== com 1970 1 Le Grand Blond avec une chaussure noire
Quel acteur joue François Perrin dans « Le Grand Blond avec une chaussure noire » (1972) ? | Pierre Richard | Bernard Blier | Jean Rochefort | Donald Sutherland | Michel Blanc // Aussi dans « La Chèvre » (1981).
Quel rôle joue Pierre Richard dans « Le Grand Blond avec une chaussure noire » (1972) ? | François Perrin | Milan | Le colonel Toulouse | Doyle Lonnegan | Jean-Claude Dusse
Dans quel film Pierre Richard joue-t-il François Perrin ? | Le Grand Blond avec une chaussure noire | Les Fugitifs | Les Compères | L'Aile ou la Cuisse | Frankenstein Junior // Sorti en 1972.
Quel film réunit Pierre Richard et Mireille Darc ? | Le Grand Blond avec une chaussure noire | La Cage aux folles | L'Arnaque | Les Trois Mousquetaires | Le ciel peut attendre // Sorti en 1972.
== com 1970 2 Le Grand Blond avec une chaussure noire
Quelle actrice joue Christine dans « Le Grand Blond avec une chaussure noire » (1972) ? | Mireille Darc | Olivia Newton-John | Faye Dunaway | Julie Christie | Marie-Anne Chazel
Quel rôle joue Mireille Darc dans « Le Grand Blond avec une chaussure noire » (1972) ? | Christine | Mme Pendrake | Betty Logan | Nathalie | Ellen Andrews
Dans quel film Mireille Darc joue-t-elle Christine ? | Le Grand Blond avec une chaussure noire | Le ciel peut attendre | L'Apprentie sorcière | Les Trois Mousquetaires | Un vendredi dingue, dingue, dingue // Sorti en 1972.
Quel acteur joue Milan dans « Le Grand Blond avec une chaussure noire » (1972) ? | Bernard Blier | Pierre Richard | Jean Rochefort | John Travolta | Graham Chapman
Quel rôle joue Bernard Blier dans « Le Grand Blond avec une chaussure noire » (1972) ? | Milan | François Perrin | Le colonel Toulouse | D'Artagnan | Don Salluste
Quel acteur joue le colonel Toulouse dans « Le Grand Blond avec une chaussure noire » (1972) ? | Jean Rochefort | Pierre Richard | Bernard Blier | Patrick Dewaere | Warren Beatty // Aussi dans « Un éléphant ça trompe énormément » (1976).
Quel rôle joue Jean Rochefort dans « Le Grand Blond avec une chaussure noire » (1972) ? | Le colonel Toulouse | François Perrin | Milan | Jean-Claude | Henry Gondorff
== com 1970 3 Le Grand Blond avec une chaussure noire
Quel acteur joue à la fois dans « Le Grand Blond avec une chaussure noire » et dans « Un éléphant ça trompe énormément » ? | Jean Rochefort | Guy Bedos | Pierre Richard | John Cleese | Terence Hill
== pol,dra 1970 1 Le Parrain
Quel acteur joue Vito Corleone dans « Le Parrain » (1972) ? | Marlon Brando | Al Pacino | James Caan | Robert De Niro | Harvey Keitel // Aussi dans « Apocalypse Now » (1979).
Quel rôle joue Marlon Brando dans « Le Parrain » (1972) ? | Vito Corleone | Michael Corleone | Sonny Corleone | Sonny Wortzik | Travis Bickle
Dans quel film Marlon Brando joue-t-il Vito Corleone ? | Le Parrain | Apocalypse Now | Superman | Un après-midi de chien | Taxi Driver // Sorti en 1972.
Quel acteur joue Michael Corleone dans « Le Parrain » (1972) ? | Al Pacino | Marlon Brando | James Caan | John Cazale | Robert De Niro // Aussi dans « House of Gucci » (2021).
Quel rôle joue Al Pacino dans « Le Parrain » (1972) ? | Michael Corleone | Vito Corleone | Sonny Corleone | Sport | Sonny Wortzik
Dans quel film Al Pacino joue-t-il Michael Corleone ? | Le Parrain | Heat | Serpico | Taxi Driver | Un après-midi de chien // Sorti en 1972.
Quel film réunit Marlon Brando et Al Pacino ? | Le Parrain | Taxi Driver | César et Rosalie | Ne vous retournez pas | La Fièvre du samedi soir // Sorti en 1972.
{Cheval}{Lit}Quel acteur a refusé son Oscar pour son rôle dans ce film de 1972 ? | Marlon Brando | Al Pacino | James Caan | Robert Duvall | Robert De Niro // « Le Parrain ».
== pol,dra 1970 2 Le Parrain
Quel acteur joue Sonny Corleone dans « Le Parrain » (1972) ? | James Caan | Marlon Brando | Al Pacino | John Cazale | Robert De Niro // Aussi dans « Misery » (1990).
Quel rôle joue James Caan dans « Le Parrain » (1972) ? | Sonny Corleone | Vito Corleone | Michael Corleone | Travis Bickle | Sal
Quel acteur joue Tom Hagen dans « Le Parrain » (1972) ? | Robert Duvall | Marlon Brando | Al Pacino | John Cazale | Robert De Niro // Aussi dans « Apocalypse Now » (1979).
Quel rôle joue Robert Duvall dans « Le Parrain » (1972) ? | Tom Hagen | Vito Corleone | Michael Corleone | Le jeune Vito Corleone | Travis Bickle
Quelle actrice joue Kay Adams dans « Le Parrain » (1972) ? | Diane Keaton | Cybill Shepherd | Lauren Bacall | Romy Schneider | Ali MacGraw // Aussi dans « Annie Hall » (1977).
Quel acteur joue à la fois dans « Le Parrain » et dans « Un après-midi de chien » ? | Al Pacino | Marlon Brando | Robert De Niro | Martin Sheen | Donald Sutherland
== pol,dra 1970 1 Le Parrain 2
Quel acteur joue Michael Corleone dans « Le Parrain 2 » (1974) ? | Al Pacino | Robert De Niro | John Cazale | Marlon Brando | Harvey Keitel // Aussi dans « House of Gucci » (2021).
Quel rôle joue Al Pacino dans « Le Parrain 2 » (1974) ? | Michael Corleone | Le jeune Vito Corleone | Fredo Corleone | Travis Bickle | Sonny Wortzik
Dans quel film Al Pacino joue-t-il Michael Corleone ? | Le Parrain 2 | Un après-midi de chien | Serpico | Taxi Driver | Délivrance // Sorti en 1974.
Quel acteur joue le jeune Vito Corleone dans « Le Parrain 2 » (1974) ? | Robert De Niro | Al Pacino | John Cazale | Harvey Keitel | Marlon Brando // Aussi dans « Taxi Driver » (1976).
Quel rôle joue Robert De Niro dans « Le Parrain 2 » (1974) ? | Le jeune Vito Corleone | Michael Corleone | Fredo Corleone | Sport | Tom Hagen
Dans quel film Robert De Niro joue-t-il le jeune Vito Corleone ? | Le Parrain 2 | Raging Bull | Heat | Taxi Driver | Le Parrain // Sorti en 1974.
Quel film réunit Al Pacino et Robert De Niro ? | Le Parrain 2 | César et Rosalie | Les Valseuses | Grease | La Fièvre du samedi soir // Sorti en 1974.
Quel acteur joue à la fois dans « Le Parrain 2 » et dans « Taxi Driver » ? | Robert De Niro | Al Pacino | John Cazale | James Caan | Jack Nicholson
== pol,dra 1970 2 Le Parrain 2
Quel acteur joue Fredo Corleone dans « Le Parrain 2 » (1974) ? | John Cazale | Al Pacino | Robert De Niro | James Caan | Harvey Keitel // Aussi dans « Un après-midi de chien » (1975).
Quel rôle joue John Cazale dans « Le Parrain 2 » (1974) ? | Fredo Corleone | Michael Corleone | Le jeune Vito Corleone | Sal | Travis Bickle
Quel acteur joue à la fois dans « Le Parrain 2 » et dans « Serpico » ? | Al Pacino | Robert De Niro | John Cazale | James Caan | Yves Montand
== fan,ave 1970 3 Le Voyage fantastique de Sinbad
Quel acteur joue Sinbad dans « Le Voyage fantastique de Sinbad » (1973) ? | John Phillip Law | Tom Baker | Graham Chapman | Gene Hackman | Jeff Bridges
Quelle actrice joue Margiana dans « Le Voyage fantastique de Sinbad » (1973) ? | Caroline Munro | Margot Kidder | Jessica Lange | Carrie Fisher | Piper Laurie
Quel rôle joue Caroline Munro dans « Le Voyage fantastique de Sinbad » (1973) ? | Margiana | Dwan | Loïs Lane | Margaret White | Dorothy
Dans quel film Caroline Munro joue-t-elle Margiana ? | Le Voyage fantastique de Sinbad | Superman | King Kong | Monty Python : Sacré Graal ! | La Folie des grandeurs // Sorti en 1973.
Quel acteur joue le sorcier Koura dans « Le Voyage fantastique de Sinbad » (1973) ? | Tom Baker | John Phillip Law | Christopher Reeve | Graham Chapman | Charles Grodin
Quel rôle joue Tom Baker dans « Le Voyage fantastique de Sinbad » (1973) ? | Le sorcier Koura | Le roi Arthur | Lex Luthor | Jack Prescott | Athos
Quel film réunit John Phillip Law et Caroline Munro ? | Le Voyage fantastique de Sinbad | King Kong | Superman | Monty Python : Sacré Graal ! | On l'appelle Trinita // Sorti en 1973.
== fan,com 1970 2 Le ciel peut attendre
Quel acteur joue Joe Pendleton dans « Le ciel peut attendre » (1978) ? | Warren Beatty | Gene Wilder | Graham Chapman | Louis de Funès | Dustin Hoffman
Quel rôle joue Warren Beatty dans « Le ciel peut attendre » (1978) ? | Joe Pendleton | Le roi Arthur | Willy Wonka | Emelius Browne | Bambino
Dans quel film Warren Beatty joue-t-il Joe Pendleton ? | Le ciel peut attendre | Un vendredi dingue, dingue, dingue | Charlie et la Chocolaterie | Monty Python : Sacré Graal ! | L'Apprentie sorcière // Sorti en 1978.
Quelle actrice joue Betty Logan dans « Le ciel peut attendre » (1978) ? | Julie Christie | Barbara Harris | Margot Kidder | Catherine Deneuve | Marie-Anne Chazel // Aussi dans « Ne vous retournez pas » (1973).
Quel rôle joue Julie Christie dans « Le ciel peut attendre » (1978) ? | Betty Logan | Annabel Andrews | Eglantine Price | Christine | Constance Bonacieux
Dans quel film Julie Christie joue-t-elle Betty Logan ? | Le ciel peut attendre | Ne vous retournez pas | Monty Python : Sacré Graal ! | L'Apprentie sorcière | Charlie et la Chocolaterie // Sorti en 1978.
Quel film réunit Warren Beatty et Julie Christie ? | Le ciel peut attendre | Un vendredi dingue, dingue, dingue | L'Apprentie sorcière | Monty Python : Sacré Graal ! | Charlie et la Chocolaterie // Sorti en 1978.
== com 1970 1 Les Aventures de Rabbi Jacob
Quel acteur joue Victor Pivert dans « Les Aventures de Rabbi Jacob » (1973) ? | Louis de Funès | Henri Guybet | Claude Giraud | Peter Ostrum | Gene Wilder // Aussi dans « La Folie des grandeurs » (1971).
Quel rôle joue Louis de Funès dans « Les Aventures de Rabbi Jacob » (1973) ? | Victor Pivert | Salomon | Slimane | Jérôme | Willy Wonka
Dans quel film Louis de Funès joue-t-il Victor Pivert ? | Les Aventures de Rabbi Jacob | La Soupe aux choux | La Folie des grandeurs | Le Grand Blond avec une chaussure noire | Le ciel peut attendre // Sorti en 1973.
Quel film réunit Louis de Funès et Henri Guybet ? | Les Aventures de Rabbi Jacob | Monty Python : Sacré Graal ! | Le Grand Blond avec une chaussure noire | Charlie et la Chocolaterie | L'Arnaque // Sorti en 1973.
Quel acteur joue à la fois dans « Les Aventures de Rabbi Jacob » et dans « L'Aile ou la Cuisse » ? | Louis de Funès | Julien Guiomar | Claude Giraud | John Travolta | Paul Newman
== com 1970 2 Les Aventures de Rabbi Jacob
Quel acteur joue Salomon dans « Les Aventures de Rabbi Jacob » (1973) ? | Henri Guybet | Louis de Funès | Claude Giraud | Gene Wilder | John Travolta
Quel rôle joue Henri Guybet dans « Les Aventures de Rabbi Jacob » (1973) ? | Salomon | Victor Pivert | Slimane | Bambino | Jack Crabb
Dans quel film Henri Guybet joue-t-il Salomon ? | Les Aventures de Rabbi Jacob | L'Aile ou la Cuisse | Grease | Monty Python : Sacré Graal ! | L'Apprentie sorcière // Sorti en 1973.
Quel acteur joue Slimane dans « Les Aventures de Rabbi Jacob » (1973) ? | Claude Giraud | Louis de Funès | Henri Guybet | Paul Newman | Gérard Depardieu
Quel rôle joue Claude Giraud dans « Les Aventures de Rabbi Jacob » (1973) ? | Slimane | Victor Pivert | Salomon | François Perrin | Charles Duchemin
== com 1970 1 Les Bronzés font du ski
Quel acteur joue Jean-Claude Dusse dans « Les Bronzés font du ski » (1979) ? | Michel Blanc | Gérard Jugnot | Thierry Lhermitte | Pierre Richard | Terence Hill
Quel rôle joue Michel Blanc dans « Les Bronzés font du ski » (1979) ? | Jean-Claude Dusse | Bernard | Popeye | Milan | Joe Pendleton
Dans quel film Michel Blanc joue-t-il Jean-Claude Dusse ? | Les Bronzés font du ski | La Cage aux folles | L'Aile ou la Cuisse | Un éléphant ça trompe énormément | Grease // Sorti en 1979.
Quel acteur joue Bernard dans « Les Bronzés font du ski » (1979) ? | Gérard Jugnot | Michel Blanc | Thierry Lhermitte | Henri Guybet | Louis de Funès // Aussi dans « Papy fait de la résistance » (1983).
Quel rôle joue Gérard Jugnot dans « Les Bronzés font du ski » (1979) ? | Bernard | Jean-Claude Dusse | Popeye | Athos | Emelius Browne
Dans quel film Gérard Jugnot joue-t-il Bernard ? | Les Bronzés font du ski | Papy fait de la résistance | Les Choristes | Monty Python : Sacré Graal ! | On l'appelle Trinita // Sorti en 1979.
Quel film réunit Michel Blanc et Gérard Jugnot ? | Les Bronzés font du ski | Un éléphant ça trompe énormément | La Cage aux folles | Charlie et la Chocolaterie | Little Big Man // Sorti en 1979.
== com 1970 2 Les Bronzés font du ski
Quel acteur joue Popeye dans « Les Bronzés font du ski » (1979) ? | Thierry Lhermitte | Michel Blanc | Gérard Jugnot | Michael York | Coluche // Aussi dans « Un Indien dans la ville » (1994).
Quel rôle joue Thierry Lhermitte dans « Les Bronzés font du ski » (1979) ? | Popeye | Jean-Claude Dusse | Bernard | Joe Pendleton | Danny Zuko
Quelle actrice joue Nathalie dans « Les Bronzés font du ski » (1979) ? | Josiane Balasko | Marie-Anne Chazel | Alice Sapritch | Jodie Foster | Angela Lansbury // Aussi dans « Le père Noël est une ordure » (1982).
Quel rôle joue Josiane Balasko dans « Les Bronzés font du ski » (1979) ? | Nathalie | Gigi | Sandy | Betty Logan | Annabel Andrews
Quelle actrice joue Gigi dans « Les Bronzés font du ski » (1979) ? | Marie-Anne Chazel | Josiane Balasko | Julie Christie | Faye Dunaway | Jodie Foster // Aussi dans « Les Visiteurs » (1993).
== com 1970 3 Les Bronzés font du ski
Quel acteur joue Jérôme dans « Les Bronzés font du ski » (1979) ? | Christian Clavier | Michel Blanc | Gérard Jugnot | Robert Redford | Yves Montand // Aussi dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014).
== ave,hor 1970 1 Les Dents de la mer
Quel acteur joue le chef Brody dans « Les Dents de la mer » (1975) ? | Roy Scheider | Richard Dreyfuss | Robert Shaw | Tom Skerritt | Christopher Reeve // Aussi dans « French Connection » (1971).
Quel rôle joue Roy Scheider dans « Les Dents de la mer » (1975) ? | Le chef Brody | Matt Hooper | Quint | Le capitaine Dallas | George Lutz
Dans quel film Roy Scheider joue-t-il le chef Brody ? | Les Dents de la mer | French Connection | Nosferatu, fantôme de la nuit | Frankenstein Junior | Amityville, la maison du diable // Sorti en 1975.
Quel acteur joue Matt Hooper dans « Les Dents de la mer » (1975) ? | Richard Dreyfuss | Roy Scheider | Robert Shaw | Tom Skerritt | Terence Hill // Aussi dans « Rencontres du troisième type » (1977).
Quel rôle joue Richard Dreyfuss dans « Les Dents de la mer » (1975) ? | Matt Hooper | Le chef Brody | Quint | Igor | Le sergent Howie
Dans quel film Richard Dreyfuss joue-t-il Matt Hooper ? | Les Dents de la mer | Rencontres du troisième type | Frankenstein Junior | Barry Lyndon | Carrie au bal du diable // Sorti en 1975.
Quel film réunit Roy Scheider et Richard Dreyfuss ? | Les Dents de la mer | Mon nom est Personne | Superman | Barry Lyndon | L'Homme qui voulut être roi // Sorti en 1975.
{Requin}{Voilier}Quel acteur joue le chef Brody dans le film caché derrière ces images ? | Roy Scheider | Richard Dreyfuss | Robert Shaw | Gene Hackman | Robert Duvall // Le film est « Les Dents de la mer ».
== ave,hor 1970 2 Les Dents de la mer
Quel acteur joue Quint dans « Les Dents de la mer » (1975) ? | Robert Shaw | Roy Scheider | Richard Dreyfuss | Donald Sutherland | Klaus Kinski // Aussi dans « L'Arnaque » (1973).
Quel rôle joue Robert Shaw dans « Les Dents de la mer » (1975) ? | Quint | Le chef Brody | Matt Hooper | Le capitaine Kirk | John Baxter
== ave,com 1970 2 Les Trois Mousquetaires
Quel acteur joue d'Artagnan dans « Les Trois Mousquetaires » (1973) ? | Michael York | Oliver Reed | Charlton Heston | Louis de Funès | Eric Idle // Aussi dans « L'Âge de cristal » (1976).
Quel rôle joue Michael York dans « Les Trois Mousquetaires » (1973) ? | D'Artagnan | Athos | Le cardinal de Richelieu | Jack Crabb | Jack Beauregard
Dans quel film Michael York joue-t-il d'Artagnan ? | Les Trois Mousquetaires | L'Âge de cristal | Little Big Man | Monty Python : Sacré Graal ! | Mon nom est Personne // Sorti en 1973.
Quel acteur joue Athos dans « Les Trois Mousquetaires » (1973) ? | Oliver Reed | Michael York | Charlton Heston | Dustin Hoffman | Louis de Funès // Aussi dans « Gladiator » (2000).
Quel rôle joue Oliver Reed dans « Les Trois Mousquetaires » (1973) ? | Athos | D'Artagnan | Le cardinal de Richelieu | Bambino | Le roi Arthur
Dans quel film Oliver Reed joue-t-il Athos ? | Les Trois Mousquetaires | Gladiator | Mon nom est Personne | On l'appelle Trinita | La Folie des grandeurs // Sorti en 1973.
Quel film réunit Michael York et Oliver Reed ? | Les Trois Mousquetaires | On l'appelle Trinita | Mon nom est Personne | La Folie des grandeurs | Monty Python : Sacré Graal ! // Sorti en 1973.
== ave,com 1970 3 Les Trois Mousquetaires
Quelle actrice joue Milady de Winter dans « Les Trois Mousquetaires » (1973) ? | Faye Dunaway | Raquel Welch | Caroline Munro | Stockard Channing | Jodie Foster // Aussi dans « La Tour infernale » (1974).
Quel rôle joue Faye Dunaway dans « Les Trois Mousquetaires » (1973) ? | Milady de Winter | Constance Bonacieux | Mme Pendrake | Dona Juana | Marie-Ange
Quel acteur joue le cardinal de Richelieu dans « Les Trois Mousquetaires » (1973) ? | Charlton Heston | Michael York | Oliver Reed | John Cleese | Dustin Hoffman // Aussi dans « Soleil vert » (1973).
Quel rôle joue Charlton Heston dans « Les Trois Mousquetaires » (1973) ? | Le cardinal de Richelieu | D'Artagnan | Athos | Bambino | Don Salluste
Quelle actrice joue Constance Bonacieux dans « Les Trois Mousquetaires » (1973) ? | Raquel Welch | Faye Dunaway | Alice Sapritch | Jodie Foster | Carrie Fisher
Quelle actrice joue à la fois dans « Les Trois Mousquetaires » et dans « Little Big Man » ? | Faye Dunaway | Raquel Welch | Marisa Berenson | Ursula Andress | Julie Christie
== com,dra 1970 2 Les Valseuses
Quel acteur joue Jean-Claude dans « Les Valseuses » (1974) ? | Gérard Depardieu | Patrick Dewaere | John Travolta | Woody Allen | Pierre Richard // Aussi dans « La Chèvre » (1981).
Quel rôle joue Gérard Depardieu dans « Les Valseuses » (1974) ? | Jean-Claude | Pierrot | Alvy Singer | Danny Zuko | Jack Beauregard
Dans quel film Gérard Depardieu joue-t-il Jean-Claude ? | Les Valseuses | Tais-toi ! | Cyrano de Bergerac | Grease | Annie Hall // Sorti en 1974.
Quel film réunit Gérard Depardieu et Patrick Dewaere ? | Les Valseuses | Grease | Annie Hall | Monty Python : Sacré Graal ! | Orange mécanique // Sorti en 1974.
== com,dra 1970 3 Les Valseuses
Quel acteur joue Pierrot dans « Les Valseuses » (1974) ? | Patrick Dewaere | Gérard Depardieu | John Travolta | Woody Allen | Michael York
Quel rôle joue Patrick Dewaere dans « Les Valseuses » (1974) ? | Pierrot | Jean-Claude | Alvy Singer | Charles Duchemin | Oliver Barrett
Dans quel film Patrick Dewaere joue-t-il Pierrot ? | Les Valseuses | Grease | Annie Hall | Les Bronzés font du ski | Apocalypse Now // Sorti en 1974.
Quelle actrice joue Marie-Ange dans « Les Valseuses » (1974) ? | Miou-Miou | Olivia Newton-John | Diane Keaton | Josiane Balasko | Alice Sapritch // Aussi dans « Un Indien dans la ville » (1994).
Quel rôle joue Miou-Miou dans « Les Valseuses » (1974) ? | Marie-Ange | Sandy | Betty Logan | Adrian | Susan Franklin
== ave,com 1970 2 Little Big Man
Quel acteur joue Jack Crabb dans « Little Big Man » (1970) ? | Dustin Hoffman | Henry Fonda | Graham Chapman | Terence Hill | Michael York // Aussi dans « Hook ou la Revanche du capitaine Crochet » (1991).
Quel rôle joue Dustin Hoffman dans « Little Big Man » (1970) ? | Jack Crabb | Don Salluste | Bambino | D'Artagnan | Lancelot
Dans quel film Dustin Hoffman joue-t-il Jack Crabb ? | Little Big Man | Tootsie | Papillon | La Folie des grandeurs | On l'appelle Trinita // Sorti en 1970.
Quelle actrice joue Mme Pendrake dans « Little Big Man » (1970) ? | Faye Dunaway | Raquel Welch | Alice Sapritch | Jessica Lange | Stockard Channing // Aussi dans « Chinatown » (1974).
Quel rôle joue Faye Dunaway dans « Little Big Man » (1970) ? | Mme Pendrake | Dona Juana | Milady de Winter | Cristina | Nathalie
Dans quel film Faye Dunaway joue-t-elle Mme Pendrake ? | Little Big Man | La Tour infernale | Chinatown | Mon nom est Personne | Les Trois Mousquetaires // Sorti en 1970.
Quel film réunit Dustin Hoffman et Faye Dunaway ? | Little Big Man | Monty Python : Sacré Graal ! | Mon nom est Personne | On l'appelle Trinita | La Folie des grandeurs // Sorti en 1970.
== dra 1970 2 Love Story
Quel acteur joue Oliver Barrett dans « Love Story » (1970) ? | Ryan O'Neal | Malcolm McDowell | Marlon Brando | Will Sampson | Robert De Niro // Aussi dans « Barry Lyndon » (1975).
Quel rôle joue Ryan O'Neal dans « Love Story » (1970) ? | Oliver Barrett | David | Michael | Le jeune Vito Corleone | Alex DeLarge
Dans quel film Ryan O'Neal joue-t-il Oliver Barrett ? | Love Story | Barry Lyndon | Grease | Kramer contre Kramer | Le Parrain 2 // Sorti en 1970.
Quel film réunit Ryan O'Neal et Ali MacGraw ? | Love Story | La Fièvre du samedi soir | Voyage au bout de l'enfer | Serpico | Le Parrain 2 // Sorti en 1970.
Quel acteur joue à la fois dans « Love Story » et dans « Barry Lyndon » ? | Ryan O'Neal | Malcolm McDowell | Woody Allen | Dustin Hoffman | Robert De Niro
== dra 1970 3 Love Story
Quelle actrice joue Jennifer Cavalleri dans « Love Story » (1970) ? | Ali MacGraw | Louise Fletcher | Jodie Foster | Talia Shire | Diane Keaton
Quel rôle joue Ali MacGraw dans « Love Story » (1970) ? | Jennifer Cavalleri | Susan Franklin | Iris | Laura Baxter | Marie-Ange
Dans quel film Ali MacGraw joue-t-elle Jennifer Cavalleri ? | Love Story | Grease | Le Parrain 2 | Kramer contre Kramer | Les Valseuses // Sorti en 1970.
== com 1970 2 M*A*S*H
Quel acteur joue Hawkeye Pierce dans « M*A*S*H » (1970) ? | Donald Sutherland | Elliott Gould | Graham Chapman | Henri Guybet | Woody Allen // Aussi dans « Hunger Games » (2012).
Quel rôle joue Donald Sutherland dans « M*A*S*H » (1970) ? | Hawkeye Pierce | Trapper John | Emelius Browne | Galahad | Étienne
Dans quel film Donald Sutherland joue-t-il Hawkeye Pierce ? | M*A*S*H | Ne vous retournez pas | Hunger Games | Charlie et la Chocolaterie | Frankenstein Junior // Sorti en 1970.
Quel film réunit Donald Sutherland et Elliott Gould ? | M*A*S*H | On l'appelle Trinita | Les Valseuses | Mon nom est Personne | Un vendredi dingue, dingue, dingue // Sorti en 1970.
== com 1970 3 M*A*S*H
Quel acteur joue Trapper John dans « M*A*S*H » (1970) ? | Elliott Gould | Donald Sutherland | Terence Hill | Robert Redford | Jean Rochefort
Quel rôle joue Elliott Gould dans « M*A*S*H » (1970) ? | Trapper John | Hawkeye Pierce | Emelius Browne | Igor | Jean-Claude Dusse
Dans quel film Elliott Gould joue-t-il Trapper John ? | M*A*S*H | La Cage aux folles | Le Grand Blond avec une chaussure noire | Frankenstein Junior | L'Apprentie sorcière // Sorti en 1970.
== act,sf 1970 1 Mad Max
Quel acteur joue Max Rockatansky dans « Mad Max » (1979) ? | Mel Gibson | Hugh Keays-Byrne | Roger Moore | Richard Benjamin | Marlon Brando // Aussi dans « Braveheart » (1995).
Quel rôle joue Mel Gibson dans « Mad Max » (1979) ? | Max Rockatansky | Toecutter | John Blane | James Bond | Link
Dans quel film Mel Gibson joue-t-il Max Rockatansky ? | Mad Max | L'Arme fatale | Braveheart | Mondwest | Rollerball // Sorti en 1979.
Quel acteur joue Toecutter dans « Mad Max » (1979) ? | Hugh Keays-Byrne | Mel Gibson | Yul Brynner | Burgess Meredith | William Shatner // Aussi dans « Mad Max : Fury Road » (2015).
Quel rôle joue Hugh Keays-Byrne dans « Mad Max » (1979) ? | Toecutter | Max Rockatansky | James Bond | Jonathan E. | Logan 5
Dans quel film Hugh Keays-Byrne joue-t-il Toecutter ? | Mad Max | Mad Max : Fury Road | Rollerball | Mondwest | Moonraker // Sorti en 1979.
Quel film réunit Mel Gibson et Hugh Keays-Byrne ? | Mad Max | Moonraker | Mondwest | Rollerball | Rocky // Sorti en 1979.
== act,sf 1970 2 Mad Max
Quelle actrice joue Jessie dans « Mad Max » (1979) ? | Joanne Samuel | Jane Seymour | Margot Kidder | Ursula Andress | Sigourney Weaver
Quel rôle joue Joanne Samuel dans « Mad Max » (1979) ? | Jessie | Susan Franklin | Mary Goodnight | Adrian | Iris
== hor 1970 2 Massacre à la tronçonneuse
Quel acteur joue Leatherface dans « Massacre à la tronçonneuse » (1974) ? | Gunnar Hansen | Edward Woodward | John Travolta | James Brolin | Klaus Kinski
Quel rôle joue Gunnar Hansen dans « Massacre à la tronçonneuse » (1974) ? | Leatherface | Le docteur Loomis | Billy Nolan | Le père Merrin | Le chef Brody
Dans quel film Gunnar Hansen joue-t-il Leatherface ? | Massacre à la tronçonneuse | La Malédiction | The Wicker Man | L'Exorciste | Les Dents de la mer // Sorti en 1974.
Quel film réunit Gunnar Hansen et Marilyn Burns ? | Massacre à la tronçonneuse | Les Dents de la mer | Alien, le huitième passager | Ne vous retournez pas | Nosferatu, fantôme de la nuit // Sorti en 1974.
== hor 1970 3 Massacre à la tronçonneuse
Quelle actrice joue Sally Hardesty dans « Massacre à la tronçonneuse » (1974) ? | Marilyn Burns | Lee Remick | Jamie Lee Curtis | Sissy Spacek | Linda Blair
Quel rôle joue Marilyn Burns dans « Massacre à la tronçonneuse » (1974) ? | Sally Hardesty | Ellen Ripley | Laura Baxter | Phoenix | Katherine Thorn
Dans quel film Marilyn Burns joue-t-elle Sally Hardesty ? | Massacre à la tronçonneuse | Carrie au bal du diable | La Malédiction | The Wicker Man | Phantom of the Paradise // Sorti en 1974.
== com,ave 1970 1 Mon nom est Personne
Quel acteur joue Personne dans « Mon nom est Personne » (1973) ? | Terence Hill | Henry Fonda | Bud Spencer | Michael York | Dustin Hoffman // Aussi dans « On l'appelle Trinita » (1970).
Quel film réunit Terence Hill et Henry Fonda ? | Mon nom est Personne | La Folie des grandeurs | Little Big Man | Les Trois Mousquetaires | Monty Python : Sacré Graal ! // Sorti en 1973.
Quel acteur joue à la fois dans « Mon nom est Personne » et dans « On l'appelle Trinita » ? | Terence Hill | Henry Fonda | Bud Spencer | Louis de Funès | Michael York
== com,ave 1970 2 Mon nom est Personne
Quel acteur joue Jack Beauregard dans « Mon nom est Personne » (1973) ? | Henry Fonda | Terence Hill | Bud Spencer | Graham Chapman | Michael York
Quel rôle joue Henry Fonda dans « Mon nom est Personne » (1973) ? | Jack Beauregard | Le roi Arthur | Bambino | D'Artagnan | Don Salluste
Dans quel film Henry Fonda joue-t-il Jack Beauregard ? | Mon nom est Personne | Monty Python : Sacré Graal ! | Little Big Man | La Folie des grandeurs | On l'appelle Trinita // Sorti en 1973.
== sf,act 1970 2 Mondwest
Quel acteur joue le cow-boy robot dans « Mondwest » (1973) ? | Yul Brynner | Richard Benjamin | James Brolin | Mel Gibson | James Caan
Quel rôle joue Yul Brynner dans « Mondwest » (1973) ? | Le cow-boy robot | Peter Martin | John Blane | James Bond | Max Rockatansky
Dans quel film Yul Brynner joue-t-il le cow-boy robot ? | Mondwest | Moonraker | Mad Max | Rollerball | Apocalypse Now // Sorti en 1973.
Quel film réunit Yul Brynner et Richard Benjamin ? | Mondwest | Mad Max | Moonraker | Rollerball | L'Âge de cristal // Sorti en 1973.
== sf,act 1970 3 Mondwest
Quel acteur joue Peter Martin dans « Mondwest » (1973) ? | Richard Benjamin | Yul Brynner | James Brolin | Mel Gibson | Michael Lonsdale
Quel rôle joue Richard Benjamin dans « Mondwest » (1973) ? | Peter Martin | Le cow-boy robot | John Blane | Jonathan E. | Hugo Drax
Dans quel film Richard Benjamin joue-t-il Peter Martin ? | Mondwest | Moonraker | Rollerball | Mad Max | Soleil vert // Sorti en 1973.
Quel acteur joue John Blane dans « Mondwest » (1973) ? | James Brolin | Yul Brynner | Richard Benjamin | Michael Lonsdale | Mel Gibson // Aussi dans « Amityville, la maison du diable » (1979).
Quel rôle joue James Brolin dans « Mondwest » (1973) ? | John Blane | Le cow-boy robot | Peter Martin | James Bond | Max Rockatansky
== com,fan,ave 1970 1 Monty Python : Sacré Graal !
Quel acteur joue le roi Arthur dans « Monty Python : Sacré Graal ! » (1975) ? | Graham Chapman | John Cleese | Eric Idle | Terence Hill | Jeff Bridges
Quel rôle joue Graham Chapman dans « Monty Python : Sacré Graal ! » (1975) ? | Le roi Arthur | Lancelot | Sir Robin | Lex Luthor | Jack Crabb
Dans quel film Graham Chapman joue-t-il le roi Arthur ? | Monty Python : Sacré Graal ! | L'Apprentie sorcière | Charlie et la Chocolaterie | Un vendredi dingue, dingue, dingue | On l'appelle Trinita // Sorti en 1975.
Quel film réunit Graham Chapman et John Cleese ? | Monty Python : Sacré Graal ! | L'Apprentie sorcière | La Folie des grandeurs | Mon nom est Personne | Les Trois Mousquetaires // Sorti en 1975.
== com,fan,ave 1970 2 Monty Python : Sacré Graal !
Quel acteur joue Lancelot dans « Monty Python : Sacré Graal ! » (1975) ? | John Cleese | Graham Chapman | Eric Idle | David Tomlinson | Terence Hill
Quel rôle joue John Cleese dans « Monty Python : Sacré Graal ! » (1975) ? | Lancelot | Le roi Arthur | Sir Robin | Le sorcier Koura | Jack Crabb
Dans quel film John Cleese joue-t-il Lancelot ? | Monty Python : Sacré Graal ! | Superman | La Folie des grandeurs | On l'appelle Trinita | Un vendredi dingue, dingue, dingue // Sorti en 1975.
Quel acteur joue Sir Robin dans « Monty Python : Sacré Graal ! » (1975) ? | Eric Idle | Graham Chapman | John Cleese | Henry Fonda | John Phillip Law
Quel rôle joue Eric Idle dans « Monty Python : Sacré Graal ! » (1975) ? | Sir Robin | Le roi Arthur | Lancelot | Le sorcier Koura | Jack Prescott
== com,fan,ave 1970 3 Monty Python : Sacré Graal !
Quel acteur joue Galahad dans « Monty Python : Sacré Graal ! » (1975) ? | Michael Palin | Graham Chapman | John Cleese | Michael York | Terence Hill
Quel rôle joue Michael Palin dans « Monty Python : Sacré Graal ! » (1975) ? | Galahad | Le roi Arthur | Lancelot | Lex Luthor | Emelius Browne
== act 1970 2 Moonraker
Quel acteur joue à la fois dans « Moonraker » et dans « L'Homme au pistolet d'or » ? | Roger Moore | Michael Lonsdale | Christopher Lee | Richard Benjamin | Hugh Keays-Byrne
== act,sf 1970 2 Moonraker
Quel acteur joue James Bond dans « Moonraker » (1979) ? | Roger Moore | Michael Lonsdale | Hugh Keays-Byrne | Yul Brynner | James Caan // Aussi dans « L'Homme au pistolet d'or » (1974).
Quel rôle joue Roger Moore dans « Moonraker » (1979) ? | James Bond | Hugo Drax | Jonathan E. | Max Rockatansky | Peter Martin
Dans quel film Roger Moore joue-t-il James Bond ? | Moonraker | Rollerball | Mondwest | Mad Max | Rocky // Sorti en 1979.
Quel acteur joue Hugo Drax dans « Moonraker » (1979) ? | Michael Lonsdale | Roger Moore | Richard Benjamin | James Caan | Mel Gibson // Aussi dans « Le Nom de la rose » (1986).
Quel rôle joue Michael Lonsdale dans « Moonraker » (1979) ? | Hugo Drax | James Bond | Max Rockatansky | Peter Martin | Roy Neary
Dans quel film Michael Lonsdale joue-t-il Hugo Drax ? | Moonraker | Le Nom de la rose | Mad Max | Mondwest | Rollerball // Sorti en 1979.
Quel film réunit Roger Moore et Michael Lonsdale ? | Moonraker | Mad Max | Mondwest | Rollerball | Apocalypse Now // Sorti en 1979.
== act,sf 1970 3 Moonraker
Quelle actrice joue Holly Goodhead dans « Moonraker » (1979) ? | Lois Chiles | Joanne Samuel | Talia Shire | Margot Kidder | Jane Seymour
Quel rôle joue Lois Chiles dans « Moonraker » (1979) ? | Holly Goodhead | Jessie | Susan Franklin | Jessica 6 | La princesse Leia
== pol 1970 1 Mort sur le Nil
Quel acteur joue Hercule Poirot dans « Mort sur le Nil » (1978) ? | Peter Ustinov | Robert De Niro | Al Pacino | Marlon Brando | Alain Delon // Aussi dans « L'Âge de cristal » (1976).
Quel rôle joue Peter Ustinov dans « Mort sur le Nil » (1978) ? | Hercule Poirot | Le colonel Arbuthnot | Le jeune Vito Corleone | François Capella | Sol Roth
Dans quel film Peter Ustinov joue-t-il Hercule Poirot ? | Mort sur le Nil | L'Âge de cristal | Peur sur la ville | Le Cercle rouge | Borsalino // Sorti en 1978.
Quel film réunit Peter Ustinov et Mia Farrow ? | Mort sur le Nil | Serpico | Chinatown | L'Arnaque | Borsalino // Sorti en 1978.
== pol 1970 2 Mort sur le Nil
Quelle actrice joue Jacqueline de Bellefort dans « Mort sur le Nil » (1978) ? | Mia Farrow | Jane Birkin | Diane Keaton | Faye Dunaway | Jodie Foster
Quel rôle joue Mia Farrow dans « Mort sur le Nil » (1978) ? | Jacqueline de Bellefort | Louise Bourget | Evelyn Mulwray | Iris | Mme Hubbard
Dans quel film Mia Farrow joue-t-elle Jacqueline de Bellefort ? | Mort sur le Nil | French Connection | Le Cercle rouge | Soleil vert | Serpico // Sorti en 1978.
Quelle actrice joue Louise Bourget dans « Mort sur le Nil » (1978) ? | Jane Birkin | Mia Farrow | Diane Keaton | Lauren Bacall | Faye Dunaway
Quel rôle joue Jane Birkin dans « Mort sur le Nil » (1978) ? | Louise Bourget | Jacqueline de Bellefort | Mme Hubbard | Betsy | Gigi
== hor,dra 1970 3 Ne vous retournez pas
Quel acteur joue John Baxter dans « Ne vous retournez pas » (1973) ? | Donald Sutherland | Burt Reynolds | Ryan O'Neal | Al Pacino | Robert Redford // Aussi dans « Hunger Games » (2012).
Quel rôle joue Donald Sutherland dans « Ne vous retournez pas » (1973) ? | John Baxter | Le père Karras | Billy Nolan | L'architecte Doug Roberts | Jonathan Harker
Dans quel film Donald Sutherland joue-t-il John Baxter ? | Ne vous retournez pas | Hunger Games | M*A*S*H | Délivrance | Vol au-dessus d'un nid de coucou // Sorti en 1973.
Quelle actrice joue Laura Baxter dans « Ne vous retournez pas » (1973) ? | Julie Christie | Louise Fletcher | Ali MacGraw | Sissy Spacek | Lee Remick // Aussi dans « Le ciel peut attendre » (1978).
Quel rôle joue Julie Christie dans « Ne vous retournez pas » (1973) ? | Laura Baxter | Ellen Ripley | Betsy | Miss Ratched | Laurie Strode
Dans quel film Julie Christie joue-t-elle Laura Baxter ? | Ne vous retournez pas | Le ciel peut attendre | Les Valseuses | Phantom of the Paradise | Massacre à la tronçonneuse // Sorti en 1973.
Quel film réunit Donald Sutherland et Julie Christie ? | Ne vous retournez pas | Nosferatu, fantôme de la nuit | Le Parrain | Rocky | Alien, le huitième passager // Sorti en 1973.
== hor,fan 1970 2 Nosferatu, fantôme de la nuit
Quel acteur joue Dracula dans « Nosferatu, fantôme de la nuit » (1979) ? | Klaus Kinski | Bruno Ganz | Paul Williams | Charles Grodin | Gene Wilder
Quel rôle joue Klaus Kinski dans « Nosferatu, fantôme de la nuit » (1979) ? | Dracula | Jonathan Harker | Winslow Leach | Billy Nolan | Le prince charmant
Dans quel film Klaus Kinski joue-t-il Dracula ? | Nosferatu, fantôme de la nuit | Carrie au bal du diable | Phantom of the Paradise | The Wiz | Charlie et la Chocolaterie // Sorti en 1979.
Quelle actrice joue Lucy Harker dans « Nosferatu, fantôme de la nuit » (1979) ? | Isabelle Adjani | Jessica Harper | Piper Laurie | Jamie Lee Curtis | Ellen Burstyn // Aussi dans « Subway » (1985).
Quel rôle joue Isabelle Adjani dans « Nosferatu, fantôme de la nuit » (1979) ? | Lucy Harker | Margaret White | La fée des Lilas | Margiana | Ellen Ripley
Dans quel film Isabelle Adjani joue-t-elle Lucy Harker ? | Nosferatu, fantôme de la nuit | La Reine Margot | Camille Claudel | Phantom of the Paradise | Carrie au bal du diable // Sorti en 1979.
Quel film réunit Klaus Kinski et Isabelle Adjani ? | Nosferatu, fantôme de la nuit | Carrie au bal du diable | Phantom of the Paradise | Peau d'âne | Alien, le huitième passager // Sorti en 1979.
== hor,fan 1970 3 Nosferatu, fantôme de la nuit
Quel acteur joue Jonathan Harker dans « Nosferatu, fantôme de la nuit » (1979) ? | Bruno Ganz | Klaus Kinski | Paul Williams | Gene Wilder | Edward Woodward
Quel rôle joue Bruno Ganz dans « Nosferatu, fantôme de la nuit » (1979) ? | Jonathan Harker | Dracula | Billy Nolan | Le sorcier Koura | Robert Thorn
== com,ave 1970 1 On l'appelle Trinita
Quel acteur joue Trinita dans « On l'appelle Trinita » (1970) ? | Terence Hill | Bud Spencer | Oliver Reed | Dustin Hoffman | Graham Chapman // Aussi dans « Mon nom est Personne » (1973).
Quel film réunit Terence Hill et Bud Spencer ? | On l'appelle Trinita | La Folie des grandeurs | Little Big Man | Monty Python : Sacré Graal ! | Les Trois Mousquetaires // Sorti en 1970.
== com,ave 1970 2 On l'appelle Trinita
Quel acteur joue Bambino dans « On l'appelle Trinita » (1970) ? | Bud Spencer | Terence Hill | Dustin Hoffman | Henry Fonda | John Cleese
Quel rôle joue Bud Spencer dans « On l'appelle Trinita » (1970) ? | Bambino | Blaze | Jack Crabb | Le cardinal de Richelieu | Le roi Arthur
Dans quel film Bud Spencer joue-t-il Bambino ? | On l'appelle Trinita | La Folie des grandeurs | Little Big Man | Mon nom est Personne | Les Trois Mousquetaires // Sorti en 1970.
== sf,dra 1970 1 Orange mécanique
Quel acteur joue Alex DeLarge dans « Orange mécanique » (1971) ? | Malcolm McDowell | Michael York | James Caan | Mel Gibson | Woody Allen
Quel rôle joue Malcolm McDowell dans « Orange mécanique » (1971) ? | Alex DeLarge | Michael | Max Rockatansky | Logan 5 | Louis Dega
Dans quel film Malcolm McDowell joue-t-il Alex DeLarge ? | Orange mécanique | Soleil vert | Rollerball | Apocalypse Now | Star Trek, le film // Sorti en 1971.
== ave,dra 1970 1 Papillon
Quel acteur joue Papillon dans « Papillon » (1973) ? | Steve McQueen | Dustin Hoffman | Burt Reynolds | Ryan O'Neal | Jeff Bridges // Aussi dans « La Tour infernale » (1974).
Quel acteur joue Louis Dega dans « Papillon » (1973) ? | Dustin Hoffman | Steve McQueen | Ryan O'Neal | Burt Reynolds | Paul Newman // Aussi dans « Tootsie » (1982).
Quel rôle joue Dustin Hoffman dans « Papillon » (1973) ? | Louis Dega | Lewis Medlock | Danny Zuko | Luke Skywalker | Blaze
Dans quel film Dustin Hoffman joue-t-il Louis Dega ? | Papillon | Little Big Man | Tootsie | Jeremiah Johnson | Barry Lyndon // Sorti en 1973.
Quel film réunit Steve McQueen et Dustin Hoffman ? | Papillon | Délivrance | Jeremiah Johnson | Barry Lyndon | Mon nom est Personne // Sorti en 1973.
== dra 1970 1 Papillon
Quel acteur joue à la fois dans « Papillon » et dans « Kramer contre Kramer » ? | Dustin Hoffman | Steve McQueen | Ryan O'Neal | Burt Reynolds | Malcolm McDowell
== ave 1970 2 Papillon
Quel acteur joue à la fois dans « Papillon » et dans « Little Big Man » ? | Dustin Hoffman | Steve McQueen | Burt Reynolds | Ryan O'Neal | Robert Redford
== fan 1970 1 Peau d'âne
Quelle actrice joue Peau d'Âne dans « Peau d'âne » (1970) ? | Catherine Deneuve | Delphine Seyrig | Isabelle Adjani | Diana Ross | Piper Laurie // Aussi dans « Les Prédateurs » (1983).
Quel film réunit Catherine Deneuve et Jacques Perrin ? | Peau d'âne | L'Apprentie sorcière | Phantom of the Paradise | King Kong | Carrie au bal du diable // Sorti en 1970.
== fan 1970 2 Peau d'âne
Quel acteur joue le prince charmant dans « Peau d'âne » (1970) ? | Jacques Perrin | Jean Marais | Gene Wilder | Bruno Ganz | John Travolta
Quel rôle joue Jacques Perrin dans « Peau d'âne » (1970) ? | Le prince charmant | Le roi bleu | Lancelot | Winslow Leach | Dracula
Dans quel film Jacques Perrin joue-t-il le prince charmant ? | Peau d'âne | Nosferatu, fantôme de la nuit | Superman | L'Apprentie sorcière | Phantom of the Paradise // Sorti en 1970.
Quel acteur joue le roi bleu dans « Peau d'âne » (1970) ? | Jean Marais | Jacques Perrin | Eric Idle | David Tomlinson | Jeff Bridges
Quel rôle joue Jean Marais dans « Peau d'âne » (1970) ? | Le roi bleu | Le prince charmant | Swan | Emelius Browne | Willy Wonka
== fan 1970 3 Peau d'âne
Quelle actrice joue la fée des Lilas dans « Peau d'âne » (1970) ? | Delphine Seyrig | Catherine Deneuve | Barbara Harris | Angela Lansbury | Julie Christie
Quel rôle joue Delphine Seyrig dans « Peau d'âne » (1970) ? | La fée des Lilas | Annabel Andrews | Eglantine Price | Dorothy | Margiana
== act,pol 1970 2 Peur sur la ville
Quel acteur joue le commissaire Letellier dans « Peur sur la ville » (1975) ? | Jean-Paul Belmondo | Gene Hackman | Steve McQueen | Marlon Brando | Burt Young // Aussi dans « L'As des as » (1982).
Quel rôle joue Jean-Paul Belmondo dans « Peur sur la ville » (1975) ? | Le commissaire Letellier | Buddy Russo | Hercule Poirot | Sonny Corleone | Le docteur Kananga
Dans quel film Jean-Paul Belmondo joue-t-il le commissaire Letellier ? | Peur sur la ville | L'As des as | Borsalino | L'Inspecteur Harry | French Connection // Sorti en 1975.
== pol 1970 2 Peur sur la ville
Quel acteur joue à la fois dans « Peur sur la ville » et dans « Borsalino » ? | Jean-Paul Belmondo | Alain Delon | Clint Eastwood | Gene Hackman | Charles Bronson
== fan,hor 1970 3 Phantom of the Paradise
Quel acteur joue Swan dans « Phantom of the Paradise » (1974) ? | Paul Williams | William Finley | Klaus Kinski | John Travolta | John Hurt
Quel rôle joue Paul Williams dans « Phantom of the Paradise » (1974) ? | Swan | Winslow Leach | Billy Nolan | Dracula | Kane
Dans quel film Paul Williams joue-t-il Swan ? | Phantom of the Paradise | Nosferatu, fantôme de la nuit | Carrie au bal du diable | King Kong | Les Dents de la mer // Sorti en 1974.
Quel acteur joue Winslow Leach dans « Phantom of the Paradise » (1974) ? | William Finley | Paul Williams | John Travolta | Klaus Kinski | Marlon Brando
Quel rôle joue William Finley dans « Phantom of the Paradise » (1974) ? | Winslow Leach | Swan | Dracula | Le docteur Loomis | Jack Prescott
Dans quel film William Finley joue-t-il Winslow Leach ? | Phantom of the Paradise | Carrie au bal du diable | Nosferatu, fantôme de la nuit | Monty Python : Sacré Graal ! | Le ciel peut attendre // Sorti en 1974.
Quelle actrice joue Phoenix dans « Phantom of the Paradise » (1974) ? | Jessica Harper | Isabelle Adjani | Marilyn Burns | Linda Blair | Diana Ross
Quel rôle joue Jessica Harper dans « Phantom of the Paradise » (1974) ? | Phoenix | Lucy Harker | Regan | Laurie Strode | Kathy Lutz
Quel film réunit Paul Williams et William Finley ? | Phantom of the Paradise | Carrie au bal du diable | Nosferatu, fantôme de la nuit | L'Exorciste | Massacre à la tronçonneuse // Sorti en 1974.
== sf 1970 1 Rencontres du troisième type
Quel acteur joue Roy Neary dans « Rencontres du troisième type » (1977) ? | Richard Dreyfuss | François Truffaut | Yul Brynner | Leonard Nimoy | Alec Guinness // Aussi dans « Les Dents de la mer » (1975).
Quel rôle joue Richard Dreyfuss dans « Rencontres du troisième type » (1977) ? | Roy Neary | Claude Lacombe | Lex Luthor | Max Rockatansky | Jonathan E.
Dans quel film Richard Dreyfuss joue-t-il Roy Neary ? | Rencontres du troisième type | Les Dents de la mer | Mondwest | Rollerball | Star Trek, le film // Sorti en 1977.
Quel film réunit Richard Dreyfuss et François Truffaut ? | Rencontres du troisième type | Star Trek, le film | Orange mécanique | Mad Max | Mondwest // Sorti en 1977.
== sf 1970 2 Rencontres du troisième type
Quel acteur joue Claude Lacombe dans « Rencontres du troisième type » (1977) ? | François Truffaut | Richard Dreyfuss | Tom Skerritt | William Shatner | Malcolm McDowell
Quel rôle joue François Truffaut dans « Rencontres du troisième type » (1977) ? | Claude Lacombe | Roy Neary | Hugo Drax | Le capitaine Kirk | Max Rockatansky
Dans quel film François Truffaut joue-t-il Claude Lacombe ? | Rencontres du troisième type | Soleil vert | Mondwest | Rollerball | Orange mécanique // Sorti en 1977.
== act,dra 1970 1 Rocky
Quel métier exerce Sylvester Stallone dans « Rocky », à côté de la boxe ? | Homme de main d'un usurier | Chauffeur de taxi | Pompier | Boulanger | Policier
Quels animaux possède le personnage joué par Sylvester Stallone dans « Rocky » ? | Des tortues | Des perroquets | Des serpents | Des hamsters | Des poules // Elles s'appellent Cuff et Link.
== dra,act 1970 1 Rocky
Quel acteur joue Rocky Balboa dans « Rocky » (1976) ? | Sylvester Stallone | Burgess Meredith | Carl Weathers | Martin Sheen | Steve McQueen // Aussi dans « Rocky 4 » (1985).
Quel film réunit Sylvester Stallone et Talia Shire ? | Rocky | Apocalypse Now | La Tour infernale | Peur sur la ville | Les Valseuses // Sorti en 1976.
== dra,act 1970 2 Rocky
Quelle actrice joue Adrian dans « Rocky » (1976) ? | Talia Shire | Faye Dunaway | Meryl Streep | Ali MacGraw | Marisa Berenson
Quel rôle joue Talia Shire dans « Rocky » (1976) ? | Adrian | Sandy | Solitaire | Mary Goodnight | Jennifer Cavalleri
Dans quel film Talia Shire joue-t-elle Adrian ? | Rocky | Apocalypse Now | La Tour infernale | Orange mécanique | L'Inspecteur Harry // Sorti en 1976.
Quel acteur joue Mickey dans « Rocky » (1976) ? | Burgess Meredith | Sylvester Stallone | Carl Weathers | Marlon Brando | John Travolta
Quel rôle joue Burgess Meredith dans « Rocky » (1976) ? | Mickey | Apollo Creed | Paulie | Le chef des pompiers O'Hallorhan | Le colonel Kilgore
Quel acteur joue Apollo Creed dans « Rocky » (1976) ? | Carl Weathers | Sylvester Stallone | Burgess Meredith | Martin Sheen | Steve McQueen // Aussi dans « Predator » (1987).
Quel rôle joue Carl Weathers dans « Rocky » (1976) ? | Apollo Creed | Mickey | Paulie | Le colonel Kurtz | Le chef des pompiers O'Hallorhan
== dra,act 1970 3 Rocky
Quel acteur joue Paulie dans « Rocky » (1976) ? | Burt Young | Sylvester Stallone | Burgess Meredith | Marlon Brando | Steve McQueen
== sf,act 1970 2 Rollerball
Quel acteur joue Jonathan E. dans « Rollerball » (1975) ? | James Caan | Mel Gibson | Roger Moore | Richard Benjamin | Tom Skerritt // Aussi dans « Misery » (1990).
Quel rôle joue James Caan dans « Rollerball » (1975) ? | Jonathan E. | Max Rockatansky | Hugo Drax | Peter Martin | Link
Dans quel film James Caan joue-t-il Jonathan E. ? | Rollerball | Misery | Le Parrain | Mad Max | Moonraker // Sorti en 1975.
== pol,dra 1970 2 Serpico
Quel acteur joue Frank Serpico dans « Serpico » (1973) ? | Al Pacino | John Cazale | Robert De Niro | James Caan | Burt Reynolds // Aussi dans « Le Parrain 2 » (1974).
== ave,act 1970 3 Soleil rouge
Quel acteur joue Gauche dans « Soleil rouge » (1971) ? | Alain Delon | Charles Bronson | Toshiro Mifune | Roger Moore | Steve McQueen // Aussi dans « Borsalino » (1970).
Quel rôle joue Alain Delon dans « Soleil rouge » (1971) ? | Gauche | Link | Kuroda | James Bond | Le capitaine Willard
Dans quel film Alain Delon joue-t-il Gauche ? | Soleil rouge | Borsalino | Le Cercle rouge | L'Espion qui m'aimait | Les Trois Mousquetaires // Sorti en 1971.
Quel acteur joue Link dans « Soleil rouge » (1971) ? | Charles Bronson | Alain Delon | Toshiro Mifune | Roger Moore | Steve McQueen
Quel rôle joue Charles Bronson dans « Soleil rouge » (1971) ? | Link | Gauche | Kuroda | James Bond | Popeye Doyle
Dans quel film Charles Bronson joue-t-il Link ? | Soleil rouge | L'Espion qui m'aimait | Rocky | La Folie des grandeurs | Mondwest // Sorti en 1971.
Quel acteur joue Kuroda dans « Soleil rouge » (1971) ? | Toshiro Mifune | Alain Delon | Charles Bronson | Roger Moore | Oliver Reed
Quel rôle joue Toshiro Mifune dans « Soleil rouge » (1971) ? | Kuroda | Gauche | Link | Jack Crabb | Max Rockatansky
Quelle actrice joue Cristina dans « Soleil rouge » (1971) ? | Ursula Andress | Lois Chiles | Talia Shire | Marisa Berenson | Jane Seymour
Quel rôle joue Ursula Andress dans « Soleil rouge » (1971) ? | Cristina | Anya Amasova | Jessie | La princesse Leia | Milady de Winter
Quel film réunit Alain Delon et Charles Bronson ? | Soleil rouge | L'Espion qui m'aimait | Les Dents de la mer | Vivre et laisser mourir | L'Opération Dragon // Sorti en 1971.
== sf,pol 1970 2 Soleil vert
Quel acteur joue Robert Thorn dans « Soleil vert » (1973) ? | Charlton Heston | Edward G. Robinson | Fernando Rey | Roger Moore | Marlon Brando // Aussi dans « Les Trois Mousquetaires » (1973).
Quel rôle joue Charlton Heston dans « Soleil vert » (1973) ? | Robert Thorn | Sol Roth | Sal | Logan 5 | Le capitaine Kirk
Dans quel film Charlton Heston joue-t-il Robert Thorn ? | Soleil vert | Les Trois Mousquetaires | La Guerre des étoiles | Rollerball | French Connection // Sorti en 1973.
Quel film réunit Charlton Heston et Edward G. Robinson ? | Soleil vert | Rencontres du troisième type | Le Crime de l'Orient-Express | Alien, le huitième passager | Rollerball // Sorti en 1973.
== sf,pol 1970 3 Soleil vert
Quel acteur joue Sol Roth dans « Soleil vert » (1973) ? | Edward G. Robinson | Charlton Heston | Clint Eastwood | DeForest Kelley | Alain Delon
Quel rôle joue Edward G. Robinson dans « Soleil vert » (1973) ? | Sol Roth | Robert Thorn | Le capitaine Dallas | Lex Luthor | Han Solo
Dans quel film Edward G. Robinson joue-t-il Sol Roth ? | Soleil vert | Le Parrain | Orange mécanique | Le Cercle rouge | Mondwest // Sorti en 1973.
== sf,ave 1970 1 Star Trek, le film
Quel acteur joue le capitaine Kirk dans « Star Trek, le film » (1979) ? | William Shatner | Leonard Nimoy | DeForest Kelley | Harrison Ford | Christopher Reeve
Quel rôle joue William Shatner dans « Star Trek, le film » (1979) ? | Le capitaine Kirk | Spock | Le docteur McCoy | Lex Luthor | Han Solo
Dans quel film William Shatner joue-t-il le capitaine Kirk ? | Star Trek, le film | Superman | La Guerre des étoiles | Jeremiah Johnson | Mondwest // Sorti en 1979.
Quel film réunit William Shatner et Leonard Nimoy ? | Star Trek, le film | Superman | La Guerre des étoiles | On l'appelle Trinita | Jeremiah Johnson // Sorti en 1979.
== sf,ave 1970 2 Star Trek, le film
Quel acteur joue Spock dans « Star Trek, le film » (1979) ? | Leonard Nimoy | William Shatner | DeForest Kelley | Harrison Ford | Robert Redford
Quel rôle joue Leonard Nimoy dans « Star Trek, le film » (1979) ? | Spock | Le capitaine Kirk | Le docteur McCoy | Lex Luthor | Luke Skywalker
Dans quel film Leonard Nimoy joue-t-il Spock ? | Star Trek, le film | Superman | La Guerre des étoiles | Little Big Man | Rencontres du troisième type // Sorti en 1979.
Quel acteur joue le docteur McCoy dans « Star Trek, le film » (1979) ? | DeForest Kelley | William Shatner | Leonard Nimoy | Alec Guinness | Christopher Reeve
Quel rôle joue DeForest Kelley dans « Star Trek, le film » (1979) ? | Le docteur McCoy | Le capitaine Kirk | Spock | Lex Luthor | D'Artagnan
== fan,sf,ave 1970 1 Superman
Quel acteur joue Superman dans « Superman » (1978) ? | Christopher Reeve | Gene Hackman | Marlon Brando | Jeff Bridges | Graham Chapman
Quelle actrice joue Loïs Lane dans « Superman » (1978) ? | Margot Kidder | Carrie Fisher | Caroline Munro | Jessica Lange | Jenny Agutter // Aussi dans « Amityville, la maison du diable » (1979).
Quel rôle joue Margot Kidder dans « Superman » (1978) ? | Loïs Lane | Dwan | La princesse Leia | Milady de Winter | Lucy Harker
Dans quel film Margot Kidder joue-t-elle Loïs Lane ? | Superman | Amityville, la maison du diable | La Guerre des étoiles | Le Voyage fantastique de Sinbad | King Kong // Sorti en 1978.
Quel film réunit Christopher Reeve et Margot Kidder ? | Superman | Monty Python : Sacré Graal ! | Star Trek, le film | La Guerre des étoiles | King Kong // Sorti en 1978.
== fan,sf,ave 1970 2 Superman
Quel acteur joue Lex Luthor dans « Superman » (1978) ? | Gene Hackman | Christopher Reeve | Marlon Brando | Jeff Bridges | John Phillip Law // Aussi dans « French Connection » (1971).
Quel rôle joue Gene Hackman dans « Superman » (1978) ? | Lex Luthor | Jor-El | Le capitaine Kirk | Le roi Arthur | D'Artagnan
Quel acteur joue Jor-El dans « Superman » (1978) ? | Marlon Brando | Christopher Reeve | Gene Hackman | Harrison Ford | Graham Chapman // Aussi dans « Le Parrain » (1972).
Quel rôle joue Marlon Brando dans « Superman » (1978) ? | Jor-El | Lex Luthor | Lancelot | Han Solo | Fred Wilson
== pol,dra 1970 1 Taxi Driver
Quel acteur joue Travis Bickle dans « Taxi Driver » (1976) ? | Robert De Niro | Harvey Keitel | John Cazale | Al Pacino | James Caan // Aussi dans « Les Incorruptibles » (1987).
Quel rôle joue Robert De Niro dans « Taxi Driver » (1976) ? | Travis Bickle | Sport | Vito Corleone | Alvy Singer | Danny Zuko
Dans quel film Robert De Niro joue-t-il Travis Bickle ? | Taxi Driver | Casino | Les Affranchis | Le Parrain | Un après-midi de chien // Sorti en 1976.
Quelle actrice joue Iris dans « Taxi Driver » (1976) ? | Jodie Foster | Cybill Shepherd | Diane Keaton | Stockard Channing | Faye Dunaway // Aussi dans « Le Silence des agneaux » (1991).
Quel rôle joue Jodie Foster dans « Taxi Driver » (1976) ? | Iris | Betsy | Kay Adams | Linda | Susan Franklin
Dans quel film Jodie Foster joue-t-elle Iris ? | Taxi Driver | Un vendredi dingue, dingue, dingue | Le Silence des agneaux | Serpico | Le Parrain // Sorti en 1976.
Quel film réunit Robert De Niro et Jodie Foster ? | Taxi Driver | Le Parrain | Serpico | Papillon | César et Rosalie // Sorti en 1976.
{Taxi}{Miroir}Quel acteur parle à son miroir dans ce film de 1976 ? | Robert De Niro | Al Pacino | Dustin Hoffman | Jack Nicholson | Harvey Keitel // « Taxi Driver ».
== dra 1970 2 Taxi Driver
Quel acteur joue à la fois dans « Taxi Driver » et dans « Voyage au bout de l'enfer » ? | Robert De Niro | Harvey Keitel | Christopher Walken | Al Pacino | Marlon Brando
== pol,dra 1970 2 Taxi Driver
Quel acteur joue Sport dans « Taxi Driver » (1976) ? | Harvey Keitel | Robert De Niro | Al Pacino | James Caan | Paul Newman // Aussi dans « Une nuit en enfer » (1996).
Quel rôle joue Harvey Keitel dans « Taxi Driver » (1976) ? | Sport | Travis Bickle | Le jeune Vito Corleone | Sonny Wortzik | Vito Corleone
== pol,dra 1970 3 Taxi Driver
Quelle actrice joue Betsy dans « Taxi Driver » (1976) ? | Cybill Shepherd | Jodie Foster | Diane Keaton | Meryl Streep | Marisa Berenson
Quel rôle joue Cybill Shepherd dans « Taxi Driver » (1976) ? | Betsy | Iris | Susan Franklin | Adrian | Jennifer Cavalleri
== hor 1970 3 The Wicker Man
Quel acteur joue le sergent Howie dans « The Wicker Man » (1973) ? | Edward Woodward | Christopher Lee | Roy Scheider | John Travolta | Gene Wilder
Quel rôle joue Edward Woodward dans « The Wicker Man » (1973) ? | Le sergent Howie | Lord Summerisle | Leatherface | Robert Thorn | Le père Merrin
Dans quel film Edward Woodward joue-t-il le sergent Howie ? | The Wicker Man | Massacre à la tronçonneuse | Les Dents de la mer | Amityville, la maison du diable | Nosferatu, fantôme de la nuit // Sorti en 1973.
Quel acteur joue Lord Summerisle dans « The Wicker Man » (1973) ? | Christopher Lee | Edward Woodward | Richard Dreyfuss | John Hurt | Donald Sutherland // Aussi dans « Charlie et la Chocolaterie » (2005).
Quel rôle joue Christopher Lee dans « The Wicker Man » (1973) ? | Lord Summerisle | Le sergent Howie | Le chef Brody | Le docteur Loomis | John Baxter
Dans quel film Christopher Lee joue-t-il Lord Summerisle ? | The Wicker Man | L'Homme au pistolet d'or | Charlie et la Chocolaterie | Carrie au bal du diable | Phantom of the Paradise // Sorti en 1973.
Quel film réunit Edward Woodward et Christopher Lee ? | The Wicker Man | Frankenstein Junior | Les Dents de la mer | Carrie au bal du diable | Nosferatu, fantôme de la nuit // Sorti en 1973.
== fan 1970 2 The Wiz
Quelle actrice joue Dorothy dans « The Wiz » (1978) ? | Diana Ross | Angela Lansbury | Jessica Lange | Julie Christie | Sissy Spacek
Quel rôle joue Diana Ross dans « The Wiz » (1978) ? | Dorothy | Phoenix | Margiana | Lucy Harker | Dwan
Dans quel film Diana Ross joue-t-elle Dorothy ? | The Wiz | King Kong | Nosferatu, fantôme de la nuit | Le ciel peut attendre | Phantom of the Paradise // Sorti en 1978.
Quel film réunit Diana Ross et Michael Jackson ? | The Wiz | Le ciel peut attendre | Un vendredi dingue, dingue, dingue | Monty Python : Sacré Graal ! | Le Voyage fantastique de Sinbad // Sorti en 1978.
== fan 1970 3 The Wiz
Quel acteur joue l'Épouvantail dans « The Wiz » (1978) ? | Michael Jackson | John Phillip Law | Christopher Reeve | Jeff Bridges | Gene Wilder
Quel rôle joue Michael Jackson dans « The Wiz » (1978) ? | L'Épouvantail | Dracula | Grand-père Joe | Emelius Browne | Joe Pendleton
Dans quel film Michael Jackson joue-t-il l'Épouvantail ? | The Wiz | Un vendredi dingue, dingue, dingue | Charlie et la Chocolaterie | Carrie au bal du diable | Superman // Sorti en 1978.
== pol,dra 1970 2 Un après-midi de chien
Quel acteur joue Sonny Wortzik dans « Un après-midi de chien » (1975) ? | Al Pacino | John Cazale | James Caan | Alain Delon | Yves Montand // Aussi dans « House of Gucci » (2021).
Quel rôle joue Al Pacino dans « Un après-midi de chien » (1975) ? | Sonny Wortzik | Sal | Michael Corleone | Vito Corleone | Travis Bickle
Dans quel film Al Pacino joue-t-il Sonny Wortzik ? | Un après-midi de chien | Scarface | Serpico | Taxi Driver | Le Parrain // Sorti en 1975.
Quel acteur joue Sal dans « Un après-midi de chien » (1975) ? | John Cazale | Al Pacino | Robert De Niro | Harvey Keitel | Clint Eastwood // Aussi dans « Le Parrain 2 » (1974).
Quel rôle joue John Cazale dans « Un après-midi de chien » (1975) ? | Sal | Sonny Wortzik | Michael Corleone | Vito Corleone | Sport
Dans quel film John Cazale joue-t-il Sal ? | Un après-midi de chien | Le Parrain 2 | Le Parrain | Taxi Driver | Serpico // Sorti en 1975.
Quel film réunit Al Pacino et John Cazale ? | Un après-midi de chien | Taxi Driver | Rocky | Vol au-dessus d'un nid de coucou | La Tour infernale // Sorti en 1975.
== fan,com 1970 2 Un vendredi dingue, dingue, dingue
Quelle actrice joue Annabel Andrews dans « Un vendredi dingue, dingue, dingue » (1976) ? | Jodie Foster | Barbara Harris | Julie Christie | Josiane Balasko | Delphine Seyrig // Aussi dans « Le Silence des agneaux » (1991).
Quel rôle joue Jodie Foster dans « Un vendredi dingue, dingue, dingue » (1976) ? | Annabel Andrews | Ellen Andrews | Nathalie | Margiana | La fée des Lilas
Dans quel film Jodie Foster joue-t-elle Annabel Andrews ? | Un vendredi dingue, dingue, dingue | Taxi Driver | Le Silence des agneaux | L'Apprentie sorcière | Charlie et la Chocolaterie // Sorti en 1976.
Quel film réunit Jodie Foster et Barbara Harris ? | Un vendredi dingue, dingue, dingue | Le ciel peut attendre | Monty Python : Sacré Graal ! | L'Apprentie sorcière | Charlie et la Chocolaterie // Sorti en 1976.
== fan,com 1970 3 Un vendredi dingue, dingue, dingue
Quelle actrice joue Ellen Andrews dans « Un vendredi dingue, dingue, dingue » (1976) ? | Barbara Harris | Jodie Foster | Angela Lansbury | Julie Christie | Isabelle Adjani
Quel rôle joue Barbara Harris dans « Un vendredi dingue, dingue, dingue » (1976) ? | Ellen Andrews | Annabel Andrews | Betty Logan | Eglantine Price | Sandy
Dans quel film Barbara Harris joue-t-elle Ellen Andrews ? | Un vendredi dingue, dingue, dingue | Charlie et la Chocolaterie | L'Apprentie sorcière | Monty Python : Sacré Graal ! | Le ciel peut attendre // Sorti en 1976.
== com 1970 2 Un éléphant ça trompe énormément
Quel acteur joue Étienne dans « Un éléphant ça trompe énormément » (1976) ? | Jean Rochefort | Claude Brasseur | Guy Bedos | Warren Beatty | Terence Hill // Aussi dans « Le Grand Blond avec une chaussure noire » (1972).
Quel rôle joue Jean Rochefort dans « Un éléphant ça trompe énormément » (1976) ? | Étienne | Daniel | Simon | Jean-Claude Dusse | Bambino
Dans quel film Jean Rochefort joue-t-il Étienne ? | Un éléphant ça trompe énormément | Le Grand Blond avec une chaussure noire | On l'appelle Trinita | Frankenstein Junior | La Folie des grandeurs // Sorti en 1976.
Quel acteur joue Daniel dans « Un éléphant ça trompe énormément » (1976) ? | Claude Brasseur | Jean Rochefort | Guy Bedos | Michael York | Terence Hill // Aussi dans « La Boum » (1980).
Quel rôle joue Claude Brasseur dans « Un éléphant ça trompe énormément » (1976) ? | Daniel | Étienne | Simon | Don Salluste | Trapper John
Dans quel film Claude Brasseur joue-t-il Daniel ? | Un éléphant ça trompe énormément | La Boum | Les Valseuses | Les Aventures de Rabbi Jacob | Frankenstein Junior // Sorti en 1976.
Quel film réunit Jean Rochefort et Claude Brasseur ? | Un éléphant ça trompe énormément | Le ciel peut attendre | Little Big Man | Mon nom est Personne | Les Bronzés font du ski // Sorti en 1976.
== com 1970 3 Un éléphant ça trompe énormément
Quel acteur joue Simon dans « Un éléphant ça trompe énormément » (1976) ? | Guy Bedos | Jean Rochefort | Claude Brasseur | Terence Hill | David Tomlinson
Quel rôle joue Guy Bedos dans « Un éléphant ça trompe énormément » (1976) ? | Simon | Étienne | Daniel | Henry Gondorff | Lancelot
Quel acteur joue Bouly dans « Un éléphant ça trompe énormément » (1976) ? | Victor Lanoux | Jean Rochefort | Claude Brasseur | Louis de Funès | Graham Chapman
Quel rôle joue Victor Lanoux dans « Un éléphant ça trompe énormément » (1976) ? | Bouly | Étienne | Daniel | Hawkeye Pierce | François Perrin
== act 1970 2 Vivre et laisser mourir
Quel acteur joue James Bond dans « Vivre et laisser mourir » (1973) ? | Roger Moore | Yaphet Kotto | Christopher Lee | Bruce Lee | Gene Hackman // Aussi dans « L'Espion qui m'aimait » (1977).
Quel rôle joue Roger Moore dans « Vivre et laisser mourir » (1973) ? | James Bond | Le docteur Kananga | Le colonel Kurtz | Popeye Doyle | Max Rockatansky
Dans quel film Roger Moore joue-t-il James Bond ? | Vivre et laisser mourir | Mondwest | French Connection | Soleil rouge | Rollerball // Sorti en 1973.
Quel film réunit Roger Moore et Jane Seymour ? | Vivre et laisser mourir | L'Inspecteur Harry | La Tour infernale | Mad Max | L'Opération Dragon // Sorti en 1973.
== act 1970 3 Vivre et laisser mourir
Quelle actrice joue Solitaire dans « Vivre et laisser mourir » (1973) ? | Jane Seymour | Britt Ekland | Lois Chiles | Talia Shire | Joanne Samuel
Quel rôle joue Jane Seymour dans « Vivre et laisser mourir » (1973) ? | Solitaire | Holly Goodhead | Anya Amasova | Adrian | Jessie
Dans quel film Jane Seymour joue-t-elle Solitaire ? | Vivre et laisser mourir | French Connection | Moonraker | Soleil rouge | Peur sur la ville // Sorti en 1973.
Quel acteur joue le docteur Kananga dans « Vivre et laisser mourir » (1973) ? | Yaphet Kotto | Roger Moore | Jean-Paul Belmondo | Michael Lonsdale | Sylvester Stallone
Quel rôle joue Yaphet Kotto dans « Vivre et laisser mourir » (1973) ? | Le docteur Kananga | James Bond | Jonathan E. | Toecutter | Peter Martin
== dra 1970 1 Vol au-dessus d'un nid de coucou
Quel acteur joue McMurphy dans « Vol au-dessus d'un nid de coucou » (1975) ? | Jack Nicholson | Will Sampson | John Travolta | Al Pacino | Gérard Depardieu // Aussi dans « Shining » (1980).
Quel rôle joue Jack Nicholson dans « Vol au-dessus d'un nid de coucou » (1975) ? | McMurphy | Chef Bromden | David | L'architecte Doug Roberts | Alex DeLarge
Dans quel film Jack Nicholson joue-t-il McMurphy ? | Vol au-dessus d'un nid de coucou | Batman | Shining | Papillon | César et Rosalie // Sorti en 1975.
Quel film réunit Jack Nicholson et Louise Fletcher ? | Vol au-dessus d'un nid de coucou | Le Parrain 2 | Love Story | Serpico | César et Rosalie // Sorti en 1975.
== dra 1970 2 Vol au-dessus d'un nid de coucou
Quelle actrice joue Miss Ratched dans « Vol au-dessus d'un nid de coucou » (1975) ? | Louise Fletcher | Marisa Berenson | Meryl Streep | Diane Keaton | Miou-Miou
Quel rôle joue Louise Fletcher dans « Vol au-dessus d'un nid de coucou » (1975) ? | Miss Ratched | Laura Baxter | Iris | Susan Franklin | Jennifer Cavalleri
Dans quel film Louise Fletcher joue-t-elle Miss Ratched ? | Vol au-dessus d'un nid de coucou | Papillon | Jeremiah Johnson | Le Parrain 2 | Ne vous retournez pas // Sorti en 1975.
Quel acteur joue Chef Bromden dans « Vol au-dessus d'un nid de coucou » (1975) ? | Will Sampson | Jack Nicholson | Malcolm McDowell | John Travolta | Marlon Brando
Quel rôle joue Will Sampson dans « Vol au-dessus d'un nid de coucou » (1975) ? | Chef Bromden | McMurphy | David | Sonny Corleone | Lewis Medlock
== dra 1970 2 Voyage au bout de l'enfer
Quel acteur joue Michael dans « Voyage au bout de l'enfer » (1978) ? | Robert De Niro | Christopher Walken | Woody Allen | John Cazale | Steve McQueen // Aussi dans « Casino » (1995).
Quel rôle joue Robert De Niro dans « Voyage au bout de l'enfer » (1978) ? | Michael | Nick | Lewis Medlock | Danny Zuko | Sport
Dans quel film Robert De Niro joue-t-il Michael ? | Voyage au bout de l'enfer | Heat | Les Affranchis | Serpico | Le Parrain 2 // Sorti en 1978.
Quel acteur joue Nick dans « Voyage au bout de l'enfer » (1978) ? | Christopher Walken | Robert De Niro | Jack Nicholson | Martin Sheen | Marlon Brando // Aussi dans « Arrête-moi si tu peux » (2002).
Quel rôle joue Christopher Walken dans « Voyage au bout de l'enfer » (1978) ? | Nick | Michael | Louis Dega | Le colonel Kurtz | Lewis Medlock
Dans quel film Christopher Walken joue-t-il Nick ? | Voyage au bout de l'enfer | Arrête-moi si tu peux | Dangereusement vôtre | Papillon | La Tour infernale // Sorti en 1978.
Quel film réunit Robert De Niro et Christopher Walken ? | Voyage au bout de l'enfer | Délivrance | Le Parrain | Les Valseuses | Love Story // Sorti en 1978.
== dra 1970 3 Voyage au bout de l'enfer
Quelle actrice joue Linda dans « Voyage au bout de l'enfer » (1978) ? | Meryl Streep | Romy Schneider | Miou-Miou | Jodie Foster | Diane Keaton // Aussi dans « Out of Africa » (1985).
Quel rôle joue Meryl Streep dans « Voyage au bout de l'enfer » (1978) ? | Linda | Susan Franklin | Marie-Ange | Iris | Annabel Andrews
Quelle actrice joue à la fois dans « Voyage au bout de l'enfer » et dans « Kramer contre Kramer » ? | Meryl Streep | Louise Fletcher | Olivia Newton-John | Diane Keaton | Romy Schneider
== act 1980 1
Quel sport de haut niveau Arnold Schwarzenegger pratiquait-il avant le cinéma ? | Le culturisme | Le judo | Le football américain | Le ski | La lutte // Il a été sept fois Monsieur Olympia.
De quel pays vient Arnold Schwarzenegger ? | L'Autriche | L'Allemagne | La Suède | La Suisse | Les Pays-Bas
De quel pays vient Jean-Claude Van Damme ? | {Belgique} | {France} | {Pays-Bas} | {Canada} | {Suisse}
De quel pays vient Dolph Lundgren, le boxeur russe de « Rocky 4 » ? | {Suède} | {Russie} | {Finlande} | {Danemark} | {Allemagne}
== ave 1980 1
{Crocodile}{Australie}Quel acteur est la vedette de ce film de 1986 ? | Paul Hogan | Mel Gibson | Michael Douglas | Sam Neill | Christophe Lambert // « Crocodile Dundee ».
== com 1980 1
De quelle troupe viennent Michel Blanc, Gérard Jugnot et Josiane Balasko ? | Le Splendid | Les Inconnus | Les Nuls | Le Café de la Gare | Les Charlots
Avec quel acteur Gérard Depardieu forme-t-il le duo de « La Chèvre » et des « Compères » ? | Pierre Richard | Coluche | Thierry Lhermitte | Daniel Auteuil | Michel Blanc
== dra 1980 1
{Dauphin}{Masque de plongée}Quel acteur joue le rival italien dans ce film de Luc Besson ? | Jean Reno | Jean-Marc Barr | Christophe Lambert | Sergio Castellitto | Roberto Benigni // « Le Grand Bleu ».
== ave 1980 2
Quel acteur devait d'abord jouer Indiana Jones, mais était pris par la série « Magnum » ? | Tom Selleck | Kurt Russell | Michael Douglas | Mel Gibson | Pierce Brosnan
== dra 1980 2
Combien de kilos environ Robert De Niro a-t-il pris pour « Raging Bull » ? | 27 kilos | 5 kilos | 10 kilos | 50 kilos | 70 kilos
Quel président des États-Unis avait été acteur à Hollywood ? | Ronald Reagan | Jimmy Carter | George Bush | Bill Clinton | Gerald Ford
== fan 1980 2
Quel acteur a joué Batman deux fois, en 1989 et en 1992 ? | Michael Keaton | Val Kilmer | George Clooney | Christian Bale | Adam West // Il a remis le costume en 2023 dans « The Flash ».
== act 1980 3
Quel acteur devait jouer le colonel Trautman dans « Rambo », avant d'être remplacé par Richard Crenna ? | Kirk Douglas | Paul Newman | Gregory Peck | Burt Lancaster | Lee Marvin
== dra 1980 2 37°2 le matin
Quelle actrice joue Betty dans « 37°2 le matin » (1986) ? | Béatrice Dalle | Mary Elizabeth Mastrantonio | Sophie Marceau | Romy Schneider | Jennifer Connelly
Quel rôle joue Béatrice Dalle dans « 37°2 le matin » (1986) ? | Betty | Chantal Martinaud | Françoise Beretton | Rachel Lapp | Marie
Dans quel film Béatrice Dalle joue-t-elle Betty ? | 37°2 le matin | Tchao Pantin | Scarface | Karaté Kid | Camille Claudel // Sorti en 1986.
Quel film réunit Béatrice Dalle et Jean-Hugues Anglade ? | 37°2 le matin | Le Cercle des poètes disparus | Il était une fois en Amérique | La Boum | Dirty Dancing // Sorti en 1986.
== dra 1980 3 37°2 le matin
Quel acteur joue Zorg dans « 37°2 le matin » (1986) ? | Jean-Hugues Anglade | Anthony Hopkins | Gérard Depardieu | Patrick Swayze | Joe Pesci
Quel rôle joue Jean-Hugues Anglade dans « 37°2 le matin » (1986) ? | Zorg | François Beretton | Raymond Babbitt | Lambert | Daniel LaRusso
Dans quel film Jean-Hugues Anglade joue-t-il Zorg ? | 37°2 le matin | Dirty Dancing | La Boum | Il était une fois en Amérique | Le Grand Bleu // Sorti en 1986.
== sf,act,hor 1980 1 Aliens, le retour
Quelle actrice joue Ellen Ripley dans « Aliens, le retour » (1986) ? | Sigourney Weaver | Carrie Henn | Linda Hamilton | Nancy Allen | Daryl Hannah // Aussi dans « SOS Fantômes » (1984).
Quel rôle joue Sigourney Weaver dans « Aliens, le retour » (1986) ? | Ellen Ripley | Newt | Veronica Quaife | Anne Lewis | Entity
Dans quel film Sigourney Weaver joue-t-elle Ellen Ripley ? | Aliens, le retour | Avatar | SOS Fantômes | Terminator | RoboCop // Sorti en 1986.
Quel acteur joue le caporal Hicks dans « Aliens, le retour » (1986) ? | Michael Biehn | Lance Henriksen | Kurt Russell | Jeff Goldblum | Arnold Schwarzenegger // Aussi dans « Terminator » (1984).
Quel rôle joue Michael Biehn dans « Aliens, le retour » (1986) ? | Le caporal Hicks | Bishop | Le T-800 | Dillon | Snake Plissken
Dans quel film Michael Biehn joue-t-il le caporal Hicks ? | Aliens, le retour | Terminator | Predator | La Mouche | RoboCop // Sorti en 1986.
Quel film réunit Sigourney Weaver et Michael Biehn ? | Aliens, le retour | The Thing | RoboCop | Mad Max : Au-delà du dôme du tonnerre | Predator // Sorti en 1986.
== sf,act,hor 1980 2 Aliens, le retour
Quel acteur joue Bishop dans « Aliens, le retour » (1986) ? | Lance Henriksen | Michael Biehn | Kurtwood Smith | Lee Van Cleef | Arnold Schwarzenegger
Quel rôle joue Lance Henriksen dans « Aliens, le retour » (1986) ? | Bishop | Le caporal Hicks | Snake Plissken | Le T-800 | Seth Brundle
== sf,act,hor 1980 3 Aliens, le retour
Quelle actrice joue Newt dans « Aliens, le retour » (1986) ? | Carrie Henn | Sigourney Weaver | Nancy Allen | Tina Turner | Geena Davis
Quel rôle joue Carrie Henn dans « Aliens, le retour » (1986) ? | Newt | Ellen Ripley | Sarah Connor | Veronica Quaife | Entity
== fan,act 1980 1 Batman
Quel acteur joue Batman dans « Batman » (1989) ? | Michael Keaton | Jack Nicholson | Arnold Schwarzenegger | Christophe Lambert | Jean-Paul Belmondo // Aussi dans « Beetlejuice » (1988).
Quel acteur joue le Joker dans « Batman » (1989) ? | Jack Nicholson | Michael Keaton | Arnold Schwarzenegger | Christophe Lambert | Peter Weller // Aussi dans « Vol au-dessus d'un nid de coucou » (1975).
Quel rôle joue Jack Nicholson dans « Batman » (1989) ? | Le Joker | Connor MacLeod | Ray Stantz | Iceman | Adam Maitland
Dans quel film Jack Nicholson joue-t-il le Joker ? | Batman | Les Infiltrés | Vol au-dessus d'un nid de coucou | Highlander | Conan le Barbare // Sorti en 1989.
Quel film réunit Michael Keaton et Jack Nicholson ? | Batman | Conan le Barbare | Highlander | Rocky 4 | Platoon // Sorti en 1989.
== fan 1980 2 Batman
Quel acteur joue à la fois dans « Batman » et dans « Les Sorcières d'Eastwick » ? | Jack Nicholson | Michael Keaton | Sean Connery | James Earl Jones | Nigel Terry
== fan,act 1980 2 Batman
Quelle actrice joue Vicki Vale dans « Batman » (1989) ? | Kim Basinger | Sandahl Bergman | Ashley Laurence | Winona Ryder | Kelly McGillis // Aussi dans « 8 Mile » (2002).
Quel rôle joue Kim Basinger dans « Batman » (1989) ? | Vicki Vale | Valeria | Barbara Maitland | Holly McClane | Susan
== fan 1980 1 Beetlejuice
Quel acteur joue à la fois dans « Beetlejuice » et dans « Batman » ? | Michael Keaton | Alec Baldwin | Jack Nicholson | Zach Galligan | David Naughton
== fan,com,hor 1980 1 Beetlejuice
Quel acteur joue Beetlejuice dans « Beetlejuice » (1988) ? | Michael Keaton | Alec Baldwin | Hoyt Axton | Jack Nicholson | Mandy Patinkin // Aussi dans « Beetlejuice Beetlejuice » (2024).
Quelle actrice joue Lydia Deetz dans « Beetlejuice » (1988) ? | Winona Ryder | Geena Davis | Robin Wright | Ashley Laurence | Cher // Aussi dans « Edward aux mains d'argent » (1990).
Quel rôle joue Winona Ryder dans « Beetlejuice » (1988) ? | Lydia Deetz | Barbara Maitland | Kate | Dana Barrett | Kirsty Cotton
Dans quel film Winona Ryder joue-t-elle Lydia Deetz ? | Beetlejuice | Edward aux mains d'argent | Dracula | Gremlins | Les Sorcières d'Eastwick // Sorti en 1988.
Quel film réunit Michael Keaton et Winona Ryder ? | Beetlejuice | Gremlins | Les Griffes de la nuit | Big | SOS Fantômes // Sorti en 1988.
== fan,com,hor 1980 2 Beetlejuice
Quelle actrice joue Barbara Maitland dans « Beetlejuice » (1988) ? | Geena Davis | Winona Ryder | Phoebe Cates | Sigourney Weaver | Michelle Pfeiffer // Aussi dans « Thelma et Louise » (1991).
Quel rôle joue Geena Davis dans « Beetlejuice » (1988) ? | Barbara Maitland | Lydia Deetz | Kate | Kirsty Cotton | Alexandra
== hor 1980 2 Beetlejuice
Quelle actrice joue à la fois dans « Beetlejuice » et dans « La Mouche » ? | Geena Davis | Winona Ryder | Phoebe Cates | Heather Langenkamp | Ashley Laurence
== fan,com,hor 1980 3 Beetlejuice
Quel acteur joue Adam Maitland dans « Beetlejuice » (1988) ? | Alec Baldwin | Michael Keaton | Zach Galligan | Doug Bradley | Cary Elwes
Quel rôle joue Alec Baldwin dans « Beetlejuice » (1988) ? | Adam Maitland | Billy | Ray Stantz | Freddy Krueger | Daryl Van Horne
== fan,com 1980 1 Big
Quel acteur joue Josh Baskin dans « Big » (1988) ? | Tom Hanks | Michael Keaton | Dan Aykroyd | Jack Nicholson | Cary Elwes // Aussi dans « Da Vinci Code » (2006).
Quel rôle joue Tom Hanks dans « Big » (1988) ? | Josh Baskin | Billy | Peter Venkman | Inigo Montoya | Adam Maitland
Dans quel film Tom Hanks joue-t-il Josh Baskin ? | Big | Seul au monde | Forrest Gump | SOS Fantômes | Gremlins // Sorti en 1988.
Quel film réunit Tom Hanks et Elizabeth Perkins ? | Big | Beetlejuice | Princess Bride | Gremlins | Les Sorcières d'Eastwick // Sorti en 1988.
== fan,com 1980 2 Big
Quelle actrice joue Susan dans « Big » (1988) ? | Elizabeth Perkins | Robin Wright | Winona Ryder | Sigourney Weaver | Cher
Quel rôle joue Elizabeth Perkins dans « Big » (1988) ? | Susan | Kate | Lydia Deetz | Dana Barrett | Marie
Dans quel film Elizabeth Perkins joue-t-elle Susan ? | Big | Gremlins | Les Sorcières d'Eastwick | Beetlejuice | SOS Fantômes // Sorti en 1988.
== sf,pol 1980 1 Blade Runner
Quel acteur joue Rick Deckard dans « Blade Runner » (1982) ? | Harrison Ford | Rutger Hauer | Kurtwood Smith | Mel Gibson | Sean Connery // Aussi dans « Indiana Jones et le Cadran de la destinée » (2023).
Quel rôle joue Harrison Ford dans « Blade Runner » (1982) ? | Rick Deckard | Roy Batty | Clarence Boddicker | Eliot Ness | Le commissaire Jordan
Dans quel film Harrison Ford joue-t-il Rick Deckard ? | Blade Runner | L'Empire contre-attaque | Indiana Jones et le Cadran de la destinée | RoboCop | Dune // Sorti en 1982.
Quel film réunit Harrison Ford et Rutger Hauer ? | Blade Runner | RoboCop | Terminator | Dune | Garde à vue // Sorti en 1982.
== sf,pol 1980 2 Blade Runner
Quel acteur joue Roy Batty dans « Blade Runner » (1982) ? | Rutger Hauer | Harrison Ford | Peter Weller | Jean Reno | Jean-Paul Belmondo
Quel rôle joue Rutger Hauer dans « Blade Runner » (1982) ? | Roy Batty | Rick Deckard | Clarence Boddicker | Fred | Ed Hocken
Dans quel film Rutger Hauer joue-t-il Roy Batty ? | Blade Runner | RoboCop | E.T., l'extra-terrestre | L'Arme fatale | Les Incorruptibles // Sorti en 1982.
Quelle actrice joue Rachel dans « Blade Runner » (1982) ? | Sean Young | Daryl Hannah | Nancy Allen | Drew Barrymore | Lea Thompson
Quel rôle joue Sean Young dans « Blade Runner » (1982) ? | Rachel | Pris | Anne Lewis | Lola | Jane Spencer
Quelle actrice joue Pris dans « Blade Runner » (1982) ? | Daryl Hannah | Sean Young | Kelly McGillis | Jennifer Connelly | Michelle Pfeiffer // Aussi dans « Kill Bill : Volume 1 » (2003).
Quel rôle joue Daryl Hannah dans « Blade Runner » (1982) ? | Pris | Rachel | Jane Spencer | Ellen Ripley | Chantal Martinaud
== act 1980 2 Bloodsport
Quel acteur joue Frank Dux dans « Bloodsport » (1988) ? | Jean-Claude Van Damme | Bolo Yeung | Charlie Sheen | Harrison Ford | Alan Rickman
Quel rôle joue Jean-Claude Van Damme dans « Bloodsport » (1988) ? | Frank Dux | Chong Li | Le sergent Barnes | Le T-800 | Le commissaire Jordan
Dans quel film Jean-Claude Van Damme joue-t-il Frank Dux ? | Bloodsport | Les Incorruptibles | New York 1997 | Highlander | Aliens, le retour // Sorti en 1988.
Quel film réunit Jean-Claude Van Damme et Bolo Yeung ? | Bloodsport | L'Arme fatale | Mad Max : Au-delà du dôme du tonnerre | Piège de cristal | Les Incorruptibles // Sorti en 1988.
== act 1980 3 Bloodsport
Quel acteur joue Chong Li dans « Bloodsport » (1988) ? | Bolo Yeung | Jean-Claude Van Damme | Val Kilmer | Christophe Lambert | Kurt Russell
Quel rôle joue Bolo Yeung dans « Bloodsport » (1988) ? | Chong Li | Frank Dux | Iceman | Connor MacLeod | Max Rockatansky
Dans quel film Bolo Yeung joue-t-il Chong Li ? | Bloodsport | Le Marginal | Dangereusement vôtre | Karaté Kid | Piège de cristal // Sorti en 1988.
== dra 1980 2 Camille Claudel
Quelle actrice joue Camille Claudel dans « Camille Claudel » (1988) ? | Isabelle Adjani | Rosanna Arquette | Kelly McGillis | Carrie Fisher | Sophie Marceau // Aussi dans « La Reine Margot » (1994).
Quel acteur joue Auguste Rodin dans « Camille Claudel » (1988) ? | Gérard Depardieu | Yves Montand | Lino Ventura | Tom Cruise | Lukas Haas // Aussi dans « Les Valseuses » (1974).
Quel rôle joue Gérard Depardieu dans « Camille Claudel » (1988) ? | Auguste Rodin | John Merrick | Noodles | Zorg | Raymond Babbitt
Dans quel film Gérard Depardieu joue-t-il Auguste Rodin ? | Camille Claudel | Les Valseuses | Les Fugitifs | Dirty Dancing | Elephant Man // Sorti en 1988.
Quel film réunit Isabelle Adjani et Gérard Depardieu ? | Camille Claudel | 37°2 le matin | Witness | La Boum | Tchao Pantin // Sorti en 1988.
== act 1980 1 Commando
Quel acteur joue John Matrix dans « Commando » (1985) ? | Arnold Schwarzenegger | Kevin Costner | Jesse Ventura | Judge Reinhold | Henry Silva // Aussi dans « Total Recall » (1990).
Quel rôle joue Arnold Schwarzenegger dans « Commando » (1985) ? | John Matrix | Le caporal Hicks | Roger Murtaugh | Maverick | Le commissaire Jordan
Dans quel film Arnold Schwarzenegger joue-t-il John Matrix ? | Commando | Predator | Total Recall | Platoon | Indiana Jones et le Temple maudit // Sorti en 1985.
Quel film réunit Arnold Schwarzenegger et Rae Dawn Chong ? | Commando | Piège de cristal | Rocky 4 | Les Incorruptibles | Le Flic de Beverly Hills // Sorti en 1985.
Quel acteur joue à la fois dans « Commando » et dans « Terminator » ? | Arnold Schwarzenegger | Michael Biehn | Richard Crenna | Lance Henriksen | Carl Weathers
== act 1980 2 Commando
Quelle actrice joue Cindy dans « Commando » (1985) ? | Rae Dawn Chong | Alyssa Milano | Grace Jones | Sandahl Bergman | Tina Turner
Quel rôle joue Rae Dawn Chong dans « Commando » (1985) ? | Cindy | Jenny Matrix | Holly McClane | Ludmilla Drago | Ellen Ripley
Dans quel film Rae Dawn Chong joue-t-elle Cindy ? | Commando | Conan le Barbare | Aliens, le retour | Batman | Les Incorruptibles // Sorti en 1985.
Quelle actrice joue Jenny Matrix dans « Commando » (1985) ? | Alyssa Milano | Rae Dawn Chong | Brigitte Nielsen | Alison Doody | Sigourney Weaver
Quel rôle joue Alyssa Milano dans « Commando » (1985) ? | Jenny Matrix | Cindy | Charlie | Entity | Holly McClane
== act 1980 1 Conan le Barbare
Quel acteur joue à la fois dans « Conan le Barbare » et dans « Terminator » ? | Arnold Schwarzenegger | James Earl Jones | Michael Biehn | Christophe Lambert | Harrison Ford
== fan,ave,act 1980 1 Conan le Barbare
Quel acteur joue Conan dans « Conan le Barbare » (1982) ? | Arnold Schwarzenegger | James Earl Jones | Noah Hathaway | Jack Nicholson | River Phoenix // Aussi dans « Terminator » (1984).
Quel film réunit Arnold Schwarzenegger et James Earl Jones ? | Conan le Barbare | Princess Bride | L'Histoire sans fin | Willow | Batman // Sorti en 1982.
== fan,ave,act 1980 2 Conan le Barbare
Quel acteur joue Thulsa Doom dans « Conan le Barbare » (1982) ? | James Earl Jones | Arnold Schwarzenegger | Sean Connery | Cary Elwes | Harrison Ford
Quel rôle joue James Earl Jones dans « Conan le Barbare » (1982) ? | Thulsa Doom | Westley | Indiana Jones | Le roi Arthur | Atreyu
Dans quel film James Earl Jones joue-t-il Thulsa Doom ? | Conan le Barbare | Highlander | L'Histoire sans fin | Princess Bride | Indiana Jones et la Dernière Croisade // Sorti en 1982.
Quelle actrice joue Valeria dans « Conan le Barbare » (1982) ? | Sandahl Bergman | Robin Wright | Jennifer Connelly | Kate Capshaw | Tami Stronach
Quel rôle joue Sandahl Bergman dans « Conan le Barbare » (1982) ? | Valeria | Bouton d'or | Vicki Vale | Sorsha | Joan Wilder
== ave,com 1980 1 Crocodile Dundee
Quel acteur joue Mick Dundee dans « Crocodile Dundee » (1986) ? | Paul Hogan | Pierre Richard | Sean Astin | Mandy Patinkin | Danny DeVito
Quel film réunit Paul Hogan et Linda Kozlowski ? | Crocodile Dundee | À la poursuite du diamant vert | L'As des as | La Chèvre | Princess Bride // Sorti en 1986.
== ave,com 1980 2 Crocodile Dundee
Quelle actrice joue Sue Charlton dans « Crocodile Dundee » (1986) ? | Linda Kozlowski | Robin Wright | Marie-France Pisier | Carrie Fisher | Andie MacDowell
Quel rôle joue Linda Kozlowski dans « Crocodile Dundee » (1986) ? | Sue Charlton | Susan | L'infirmière Alex | Johana | Alexandra
Dans quel film Linda Kozlowski joue-t-elle Sue Charlton ? | Crocodile Dundee | L'As des as | Les Goonies | Princess Bride | À la poursuite du diamant vert // Sorti en 1986.
== act 1980 2 Dangereusement vôtre
Quel acteur joue James Bond dans « Dangereusement vôtre » (1985) ? | Roger Moore | Christopher Walken | Michael Biehn | Harrison Ford | Mel Gibson // Aussi dans « Moonraker » (1979).
Quel rôle joue Roger Moore dans « Dangereusement vôtre » (1985) ? | James Bond | Max Zorin | Thulsa Doom | John McClane | Josselin Beaumont
Dans quel film Roger Moore joue-t-il James Bond ? | Dangereusement vôtre | Les Incorruptibles | Rocky 4 | Bloodsport | Batman // Sorti en 1985.
Quel acteur joue Max Zorin dans « Dangereusement vôtre » (1985) ? | Christopher Walken | Roger Moore | Harrison Ford | Sean Connery | John Ashton // Aussi dans « Sleepy Hollow » (1999).
Quel rôle joue Christopher Walken dans « Dangereusement vôtre » (1985) ? | Max Zorin | James Bond | Le commissaire Jordan | Ramirez | Eliot Ness
Dans quel film Christopher Walken joue-t-il Max Zorin ? | Dangereusement vôtre | Arrête-moi si tu peux | Voyage au bout de l'enfer | Le Flic de Beverly Hills | Indiana Jones et le Temple maudit // Sorti en 1985.
Quel film réunit Roger Moore et Christopher Walken ? | Dangereusement vôtre | Predator | Indiana Jones et la Dernière Croisade | Platoon | Piège de cristal // Sorti en 1985.
== act 1980 3 Dangereusement vôtre
Quelle actrice joue May Day dans « Dangereusement vôtre » (1985) ? | Grace Jones | Sigourney Weaver | Alyssa Milano | Bonnie Bedelia | Nancy Allen
Quel rôle joue Grace Jones dans « Dangereusement vôtre » (1985) ? | May Day | Entity | Marion Ravenwood | Cindy | Anne Lewis
== dra 1980 1 Dirty Dancing
Quel acteur joue Johnny Castle dans « Dirty Dancing » (1987) ? | Patrick Swayze | Jerry Orbach | Robin Williams | Robert De Niro | Al Pacino // Aussi dans « Ghost » (1990).
Quel rôle joue Patrick Swayze dans « Dirty Dancing » (1987) ? | Johnny Castle | Le docteur Houseman | Maître Martinaud | Auguste Rodin | Raymond Babbitt
Dans quel film Patrick Swayze joue-t-il Johnny Castle ? | Dirty Dancing | Ghost | Point Break | Le Cercle des poètes disparus | Witness // Sorti en 1987.
Quel film réunit Patrick Swayze et Jennifer Grey ? | Dirty Dancing | Raging Bull | Platoon | Le Grand Bleu | Out of Africa // Sorti en 1987.
{Pastèque}{Chaussons de danse}Quel acteur apprend à danser à Bébé dans ce film de 1987 ? | Patrick Swayze | John Travolta | Richard Gere | Tom Cruise | Kevin Bacon // « Dirty Dancing » : la pastèque est le prétexte de Bébé pour entrer à la fête.
== dra 1980 2 Dirty Dancing
Quelle actrice joue Bébé dans « Dirty Dancing » (1987) ? | Jennifer Grey | Valeria Golino | Rosanna Arquette | Brigitte Fossey | Romy Schneider
Quel rôle joue Jennifer Grey dans « Dirty Dancing » (1987) ? | Bébé | Elvira | Susanna | Lola | Vickie LaMotta
Dans quel film Jennifer Grey joue-t-elle Bébé ? | Dirty Dancing | Le Cercle des poètes disparus | Raging Bull | Top Gun | Le Grand Bleu // Sorti en 1987.
Quel acteur joue le docteur Houseman dans « Dirty Dancing » (1987) ? | Jerry Orbach | Patrick Swayze | Yves Montand | Gérard Depardieu | Lukas Haas
Quel rôle joue Jerry Orbach dans « Dirty Dancing » (1987) ? | Le docteur Houseman | Johnny Castle | Zorg | Tony Montana | Joey LaMotta
== sf 1980 2 Dune
Quel acteur joue Paul Atréides dans « Dune » (1984) ? | Kyle MacLachlan | Sting | Kurtwood Smith | Louis de Funès | Harrison Ford
Quel rôle joue Kyle MacLachlan dans « Dune » (1984) ? | Paul Atréides | Feyd-Rautha | Clarence Boddicker | Dutch | Roy Batty
Dans quel film Kyle MacLachlan joue-t-il Paul Atréides ? | Dune | New York 1997 | Mad Max : Au-delà du dôme du tonnerre | Tron | E.T., l'extra-terrestre // Sorti en 1984.
Quel film réunit Kyle MacLachlan et Sting ? | Dune | New York 1997 | Aliens, le retour | L'Empire contre-attaque | Blade Runner // Sorti en 1984.
== sf 1980 3 Dune
Quel acteur joue Feyd-Rautha dans « Dune » (1984) ? | Sting | Kyle MacLachlan | Michael J. Fox | Louis de Funès | Lance Henriksen
Quel rôle joue Sting dans « Dune » (1984) ? | Feyd-Rautha | Paul Atréides | Marty McFly | Snake Plissken | Dillon
Dans quel film Sting joue-t-il Feyd-Rautha ? | Dune | Predator | The Thing | Tron | Terminator // Sorti en 1984.
Quelle actrice joue dame Jessica dans « Dune » (1984) ? | Francesca Annis | Drew Barrymore | Carrie Fisher | Sigourney Weaver | Daryl Hannah
Quel rôle joue Francesca Annis dans « Dune » (1984) ? | Dame Jessica | Entity | Gertie | La princesse Leia | Anne Lewis
== sf 1980 1 E.T., l'extra-terrestre
Quel acteur joue Elliott dans « E.T., l'extra-terrestre » (1982) ? | Henry Thomas | Keith David | Jeff Bridges | Michael Biehn | Christopher Lloyd
Quel rôle joue Henry Thomas dans « E.T., l'extra-terrestre » (1982) ? | Elliott | Clarence Boddicker | Le Bombé | Kevin Flynn | Paul Atréides
Dans quel film Henry Thomas joue-t-il Elliott ? | E.T., l'extra-terrestre | Aliens, le retour | Dune | The Thing | La Mouche // Sorti en 1982.
Quelle actrice joue Gertie dans « E.T., l'extra-terrestre » (1982) ? | Drew Barrymore | Dee Wallace | Sean Young | Carrie Fisher | Nancy Allen // Aussi dans « Scream » (1996).
Quel rôle joue Drew Barrymore dans « E.T., l'extra-terrestre » (1982) ? | Gertie | Mary | Dame Jessica | Ellen Ripley | Entity
Dans quel film Drew Barrymore joue-t-elle Gertie ? | E.T., l'extra-terrestre | Scream | Retour vers le futur | RoboCop | Mad Max : Au-delà du dôme du tonnerre // Sorti en 1982.
Quel film réunit Henry Thomas et Drew Barrymore ? | E.T., l'extra-terrestre | Predator | Dune | Tron | La Mouche // Sorti en 1982.
{Vélo}{Pleine lune}Quelle future star avait 6 ans pendant le tournage de ce film de 1982 ? | Drew Barrymore | Winona Ryder | Jodie Foster | Christina Ricci | Kirsten Dunst // Elle joue Gertie dans « E.T. ».
== sf 1980 2 E.T., l'extra-terrestre
Quelle actrice joue Mary dans « E.T., l'extra-terrestre » (1982) ? | Dee Wallace | Drew Barrymore | Linda Hamilton | Sigourney Weaver | Nancy Allen
Quel rôle joue Dee Wallace dans « E.T., l'extra-terrestre » (1982) ? | Mary | Gertie | Anne Lewis | La princesse Leia | Entity
== dra 1980 2 Elephant Man
Dans quel film John Hurt joue-t-il John Merrick ? | Elephant Man | Alien, le huitième passager | Out of Africa | Garde à vue | Platoon // Sorti en 1980.
Quel acteur joue le docteur Treves dans « Elephant Man » (1980) ? | Anthony Hopkins | John Hurt | Robert De Niro | Jean-Marc Barr | Harrison Ford // Aussi dans « Le Masque de Zorro » (1998).
Quel rôle joue Anthony Hopkins dans « Elephant Man » (1980) ? | Le docteur Treves | John Merrick | Le docteur Houseman | Tony Montana | Enzo
Dans quel film Anthony Hopkins joue-t-il le docteur Treves ? | Elephant Man | Le Masque de Zorro | Le Silence des agneaux | Tchao Pantin | La Boum // Sorti en 1980.
Quel film réunit John Hurt et Anthony Hopkins ? | Elephant Man | Le Grand Bleu | Karaté Kid | Quand Harry rencontre Sally | Garde à vue // Sorti en 1980.
== dra 1980 3 Elephant Man
Quelle actrice joue Mme Kendal dans « Elephant Man » (1980) ? | Anne Bancroft | Meryl Streep | Michelle Pfeiffer | Brigitte Nielsen | Kelly McGillis
Quel rôle joue Anne Bancroft dans « Elephant Man » (1980) ? | Mme Kendal | Susanna | Elvira | Vic | Bébé
== hor 1980 1 Evil Dead
Quel acteur joue Ash dans « Evil Dead » (1981) ? | Bruce Campbell | Doug Bradley | Michael Biehn | Jack Nicholson | Jeff Goldblum
Quel rôle joue Bruce Campbell dans « Evil Dead » (1981) ? | Ash | Le caporal Hicks | MacReady | Steve Freeling | Billy
Dans quel film Bruce Campbell joue-t-il Ash ? | Evil Dead | Poltergeist | Vendredi 13 | La Mouche | The Thing // Sorti en 1981.
== fan,ave 1980 2 Excalibur
Quel acteur joue le roi Arthur dans « Excalibur » (1981) ? | Nigel Terry | Nicol Williamson | Nicholas Clay | Arnold Schwarzenegger | David Bowie
Quel rôle joue Nigel Terry dans « Excalibur » (1981) ? | Le roi Arthur | Merlin | Lancelot | Thulsa Doom | Fezzik
Dans quel film Nigel Terry joue-t-il le roi Arthur ? | Excalibur | Willow | Conan le Barbare | Princess Bride | Labyrinthe // Sorti en 1981.
Quel film réunit Nigel Terry et Nicol Williamson ? | Excalibur | L'Histoire sans fin | Conan le Barbare | Willow | Princess Bride // Sorti en 1981.
== fan,ave 1980 3 Excalibur
Quel acteur joue Merlin dans « Excalibur » (1981) ? | Nicol Williamson | Nigel Terry | Nicholas Clay | David Bowie | Noah Hathaway
Quel rôle joue Nicol Williamson dans « Excalibur » (1981) ? | Merlin | Le roi Arthur | Lancelot | Atreyu | Thulsa Doom
Dans quel film Nicol Williamson joue-t-il Merlin ? | Excalibur | Princess Bride | Conan le Barbare | Willow | Labyrinthe // Sorti en 1981.
Quelle actrice joue Morgane dans « Excalibur » (1981) ? | Helen Mirren | Tami Stronach | Sandahl Bergman | Robin Wright | Joanne Whalley
Quel rôle joue Helen Mirren dans « Excalibur » (1981) ? | Morgane | Sorsha | Bouton d'or | Valeria | Dana Barrett
Quel acteur joue Lancelot dans « Excalibur » (1981) ? | Nicholas Clay | Nigel Terry | Nicol Williamson | Mandy Patinkin | Warwick Davis
Quel rôle joue Nicholas Clay dans « Excalibur » (1981) ? | Lancelot | Le roi Arthur | Merlin | Atreyu | Thulsa Doom
== pol,dra 1980 2 Garde à vue
Quel acteur joue l'inspecteur Gallien dans « Garde à vue » (1981) ? | Lino Ventura | Michel Serrault | Guy Marchand | Al Pacino | Harrison Ford
Quel rôle joue Lino Ventura dans « Garde à vue » (1981) ? | L'inspecteur Gallien | Maître Martinaud | L'inspecteur Belmont | Manny Ribera | Samuel
Dans quel film Lino Ventura joue-t-il l'inspecteur Gallien ? | Garde à vue | Witness | Scarface | Il était une fois en Amérique | Tchao Pantin // Sorti en 1981.
Quel acteur joue maître Martinaud dans « Garde à vue » (1981) ? | Michel Serrault | Lino Ventura | Guy Marchand | Coluche | Robert De Niro // Aussi dans « La Cage aux folles » (1978).
Quel rôle joue Michel Serrault dans « Garde à vue » (1981) ? | Maître Martinaud | L'inspecteur Gallien | L'inspecteur Belmont | Lambert | Noodles
Dans quel film Michel Serrault joue-t-il maître Martinaud ? | Garde à vue | La Cage aux folles | Il était une fois en Amérique | Scarface | Witness // Sorti en 1981.
Quel film réunit Lino Ventura et Michel Serrault ? | Garde à vue | Tchao Pantin | Witness | Il était une fois en Amérique | Scarface // Sorti en 1981.
== pol,dra 1980 3 Garde à vue
Quelle actrice joue Chantal Martinaud dans « Garde à vue » (1981) ? | Romy Schneider | Michelle Pfeiffer | Kelly McGillis | Rosanna Arquette | Priscilla Presley // Aussi dans « César et Rosalie » (1972).
Quel rôle joue Romy Schneider dans « Garde à vue » (1981) ? | Chantal Martinaud | Rachel Lapp | Deborah enfant | Lola | Gina Montana
Quel acteur joue l'inspecteur Belmont dans « Garde à vue » (1981) ? | Guy Marchand | Lino Ventura | Michel Serrault | Harrison Ford | Coluche
Quel rôle joue Guy Marchand dans « Garde à vue » (1981) ? | L'inspecteur Belmont | L'inspecteur Gallien | Maître Martinaud | Noodles | John Book
== hor,com,fan 1980 1 Gremlins
Quel acteur joue Billy dans « Gremlins » (1984) ? | Zach Galligan | Hoyt Axton | Harold Ramis | Mandy Patinkin | David Naughton
Quel rôle joue Zach Galligan dans « Gremlins » (1984) ? | Billy | Rand Peltzer | Daryl Van Horne | Glen Lantz | Fezzik
Dans quel film Zach Galligan joue-t-il Billy ? | Gremlins | Beetlejuice | Big | Les Griffes de la nuit | Les Sorcières d'Eastwick // Sorti en 1984.
Quel film réunit Zach Galligan et Phoebe Cates ? | Gremlins | Beetlejuice | Princess Bride | SOS Fantômes | Les Sorcières d'Eastwick // Sorti en 1984.
== hor,com,fan 1980 2 Gremlins
Quelle actrice joue Kate dans « Gremlins » (1984) ? | Phoebe Cates | Winona Ryder | Heather Langenkamp | Clare Higgins | Sigourney Weaver
Quel rôle joue Phoebe Cates dans « Gremlins » (1984) ? | Kate | Bouton d'or | Alexandra | Sorsha | Mme Le Quesnoy
Dans quel film Phoebe Cates joue-t-elle Kate ? | Gremlins | Beetlejuice | Les Griffes de la nuit | SOS Fantômes | Les Sorcières d'Eastwick // Sorti en 1984.
Quel acteur joue Rand Peltzer dans « Gremlins » (1984) ? | Hoyt Axton | Zach Galligan | Michael Keaton | Cary Elwes | Jack Nicholson
Quel rôle joue Hoyt Axton dans « Gremlins » (1984) ? | Rand Peltzer | Billy | Adam Maitland | Peter Venkman | Daryl Van Horne
== ave 1980 1 Greystoke, la légende de Tarzan
Quel acteur joue Tarzan dans « Greystoke, la légende de Tarzan » (1984) ? | Christophe Lambert | Ian Holm | Arnold Schwarzenegger | Harrison Ford | Sean Astin // Aussi dans « Highlander » (1986).
Quelle actrice joue Jane Porter dans « Greystoke, la légende de Tarzan » (1984) ? | Andie MacDowell | Joanne Whalley | Rosanna Arquette | Sandahl Bergman | Robin Wright // Aussi dans « Quatre mariages et un enterrement » (1994).
Quel rôle joue Andie MacDowell dans « Greystoke, la légende de Tarzan » (1984) ? | Jane Porter | La reine Bavmorda | Valeria | La princesse Leia | Sarah
Dans quel film Andie MacDowell joue-t-elle Jane Porter ? | Greystoke, la légende de Tarzan | Un jour sans fin | Quatre mariages et un enterrement | Princess Bride | La Chèvre // Sorti en 1984.
Quel film réunit Christophe Lambert et Andie MacDowell ? | Greystoke, la légende de Tarzan | Le Nom de la rose | Conan le Barbare | Willow | Excalibur // Sorti en 1984.
== ave 1980 2 Greystoke, la légende de Tarzan
Quel acteur joue le capitaine D'Arnot dans « Greystoke, la légende de Tarzan » (1984) ? | Ian Holm | Christophe Lambert | Harrison Ford | Ron Perlman | Josh Brolin // Aussi dans « Le Cinquième Élément » (1997).
Quel rôle joue Ian Holm dans « Greystoke, la légende de Tarzan » (1984) ? | Le capitaine D'Arnot | Jack Colton | Demi-Lune | Indiana Jones | George McFly
== hor 1980 2 Génération perdue
Quel acteur joue David dans « Génération perdue » (1987) ? | Kiefer Sutherland | Jason Patric | Corey Haim | Doug Bradley | Zach Galligan
Quel rôle joue Kiefer Sutherland dans « Génération perdue » (1987) ? | David | Michael | Sam | Adam Maitland | Seth Brundle
Dans quel film Kiefer Sutherland joue-t-il David ? | Génération perdue | Evil Dead | The Thing | Beetlejuice | La Mouche // Sorti en 1987.
Quel film réunit Kiefer Sutherland et Jason Patric ? | Génération perdue | Le Loup-garou de Londres | Shining | Gremlins | Poltergeist // Sorti en 1987.
== hor 1980 3 Génération perdue
Quel acteur joue Michael dans « Génération perdue » (1987) ? | Jason Patric | Kiefer Sutherland | Corey Haim | Michael Keaton | Jeff Goldblum
Quel rôle joue Jason Patric dans « Génération perdue » (1987) ? | Michael | David | Sam | Billy | Seth Brundle
Dans quel film Jason Patric joue-t-il Michael ? | Génération perdue | Vendredi 13 | Shining | La Mouche | Poltergeist // Sorti en 1987.
Quel acteur joue Sam dans « Génération perdue » (1987) ? | Corey Haim | Kiefer Sutherland | Jason Patric | Michael Biehn | Doug Bradley
Quel rôle joue Corey Haim dans « Génération perdue » (1987) ? | Sam | David | Michael | Freddy Krueger | Seth Brundle
== hor,fan 1980 3 Hellraiser : Le Pacte
Quel acteur joue Pinhead dans « Hellraiser : Le Pacte » (1987) ? | Doug Bradley | Robert Englund | Alec Baldwin | Bill Murray | Cary Elwes
Quel rôle joue Doug Bradley dans « Hellraiser : Le Pacte » (1987) ? | Pinhead | Freddy Krueger | Billy | Adam Maitland | Daryl Van Horne
Dans quel film Doug Bradley joue-t-il Pinhead ? | Hellraiser : Le Pacte | Gremlins | Les Griffes de la nuit | Beetlejuice | La Mouche // Sorti en 1987.
Quelle actrice joue Kirsty Cotton dans « Hellraiser : Le Pacte » (1987) ? | Ashley Laurence | Clare Higgins | Phoebe Cates | Heather Langenkamp | Heather O'Rourke
Quel rôle joue Ashley Laurence dans « Hellraiser : Le Pacte » (1987) ? | Kirsty Cotton | Julia | Lydia Deetz | Bouton d'or | Valeria
Dans quel film Ashley Laurence joue-t-elle Kirsty Cotton ? | Hellraiser : Le Pacte | Beetlejuice | Les Griffes de la nuit | Gremlins | Les Sorcières d'Eastwick // Sorti en 1987.
Quelle actrice joue Julia dans « Hellraiser : Le Pacte » (1987) ? | Clare Higgins | Ashley Laurence | Heather Langenkamp | Winona Ryder | Helen Mirren
Quel rôle joue Clare Higgins dans « Hellraiser : Le Pacte » (1987) ? | Julia | Kirsty Cotton | Lydia Deetz | Nancy Thompson | Kate
Quel film réunit Doug Bradley et Ashley Laurence ? | Hellraiser : Le Pacte | Les Griffes de la nuit | Beetlejuice | Gremlins | Vendredi 13 // Sorti en 1987.
== fan,act 1980 1 Highlander
Quel acteur joue Connor MacLeod dans « Highlander » (1986) ? | Christophe Lambert | Sean Connery | Clancy Brown | Arnold Schwarzenegger | Michael Keaton // Aussi dans « Subway » (1985).
Quel rôle joue Christophe Lambert dans « Highlander » (1986) ? | Connor MacLeod | Ramirez | Le Kurgan | Le Joker | Glen Lantz
Dans quel film Christophe Lambert joue-t-il Connor MacLeod ? | Highlander | Subway | Greystoke, la légende de Tarzan | Conan le Barbare | Batman // Sorti en 1986.
Quel acteur joue Ramirez dans « Highlander » (1986) ? | Sean Connery | Christophe Lambert | Clancy Brown | Arnold Schwarzenegger | Michael Keaton // Aussi dans « Le Crime de l'Orient-Express » (1974).
Quel rôle joue Sean Connery dans « Highlander » (1986) ? | Ramirez | Connor MacLeod | Le Kurgan | Le Joker | Snake Plissken
Dans quel film Sean Connery joue-t-il Ramirez ? | Highlander | Rock | Indiana Jones et la Dernière Croisade | Batman | Conan le Barbare // Sorti en 1986.
Quel film réunit Christophe Lambert et Sean Connery ? | Highlander | Conan le Barbare | Batman | Platoon | New York 1997 // Sorti en 1986.
== act 1980 2 Highlander
Quel acteur joue à la fois dans « Highlander » et dans « Les Incorruptibles » ? | Sean Connery | Andy Garcia | Robert De Niro | Arnold Schwarzenegger | Michael Keaton
== fan,act 1980 2 Highlander
Quel acteur joue le Kurgan dans « Highlander » (1986) ? | Clancy Brown | Christophe Lambert | Sean Connery | Arnold Schwarzenegger | Michael Keaton
Quel rôle joue Clancy Brown dans « Highlander » (1986) ? | Le Kurgan | Connor MacLeod | Ramirez | Le Joker | Thulsa Doom
{Épées}{Écosse}Quel acteur joue le héros immortel de ce film de 1986 ? | Christophe Lambert | Sean Connery | Mel Gibson | Patrick Swayze | Rutger Hauer // « Highlander ».
== dra 1980 2 Il était une fois en Amérique
Quel acteur joue à la fois dans « Il était une fois en Amérique » et dans « Raging Bull » ? | Robert De Niro | James Woods | Richard Anconina | Harrison Ford | Lino Ventura
== pol,dra 1980 2 Il était une fois en Amérique
Quel acteur joue Noodles dans « Il était une fois en Amérique » (1984) ? | Robert De Niro | James Woods | Richard Anconina | Michel Serrault | Al Pacino // Aussi dans « Taxi Driver » (1976).
Quel rôle joue Robert De Niro dans « Il était une fois en Amérique » (1984) ? | Noodles | Max | Tony Montana | Maître Martinaud | René Boisrond
Dans quel film Robert De Niro joue-t-il Noodles ? | Il était une fois en Amérique | Casino | Heat | Witness | Tchao Pantin // Sorti en 1984.
Quel film réunit Robert De Niro et James Woods ? | Il était une fois en Amérique | Witness | Garde à vue | Tchao Pantin | Scarface // Sorti en 1984.
== pol,dra 1980 3 Il était une fois en Amérique
Quel acteur joue Max dans « Il était une fois en Amérique » (1984) ? | James Woods | Robert De Niro | Al Pacino | Coluche | Lukas Haas
Quel rôle joue James Woods dans « Il était une fois en Amérique » (1984) ? | Max | Noodles | John Book | Maître Martinaud | Manny Ribera
Dans quel film James Woods joue-t-il Max ? | Il était une fois en Amérique | Tchao Pantin | Garde à vue | Witness | Scarface // Sorti en 1984.
Quelle actrice joue Deborah enfant dans « Il était une fois en Amérique » (1984) ? | Jennifer Connelly | Michelle Pfeiffer | Romy Schneider | Kelly McGillis | Agnès Soral // Aussi dans « Top Gun : Maverick » (2022).
Quel rôle joue Jennifer Connelly dans « Il était une fois en Amérique » (1984) ? | Deborah enfant | Lola | Rachel Lapp | Gina Montana | Bébé
== ave 1980 1 Indiana Jones et la Dernière Croisade
Quel acteur joue à la fois dans « Indiana Jones et la Dernière Croisade » et dans « L'Empire contre-attaque » ? | Harrison Ford | River Phoenix | Billy Dee Williams | Paul Freeman | Ke Huy Quan
== ave,act 1980 1 Indiana Jones et la Dernière Croisade
Quel acteur joue Indiana Jones dans « Indiana Jones et la Dernière Croisade » (1989) ? | Harrison Ford | Sean Connery | River Phoenix | Paul Freeman | Ke Huy Quan // Aussi dans « Blade Runner » (1982).
Quel acteur joue Henry Jones senior dans « Indiana Jones et la Dernière Croisade » (1989) ? | Sean Connery | Harrison Ford | River Phoenix | Arnold Schwarzenegger | Ke Huy Quan // Aussi dans « Le Crime de l'Orient-Express » (1974).
Quel film réunit Harrison Ford et Sean Connery ? | Indiana Jones et la Dernière Croisade | Conan le Barbare | Piège de cristal | Rocky 4 | Predator // Sorti en 1989.
== ave,act 1980 2 Indiana Jones et la Dernière Croisade
Quelle actrice joue Elsa Schneider dans « Indiana Jones et la Dernière Croisade » (1989) ? | Alison Doody | Sandahl Bergman | Karen Allen | Tina Turner | Elisabeth Shue
Quel rôle joue Alison Doody dans « Indiana Jones et la Dernière Croisade » (1989) ? | Elsa Schneider | Valeria | Marion Ravenwood | May Day | Morgane
== ave,act 1980 3 Indiana Jones et la Dernière Croisade
Quel acteur joue le jeune Indiana Jones dans « Indiana Jones et la Dernière Croisade » (1989) ? | River Phoenix | Harrison Ford | Sean Connery | Arnold Schwarzenegger | Ian Holm
== ave 1980 1 Indiana Jones et le Temple maudit
Quel acteur joue à la fois dans « Indiana Jones et le Temple maudit » et dans « L'Empire contre-attaque » ? | Harrison Ford | Ke Huy Quan | Billy Dee Williams | Arnold Schwarzenegger | Sean Connery
== ave,act 1980 1 Indiana Jones et le Temple maudit
Quel acteur joue Indiana Jones dans « Indiana Jones et le Temple maudit » (1984) ? | Harrison Ford | Ke Huy Quan | River Phoenix | Arnold Schwarzenegger | Thomas F. Wilson // Aussi dans « Le Fugitif » (1993).
Quel film réunit Harrison Ford et Kate Capshaw ? | Indiana Jones et le Temple maudit | Conan le Barbare | RoboCop | Aliens, le retour | Le Marginal // Sorti en 1984.
== ave 1980 2 Indiana Jones et le Temple maudit
Quel acteur joue à la fois dans « Indiana Jones et le Temple maudit » et dans « Les Goonies » ? | Ke Huy Quan | Sean Astin | Josh Brolin | James Earl Jones | Paul Freeman
== ave,act 1980 2 Indiana Jones et le Temple maudit
Quelle actrice joue Willie Scott dans « Indiana Jones et le Temple maudit » (1984) ? | Kate Capshaw | Karen Allen | Sandahl Bergman | Joanne Whalley | Kathleen Turner
Quel rôle joue Kate Capshaw dans « Indiana Jones et le Temple maudit » (1984) ? | Willie Scott | Elsa Schneider | Valeria | Marion Ravenwood | Cindy
Dans quel film Kate Capshaw joue-t-elle Willie Scott ? | Indiana Jones et le Temple maudit | Conan le Barbare | Les Aventuriers de l'arche perdue | Indiana Jones et la Dernière Croisade | À la poursuite du diamant vert // Sorti en 1984.
Quel acteur joue Demi-Lune dans « Indiana Jones et le Temple maudit » (1984) ? | Ke Huy Quan | Harrison Ford | Arnold Schwarzenegger | Paul Freeman | Sean Connery // Aussi dans « Everything Everywhere All at Once » (2022).
Quel rôle joue Ke Huy Quan dans « Indiana Jones et le Temple maudit » (1984) ? | Demi-Lune | Maverick | Luke Skywalker | Snake Plissken | Chris Taylor
== dra 1980 1 Jean de Florette
Quel acteur joue le Papet dans « Jean de Florette » (1986) ? | Yves Montand | Daniel Auteuil | Gérard Depardieu | Dolph Lundgren | Coluche // Aussi dans « César et Rosalie » (1972).
Quel rôle joue Yves Montand dans « Jean de Florette » (1986) ? | Le Papet | Ugolin | Auguste Rodin | Joey LaMotta | Maverick
Dans quel film Yves Montand joue-t-il le Papet ? | Jean de Florette | Le Cercle rouge | César et Rosalie | Rain Man | Out of Africa // Sorti en 1986.
Quel acteur joue Ugolin dans « Jean de Florette » (1986) ? | Daniel Auteuil | Yves Montand | Gérard Depardieu | James Woods | Richard Anconina // Aussi dans « La Reine Margot » (1994).
Quel rôle joue Daniel Auteuil dans « Jean de Florette » (1986) ? | Ugolin | Le Papet | John Book | L'inspecteur Gallien | Le docteur Houseman
Dans quel film Daniel Auteuil joue-t-il Ugolin ? | Jean de Florette | La Doublure | 36 quai des Orfèvres | Raging Bull | Karaté Kid // Sorti en 1986.
Quel film réunit Yves Montand et Daniel Auteuil ? | Jean de Florette | Elephant Man | Le Cercle des poètes disparus | Camille Claudel | Quand Harry rencontre Sally // Sorti en 1986.
== dra 1980 2 Jean de Florette
Quel acteur joue Jean Cadoret dans « Jean de Florette » (1986) ? | Gérard Depardieu | Yves Montand | Daniel Auteuil | Sylvester Stallone | Patrick Swayze // Aussi dans « La Môme » (2007).
== dra 1980 3 Jean de Florette
Quel acteur joue à la fois dans « Jean de Florette » et dans « Camille Claudel » ? | Gérard Depardieu | Yves Montand | Daniel Auteuil | Ralph Macchio | Sylvester Stallone
== dra,act 1980 1 Karaté Kid
Quel acteur joue Daniel LaRusso dans « Karaté Kid » (1984) ? | Ralph Macchio | Pat Morita | William Zabka | Tom Cruise | Sylvester Stallone
Quel rôle joue Ralph Macchio dans « Karaté Kid » (1984) ? | Daniel LaRusso | Monsieur Miyagi | Johnny Lawrence | Ivan Drago | Chris Taylor
Dans quel film Ralph Macchio joue-t-il Daniel LaRusso ? | Karaté Kid | Rocky 4 | Platoon | Top Gun | Raging Bull // Sorti en 1984.
Quel film réunit Ralph Macchio et Pat Morita ? | Karaté Kid | Top Gun | Platoon | Rocky 4 | La Boum // Sorti en 1984.
== dra,act 1980 2 Karaté Kid
Quel acteur joue Monsieur Miyagi dans « Karaté Kid » (1984) ? | Pat Morita | Ralph Macchio | William Zabka | Willem Dafoe | Val Kilmer
Quel rôle joue Pat Morita dans « Karaté Kid » (1984) ? | Monsieur Miyagi | Daniel LaRusso | Johnny Lawrence | Chris Taylor | Maverick
Dans quel film Pat Morita joue-t-il Monsieur Miyagi ? | Karaté Kid | Platoon | Top Gun | Rocky 4 | Le Flic de Beverly Hills // Sorti en 1984.
Quelle actrice joue Ali dans « Karaté Kid » (1984) ? | Elisabeth Shue | Bonnie Bedelia | Kelly McGillis | Cathy Moriarty | Nancy Allen
Quel rôle joue Elisabeth Shue dans « Karaté Kid » (1984) ? | Ali | Charlie | Lola | Vickie LaMotta | Elvira
== dra,act 1980 3 Karaté Kid
Quel acteur joue Johnny Lawrence dans « Karaté Kid » (1984) ? | William Zabka | Ralph Macchio | Pat Morita | Sylvester Stallone | Charlie Sheen
Quel rôle joue William Zabka dans « Karaté Kid » (1984) ? | Johnny Lawrence | Daniel LaRusso | Monsieur Miyagi | Maverick | Ivan Drago
== act 1980 1 L'Arme fatale
Quel acteur joue à la fois dans « L'Arme fatale » et dans « Mad Max : Au-delà du dôme du tonnerre » ? | Mel Gibson | Gary Busey | Danny Glover | Peter Weller | Eddie Murphy
== act,pol 1980 1 L'Arme fatale
Quel acteur joue Martin Riggs dans « L'Arme fatale » (1987) ? | Mel Gibson | Danny Glover | Gary Busey | Jean-Paul Belmondo | Peter Weller // Aussi dans « Mad Max : Au-delà du dôme du tonnerre » (1985).
Quel rôle joue Mel Gibson dans « L'Arme fatale » (1987) ? | Martin Riggs | Roger Murtaugh | Monsieur Joshua | Axel Foley | Eliot Ness
Dans quel film Mel Gibson joue-t-il Martin Riggs ? | L'Arme fatale | Mad Max : Au-delà du dôme du tonnerre | Mad Max | RoboCop | Le Marginal // Sorti en 1987.
Quel acteur joue Roger Murtaugh dans « L'Arme fatale » (1987) ? | Danny Glover | Mel Gibson | Gary Busey | Eddie Murphy | Kevin Costner // Aussi dans « Saw » (2004).
Quel rôle joue Danny Glover dans « L'Arme fatale » (1987) ? | Roger Murtaugh | Martin Riggs | Monsieur Joshua | Clarence Boddicker | Le commissaire Jordan
Dans quel film Danny Glover joue-t-il Roger Murtaugh ? | L'Arme fatale | Saw | Les Incorruptibles | Le Flic de Beverly Hills | Le Marginal // Sorti en 1987.
Quel film réunit Mel Gibson et Danny Glover ? | L'Arme fatale | RoboCop | Les Incorruptibles | Le Flic de Beverly Hills | Le Marginal // Sorti en 1987.
== act,pol 1980 2 L'Arme fatale
Quel acteur joue Monsieur Joshua dans « L'Arme fatale » (1987) ? | Gary Busey | Mel Gibson | Danny Glover | Eddie Murphy | Robert De Niro // Aussi dans « Point Break » (1991).
Quel rôle joue Gary Busey dans « L'Arme fatale » (1987) ? | Monsieur Joshua | Martin Riggs | Roger Murtaugh | Le commissaire Jordan | Axel Foley
== com,ave 1980 1 L'As des as
Quel acteur joue Jo Cavalier dans « L'As des as » (1982) ? | Jean-Paul Belmondo | Gérard Depardieu | Danny DeVito | Sean Astin | Paul Hogan // Aussi dans « Le Professionnel » (1981).
Quel rôle joue Jean-Paul Belmondo dans « L'As des as » (1982) ? | Jo Cavalier | Data | Marty McFly | François Perrin | Ralph
Dans quel film Jean-Paul Belmondo joue-t-il Jo Cavalier ? | L'As des as | Le Marginal | Borsalino | Crocodile Dundee | Les Goonies // Sorti en 1982.
Quel film réunit Jean-Paul Belmondo et Marie-France Pisier ? | L'As des as | À la poursuite du diamant vert | Retour vers le futur | Crocodile Dundee | La Chèvre // Sorti en 1982.
== com,ave 1980 2 L'As des as
Quelle actrice joue Gaby Delcourt dans « L'As des as » (1982) ? | Marie-France Pisier | Kathleen Turner | Linda Kozlowski | Lea Thompson | Robin Wright
Quel rôle joue Marie-France Pisier dans « L'As des as » (1982) ? | Gaby Delcourt | Bouton d'or | Lorraine | Elsa Schneider | Ophelia
Dans quel film Marie-France Pisier joue-t-elle Gaby Delcourt ? | L'As des as | Crocodile Dundee | À la poursuite du diamant vert | Retour vers le futur | Les Goonies // Sorti en 1982.
== sf,ave 1980 1 L'Empire contre-attaque
Quel acteur joue Luke Skywalker dans « L'Empire contre-attaque » (1980) ? | Mark Hamill | Harrison Ford | Billy Dee Williams | Thomas F. Wilson | Kyle MacLachlan // Aussi dans « La Guerre des étoiles » (1977).
Quel rôle joue Mark Hamill dans « L'Empire contre-attaque » (1980) ? | Luke Skywalker | Han Solo | Lando Calrissian | Marty McFly | Feyd-Rautha
Dans quel film Mark Hamill joue-t-il Luke Skywalker ? | L'Empire contre-attaque | Retour vers le futur | Les Aventuriers de l'arche perdue | Predator | Les Goonies // Sorti en 1980.
Quel acteur joue Han Solo dans « L'Empire contre-attaque » (1980) ? | Harrison Ford | Mark Hamill | Billy Dee Williams | Christopher Lloyd | Nigel Terry // Aussi dans « Star Wars : Le Réveil de la Force » (2015).
Quel rôle joue Harrison Ford dans « L'Empire contre-attaque » (1980) ? | Han Solo | Luke Skywalker | Lando Calrissian | Biff Tannen | Le Glaude
Dans quel film Harrison Ford joue-t-il Han Solo ? | L'Empire contre-attaque | Le Fugitif | Indiana Jones et le Cadran de la destinée | Retour vers le futur | L'Histoire sans fin // Sorti en 1980.
Quel film réunit Mark Hamill et Harrison Ford ? | L'Empire contre-attaque | Retour vers le futur | Excalibur | Dune | Conan le Barbare // Sorti en 1980.
== sf,ave 1980 2 L'Empire contre-attaque
Quel acteur joue Lando Calrissian dans « L'Empire contre-attaque » (1980) ? | Billy Dee Williams | Mark Hamill | Harrison Ford | Christopher Lloyd | Warwick Davis
Quel rôle joue Billy Dee Williams dans « L'Empire contre-attaque » (1980) ? | Lando Calrissian | Luke Skywalker | Han Solo | Marty McFly | Clarence Boddicker
Quelle actrice joue la princesse Leia dans « L'Empire contre-attaque » (1980) ? | Carrie Fisher | Lea Thompson | Joanne Whalley | Robin Wright | Andie MacDowell // Aussi dans « La Guerre des étoiles » (1977).
Quel rôle joue Carrie Fisher dans « L'Empire contre-attaque » (1980) ? | La princesse Leia | Sue Charlton | Elsa Schneider | Marion Ravenwood | La reine Bavmorda
== fan,ave 1980 2 L'Histoire sans fin
Quel acteur joue Atreyu dans « L'Histoire sans fin » (1984) ? | Noah Hathaway | Barret Oliver | David Bowie | Arnold Schwarzenegger | Mandy Patinkin
Quel rôle joue Noah Hathaway dans « L'Histoire sans fin » (1984) ? | Atreyu | Bastien | Thulsa Doom | Merlin | Freddy Krueger
Dans quel film Noah Hathaway joue-t-il Atreyu ? | L'Histoire sans fin | Labyrinthe | Conan le Barbare | Willow | Princess Bride // Sorti en 1984.
Quel film réunit Noah Hathaway et Barret Oliver ? | L'Histoire sans fin | Conan le Barbare | Excalibur | Willow | Labyrinthe // Sorti en 1984.
== fan,ave 1980 3 L'Histoire sans fin
Quel acteur joue Bastien dans « L'Histoire sans fin » (1984) ? | Barret Oliver | Noah Hathaway | Warwick Davis | Cary Elwes | Nigel Terry
Quel rôle joue Barret Oliver dans « L'Histoire sans fin » (1984) ? | Bastien | Atreyu | Merlin | Madmartigan | Inigo Montoya
Dans quel film Barret Oliver joue-t-il Bastien ? | L'Histoire sans fin | Willow | Conan le Barbare | Labyrinthe | Princess Bride // Sorti en 1984.
Quelle actrice joue l'Impératrice dans « L'Histoire sans fin » (1984) ? | Tami Stronach | Jennifer Connelly | Sandahl Bergman | Joanne Whalley | Robin Wright
Quel rôle joue Tami Stronach dans « L'Histoire sans fin » (1984) ? | L'Impératrice | Sorsha | Bouton d'or | Morgane | Valeria
== com,dra 1980 1 La Boum
Quelle actrice joue Vic dans « La Boum » (1980) ? | Sophie Marceau | Brigitte Fossey | Denise Grey | Meg Ryan | Elizabeth Perkins // Aussi dans « Braveheart » (1995).
Quel rôle joue Sophie Marceau dans « La Boum » (1980) ? | Vic | Françoise Beretton | Poupette | Marie | Mme Le Quesnoy
Dans quel film Sophie Marceau joue-t-elle Vic ? | La Boum | Braveheart | Quand Harry rencontre Sally | À la poursuite du diamant vert | Witness // Sorti en 1980.
Quel acteur joue François Beretton dans « La Boum » (1980) ? | Claude Brasseur | Billy Crystal | Eddie Murphy | Christian Clavier | Benoît Magimel // Aussi dans « Un éléphant ça trompe énormément » (1976).
Quel rôle joue Claude Brasseur dans « La Boum » (1980) ? | François Beretton | Momo | George McFly | Josh Baskin | Ralph
Dans quel film Claude Brasseur joue-t-il François Beretton ? | La Boum | Un éléphant ça trompe énormément | Quand Harry rencontre Sally | Le Flic de Beverly Hills | Les Sorcières d'Eastwick // Sorti en 1980.
Quel film réunit Sophie Marceau et Claude Brasseur ? | La Boum | Quand Harry rencontre Sally | Le Cercle des poètes disparus | Le Grand Bleu | Camille Claudel // Sorti en 1980.
== com,dra 1980 2 La Boum
Quelle actrice joue Françoise Beretton dans « La Boum » (1980) ? | Brigitte Fossey | Sophie Marceau | Denise Grey | Meg Ryan | Hélène Vincent
Quel rôle joue Brigitte Fossey dans « La Boum » (1980) ? | Françoise Beretton | Vic | Poupette | Marie | Julie
== com,dra 1980 3 La Boum
Quelle actrice joue Poupette dans « La Boum » (1980) ? | Denise Grey | Sophie Marceau | Brigitte Fossey | Priscilla Presley | Agnès Soral
Quel rôle joue Denise Grey dans « La Boum » (1980) ? | Poupette | Vic | Françoise Beretton | Marie-Thérèse | Elvira
== com,ave 1980 1 La Chèvre
Quel acteur joue François Perrin dans « La Chèvre » (1981) ? | Pierre Richard | Gérard Depardieu | Sean Astin | Michael J. Fox | Cary Elwes // Aussi dans « Les Fugitifs » (1986).
Quel rôle joue Pierre Richard dans « La Chèvre » (1981) ? | François Perrin | Campana | Jo Cavalier | Marty McFly | Mikey
Dans quel film Pierre Richard joue-t-il François Perrin ? | La Chèvre | Les Compères | Les Fugitifs | L'As des as | Crocodile Dundee // Sorti en 1981.
Quel acteur joue Campana dans « La Chèvre » (1981) ? | Gérard Depardieu | Pierre Richard | Cary Elwes | Josh Brolin | Michael J. Fox // Aussi dans « Les Fugitifs » (1986).
Quel rôle joue Gérard Depardieu dans « La Chèvre » (1981) ? | Campana | François Perrin | Jack Colton | Inigo Montoya | Bagou
Dans quel film Gérard Depardieu joue-t-il Campana ? | La Chèvre | Les Compères | Astérix et Obélix : Mission Cléopâtre | À la poursuite du diamant vert | Crocodile Dundee // Sorti en 1981.
Quel film réunit Pierre Richard et Gérard Depardieu ? | La Chèvre | Crocodile Dundee | Retour vers le futur | À la poursuite du diamant vert | Princess Bride // Sorti en 1981.
== hor,sf 1980 1 La Mouche
Quel acteur joue Seth Brundle dans « La Mouche » (1986) ? | Jeff Goldblum | Michael Biehn | Kurt Russell | Craig T. Nelson | Louis de Funès // Aussi dans « Jurassic Park » (1993).
Quel rôle joue Jeff Goldblum dans « La Mouche » (1986) ? | Seth Brundle | Childs | Elliott | Rand Peltzer | Ash
Dans quel film Jeff Goldblum joue-t-il Seth Brundle ? | La Mouche | Wicked | Independence Day | Aliens, le retour | The Thing // Sorti en 1986.
Quelle actrice joue Veronica Quaife dans « La Mouche » (1986) ? | Geena Davis | Sigourney Weaver | Lea Thompson | Francesca Annis | Tina Turner // Aussi dans « Thelma et Louise » (1991).
Quel rôle joue Geena Davis dans « La Mouche » (1986) ? | Veronica Quaife | Ellen Ripley | Anne Lewis | Sarah Connor | Kirsty Cotton
Dans quel film Geena Davis joue-t-elle Veronica Quaife ? | La Mouche | Thelma et Louise | Beetlejuice | The Thing | Aliens, le retour // Sorti en 1986.
Quel film réunit Jeff Goldblum et Geena Davis ? | La Mouche | The Thing | Aliens, le retour | Retour vers le futur | Les Prédateurs // Sorti en 1986.
{Mouche}{Fiole}Quel acteur se transforme dans ce film de 1986 ? | Jeff Goldblum | Bill Paxton | Kurt Russell | Michael Keaton | Willem Dafoe // « La Mouche ».
== sf,com 1980 1 La Soupe aux choux
Quel acteur joue le Glaude dans « La Soupe aux choux » (1981) ? | Louis de Funès | Jean Carmet | Jacques Villeret | Michael J. Fox | Kyle MacLachlan // Aussi dans « La Folie des grandeurs » (1971).
Quel rôle joue Louis de Funès dans « La Soupe aux choux » (1981) ? | Le Glaude | Le Bombé | La Denrée | Marty McFly | Frank Drebin
Dans quel film Louis de Funès joue-t-il le Glaude ? | La Soupe aux choux | La Folie des grandeurs | L'Aile ou la Cuisse | Retour vers le futur | Princess Bride // Sorti en 1981.
Quel film réunit Louis de Funès et Jean Carmet ? | La Soupe aux choux | Retour vers le futur | Mad Max : Au-delà du dôme du tonnerre | Quand Harry rencontre Sally | Crocodile Dundee // Sorti en 1981.
== sf,com 1980 2 La Soupe aux choux
Quel acteur joue le Bombé dans « La Soupe aux choux » (1981) ? | Jean Carmet | Louis de Funès | Jacques Villeret | Michael J. Fox | Paul Hogan
Quel rôle joue Jean Carmet dans « La Soupe aux choux » (1981) ? | Le Bombé | Le Glaude | La Denrée | Marty McFly | Billy Ray Valentine
Dans quel film Jean Carmet joue-t-il le Bombé ? | La Soupe aux choux | Retour vers le futur | L'Empire contre-attaque | Les Blues Brothers | Quand Harry rencontre Sally // Sorti en 1981.
Quel acteur joue la Denrée dans « La Soupe aux choux » (1981) ? | Jacques Villeret | Louis de Funès | Jean Carmet | Michael J. Fox | Cary Elwes // Aussi dans « Papy fait de la résistance » (1983).
Quel rôle joue Jacques Villeret dans « La Soupe aux choux » (1981) ? | La Denrée | Le Glaude | Le Bombé | Marty McFly | François Pignon
== com 1980 3 La Soupe aux choux
Quel acteur joue à la fois dans « La Soupe aux choux » et dans « Papy fait de la résistance » ? | Jacques Villeret | Martin Lamotte | Christian Clavier | Christopher Lloyd | Carl Weathers
== com 1980 1 La vie est un long fleuve tranquille
Quelle actrice joue Mme Le Quesnoy dans « La vie est un long fleuve tranquille » (1988) ? | Hélène Vincent | Catherine Jacob | Phoebe Cates | Jacqueline Maillan | Lea Thompson
Quel rôle joue Hélène Vincent dans « La vie est un long fleuve tranquille » (1988) ? | Mme Le Quesnoy | Marie-Thérèse | Kate | L'infirmière Alex | Alexandra
Dans quel film Hélène Vincent joue-t-elle Mme Le Quesnoy ? | La vie est un long fleuve tranquille | Les Blues Brothers | Y a-t-il un flic pour sauver la reine ? | Papy fait de la résistance | Les Sorcières d'Eastwick // Sorti en 1988.
Quel film réunit Hélène Vincent et Benoît Magimel ? | La vie est un long fleuve tranquille | Crocodile Dundee | À la poursuite du diamant vert | Le Loup-garou de Londres | Tootsie // Sorti en 1988.
== com 1980 2 La vie est un long fleuve tranquille
Quel acteur joue Momo dans « La vie est un long fleuve tranquille » (1988) ? | Benoît Magimel | Daniel Gélin | Gérard Jugnot | Jacques Villeret | Pierre Richard
Quel rôle joue Benoît Magimel dans « La vie est un long fleuve tranquille » (1988) ? | Momo | Le docteur Mavial | Ludwig von Apfelstrudel | George McFly | Jack Colton
Dans quel film Benoît Magimel joue-t-il Momo ? | La vie est un long fleuve tranquille | Les Ripoux | Big | Le père Noël est une ordure | Le Loup-garou de Londres // Sorti en 1988.
Quel acteur joue le docteur Mavial dans « La vie est un long fleuve tranquille » (1988) ? | Daniel Gélin | Benoît Magimel | Pierre Richard | Dan Aykroyd | Roland Giraud
Quel rôle joue Daniel Gélin dans « La vie est un long fleuve tranquille » (1988) ? | Le docteur Mavial | Momo | Jean Lucas | Adam Maitland | Billy
== com 1980 3 La vie est un long fleuve tranquille
Quelle actrice joue Marie-Thérèse dans « La vie est un long fleuve tranquille » (1988) ? | Catherine Jacob | Hélène Vincent | Cher | Anémone | Kathleen Turner
Quel rôle joue Catherine Jacob dans « La vie est un long fleuve tranquille » (1988) ? | Marie-Thérèse | Mme Le Quesnoy | Sue Charlton | Alexandra | La mystérieuse ex-fiancée
== fan,ave 1980 1 Labyrinthe
Quel acteur joue Jareth, le roi des gobelins dans « Labyrinthe » (1986) ? | David Bowie | Cary Elwes | Noah Hathaway | Arnold Schwarzenegger | Nicholas Clay // Aussi dans « Les Prédateurs » (1983).
Quel rôle joue David Bowie dans « Labyrinthe » (1986) ? | Jareth, le roi des gobelins | Merlin | Atreyu | Madmartigan | Thulsa Doom
Dans quel film David Bowie joue-t-il Jareth, le roi des gobelins ? | Labyrinthe | Les Prédateurs | Conan le Barbare | Excalibur | L'Histoire sans fin // Sorti en 1986.
Quelle actrice joue Sarah dans « Labyrinthe » (1986) ? | Jennifer Connelly | Joanne Whalley | Sandahl Bergman | Tami Stronach | Cher // Aussi dans « Top Gun : Maverick » (2022).
Quel rôle joue Jennifer Connelly dans « Labyrinthe » (1986) ? | Sarah | La reine Bavmorda | Valeria | Morgane | Dana Barrett
Dans quel film Jennifer Connelly joue-t-elle Sarah ? | Labyrinthe | Top Gun : Maverick | Un homme d'exception | Princess Bride | Conan le Barbare // Sorti en 1986.
Quel film réunit David Bowie et Jennifer Connelly ? | Labyrinthe | Princess Bride | Conan le Barbare | Excalibur | L'Histoire sans fin // Sorti en 1986.
Quelle star de la musique joue le roi des gobelins dans « Labyrinthe » ? | David Bowie | Sting | Prince | Michael Jackson | Freddie Mercury
== dra 1980 1 Le Cercle des poètes disparus
Quel acteur joue John Keating dans « Le Cercle des poètes disparus » (1989) ? | Robin Williams | Ethan Hawke | Robert Sean Leonard | Coluche | John Hurt // Aussi dans « Madame Doubtfire » (1993).
Quel rôle joue Robin Williams dans « Le Cercle des poètes disparus » (1989) ? | John Keating | Todd Anderson | Neil Perry | Johnny Castle | Raymond Babbitt
Dans quel film Robin Williams joue-t-il John Keating ? | Le Cercle des poètes disparus | Madame Doubtfire | Will Hunting | Camille Claudel | La Boum // Sorti en 1989.
Quel acteur joue Todd Anderson dans « Le Cercle des poètes disparus » (1989) ? | Ethan Hawke | Robin Williams | Robert Sean Leonard | Gérard Depardieu | Lino Ventura // Aussi dans « Training Day » (2001).
Quel rôle joue Ethan Hawke dans « Le Cercle des poètes disparus » (1989) ? | Todd Anderson | John Keating | Neil Perry | John Book | Charlie Babbitt
Dans quel film Ethan Hawke joue-t-il Todd Anderson ? | Le Cercle des poètes disparus | Bienvenue à Gattaca | Training Day | 37°2 le matin | Witness // Sorti en 1989.
Quel film réunit Robin Williams et Ethan Hawke ? | Le Cercle des poètes disparus | Scarface | 37°2 le matin | Jean de Florette | Karaté Kid // Sorti en 1989.
== dra 1980 2 Le Cercle des poètes disparus
Quel acteur joue Neil Perry dans « Le Cercle des poètes disparus » (1989) ? | Robert Sean Leonard | Robin Williams | Ethan Hawke | Sylvester Stallone | Charlie Sheen
Quel rôle joue Robert Sean Leonard dans « Le Cercle des poètes disparus » (1989) ? | Neil Perry | John Keating | Todd Anderson | Enzo | Monsieur Miyagi
== com,act,pol 1980 1 Le Flic de Beverly Hills
Quel acteur joue Axel Foley dans « Le Flic de Beverly Hills » (1984) ? | Eddie Murphy | Judge Reinhold | John Ashton | Thierry Lhermitte | Gérard Depardieu // Aussi dans « Un fauteuil pour deux » (1983).
Quel rôle joue Eddie Murphy dans « Le Flic de Beverly Hills » (1984) ? | Axel Foley | Billy Rosewood | Le sergent Taggart | Meccacci | René Boisrond
Dans quel film Eddie Murphy joue-t-il Axel Foley ? | Le Flic de Beverly Hills | Un fauteuil pour deux | Y a-t-il un flic pour sauver la reine ? | Les Ripoux | Le Marginal // Sorti en 1984.
Quel film réunit Eddie Murphy et Judge Reinhold ? | Le Flic de Beverly Hills | Les Fugitifs | L'Arme fatale | Y a-t-il un flic pour sauver la reine ? | Les Ripoux // Sorti en 1984.
== com,act,pol 1980 2 Le Flic de Beverly Hills
Quel acteur joue Billy Rosewood dans « Le Flic de Beverly Hills » (1984) ? | Judge Reinhold | Eddie Murphy | John Ashton | Mel Gibson | Gérard Depardieu
Quel rôle joue Judge Reinhold dans « Le Flic de Beverly Hills » (1984) ? | Billy Rosewood | Axel Foley | Le sergent Taggart | Jean Lucas | René Boisrond
Dans quel film Judge Reinhold joue-t-il Billy Rosewood ? | Le Flic de Beverly Hills | Y a-t-il un flic pour sauver la reine ? | RoboCop | L'Arme fatale | Le Marginal // Sorti en 1984.
Quel acteur joue le sergent Taggart dans « Le Flic de Beverly Hills » (1984) ? | John Ashton | Eddie Murphy | Judge Reinhold | Philippe Noiret | Jean-Paul Belmondo
Quel rôle joue John Ashton dans « Le Flic de Beverly Hills » (1984) ? | Le sergent Taggart | Axel Foley | Billy Rosewood | Meccacci | Frank Drebin
== dra,ave 1980 1 Le Grand Bleu
Quel acteur joue Jacques Mayol dans « Le Grand Bleu » (1988) ? | Jean-Marc Barr | Jean Reno | Joe Pesci | Jean-Hugues Anglade | Harrison Ford
Quel rôle joue Jean-Marc Barr dans « Le Grand Bleu » (1988) ? | Jacques Mayol | Enzo | Luke Skywalker | Maverick | Jo Cavalier
Dans quel film Jean-Marc Barr joue-t-il Jacques Mayol ? | Le Grand Bleu | Les Aventuriers de l'arche perdue | Tchao Pantin | Le Cercle des poètes disparus | Elephant Man // Sorti en 1988.
Quel acteur joue Enzo dans « Le Grand Bleu » (1988) ? | Jean Reno | Jean-Marc Barr | Charlie Sheen | Michael Lonsdale | Lukas Haas // Aussi dans « Léon » (1994).
Quel rôle joue Jean Reno dans « Le Grand Bleu » (1988) ? | Enzo | Jacques Mayol | Bastien | Le sergent Elias | Le docteur Treves
Dans quel film Jean Reno joue-t-il Enzo ? | Le Grand Bleu | Tais-toi ! | Les Rivières pourpres | Il était une fois en Amérique | Platoon // Sorti en 1988.
Quel film réunit Jean-Marc Barr et Jean Reno ? | Le Grand Bleu | Le Cercle des poètes disparus | Le Nom de la rose | Les Aventuriers de l'arche perdue | Quand Harry rencontre Sally // Sorti en 1988.
== dra,ave 1980 2 Le Grand Bleu
Quelle actrice joue Johana dans « Le Grand Bleu » (1988) ? | Rosanna Arquette | Robin Wright | Marie-France Pisier | Anne Bancroft | Carrie Fisher
Quel rôle joue Rosanna Arquette dans « Le Grand Bleu » (1988) ? | Johana | Lorraine | La princesse Leia | Willie Scott | Sorsha
== hor,com 1980 2 Le Loup-garou de Londres
Dans quel film David Naughton joue-t-il David Kessler ? | Le Loup-garou de Londres | Gremlins | Beetlejuice | La Mouche | Un fauteuil pour deux // Sorti en 1981.
Quelle actrice joue l'infirmière Alex dans « Le Loup-garou de Londres » (1981) ? | Jenny Agutter | Phoebe Cates | Winona Ryder | Brigitte Fossey | Meg Ryan // Aussi dans « L'Âge de cristal » (1976).
Quel rôle joue Jenny Agutter dans « Le Loup-garou de Londres » (1981) ? | L'infirmière Alex | Kate | Barbara Maitland | Héléna Bourdelle | Mme Le Quesnoy
Dans quel film Jenny Agutter joue-t-elle l'infirmière Alex ? | Le Loup-garou de Londres | L'Âge de cristal | Beetlejuice | Gremlins | The Thing // Sorti en 1981.
Quel film réunit David Naughton et Jenny Agutter ? | Le Loup-garou de Londres | Beetlejuice | Gremlins | La Mouche | Un fauteuil pour deux // Sorti en 1981.
== pol,act 1980 2 Le Marginal
Quel acteur joue le commissaire Jordan dans « Le Marginal » (1983) ? | Jean-Paul Belmondo | Henry Silva | Gary Busey | Kevin Costner | Peter Weller // Aussi dans « L'As des as » (1982).
Quel rôle joue Jean-Paul Belmondo dans « Le Marginal » (1983) ? | Le commissaire Jordan | Meccacci | Axel Foley | Martin Riggs | Al Capone
Dans quel film Jean-Paul Belmondo joue-t-il le commissaire Jordan ? | Le Marginal | L'As des as | Peur sur la ville | L'Arme fatale | Les Incorruptibles // Sorti en 1983.
Quel film réunit Jean-Paul Belmondo et Henry Silva ? | Le Marginal | Le Flic de Beverly Hills | RoboCop | L'Arme fatale | Les Incorruptibles // Sorti en 1983.
== pol,act 1980 3 Le Marginal
Quel acteur joue Meccacci dans « Le Marginal » (1983) ? | Henry Silva | Jean-Paul Belmondo | Kevin Costner | Judge Reinhold | Peter Weller
Quel rôle joue Henry Silva dans « Le Marginal » (1983) ? | Meccacci | Le commissaire Jordan | Axel Foley | Martin Riggs | Clarence Boddicker
Dans quel film Henry Silva joue-t-il Meccacci ? | Le Marginal | RoboCop | Le Flic de Beverly Hills | L'Arme fatale | Les Incorruptibles // Sorti en 1983.
== pol,ave 1980 1 Le Nom de la rose
Quel acteur joue Guillaume de Baskerville dans « Le Nom de la rose » (1986) ? | Sean Connery | Christian Slater | Ron Perlman | Jean Reno | George Kennedy // Aussi dans « Highlander » (1986).
Quel rôle joue Sean Connery dans « Le Nom de la rose » (1986) ? | Guillaume de Baskerville | Adso de Melk | Salvatore | Le roi Arthur | Noodles
Dans quel film Sean Connery joue-t-il Guillaume de Baskerville ? | Le Nom de la rose | Highlander | Indiana Jones et la Dernière Croisade | Indiana Jones et le Temple maudit | Scarface // Sorti en 1986.
Quel acteur joue Adso de Melk dans « Le Nom de la rose » (1986) ? | Christian Slater | Sean Connery | Ron Perlman | Christophe Lambert | Nigel Terry // Aussi dans « Entretien avec un vampire » (1994).
Quel rôle joue Christian Slater dans « Le Nom de la rose » (1986) ? | Adso de Melk | Guillaume de Baskerville | Salvatore | Tony Montana | Luke Skywalker
Dans quel film Christian Slater joue-t-il Adso de Melk ? | Le Nom de la rose | Entretien avec un vampire | Les Goonies | Conan le Barbare | Subway // Sorti en 1986.
Quel film réunit Sean Connery et Christian Slater ? | Le Nom de la rose | Garde à vue | Witness | Les Ripoux | Y a-t-il un flic pour sauver la reine ? // Sorti en 1986.
== pol 1980 2 Le Nom de la rose
Quel acteur joue à la fois dans « Le Nom de la rose » et dans « Les Incorruptibles » ? | Sean Connery | Michael Lonsdale | Andy Garcia | Nicol Williamson | Peter Weller
== pol,ave 1980 2 Le Nom de la rose
Quel acteur joue Salvatore dans « Le Nom de la rose » (1986) ? | Ron Perlman | Sean Connery | Christian Slater | Mandy Patinkin | Jean Reno
Quel rôle joue Ron Perlman dans « Le Nom de la rose » (1986) ? | Salvatore | Guillaume de Baskerville | Adso de Melk | Jacques Mayol | Mikey
Quel acteur joue l'abbé dans « Le Nom de la rose » (1986) ? | Michael Lonsdale | Sean Connery | Christian Slater | Kevin Costner | Steven Bauer // Aussi dans « Moonraker » (1979).
Quel rôle joue Michael Lonsdale dans « Le Nom de la rose » (1986) ? | L'abbé | Guillaume de Baskerville | Adso de Melk | Le Batteur | Madmartigan
== act 1980 1 Le Professionnel
Quel acteur joue Josselin Beaumont dans « Le Professionnel » (1981) ? | Jean-Paul Belmondo | Robert Hossein | Arnold Schwarzenegger | Peter Weller | Michael Biehn // Aussi dans « L'As des as » (1982).
Quel rôle joue Jean-Paul Belmondo dans « Le Professionnel » (1981) ? | Josselin Beaumont | Le commissaire Rosen | Indiana Jones | Goose | Snake Plissken
Dans quel film Jean-Paul Belmondo joue-t-il Josselin Beaumont ? | Le Professionnel | L'As des as | Le Marginal | Terminator | Commando // Sorti en 1981.
Quel film réunit Jean-Paul Belmondo et Robert Hossein ? | Le Professionnel | Terminator | Platoon | New York 1997 | Piège de cristal // Sorti en 1981.
== act 1980 2 Le Professionnel
Quel acteur joue le commissaire Rosen dans « Le Professionnel » (1981) ? | Robert Hossein | Jean-Paul Belmondo | Michael Keaton | Harrison Ford | Lance Henriksen
Quel rôle joue Robert Hossein dans « Le Professionnel » (1981) ? | Le commissaire Rosen | Josselin Beaumont | Chris Taylor | Martin Riggs | Meccacci
Dans quel film Robert Hossein joue-t-il le commissaire Rosen ? | Le Professionnel | Predator | Rambo | Commando | Dangereusement vôtre // Sorti en 1981.
Quel acteur joue à la fois dans « Le Professionnel » et dans « Le Marginal » ? | Jean-Paul Belmondo | Robert Hossein | Henry Silva | Roger Moore | Pat Morita
== com 1980 1 Le père Noël est une ordure
Quel acteur joue Pierre Mortez dans « Le père Noël est une ordure » (1982) ? | Thierry Lhermitte | Gérard Jugnot | Christian Clavier | Ke Huy Quan | Eddie Murphy // Aussi dans « Les Bronzés font du ski » (1979).
Quel rôle joue Thierry Lhermitte dans « Le père Noël est une ordure » (1982) ? | Pierre Mortez | Félix | Katia | Michel | Marty McFly
Dans quel film Thierry Lhermitte joue-t-il Pierre Mortez ? | Le père Noël est une ordure | Un Indien dans la ville | Les Bronzés font du ski | Retour vers le futur | Le Flic de Beverly Hills // Sorti en 1982.
Quel film réunit Thierry Lhermitte et Anémone ? | Le père Noël est une ordure | Retour vers le futur | Trois hommes et un couffin | Les Compères | Un fauteuil pour deux // Sorti en 1982.
Quel acteur joue à la fois dans « Le père Noël est une ordure » et dans « Les Ripoux » ? | Thierry Lhermitte | Gérard Jugnot | Christian Clavier | Josh Brolin | Bill Murray
== com 1980 2 Le père Noël est une ordure
Quelle actrice joue Thérèse dans « Le père Noël est une ordure » (1982) ? | Anémone | Marie-Anne Chazel | Josiane Balasko | Sigourney Weaver | Jessica Lange
Quel rôle joue Anémone dans « Le père Noël est une ordure » (1982) ? | Thérèse | Zézette | Mme Musquin | Sukie | Marie
Dans quel film Anémone joue-t-elle Thérèse ? | Le père Noël est une ordure | Gremlins | Le Loup-garou de Londres | Les Fugitifs | Les Goonies // Sorti en 1982.
Quel acteur joue Félix dans « Le père Noël est une ordure » (1982) ? | Gérard Jugnot | Thierry Lhermitte | Christian Clavier | Gérard Depardieu | Bill Murray // Aussi dans « Les Bronzés font du ski » (1979).
Quel rôle joue Gérard Jugnot dans « Le père Noël est une ordure » (1982) ? | Félix | Pierre Mortez | Katia | Marty McFly | Pierre
Quelle actrice joue Zézette dans « Le père Noël est une ordure » (1982) ? | Marie-Anne Chazel | Anémone | Josiane Balasko | Elizabeth Perkins | Sigourney Weaver // Aussi dans « Les Visiteurs » (1993).
Quel rôle joue Marie-Anne Chazel dans « Le père Noël est une ordure » (1982) ? | Zézette | Thérèse | Mme Musquin | Julie | Alexandra
Quel acteur joue Katia dans « Le père Noël est une ordure » (1982) ? | Christian Clavier | Thierry Lhermitte | Gérard Jugnot | Michael J. Fox | Pierre Richard // Aussi dans « Astérix et Obélix : Mission Cléopâtre » (2002).
{Père Noël}{Bombe}Quel acteur se promène en père Noël et finit par tirer partout, en 1982 ? | Gérard Jugnot | Thierry Lhermitte | Christian Clavier | Michel Blanc | Coluche // « Le père Noël est une ordure ».
== com 1980 3 Le père Noël est une ordure
Quelle actrice joue Mme Musquin dans « Le père Noël est une ordure » (1982) ? | Josiane Balasko | Anémone | Marie-Anne Chazel | Linda Kozlowski | Carrie Fisher // Aussi dans « Les Bronzés font du ski » (1979).
== fan 1980 2 Legend
Quel acteur joue Jack dans « Legend » (1985) ? | Tom Cruise | Tim Curry | Bill Murray | Nigel Terry | Doug Bradley // Aussi dans « Top Gun » (1986).
Quel rôle joue Tom Cruise dans « Legend » (1985) ? | Jack | Darkness | Le roi Arthur | Daryl Van Horne | Bastien
Dans quel film Tom Cruise joue-t-il Jack ? | Legend | Edge of Tomorrow | Rain Man | L'Histoire sans fin | Batman // Sorti en 1985.
Quel film réunit Tom Cruise et Mia Sara ? | Legend | L'Histoire sans fin | Les Sorcières d'Eastwick | Big | Beetlejuice // Sorti en 1985.
== fan 1980 3 Legend
Quelle actrice joue la princesse Lili dans « Legend » (1985) ? | Mia Sara | Susan Sarandon | Elizabeth Perkins | Kim Basinger | Jennifer Connelly
Quel rôle joue Mia Sara dans « Legend » (1985) ? | La princesse Lili | Kate | Valeria | Lydia Deetz | Morgane
Dans quel film Mia Sara joue-t-elle la princesse Lili ? | Legend | Willow | Beetlejuice | SOS Fantômes | Les Griffes de la nuit // Sorti en 1985.
Quel acteur joue Darkness dans « Legend » (1985) ? | Tim Curry | Tom Cruise | Robert Englund | James Earl Jones | Noah Hathaway
Quel rôle joue Tim Curry dans « Legend » (1985) ? | Darkness | Jack | Glen Lantz | Ray Stantz | Josh Baskin
== ave,act 1980 1 Les Aventuriers de l'arche perdue
Quel acteur joue Indiana Jones dans « Les Aventuriers de l'arche perdue » (1981) ? | Harrison Ford | Paul Freeman | James Earl Jones | Sean Connery | Charlie Sheen // Aussi dans « Indiana Jones et la Dernière Croisade » (1989).
Quel rôle joue Harrison Ford dans « Les Aventuriers de l'arche perdue » (1981) ? | Indiana Jones | René Belloq | Demi-Lune | Meccacci | Axel Foley
Dans quel film Harrison Ford joue-t-il Indiana Jones ? | Les Aventuriers de l'arche perdue | Star Wars : Le Réveil de la Force | L'Empire contre-attaque | Conan le Barbare | Princess Bride // Sorti en 1981.
Quel film réunit Harrison Ford et Karen Allen ? | Les Aventuriers de l'arche perdue | Conan le Barbare | RoboCop | Predator | Excalibur // Sorti en 1981.
{Chapeau}{Serpent}Quel acteur porte ce chapeau et déteste ces animaux ? | Harrison Ford | Michael Douglas | Mel Gibson | Kurt Russell | Sean Connery // Indiana Jones, bien sûr.
== ave,act 1980 2 Les Aventuriers de l'arche perdue
Quelle actrice joue Marion Ravenwood dans « Les Aventuriers de l'arche perdue » (1981) ? | Karen Allen | Kate Capshaw | Alison Doody | Nancy Allen | Joanne Whalley
Quel rôle joue Karen Allen dans « Les Aventuriers de l'arche perdue » (1981) ? | Marion Ravenwood | Elsa Schneider | Willie Scott | L'Impératrice | Entity
Dans quel film Karen Allen joue-t-elle Marion Ravenwood ? | Les Aventuriers de l'arche perdue | Conan le Barbare | Indiana Jones et la Dernière Croisade | Indiana Jones et le Temple maudit | La Chèvre // Sorti en 1981.
Quel acteur joue René Belloq dans « Les Aventuriers de l'arche perdue » (1981) ? | Paul Freeman | Harrison Ford | Arnold Schwarzenegger | Sean Connery | Anthony Edwards
Quel rôle joue Paul Freeman dans « Les Aventuriers de l'arche perdue » (1981) ? | René Belloq | Indiana Jones | Demi-Lune | Thulsa Doom | Jacques Mayol
== com 1980 1 Les Blues Brothers
Quel acteur joue Jake Blues dans « Les Blues Brothers » (1980) ? | John Belushi | Dan Aykroyd | Jean Carmet | Michel Boujenah | Jean-Paul Belmondo
Quel acteur joue Elwood Blues dans « Les Blues Brothers » (1980) ? | Dan Aykroyd | John Belushi | Tom Hanks | Paul Hogan | Michael Keaton // Aussi dans « SOS Fantômes » (1984).
Quel film réunit John Belushi et Dan Aykroyd ? | Les Blues Brothers | L'As des as | Y a-t-il un flic pour sauver la reine ? | La Soupe aux choux | Gremlins // Sorti en 1980.
== com 1980 2 Les Blues Brothers
Quelle actrice joue la mystérieuse ex-fiancée dans « Les Blues Brothers » (1980) ? | Carrie Fisher | Marie-Anne Chazel | Sophie Marceau | Cher | Sigourney Weaver // Aussi dans « L'Empire contre-attaque » (1980).
Quel rôle joue Carrie Fisher dans « Les Blues Brothers » (1980) ? | La mystérieuse ex-fiancée | Lydia Deetz | Mme Le Quesnoy | Jane | Joan Wilder
Quelle actrice joue à la fois dans « Les Blues Brothers » et dans « Quand Harry rencontre Sally » ? | Carrie Fisher | Meg Ryan | Marie-France Pisier | Cher | Jessica Lange
== com 1980 1 Les Compères
Quel acteur joue François Pignon dans « Les Compères » (1983) ? | Pierre Richard | Gérard Depardieu | Jean-Paul Belmondo | Judge Reinhold | Cary Elwes // Aussi dans « La Chèvre » (1981).
Quel rôle joue Pierre Richard dans « Les Compères » (1983) ? | François Pignon | Jean Lucas | Josh Baskin | Pierre Mortez | Daryl Van Horne
Dans quel film Pierre Richard joue-t-il François Pignon ? | Les Compères | Le Grand Blond avec une chaussure noire | La Chèvre | La Boum | Un fauteuil pour deux // Sorti en 1983.
Quel acteur joue Jean Lucas dans « Les Compères » (1983) ? | Gérard Depardieu | Pierre Richard | Christian Clavier | Zach Galligan | Sean Astin // Aussi dans « Les Valseuses » (1974).
Quel rôle joue Gérard Depardieu dans « Les Compères » (1983) ? | Jean Lucas | François Pignon | Le Glaude | Adam Maitland | René Boisrond
Dans quel film Gérard Depardieu joue-t-il Jean Lucas ? | Les Compères | Mesrine : L'Instinct de mort | La Chèvre | La Boum | Trois hommes et un couffin // Sorti en 1983.
Quel film réunit Pierre Richard et Gérard Depardieu ? | Les Compères | À la poursuite du diamant vert | La vie est un long fleuve tranquille | Princess Bride | Les Ripoux // Sorti en 1983.
== com,pol 1980 1 Les Fugitifs
Quel acteur joue Jean Lucas dans « Les Fugitifs » (1986) ? | Gérard Depardieu | Pierre Richard | Philippe Noiret | Leslie Nielsen | Eddie Murphy // Aussi dans « Cyrano de Bergerac » (1990).
Quel rôle joue Gérard Depardieu dans « Les Fugitifs » (1986) ? | Jean Lucas | François Pignon | Ed Hocken | René Boisrond | Le sergent Taggart
Dans quel film Gérard Depardieu joue-t-il Jean Lucas ? | Les Fugitifs | 36 quai des Orfèvres | Cyrano de Bergerac | Le Flic de Beverly Hills | Les Ripoux // Sorti en 1986.
Quel acteur joue François Pignon dans « Les Fugitifs » (1986) ? | Pierre Richard | Gérard Depardieu | Eddie Murphy | George Kennedy | Philippe Noiret // Aussi dans « Le Grand Blond avec une chaussure noire » (1972).
Quel rôle joue Pierre Richard dans « Les Fugitifs » (1986) ? | François Pignon | Jean Lucas | Ed Hocken | René Boisrond | Axel Foley
Dans quel film Pierre Richard joue-t-il François Pignon ? | Les Fugitifs | Le Grand Blond avec une chaussure noire | La Chèvre | Le Flic de Beverly Hills | Les Ripoux // Sorti en 1986.
Quel film réunit Gérard Depardieu et Pierre Richard ? | Les Fugitifs | Y a-t-il un flic pour sauver la reine ? | Les Ripoux | Le Flic de Beverly Hills | SOS Fantômes // Sorti en 1986.
== ave,com 1980 1 Les Goonies
Quel acteur joue Mikey dans « Les Goonies » (1985) ? | Sean Astin | Josh Brolin | Ke Huy Quan | Paul Hogan | Michael Douglas // Aussi dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001).
Quel rôle joue Sean Astin dans « Les Goonies » (1985) ? | Mikey | Brand | Data | Jack Colton | Inigo Montoya
Dans quel film Sean Astin joue-t-il Mikey ? | Les Goonies | Le Seigneur des anneaux : La Communauté de l'anneau | La Chèvre | À la poursuite du diamant vert | Crocodile Dundee // Sorti en 1985.
Quel acteur joue Brand dans « Les Goonies » (1985) ? | Josh Brolin | Sean Astin | Ke Huy Quan | Jean-Paul Belmondo | Michael J. Fox // Aussi dans « No Country for Old Men » (2007).
Quel rôle joue Josh Brolin dans « Les Goonies » (1985) ? | Brand | Mikey | Data | François Perrin | Marty McFly
Dans quel film Josh Brolin joue-t-il Brand ? | Les Goonies | No Country for Old Men | L'As des as | La Chèvre | À la poursuite du diamant vert // Sorti en 1985.
Quel film réunit Sean Astin et Josh Brolin ? | Les Goonies | Crocodile Dundee | Princess Bride | Retour vers le futur | À la poursuite du diamant vert // Sorti en 1985.
== ave,com 1980 2 Les Goonies
Quel acteur joue Data dans « Les Goonies » (1985) ? | Ke Huy Quan | Sean Astin | Josh Brolin | Christopher Lloyd | Jean-Paul Belmondo // Aussi dans « Indiana Jones et le Temple maudit » (1984).
Quel rôle joue Ke Huy Quan dans « Les Goonies » (1985) ? | Data | Mikey | Brand | Jack Colton | Marty McFly
== ave,com 1980 3 Les Goonies
Quel acteur joue Bagou dans « Les Goonies » (1985) ? | Corey Feldman | Sean Astin | Josh Brolin | Michael Douglas | Christopher Lloyd
Quel rôle joue Corey Feldman dans « Les Goonies » (1985) ? | Bagou | Mikey | Brand | Marty McFly | François Perrin
== hor 1980 1 Les Griffes de la nuit
Quel acteur a joué son tout premier rôle au cinéma dans « Les Griffes de la nuit » ? | Johnny Depp | Brad Pitt | Keanu Reeves | Tom Cruise | Kevin Bacon // Il est avalé par son lit !
== hor,fan 1980 1 Les Griffes de la nuit
Quel acteur joue Freddy Krueger dans « Les Griffes de la nuit » (1984) ? | Robert Englund | Johnny Depp | Michael Keaton | Zach Galligan | Tim Curry
Quel rôle joue Robert Englund dans « Les Griffes de la nuit » (1984) ? | Freddy Krueger | Glen Lantz | Billy | Adam Maitland | Pinhead
Dans quel film Robert Englund joue-t-il Freddy Krueger ? | Les Griffes de la nuit | Hellraiser : Le Pacte | Beetlejuice | Gremlins | Big // Sorti en 1984.
Quel film réunit Robert Englund et Heather Langenkamp ? | Les Griffes de la nuit | Hellraiser : Le Pacte | Beetlejuice | Gremlins | Génération perdue // Sorti en 1984.
== hor,fan 1980 2 Les Griffes de la nuit
Quelle actrice joue Nancy Thompson dans « Les Griffes de la nuit » (1984) ? | Heather Langenkamp | Geena Davis | Kim Basinger | Shelley Duvall | Cher
Quel rôle joue Heather Langenkamp dans « Les Griffes de la nuit » (1984) ? | Nancy Thompson | Kate | Kirsty Cotton | Sorsha | Alexandra
Dans quel film Heather Langenkamp joue-t-elle Nancy Thompson ? | Les Griffes de la nuit | Hellraiser : Le Pacte | Beetlejuice | Gremlins | Batman // Sorti en 1984.
Quel acteur joue Glen Lantz dans « Les Griffes de la nuit » (1984) ? | Johnny Depp | Robert Englund | Zach Galligan | Doug Bradley | Dan Aykroyd // Aussi dans « Charlie et la Chocolaterie » (2005).
Quel rôle joue Johnny Depp dans « Les Griffes de la nuit » (1984) ? | Glen Lantz | Freddy Krueger | Billy | Adam Maitland | Seth Brundle
== pol,act 1980 1 Les Incorruptibles
Quel acteur joue Eliot Ness dans « Les Incorruptibles » (1987) ? | Kevin Costner | Robert De Niro | Sean Connery | Jean-Paul Belmondo | Peter Weller // Aussi dans « Bodyguard » (1992).
Quel rôle joue Kevin Costner dans « Les Incorruptibles » (1987) ? | Eliot Ness | Al Capone | Jim Malone | Meccacci | Martin Riggs
Dans quel film Kevin Costner joue-t-il Eliot Ness ? | Les Incorruptibles | Danse avec les loups | Robin des Bois, prince des voleurs | L'Arme fatale | RoboCop // Sorti en 1987.
Quel acteur joue Al Capone dans « Les Incorruptibles » (1987) ? | Robert De Niro | Kevin Costner | Sean Connery | Jean-Paul Belmondo | Judge Reinhold // Aussi dans « Taxi Driver » (1976).
Quel rôle joue Robert De Niro dans « Les Incorruptibles » (1987) ? | Al Capone | Eliot Ness | Jim Malone | Billy Rosewood | Meccacci
Dans quel film Robert De Niro joue-t-il Al Capone ? | Les Incorruptibles | Raging Bull | Il était une fois en Amérique | Le Marginal | L'Arme fatale // Sorti en 1987.
Quel film réunit Kevin Costner et Robert De Niro ? | Les Incorruptibles | Le Flic de Beverly Hills | Le Marginal | RoboCop | L'Arme fatale // Sorti en 1987.
== pol 1980 2 Les Incorruptibles
Quel acteur joue à la fois dans « Les Incorruptibles » et dans « Il était une fois en Amérique » ? | Robert De Niro | Kevin Costner | Andy Garcia | John Ashton | Kurtwood Smith
Quel acteur a reçu son seul Oscar pour « Les Incorruptibles » ? | Sean Connery | Robert De Niro | Kevin Costner | Andy Garcia | Billy Drago
== pol,act 1980 2 Les Incorruptibles
Quel acteur joue Jim Malone dans « Les Incorruptibles » (1987) ? | Sean Connery | Kevin Costner | Robert De Niro | John Ashton | Peter Weller // Aussi dans « Le Nom de la rose » (1986).
Quel rôle joue Sean Connery dans « Les Incorruptibles » (1987) ? | Jim Malone | Eliot Ness | Al Capone | Clarence Boddicker | Meccacci
Quel acteur joue George Stone dans « Les Incorruptibles » (1987) ? | Andy Garcia | Kevin Costner | Robert De Niro | Peter Weller | Danny Glover // Aussi dans « Ocean's Eleven » (2001).
Quel rôle joue Andy Garcia dans « Les Incorruptibles » (1987) ? | George Stone | Eliot Ness | Al Capone | Martin Riggs | Billy Rosewood
== hor 1980 3 Les Prédateurs
Quelle actrice joue Miriam dans « Les Prédateurs » (1983) ? | Catherine Deneuve | Susan Sarandon | Carrie Henn | Winona Ryder | Shelley Duvall // Aussi dans « Peau d'âne » (1970).
Quel rôle joue Catherine Deneuve dans « Les Prédateurs » (1983) ? | Miriam | Sarah Roberts | Kirsty Cotton | Wendy Torrance | L'infirmière Alex
Dans quel film Catherine Deneuve joue-t-elle Miriam ? | Les Prédateurs | Peau d'âne | Hellraiser : Le Pacte | Les Griffes de la nuit | Beetlejuice // Sorti en 1983.
Quel acteur joue John dans « Les Prédateurs » (1983) ? | David Bowie | Robert Englund | Lance Henriksen | Zach Galligan | Kurt Russell // Aussi dans « Labyrinthe » (1986).
Quel rôle joue David Bowie dans « Les Prédateurs » (1983) ? | John | Ash | MacReady | Adam Maitland | Freddy Krueger
Dans quel film David Bowie joue-t-il John ? | Les Prédateurs | Labyrinthe | Gremlins | Hellraiser : Le Pacte | Beetlejuice // Sorti en 1983.
Quelle actrice joue Sarah Roberts dans « Les Prédateurs » (1983) ? | Susan Sarandon | Catherine Deneuve | Heather Langenkamp | Clare Higgins | Winona Ryder // Aussi dans « Thelma et Louise » (1991).
Quel rôle joue Susan Sarandon dans « Les Prédateurs » (1983) ? | Sarah Roberts | Miriam | Kate | Kirsty Cotton | Lydia Deetz
Quel film réunit Catherine Deneuve et David Bowie ? | Les Prédateurs | Génération perdue | The Thing | Evil Dead | Aliens, le retour // Sorti en 1983.
== com,pol 1980 1 Les Ripoux
Quel acteur joue René Boisrond dans « Les Ripoux » (1984) ? | Philippe Noiret | Thierry Lhermitte | Gérard Depardieu | Leslie Nielsen | John Ashton
Quel rôle joue Philippe Noiret dans « Les Ripoux » (1984) ? | René Boisrond | François Lesbuche | Axel Foley | Frank Drebin | Jack Colton
Dans quel film Philippe Noiret joue-t-il René Boisrond ? | Les Ripoux | Les Fugitifs | Y a-t-il un flic pour sauver la reine ? | Le Flic de Beverly Hills | Beetlejuice // Sorti en 1984.
Quel acteur joue François Lesbuche dans « Les Ripoux » (1984) ? | Thierry Lhermitte | Philippe Noiret | Gérard Depardieu | Eddie Murphy | Leslie Nielsen // Aussi dans « Un Indien dans la ville » (1994).
Quel rôle joue Thierry Lhermitte dans « Les Ripoux » (1984) ? | François Lesbuche | René Boisrond | Ed Hocken | Axel Foley | Maître Martinaud
Dans quel film Thierry Lhermitte joue-t-il François Lesbuche ? | Les Ripoux | Le père Noël est une ordure | Le Dîner de cons | Y a-t-il un flic pour sauver la reine ? | Le Flic de Beverly Hills // Sorti en 1984.
Quel film réunit Philippe Noiret et Thierry Lhermitte ? | Les Ripoux | Les Fugitifs | Le Flic de Beverly Hills | Y a-t-il un flic pour sauver la reine ? | Le Marginal // Sorti en 1984.
== fan,com 1980 2 Les Sorcières d'Eastwick
Quel acteur joue Daryl Van Horne dans « Les Sorcières d'Eastwick » (1987) ? | Jack Nicholson | Tom Hanks | Zach Galligan | Dan Aykroyd | Mandy Patinkin // Aussi dans « Chinatown » (1974).
Quel rôle joue Jack Nicholson dans « Les Sorcières d'Eastwick » (1987) ? | Daryl Van Horne | Billy | Westley | Adam Maitland | Peter Venkman
Dans quel film Jack Nicholson joue-t-il Daryl Van Horne ? | Les Sorcières d'Eastwick | Shining | Batman | SOS Fantômes | Gremlins // Sorti en 1987.
Quel film réunit Jack Nicholson et Cher ? | Les Sorcières d'Eastwick | Gremlins | Big | SOS Fantômes | Princess Bride // Sorti en 1987.
== fan,com 1980 3 Les Sorcières d'Eastwick
Quelle actrice joue Alexandra dans « Les Sorcières d'Eastwick » (1987) ? | Cher | Susan Sarandon | Michelle Pfeiffer | Elizabeth Perkins | Phoebe Cates
Quel rôle joue Cher dans « Les Sorcières d'Eastwick » (1987) ? | Alexandra | Jane | Sukie | Dana Barrett | Lydia Deetz
Dans quel film Cher joue-t-elle Alexandra ? | Les Sorcières d'Eastwick | SOS Fantômes | Beetlejuice | Big | Princess Bride // Sorti en 1987.
Quelle actrice joue Jane dans « Les Sorcières d'Eastwick » (1987) ? | Susan Sarandon | Cher | Michelle Pfeiffer | Winona Ryder | Phoebe Cates // Aussi dans « Les Prédateurs » (1983).
Quel rôle joue Susan Sarandon dans « Les Sorcières d'Eastwick » (1987) ? | Jane | Alexandra | Sukie | Bouton d'or | Susan
Quelle actrice joue Sukie dans « Les Sorcières d'Eastwick » (1987) ? | Michelle Pfeiffer | Cher | Susan Sarandon | Elizabeth Perkins | Robin Wright // Aussi dans « Le Crime de l'Orient-Express » (2017).
Quel rôle joue Michelle Pfeiffer dans « Les Sorcières d'Eastwick » (1987) ? | Sukie | Alexandra | Jane | Barbara Maitland | Kate
== act,sf 1980 1 Mad Max : Au-delà du dôme du tonnerre
Quel acteur joue Max Rockatansky dans « Mad Max : Au-delà du dôme du tonnerre » (1985) ? | Mel Gibson | Michael Biehn | Kurt Russell | Arnold Schwarzenegger | Carl Weathers // Aussi dans « Braveheart » (1995).
Quel rôle joue Mel Gibson dans « Mad Max : Au-delà du dôme du tonnerre » (1985) ? | Max Rockatansky | Dillon | Snake Plissken | Clarence Boddicker | Kevin Flynn
Dans quel film Mel Gibson joue-t-il Max Rockatansky ? | Mad Max : Au-delà du dôme du tonnerre | Braveheart | L'Arme fatale | Terminator | New York 1997 // Sorti en 1985.
Quel film réunit Mel Gibson et Tina Turner ? | Mad Max : Au-delà du dôme du tonnerre | New York 1997 | RoboCop | Predator | Aliens, le retour // Sorti en 1985.
== act,sf 1980 2 Mad Max : Au-delà du dôme du tonnerre
Quelle actrice joue Entity dans « Mad Max : Au-delà du dôme du tonnerre » (1985) ? | Tina Turner | Nancy Allen | Carrie Henn | Francesca Annis | Geena Davis
Quel rôle joue Tina Turner dans « Mad Max : Au-delà du dôme du tonnerre » (1985) ? | Entity | Sarah Connor | Ellen Ripley | Pris | Willie Scott
Dans quel film Tina Turner joue-t-elle Entity ? | Mad Max : Au-delà du dôme du tonnerre | RoboCop | Predator | Aliens, le retour | Terminator // Sorti en 1985.
== sf 1980 2 New York 1997
Quel acteur joue à la fois dans « New York 1997 » et dans « The Thing » ? | Kurt Russell | Keith David | Lee Van Cleef | Carl Weathers | Michael Biehn
== sf,act 1980 2 New York 1997
Quel acteur joue Snake Plissken dans « New York 1997 » (1981) ? | Kurt Russell | Lee Van Cleef | Isaac Hayes | Arnold Schwarzenegger | Mel Gibson // Aussi dans « The Thing » (1982).
Quel rôle joue Kurt Russell dans « New York 1997 » (1981) ? | Snake Plissken | Bob Hauk | Le Duc | Clarence Boddicker | Bishop
Dans quel film Kurt Russell joue-t-il Snake Plissken ? | New York 1997 | Stargate, la porte des étoiles | The Thing | Predator | Mad Max : Au-delà du dôme du tonnerre // Sorti en 1981.
Quel film réunit Kurt Russell et Lee Van Cleef ? | New York 1997 | Mad Max : Au-delà du dôme du tonnerre | Terminator | RoboCop | Predator // Sorti en 1981.
== sf,act 1980 3 New York 1997
Quel acteur joue Bob Hauk dans « New York 1997 » (1981) ? | Lee Van Cleef | Kurt Russell | Isaac Hayes | Peter Weller | Michael Biehn
Quel rôle joue Lee Van Cleef dans « New York 1997 » (1981) ? | Bob Hauk | Snake Plissken | Le Duc | Clarence Boddicker | Bishop
Dans quel film Lee Van Cleef joue-t-il Bob Hauk ? | New York 1997 | Mad Max : Au-delà du dôme du tonnerre | Terminator | Predator | Aliens, le retour // Sorti en 1981.
Quel acteur joue le Duc dans « New York 1997 » (1981) ? | Isaac Hayes | Kurt Russell | Lee Van Cleef | Peter Weller | Carl Weathers
Quel rôle joue Isaac Hayes dans « New York 1997 » (1981) ? | Le Duc | Snake Plissken | Bob Hauk | Le T-800 | Dillon
== dra 1980 1 Out of Africa
Quelle actrice joue Karen Blixen dans « Out of Africa » (1985) ? | Meryl Streep | Sophie Marceau | Mary Elizabeth Mastrantonio | Elisabeth Shue | Jennifer Connelly // Aussi dans « Kramer contre Kramer » (1979).
Quel rôle joue Meryl Streep dans « Out of Africa » (1985) ? | Karen Blixen | Vickie LaMotta | Betty | Marie | Lola
Dans quel film Meryl Streep joue-t-elle Karen Blixen ? | Out of Africa | Don't Look Up : Déni cosmique | Kramer contre Kramer | Le Cercle des poètes disparus | Rain Man // Sorti en 1985.
Quel acteur joue Denys Finch Hatton dans « Out of Africa » (1985) ? | Robert Redford | Billy Crystal | Robert De Niro | Tom Cruise | Charlie Sheen // Aussi dans « Jeremiah Johnson » (1972).
Quel rôle joue Robert Redford dans « Out of Africa » (1985) ? | Denys Finch Hatton | Le docteur Treves | Enzo | Maverick | Max
Dans quel film Robert Redford joue-t-il Denys Finch Hatton ? | Out of Africa | Jeremiah Johnson | L'Arnaque | Karaté Kid | Jean de Florette // Sorti en 1985.
Quel film réunit Meryl Streep et Robert Redford ? | Out of Africa | Karaté Kid | La Boum | Camille Claudel | Raging Bull // Sorti en 1985.
== com 1980 2 Papy fait de la résistance
Quel acteur joue Michel Taupin dans « Papy fait de la résistance » (1983) ? | Christian Clavier | Jacques Villeret | Gérard Jugnot | Paul Hogan | Cary Elwes // Aussi dans « Astérix et Obélix contre César » (1999).
Quel rôle joue Christian Clavier dans « Papy fait de la résistance » (1983) ? | Michel Taupin | Ludwig von Apfelstrudel | Adolfo Ramirez | Le Glaude | Momo
Dans quel film Christian Clavier joue-t-il Michel Taupin ? | Papy fait de la résistance | Astérix et Obélix : Mission Cléopâtre | Les Visiteurs | La Chèvre | La vie est un long fleuve tranquille // Sorti en 1983.
Quel acteur joue Ludwig von Apfelstrudel dans « Papy fait de la résistance » (1983) ? | Jacques Villeret | Christian Clavier | Gérard Jugnot | Bill Murray | Josh Brolin // Aussi dans « Le Dîner de cons » (1998).
Quel rôle joue Jacques Villeret dans « Papy fait de la résistance » (1983) ? | Ludwig von Apfelstrudel | Michel Taupin | Adolfo Ramirez | Peter Venkman | Frank Drebin
Dans quel film Jacques Villeret joue-t-il Ludwig von Apfelstrudel ? | Papy fait de la résistance | La Soupe aux choux | Le Dîner de cons | Tootsie | Les Sorcières d'Eastwick // Sorti en 1983.
Quel film réunit Christian Clavier et Jacques Villeret ? | Papy fait de la résistance | Y a-t-il un flic pour sauver la reine ? | SOS Fantômes | Gremlins | Retour vers le futur // Sorti en 1983.
== com 1980 3 Papy fait de la résistance
Quel acteur joue Adolfo Ramirez dans « Papy fait de la résistance » (1983) ? | Gérard Jugnot | Christian Clavier | Jacques Villeret | Josh Brolin | Claude Brasseur // Aussi dans « Le père Noël est une ordure » (1982).
Quel rôle joue Gérard Jugnot dans « Papy fait de la résistance » (1983) ? | Adolfo Ramirez | Michel Taupin | Ludwig von Apfelstrudel | Mikey | Adam Maitland
Quelle actrice joue Héléna Bourdelle dans « Papy fait de la résistance » (1983) ? | Jacqueline Maillan | Carrie Fisher | Sophie Marceau | Cher | Marie-Anne Chazel
Quel rôle joue Jacqueline Maillan dans « Papy fait de la résistance » (1983) ? | Héléna Bourdelle | Lorraine | Bouton d'or | Alexandra | Marie-Thérèse
Quel acteur joue Super-Résistant dans « Papy fait de la résistance » (1983) ? | Martin Lamotte | Christian Clavier | Jacques Villeret | Pierre Richard | Jean-Paul Belmondo
== act 1980 1 Piège de cristal
Quel acteur joue John McClane dans « Piège de cristal » (1988) ? | Bruce Willis | Alan Rickman | Arnold Schwarzenegger | Mel Gibson | Sylvester Stallone // Aussi dans « Armageddon » (1998).
Quel rôle joue Bruce Willis dans « Piège de cristal » (1988) ? | John McClane | Hans Gruber | James Bond | Demi-Lune | Daniel LaRusso
Dans quel film Bruce Willis joue-t-il John McClane ? | Piège de cristal | Le Cinquième Élément | Sixième Sens | Rambo | Indiana Jones et le Temple maudit // Sorti en 1988.
Quel acteur joue Hans Gruber dans « Piège de cristal » (1988) ? | Alan Rickman | Bruce Willis | Christophe Lambert | Kevin Costner | Tom Cruise // Aussi dans « Robin des Bois, prince des voleurs » (1991).
Quel rôle joue Alan Rickman dans « Piège de cristal » (1988) ? | Hans Gruber | John McClane | Indiana Jones | Clarence Boddicker | Eliot Ness
Dans quel film Alan Rickman joue-t-il Hans Gruber ? | Piège de cristal | Harry Potter à l'école des sorciers | Sweeney Todd | Les Incorruptibles | Terminator // Sorti en 1988.
Quel film réunit Bruce Willis et Alan Rickman ? | Piège de cristal | Rocky 4 | Les Incorruptibles | Karaté Kid | Le Marginal // Sorti en 1988.
Avec quoi aux pieds Bruce Willis affronte-t-il les bandits de « Piège de cristal » ? | Rien du tout | Des bottes | Des patins à roulettes | Des palmes | Des sandales
== act 1980 2 Piège de cristal
Quelle actrice joue Holly McClane dans « Piège de cristal » (1988) ? | Bonnie Bedelia | Alison Doody | Alyssa Milano | Tina Turner | Kate Capshaw
Quel rôle joue Bonnie Bedelia dans « Piège de cristal » (1988) ? | Holly McClane | Jenny Matrix | Vicki Vale | Charlie | Ali
== dra,act 1980 2 Platoon
Quel acteur joue Chris Taylor dans « Platoon » (1986) ? | Charlie Sheen | Willem Dafoe | Tom Berenger | Ralph Macchio | Carl Weathers
Quel rôle joue Charlie Sheen dans « Platoon » (1986) ? | Chris Taylor | Le sergent Elias | Le sergent Barnes | Ivan Drago | Maverick
Dans quel film Charlie Sheen joue-t-il Chris Taylor ? | Platoon | Rocky 4 | Top Gun | Karaté Kid | Il était une fois en Amérique // Sorti en 1986.
Quel acteur joue le sergent Elias dans « Platoon » (1986) ? | Willem Dafoe | Charlie Sheen | Tom Berenger | Ralph Macchio | Tom Cruise // Aussi dans « Pauvres créatures » (2023).
Quel rôle joue Willem Dafoe dans « Platoon » (1986) ? | Le sergent Elias | Chris Taylor | Le sergent Barnes | Ivan Drago | Maverick
Dans quel film Willem Dafoe joue-t-il le sergent Elias ? | Platoon | Spider-Man | The Grand Budapest Hotel | Rocky 4 | Top Gun // Sorti en 1986.
Quel film réunit Charlie Sheen et Willem Dafoe ? | Platoon | Top Gun | Rocky 4 | Karaté Kid | Indiana Jones et le Temple maudit // Sorti en 1986.
== dra,act 1980 3 Platoon
Quel acteur joue le sergent Barnes dans « Platoon » (1986) ? | Tom Berenger | Charlie Sheen | Willem Dafoe | Sylvester Stallone | Tom Cruise
Quel rôle joue Tom Berenger dans « Platoon » (1986) ? | Le sergent Barnes | Chris Taylor | Le sergent Elias | Iceman | Daniel LaRusso
== hor 1980 2 Poltergeist
Quelle actrice joue Carol Anne dans « Poltergeist » (1982) ? | Heather O'Rourke | JoBeth Williams | Betsy Palmer | Jenny Agutter | Susan Sarandon
Quel rôle joue Heather O'Rourke dans « Poltergeist » (1982) ? | Carol Anne | Diane Freeling | Newt | Veronica Quaife | Wendy Torrance
Dans quel film Heather O'Rourke joue-t-elle Carol Anne ? | Poltergeist | Vendredi 13 | Les Prédateurs | Gremlins | Le Loup-garou de Londres // Sorti en 1982.
Quel film réunit Heather O'Rourke et JoBeth Williams ? | Poltergeist | The Thing | Evil Dead | Génération perdue | Vendredi 13 // Sorti en 1982.
== hor 1980 3 Poltergeist
Quelle actrice joue Diane Freeling dans « Poltergeist » (1982) ? | JoBeth Williams | Heather O'Rourke | Phoebe Cates | Catherine Deneuve | Adrienne King
Quel rôle joue JoBeth Williams dans « Poltergeist » (1982) ? | Diane Freeling | Carol Anne | Julia | Wendy Torrance | Ellen Ripley
Dans quel film JoBeth Williams joue-t-elle Diane Freeling ? | Poltergeist | Hellraiser : Le Pacte | Les Griffes de la nuit | Beetlejuice | Génération perdue // Sorti en 1982.
Quel acteur joue Steve Freeling dans « Poltergeist » (1982) ? | Craig T. Nelson | Kevin Bacon | Danny Lloyd | David Naughton | Michael Biehn
Quel rôle joue Craig T. Nelson dans « Poltergeist » (1982) ? | Steve Freeling | Pinhead | Adam Maitland | Le caporal Hicks | MacReady
== act,sf 1980 1 Predator
Quel acteur joue Dutch dans « Predator » (1987) ? | Arnold Schwarzenegger | Carl Weathers | Jesse Ventura | Kurt Russell | Michael Biehn // Aussi dans « Terminator » (1984).
Quel rôle joue Arnold Schwarzenegger dans « Predator » (1987) ? | Dutch | Dillon | Blain | Le caporal Hicks | Max Rockatansky
Dans quel film Arnold Schwarzenegger joue-t-il Dutch ? | Predator | Total Recall | Conan le Barbare | Aliens, le retour | Mad Max : Au-delà du dôme du tonnerre // Sorti en 1987.
Quel acteur joue Dillon dans « Predator » (1987) ? | Carl Weathers | Arnold Schwarzenegger | Jesse Ventura | Michael Biehn | Kurt Russell // Aussi dans « Rocky » (1976).
Quel rôle joue Carl Weathers dans « Predator » (1987) ? | Dillon | Dutch | Blain | Le Duc | Clarence Boddicker
Dans quel film Carl Weathers joue-t-il Dillon ? | Predator | Rocky | Rocky 4 | Mad Max : Au-delà du dôme du tonnerre | New York 1997 // Sorti en 1987.
Quel film réunit Arnold Schwarzenegger et Carl Weathers ? | Predator | Mad Max : Au-delà du dôme du tonnerre | Aliens, le retour | New York 1997 | RoboCop // Sorti en 1987.
== act 1980 2 Predator
Quel acteur joue à la fois dans « Predator » et dans « Rocky 4 » ? | Carl Weathers | Jesse Ventura | Arnold Schwarzenegger | Mel Gibson | Lee Van Cleef
== act,sf 1980 2 Predator
Quel acteur joue Blain dans « Predator » (1987) ? | Jesse Ventura | Arnold Schwarzenegger | Carl Weathers | Isaac Hayes | Michael Biehn
Quel rôle joue Jesse Ventura dans « Predator » (1987) ? | Blain | Dutch | Dillon | Kyle Reese | Max Rockatansky
== fan,ave,com 1980 2 Princess Bride
Quel acteur joue Westley dans « Princess Bride » (1987) ? | Cary Elwes | Mandy Patinkin | André the Giant | Arnold Schwarzenegger | Sean Astin // Aussi dans « Saw » (2004).
Quel rôle joue Cary Elwes dans « Princess Bride » (1987) ? | Westley | Inigo Montoya | Fezzik | Rand Peltzer | Mikey
Dans quel film Cary Elwes joue-t-il Westley ? | Princess Bride | Saw | Willow | Labyrinthe | Retour vers le futur // Sorti en 1987.
Quelle actrice joue Bouton d'or dans « Princess Bride » (1987) ? | Robin Wright | Sandahl Bergman | Jennifer Connelly | Marie-France Pisier | Helen Mirren // Aussi dans « Forrest Gump » (1994).
Quel rôle joue Robin Wright dans « Princess Bride » (1987) ? | Bouton d'or | Alexandra | Sarah | Morgane | Barbara Maitland
Dans quel film Robin Wright joue-t-elle Bouton d'or ? | Princess Bride | Forrest Gump | Wonder Woman | L'As des as | La Chèvre // Sorti en 1987.
Quel film réunit Cary Elwes et Robin Wright ? | Princess Bride | Retour vers le futur | Les Goonies | Labyrinthe | Les Sorcières d'Eastwick // Sorti en 1987.
== fan,ave,com 1980 3 Princess Bride
Quel acteur joue Inigo Montoya dans « Princess Bride » (1987) ? | Mandy Patinkin | Cary Elwes | André the Giant | Jean-Paul Belmondo | Zach Galligan
Quel rôle joue Mandy Patinkin dans « Princess Bride » (1987) ? | Inigo Montoya | Westley | Fezzik | Adam Maitland | Jo Cavalier
Quel acteur joue Fezzik dans « Princess Bride » (1987) ? | André the Giant | Cary Elwes | Mandy Patinkin | Jack Nicholson | Noah Hathaway
Quel rôle joue André the Giant dans « Princess Bride » (1987) ? | Fezzik | Westley | Inigo Montoya | Ray Stantz | François Perrin
== com,dra 1980 1 Quand Harry rencontre Sally
Quel acteur joue Harry Burns dans « Quand Harry rencontre Sally » (1989) ? | Billy Crystal | Claude Brasseur | Steven Bauer | Jean-Paul Belmondo | Yves Montand
Quel film réunit Billy Crystal et Meg Ryan ? | Quand Harry rencontre Sally | La Boum | Retour vers le futur | La vie est un long fleuve tranquille | Elephant Man // Sorti en 1989.
== com,dra 1980 2 Quand Harry rencontre Sally
Quelle actrice joue Sally Albright dans « Quand Harry rencontre Sally » (1989) ? | Meg Ryan | Carrie Fisher | Sophie Marceau | Robin Wright | Anne Bancroft
Quelle actrice joue Marie dans « Quand Harry rencontre Sally » (1989) ? | Carrie Fisher | Meg Ryan | Sophie Marceau | Isabelle Adjani | Jennifer Connelly // Aussi dans « L'Empire contre-attaque » (1980).
Quel rôle joue Carrie Fisher dans « Quand Harry rencontre Sally » (1989) ? | Marie | Françoise Beretton | Susanna | Charlie | Dana Barrett
== dra 1980 2 Raging Bull
Quel acteur joue Jake LaMotta dans « Raging Bull » (1980) ? | Robert De Niro | Joe Pesci | Yves Montand | Dustin Hoffman | Al Pacino // Aussi dans « Les Incorruptibles » (1987).
Quel rôle joue Robert De Niro dans « Raging Bull » (1980) ? | Jake LaMotta | Joey LaMotta | Ivan Drago | Auguste Rodin | Jacques Mayol
Dans quel film Robert De Niro joue-t-il Jake LaMotta ? | Raging Bull | Les Incorruptibles | Joker | Quand Harry rencontre Sally | Jean de Florette // Sorti en 1980.
Quel acteur joue Joey LaMotta dans « Raging Bull » (1980) ? | Joe Pesci | Robert De Niro | Charlie Sheen | Sylvester Stallone | Yves Montand // Aussi dans « Les Affranchis » (1990).
Quel rôle joue Joe Pesci dans « Raging Bull » (1980) ? | Joey LaMotta | Jake LaMotta | François Beretton | Maverick | Lambert
Dans quel film Joe Pesci joue-t-il Joey LaMotta ? | Raging Bull | Les Affranchis | Casino | Le Cercle des poètes disparus | Le Grand Bleu // Sorti en 1980.
Quel film réunit Robert De Niro et Joe Pesci ? | Raging Bull | Le Cercle des poètes disparus | Rocky 4 | Tchao Pantin | Elephant Man // Sorti en 1980.
== dra 1980 3 Raging Bull
Quelle actrice joue Vickie LaMotta dans « Raging Bull » (1980) ? | Cathy Moriarty | Meryl Streep | Béatrice Dalle | Meg Ryan | Kelly McGillis
Quel rôle joue Cathy Moriarty dans « Raging Bull » (1980) ? | Vickie LaMotta | Mme Kendal | Betty | Susanna | Marie
== dra 1980 1 Rain Man
Quel acteur joue Raymond Babbitt dans « Rain Man » (1988) ? | Dustin Hoffman | Tom Cruise | Billy Crystal | Jean-Marc Barr | Daniel Auteuil // Aussi dans « Little Big Man » (1970).
Quel rôle joue Dustin Hoffman dans « Rain Man » (1988) ? | Raymond Babbitt | Charlie Babbitt | Le Papet | Jacques Mayol | Ivan Drago
Dans quel film Dustin Hoffman joue-t-il Raymond Babbitt ? | Rain Man | Hook ou la Revanche du capitaine Crochet | Little Big Man | 37°2 le matin | Le Grand Bleu // Sorti en 1988.
Quel acteur joue Charlie Babbitt dans « Rain Man » (1988) ? | Tom Cruise | Dustin Hoffman | Lino Ventura | Coluche | Al Pacino // Aussi dans « Top Gun : Maverick » (2022).
Quel rôle joue Tom Cruise dans « Rain Man » (1988) ? | Charlie Babbitt | Raymond Babbitt | Lambert | Maître Martinaud | François Beretton
Dans quel film Tom Cruise joue-t-il Charlie Babbitt ? | Rain Man | Minority Report | Top Gun | Witness | Out of Africa // Sorti en 1988.
Quel film réunit Dustin Hoffman et Tom Cruise ? | Rain Man | Karaté Kid | Elephant Man | Scarface | Out of Africa // Sorti en 1988.
== dra 1980 2 Rain Man
Quelle actrice joue Susanna dans « Rain Man » (1988) ? | Valeria Golino | Sophie Marceau | Michelle Pfeiffer | Rosanna Arquette | Meryl Streep
Quel rôle joue Valeria Golino dans « Rain Man » (1988) ? | Susanna | Mme Kendal | Charlie | Ali | Betty
== act 1980 1 Rambo
Quel acteur joue John Rambo dans « Rambo » (1982) ? | Sylvester Stallone | Richard Crenna | Brian Dennehy | Michael Keaton | Arnold Schwarzenegger // Aussi dans « Rocky 4 » (1985).
Quel film réunit Sylvester Stallone et Richard Crenna ? | Rambo | Commando | Piège de cristal | Le Marginal | Bloodsport // Sorti en 1982.
Quel acteur joue à la fois dans « Rambo » et dans « Rocky 4 » ? | Sylvester Stallone | Richard Crenna | Carl Weathers | Ke Huy Quan | Peter Weller
== act 1980 2 Rambo
Quel acteur joue le colonel Trautman dans « Rambo » (1982) ? | Richard Crenna | Sylvester Stallone | Brian Dennehy | Charlie Sheen | Michael Biehn
Quel rôle joue Richard Crenna dans « Rambo » (1982) ? | Le colonel Trautman | Le shérif Teasle | John McClane | Dillon | Connor MacLeod
Dans quel film Richard Crenna joue-t-il le colonel Trautman ? | Rambo | Predator | Indiana Jones et la Dernière Croisade | Les Aventuriers de l'arche perdue | Karaté Kid // Sorti en 1982.
Quel acteur joue le shérif Teasle dans « Rambo » (1982) ? | Brian Dennehy | Sylvester Stallone | Richard Crenna | Roger Moore | Lee Van Cleef
Quel rôle joue Brian Dennehy dans « Rambo » (1982) ? | Le shérif Teasle | Le colonel Trautman | John Matrix | Blain | Demi-Lune
== sf 1980 1 Retour vers le futur
{Voiture}{Horloge}Quel acteur voyage dans le temps dans ce film de 1985 ? | Michael J. Fox | Tom Cruise | Ralph Macchio | Matthew Broderick | Sean Astin // « Retour vers le futur ».
== sf,com,ave 1980 1 Retour vers le futur
Quel acteur joue Marty McFly dans « Retour vers le futur » (1985) ? | Michael J. Fox | Christopher Lloyd | Crispin Glover | Michael Douglas | Cary Elwes
Quel rôle joue Michael J. Fox dans « Retour vers le futur » (1985) ? | Marty McFly | Doc Brown | George McFly | Jo Cavalier | Brand
Dans quel film Michael J. Fox joue-t-il Marty McFly ? | Retour vers le futur | L'As des as | La Chèvre | Princess Bride | La Soupe aux choux // Sorti en 1985.
Quel acteur joue Doc Brown dans « Retour vers le futur » (1985) ? | Christopher Lloyd | Michael J. Fox | Crispin Glover | Harrison Ford | Michael Douglas // Aussi dans « La Famille Addams » (1991).
Quel rôle joue Christopher Lloyd dans « Retour vers le futur » (1985) ? | Doc Brown | Marty McFly | George McFly | Han Solo | Westley
Dans quel film Christopher Lloyd joue-t-il Doc Brown ? | Retour vers le futur | La Famille Addams | Princess Bride | L'Empire contre-attaque | Les Goonies // Sorti en 1985.
Quel film réunit Michael J. Fox et Christopher Lloyd ? | Retour vers le futur | Princess Bride | L'Empire contre-attaque | Crocodile Dundee | La Soupe aux choux // Sorti en 1985.
== sf 1980 2 Retour vers le futur
Quel acteur a d'abord tourné le rôle de Marty McFly avant d'être remplacé par Michael J. Fox ? | Eric Stoltz | Matthew Broderick | Tom Hanks | Rob Lowe | Johnny Depp
== sf,com,ave 1980 2 Retour vers le futur
Quelle actrice joue Lorraine dans « Retour vers le futur » (1985) ? | Lea Thompson | Linda Kozlowski | Robin Wright | Elizabeth Perkins | Tami Stronach
Quel rôle joue Lea Thompson dans « Retour vers le futur » (1985) ? | Lorraine | La princesse Leia | Gaby Delcourt | Joan Wilder | Marie
== sf,com,ave 1980 3 Retour vers le futur
Quel acteur joue George McFly dans « Retour vers le futur » (1985) ? | Crispin Glover | Michael J. Fox | Christopher Lloyd | Louis de Funès | Michael Douglas
Quel rôle joue Crispin Glover dans « Retour vers le futur » (1985) ? | George McFly | Marty McFly | Doc Brown | Le Glaude | Campana
Quel acteur joue Biff Tannen dans « Retour vers le futur » (1985) ? | Thomas F. Wilson | Michael J. Fox | Christopher Lloyd | Michael Douglas | Paul Hogan
== sf,act,pol 1980 1 RoboCop
Quel acteur joue RoboCop dans « RoboCop » (1987) ? | Peter Weller | Kurtwood Smith | Sean Connery | Arnold Schwarzenegger | Michael Biehn
Quel film réunit Peter Weller et Nancy Allen ? | RoboCop | Terminator | Mad Max : Au-delà du dôme du tonnerre | Le Flic de Beverly Hills | Les Incorruptibles // Sorti en 1987.
== sf,act,pol 1980 2 RoboCop
Quelle actrice joue Anne Lewis dans « RoboCop » (1987) ? | Nancy Allen | Linda Hamilton | Carrie Henn | Sean Young | Tina Turner
Quel rôle joue Nancy Allen dans « RoboCop » (1987) ? | Anne Lewis | Rachel | Elvira | Jenny Matrix | Rachel Lapp
Dans quel film Nancy Allen joue-t-elle Anne Lewis ? | RoboCop | L'Arme fatale | Terminator | Les Incorruptibles | Le Marginal // Sorti en 1987.
Quel acteur joue Clarence Boddicker dans « RoboCop » (1987) ? | Kurtwood Smith | Peter Weller | Arnold Schwarzenegger | Mel Gibson | Henry Silva
Quel rôle joue Kurtwood Smith dans « RoboCop » (1987) ? | Clarence Boddicker | Le caporal Hicks | Dutch | Billy Rosewood | Le T-800
== act,dra 1980 1 Rocky 4
Quel acteur joue Rocky Balboa dans « Rocky 4 » (1985) ? | Sylvester Stallone | Dolph Lundgren | Carl Weathers | Tom Cruise | Charlie Sheen // Aussi dans « Rocky » (1976).
Quel acteur joue Ivan Drago dans « Rocky 4 » (1985) ? | Dolph Lundgren | Sylvester Stallone | Carl Weathers | Tom Cruise | Willem Dafoe // Aussi dans « Expendables : Unité spéciale » (2010).
Quel rôle joue Dolph Lundgren dans « Rocky 4 » (1985) ? | Ivan Drago | Apollo Creed | Le sergent Barnes | Goose | Daniel LaRusso
Dans quel film Dolph Lundgren joue-t-il Ivan Drago ? | Rocky 4 | Expendables : Unité spéciale | Platoon | Karaté Kid | Top Gun // Sorti en 1985.
Quel film réunit Sylvester Stallone et Dolph Lundgren ? | Rocky 4 | Platoon | Karaté Kid | Top Gun | Commando // Sorti en 1985.
== act,dra 1980 2 Rocky 4
Quel acteur joue Apollo Creed dans « Rocky 4 » (1985) ? | Carl Weathers | Sylvester Stallone | Dolph Lundgren | Tom Cruise | Pat Morita // Aussi dans « Rocky » (1976).
Quel rôle joue Carl Weathers dans « Rocky 4 » (1985) ? | Apollo Creed | Ivan Drago | Chris Taylor | Maverick | Jake LaMotta
== act,dra 1980 3 Rocky 4
Quelle actrice joue Ludmilla Drago dans « Rocky 4 » (1985) ? | Brigitte Nielsen | Kelly McGillis | Elisabeth Shue | Valeria Golino | Sandahl Bergman
Quel rôle joue Brigitte Nielsen dans « Rocky 4 » (1985) ? | Ludmilla Drago | Betty | Vic | Deborah enfant | Susanna
== com 1980 1 SOS Fantômes
Quel acteur joue à la fois dans « SOS Fantômes » et dans « Un fauteuil pour deux » ? | Dan Aykroyd | Eddie Murphy | Harold Ramis | Alec Baldwin | Zach Galligan
== fan,com 1980 1 SOS Fantômes
Quel acteur joue Peter Venkman dans « SOS Fantômes » (1984) ? | Bill Murray | Dan Aykroyd | Harold Ramis | Hoyt Axton | Cary Elwes // Aussi dans « Bienvenue à Zombieland » (2009).
Quel rôle joue Bill Murray dans « SOS Fantômes » (1984) ? | Peter Venkman | Ray Stantz | Egon Spengler | Daryl Van Horne | Inigo Montoya
Dans quel film Bill Murray joue-t-il Peter Venkman ? | SOS Fantômes | Bienvenue à Zombieland | Tootsie | Big | Beetlejuice // Sorti en 1984.
Quel acteur joue Ray Stantz dans « SOS Fantômes » (1984) ? | Dan Aykroyd | Bill Murray | Harold Ramis | Zach Galligan | Jack Nicholson // Aussi dans « Un fauteuil pour deux » (1983).
Quel rôle joue Dan Aykroyd dans « SOS Fantômes » (1984) ? | Ray Stantz | Peter Venkman | Egon Spengler | Adam Maitland | Daryl Van Horne
Dans quel film Dan Aykroyd joue-t-il Ray Stantz ? | SOS Fantômes | Les Blues Brothers | Un fauteuil pour deux | Princess Bride | Gremlins // Sorti en 1984.
Quel film réunit Bill Murray et Dan Aykroyd ? | SOS Fantômes | Beetlejuice | Les Sorcières d'Eastwick | Princess Bride | Big // Sorti en 1984.
{Fantôme}{Interdit}Quel acteur joue le docteur Venkman, chasseur de fantômes ? | Bill Murray | Dan Aykroyd | Eddie Murphy | Michael Keaton | Chevy Chase
== com 1980 2 SOS Fantômes
Quel acteur joue à la fois dans « SOS Fantômes » et dans « Tootsie » ? | Bill Murray | Dustin Hoffman | Dan Aykroyd | Zach Galligan | Cary Elwes
== fan,com 1980 2 SOS Fantômes
Quel acteur joue Egon Spengler dans « SOS Fantômes » (1984) ? | Harold Ramis | Bill Murray | Dan Aykroyd | Michael Keaton | Tom Hanks
Quel rôle joue Harold Ramis dans « SOS Fantômes » (1984) ? | Egon Spengler | Peter Venkman | Ray Stantz | Westley | Josh Baskin
Quelle actrice joue Dana Barrett dans « SOS Fantômes » (1984) ? | Sigourney Weaver | Robin Wright | Cher | Winona Ryder | Marie-Anne Chazel // Aussi dans « Aliens, le retour » (1986).
Quel rôle joue Sigourney Weaver dans « SOS Fantômes » (1984) ? | Dana Barrett | Kate | Susan | Lydia Deetz | Marie
== fan,com 1980 3 SOS Fantômes
Quel acteur joue Winston Zeddemore dans « SOS Fantômes » (1984) ? | Ernie Hudson | Bill Murray | Dan Aykroyd | Tom Hanks | Alec Baldwin
== pol,dra 1980 1 Scarface
Quel acteur joue Tony Montana dans « Scarface » (1983) ? | Al Pacino | Steven Bauer | James Woods | Harrison Ford | Michel Serrault // Aussi dans « House of Gucci » (2021).
Quel rôle joue Al Pacino dans « Scarface » (1983) ? | Tony Montana | Manny Ribera | Noodles | Bensoussan | L'inspecteur Gallien
Dans quel film Al Pacino joue-t-il Tony Montana ? | Scarface | House of Gucci | Serpico | Tchao Pantin | Il était une fois en Amérique // Sorti en 1983.
Quelle actrice joue Elvira dans « Scarface » (1983) ? | Michelle Pfeiffer | Mary Elizabeth Mastrantonio | Kelly McGillis | Agnès Soral | Meryl Streep // Aussi dans « Le Crime de l'Orient-Express » (2017).
Quel rôle joue Michelle Pfeiffer dans « Scarface » (1983) ? | Elvira | Gina Montana | Rachel Lapp | Marie | Bébé
Dans quel film Michelle Pfeiffer joue-t-elle Elvira ? | Scarface | Les Sorcières d'Eastwick | Le Crime de l'Orient-Express | Tchao Pantin | Garde à vue // Sorti en 1983.
Quel film réunit Al Pacino et Michelle Pfeiffer ? | Scarface | Witness | Il était une fois en Amérique | Tchao Pantin | Garde à vue // Sorti en 1983.
== pol,dra 1980 2 Scarface
Quel acteur joue Manny Ribera dans « Scarface » (1983) ? | Steven Bauer | Al Pacino | Lino Ventura | Harrison Ford | Coluche
Quel rôle joue Steven Bauer dans « Scarface » (1983) ? | Manny Ribera | Tony Montana | John Book | Max | Lambert
Quelle actrice joue Gina Montana dans « Scarface » (1983) ? | Mary Elizabeth Mastrantonio | Michelle Pfeiffer | Agnès Soral | Romy Schneider | Jennifer Connelly // Aussi dans « Robin des Bois, prince des voleurs » (1991).
Quel rôle joue Mary Elizabeth Mastrantonio dans « Scarface » (1983) ? | Gina Montana | Elvira | Lola | Chantal Martinaud | Vic
== hor 1980 1 Shining
Dans quel film Jack Nicholson joue-t-il Jack Torrance ? | Shining | Batman | Vol au-dessus d'un nid de coucou | Le Loup-garou de Londres | Les Griffes de la nuit // Sorti en 1980.
Quel film réunit Jack Nicholson et Shelley Duvall ? | Shining | Les Griffes de la nuit | Poltergeist | Le Loup-garou de Londres | Les Prédateurs // Sorti en 1980.
{Hache}{Hôtel}Quel acteur devient fou dans cet hôtel ? | Jack Nicholson | Anthony Hopkins | Robert De Niro | Christopher Walken | Kurt Russell // « Shining », de Stanley Kubrick.
== hor 1980 2 Shining
Quelle actrice joue Wendy Torrance dans « Shining » (1980) ? | Shelley Duvall | Geena Davis | Winona Ryder | Betsy Palmer | Ashley Laurence
Quel rôle joue Shelley Duvall dans « Shining » (1980) ? | Wendy Torrance | Lydia Deetz | Newt | Kirsty Cotton | Veronica Quaife
Dans quel film Shelley Duvall joue-t-elle Wendy Torrance ? | Shining | Poltergeist | The Thing | Beetlejuice | Le Loup-garou de Londres // Sorti en 1980.
== pol 1980 2 Subway
Quel acteur joue Fred dans « Subway » (1985) ? | Christophe Lambert | Jean Reno | Leslie Nielsen | Al Pacino | Philippe Noiret // Aussi dans « Greystoke, la légende de Tarzan » (1984).
Quel rôle joue Christophe Lambert dans « Subway » (1985) ? | Fred | Le Batteur | Clarence Boddicker | Billy Rosewood | Le commissaire Jordan
Dans quel film Christophe Lambert joue-t-il Fred ? | Subway | Highlander | Greystoke, la légende de Tarzan | Y a-t-il un flic pour sauver la reine ? | Les Ripoux // Sorti en 1985.
Quelle actrice joue Héléna dans « Subway » (1985) ? | Isabelle Adjani | Romy Schneider | Kelly McGillis | Nancy Allen | Grace Jones // Aussi dans « Nosferatu, fantôme de la nuit » (1979).
Quel rôle joue Isabelle Adjani dans « Subway » (1985) ? | Héléna | Lola | Jane Spencer | Elvira | Chantal Martinaud
Dans quel film Isabelle Adjani joue-t-elle Héléna ? | Subway | Nosferatu, fantôme de la nuit | Camille Claudel | Le Nom de la rose | RoboCop // Sorti en 1985.
Quel film réunit Christophe Lambert et Isabelle Adjani ? | Subway | Blade Runner | Les Fugitifs | Tchao Pantin | Les Ripoux // Sorti en 1985.
== pol 1980 3 Subway
Quel acteur joue le Batteur dans « Subway » (1985) ? | Jean Reno | Christophe Lambert | Christian Slater | Richard Anconina | Harrison Ford // Aussi dans « Da Vinci Code » (2006).
Quel rôle joue Jean Reno dans « Subway » (1985) ? | Le Batteur | Fred | Le commissaire Jordan | Rick Deckard | Jean Lucas
== pol 1980 1 Tchao Pantin
Quel humoriste a reçu le César du meilleur acteur pour « Tchao Pantin » ? | Coluche | Thierry Le Luron | Guy Bedos | Raymond Devos | Pierre Desproges
== pol,dra 1980 1 Tchao Pantin
Quel acteur joue Lambert dans « Tchao Pantin » (1983) ? | Coluche | Richard Anconina | Al Pacino | Michel Serrault | Robert De Niro // Aussi dans « L'Aile ou la Cuisse » (1976).
Quel rôle joue Coluche dans « Tchao Pantin » (1983) ? | Lambert | Bensoussan | Manny Ribera | L'inspecteur Belmont | John Book
Dans quel film Coluche joue-t-il Lambert ? | Tchao Pantin | L'Aile ou la Cuisse | Garde à vue | Scarface | Il était une fois en Amérique // Sorti en 1983.
Quel acteur joue Bensoussan dans « Tchao Pantin » (1983) ? | Richard Anconina | Coluche | Al Pacino | Harrison Ford | Michel Serrault // Aussi dans « La Vérité si je mens ! » (1997).
Quel rôle joue Richard Anconina dans « Tchao Pantin » (1983) ? | Bensoussan | Lambert | Tony Montana | Maître Martinaud | John Merrick
Dans quel film Richard Anconina joue-t-il Bensoussan ? | Tchao Pantin | La Vérité si je mens ! | Scarface | Il était une fois en Amérique | Garde à vue // Sorti en 1983.
Quel film réunit Coluche et Richard Anconina ? | Tchao Pantin | Il était une fois en Amérique | Scarface | Witness | Garde à vue // Sorti en 1983.
== pol,dra 1980 2 Tchao Pantin
Quelle actrice joue Lola dans « Tchao Pantin » (1983) ? | Agnès Soral | Michelle Pfeiffer | Romy Schneider | Sean Young | Brigitte Nielsen
Quel rôle joue Agnès Soral dans « Tchao Pantin » (1983) ? | Lola | Rachel Lapp | Elvira | Susanna | Vic
== sf,act 1980 1 Terminator
Quel acteur joue le T-800 dans « Terminator » (1984) ? | Arnold Schwarzenegger | Michael Biehn | Isaac Hayes | Mel Gibson | Jesse Ventura // Aussi dans « Total Recall » (1990).
Quel rôle joue Arnold Schwarzenegger dans « Terminator » (1984) ? | Le T-800 | Kyle Reese | Dillon | Clarence Boddicker | Snake Plissken
Dans quel film Arnold Schwarzenegger joue-t-il le T-800 ? | Terminator | Total Recall | True Lies | Predator | New York 1997 // Sorti en 1984.
Quelle actrice joue Sarah Connor dans « Terminator » (1984) ? | Linda Hamilton | Tina Turner | Sigourney Weaver | Sandahl Bergman | Alison Doody // Aussi dans « Terminator 2 : Le Jugement dernier » (1991).
Quel rôle joue Linda Hamilton dans « Terminator » (1984) ? | Sarah Connor | Anne Lewis | Entity | Newt | Vicki Vale
Dans quel film Linda Hamilton joue-t-elle Sarah Connor ? | Terminator | Predator | Aliens, le retour | New York 1997 | RoboCop // Sorti en 1984.
Quel film réunit Arnold Schwarzenegger et Linda Hamilton ? | Terminator | RoboCop | Aliens, le retour | Mad Max : Au-delà du dôme du tonnerre | New York 1997 // Sorti en 1984.
== sf,act 1980 2 Terminator
Quel acteur joue Kyle Reese dans « Terminator » (1984) ? | Michael Biehn | Arnold Schwarzenegger | Kurtwood Smith | Kurt Russell | Carl Weathers // Aussi dans « Aliens, le retour » (1986).
Quel rôle joue Michael Biehn dans « Terminator » (1984) ? | Kyle Reese | Le T-800 | Le caporal Hicks | Clarence Boddicker | Max Rockatansky
Quel acteur joue à la fois dans « Terminator » et dans « Aliens, le retour » ? | Michael Biehn | Arnold Schwarzenegger | Kurt Russell | Peter Weller | Sylvester Stallone
== hor,sf 1980 2 The Thing
Quel acteur joue MacReady dans « The Thing » (1982) ? | Kurt Russell | Keith David | Michael Biehn | Danny Lloyd | Bruce Campbell // Aussi dans « New York 1997 » (1981).
Quel rôle joue Kurt Russell dans « The Thing » (1982) ? | MacReady | Childs | Bishop | Seth Brundle | Snake Plissken
Dans quel film Kurt Russell joue-t-il MacReady ? | The Thing | Stargate, la porte des étoiles | New York 1997 | Aliens, le retour | La Mouche // Sorti en 1982.
Quel film réunit Kurt Russell et Keith David ? | The Thing | La Mouche | Aliens, le retour | E.T., l'extra-terrestre | Retour vers le futur // Sorti en 1982.
== hor,sf 1980 3 The Thing
Quel acteur joue Childs dans « The Thing » (1982) ? | Keith David | Kurt Russell | Michael Biehn | Jeff Goldblum | Kurtwood Smith
Quel rôle joue Keith David dans « The Thing » (1982) ? | Childs | MacReady | Seth Brundle | Le caporal Hicks | Dutch
Dans quel film Keith David joue-t-il Childs ? | The Thing | Aliens, le retour | La Mouche | Génération perdue | Mad Max : Au-delà du dôme du tonnerre // Sorti en 1982.
== com 1980 1 Tootsie
Quel acteur joue Michael Dorsey dans « Tootsie » (1982) ? | Dustin Hoffman | Bill Murray | Gérard Depardieu | John Belushi | Dan Aykroyd // Aussi dans « Papillon » (1973).
Quel rôle joue Dustin Hoffman dans « Tootsie » (1982) ? | Michael Dorsey | Jeff | François Beretton | François Pignon | François Perrin
Dans quel film Dustin Hoffman joue-t-il Michael Dorsey ? | Tootsie | Papillon | Rain Man | Les Blues Brothers | L'As des as // Sorti en 1982.
Quelle actrice joue Julie dans « Tootsie » (1982) ? | Jessica Lange | Cher | Priscilla Presley | Brigitte Fossey | Jenny Agutter // Aussi dans « King Kong » (1976).
Quel rôle joue Jessica Lange dans « Tootsie » (1982) ? | Julie | Alexandra | Lydia Deetz | Mme Musquin | Jane Spencer
Dans quel film Jessica Lange joue-t-elle Julie ? | Tootsie | King Kong | Papy fait de la résistance | La Boum | Beetlejuice // Sorti en 1982.
Quel film réunit Dustin Hoffman et Jessica Lange ? | Tootsie | Le père Noël est une ordure | Le Loup-garou de Londres | Quand Harry rencontre Sally | Retour vers le futur // Sorti en 1982.
== com 1980 2 Tootsie
Quel acteur joue Jeff dans « Tootsie » (1982) ? | Bill Murray | Dustin Hoffman | Judge Reinhold | Philippe Noiret | Jack Nicholson // Aussi dans « Un jour sans fin » (1993).
Quel rôle joue Bill Murray dans « Tootsie » (1982) ? | Jeff | Michael Dorsey | Le Glaude | Mikey | Jean Lucas
== act,dra 1980 1 Top Gun
Quel acteur joue Maverick dans « Top Gun » (1986) ? | Tom Cruise | Val Kilmer | Anthony Edwards | Ralph Macchio | Sylvester Stallone // Aussi dans « La Guerre des mondes » (2005).
Quel rôle joue Tom Cruise dans « Top Gun » (1986) ? | Maverick | Iceman | Goose | Chris Taylor | Daniel LaRusso
Dans quel film Tom Cruise joue-t-il Maverick ? | Top Gun | Rain Man | La Guerre des mondes | Rocky 4 | Karaté Kid // Sorti en 1986.
Quel acteur joue Iceman dans « Top Gun » (1986) ? | Val Kilmer | Tom Cruise | Anthony Edwards | Charlie Sheen | Sylvester Stallone // Aussi dans « Willow » (1988).
Quel rôle joue Val Kilmer dans « Top Gun » (1986) ? | Iceman | Maverick | Goose | Chris Taylor | Apollo Creed
Dans quel film Val Kilmer joue-t-il Iceman ? | Top Gun | Heat | Willow | Rocky 4 | Platoon // Sorti en 1986.
Quel film réunit Tom Cruise et Val Kilmer ? | Top Gun | Rocky 4 | Karaté Kid | Platoon | Raging Bull // Sorti en 1986.
{Avion}{Lunettes de soleil}Quel acteur devient une star mondiale avec ce film de 1986 ? | Tom Cruise | Patrick Swayze | Michael J. Fox | Kevin Costner | Mel Gibson // « Top Gun ».
== dra 1980 1 Top Gun
Quel acteur joue à la fois dans « Top Gun » et dans « Rain Man » ? | Tom Cruise | Anthony Edwards | Val Kilmer | Tom Berenger | Dolph Lundgren
== act,dra 1980 2 Top Gun
Quelle actrice joue Charlie dans « Top Gun » (1986) ? | Kelly McGillis | Elisabeth Shue | Brigitte Nielsen | Jennifer Grey | Agnès Soral // Aussi dans « Witness » (1985).
Quel rôle joue Kelly McGillis dans « Top Gun » (1986) ? | Charlie | Ali | Ludmilla Drago | Holly McClane | Karen Blixen
== dra 1980 2 Top Gun
Quelle actrice joue à la fois dans « Top Gun » et dans « Witness » ? | Kelly McGillis | Brigitte Nielsen | Béatrice Dalle | Jennifer Connelly | Romy Schneider
== act,dra 1980 3 Top Gun
Quel acteur joue Goose dans « Top Gun » (1986) ? | Anthony Edwards | Tom Cruise | Val Kilmer | Pat Morita | Dolph Lundgren
Quel rôle joue Anthony Edwards dans « Top Gun » (1986) ? | Goose | Maverick | Iceman | Chris Taylor | Daniel LaRusso
== com 1980 1 Trois hommes et un couffin
Dans quel film Michel Boujenah joue-t-il Michel ? | Trois hommes et un couffin | La vie est un long fleuve tranquille | Le père Noël est une ordure | À la poursuite du diamant vert | Les Blues Brothers // Sorti en 1985.
Quel film réunit Michel Boujenah et Roland Giraud ? | Trois hommes et un couffin | Les Sorcières d'Eastwick | Y a-t-il un flic pour sauver la reine ? | La Soupe aux choux | À la poursuite du diamant vert // Sorti en 1985.
== com 1980 2 Trois hommes et un couffin
Quel acteur joue Pierre dans « Trois hommes et un couffin » (1985) ? | Roland Giraud | Michel Boujenah | André Dussollier | Louis de Funès | Mandy Patinkin
Quel rôle joue Roland Giraud dans « Trois hommes et un couffin » (1985) ? | Pierre | Michel | Jacques | Josh Baskin | Peter Venkman
Dans quel film Roland Giraud joue-t-il Pierre ? | Trois hommes et un couffin | Les Compères | Les Ripoux | Les Blues Brothers | Les Fugitifs // Sorti en 1985.
Quel acteur joue Jacques dans « Trois hommes et un couffin » (1985) ? | André Dussollier | Michel Boujenah | Roland Giraud | Gérard Depardieu | David Naughton // Aussi dans « 36 quai des Orfèvres » (2004).
Quel rôle joue André Dussollier dans « Trois hommes et un couffin » (1985) ? | Jacques | Michel | Pierre | Marty McFly | Adam Maitland
== sf 1980 2 Tron
Quel acteur joue Kevin Flynn dans « Tron » (1982) ? | Jeff Bridges | Bruce Boxleitner | Jean Carmet | Keith David | Michael Biehn // Aussi dans « King Kong » (1976).
Quel rôle joue Jeff Bridges dans « Tron » (1982) ? | Kevin Flynn | Blain | Doc Brown | Snake Plissken | MacReady
Dans quel film Jeff Bridges joue-t-il Kevin Flynn ? | Tron | King Kong | The Big Lebowski | Aliens, le retour | Retour vers le futur // Sorti en 1982.
Quel film réunit Jeff Bridges et Bruce Boxleitner ? | Tron | The Thing | Terminator | Mad Max : Au-delà du dôme du tonnerre | E.T., l'extra-terrestre // Sorti en 1982.
== sf 1980 3 Tron
Quel acteur joue Tron dans « Tron » (1982) ? | Bruce Boxleitner | Jeff Bridges | Kurt Russell | Peter Weller | Harrison Ford
== com 1980 1 Un fauteuil pour deux
Quel acteur joue Billy Ray Valentine dans « Un fauteuil pour deux » (1983) ? | Eddie Murphy | Dan Aykroyd | Michel Boujenah | Michael J. Fox | Jean-Paul Belmondo // Aussi dans « Le Flic de Beverly Hills » (1984).
Quel rôle joue Eddie Murphy dans « Un fauteuil pour deux » (1983) ? | Billy Ray Valentine | Louis Winthorpe | Peter Venkman | Rand Peltzer | Axel Foley
Dans quel film Eddie Murphy joue-t-il Billy Ray Valentine ? | Un fauteuil pour deux | Le Flic de Beverly Hills | SOS Fantômes | Les Ripoux | L'As des as // Sorti en 1983.
Quel acteur joue Louis Winthorpe dans « Un fauteuil pour deux » (1983) ? | Dan Aykroyd | Eddie Murphy | Gérard Depardieu | Cary Elwes | Michael Douglas // Aussi dans « Les Blues Brothers » (1980).
Quel rôle joue Dan Aykroyd dans « Un fauteuil pour deux » (1983) ? | Louis Winthorpe | Billy Ray Valentine | Michael Dorsey | Jack Colton | Frank Drebin
Dans quel film Dan Aykroyd joue-t-il Louis Winthorpe ? | Un fauteuil pour deux | SOS Fantômes | Les Blues Brothers | Le Flic de Beverly Hills | Les Ripoux // Sorti en 1983.
Quel film réunit Eddie Murphy et Dan Aykroyd ? | Un fauteuil pour deux | Quand Harry rencontre Sally | La Boum | La Soupe aux choux | Princess Bride // Sorti en 1983.
Quel acteur joue à la fois dans « Un fauteuil pour deux » et dans « Les Blues Brothers » ? | Dan Aykroyd | John Belushi | Eddie Murphy | Michael Douglas | Benoît Magimel
Quel acteur joue à la fois dans « Un fauteuil pour deux » et dans « Le Flic de Beverly Hills » ? | Eddie Murphy | Judge Reinhold | Dan Aykroyd | Daniel Gélin | Gérard Depardieu
== com 1980 2 Un fauteuil pour deux
Quelle actrice joue Ophelia dans « Un fauteuil pour deux » (1983) ? | Jamie Lee Curtis | Priscilla Presley | Meg Ryan | Marie-Anne Chazel | Winona Ryder // Aussi dans « Halloween, la nuit des masques » (1978).
Quel rôle joue Jamie Lee Curtis dans « Un fauteuil pour deux » (1983) ? | Ophelia | Alexandra | Dana Barrett | Bouton d'or | L'infirmière Alex
== hor 1980 3 Vendredi 13
Quelle actrice joue Mme Voorhees dans « Vendredi 13 » (1980) ? | Betsy Palmer | Adrienne King | Carrie Henn | Phoebe Cates | Geena Davis
Quel rôle joue Betsy Palmer dans « Vendredi 13 » (1980) ? | Mme Voorhees | Alice | Carol Anne | Miriam | Wendy Torrance
Dans quel film Betsy Palmer joue-t-elle Mme Voorhees ? | Vendredi 13 | Aliens, le retour | La Mouche | Le Loup-garou de Londres | Poltergeist // Sorti en 1980.
Quelle actrice joue Alice dans « Vendredi 13 » (1980) ? | Adrienne King | Betsy Palmer | Winona Ryder | Heather Langenkamp | Catherine Deneuve
Quel rôle joue Adrienne King dans « Vendredi 13 » (1980) ? | Alice | Mme Voorhees | Wendy Torrance | Ellen Ripley | Carol Anne
Dans quel film Adrienne King joue-t-elle Alice ? | Vendredi 13 | Hellraiser : Le Pacte | Shining | La Mouche | Les Prédateurs // Sorti en 1980.
Quel acteur joue Jack dans « Vendredi 13 » (1980) ? | Kevin Bacon | Jack Nicholson | Michael Biehn | Kurt Russell | Robert Englund
Quel rôle joue Kevin Bacon dans « Vendredi 13 » (1980) ? | Jack | Childs | Billy | Danny Torrance | Bishop
Quel film réunit Betsy Palmer et Adrienne King ? | Vendredi 13 | Gremlins | Hellraiser : Le Pacte | Le Loup-garou de Londres | The Thing // Sorti en 1980.
== fan,ave 1980 1 Willow
Quel acteur joue Willow dans « Willow » (1988) ? | Warwick Davis | Val Kilmer | Cary Elwes | Noah Hathaway | Ron Perlman
Quel acteur joue Madmartigan dans « Willow » (1988) ? | Val Kilmer | Warwick Davis | David Bowie | Nigel Terry | Cary Elwes // Aussi dans « Top Gun » (1986).
Quel rôle joue Val Kilmer dans « Willow » (1988) ? | Madmartigan | Atreyu | Thulsa Doom | Jareth, le roi des gobelins | Westley
Dans quel film Val Kilmer joue-t-il Madmartigan ? | Willow | Top Gun | Heat | Conan le Barbare | Princess Bride // Sorti en 1988.
Quel film réunit Warwick Davis et Val Kilmer ? | Willow | Excalibur | Labyrinthe | L'Histoire sans fin | Conan le Barbare // Sorti en 1988.
== fan,ave 1980 2 Willow
Quelle actrice joue Sorsha dans « Willow » (1988) ? | Joanne Whalley | Jean Marsh | Tami Stronach | Helen Mirren | Robin Wright
Quel rôle joue Joanne Whalley dans « Willow » (1988) ? | Sorsha | La reine Bavmorda | Valeria | Morgane | Sarah
== fan,ave 1980 3 Willow
Quelle actrice joue la reine Bavmorda dans « Willow » (1988) ? | Jean Marsh | Joanne Whalley | Jennifer Connelly | Helen Mirren | Tami Stronach
Quel rôle joue Jean Marsh dans « Willow » (1988) ? | La reine Bavmorda | Sorsha | Bouton d'or | Nancy Thompson | Susan
== pol,dra 1980 1 Witness
Quel acteur joue John Book dans « Witness » (1985) ? | Harrison Ford | Lukas Haas | Robert De Niro | Michel Serrault | Al Pacino // Aussi dans « Blade Runner 2049 » (2017).
Quel rôle joue Harrison Ford dans « Witness » (1985) ? | John Book | Samuel | Tony Montana | Lambert | Noodles
Dans quel film Harrison Ford joue-t-il John Book ? | Witness | Indiana Jones et le Cadran de la destinée | Star Wars : Le Réveil de la Force | Scarface | Il était une fois en Amérique // Sorti en 1985.
Quelle actrice joue Rachel Lapp dans « Witness » (1985) ? | Kelly McGillis | Agnès Soral | Michelle Pfeiffer | Jennifer Connelly | Jennifer Grey // Aussi dans « Top Gun » (1986).
Quel rôle joue Kelly McGillis dans « Witness » (1985) ? | Rachel Lapp | Gina Montana | Lola | Deborah enfant | Chantal Martinaud
Dans quel film Kelly McGillis joue-t-elle Rachel Lapp ? | Witness | Top Gun | Il était une fois en Amérique | Scarface | Tchao Pantin // Sorti en 1985.
Quel film réunit Harrison Ford et Kelly McGillis ? | Witness | Garde à vue | Il était une fois en Amérique | Tchao Pantin | Scarface // Sorti en 1985.
== pol,dra 1980 2 Witness
Quel acteur joue Samuel dans « Witness » (1985) ? | Lukas Haas | Harrison Ford | Lino Ventura | Al Pacino | Yves Montand
Quel rôle joue Lukas Haas dans « Witness » (1985) ? | Samuel | John Book | Tony Montana | Lambert | Max
== com,pol 1980 1 Y a-t-il un flic pour sauver la reine ?
Quel acteur joue Frank Drebin dans « Y a-t-il un flic pour sauver la reine ? » (1988) ? | Leslie Nielsen | George Kennedy | Philippe Noiret | Judge Reinhold | Gérard Depardieu
Quel rôle joue Leslie Nielsen dans « Y a-t-il un flic pour sauver la reine ? » (1988) ? | Frank Drebin | Ed Hocken | François Pignon | François Lesbuche | Billy Rosewood
Dans quel film Leslie Nielsen joue-t-il Frank Drebin ? | Y a-t-il un flic pour sauver la reine ? | Le Flic de Beverly Hills | Les Fugitifs | Les Ripoux | Le Marginal // Sorti en 1988.
Quel film réunit Leslie Nielsen et Priscilla Presley ? | Y a-t-il un flic pour sauver la reine ? | Les Ripoux | Le Flic de Beverly Hills | Les Fugitifs | Crocodile Dundee // Sorti en 1988.
== com,pol 1980 2 Y a-t-il un flic pour sauver la reine ?
Quelle actrice joue Jane Spencer dans « Y a-t-il un flic pour sauver la reine ? » (1988) ? | Priscilla Presley | Jessica Lange | Winona Ryder | Kathleen Turner | Isabelle Adjani
Quel rôle joue Priscilla Presley dans « Y a-t-il un flic pour sauver la reine ? » (1988) ? | Jane Spencer | Gaby Delcourt | Françoise Beretton | Ophelia | Lola
Dans quel film Priscilla Presley joue-t-elle Jane Spencer ? | Y a-t-il un flic pour sauver la reine ? | Les Ripoux | Le Flic de Beverly Hills | Les Fugitifs | RoboCop // Sorti en 1988.
Quel acteur joue Ed Hocken dans « Y a-t-il un flic pour sauver la reine ? » (1988) ? | George Kennedy | Leslie Nielsen | John Ashton | Philippe Noiret | Dustin Hoffman
Quel rôle joue George Kennedy dans « Y a-t-il un flic pour sauver la reine ? » (1988) ? | Ed Hocken | Frank Drebin | René Boisrond | Axel Foley | François Pignon
== ave,com 1980 2 À la poursuite du diamant vert
Quel acteur joue Jack Colton dans « À la poursuite du diamant vert » (1984) ? | Michael Douglas | Danny DeVito | Michael J. Fox | André the Giant | Pierre Richard // Aussi dans « Basic Instinct » (1992).
Quel rôle joue Michael Douglas dans « À la poursuite du diamant vert » (1984) ? | Jack Colton | Ralph | François Perrin | Jo Cavalier | Marty McFly
Dans quel film Michael Douglas joue-t-il Jack Colton ? | À la poursuite du diamant vert | Basic Instinct | L'As des as | Retour vers le futur | Crocodile Dundee // Sorti en 1984.
Quel film réunit Michael Douglas et Kathleen Turner ? | À la poursuite du diamant vert | Retour vers le futur | La Chèvre | Princess Bride | Les Goonies // Sorti en 1984.
== ave,com 1980 3 À la poursuite du diamant vert
Quelle actrice joue Joan Wilder dans « À la poursuite du diamant vert » (1984) ? | Kathleen Turner | Linda Kozlowski | Lea Thompson | Robin Wright | Marie-Anne Chazel
Quel rôle joue Kathleen Turner dans « À la poursuite du diamant vert » (1984) ? | Joan Wilder | Lorraine | Sue Charlton | Dana Barrett | L'infirmière Alex
Dans quel film Kathleen Turner joue-t-elle Joan Wilder ? | À la poursuite du diamant vert | Crocodile Dundee | Retour vers le futur | L'As des as | Princess Bride // Sorti en 1984.
Quel acteur joue Ralph dans « À la poursuite du diamant vert » (1984) ? | Danny DeVito | Michael Douglas | Sean Astin | Mandy Patinkin | Jean-Paul Belmondo
Quel rôle joue Danny DeVito dans « À la poursuite du diamant vert » (1984) ? | Ralph | Jack Colton | François Perrin | George McFly | Mikey
== act 1990 1
Quel acteur de Hong Kong fait lui-même ses cascades, comme dans « Rush Hour » ? | Jackie Chan | Jet Li | Bruce Lee | Chow Yun-fat | Sammo Hung
== com 1990 1
De quel trio Alain Chabat faisait-il partie avec Chantal Lauby et Dominique Farrugia ? | Les Nuls | Les Inconnus | Le Splendid | Les Robins des Bois | Les Charlots
Qui complète Les Inconnus avec Didier Bourdon et Bernard Campan, dans « Les Trois Frères » ? | Pascal Légitimus | Alain Chabat | Dany Boon | Élie Semoun | Dieudonné
== fan 1990 2
Quel acteur prête sa voix au Génie d'« Aladdin » de Disney, dans la version américaine de 1992 ? | Robin Williams | Eddie Murphy | Jim Carrey | Tom Hanks | Billy Crystal
== dra 1990 2 American Beauty
Quel acteur joue Lester Burnham dans « American Beauty » (1999) ? | Kevin Spacey | Wes Bentley | Richard Gere | Denzel Washington | Gérard Depardieu // Aussi dans « Usual Suspects » (1995).
Quel rôle joue Kevin Spacey dans « American Beauty » (1999) ? | Lester Burnham | Ricky Fitts | Sam Rothstein | Œil-de-Faucon | L'Inventeur
Dans quel film Kevin Spacey joue-t-il Lester Burnham ? | American Beauty | Seven | Usual Suspects | Thelma et Louise | Forrest Gump // Sorti en 1999.
Quel film réunit Kevin Spacey et Annette Bening ? | American Beauty | Casino | Edward aux mains d'argent | Bodyguard | Coup de foudre à Notting Hill // Sorti en 1999.
== dra 1990 3 American Beauty
Quelle actrice joue Carolyn Burnham dans « American Beauty » (1999) ? | Annette Bening | Mena Suvari | Isabelle Adjani | Julia Roberts | Anne Brochet
Quel rôle joue Annette Bening dans « American Beauty » (1999) ? | Carolyn Burnham | Angela Hayes | Ginger | Rose | Rachel Marron
Dans quel film Annette Bening joue-t-elle Carolyn Burnham ? | American Beauty | La Liste de Schindler | Le Dernier des Mohicans | La Haine | Forrest Gump // Sorti en 1999.
Quelle actrice joue Angela Hayes dans « American Beauty » (1999) ? | Mena Suvari | Annette Bening | Minnie Driver | Sophie Marceau | Lorraine Bracco
Quel rôle joue Mena Suvari dans « American Beauty » (1999) ? | Angela Hayes | Carolyn Burnham | La princesse Isabelle | Jenny | Anna Scott
Quel acteur joue Ricky Fitts dans « American Beauty » (1999) ? | Wes Bentley | Kevin Spacey | Vincent Price | Vincent Cassel | Tom Hanks
Quel rôle joue Wes Bentley dans « American Beauty » (1999) ? | Ricky Fitts | Lester Burnham | Le lieutenant Dan | J.D. | Henry Hill
== sf,act 1990 1 Armageddon
Quel acteur joue Harry Stamper dans « Armageddon » (1998) ? | Bruce Willis | Ben Affleck | Will Smith | Gary Oldman | Sylvester Stallone // Aussi dans « Le Cinquième Élément » (1997).
Quel rôle joue Bruce Willis dans « Armageddon » (1998) ? | Harry Stamper | A.J. Frost | Douglas Quaid | Le président Whitmore | L'agent J
Dans quel film Bruce Willis joue-t-il Harry Stamper ? | Armageddon | Une journée en enfer | Sixième Sens | Le Cinquième Élément | Men in Black // Sorti en 1998.
Quel acteur joue A.J. Frost dans « Armageddon » (1998) ? | Ben Affleck | Bruce Willis | Sylvester Stallone | Gary Oldman | Keanu Reeves // Aussi dans « Will Hunting » (1997).
Quel rôle joue Ben Affleck dans « Armageddon » (1998) ? | A.J. Frost | Harry Stamper | John Spartan | Steven Hiller | L'agent J
Dans quel film Ben Affleck joue-t-il A.J. Frost ? | Armageddon | Gone Girl | Will Hunting | Men in Black | Independence Day // Sorti en 1998.
Quel film réunit Bruce Willis et Ben Affleck ? | Armageddon | Independence Day | Demolition Man | Men in Black | Matrix // Sorti en 1998.
== sf,act 1990 2 Armageddon
Quelle actrice joue Grace Stamper dans « Armageddon » (1998) ? | Liv Tyler | Milla Jovovich | Sandra Bullock | Rachel Ticotin | Linda Fiorentino
Quel rôle joue Liv Tyler dans « Armageddon » (1998) ? | Grace Stamper | Melina | Trinity | Lenina Huxley | Leeloo
== com,ave 1990 1 Astérix et Obélix contre César
Quel acteur joue à la fois dans « Astérix et Obélix contre César » et dans « Cyrano de Bergerac » ? | Gérard Depardieu | Vincent Perez | Jacques Weber | Ludwig Briand | Bill Pullman
== com,ave,fan 1990 1 Astérix et Obélix contre César
Quel acteur joue Astérix dans « Astérix et Obélix contre César » (1999) ? | Christian Clavier | Gérard Depardieu | Roberto Benigni | Jacques Weber | Jim Carrey // Aussi dans « Papy fait de la résistance » (1983).
Quel acteur joue Obélix dans « Astérix et Obélix contre César » (1999) ? | Gérard Depardieu | Christian Clavier | Roberto Benigni | Christopher Lloyd | Brendan Fraser // Aussi dans « L'Odyssée de Pi » (2012).
Quel film réunit Christian Clavier et Gérard Depardieu ? | Astérix et Obélix contre César | Jumanji | Casper | Hook ou la Revanche du capitaine Crochet | Un jour sans fin // Sorti en 1999.
== com,ave,fan 1990 2 Astérix et Obélix contre César
Quel acteur joue Detritus dans « Astérix et Obélix contre César » (1999) ? | Roberto Benigni | Christian Clavier | Gérard Depardieu | Vincent Perez | Bill Pullman
Quel rôle joue Roberto Benigni dans « Astérix et Obélix contre César » (1999) ? | Detritus | Peter Pan | Phil Connors | Alan Parrish | Le docteur Harvey
== com,ave,fan 1990 3 Astérix et Obélix contre César
Quelle actrice joue Falbala dans « Astérix et Obélix contre César » (1999) ? | Laetitia Casta | Anjelica Huston | Marie-Anne Chazel | Christina Ricci | Kirsten Dunst
Quel rôle joue Laetitia Casta dans « Astérix et Obélix contre César » (1999) ? | Falbala | Judy | Kat Harvey | Roxane | Rita
Quel acteur joue Jules César dans « Astérix et Obélix contre César » (1999) ? | Gottfried John | Christian Clavier | Gérard Depardieu | Robin Williams | Jean Reno
== pol 1990 1 Basic Instinct
Quelle actrice joue Catherine Tramell dans « Basic Instinct » (1992) ? | Sharon Stone | Uma Thurman | Christina Ricci | Natalie Portman | Julianne Moore // Aussi dans « Casino » (1995).
Quel rôle joue Sharon Stone dans « Basic Instinct » (1992) ? | Catherine Tramell | Ginger | Mia Wallace | Clarice Starling | Tracy Mills
Dans quel film Sharon Stone joue-t-elle Catherine Tramell ? | Basic Instinct | Total Recall | Casino | Point Break | Les Affranchis // Sorti en 1992.
Quel acteur joue Nick Curran dans « Basic Instinct » (1992) ? | Michael Douglas | Harrison Ford | John Travolta | Anthony Hopkins | Johnny Depp // Aussi dans « À la poursuite du diamant vert » (1984).
Quel rôle joue Michael Douglas dans « Basic Instinct » (1992) ? | Nick Curran | Carl Showalter | James Carter | Vincent Hanna | Walter Sobchak
Dans quel film Michael Douglas joue-t-il Nick Curran ? | Basic Instinct | À la poursuite du diamant vert | Reservoir Dogs | The Big Lebowski | Le Fugitif // Sorti en 1992.
Quel film réunit Sharon Stone et Michael Douglas ? | Basic Instinct | Seven | Fargo | Heat | Reservoir Dogs // Sorti en 1992.
Quelle actrice joue à la fois dans « Basic Instinct » et dans « Casino » ? | Sharon Stone | Uma Thurman | Julianne Moore | Jodie Foster | Lorraine Bracco
== sf,dra 1990 2 Bienvenue à Gattaca
Quel acteur joue Vincent Freeman dans « Bienvenue à Gattaca » (1997) ? | Ethan Hawke | Jude Law | Kurt Russell | Tom Hanks | Will Smith // Aussi dans « Le Cercle des poètes disparus » (1989).
Quel rôle joue Ethan Hawke dans « Bienvenue à Gattaca » (1997) ? | Vincent Freeman | Jerome Morrow | Œil-de-Faucon | Itzhak Stern | Sean Maguire
Dans quel film Ethan Hawke joue-t-il Vincent Freeman ? | Bienvenue à Gattaca | Le Cercle des poètes disparus | Training Day | Total Recall | American Beauty // Sorti en 1997.
Quel acteur joue Jerome Morrow dans « Bienvenue à Gattaca » (1997) ? | Jude Law | Ethan Hawke | Sylvester Stallone | Vincent Cassel | Gary Oldman // Aussi dans « Sherlock Holmes » (2009).
Quel rôle joue Jude Law dans « Bienvenue à Gattaca » (1997) ? | Jerome Morrow | Vincent Freeman | Sam Wheat | Jack Dawson | Frank Farmer
Dans quel film Jude Law joue-t-il Jerome Morrow ? | Bienvenue à Gattaca | Sherlock Holmes | Independence Day | Stargate, la porte des étoiles | Titanic // Sorti en 1997.
Quel film réunit Ethan Hawke et Jude Law ? | Bienvenue à Gattaca | Les Affranchis | Casino | Star Wars, épisode I : La Menace fantôme | Terminator 2 : Le Jugement dernier // Sorti en 1997.
== sf,dra 1990 3 Bienvenue à Gattaca
Quelle actrice joue Irene Cassini dans « Bienvenue à Gattaca » (1997) ? | Uma Thurman | Linda Fiorentino | Madeleine Stowe | Sharon Stone | Liv Tyler // Aussi dans « Kill Bill : Volume 1 » (2003).
Quel rôle joue Uma Thurman dans « Bienvenue à Gattaca » (1997) ? | Irene Cassini | Leeloo | Grace Stamper | Roxane | Jenny
== act 1990 1 Bodyguard
Quel acteur joue à la fois dans « Bodyguard » et dans « Robin des Bois, prince des voleurs » ? | Kevin Costner | Alan Rickman | Morgan Freeman | Patrick McGoohan | Keanu Reeves
== dra,act 1990 1 Bodyguard
Quel acteur joue Frank Farmer dans « Bodyguard » (1992) ? | Kevin Costner | Mel Gibson | Ray Liotta | Daniel Day-Lewis | Quentin Tarantino // Aussi dans « Robin des Bois, prince des voleurs » (1991).
Quel rôle joue Kevin Costner dans « Bodyguard » (1992) ? | Frank Farmer | Le roi Édouard Ier | James Bond | Vince Larkin | Ethan Hunt
Dans quel film Kevin Costner joue-t-il Frank Farmer ? | Bodyguard | Les Incorruptibles | Robin des Bois, prince des voleurs | Braveheart | Mission : Impossible // Sorti en 1992.
Quel film réunit Kevin Costner et Whitney Houston ? | Bodyguard | Braveheart | Le Masque de Zorro | Matrix | Point Break // Sorti en 1992.
== dra,act 1990 2 Bodyguard
Quelle actrice joue Rachel Marron dans « Bodyguard » (1992) ? | Whitney Houston | Sophie Marceau | Rachel Ticotin | Sandra Bullock | Milla Jovovich
Quel rôle joue Whitney Houston dans « Bodyguard » (1992) ? | Rachel Marron | La princesse Isabelle | Claire Phelps | Rose | Dressée avec le poing
Dans quel film Whitney Houston joue-t-elle Rachel Marron ? | Bodyguard | Braveheart | Le Fugitif | True Lies | Bienvenue à Gattaca // Sorti en 1992.
== ave,act,dra 1990 1 Braveheart
Quel acteur joue William Wallace dans « Braveheart » (1995) ? | Mel Gibson | Patrick McGoohan | Kevin Costner | Antonio Banderas | Brendan Fraser // Aussi dans « L'Arme fatale » (1987).
Quel rôle joue Mel Gibson dans « Braveheart » (1995) ? | William Wallace | Le roi Édouard Ier | Don Diego de la Vega | Rick O'Connell | Œil-de-Faucon
Dans quel film Mel Gibson joue-t-il William Wallace ? | Braveheart | Mad Max : Au-delà du dôme du tonnerre | Mad Max | Bodyguard | Robin des Bois, prince des voleurs // Sorti en 1995.
Quelle actrice joue la princesse Isabelle dans « Braveheart » (1995) ? | Sophie Marceau | Catherine McCormack | Mary McDonnell | Catherine Zeta-Jones | Rachel Weisz // Aussi dans « La Boum » (1980).
Quel rôle joue Sophie Marceau dans « Braveheart » (1995) ? | La princesse Isabelle | Murron | Cora Munro | Evelyn | Roxane
Dans quel film Sophie Marceau joue-t-elle la princesse Isabelle ? | Braveheart | La Boum | La Momie | Le Masque de Zorro | Cyrano de Bergerac // Sorti en 1995.
Quel film réunit Mel Gibson et Sophie Marceau ? | Braveheart | La Momie | Robin des Bois, prince des voleurs | Danse avec les loups | Le Masque de Zorro // Sorti en 1995.
== ave,act,dra 1990 2 Braveheart
Quel acteur joue le roi Édouard Ier dans « Braveheart » (1995) ? | Patrick McGoohan | Mel Gibson | Kevin Costner | Brendan Fraser | Gérard Depardieu
Quel rôle joue Patrick McGoohan dans « Braveheart » (1995) ? | Le roi Édouard Ier | William Wallace | Alejandro Murrieta | Œil-de-Faucon | Imhotep
== ave,act,dra 1990 3 Braveheart
Quelle actrice joue Murron dans « Braveheart » (1995) ? | Catherine McCormack | Sophie Marceau | Madeleine Stowe | Rachel Weisz | Mary Elizabeth Mastrantonio
Quel rôle joue Catherine McCormack dans « Braveheart » (1995) ? | Murron | La princesse Isabelle | Rachel Marron | Elena | Marianne
== hor 1990 3 Candyman
Quel acteur joue Candyman dans « Candyman » (1992) ? | Tony Todd | Scott Glenn | Freddie Prinze Jr. | George Clooney | James Caan
Quelle actrice joue Helen Lyle dans « Candyman » (1992) ? | Virginia Madsen | Kirsten Dunst | Toni Collette | Jennifer Love Hewitt | Jodie Foster
Quel rôle joue Virginia Madsen dans « Candyman » (1992) ? | Helen Lyle | Mina | Gale Weathers | Santanico Pandemonium | Katrina Van Tassel
Dans quel film Virginia Madsen joue-t-elle Helen Lyle ? | Candyman | Sixième Sens | Dracula | Souviens-toi... l'été dernier | Scream // Sorti en 1992.
Quel film réunit Tony Todd et Virginia Madsen ? | Candyman | Sleepy Hollow | Dracula | Scream | Le Silence des agneaux // Sorti en 1992.
== pol,dra 1990 1 Casino
Quel acteur joue Sam Rothstein dans « Casino » (1995) ? | Robert De Niro | Joe Pesci | Ray Liotta | John Travolta | Michael Douglas // Aussi dans « Les Incorruptibles » (1987).
Quel rôle joue Robert De Niro dans « Casino » (1995) ? | Sam Rothstein | Nicky Santoro | Jimmy Conway | Joe Miller | Henri de Navarre
Dans quel film Robert De Niro joue-t-il Sam Rothstein ? | Casino | Le Parrain 2 | Il était une fois en Amérique | Les Affranchis | Le Silence des agneaux // Sorti en 1995.
Quelle actrice joue Ginger dans « Casino » (1995) ? | Sharon Stone | Lorraine Bracco | Natalie Portman | Dianne Wiest | Anne Brochet // Aussi dans « Basic Instinct » (1992).
Quel rôle joue Sharon Stone dans « Casino » (1995) ? | Ginger | Karen Hill | Oda Mae Brown | Carolyn Burnham | Rachel Marron
Dans quel film Sharon Stone joue-t-elle Ginger ? | Casino | Total Recall | Basic Instinct | Les Affranchis | Fargo // Sorti en 1995.
Quel film réunit Robert De Niro et Sharon Stone ? | Casino | Usual Suspects | Volte-face | Le Fugitif | American Beauty // Sorti en 1995.
== pol,dra 1990 2 Casino
Quel acteur joue Nicky Santoro dans « Casino » (1995) ? | Joe Pesci | Robert De Niro | Ray Liotta | Keanu Reeves | John Travolta // Aussi dans « Les Affranchis » (1990).
Quel rôle joue Joe Pesci dans « Casino » (1995) ? | Nicky Santoro | Sam Rothstein | Tommy DeVito | Bodhi | Andrew Beckett
== fan 1990 2 Casper
Quelle actrice joue à la fois dans « Casper » et dans « Sleepy Hollow » ? | Christina Ricci | Marie-Anne Chazel | Anjelica Huston | Lauren Holly | Demi Moore
== fan,com 1990 2 Casper
Quelle actrice joue Kat Harvey dans « Casper » (1995) ? | Christina Ricci | Laetitia Casta | Valérie Lemercier | Cameron Diaz | Frances McDormand // Aussi dans « Sleepy Hollow » (1999).
Quel rôle joue Christina Ricci dans « Casper » (1995) ? | Kat Harvey | Béatrice de Montmirail | Morticia | Laurel Weaver | La fée Clochette
Dans quel film Christina Ricci joue-t-elle Kat Harvey ? | Casper | Sleepy Hollow | La Famille Addams | Astérix et Obélix contre César | Un jour sans fin // Sorti en 1995.
Quel acteur joue le docteur Harvey dans « Casper » (1995) ? | Bill Pullman | Raúl Juliá | Christian Clavier | Jim Carrey | Gérard Depardieu // Aussi dans « Independence Day » (1996).
Quel rôle joue Bill Pullman dans « Casper » (1995) ? | Le docteur Harvey | Dorian Tyrell | Oncle Fétide | Stu | Van Helsing
Dans quel film Bill Pullman joue-t-il le docteur Harvey ? | Casper | Independence Day | Les Visiteurs | Astérix et Obélix contre César | The Mask // Sorti en 1995.
Quel film réunit Christina Ricci et Bill Pullman ? | Casper | Les Visiteurs | Astérix et Obélix contre César | The Mask | Un jour sans fin // Sorti en 1995.
== com,dra 1990 1 Coup de foudre à Notting Hill
Quel acteur joue William Thacker dans « Coup de foudre à Notting Hill » (1999) ? | Hugh Grant | Rhys Ifans | Gérard Depardieu | Peter Greene | Brad Pitt // Aussi dans « Le Journal de Bridget Jones » (2001).
Quel rôle joue Hugh Grant dans « Coup de foudre à Notting Hill » (1999) ? | William Thacker | Spike | Edward Lewis | Christian de Neuvillette | Daniel Hillard
Dans quel film Hugh Grant joue-t-il William Thacker ? | Coup de foudre à Notting Hill | Donjons & Dragons : L'Honneur des voleurs | Quatre mariages et un enterrement | Forrest Gump | Cyrano de Bergerac // Sorti en 1999.
Quelle actrice joue Anna Scott dans « Coup de foudre à Notting Hill » (1999) ? | Julia Roberts | Andie MacDowell | Miou-Miou | Mary McDonnell | Frances McDormand // Aussi dans « Hook ou la Revanche du capitaine Crochet » (1991).
Quel rôle joue Julia Roberts dans « Coup de foudre à Notting Hill » (1999) ? | Anna Scott | Roxane | Jenny | Odile Deray | Morticia
Dans quel film Julia Roberts joue-t-elle Anna Scott ? | Coup de foudre à Notting Hill | Hook ou la Revanche du capitaine Crochet | Pretty Woman | Cyrano de Bergerac | Quatre mariages et un enterrement // Sorti en 1999.
Quel film réunit Hugh Grant et Julia Roberts ? | Coup de foudre à Notting Hill | Cyrano de Bergerac | Forrest Gump | Maman, j'ai raté l'avion ! | Braveheart // Sorti en 1999.
Quel acteur joue à la fois dans « Coup de foudre à Notting Hill » et dans « Quatre mariages et un enterrement » ? | Hugh Grant | Rhys Ifans | Gérard Depardieu | Robert De Niro | Ethan Hawke
== com,dra 1990 2 Coup de foudre à Notting Hill
Quel acteur joue Spike dans « Coup de foudre à Notting Hill » (1999) ? | Rhys Ifans | Hugh Grant | Jacques Weber | Tim Robbins | Matt Damon
Quel rôle joue Rhys Ifans dans « Coup de foudre à Notting Hill » (1999) ? | Spike | William Thacker | Le lieutenant Dan | Edward Lewis | Charles
== dra,ave,com 1990 1 Cyrano de Bergerac
Quel acteur joue Cyrano dans « Cyrano de Bergerac » (1990) ? | Gérard Depardieu | Vincent Perez | Jacques Weber | Patrick McGoohan | Thierry Lhermitte // Aussi dans « Astérix et Obélix contre César » (1999).
Quel film réunit Gérard Depardieu et Anne Brochet ? | Cyrano de Bergerac | Pretty Woman | Forrest Gump | Coup de foudre à Notting Hill | Danse avec les loups // Sorti en 1990.
== dra,ave,com 1990 2 Cyrano de Bergerac
Quelle actrice joue Roxane dans « Cyrano de Bergerac » (1990) ? | Anne Brochet | Andie MacDowell | Mary McDonnell | Robin Wright | Laetitia Casta
Quel rôle joue Anne Brochet dans « Cyrano de Bergerac » (1990) ? | Roxane | Jenny | Anna Scott | Carrie | Cora Munro
Dans quel film Anne Brochet joue-t-elle Roxane ? | Cyrano de Bergerac | Pretty Woman | Forrest Gump | Astérix et Obélix contre César | Un Indien dans la ville // Sorti en 1990.
Quel acteur joue Christian de Neuvillette dans « Cyrano de Bergerac » (1990) ? | Vincent Perez | Gérard Depardieu | Jacques Weber | Ludwig Briand | Richard Gere // Aussi dans « La Reine Margot » (1994).
Quel rôle joue Vincent Perez dans « Cyrano de Bergerac » (1990) ? | Christian de Neuvillette | Le comte de Guiche | Stéphane | Charles | Edward Lewis
== dra 1990 3 Cyrano de Bergerac
Quel acteur joue à la fois dans « Cyrano de Bergerac » et dans « La Reine Margot » ? | Vincent Perez | Daniel Auteuil | Jacques Weber | Hugh Grant | Christian Clavier
== dra,ave,com 1990 3 Cyrano de Bergerac
Quel acteur joue le comte de Guiche dans « Cyrano de Bergerac » (1990) ? | Jacques Weber | Gérard Depardieu | Vincent Perez | Kevin Costner | Thierry Lhermitte
Quel rôle joue Jacques Weber dans « Cyrano de Bergerac » (1990) ? | Le comte de Guiche | Christian de Neuvillette | Charles | Œil-de-Faucon | John Dunbar
== ave,dra 1990 1 Danse avec les loups
Quel acteur joue John Dunbar dans « Danse avec les loups » (1990) ? | Kevin Costner | Graham Greene | Mel Gibson | Gérard Depardieu | Patrick Swayze // Aussi dans « Les Incorruptibles » (1987).
Quel rôle joue Kevin Costner dans « Danse avec les loups » (1990) ? | John Dunbar | Oiseau bondissant | Magua | William Wallace | Christian de Neuvillette
Dans quel film Kevin Costner joue-t-il John Dunbar ? | Danse avec les loups | Bodyguard | Robin des Bois, prince des voleurs | Le Dernier des Mohicans | Cyrano de Bergerac // Sorti en 1990.
Quel film réunit Kevin Costner et Mary McDonnell ? | Danse avec les loups | Cyrano de Bergerac | Le Dernier des Mohicans | Braveheart | Pretty Woman // Sorti en 1990.
== ave,dra 1990 2 Danse avec les loups
Quelle actrice joue Dressée avec le poing dans « Danse avec les loups » (1990) ? | Mary McDonnell | Madeleine Stowe | Anne Brochet | Sophie Marceau | Sally Field
Quel rôle joue Mary McDonnell dans « Danse avec les loups » (1990) ? | Dressée avec le poing | Roxane | La princesse Isabelle | Skylar | Padmé Amidala
Dans quel film Mary McDonnell joue-t-elle Dressée avec le poing ? | Danse avec les loups | Braveheart | Cyrano de Bergerac | Le Dernier des Mohicans | Les Évadés // Sorti en 1990.
Quel acteur joue Oiseau bondissant dans « Danse avec les loups » (1990) ? | Graham Greene | Kevin Costner | Daniel Day-Lewis | Gérard Depardieu | Mel Gibson
Quel rôle joue Graham Greene dans « Danse avec les loups » (1990) ? | Oiseau bondissant | John Dunbar | William Wallace | Œil-de-Faucon | Christian de Neuvillette
== act,sf 1990 2 Demolition Man
Quel acteur joue John Spartan dans « Demolition Man » (1993) ? | Sylvester Stallone | Wesley Snipes | Will Smith | Hugo Weaving | Arnold Schwarzenegger // Aussi dans « Rocky » (1976).
Quel rôle joue Sylvester Stallone dans « Demolition Man » (1993) ? | John Spartan | Simon Phoenix | Korben Dallas | Harry Stamper | Douglas Quaid
Dans quel film Sylvester Stallone joue-t-il John Spartan ? | Demolition Man | Expendables : Unité spéciale | Rocky | Matrix | Total Recall // Sorti en 1993.
Quel film réunit Sylvester Stallone et Wesley Snipes ? | Demolition Man | Independence Day | Matrix | Terminator 2 : Le Jugement dernier | Armageddon // Sorti en 1993.
== act,sf 1990 3 Demolition Man
Quel acteur joue Simon Phoenix dans « Demolition Man » (1993) ? | Wesley Snipes | Sylvester Stallone | Will Smith | Bruce Willis | Tommy Lee Jones
Quel rôle joue Wesley Snipes dans « Demolition Man » (1993) ? | Simon Phoenix | John Spartan | Harry Stamper | L'agent J | David Levinson
Dans quel film Wesley Snipes joue-t-il Simon Phoenix ? | Demolition Man | Total Recall | Le Cinquième Élément | Matrix | Men in Black // Sorti en 1993.
Quelle actrice joue Lenina Huxley dans « Demolition Man » (1993) ? | Sandra Bullock | Linda Fiorentino | Sharon Stone | Liv Tyler | Lori Petty // Aussi dans « Le Secret de la cité perdue » (2022).
Quel rôle joue Sandra Bullock dans « Demolition Man » (1993) ? | Lenina Huxley | Trinity | Sarah Connor | La princesse Isabelle | Marianne
== hor,fan 1990 1 Dracula
Quel acteur joue le comte Dracula dans « Dracula » (1992) ? | Gary Oldman | Anthony Hopkins | Keanu Reeves | Johnny Depp | Tom Cruise // Aussi dans « Léon » (1994).
Quelle actrice joue Mina dans « Dracula » (1992) ? | Winona Ryder | Christina Ricci | Kirsten Dunst | Kathy Bates | Dianne Wiest // Aussi dans « Edward aux mains d'argent » (1990).
Quel rôle joue Winona Ryder dans « Dracula » (1992) ? | Mina | Katrina Van Tassel | Falbala | Tina Carlyle | Sarah Whittle
Dans quel film Winona Ryder joue-t-elle Mina ? | Dracula | Beetlejuice Beetlejuice | Beetlejuice | Sixième Sens | Entretien avec un vampire // Sorti en 1992.
Quel film réunit Gary Oldman et Winona Ryder ? | Dracula | Sixième Sens | Sleepy Hollow | La Famille Addams | Les Visiteurs // Sorti en 1992.
== hor,fan 1990 2 Dracula
Quel acteur joue Van Helsing dans « Dracula » (1992) ? | Anthony Hopkins | Gary Oldman | Keanu Reeves | Tom Cruise | Christopher Walken // Aussi dans « Le Masque de Zorro » (1998).
Quel rôle joue Anthony Hopkins dans « Dracula » (1992) ? | Van Helsing | Jonathan Harker | Ichabod Crane | Malcolm Crowe | Daniel Malloy
Quel acteur joue Jonathan Harker dans « Dracula » (1992) ? | Keanu Reeves | Gary Oldman | Anthony Hopkins | Tom Cruise | Haley Joel Osment // Aussi dans « Speed » (1994).
Quel rôle joue Keanu Reeves dans « Dracula » (1992) ? | Jonathan Harker | Van Helsing | Le Cavalier sans tête | Cole Sear | Lestat
== com 1990 1 Dumb and Dumber
Quel acteur joue Lloyd Christmas dans « Dumb and Dumber » (1994) ? | Jim Carrey | Jeff Daniels | Richard Gere | Jackie Chan | Bill Murray // Aussi dans « Eternal Sunshine of the Spotless Mind » (2004).
Quel rôle joue Jim Carrey dans « Dumb and Dumber » (1994) ? | Lloyd Christmas | Harry Dunne | Mimi-Siku | Daniel | Harry Tasker
Dans quel film Jim Carrey joue-t-il Lloyd Christmas ? | Dumb and Dumber | The Mask | Bruce tout-puissant | Rush Hour | Fargo // Sorti en 1994.
Quel film réunit Jim Carrey et Jeff Daniels ? | Dumb and Dumber | Maman, j'ai raté l'avion ! | Cyrano de Bergerac | Madame Doubtfire | Sister Act // Sorti en 1994.
== com 1990 2 Dumb and Dumber
Quel acteur joue Harry Dunne dans « Dumb and Dumber » (1994) ? | Jeff Daniels | Jim Carrey | Bill Pullman | Robin Williams | Jacques Villeret
Quel rôle joue Jeff Daniels dans « Dumb and Dumber » (1994) ? | Harry Dunne | Lloyd Christmas | Jacquouille la Fripouille | Le commissaire Bialès | Charles
Dans quel film Jeff Daniels joue-t-il Harry Dunne ? | Dumb and Dumber | Rush Hour | Maman, j'ai raté l'avion ! | Forrest Gump | La Famille Addams // Sorti en 1994.
Quelle actrice joue Mary Swanson dans « Dumb and Dumber » (1994) ? | Lauren Holly | Andie MacDowell | Julia Roberts | Cameron Diaz | Robin Wright
Quel rôle joue Lauren Holly dans « Dumb and Dumber » (1994) ? | Mary Swanson | Marlène Sasseur | Laurel Weaver | La mère supérieure | Marge Gunderson
== fan 1990 1 Edward aux mains d'argent
Quelle actrice joue à la fois dans « Edward aux mains d'argent » et dans « Dracula » ? | Winona Ryder | Dianne Wiest | Whoopi Goldberg | Robin Wright | Julia Roberts
Quel acteur joue à la fois dans « Edward aux mains d'argent » et dans « Sleepy Hollow » ? | Johnny Depp | Vincent Price | Christopher Walken | David Morse | Daniel Day-Lewis
{Ciseaux}{Main}Quel acteur a des ciseaux à la place des mains ? | Johnny Depp | Keanu Reeves | Brad Pitt | Tom Cruise | Ethan Hawke // « Edward aux mains d'argent ».
== fan,dra 1990 1 Edward aux mains d'argent
Quel acteur joue Edward dans « Edward aux mains d'argent » (1990) ? | Johnny Depp | Vincent Price | Patrick Swayze | Tom Hanks | Daniel Auteuil // Aussi dans « Alice au pays des merveilles » (2010).
Quelle actrice joue Kim dans « Edward aux mains d'argent » (1990) ? | Winona Ryder | Dianne Wiest | Valérie Lemercier | Anjelica Huston | Mary McDonnell // Aussi dans « Beetlejuice » (1988).
Quel rôle joue Winona Ryder dans « Edward aux mains d'argent » (1990) ? | Kim | Peg | Molly | Carolyn Burnham | Rita
Dans quel film Winona Ryder joue-t-elle Kim ? | Edward aux mains d'argent | Beetlejuice Beetlejuice | Dracula | Ghost | La Ligne verte // Sorti en 1990.
Quel film réunit Johnny Depp et Winona Ryder ? | Edward aux mains d'argent | Ghost | La Ligne verte | Jumanji | Bodyguard // Sorti en 1990.
== fan,dra 1990 2 Edward aux mains d'argent
Quelle actrice joue Peg dans « Edward aux mains d'argent » (1990) ? | Dianne Wiest | Winona Ryder | Rachel Weisz | Valérie Lemercier | Kirsten Dunst
Quel rôle joue Dianne Wiest dans « Edward aux mains d'argent » (1990) ? | Peg | Kim | Molly | Rachel Marron | Morticia
== fan,dra 1990 3 Edward aux mains d'argent
Quel acteur joue l'Inventeur dans « Edward aux mains d'argent » (1990) ? | Vincent Price | Johnny Depp | Patrick Swayze | Tom Hanks | Christian Clavier
Quel rôle joue Vincent Price dans « Edward aux mains d'argent » (1990) ? | L'Inventeur | John Caffey | Sam Wheat | Gomez | Charles
== hor 1990 1 Entretien avec un vampire
Quel acteur joue à la fois dans « Entretien avec un vampire » et dans « Seven » ? | Brad Pitt | Tom Cruise | Kevin Spacey | Gary Oldman | Haley Joel Osment
== hor,fan 1990 1 Entretien avec un vampire
Quel acteur joue Lestat dans « Entretien avec un vampire » (1994) ? | Tom Cruise | Brad Pitt | Antonio Banderas | Johnny Depp | Bruce Willis // Aussi dans « Legend » (1985).
Quel rôle joue Tom Cruise dans « Entretien avec un vampire » (1994) ? | Lestat | Louis | Armand | Jonathan Harker | Phil Connors
Dans quel film Tom Cruise joue-t-il Lestat ? | Entretien avec un vampire | Legend | La Guerre des mondes | Dracula | Sixième Sens // Sorti en 1994.
Quel acteur joue Louis dans « Entretien avec un vampire » (1994) ? | Brad Pitt | Tom Cruise | Antonio Banderas | Bruce Willis | Tom Hanks // Aussi dans « L'Étrange Histoire de Benjamin Button » (2008).
Quel rôle joue Brad Pitt dans « Entretien avec un vampire » (1994) ? | Louis | Lestat | Armand | Ichabod Crane | Malcolm Crowe
Dans quel film Brad Pitt joue-t-il Louis ? | Entretien avec un vampire | L'Armée des douze singes | Thelma et Louise | Dracula | Sixième Sens // Sorti en 1994.
Quel film réunit Tom Cruise et Brad Pitt ? | Entretien avec un vampire | Sixième Sens | Dracula | Sleepy Hollow | Misery // Sorti en 1994.
== hor,fan 1990 2 Entretien avec un vampire
Quelle actrice joue Claudia dans « Entretien avec un vampire » (1994) ? | Kirsten Dunst | Neve Campbell | Whoopi Goldberg | Virginia Madsen | Christina Ricci // Aussi dans « Jumanji » (1995).
Quel rôle joue Kirsten Dunst dans « Entretien avec un vampire » (1994) ? | Claudia | Mina | Lynn Sear | Ginette | Kim
Quel acteur joue Armand dans « Entretien avec un vampire » (1994) ? | Antonio Banderas | Tom Cruise | Brad Pitt | Gary Oldman | Bruce Willis // Aussi dans « Philadelphia » (1993).
Quel rôle joue Antonio Banderas dans « Entretien avec un vampire » (1994) ? | Armand | Lestat | Louis | Ichabod Crane | Malcolm Crowe
Quel acteur joue Daniel Malloy dans « Entretien avec un vampire » (1994) ? | Christian Slater | Tom Cruise | Brad Pitt | Johnny Depp | Gary Oldman // Aussi dans « Le Nom de la rose » (1986).
== pol,com 1990 2 Fargo
Quelle actrice joue Marge Gunderson dans « Fargo » (1996) ? | Frances McDormand | Lori Petty | Natalie Portman | Laetitia Casta | Lauren Holly
Quel rôle joue Frances McDormand dans « Fargo » (1996) ? | Marge Gunderson | Mathilda | Mary Swanson | Béatrice de Montmirail | Patricia
Dans quel film Frances McDormand joue-t-elle Marge Gunderson ? | Fargo | The Big Lebowski | Rush Hour | Forrest Gump | Taxi // Sorti en 1996.
Quel film réunit Frances McDormand et William H. Macy ? | Fargo | Rush Hour | The Big Lebowski | Le Fugitif | Les Affranchis // Sorti en 1996.
== pol,com 1990 3 Fargo
Quel acteur joue Jerry Lundegaard dans « Fargo » (1996) ? | William H. Macy | Steve Buscemi | Jackie Chan | Jeff Bridges | Al Pacino
Quel rôle joue William H. Macy dans « Fargo » (1996) ? | Jerry Lundegaard | Carl Showalter | Jesus Quintana | L'inspecteur Lee | Bodhi
Dans quel film William H. Macy joue-t-il Jerry Lundegaard ? | Fargo | The Big Lebowski | Rush Hour | Dumb and Dumber | Pretty Woman // Sorti en 1996.
Quel acteur joue Carl Showalter dans « Fargo » (1996) ? | Steve Buscemi | William H. Macy | John Turturro | Rhys Ifans | Al Pacino // Aussi dans « Les Ailes de l'enfer » (1997).
Quel rôle joue Steve Buscemi dans « Fargo » (1996) ? | Carl Showalter | Jerry Lundegaard | James Carter | Le Duc | Sam Rothstein
== dra 1990 1 Forrest Gump
Quel acteur joue à la fois dans « Forrest Gump » et dans « Philadelphia » ? | Tom Hanks | Antonio Banderas | Denzel Washington | Richard Gere | Hugh Grant
{Plume}{Chaussure de course}Quel acteur court à travers l'Amérique dans ce film de 1994 ? | Tom Hanks | Robin Williams | Kevin Costner | Tom Cruise | Jim Carrey // « Forrest Gump » lui a valu son deuxième Oscar d'affilée.
== dra,com 1990 1 Forrest Gump
Quel acteur joue Forrest Gump dans « Forrest Gump » (1994) ? | Tom Hanks | Gary Sinise | Hugh Grant | Gérard Depardieu | Ben Stiller // Aussi dans « Elvis » (2022).
Quelle actrice joue Jenny dans « Forrest Gump » (1994) ? | Robin Wright | Sally Field | Julia Roberts | Andie MacDowell | Catherine McCormack // Aussi dans « Princess Bride » (1987).
Quel rôle joue Robin Wright dans « Forrest Gump » (1994) ? | Jenny | Vivian Ward | Roxane | Carrie | Carolyn Burnham
Dans quel film Robin Wright joue-t-elle Jenny ? | Forrest Gump | Wonder Woman | Princess Bride | Coup de foudre à Notting Hill | Quatre mariages et un enterrement // Sorti en 1994.
Quel film réunit Tom Hanks et Robin Wright ? | Forrest Gump | Cyrano de Bergerac | Coup de foudre à Notting Hill | Pretty Woman | Quatre mariages et un enterrement // Sorti en 1994.
== dra,com 1990 2 Forrest Gump
Quel acteur joue le lieutenant Dan dans « Forrest Gump » (1994) ? | Gary Sinise | Tom Hanks | Hugh Grant | Vincent Perez | Richard Gere
Quel rôle joue Gary Sinise dans « Forrest Gump » (1994) ? | Le lieutenant Dan | Edward Lewis | Charles | William Thacker | Christian de Neuvillette
Quelle actrice joue Mme Gump dans « Forrest Gump » (1994) ? | Sally Field | Robin Wright | Julia Roberts | Anne Brochet | Anjelica Huston // Aussi dans « Madame Doubtfire » (1993).
== fan,dra 1990 1 Ghost
Quel acteur joue Sam Wheat dans « Ghost » (1990) ? | Patrick Swayze | Michael Clarke Duncan | Vincent Price | Robert De Niro | Kevin Costner // Aussi dans « Dirty Dancing » (1987).
Quel rôle joue Patrick Swayze dans « Ghost » (1990) ? | Sam Wheat | L'Inventeur | Paul Edgecomb | Ichabod Crane | Vinz
Dans quel film Patrick Swayze joue-t-il Sam Wheat ? | Ghost | Point Break | Dirty Dancing | La Ligne verte | Edward aux mains d'argent // Sorti en 1990.
Quelle actrice joue Molly dans « Ghost » (1990) ? | Demi Moore | Whoopi Goldberg | Winona Ryder | Lorraine Bracco | Kate Winslet // Aussi dans « The Substance » (2024).
Quel rôle joue Demi Moore dans « Ghost » (1990) ? | Molly | Oda Mae Brown | Kim | Vivian Ward | Rose
Dans quel film Demi Moore joue-t-elle Molly ? | Ghost | The Substance | Edward aux mains d'argent | La Ligne verte | La Liste de Schindler // Sorti en 1990.
Quel film réunit Patrick Swayze et Demi Moore ? | Ghost | La Ligne verte | Edward aux mains d'argent | La Haine | Forrest Gump // Sorti en 1990.
== fan,dra 1990 2 Ghost
Quelle actrice joue Oda Mae Brown dans « Ghost » (1990) ? | Whoopi Goldberg | Demi Moore | Dianne Wiest | Cameron Diaz | Catherine McCormack // Aussi dans « Sister Act » (1992).
Quel rôle joue Whoopi Goldberg dans « Ghost » (1990) ? | Oda Mae Brown | Molly | Peg | Claudia | Carrie
== act 1990 1 GoldenEye
Quel acteur joue James Bond dans « GoldenEye » (1995) ? | Pierce Brosnan | Sean Bean | Gary Oldman | Bruce Willis | Jean Reno // Aussi dans « Madame Doubtfire » (1993).
Quel rôle joue Pierce Brosnan dans « GoldenEye » (1995) ? | James Bond | Alec Trevelyan | Ethan Hunt | Samuel Gerard | Vincent Hanna
Dans quel film Pierce Brosnan joue-t-il James Bond ? | GoldenEye | Madame Doubtfire | Le Masque de Zorro | Point Break | Independence Day // Sorti en 1995.
Quel acteur joue Alec Trevelyan dans « GoldenEye » (1995) ? | Sean Bean | Pierce Brosnan | Mel Gibson | Sean Connery | Bruce Willis // Aussi dans « Benjamin Gates et le Trésor des Templiers » (2004).
Quel rôle joue Sean Bean dans « GoldenEye » (1995) ? | Alec Trevelyan | James Bond | Sean Archer | William Wallace | John Spartan
Dans quel film Sean Bean joue-t-il Alec Trevelyan ? | GoldenEye | Troie | Benjamin Gates et le Trésor des Templiers | Le Fugitif | Rock // Sorti en 1995.
Quel film réunit Pierce Brosnan et Sean Bean ? | GoldenEye | Mission : Impossible | Speed | Demolition Man | Rush Hour // Sorti en 1995.
== act 1990 2 GoldenEye
Quelle actrice joue Xenia Onatopp dans « GoldenEye » (1995) ? | Famke Janssen | Izabella Scorupco | Catherine Zeta-Jones | Sharon Stone | Whitney Houston // Aussi dans « X-Men » (2000).
Quel rôle joue Famke Janssen dans « GoldenEye » (1995) ? | Xenia Onatopp | Natalya Simonova | Marianne | Lilly | Rachel Marron
== act 1990 3 GoldenEye
Quelle actrice joue Natalya Simonova dans « GoldenEye » (1995) ? | Izabella Scorupco | Famke Janssen | Sandra Bullock | Marion Cotillard | Lori Petty
Quel rôle joue Izabella Scorupco dans « GoldenEye » (1995) ? | Natalya Simonova | Xenia Onatopp | La princesse Isabelle | Petra | Lori
== pol 1990 1 Heat
Quel acteur joue à la fois dans « Heat » et dans « Casino » ? | Robert De Niro | Al Pacino | Val Kilmer | Jackie Chan | John Travolta
== pol,act 1990 1 Heat
Quel acteur joue Vincent Hanna dans « Heat » (1995) ? | Al Pacino | Robert De Niro | Val Kilmer | Harrison Ford | Jackie Chan // Aussi dans « Un après-midi de chien » (1975).
Quel rôle joue Al Pacino dans « Heat » (1995) ? | Vincent Hanna | Neil McCauley | Chris Shiherlis | Tony | Richard Kimble
Dans quel film Al Pacino joue-t-il Vincent Hanna ? | Heat | Le Parrain | Le Parrain 2 | Léon | Le Fugitif // Sorti en 1995.
Quel acteur joue Neil McCauley dans « Heat » (1995) ? | Robert De Niro | Al Pacino | Val Kilmer | Nicolas Cage | Jackie Chan // Aussi dans « Killers of the Flower Moon » (2023).
Quel rôle joue Robert De Niro dans « Heat » (1995) ? | Neil McCauley | Vincent Hanna | Chris Shiherlis | Samuel Gerard | Norman Stansfield
Dans quel film Robert De Niro joue-t-il Neil McCauley ? | Heat | Casino | Killers of the Flower Moon | Léon | Rush Hour // Sorti en 1995.
Quel film réunit Al Pacino et Robert De Niro ? | Heat | Le Fugitif | Rush Hour | Point Break | Léon // Sorti en 1995.
== pol,act 1990 2 Heat
Quel acteur joue Chris Shiherlis dans « Heat » (1995) ? | Val Kilmer | Al Pacino | Robert De Niro | Keanu Reeves | John Travolta // Aussi dans « Top Gun » (1986).
Quel rôle joue Val Kilmer dans « Heat » (1995) ? | Chris Shiherlis | Vincent Hanna | Neil McCauley | Castor Troy | Tony
== ave,fan 1990 1 Hook ou la Revanche du capitaine Crochet
{Hameçon}{Crocodile}Quel acteur joue le célèbre capitaine pirate dans ce film de 1991 ? | Dustin Hoffman | Robin Williams | Bob Hoskins | Jack Nicholson | Gene Hackman // « Hook » : il joue le capitaine Crochet.
== fan,ave 1990 1 Hook ou la Revanche du capitaine Crochet
Quel acteur joue Peter Pan dans « Hook ou la Revanche du capitaine Crochet » (1991) ? | Robin Williams | Dustin Hoffman | Bob Hoskins | Gottfried John | Brendan Fraser // Aussi dans « Will Hunting » (1997).
Quel rôle joue Robin Williams dans « Hook ou la Revanche du capitaine Crochet » (1991) ? | Peter Pan | Mouche | Rick O'Connell | Detritus | Alan Parrish
Dans quel film Robin Williams joue-t-il Peter Pan ? | Hook ou la Revanche du capitaine Crochet | Will Hunting | Le Cercle des poètes disparus | La Momie | Jumanji // Sorti en 1991.
Quel acteur joue le capitaine Crochet dans « Hook ou la Revanche du capitaine Crochet » (1991) ? | Dustin Hoffman | Robin Williams | Bob Hoskins | Roberto Benigni | Bruce Willis // Aussi dans « Little Big Man » (1970).
Quel film réunit Robin Williams et Dustin Hoffman ? | Hook ou la Revanche du capitaine Crochet | Astérix et Obélix contre César | La Momie | La Ligne verte | Ghost // Sorti en 1991.
Quel acteur joue à la fois dans « Hook ou la Revanche du capitaine Crochet » et dans « Jumanji » ? | Robin Williams | Bob Hoskins | Dustin Hoffman | Christian Clavier | Brendan Fraser
== fan,ave 1990 2 Hook ou la Revanche du capitaine Crochet
Quelle actrice joue la fée Clochette dans « Hook ou la Revanche du capitaine Crochet » (1991) ? | Julia Roberts | Rachel Weisz | Kirsten Dunst | Laetitia Casta | Sophie Marceau // Aussi dans « Coup de foudre à Notting Hill » (1999).
Quel rôle joue Julia Roberts dans « Hook ou la Revanche du capitaine Crochet » (1991) ? | La fée Clochette | Sarah Whittle | Falbala | Roxane | Cora Munro
== fan,ave 1990 3 Hook ou la Revanche du capitaine Crochet
Quel acteur joue Mouche dans « Hook ou la Revanche du capitaine Crochet » (1991) ? | Bob Hoskins | Robin Williams | Dustin Hoffman | Christian Clavier | Morgan Freeman
Quel rôle joue Bob Hoskins dans « Hook ou la Revanche du capitaine Crochet » (1991) ? | Mouche | Peter Pan | Detritus | Imhotep | Jack O'Neill
== sf,act 1990 1 Independence Day
Quel acteur joue Steven Hiller dans « Independence Day » (1996) ? | Will Smith | Jeff Goldblum | Bill Pullman | Sylvester Stallone | Arnold Schwarzenegger // Aussi dans « Men in Black » (1997).
Quel rôle joue Will Smith dans « Independence Day » (1996) ? | Steven Hiller | David Levinson | Le président Whitmore | Douglas Quaid | Morpheus
Dans quel film Will Smith joue-t-il Steven Hiller ? | Independence Day | I, Robot | Aladdin | Men in Black | Terminator 2 : Le Jugement dernier // Sorti en 1996.
Quel acteur joue David Levinson dans « Independence Day » (1996) ? | Jeff Goldblum | Will Smith | Bill Pullman | Bruce Willis | Edward Furlong // Aussi dans « La Mouche » (1986).
Quel rôle joue Jeff Goldblum dans « Independence Day » (1996) ? | David Levinson | Steven Hiller | Le président Whitmore | John Spartan | Le T-800
Dans quel film Jeff Goldblum joue-t-il David Levinson ? | Independence Day | Wicked | La Mouche | Men in Black | Terminator 2 : Le Jugement dernier // Sorti en 1996.
Quel film réunit Will Smith et Jeff Goldblum ? | Independence Day | Terminator 2 : Le Jugement dernier | Armageddon | Demolition Man | Matrix // Sorti en 1996.
== sf,act 1990 2 Independence Day
Quel acteur joue le président Whitmore dans « Independence Day » (1996) ? | Bill Pullman | Will Smith | Jeff Goldblum | Bruce Willis | Vincent D'Onofrio // Aussi dans « Casper » (1995).
Quel rôle joue Bill Pullman dans « Independence Day » (1996) ? | Le président Whitmore | Steven Hiller | David Levinson | L'agent K | Douglas Quaid
== ave,fan 1990 1 Jumanji
{Dé}{Rhinocéros}Quel acteur sort de ce jeu de société après 26 ans dans la jungle ? | Robin Williams | Jim Carrey | Tom Hanks | Harrison Ford | Bill Murray // « Jumanji ».
== fan,ave 1990 1 Jumanji
Quel acteur joue Alan Parrish dans « Jumanji » (1995) ? | Robin Williams | Christian Clavier | Arnold Vosloo | Antonio Banderas | Kevin Costner // Aussi dans « Will Hunting » (1997).
Quel rôle joue Robin Williams dans « Jumanji » (1995) ? | Alan Parrish | Rick O'Connell | Peter Pan | William Wallace | Azeem
Dans quel film Robin Williams joue-t-il Alan Parrish ? | Jumanji | Hook ou la Revanche du capitaine Crochet | Madame Doubtfire | La Momie | Astérix et Obélix contre César // Sorti en 1995.
Quelle actrice joue Judy dans « Jumanji » (1995) ? | Kirsten Dunst | Bonnie Hunt | Rachel Weisz | Toni Collette | Sophie Marceau // Aussi dans « Spider-Man » (2002).
Quel rôle joue Kirsten Dunst dans « Jumanji » (1995) ? | Judy | Sarah Whittle | Falbala | Roxane | La princesse Isabelle
Dans quel film Kirsten Dunst joue-t-elle Judy ? | Jumanji | Entretien avec un vampire | Spider-Man | Astérix et Obélix contre César | Hook ou la Revanche du capitaine Crochet // Sorti en 1995.
Quel film réunit Robin Williams et Kirsten Dunst ? | Jumanji | La Momie | Astérix et Obélix contre César | Robin des Bois, prince des voleurs | Edward aux mains d'argent // Sorti en 1995.
== fan 1990 2 Jumanji
Quelle actrice joue à la fois dans « Jumanji » et dans « Entretien avec un vampire » ? | Kirsten Dunst | Bonnie Hunt | Laetitia Casta | Winona Ryder | Catherine McCormack
== fan,ave 1990 2 Jumanji
Quelle actrice joue Sarah Whittle dans « Jumanji » (1995) ? | Bonnie Hunt | Kirsten Dunst | Rachel Weisz | Whoopi Goldberg | Christina Ricci
Quel rôle joue Bonnie Hunt dans « Jumanji » (1995) ? | Sarah Whittle | Judy | La fée Clochette | Falbala | Béatrice de Montmirail
== ave,sf 1990 1 Jurassic Park
{Tyrannosaure}{Hélicoptère}Quel acteur joue le paléontologue Alan Grant ? | Sam Neill | Jeff Goldblum | Harrison Ford | Bill Paxton | Bill Pullman // « Jurassic Park ».
== sf 1990 1 Jurassic Park
Quel acteur joue à la fois dans « Jurassic Park » et dans « Independence Day » ? | Jeff Goldblum | Will Smith | Richard Attenborough | Kurt Russell | Liam Neeson
== sf,ave 1990 1 Jurassic Park
Quel acteur joue Alan Grant dans « Jurassic Park » (1993) ? | Sam Neill | Jeff Goldblum | Richard Attenborough | Kurt Russell | Ewan McGregor
Quel rôle joue Sam Neill dans « Jurassic Park » (1993) ? | Alan Grant | Ian Malcolm | John Hammond | Qui-Gon Jinn | Jack O'Neill
Dans quel film Sam Neill joue-t-il Alan Grant ? | Jurassic Park | Star Wars, épisode I : La Menace fantôme | Stargate, la porte des étoiles | Bienvenue à Gattaca | Danse avec les loups // Sorti en 1993.
Quel acteur joue Ian Malcolm dans « Jurassic Park » (1993) ? | Jeff Goldblum | Sam Neill | Richard Attenborough | Liam Neeson | James Spader // Aussi dans « Independence Day » (1996).
Quel rôle joue Jeff Goldblum dans « Jurassic Park » (1993) ? | Ian Malcolm | Alan Grant | John Hammond | Qui-Gon Jinn | Jack O'Neill
Dans quel film Jeff Goldblum joue-t-il Ian Malcolm ? | Jurassic Park | La Mouche | Wicked | Star Wars, épisode I : La Menace fantôme | Stargate, la porte des étoiles // Sorti en 1993.
Quel film réunit Sam Neill et Jeff Goldblum ? | Jurassic Park | Stargate, la porte des étoiles | Star Wars, épisode I : La Menace fantôme | Danse avec les loups | Jumanji // Sorti en 1993.
== sf,ave 1990 2 Jurassic Park
Quelle actrice joue Ellie Sattler dans « Jurassic Park » (1993) ? | Laura Dern | Liv Tyler | Carrie-Anne Moss | Sandra Bullock | Linda Hamilton
Quel rôle joue Laura Dern dans « Jurassic Park » (1993) ? | Ellie Sattler | La fée Clochette | Lenina Huxley | Leeloo | Kathryn Railly
== sf,ave 1990 3 Jurassic Park
Quel acteur joue John Hammond dans « Jurassic Park » (1993) ? | Richard Attenborough | Sam Neill | Jeff Goldblum | Kurt Russell | Liam Neeson
Quel rôle joue Richard Attenborough dans « Jurassic Park » (1993) ? | John Hammond | Alan Grant | Ian Malcolm | Obi-Wan Kenobi | Jack O'Neill
== sf 1990 2 L'Armée des douze singes
Quel acteur joue James Cole dans « L'Armée des douze singes » (1995) ? | Bruce Willis | Brad Pitt | Will Smith | Bill Pullman | Arnold Schwarzenegger // Aussi dans « Armageddon » (1998).
Quel rôle joue Bruce Willis dans « L'Armée des douze singes » (1995) ? | James Cole | Jeffrey Goines | L'agent K | Alan Grant | Neo
Dans quel film Bruce Willis joue-t-il James Cole ? | L'Armée des douze singes | Armageddon | Sixième Sens | Men in Black | Terminator 2 : Le Jugement dernier // Sorti en 1995.
Quel acteur joue Jeffrey Goines dans « L'Armée des douze singes » (1995) ? | Brad Pitt | Bruce Willis | Jude Law | Ian Holm | Tommy Lee Jones // Aussi dans « Entretien avec un vampire » (1994).
Quel rôle joue Brad Pitt dans « L'Armée des douze singes » (1995) ? | Jeffrey Goines | James Cole | Qui-Gon Jinn | Steven Hiller | John Spartan
Dans quel film Brad Pitt joue-t-il Jeffrey Goines ? | L'Armée des douze singes | Seven | Once Upon a Time... in Hollywood | Men in Black | Stargate, la porte des étoiles // Sorti en 1995.
Quel film réunit Bruce Willis et Brad Pitt ? | L'Armée des douze singes | Matrix | Demolition Man | Terminator 2 : Le Jugement dernier | Star Wars, épisode I : La Menace fantôme // Sorti en 1995.
Quel acteur joue à la fois dans « L'Armée des douze singes » et dans « Armageddon » ? | Bruce Willis | Brad Pitt | Ben Affleck | James Spader | Ewan McGregor
== sf 1990 3 L'Armée des douze singes
Quelle actrice joue Kathryn Railly dans « L'Armée des douze singes » (1995) ? | Madeleine Stowe | Linda Fiorentino | Natalie Portman | Linda Hamilton | Rachel Ticotin // Aussi dans « Le Dernier des Mohicans » (1992).
Quel rôle joue Madeleine Stowe dans « L'Armée des douze singes » (1995) ? | Kathryn Railly | Trinity | Melina | Lenina Huxley | Ellie Sattler
== com 1990 1 La Cité de la peur
Quel acteur joue Serge Karamazov dans « La Cité de la peur » (1994) ? | Alain Chabat | Dominique Farrugia | Gérard Darmon | Bill Murray | Thierry Lhermitte // Aussi dans « Sur la piste du Marsupilami » (2012).
Quel rôle joue Alain Chabat dans « La Cité de la peur » (1994) ? | Serge Karamazov | Simon Jérémi | Le commissaire Bialès | Stanley Ipkiss | Le docteur Harvey
Dans quel film Alain Chabat joue-t-il Serge Karamazov ? | La Cité de la peur | Sur la piste du Marsupilami | Astérix et Obélix : Mission Cléopâtre | Astérix et Obélix contre César | Coup de foudre à Notting Hill // Sorti en 1994.
Quel film réunit Alain Chabat et Dominique Farrugia ? | La Cité de la peur | La Vérité si je mens ! | Forrest Gump | True Lies | The Mask // Sorti en 1994.
== com 1990 2 La Cité de la peur
Quel acteur joue Simon Jérémi dans « La Cité de la peur » (1994) ? | Dominique Farrugia | Alain Chabat | Gérard Darmon | Macaulay Culkin | Samy Naceri
Quel rôle joue Dominique Farrugia dans « La Cité de la peur » (1994) ? | Simon Jérémi | Serge Karamazov | Le commissaire Bialès | Jacquouille la Fripouille | Charles
Dans quel film Dominique Farrugia joue-t-il Simon Jérémi ? | La Cité de la peur | The Big Lebowski | Mary à tout prix | La Vérité si je mens ! | Sister Act // Sorti en 1994.
Quel acteur joue le commissaire Bialès dans « La Cité de la peur » (1994) ? | Gérard Darmon | Alain Chabat | Dominique Farrugia | Macaulay Culkin | Jeff Daniels // Aussi dans « Astérix et Obélix : Mission Cléopâtre » (2002).
Quel rôle joue Gérard Darmon dans « La Cité de la peur » (1994) ? | Le commissaire Bialès | Serge Karamazov | Simon Jérémi | William Thacker | Daniel Hillard
Quelle actrice joue Odile Deray dans « La Cité de la peur » (1994) ? | Chantal Lauby | Valérie Lemercier | Julia Roberts | Andie MacDowell | Miou-Miou // Aussi dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014).
Quel rôle joue Chantal Lauby dans « La Cité de la peur » (1994) ? | Odile Deray | Kate McCallister | Mary Swanson | Roxane | La mère supérieure
== fan,com 1990 1 La Famille Addams
Quelle actrice joue Morticia dans « La Famille Addams » (1991) ? | Anjelica Huston | Christina Ricci | Valérie Lemercier | Laetitia Casta | Jamie Lee Curtis
Quel rôle joue Anjelica Huston dans « La Famille Addams » (1991) ? | Morticia | Mercredi | Tina Carlyle | Béatrice de Montmirail | Falbala
Dans quel film Anjelica Huston joue-t-elle Morticia ? | La Famille Addams | Un jour sans fin | Casper | The Mask | Les Visiteurs // Sorti en 1991.
Quel film réunit Anjelica Huston et Raúl Juliá ? | La Famille Addams | Les Visiteurs | Astérix et Obélix contre César | Casper | Un jour sans fin // Sorti en 1991.
== fan 1990 2 La Famille Addams
Quelle actrice joue à la fois dans « La Famille Addams » et dans « Sleepy Hollow » ? | Christina Ricci | Anjelica Huston | Laetitia Casta | Andie MacDowell | Marie-Anne Chazel
== fan,com 1990 2 La Famille Addams
Quel acteur joue Gomez dans « La Famille Addams » (1991) ? | Raúl Juliá | Christopher Lloyd | Peter Greene | Gérard Depardieu | Jean Reno
Quel rôle joue Raúl Juliá dans « La Famille Addams » (1991) ? | Gomez | Oncle Fétide | Phil Connors | Le docteur Harvey | Godefroy de Montmirail
Dans quel film Raúl Juliá joue-t-il Gomez ? | La Famille Addams | Astérix et Obélix contre César | Les Visiteurs | Un jour sans fin | Casper // Sorti en 1991.
Quelle actrice joue Mercredi dans « La Famille Addams » (1991) ? | Christina Ricci | Anjelica Huston | Laetitia Casta | Cameron Diaz | Valérie Lemercier // Aussi dans « Sleepy Hollow » (1999).
Quel rôle joue Christina Ricci dans « La Famille Addams » (1991) ? | Mercredi | Morticia | Béatrice de Montmirail | Rita | Tina Carlyle
Quel acteur joue oncle Fétide dans « La Famille Addams » (1991) ? | Christopher Lloyd | Raúl Juliá | Jim Carrey | Bill Murray | Bill Pullman // Aussi dans « Retour vers le futur » (1985).
Quel rôle joue Christopher Lloyd dans « La Famille Addams » (1991) ? | Oncle Fétide | Gomez | Stanley Ipkiss | Le docteur Harvey | Jacquouille la Fripouille
== dra 1990 1 La Haine
Quel acteur joue Vinz dans « La Haine » (1995) ? | Vincent Cassel | Hubert Koundé | Saïd Taghmaoui | Graham Greene | Jude Law // Aussi dans « Black Swan » (2010).
Quel rôle joue Vincent Cassel dans « La Haine » (1995) ? | Vinz | Hubert | Saïd | Paul Edgecomb | Frank Farmer
Dans quel film Vincent Cassel joue-t-il Vinz ? | La Haine | Le Pacte des loups | Les Rivières pourpres | Casino | Thelma et Louise // Sorti en 1995.
Quel film réunit Vincent Cassel et Hubert Koundé ? | La Haine | Cyrano de Bergerac | Pretty Woman | La Reine Margot | La Ligne verte // Sorti en 1995.
== dra 1990 2 La Haine
Dans quel film Hubert Koundé joue-t-il Hubert ? | La Haine | Will Hunting | La Liste de Schindler | Les Évadés | Thelma et Louise // Sorti en 1995.
== dra 1990 1 La Ligne verte
Quel acteur joue à la fois dans « La Ligne verte » et dans « Forrest Gump » ? | Tom Hanks | David Morse | Sam Rockwell | Patrick Swayze | Johnny Depp
== fan,dra 1990 1 La Ligne verte
Quel acteur joue Paul Edgecomb dans « La Ligne verte » (1999) ? | Tom Hanks | Michael Clarke Duncan | David Morse | Vincent Price | Patrick Swayze // Aussi dans « Da Vinci Code » (2006).
Quel rôle joue Tom Hanks dans « La Ligne verte » (1999) ? | Paul Edgecomb | John Caffey | Brutus Howell | L'Inventeur | Oncle Fétide
Dans quel film Tom Hanks joue-t-il Paul Edgecomb ? | La Ligne verte | Big | Seul au monde | Ghost | Edward aux mains d'argent // Sorti en 1999.
Quel film réunit Tom Hanks et Michael Clarke Duncan ? | La Ligne verte | Edward aux mains d'argent | Ghost | Casino | Casper // Sorti en 1999.
== fan,dra 1990 2 La Ligne verte
Quel acteur joue John Caffey dans « La Ligne verte » (1999) ? | Michael Clarke Duncan | Tom Hanks | David Morse | Patrick Swayze | Johnny Depp
Quel rôle joue Michael Clarke Duncan dans « La Ligne verte » (1999) ? | John Caffey | Paul Edgecomb | Brutus Howell | L'Inventeur | Sam Wheat
Dans quel film Michael Clarke Duncan joue-t-il John Caffey ? | La Ligne verte | Ghost | Edward aux mains d'argent | Bodyguard | Braveheart // Sorti en 1999.
Quel acteur joue Brutus Howell dans « La Ligne verte » (1999) ? | David Morse | Tom Hanks | Michael Clarke Duncan | Vincent Price | Mel Gibson
Quel rôle joue David Morse dans « La Ligne verte » (1999) ? | Brutus Howell | Paul Edgecomb | John Caffey | Sam Wheat | Christian de Neuvillette
== fan,dra 1990 3 La Ligne verte
Quel acteur joue Wild Bill dans « La Ligne verte » (1999) ? | Sam Rockwell | Tom Hanks | Michael Clarke Duncan | Johnny Depp | Daniel Auteuil
Quel rôle joue Sam Rockwell dans « La Ligne verte » (1999) ? | Wild Bill | Paul Edgecomb | John Caffey | L'Inventeur | Frank Farmer
== dra 1990 1 La Liste de Schindler
Quel acteur joue Oskar Schindler dans « La Liste de Schindler » (1993) ? | Liam Neeson | Ben Kingsley | Ralph Fiennes | Wes Studi | Leonardo DiCaprio // Aussi dans « Star Wars, épisode I : La Menace fantôme » (1999).
Quel acteur joue Itzhak Stern dans « La Liste de Schindler » (1993) ? | Ben Kingsley | Liam Neeson | Ralph Fiennes | Tom Hanks | Ray Liotta // Aussi dans « Shutter Island » (2010).
Quel rôle joue Ben Kingsley dans « La Liste de Schindler » (1993) ? | Itzhak Stern | Amon Göth | Henry Hill | Le comte de Guiche | Edward Lewis
Dans quel film Ben Kingsley joue-t-il Itzhak Stern ? | La Liste de Schindler | Shutter Island | Philadelphia | Cyrano de Bergerac | La Ligne verte // Sorti en 1993.
Quel film réunit Liam Neeson et Ben Kingsley ? | La Liste de Schindler | Forrest Gump | Casino | Cyrano de Bergerac | Pretty Woman // Sorti en 1993.
== dra 1990 2 La Liste de Schindler
Quel acteur joue Amon Göth dans « La Liste de Schindler » (1993) ? | Ralph Fiennes | Liam Neeson | Ben Kingsley | Tom Hanks | Vincent Perez // Aussi dans « The Grand Budapest Hotel » (2014).
Quel rôle joue Ralph Fiennes dans « La Liste de Schindler » (1993) ? | Amon Göth | Itzhak Stern | Frank Farmer | L'Inventeur | John Dunbar
== fan,ave,act 1990 1 La Momie
Quel acteur joue Rick O'Connell dans « La Momie » (1999) ? | Brendan Fraser | Arnold Vosloo | John Hannah | Christian Clavier | Patrick McGoohan // Aussi dans « The Whale » (2022).
Quel rôle joue Brendan Fraser dans « La Momie » (1999) ? | Rick O'Connell | Imhotep | Jonathan | Peter Pan | Alan Parrish
Dans quel film Brendan Fraser joue-t-il Rick O'Connell ? | La Momie | The Whale | Le Masque de Zorro | Braveheart | Jumanji // Sorti en 1999.
Quel film réunit Brendan Fraser et Rachel Weisz ? | La Momie | Braveheart | Hook ou la Revanche du capitaine Crochet | Jumanji | Robin des Bois, prince des voleurs // Sorti en 1999.
== fan,ave,act 1990 2 La Momie
Quelle actrice joue Evelyn dans « La Momie » (1999) ? | Rachel Weisz | Catherine Zeta-Jones | Sophie Marceau | Julia Roberts | Kirsten Dunst
Quel rôle joue Rachel Weisz dans « La Momie » (1999) ? | Evelyn | La princesse Isabelle | Judy | Elena | Falbala
Dans quel film Rachel Weisz joue-t-elle Evelyn ? | La Momie | Jumanji | Hook ou la Revanche du capitaine Crochet | Astérix et Obélix contre César | Robin des Bois, prince des voleurs // Sorti en 1999.
Quel acteur joue Imhotep dans « La Momie » (1999) ? | Arnold Vosloo | Brendan Fraser | John Hannah | Robin Williams | Christian Clavier
Quel rôle joue Arnold Vosloo dans « La Momie » (1999) ? | Imhotep | Rick O'Connell | Jonathan | Alan Parrish | Peter Pan
== fan,ave,act 1990 3 La Momie
Quel acteur joue Jonathan dans « La Momie » (1999) ? | John Hannah | Brendan Fraser | Arnold Vosloo | Kevin Costner | Mel Gibson
Quel rôle joue John Hannah dans « La Momie » (1999) ? | Jonathan | Rick O'Connell | Imhotep | Don Diego de la Vega | Le roi Édouard Ier
== dra 1990 2 La Reine Margot
Quelle actrice joue Margot dans « La Reine Margot » (1994) ? | Isabelle Adjani | Virna Lisi | Winona Ryder | Julia Roberts | Uma Thurman // Aussi dans « Subway » (1985).
Quel acteur joue Henri de Navarre dans « La Reine Margot » (1994) ? | Daniel Auteuil | Vincent Perez | Daniel Day-Lewis | Robert De Niro | Ray Liotta // Aussi dans « La Doublure » (2006).
Quel rôle joue Daniel Auteuil dans « La Reine Margot » (1994) ? | Henri de Navarre | La Môle | Henry Hill | Le comte de Guiche | William Wallace
Dans quel film Daniel Auteuil joue-t-il Henri de Navarre ? | La Reine Margot | 36 quai des Orfèvres | La Doublure | Forrest Gump | Braveheart // Sorti en 1994.
Quel film réunit Isabelle Adjani et Daniel Auteuil ? | La Reine Margot | Philadelphia | Titanic | Thelma et Louise | Forrest Gump // Sorti en 1994.
== dra 1990 3 La Reine Margot
Quel acteur joue La Môle dans « La Reine Margot » (1994) ? | Vincent Perez | Daniel Auteuil | Hugh Grant | Michael Clarke Duncan | Patrick Swayze // Aussi dans « Cyrano de Bergerac » (1990).
Quel rôle joue Vincent Perez dans « La Reine Margot » (1994) ? | La Môle | Henri de Navarre | Vincent Freeman | Andy Dufresne | Itzhak Stern
Quelle actrice joue Catherine de Médicis dans « La Reine Margot » (1994) ? | Virna Lisi | Isabelle Adjani | Madeleine Stowe | Winona Ryder | Andie MacDowell
Quel rôle joue Virna Lisi dans « La Reine Margot » (1994) ? | Catherine de Médicis | Anna Scott | Rachel Marron | Vivian Ward | La princesse Isabelle
== com 1990 1 La Vérité si je mens !
Quel acteur joue Eddie dans « La Vérité si je mens ! » (1997) ? | Richard Anconina | José Garcia | Gilbert Melki | Samy Naceri | Jeff Bridges // Aussi dans « Tchao Pantin » (1983).
Quel rôle joue Richard Anconina dans « La Vérité si je mens ! » (1997) ? | Eddie | Serge | Patrick | Christian de Neuvillette | Godefroy de Montmirail
Dans quel film Richard Anconina joue-t-il Eddie ? | La Vérité si je mens ! | Tchao Pantin | La Famille Addams | Casper | Taxi // Sorti en 1997.
Quel film réunit Richard Anconina et José Garcia ? | La Vérité si je mens ! | Madame Doubtfire | La Cité de la peur | Dumb and Dumber | Les Visiteurs // Sorti en 1997.
== com 1990 2 La Vérité si je mens !
Quel acteur joue Serge dans « La Vérité si je mens ! » (1997) ? | José Garcia | Richard Anconina | Gilbert Melki | Hugh Grant | Jackie Chan
Quel rôle joue José Garcia dans « La Vérité si je mens ! » (1997) ? | Serge | Eddie | Patrick | Phil Connors | Stanley Ipkiss
Dans quel film José Garcia joue-t-il Serge ? | La Vérité si je mens ! | The Big Lebowski | Les Visiteurs | Sister Act | Astérix et Obélix contre César // Sorti en 1997.
Quel acteur joue Patrick dans « La Vérité si je mens ! » (1997) ? | Gilbert Melki | Richard Anconina | José Garcia | Macaulay Culkin | Richard Gere
Quel rôle joue Gilbert Melki dans « La Vérité si je mens ! » (1997) ? | Patrick | Eddie | Serge | Stéphane | Christian de Neuvillette
== com 1990 3 La Vérité si je mens !
Quel acteur joue Yvan dans « La Vérité si je mens ! » (1997) ? | Bruno Solo | Richard Anconina | José Garcia | Jackie Chan | Ben Stiller
Quel rôle joue Bruno Solo dans « La Vérité si je mens ! » (1997) ? | Yvan | Eddie | Serge | Lloyd Christmas | Charles
== sf,act 1990 1 Le Cinquième Élément
Quel acteur joue Korben Dallas dans « Le Cinquième Élément » (1997) ? | Bruce Willis | Gary Oldman | Chris Tucker | Keanu Reeves | Arnold Schwarzenegger // Aussi dans « Pulp Fiction » (1994).
Quel rôle joue Bruce Willis dans « Le Cinquième Élément » (1997) ? | Korben Dallas | Zorg | Ruby Rhod | John Spartan | Le T-800
Dans quel film Bruce Willis joue-t-il Korben Dallas ? | Le Cinquième Élément | L'Armée des douze singes | Une journée en enfer | Total Recall | Demolition Man // Sorti en 1997.
Quelle actrice joue Leeloo dans « Le Cinquième Élément » (1997) ? | Milla Jovovich | Rachel Ticotin | Linda Hamilton | Liv Tyler | Linda Fiorentino // Aussi dans « Resident Evil » (2002).
Quel rôle joue Milla Jovovich dans « Le Cinquième Élément » (1997) ? | Leeloo | Trinity | Grace Stamper | Lenina Huxley | Lilly
Dans quel film Milla Jovovich joue-t-elle Leeloo ? | Le Cinquième Élément | Resident Evil | Matrix | Terminator 2 : Le Jugement dernier | Total Recall // Sorti en 1997.
Quel film réunit Bruce Willis et Milla Jovovich ? | Le Cinquième Élément | Matrix | Men in Black | Terminator 2 : Le Jugement dernier | Total Recall // Sorti en 1997.
== act 1990 2 Le Cinquième Élément
Quel acteur joue à la fois dans « Le Cinquième Élément » et dans « Léon » ? | Gary Oldman | Bruce Willis | Jean Reno | Sylvester Stallone | Keanu Reeves
== sf,act 1990 2 Le Cinquième Élément
Quel acteur joue Zorg dans « Le Cinquième Élément » (1997) ? | Gary Oldman | Bruce Willis | Chris Tucker | Keanu Reeves | Arnold Schwarzenegger // Aussi dans « The Dark Knight » (2008).
Quel rôle joue Gary Oldman dans « Le Cinquième Élément » (1997) ? | Zorg | Korben Dallas | Ruby Rhod | Neo | Harry Stamper
Quel acteur joue Ruby Rhod dans « Le Cinquième Élément » (1997) ? | Chris Tucker | Bruce Willis | Gary Oldman | Sylvester Stallone | Bill Pullman // Aussi dans « Rush Hour » (1998).
Quel rôle joue Chris Tucker dans « Le Cinquième Élément » (1997) ? | Ruby Rhod | Korben Dallas | Zorg | Neo | A.J. Frost
Quel acteur joue Vito Cornelius dans « Le Cinquième Élément » (1997) ? | Ian Holm | Bruce Willis | Gary Oldman | Hugo Weaving | Ben Affleck // Aussi dans « Greystoke, la légende de Tarzan » (1984).
== ave,dra 1990 2 Le Dernier des Mohicans
Quel acteur joue Œil-de-Faucon dans « Le Dernier des Mohicans » (1992) ? | Daniel Day-Lewis | Wes Studi | Kevin Costner | Patrick McGoohan | Kurt Russell
Quel rôle joue Daniel Day-Lewis dans « Le Dernier des Mohicans » (1992) ? | Œil-de-Faucon | Magua | Le roi Édouard Ier | Oiseau bondissant | Sam Rothstein
Dans quel film Daniel Day-Lewis joue-t-il Œil-de-Faucon ? | Le Dernier des Mohicans | Danse avec les loups | Cyrano de Bergerac | Braveheart | Jurassic Park // Sorti en 1992.
Quelle actrice joue Cora Munro dans « Le Dernier des Mohicans » (1992) ? | Madeleine Stowe | Sophie Marceau | Robin Wright | Uma Thurman | Julia Roberts // Aussi dans « L'Armée des douze singes » (1995).
Quel rôle joue Madeleine Stowe dans « Le Dernier des Mohicans » (1992) ? | Cora Munro | Murron | Dressée avec le poing | Roxane | Skylar
Dans quel film Madeleine Stowe joue-t-elle Cora Munro ? | Le Dernier des Mohicans | L'Armée des douze singes | Cyrano de Bergerac | Braveheart | Danse avec les loups // Sorti en 1992.
Quel film réunit Daniel Day-Lewis et Madeleine Stowe ? | Le Dernier des Mohicans | Cyrano de Bergerac | Danse avec les loups | Braveheart | Pretty Woman // Sorti en 1992.
== ave,dra 1990 3 Le Dernier des Mohicans
Quel acteur joue Magua dans « Le Dernier des Mohicans » (1992) ? | Wes Studi | Daniel Day-Lewis | Graham Greene | Gérard Depardieu | Mel Gibson
Quel rôle joue Wes Studi dans « Le Dernier des Mohicans » (1992) ? | Magua | Œil-de-Faucon | William Wallace | Christian de Neuvillette | John Dunbar
== com 1990 1 Le Dîner de cons
Quel acteur joue François Pignon dans « Le Dîner de cons » (1998) ? | Jacques Villeret | Thierry Lhermitte | Francis Huster | Richard Gere | Matt Dillon // Aussi dans « Papy fait de la résistance » (1983).
Quel rôle joue Jacques Villeret dans « Le Dîner de cons » (1998) ? | François Pignon | Pierre Brochant | Juste Leblanc | L'agent J | Lloyd Christmas
Dans quel film Jacques Villeret joue-t-il François Pignon ? | Le Dîner de cons | La Soupe aux choux | Papy fait de la résistance | Sister Act | Maman, j'ai raté l'avion ! // Sorti en 1998.
Quel acteur joue Pierre Brochant dans « Le Dîner de cons » (1998) ? | Thierry Lhermitte | Jacques Villeret | Francis Huster | Bill Murray | Raúl Juliá // Aussi dans « Un Indien dans la ville » (1994).
Quel rôle joue Thierry Lhermitte dans « Le Dîner de cons » (1998) ? | Pierre Brochant | François Pignon | Juste Leblanc | L'agent K | L'inspecteur Lee
Dans quel film Thierry Lhermitte joue-t-il Pierre Brochant ? | Le Dîner de cons | Les Bronzés font du ski | Les Ripoux | Coup de foudre à Notting Hill | Pretty Woman // Sorti en 1998.
Quel film réunit Jacques Villeret et Thierry Lhermitte ? | Le Dîner de cons | Pretty Woman | Un jour sans fin | La Cité de la peur | Les Visiteurs // Sorti en 1998.
== com 1990 2 Le Dîner de cons
Quel acteur joue Juste Leblanc dans « Le Dîner de cons » (1998) ? | Francis Huster | Jacques Villeret | Thierry Lhermitte | Macaulay Culkin | Samy Naceri
Quel rôle joue Francis Huster dans « Le Dîner de cons » (1998) ? | Juste Leblanc | François Pignon | Pierre Brochant | Serge Karamazov | Gib
== com 1990 3 Le Dîner de cons
Quel acteur joue Lucien Cheval dans « Le Dîner de cons » (1998) ? | Daniel Prévost | Jacques Villeret | Thierry Lhermitte | Robin Williams | Hugh Grant
Quel rôle joue Daniel Prévost dans « Le Dîner de cons » (1998) ? | Lucien Cheval | François Pignon | Pierre Brochant | L'agent K | Detritus
Quelle actrice joue Marlène Sasseur dans « Le Dîner de cons » (1998) ? | Catherine Frot | Miou-Miou | Andie MacDowell | Valérie Lemercier | Marion Cotillard
== pol,act 1990 1 Le Fugitif
Quel acteur joue Richard Kimble dans « Le Fugitif » (1993) ? | Harrison Ford | Tommy Lee Jones | Keanu Reeves | Al Pacino | Nicolas Cage // Aussi dans « Witness » (1985).
Quel rôle joue Harrison Ford dans « Le Fugitif » (1993) ? | Richard Kimble | Samuel Gerard | Bodhi | Neil McCauley | Sean Archer
Dans quel film Harrison Ford joue-t-il Richard Kimble ? | Le Fugitif | Indiana Jones et la Dernière Croisade | Star Wars : Le Réveil de la Force | Léon | Heat // Sorti en 1993.
Quel acteur joue Samuel Gerard dans « Le Fugitif » (1993) ? | Tommy Lee Jones | Harrison Ford | Gary Oldman | John Travolta | Keanu Reeves // Aussi dans « Men in Black » (1997).
Quel rôle joue Tommy Lee Jones dans « Le Fugitif » (1993) ? | Samuel Gerard | Richard Kimble | L'inspecteur Lee | Vincent Hanna | Bodhi
Dans quel film Tommy Lee Jones joue-t-il Samuel Gerard ? | Le Fugitif | No Country for Old Men | Men in Black | Point Break | Rush Hour // Sorti en 1993.
Quel film réunit Harrison Ford et Tommy Lee Jones ? | Le Fugitif | Point Break | Volte-face | Rush Hour | Léon // Sorti en 1993.
== ave,act 1990 1 Le Masque de Zorro
Quel acteur joue Alejandro Murrieta dans « Le Masque de Zorro » (1998) ? | Antonio Banderas | Anthony Hopkins | Patrick McGoohan | Alan Rickman | Will Smith // Aussi dans « Entretien avec un vampire » (1994).
Quel rôle joue Antonio Banderas dans « Le Masque de Zorro » (1998) ? | Alejandro Murrieta | Don Diego de la Vega | Le shérif de Nottingham | Imhotep | Le roi Édouard Ier
Dans quel film Antonio Banderas joue-t-il Alejandro Murrieta ? | Le Masque de Zorro | Philadelphia | Entretien avec un vampire | Robin des Bois, prince des voleurs | Braveheart // Sorti en 1998.
Quel acteur joue Don Diego de la Vega dans « Le Masque de Zorro » (1998) ? | Anthony Hopkins | Antonio Banderas | Arnold Vosloo | Mel Gibson | Morgan Freeman // Aussi dans « Elephant Man » (1980).
Quel rôle joue Anthony Hopkins dans « Le Masque de Zorro » (1998) ? | Don Diego de la Vega | Alejandro Murrieta | Le roi Édouard Ier | Azeem | Rick O'Connell
Dans quel film Anthony Hopkins joue-t-il Don Diego de la Vega ? | Le Masque de Zorro | Elephant Man | Le Silence des agneaux | La Momie | Braveheart // Sorti en 1998.
Quel film réunit Antonio Banderas et Anthony Hopkins ? | Le Masque de Zorro | Robin des Bois, prince des voleurs | La Momie | Braveheart | Speed // Sorti en 1998.
== ave,act 1990 2 Le Masque de Zorro
Quelle actrice joue Elena dans « Le Masque de Zorro » (1998) ? | Catherine Zeta-Jones | Sophie Marceau | Rachel Weisz | Mary Elizabeth Mastrantonio | Jamie Lee Curtis
Quel rôle joue Catherine Zeta-Jones dans « Le Masque de Zorro » (1998) ? | Elena | La princesse Isabelle | Marianne | Xenia Onatopp | Sarah Connor
== hor 1990 1 Le Silence des agneaux
{Papillon}{Mouton}Quel acteur glace le sang dans ce film de 1991 ? | Anthony Hopkins | Kevin Spacey | Gary Oldman | Jack Nicholson | Jeremy Irons // « Le Silence des agneaux » : il n'apparaît que pendant environ un quart d'heure.
== hor,pol 1990 1 Le Silence des agneaux
Quel acteur joue Hannibal Lecter dans « Le Silence des agneaux » (1991) ? | Anthony Hopkins | Scott Glenn | Brad Pitt | Johnny Depp | Michael Douglas // Aussi dans « Dracula » (1992).
Quel rôle joue Anthony Hopkins dans « Le Silence des agneaux » (1991) ? | Hannibal Lecter | Jack Crawford | David Mills | Bodhi | Lestat
Dans quel film Anthony Hopkins joue-t-il Hannibal Lecter ? | Le Silence des agneaux | Dracula | Le Masque de Zorro | Seven | Sleepy Hollow // Sorti en 1991.
Quelle actrice joue Clarice Starling dans « Le Silence des agneaux » (1991) ? | Jodie Foster | Natalie Portman | Lorraine Bracco | Winona Ryder | Jennifer Love Hewitt // Aussi dans « Un vendredi dingue, dingue, dingue » (1976).
Quel rôle joue Jodie Foster dans « Le Silence des agneaux » (1991) ? | Clarice Starling | Tracy Mills | Katrina Van Tassel | Karen Hill | Santanico Pandemonium
Dans quel film Jodie Foster joue-t-elle Clarice Starling ? | Le Silence des agneaux | Un vendredi dingue, dingue, dingue | Taxi Driver | Seven | Sleepy Hollow // Sorti en 1991.
Quel film réunit Anthony Hopkins et Jodie Foster ? | Le Silence des agneaux | Seven | Sleepy Hollow | Entretien avec un vampire | Fargo // Sorti en 1991.
== hor 1990 2 Le Silence des agneaux
Quel acteur joue à la fois dans « Le Silence des agneaux » et dans « Dracula » ? | Anthony Hopkins | Gary Oldman | Scott Glenn | Johnny Depp | Morgan Freeman
== hor,pol 1990 2 Le Silence des agneaux
Quel acteur joue Jack Crawford dans « Le Silence des agneaux » (1991) ? | Scott Glenn | Anthony Hopkins | Brad Pitt | Robert De Niro | Gabriel Byrne
Quel rôle joue Scott Glenn dans « Le Silence des agneaux » (1991) ? | Jack Crawford | Hannibal Lecter | Le Cavalier sans tête | William Somerset | Barry
== pol 1990 1 Les Affranchis
Quel acteur joue à la fois dans « Les Affranchis » et dans « Heat » ? | Robert De Niro | Al Pacino | Val Kilmer | Gérard Depardieu | Leonardo DiCaprio
== pol,dra 1990 1 Les Affranchis
Quel acteur joue Henry Hill dans « Les Affranchis » (1990) ? | Ray Liotta | Robert De Niro | Joe Pesci | John Goodman | Hugh Grant
Quel rôle joue Ray Liotta dans « Les Affranchis » (1990) ? | Henry Hill | Jimmy Conway | Tommy DeVito | Sam Rothstein | Tony
Dans quel film Ray Liotta joue-t-il Henry Hill ? | Les Affranchis | Casino | Rush Hour | La Haine | Braveheart // Sorti en 1990.
Quel acteur joue Jimmy Conway dans « Les Affranchis » (1990) ? | Robert De Niro | Ray Liotta | Joe Pesci | Michael Clarke Duncan | Gary Busey // Aussi dans « Heat » (1995).
Quel rôle joue Robert De Niro dans « Les Affranchis » (1990) ? | Jimmy Conway | Henry Hill | Tommy DeVito | Sam Rothstein | Frank Farmer
Dans quel film Robert De Niro joue-t-il Jimmy Conway ? | Les Affranchis | Taxi Driver | Les Incorruptibles | Casino | American Beauty // Sorti en 1990.
Quel film réunit Ray Liotta et Robert De Niro ? | Les Affranchis | Thelma et Louise | Rush Hour | Les Évadés | Quatre mariages et un enterrement // Sorti en 1990.
== pol,dra 1990 2 Les Affranchis
Quel acteur joue Tommy DeVito dans « Les Affranchis » (1990) ? | Joe Pesci | Ray Liotta | Robert De Niro | Harvey Keitel | Richard Gere // Aussi dans « Maman, j'ai raté l'avion ! » (1990).
Quel rôle joue Joe Pesci dans « Les Affranchis » (1990) ? | Tommy DeVito | Henry Hill | Jimmy Conway | Nicky Santoro | James Carter
== pol,dra 1990 3 Les Affranchis
Quelle actrice joue Karen Hill dans « Les Affranchis » (1990) ? | Lorraine Bracco | Julia Roberts | Annette Bening | Isabelle Adjani | Lori Petty
Quel rôle joue Lorraine Bracco dans « Les Affranchis » (1990) ? | Karen Hill | Mia Wallace | Irene Cassini | Mathilda | Anna Scott
== act 1990 2 Les Ailes de l'enfer
Quel acteur joue Cameron Poe dans « Les Ailes de l'enfer » (1997) ? | Nicolas Cage | John Malkovich | John Cusack | Mel Gibson | Will Smith // Aussi dans « Rock » (1996).
Quel rôle joue Nicolas Cage dans « Les Ailes de l'enfer » (1997) ? | Cameron Poe | Cyrus le Virus | Vince Larkin | Le shérif de Nottingham | Norman Stansfield
Dans quel film Nicolas Cage joue-t-il Cameron Poe ? | Les Ailes de l'enfer | Volte-face | Benjamin Gates et le Trésor des Templiers | Men in Black | Rock // Sorti en 1997.
Quel film réunit Nicolas Cage et John Malkovich ? | Les Ailes de l'enfer | Braveheart | Independence Day | Robin des Bois, prince des voleurs | Terminator 2 : Le Jugement dernier // Sorti en 1997.
Quel acteur joue à la fois dans « Les Ailes de l'enfer » et dans « Rock » ? | Nicolas Cage | Steve Buscemi | Ed Harris | Kevin Costner | Patrick McGoohan
== act 1990 3 Les Ailes de l'enfer
Quel acteur joue Cyrus le Virus dans « Les Ailes de l'enfer » (1997) ? | John Malkovich | Nicolas Cage | John Cusack | Patrick McGoohan | Samy Naceri
Quel rôle joue John Malkovich dans « Les Ailes de l'enfer » (1997) ? | Cyrus le Virus | Cameron Poe | Vince Larkin | Frank Farmer | Le T-1000
Dans quel film John Malkovich joue-t-il Cyrus le Virus ? | Les Ailes de l'enfer | Une nuit en enfer | Léon | Le Cinquième Élément | Speed // Sorti en 1997.
Quel acteur joue Vince Larkin dans « Les Ailes de l'enfer » (1997) ? | John Cusack | Nicolas Cage | John Malkovich | Sylvester Stallone | Robert De Niro
Quel rôle joue John Cusack dans « Les Ailes de l'enfer » (1997) ? | Vince Larkin | Cameron Poe | Cyrus le Virus | James Carter | Le T-800
Quel acteur joue Garland Greene dans « Les Ailes de l'enfer » (1997) ? | Steve Buscemi | Nicolas Cage | John Malkovich | Arnold Schwarzenegger | Sean Bean // Aussi dans « Reservoir Dogs » (1992).
Quel rôle joue Steve Buscemi dans « Les Ailes de l'enfer » (1997) ? | Garland Greene | Cameron Poe | Cyrus le Virus | Korben Dallas | Neo
== com,fan 1990 1 Les Visiteurs
Quel acteur joue Godefroy de Montmirail dans « Les Visiteurs » (1993) ? | Jean Reno | Christian Clavier | Raúl Juliá | Bill Pullman | Gérard Depardieu // Aussi dans « Léon » (1994).
Quel rôle joue Jean Reno dans « Les Visiteurs » (1993) ? | Godefroy de Montmirail | Jacquouille la Fripouille | Gomez | Phil Connors | Ichabod Crane
Dans quel film Jean Reno joue-t-il Godefroy de Montmirail ? | Les Visiteurs | Subway | Le Grand Bleu | The Mask | Astérix et Obélix contre César // Sorti en 1993.
Quel acteur joue Jacquouille la Fripouille dans « Les Visiteurs » (1993) ? | Christian Clavier | Jean Reno | Peter Greene | Christopher Lloyd | Gérard Depardieu // Aussi dans « Le père Noël est une ordure » (1982).
Quel rôle joue Christian Clavier dans « Les Visiteurs » (1993) ? | Jacquouille la Fripouille | Godefroy de Montmirail | Detritus | Stanley Ipkiss | Phil Connors
Dans quel film Christian Clavier joue-t-il Jacquouille la Fripouille ? | Les Visiteurs | Astérix et Obélix : Mission Cléopâtre | Astérix et Obélix contre César | The Mask | Un jour sans fin // Sorti en 1993.
Quel film réunit Jean Reno et Christian Clavier ? | Les Visiteurs | The Mask | Casper | La Famille Addams | Un jour sans fin // Sorti en 1993.
Quel acteur joue à la fois dans « Les Visiteurs » et dans « Astérix et Obélix contre César » ? | Christian Clavier | Jean Reno | Gérard Depardieu | Bill Pullman | Raúl Juliá
Quel acteur joue deux rôles dans « Les Visiteurs » : Jacquouille et Jacquart ? | Christian Clavier | Jean Reno | Gérard Jugnot | Thierry Lhermitte | Jacques Villeret
== com,fan 1990 2 Les Visiteurs
Quelle actrice joue Béatrice de Montmirail dans « Les Visiteurs » (1993) ? | Valérie Lemercier | Marie-Anne Chazel | Andie MacDowell | Christina Ricci | Laetitia Casta
Quel rôle joue Valérie Lemercier dans « Les Visiteurs » (1993) ? | Béatrice de Montmirail | Ginette | Morticia | Falbala | Tina Carlyle
Quelle actrice joue Ginette dans « Les Visiteurs » (1993) ? | Marie-Anne Chazel | Valérie Lemercier | Christina Ricci | Cameron Diaz | Julia Roberts // Aussi dans « Le père Noël est une ordure » (1982).
Quel rôle joue Marie-Anne Chazel dans « Les Visiteurs » (1993) ? | Ginette | Béatrice de Montmirail | Morticia | Falbala | Deloris
== dra 1990 1 Les Évadés
Quel acteur joue Andy Dufresne dans « Les Évadés » (1994) ? | Tim Robbins | Morgan Freeman | Bob Gunton | Kevin Costner | Robert De Niro // Aussi dans « La Guerre des mondes » (2005).
Quel rôle joue Tim Robbins dans « Les Évadés » (1994) ? | Andy Dufresne | Red | Le directeur Norton | John Caffey | Le lieutenant Dan
Dans quel film Tim Robbins joue-t-il Andy Dufresne ? | Les Évadés | La Guerre des mondes | Le Dernier des Mohicans | Titanic | Braveheart // Sorti en 1994.
Quel acteur joue Red dans « Les Évadés » (1994) ? | Morgan Freeman | Tim Robbins | Bob Gunton | Ethan Hawke | Hugh Grant // Aussi dans « Lucy » (2014).
Quel rôle joue Morgan Freeman dans « Les Évadés » (1994) ? | Red | Andy Dufresne | Le directeur Norton | Miguel | Jimmy Conway
Dans quel film Morgan Freeman joue-t-il Red ? | Les Évadés | Million Dollar Baby | Lucy | Titanic | Thelma et Louise // Sorti en 1994.
Quel film réunit Tim Robbins et Morgan Freeman ? | Les Évadés | Forrest Gump | Cyrano de Bergerac | Titanic | La Liste de Schindler // Sorti en 1994.
== dra 1990 2 Les Évadés
Quel acteur joue le directeur Norton dans « Les Évadés » (1994) ? | Bob Gunton | Tim Robbins | Morgan Freeman | Patrick McGoohan | Richard Gere
Quel rôle joue Bob Gunton dans « Les Évadés » (1994) ? | Le directeur Norton | Andy Dufresne | Red | Charles | Sam Rothstein
== pol 1990 1 Léon
{Plante en pot}{Verre de lait}Quel acteur joue ce tueur à gages au grand cœur ? | Jean Reno | Gary Oldman | Vincent Cassel | Alain Delon | Tchéky Karyo // « Léon », de Luc Besson.
== pol,act 1990 1 Léon
Quel acteur joue Léon dans « Léon » (1994) ? | Jean Reno | Gary Oldman | Danny Aiello | Patrick Swayze | Val Kilmer // Aussi dans « Les Rivières pourpres » (2000).
Quelle actrice joue Mathilda dans « Léon » (1994) ? | Natalie Portman | Frances McDormand | Catherine McCormack | Jamie Lee Curtis | Carrie-Anne Moss // Aussi dans « Star Wars, épisode I : La Menace fantôme » (1999).
Quel rôle joue Natalie Portman dans « Léon » (1994) ? | Mathilda | Tyler | Marge Gunderson | Lori | Lilly
Dans quel film Natalie Portman joue-t-elle Mathilda ? | Léon | Black Swan | Star Wars, épisode I : La Menace fantôme | Rush Hour | Point Break // Sorti en 1994.
Quel film réunit Jean Reno et Natalie Portman ? | Léon | Point Break | Rush Hour | Volte-face | Le Fugitif // Sorti en 1994.
== pol,act 1990 2 Léon
Quel acteur joue Norman Stansfield dans « Léon » (1994) ? | Gary Oldman | Jean Reno | Danny Aiello | Patrick Swayze | Jackie Chan // Aussi dans « Dracula » (1992).
Quel rôle joue Gary Oldman dans « Léon » (1994) ? | Norman Stansfield | Tony | Bodhi | Chris Shiherlis | Castor Troy
== pol,act 1990 3 Léon
Quel acteur joue Tony dans « Léon » (1994) ? | Danny Aiello | Jean Reno | Gary Oldman | Nicolas Cage | Keanu Reeves
Quel rôle joue Danny Aiello dans « Léon » (1994) ? | Tony | Norman Stansfield | Samuel Gerard | L'inspecteur Lee | Bodhi
== com 1990 1 Madame Doubtfire
Quel acteur joue Daniel Hillard dans « Madame Doubtfire » (1993) ? | Robin Williams | Pierce Brosnan | Arnold Schwarzenegger | Richard Anconina | Joe Pesci // Aussi dans « La Nuit au musée » (2006).
Quel rôle joue Robin Williams dans « Madame Doubtfire » (1993) ? | Daniel Hillard | Stu | Gomez | William Thacker | L'agent J
Dans quel film Robin Williams joue-t-il Daniel Hillard ? | Madame Doubtfire | La Nuit au musée | Hook ou la Revanche du capitaine Crochet | Astérix et Obélix contre César | La Famille Addams // Sorti en 1993.
Quelle actrice joue Miranda dans « Madame Doubtfire » (1993) ? | Sally Field | Catherine O'Hara | Marion Cotillard | Christina Ricci | Andie MacDowell // Aussi dans « Forrest Gump » (1994).
Quel rôle joue Sally Field dans « Madame Doubtfire » (1993) ? | Miranda | Lilly | Patricia | Tina Carlyle | Odile Deray
Dans quel film Sally Field joue-t-elle Miranda ? | Madame Doubtfire | Forrest Gump | Un jour sans fin | Quatre mariages et un enterrement | Pretty Woman // Sorti en 1993.
Quel film réunit Robin Williams et Sally Field ? | Madame Doubtfire | Men in Black | Pretty Woman | Astérix et Obélix contre César | Sister Act // Sorti en 1993.
== com 1990 2 Madame Doubtfire
Quel acteur joue Stu dans « Madame Doubtfire » (1993) ? | Pierce Brosnan | Robin Williams | Christopher Lloyd | Roberto Benigni | Dominique Farrugia // Aussi dans « GoldenEye » (1995).
Quel rôle joue Pierce Brosnan dans « Madame Doubtfire » (1993) ? | Stu | Daniel Hillard | Le Duc | Le lieutenant Dan | Christian de Neuvillette
Quelle actrice joue à la fois dans « Madame Doubtfire » et dans « Forrest Gump » ? | Sally Field | Robin Wright | Catherine Frot | Anjelica Huston | Anne Brochet
== com 1990 1 Maman, j'ai raté l'avion !
Quel acteur joue Kevin McCallister dans « Maman, j'ai raté l'avion ! » (1990) ? | Macaulay Culkin | Joe Pesci | Daniel Stern | Hugh Grant | Will Smith
Quel rôle joue Macaulay Culkin dans « Maman, j'ai raté l'avion ! » (1990) ? | Kevin McCallister | Harry | Marv | Jesus Quintana | Harry Tasker
Dans quel film Macaulay Culkin joue-t-il Kevin McCallister ? | Maman, j'ai raté l'avion ! | Un Indien dans la ville | Quatre mariages et un enterrement | La Cité de la peur | Sister Act // Sorti en 1990.
Quel acteur joue Harry dans « Maman, j'ai raté l'avion ! » (1990) ? | Joe Pesci | Macaulay Culkin | Daniel Stern | Harvey Keitel | Gottfried John // Aussi dans « Raging Bull » (1980).
Quel rôle joue Joe Pesci dans « Maman, j'ai raté l'avion ! » (1990) ? | Harry | Kevin McCallister | Marv | Stéphane | Carl Showalter
Dans quel film Joe Pesci joue-t-il Harry ? | Maman, j'ai raté l'avion ! | Les Affranchis | Raging Bull | Rush Hour | La Cité de la peur // Sorti en 1990.
Quel film réunit Macaulay Culkin et Joe Pesci ? | Maman, j'ai raté l'avion ! | The Big Lebowski | La Vérité si je mens ! | Un Indien dans la ville | Fargo // Sorti en 1990.
{Pizza}{Avion}Quel enfant acteur est oublié par sa famille à Noël ? | Macaulay Culkin | Haley Joel Osment | Elijah Wood | Edward Furlong | Daniel Radcliffe // « Maman, j'ai raté l'avion ! ».
== com 1990 2 Maman, j'ai raté l'avion !
Quel acteur joue Marv dans « Maman, j'ai raté l'avion ! » (1990) ? | Daniel Stern | Macaulay Culkin | Joe Pesci | Christian Clavier | Jackie Chan
Quel rôle joue Daniel Stern dans « Maman, j'ai raté l'avion ! » (1990) ? | Marv | Kevin McCallister | Harry | Vince LaRocca | Ted
== com 1990 3 Maman, j'ai raté l'avion !
Quelle actrice joue Kate McCallister dans « Maman, j'ai raté l'avion ! » (1990) ? | Catherine O'Hara | Chantal Lauby | Cameron Diaz | Anjelica Huston | Valérie Lemercier
Quel rôle joue Catherine O'Hara dans « Maman, j'ai raté l'avion ! » (1990) ? | Kate McCallister | Carrie | Lilly | Kat Harvey | Odile Deray
== com 1990 1 Mary à tout prix
Quelle actrice joue Mary dans « Mary à tout prix » (1998) ? | Cameron Diaz | Jamie Lee Curtis | Whoopi Goldberg | Robin Wright | Catherine O'Hara // Aussi dans « The Mask » (1994).
Quel acteur joue Ted dans « Mary à tout prix » (1998) ? | Ben Stiller | Matt Dillon | Alain Chabat | Hugh Grant | Jacques Villeret // Aussi dans « Zoolander » (2001).
Quel rôle joue Ben Stiller dans « Mary à tout prix » (1998) ? | Ted | Pat Healy | Richard | Kevin McCallister | L'agent K
Dans quel film Ben Stiller joue-t-il Ted ? | Mary à tout prix | La Nuit au musée | Zoolander | Fargo | Madame Doubtfire // Sorti en 1998.
Quel film réunit Cameron Diaz et Ben Stiller ? | Mary à tout prix | La Cité de la peur | Casper | La Famille Addams | Coup de foudre à Notting Hill // Sorti en 1998.
== com 1990 2 Mary à tout prix
Quel acteur joue Pat Healy dans « Mary à tout prix » (1998) ? | Matt Dillon | Ben Stiller | Hugh Grant | Thierry Lhermitte | Tom Hanks
Quel rôle joue Matt Dillon dans « Mary à tout prix » (1998) ? | Pat Healy | Ted | Le docteur Harvey | Lloyd Christmas | William Thacker
== sf,act 1990 1 Matrix
Quel acteur joue Neo dans « Matrix » (1999) ? | Keanu Reeves | Laurence Fishburne | Hugo Weaving | Sylvester Stallone | Will Smith // Aussi dans « John Wick » (2014).
Quel rôle joue Keanu Reeves dans « Matrix » (1999) ? | Neo | Morpheus | L'agent Smith | L'agent J | Steven Hiller
Dans quel film Keanu Reeves joue-t-il Neo ? | Matrix | John Wick | Speed | Demolition Man | Men in Black // Sorti en 1999.
Quel film réunit Keanu Reeves et Laurence Fishburne ? | Matrix | Le Cinquième Élément | Armageddon | Terminator 2 : Le Jugement dernier | Independence Day // Sorti en 1999.
Quel acteur a refusé le rôle de Neo dans « Matrix » pour tourner « Wild Wild West » ? | Will Smith | Tom Cruise | Brad Pitt | Johnny Depp | Nicolas Cage
== sf,act 1990 2 Matrix
Quel acteur joue Morpheus dans « Matrix » (1999) ? | Laurence Fishburne | Keanu Reeves | Hugo Weaving | Chris Tucker | Wesley Snipes
Quel rôle joue Laurence Fishburne dans « Matrix » (1999) ? | Morpheus | Neo | L'agent Smith | Harry Stamper | Simon Phoenix
Dans quel film Laurence Fishburne joue-t-il Morpheus ? | Matrix | Demolition Man | Terminator 2 : Le Jugement dernier | Le Cinquième Élément | Independence Day // Sorti en 1999.
Quelle actrice joue Trinity dans « Matrix » (1999) ? | Carrie-Anne Moss | Sandra Bullock | Linda Hamilton | Liv Tyler | Sharon Stone // Aussi dans « Memento » (2000).
Quel rôle joue Carrie-Anne Moss dans « Matrix » (1999) ? | Trinity | Leeloo | Sarah Connor | Lori | La princesse Isabelle
== sf,act 1990 3 Matrix
Quel acteur joue l'agent Smith dans « Matrix » (1999) ? | Hugo Weaving | Keanu Reeves | Laurence Fishburne | Will Smith | Arnold Schwarzenegger
Quel rôle joue Hugo Weaving dans « Matrix » (1999) ? | L'agent Smith | Neo | Morpheus | Steven Hiller | Korben Dallas
== act 1990 1 Men in Black
Quel acteur joue à la fois dans « Men in Black » et dans « Le Fugitif » ? | Tommy Lee Jones | Harrison Ford | Will Smith | Samy Naceri | Arnold Schwarzenegger
== sf 1990 1 Men in Black
{Lunettes de soleil}{Extraterrestre}Quel acteur et rappeur joue l'agent J ? | Will Smith | Tommy Lee Jones | Chris Tucker | Ice Cube | Jamie Foxx // « Men in Black ».
== sf,act 1990 1 Men in Black
Quel acteur joue à la fois dans « Men in Black » et dans « Independence Day » ? | Will Smith | Vincent D'Onofrio | Bill Pullman | Samy Naceri | Sylvester Stallone
== sf,com,act 1990 1 Men in Black
Quel acteur joue l'agent J dans « Men in Black » (1997) ? | Will Smith | Tommy Lee Jones | Vincent D'Onofrio | Arnold Schwarzenegger | Jackie Chan // Aussi dans « À la recherche du bonheur » (2006).
Quel rôle joue Will Smith dans « Men in Black » (1997) ? | L'agent J | L'agent K | Edgar | Douglas Quaid | Harry Tasker
Dans quel film Will Smith joue-t-il l'agent J ? | Men in Black | À la recherche du bonheur | I, Robot | Total Recall | True Lies // Sorti en 1997.
Quel acteur joue l'agent K dans « Men in Black » (1997) ? | Tommy Lee Jones | Will Smith | Vincent D'Onofrio | Frédéric Diefenthal | Laurence Fishburne // Aussi dans « No Country for Old Men » (2007).
Quel rôle joue Tommy Lee Jones dans « Men in Black » (1997) ? | L'agent K | L'agent J | Edgar | Le T-800 | Harry Stamper
Dans quel film Tommy Lee Jones joue-t-il l'agent K ? | Men in Black | No Country for Old Men | Le Fugitif | Armageddon | Taxi // Sorti en 1997.
Quel film réunit Will Smith et Tommy Lee Jones ? | Men in Black | Armageddon | True Lies | Rush Hour | Demolition Man // Sorti en 1997.
== sf,com,act 1990 2 Men in Black
Quel acteur joue Edgar dans « Men in Black » (1997) ? | Vincent D'Onofrio | Will Smith | Tommy Lee Jones | Jackie Chan | Jeff Goldblum
Quel rôle joue Vincent D'Onofrio dans « Men in Black » (1997) ? | Edgar | L'agent J | L'agent K | Zorg | L'inspecteur Lee
== sf,com,act 1990 3 Men in Black
Quelle actrice joue Laurel Weaver dans « Men in Black » (1997) ? | Linda Fiorentino | Sharon Stone | Milla Jovovich | Jamie Lee Curtis | Sandra Bullock
Quel rôle joue Linda Fiorentino dans « Men in Black » (1997) ? | Laurel Weaver | Lori | Petra | Sarah Connor | Leeloo
== hor 1990 1 Misery
Quelle actrice joue Annie Wilkes dans « Misery » (1990) ? | Kathy Bates | Jennifer Love Hewitt | Neve Campbell | Toni Collette | Winona Ryder // Aussi dans « Titanic » (1997).
Quel rôle joue Kathy Bates dans « Misery » (1990) ? | Annie Wilkes | Tracy Mills | Sidney Prescott | Katrina Van Tassel | Helen Lyle
Dans quel film Kathy Bates joue-t-elle Annie Wilkes ? | Misery | Titanic | Le Silence des agneaux | Entretien avec un vampire | Scream // Sorti en 1990.
Quel acteur joue Paul Sheldon dans « Misery » (1990) ? | James Caan | Tom Cruise | Bruce Willis | David Arquette | Gary Oldman // Aussi dans « Le Parrain » (1972).
Quel rôle joue James Caan dans « Misery » (1990) ? | Paul Sheldon | Van Helsing | David Mills | Jack Crawford | Seth Gecko
Dans quel film James Caan joue-t-il Paul Sheldon ? | Misery | Le Parrain | Rollerball | Seven | Une nuit en enfer // Sorti en 1990.
Quel film réunit Kathy Bates et James Caan ? | Misery | Entretien avec un vampire | Sixième Sens | Le Silence des agneaux | Scream // Sorti en 1990.
== hor 1990 2 Misery
{Marteau}{Livre}Quelle actrice a reçu l'Oscar pour ce rôle terrifiant ? | Kathy Bates | Glenn Close | Sharon Stone | Sigourney Weaver | Susan Sarandon // « Misery ».
== act 1990 1 Mission : Impossible
Quel acteur joue Ethan Hunt dans « Mission : Impossible » (1996) ? | Tom Cruise | Jon Voight | Jean Reno | Gary Oldman | Keanu Reeves // Aussi dans « Edge of Tomorrow » (2014).
Quel rôle joue Tom Cruise dans « Mission : Impossible » (1996) ? | Ethan Hunt | Jim Phelps | Franz Krieger | Douglas Quaid | Le shérif de Nottingham
Dans quel film Tom Cruise joue-t-il Ethan Hunt ? | Mission : Impossible | Entretien avec un vampire | Legend | Total Recall | True Lies // Sorti en 1996.
Quel acteur joue Jim Phelps dans « Mission : Impossible » (1996) ? | Jon Voight | Tom Cruise | Jean Reno | Bernard Farcy | Patrick Swayze // Aussi dans « Délivrance » (1972).
Quel rôle joue Jon Voight dans « Mission : Impossible » (1996) ? | Jim Phelps | Ethan Hunt | Franz Krieger | Chris Shiherlis | Rick O'Connell
Dans quel film Jon Voight joue-t-il Jim Phelps ? | Mission : Impossible | Tomb Raider | Délivrance | Rock | Armageddon // Sorti en 1996.
Quel film réunit Tom Cruise et Jon Voight ? | Mission : Impossible | Matrix | Le Masque de Zorro | Men in Black | Demolition Man // Sorti en 1996.
== act 1990 2 Mission : Impossible
Quel acteur joue Franz Krieger dans « Mission : Impossible » (1996) ? | Jean Reno | Tom Cruise | Jon Voight | Danny Aiello | Dennis Hopper // Aussi dans « Tais-toi ! » (2003).
Quel rôle joue Jean Reno dans « Mission : Impossible » (1996) ? | Franz Krieger | Ethan Hunt | Jim Phelps | Seth Gecko | Le shérif de Nottingham
Quel acteur joue à la fois dans « Mission : Impossible » et dans « Léon » ? | Jean Reno | Gary Oldman | Tom Cruise | Ed Harris | Samuel L. Jackson
== act 1990 3 Mission : Impossible
Quelle actrice joue Claire Phelps dans « Mission : Impossible » (1996) ? | Emmanuelle Béart | Sandra Bullock | Jamie Lee Curtis | Catherine McCormack | Carrie-Anne Moss
Quel rôle joue Emmanuelle Béart dans « Mission : Impossible » (1996) ? | Claire Phelps | Melina | Helen Tasker | Grace Stamper | Sarah Connor
== dra 1990 1 Philadelphia
Quel acteur joue Andrew Beckett dans « Philadelphia » (1993) ? | Tom Hanks | Denzel Washington | Antonio Banderas | Mel Gibson | Ben Kingsley // Aussi dans « Elvis » (2022).
Quel rôle joue Tom Hanks dans « Philadelphia » (1993) ? | Andrew Beckett | Joe Miller | Miguel | Paul Edgecomb | Jack Dawson
Dans quel film Tom Hanks joue-t-il Andrew Beckett ? | Philadelphia | Da Vinci Code | Arrête-moi si tu peux | Le Dernier des Mohicans | Casino // Sorti en 1993.
Quel acteur joue Joe Miller dans « Philadelphia » (1993) ? | Denzel Washington | Tom Hanks | Antonio Banderas | Robert De Niro | Kevin Costner // Aussi dans « Training Day » (2001).
Quel rôle joue Denzel Washington dans « Philadelphia » (1993) ? | Joe Miller | Andrew Beckett | Miguel | Le lieutenant Dan | Jerome Morrow
Dans quel film Denzel Washington joue-t-il Joe Miller ? | Philadelphia | Gladiator II | American Gangster | La Haine | Pretty Woman // Sorti en 1993.
Quel film réunit Tom Hanks et Denzel Washington ? | Philadelphia | Ghost | Edward aux mains d'argent | La Reine Margot | Casino // Sorti en 1993.
== dra 1990 2 Philadelphia
Quel acteur joue Miguel dans « Philadelphia » (1993) ? | Antonio Banderas | Tom Hanks | Denzel Washington | Gary Sinise | Hugh Grant // Aussi dans « Entretien avec un vampire » (1994).
Quel rôle joue Antonio Banderas dans « Philadelphia » (1993) ? | Miguel | Andrew Beckett | Joe Miller | L'inspecteur Slocumb | Charles
== act 1990 1 Point Break
Quel acteur joue à la fois dans « Point Break » et dans « Matrix » ? | Keanu Reeves | Patrick Swayze | Laurence Fishburne | Jean Reno | Nicolas Cage
== act,pol 1990 1 Point Break
Quel acteur joue Bodhi dans « Point Break » (1991) ? | Patrick Swayze | Keanu Reeves | Gary Busey | Jean Reno | Chris Tucker // Aussi dans « Ghost » (1990).
Quel rôle joue Patrick Swayze dans « Point Break » (1991) ? | Bodhi | Johnny Utah | Angelo Pappas | Vincent Hanna | Sean Archer
Dans quel film Patrick Swayze joue-t-il Bodhi ? | Point Break | Ghost | Dirty Dancing | Rush Hour | Le Fugitif // Sorti en 1991.
Quel acteur joue Johnny Utah dans « Point Break » (1991) ? | Keanu Reeves | Patrick Swayze | Gary Busey | Al Pacino | Harrison Ford // Aussi dans « Dracula » (1992).
Quel rôle joue Keanu Reeves dans « Point Break » (1991) ? | Johnny Utah | Bodhi | Angelo Pappas | Sean Archer | L'inspecteur Lee
Dans quel film Keanu Reeves joue-t-il Johnny Utah ? | Point Break | Dracula | Matrix | Rush Hour | Volte-face // Sorti en 1991.
Quel film réunit Patrick Swayze et Keanu Reeves ? | Point Break | Le Fugitif | Léon | Rush Hour | Volte-face // Sorti en 1991.
== act,pol 1990 2 Point Break
Quelle actrice joue Tyler dans « Point Break » (1991) ? | Lori Petty | Natalie Portman | Sandra Bullock | Famke Janssen | Christina Ricci
Quel rôle joue Lori Petty dans « Point Break » (1991) ? | Tyler | Sarah Connor | Annie | Lilly | Mia Wallace
Quel acteur joue Angelo Pappas dans « Point Break » (1991) ? | Gary Busey | Patrick Swayze | Keanu Reeves | Jackie Chan | John Travolta // Aussi dans « L'Arme fatale » (1987).
Quel rôle joue Gary Busey dans « Point Break » (1991) ? | Angelo Pappas | Bodhi | Johnny Utah | Neil McCauley | Norman Stansfield
== com,dra 1990 1 Pretty Woman
Quelle actrice joue Vivian Ward dans « Pretty Woman » (1990) ? | Julia Roberts | Andie MacDowell | Anne Brochet | Anjelica Huston | Lauren Holly // Aussi dans « Erin Brockovich, seule contre tous » (2000).
Quel rôle joue Julia Roberts dans « Pretty Woman » (1990) ? | Vivian Ward | Jenny | Anna Scott | Roxane | La princesse Isabelle
Dans quel film Julia Roberts joue-t-elle Vivian Ward ? | Pretty Woman | Hook ou la Revanche du capitaine Crochet | Erin Brockovich, seule contre tous | Quatre mariages et un enterrement | Forrest Gump // Sorti en 1990.
Quel film réunit Julia Roberts et Richard Gere ? | Pretty Woman | Quatre mariages et un enterrement | Forrest Gump | Cyrano de Bergerac | Casino // Sorti en 1990.
Quelle actrice joue à la fois dans « Pretty Woman » et dans « Coup de foudre à Notting Hill » ? | Julia Roberts | Andie MacDowell | Cameron Diaz | Anjelica Huston | Marion Cotillard
== com,dra 1990 2 Pretty Woman
Quel acteur joue Edward Lewis dans « Pretty Woman » (1990) ? | Richard Gere | Hugh Grant | Tom Hanks | Vincent Perez | Daniel Auteuil
Quel rôle joue Richard Gere dans « Pretty Woman » (1990) ? | Edward Lewis | William Thacker | Christian de Neuvillette | Le lieutenant Dan | L'inspecteur Lee
Dans quel film Richard Gere joue-t-il Edward Lewis ? | Pretty Woman | Forrest Gump | Coup de foudre à Notting Hill | Quatre mariages et un enterrement | Cyrano de Bergerac // Sorti en 1990.
== pol 1990 1 Pulp Fiction
Quel acteur joue Vincent Vega dans « Pulp Fiction » (1994) ? | John Travolta | Samuel L. Jackson | Bruce Willis | Tim Roth | Keanu Reeves // Aussi dans « Carrie au bal du diable » (1976).
Quel rôle joue John Travolta dans « Pulp Fiction » (1994) ? | Vincent Vega | Jules Winnfield | Butch | Tony | Nick Curran
Dans quel film John Travolta joue-t-il Vincent Vega ? | Pulp Fiction | La Fièvre du samedi soir | Grease | Le Fugitif | Basic Instinct // Sorti en 1994.
Quel acteur joue Jules Winnfield dans « Pulp Fiction » (1994) ? | Samuel L. Jackson | John Travolta | Bruce Willis | Ray Liotta | Anthony Hopkins // Aussi dans « Star Wars, épisode III : La Revanche des Sith » (2005).
Quel rôle joue Samuel L. Jackson dans « Pulp Fiction » (1994) ? | Jules Winnfield | Vincent Vega | Butch | Nick Curran | Neil McCauley
Dans quel film Samuel L. Jackson joue-t-il Jules Winnfield ? | Pulp Fiction | Django Unchained | Une journée en enfer | Le Silence des agneaux | Rush Hour // Sorti en 1994.
Quel film réunit John Travolta et Samuel L. Jackson ? | Pulp Fiction | Fargo | The Big Lebowski | Basic Instinct | Léon // Sorti en 1994.
{Montre}{Hamburger}Quelle actrice danse avec John Travolta dans ce film de 1994 ? | Uma Thurman | Sharon Stone | Rosanna Arquette | Michelle Pfeiffer | Salma Hayek // « Pulp Fiction ».
== pol 1990 2 Pulp Fiction
Quelle actrice joue Mia Wallace dans « Pulp Fiction » (1994) ? | Uma Thurman | Frances McDormand | Lorraine Bracco | Sharon Stone | Christina Ricci // Aussi dans « Bienvenue à Gattaca » (1997).
Quel rôle joue Uma Thurman dans « Pulp Fiction » (1994) ? | Mia Wallace | Katrina Van Tassel | Marge Gunderson | Kim | Roxane
Quel acteur joue Butch dans « Pulp Fiction » (1994) ? | Bruce Willis | John Travolta | Samuel L. Jackson | Kevin Spacey | Harrison Ford // Aussi dans « Une journée en enfer » (1995).
Quel rôle joue Bruce Willis dans « Pulp Fiction » (1994) ? | Butch | Vincent Vega | Jules Winnfield | Bodhi | Tony
Quel acteur joue Winston Wolfe dans « Pulp Fiction » (1994) ? | Harvey Keitel | John Travolta | Samuel L. Jackson | Robert De Niro | Danny Aiello // Aussi dans « Sister Act » (1992).
== pol 1990 3 Pulp Fiction
Quel acteur joue à la fois dans « Pulp Fiction » et dans « Reservoir Dogs » ? | Harvey Keitel | John Travolta | Samuel L. Jackson | William H. Macy | Harrison Ford
== com,dra 1990 1 Quatre mariages et un enterrement
Quel acteur joue Charles dans « Quatre mariages et un enterrement » (1994) ? | Hugh Grant | Rhys Ifans | Vincent Perez | Richard Gere | Tom Hanks // Aussi dans « Wonka » (2023).
Quel rôle joue Hugh Grant dans « Quatre mariages et un enterrement » (1994) ? | Charles | Le comte de Guiche | Spike | Andrew Beckett | Itzhak Stern
Dans quel film Hugh Grant joue-t-il Charles ? | Quatre mariages et un enterrement | Coup de foudre à Notting Hill | Le Journal de Bridget Jones | Forrest Gump | Cyrano de Bergerac // Sorti en 1994.
Quelle actrice joue Carrie dans « Quatre mariages et un enterrement » (1994) ? | Andie MacDowell | Julia Roberts | Robin Wright | Maggie Smith | Catherine Frot // Aussi dans « Greystoke, la légende de Tarzan » (1984).
Quel rôle joue Andie MacDowell dans « Quatre mariages et un enterrement » (1994) ? | Carrie | Roxane | Vivian Ward | Jenny | Anna Scott
Dans quel film Andie MacDowell joue-t-elle Carrie ? | Quatre mariages et un enterrement | Greystoke, la légende de Tarzan | Un jour sans fin | Cyrano de Bergerac | Pretty Woman // Sorti en 1994.
Quel film réunit Hugh Grant et Andie MacDowell ? | Quatre mariages et un enterrement | Cyrano de Bergerac | Forrest Gump | Pretty Woman | Thelma et Louise // Sorti en 1994.
== pol 1990 2 Reservoir Dogs
Quel acteur joue M. White dans « Reservoir Dogs » (1992) ? | Harvey Keitel | Tim Roth | Michael Madsen | Patrick Swayze | Kevin Spacey // Aussi dans « Taxi Driver » (1976).
Quel rôle joue Harvey Keitel dans « Reservoir Dogs » (1992) ? | M. White | M. Orange | M. Blonde | David Mills | Jack Crawford
Dans quel film Harvey Keitel joue-t-il M. White ? | Reservoir Dogs | Thelma et Louise | Taxi Driver | Pulp Fiction | Le Fugitif // Sorti en 1992.
Quel film réunit Harvey Keitel et Tim Roth ? | Reservoir Dogs | Point Break | Heat | Usual Suspects | Le Fugitif // Sorti en 1992.
== pol 1990 3 Reservoir Dogs
Quel acteur joue M. Orange dans « Reservoir Dogs » (1992) ? | Tim Roth | Harvey Keitel | Michael Madsen | Jackie Chan | Michael Douglas
Quel rôle joue Tim Roth dans « Reservoir Dogs » (1992) ? | M. Orange | M. White | M. Blonde | James Carter | Nick Curran
Dans quel film Tim Roth joue-t-il M. Orange ? | Reservoir Dogs | Pulp Fiction | Sleepy Hollow | Le Fugitif | Les Affranchis // Sorti en 1992.
Quel acteur joue M. Blonde dans « Reservoir Dogs » (1992) ? | Michael Madsen | Harvey Keitel | Tim Roth | Robert De Niro | Jean Reno
Quel rôle joue Michael Madsen dans « Reservoir Dogs » (1992) ? | M. Blonde | M. White | M. Orange | Nicky Santoro | Tony
Quel acteur joue M. Pink dans « Reservoir Dogs » (1992) ? | Steve Buscemi | Harvey Keitel | Tim Roth | Tommy Lee Jones | Johnny Depp // Aussi dans « Les Ailes de l'enfer » (1997).
Quel rôle joue Steve Buscemi dans « Reservoir Dogs » (1992) ? | M. Pink | M. White | M. Orange | David Mills | Vincent Vega
== ave 1990 1 Robin des Bois, prince des voleurs
Quel acteur joue à la fois dans « Robin des Bois, prince des voleurs » et dans « Danse avec les loups » ? | Kevin Costner | Morgan Freeman | Alan Rickman | Brendan Fraser | Anthony Hopkins
== ave,act 1990 1 Robin des Bois, prince des voleurs
Quel acteur joue Robin de Locksley dans « Robin des Bois, prince des voleurs » (1991) ? | Kevin Costner | Alan Rickman | Morgan Freeman | Brendan Fraser | Antonio Banderas // Aussi dans « Bodyguard » (1992).
Quel acteur joue le shérif de Nottingham dans « Robin des Bois, prince des voleurs » (1991) ? | Alan Rickman | Kevin Costner | Morgan Freeman | Anthony Hopkins | Brendan Fraser // Aussi dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011).
Quel rôle joue Alan Rickman dans « Robin des Bois, prince des voleurs » (1991) ? | Le shérif de Nottingham | Azeem | Alejandro Murrieta | Rick O'Connell | John Dunbar
Dans quel film Alan Rickman joue-t-il le shérif de Nottingham ? | Robin des Bois, prince des voleurs | Harry Potter à l'école des sorciers | Harry Potter et les Reliques de la Mort : 2e partie | Braveheart | La Momie // Sorti en 1991.
Quel film réunit Kevin Costner et Alan Rickman ? | Robin des Bois, prince des voleurs | Braveheart | La Momie | Le Masque de Zorro | Cyrano de Bergerac // Sorti en 1991.
== ave,act 1990 2 Robin des Bois, prince des voleurs
Quel acteur joue Azeem dans « Robin des Bois, prince des voleurs » (1991) ? | Morgan Freeman | Kevin Costner | Alan Rickman | Antonio Banderas | Patrick McGoohan // Aussi dans « Les Évadés » (1994).
Quel rôle joue Morgan Freeman dans « Robin des Bois, prince des voleurs » (1991) ? | Azeem | Le shérif de Nottingham | Rick O'Connell | Cyrus le Virus | Simon Phoenix
Quelle actrice joue Marianne dans « Robin des Bois, prince des voleurs » (1991) ? | Mary Elizabeth Mastrantonio | Famke Janssen | Natalie Portman | Sharon Stone | Emmanuelle Béart // Aussi dans « Scarface » (1983).
Quel rôle joue Mary Elizabeth Mastrantonio dans « Robin des Bois, prince des voleurs » (1991) ? | Marianne | La princesse Isabelle | Evelyn | Leeloo | Judy
== act 1990 2 Rock
Quel acteur joue John Mason dans « Rock » (1996) ? | Sean Connery | Nicolas Cage | Ed Harris | Jean Reno | Keanu Reeves // Aussi dans « Highlander » (1986).
Quel rôle joue Sean Connery dans « Rock » (1996) ? | John Mason | Stanley Goodspeed | Le général Hummel | Le T-800 | Richard Gecko
Dans quel film Sean Connery joue-t-il John Mason ? | Rock | Indiana Jones et la Dernière Croisade | Les Incorruptibles | Mission : Impossible | Independence Day // Sorti en 1996.
Quel acteur joue Stanley Goodspeed dans « Rock » (1996) ? | Nicolas Cage | Sean Connery | Ed Harris | Samy Naceri | Bruce Willis // Aussi dans « Volte-face » (1997).
Quel rôle joue Nicolas Cage dans « Rock » (1996) ? | Stanley Goodspeed | John Mason | Le général Hummel | Korben Dallas | Cyrus le Virus
Dans quel film Nicolas Cage joue-t-il Stanley Goodspeed ? | Rock | Volte-face | Les Ailes de l'enfer | Le Masque de Zorro | GoldenEye // Sorti en 1996.
Quel film réunit Sean Connery et Nicolas Cage ? | Rock | Speed | GoldenEye | Bodyguard | Rush Hour // Sorti en 1996.
== act 1990 3 Rock
Quel acteur joue le général Hummel dans « Rock » (1996) ? | Ed Harris | Sean Connery | Nicolas Cage | Danny Aiello | Tommy Lee Jones // Aussi dans « Un homme d'exception » (2001).
Quel rôle joue Ed Harris dans « Rock » (1996) ? | Le général Hummel | John Mason | Stanley Goodspeed | Harry Stamper | James Bond
== act,com,pol 1990 1 Rush Hour
Quel acteur joue l'inspecteur Lee dans « Rush Hour » (1998) ? | Jackie Chan | Chris Tucker | Al Pacino | Gary Oldman | Patrick Swayze
Quel rôle joue Jackie Chan dans « Rush Hour » (1998) ? | L'inspecteur Lee | James Carter | Sean Archer | Daniel | Richard Kimble
Dans quel film Jackie Chan joue-t-il l'inspecteur Lee ? | Rush Hour | The Big Lebowski | Point Break | Taxi | True Lies // Sorti en 1998.
Quel acteur joue James Carter dans « Rush Hour » (1998) ? | Chris Tucker | Jackie Chan | Arnold Schwarzenegger | John Travolta | Robert De Niro // Aussi dans « Le Cinquième Élément » (1997).
Quel rôle joue Chris Tucker dans « Rush Hour » (1998) ? | James Carter | L'inspecteur Lee | Johnny Utah | Gib | Jerry Lundegaard
Dans quel film Chris Tucker joue-t-il James Carter ? | Rush Hour | Le Cinquième Élément | Le Fugitif | Men in Black | The Big Lebowski // Sorti en 1998.
Quel film réunit Jackie Chan et Chris Tucker ? | Rush Hour | True Lies | Taxi | Léon | Le Fugitif // Sorti en 1998.
== act 1990 2 Rush Hour
Quel acteur joue à la fois dans « Rush Hour » et dans « Le Cinquième Élément » ? | Chris Tucker | Jackie Chan | Bruce Willis | Bernard Farcy | Will Smith
== hor 1990 1 Scream
Quelle actrice joue Sidney Prescott dans « Scream » (1996) ? | Neve Campbell | Courteney Cox | Drew Barrymore | Jodie Foster | Gwyneth Paltrow
Quel rôle joue Neve Campbell dans « Scream » (1996) ? | Sidney Prescott | Gale Weathers | Casey Becker | Julie James | Katrina Van Tassel
Dans quel film Neve Campbell joue-t-elle Sidney Prescott ? | Scream | Entretien avec un vampire | Seven | Sixième Sens | Le Silence des agneaux // Sorti en 1996.
Quel film réunit Neve Campbell et Courteney Cox ? | Scream | Dracula | Misery | Sleepy Hollow | Souviens-toi... l'été dernier // Sorti en 1996.
{Téléphone}{Fantôme}Quelle actrice est la première victime de ce film de 1996 ? | Drew Barrymore | Neve Campbell | Courteney Cox | Sarah Michelle Gellar | Jennifer Love Hewitt // « Scream ».
== hor 1990 2 Scream
Quelle actrice joue Gale Weathers dans « Scream » (1996) ? | Courteney Cox | Neve Campbell | Drew Barrymore | Kirsten Dunst | Christina Ricci
Quel rôle joue Courteney Cox dans « Scream » (1996) ? | Gale Weathers | Sidney Prescott | Casey Becker | Helen Shivers | Lynn Sear
Dans quel film Courteney Cox joue-t-elle Gale Weathers ? | Scream | Misery | Dracula | Une nuit en enfer | Le Silence des agneaux // Sorti en 1996.
Quel acteur joue Dewey dans « Scream » (1996) ? | David Arquette | Skeet Ulrich | George Clooney | Keanu Reeves | Bruce Willis
Quel rôle joue David Arquette dans « Scream » (1996) ? | Dewey | Billy Loomis | Ray | Hannibal Lecter | Malcolm Crowe
Quelle actrice joue Casey Becker dans « Scream » (1996) ? | Drew Barrymore | Neve Campbell | Courteney Cox | Jennifer Love Hewitt | Kathy Bates // Aussi dans « E.T., l'extra-terrestre » (1982).
Quel rôle joue Drew Barrymore dans « Scream » (1996) ? | Casey Becker | Sidney Prescott | Gale Weathers | Julie James | Katrina Van Tassel
== hor 1990 3 Scream
Quel acteur joue Billy Loomis dans « Scream » (1996) ? | Skeet Ulrich | David Arquette | Anthony Hopkins | Christopher Walken | Brad Pitt
== pol,hor 1990 1 Seven
Quel acteur joue David Mills dans « Seven » (1995) ? | Brad Pitt | Morgan Freeman | Kevin Spacey | Johnny Depp | John Turturro // Aussi dans « Troie » (2004).
Quel rôle joue Brad Pitt dans « Seven » (1995) ? | David Mills | William Somerset | John Doe | Hannibal Lecter | Ichabod Crane
Dans quel film Brad Pitt joue-t-il David Mills ? | Seven | Thelma et Louise | F1, le film | Le Silence des agneaux | Sleepy Hollow // Sorti en 1995.
Quel acteur joue William Somerset dans « Seven » (1995) ? | Morgan Freeman | Brad Pitt | Kevin Spacey | Anthony Hopkins | Danny Aiello // Aussi dans « Bruce tout-puissant » (2003).
Quel rôle joue Morgan Freeman dans « Seven » (1995) ? | William Somerset | David Mills | John Doe | Hannibal Lecter | Ichabod Crane
Dans quel film Morgan Freeman joue-t-il William Somerset ? | Seven | Robin des Bois, prince des voleurs | Les Évadés | Sleepy Hollow | Le Silence des agneaux // Sorti en 1995.
Quel film réunit Brad Pitt et Morgan Freeman ? | Seven | Le Silence des agneaux | Sleepy Hollow | Dracula | The Big Lebowski // Sorti en 1995.
== pol 1990 2 Seven
Quel acteur joue à la fois dans « Seven » et dans « Usual Suspects » ? | Kevin Spacey | Benicio del Toro | Chazz Palminteri | Scott Glenn | Johnny Depp
== pol,hor 1990 2 Seven
Quel acteur joue John Doe dans « Seven » (1995) ? | Kevin Spacey | Brad Pitt | Morgan Freeman | Johnny Depp | Jackie Chan // Aussi dans « Usual Suspects » (1995).
Quel rôle joue Kevin Spacey dans « Seven » (1995) ? | John Doe | David Mills | William Somerset | Ichabod Crane | Hannibal Lecter
Quelle actrice joue Tracy Mills dans « Seven » (1995) ? | Gwyneth Paltrow | Christina Ricci | Virginia Madsen | Sharon Stone | Toni Collette // Aussi dans « Iron Man » (2008).
Quel rôle joue Gwyneth Paltrow dans « Seven » (1995) ? | Tracy Mills | Clarice Starling | Casey Becker | Julie James | Claudia
== com 1990 1 Sister Act
Quelle actrice joue Deloris dans « Sister Act » (1992) ? | Whoopi Goldberg | Maggie Smith | Julianne Moore | Christina Ricci | Cameron Diaz // Aussi dans « Ghost » (1990).
Quel rôle joue Whoopi Goldberg dans « Sister Act » (1992) ? | Deloris | La mère supérieure | Béatrice de Montmirail | Tina Carlyle | Roxane
Dans quel film Whoopi Goldberg joue-t-elle Deloris ? | Sister Act | Ghost | Coup de foudre à Notting Hill | The Big Lebowski | Dumb and Dumber // Sorti en 1992.
Quelle actrice joue la mère supérieure dans « Sister Act » (1992) ? | Maggie Smith | Whoopi Goldberg | Catherine O'Hara | Catherine Frot | Robin Wright // Aussi dans « Harry Potter à l'école des sorciers » (2001).
Quel rôle joue Maggie Smith dans « Sister Act » (1992) ? | La mère supérieure | Deloris | Mary Swanson | Morticia | Laurel Weaver
Dans quel film Maggie Smith joue-t-elle la mère supérieure ? | Sister Act | Harry Potter à l'école des sorciers | The Big Lebowski | True Lies | Astérix et Obélix contre César // Sorti en 1992.
Quel film réunit Whoopi Goldberg et Maggie Smith ? | Sister Act | Forrest Gump | Madame Doubtfire | Rush Hour | Mary à tout prix // Sorti en 1992.
== com 1990 2 Sister Act
Quel acteur joue Vince LaRocca dans « Sister Act » (1992) ? | Harvey Keitel | Richard Anconina | Vincent D'Onofrio | Jean Reno | Thierry Lhermitte // Aussi dans « Taxi Driver » (1976).
Quel rôle joue Harvey Keitel dans « Sister Act » (1992) ? | Vince LaRocca | Edward Lewis | Lloyd Christmas | Walter Sobchak | Daniel
== hor,fan 1990 1 Sixième Sens
Quel acteur joue Malcolm Crowe dans « Sixième Sens » (1999) ? | Bruce Willis | Haley Joel Osment | Tom Cruise | Johnny Depp | Keanu Reeves // Aussi dans « Une journée en enfer » (1995).
Quel rôle joue Bruce Willis dans « Sixième Sens » (1999) ? | Malcolm Crowe | Cole Sear | Van Helsing | Lestat | Dewey
Dans quel film Bruce Willis joue-t-il Malcolm Crowe ? | Sixième Sens | Armageddon | Piège de cristal | Sleepy Hollow | Entretien avec un vampire // Sorti en 1999.
Quel film réunit Bruce Willis et Haley Joel Osment ? | Sixième Sens | Entretien avec un vampire | Dracula | Sleepy Hollow | Scream // Sorti en 1999.
== hor,fan 1990 2 Sixième Sens
Quel acteur joue Cole Sear dans « Sixième Sens » (1999) ? | Haley Joel Osment | Bruce Willis | Anthony Hopkins | Brad Pitt | Christopher Walken
Quel rôle joue Haley Joel Osment dans « Sixième Sens » (1999) ? | Cole Sear | Malcolm Crowe | Ichabod Crane | Lestat | Jonathan Harker
Dans quel film Haley Joel Osment joue-t-il Cole Sear ? | Sixième Sens | Entretien avec un vampire | Dracula | Sleepy Hollow | Seven // Sorti en 1999.
Quelle actrice joue Lynn Sear dans « Sixième Sens » (1999) ? | Toni Collette | Kirsten Dunst | Christina Ricci | Winona Ryder | Virginia Madsen // Aussi dans « Little Miss Sunshine » (2006).
Quel rôle joue Toni Collette dans « Sixième Sens » (1999) ? | Lynn Sear | Mina | Claudia | Julie James | Evelyn
== fan,hor,pol 1990 1 Sleepy Hollow
Quel acteur joue Ichabod Crane dans « Sleepy Hollow » (1999) ? | Johnny Depp | Christopher Walken | Tom Cruise | Gary Oldman | Morgan Freeman // Aussi dans « Alice au pays des merveilles » (2010).
Quel rôle joue Johnny Depp dans « Sleepy Hollow » (1999) ? | Ichabod Crane | Le Cavalier sans tête | Louis | Malcolm Crowe | Jonathan Harker
Dans quel film Johnny Depp joue-t-il Ichabod Crane ? | Sleepy Hollow | Charlie et la Chocolaterie | Le Crime de l'Orient-Express | Le Silence des agneaux | Entretien avec un vampire // Sorti en 1999.
Quelle actrice joue Katrina Van Tassel dans « Sleepy Hollow » (1999) ? | Christina Ricci | Gwyneth Paltrow | Kirsten Dunst | Winona Ryder | Toni Collette // Aussi dans « La Famille Addams » (1991).
Quel rôle joue Christina Ricci dans « Sleepy Hollow » (1999) ? | Katrina Van Tassel | Clarice Starling | Tracy Mills | Catherine Tramell | Annie Wilkes
Dans quel film Christina Ricci joue-t-elle Katrina Van Tassel ? | Sleepy Hollow | La Famille Addams | Casper | Le Silence des agneaux | Entretien avec un vampire // Sorti en 1999.
Quel film réunit Johnny Depp et Christina Ricci ? | Sleepy Hollow | Sixième Sens | Dracula | Seven | Entretien avec un vampire // Sorti en 1999.
== fan,hor,pol 1990 2 Sleepy Hollow
Quel acteur joue le Cavalier sans tête dans « Sleepy Hollow » (1999) ? | Christopher Walken | Johnny Depp | Anthony Hopkins | Brad Pitt | Tom Cruise // Aussi dans « Arrête-moi si tu peux » (2002).
Quel rôle joue Christopher Walken dans « Sleepy Hollow » (1999) ? | Le Cavalier sans tête | Ichabod Crane | John Doe | Hannibal Lecter | Armand
== hor 1990 2 Souviens-toi... l'été dernier
Quelle actrice joue Julie James dans « Souviens-toi... l'été dernier » (1997) ? | Jennifer Love Hewitt | Sarah Michelle Gellar | Virginia Madsen | Gwyneth Paltrow | Salma Hayek
Quel rôle joue Jennifer Love Hewitt dans « Souviens-toi... l'été dernier » (1997) ? | Julie James | Helen Shivers | Clarice Starling | Tracy Mills | Mina
Dans quel film Jennifer Love Hewitt joue-t-elle Julie James ? | Souviens-toi... l'été dernier | Sleepy Hollow | Scream | Sixième Sens | Seven // Sorti en 1997.
Quel film réunit Jennifer Love Hewitt et Sarah Michelle Gellar ? | Souviens-toi... l'été dernier | Sixième Sens | Candyman | Entretien avec un vampire | Misery // Sorti en 1997.
== hor 1990 3 Souviens-toi... l'été dernier
Quelle actrice joue Helen Shivers dans « Souviens-toi... l'été dernier » (1997) ? | Sarah Michelle Gellar | Jennifer Love Hewitt | Christina Ricci | Kathy Bates | Winona Ryder
Quel rôle joue Sarah Michelle Gellar dans « Souviens-toi... l'été dernier » (1997) ? | Helen Shivers | Julie James | Tracy Mills | Clarice Starling | Sidney Prescott
Dans quel film Sarah Michelle Gellar joue-t-elle Helen Shivers ? | Souviens-toi... l'été dernier | Une nuit en enfer | Scream | Dracula | Entretien avec un vampire // Sorti en 1997.
Quel acteur joue Ray dans « Souviens-toi... l'été dernier » (1997) ? | Freddie Prinze Jr. | Ryan Phillippe | Johnny Depp | Harvey Keitel | James Caan
Quel rôle joue Freddie Prinze Jr. dans « Souviens-toi... l'été dernier » (1997) ? | Ray | Barry | Hannibal Lecter | Dewey | Van Helsing
Quel acteur joue Barry dans « Souviens-toi... l'été dernier » (1997) ? | Ryan Phillippe | Freddie Prinze Jr. | Anthony Hopkins | Brad Pitt | Harvey Keitel
Quel rôle joue Ryan Phillippe dans « Souviens-toi... l'été dernier » (1997) ? | Barry | Ray | David Mills | Hannibal Lecter | Seth Gecko
== act 1990 1 Speed
Quel acteur joue Jack Traven dans « Speed » (1994) ? | Keanu Reeves | Dennis Hopper | Frédéric Diefenthal | John Travolta | Nicolas Cage // Aussi dans « John Wick » (2014).
Quel rôle joue Keanu Reeves dans « Speed » (1994) ? | Jack Traven | Howard Payne | Jim Phelps | Simon Phoenix | Steven Hiller
Dans quel film Keanu Reeves joue-t-il Jack Traven ? | Speed | Dracula | Matrix | Le Fugitif | Taxi // Sorti en 1994.
Quelle actrice joue Annie dans « Speed » (1994) ? | Sandra Bullock | Carrie-Anne Moss | Jamie Lee Curtis | Linda Fiorentino | Rachel Weisz // Aussi dans « Demolition Man » (1993).
Quel rôle joue Sandra Bullock dans « Speed » (1994) ? | Annie | Rachel Marron | Lilly | Helen Tasker | Xenia Onatopp
Dans quel film Sandra Bullock joue-t-elle Annie ? | Speed | Gravity | Demolition Man | Point Break | Terminator 2 : Le Jugement dernier // Sorti en 1994.
Quel film réunit Keanu Reeves et Sandra Bullock ? | Speed | Braveheart | GoldenEye | Robin des Bois, prince des voleurs | Les Ailes de l'enfer // Sorti en 1994.
Quel acteur joue à la fois dans « Speed » et dans « Point Break » ? | Keanu Reeves | Patrick Swayze | Gary Busey | Will Smith | Samuel L. Jackson
{Autobus}{Bombe}Quel acteur saute dans ce bus en 1994 ? | Keanu Reeves | Bruce Willis | Tom Cruise | Nicolas Cage | Brad Pitt // « Speed ».
== act 1990 2 Speed
Quel acteur joue Howard Payne dans « Speed » (1994) ? | Dennis Hopper | Keanu Reeves | Arnold Schwarzenegger | Samuel L. Jackson | John Travolta
Quel rôle joue Dennis Hopper dans « Speed » (1994) ? | Howard Payne | Jack Traven | Bodhi | Vincent Hanna | James Bond
== act 1990 3 Speed
Quelle actrice joue à la fois dans « Speed » et dans « Demolition Man » ? | Sandra Bullock | Rachel Weisz | Catherine McCormack | Milla Jovovich | Izabella Scorupco
== sf,ave 1990 1 Star Wars, épisode I : La Menace fantôme
Quel acteur joue Qui-Gon Jinn dans « Star Wars, épisode I : La Menace fantôme » (1999) ? | Liam Neeson | Ewan McGregor | Ray Park | Kurt Russell | Sam Neill // Aussi dans « Taken » (2008).
Quel rôle joue Liam Neeson dans « Star Wars, épisode I : La Menace fantôme » (1999) ? | Qui-Gon Jinn | Obi-Wan Kenobi | Dark Maul | Alan Grant | Jack O'Neill
Dans quel film Liam Neeson joue-t-il Qui-Gon Jinn ? | Star Wars, épisode I : La Menace fantôme | La Liste de Schindler | Taken | Stargate, la porte des étoiles | Jurassic Park // Sorti en 1999.
Quel acteur joue Obi-Wan Kenobi dans « Star Wars, épisode I : La Menace fantôme » (1999) ? | Ewan McGregor | Liam Neeson | Ray Park | Jeff Goldblum | Keanu Reeves // Aussi dans « Star Wars, épisode III : La Revanche des Sith » (2005).
Quel rôle joue Ewan McGregor dans « Star Wars, épisode I : La Menace fantôme » (1999) ? | Obi-Wan Kenobi | Qui-Gon Jinn | Dark Maul | Daniel Jackson | Alan Grant
Dans quel film Ewan McGregor joue-t-il Obi-Wan Kenobi ? | Star Wars, épisode I : La Menace fantôme | Big Fish | Stargate, la porte des étoiles | Jurassic Park | Braveheart // Sorti en 1999.
Quel film réunit Liam Neeson et Ewan McGregor ? | Star Wars, épisode I : La Menace fantôme | Stargate, la porte des étoiles | Jurassic Park | Bienvenue à Gattaca | Independence Day // Sorti en 1999.
== sf,ave 1990 2 Star Wars, épisode I : La Menace fantôme
Quelle actrice joue Padmé Amidala dans « Star Wars, épisode I : La Menace fantôme » (1999) ? | Natalie Portman | Linda Fiorentino | Anne Brochet | Linda Hamilton | Miou-Miou // Aussi dans « Léon » (1994).
Quel rôle joue Natalie Portman dans « Star Wars, épisode I : La Menace fantôme » (1999) ? | Padmé Amidala | Laurel Weaver | Kathryn Railly | Murron | Lenina Huxley
== sf,ave 1990 3 Star Wars, épisode I : La Menace fantôme
Quel acteur joue Dark Maul dans « Star Wars, épisode I : La Menace fantôme » (1999) ? | Ray Park | Liam Neeson | Ewan McGregor | Richard Attenborough | Kurt Russell
Quel rôle joue Ray Park dans « Star Wars, épisode I : La Menace fantôme » (1999) ? | Dark Maul | Qui-Gon Jinn | Obi-Wan Kenobi | Ian Malcolm | Jack O'Neill
Quel acteur joue Anakin Skywalker dans « Star Wars, épisode I : La Menace fantôme » (1999) ? | Jake Lloyd | Liam Neeson | Ewan McGregor | Kurt Russell | Sam Neill
== sf,ave 1990 2 Stargate, la porte des étoiles
Quel acteur joue Jack O'Neill dans « Stargate, la porte des étoiles » (1994) ? | Kurt Russell | James Spader | Ewan McGregor | Sam Neill | Jude Law // Aussi dans « The Thing » (1982).
Quel rôle joue Kurt Russell dans « Stargate, la porte des étoiles » (1994) ? | Jack O'Neill | Daniel Jackson | Qui-Gon Jinn | Alan Grant | L'agent J
Dans quel film Kurt Russell joue-t-il Jack O'Neill ? | Stargate, la porte des étoiles | New York 1997 | The Thing | Jurassic Park | Star Wars, épisode I : La Menace fantôme // Sorti en 1994.
Quel film réunit Kurt Russell et James Spader ? | Stargate, la porte des étoiles | Jurassic Park | Star Wars, épisode I : La Menace fantôme | Le Masque de Zorro | Robin des Bois, prince des voleurs // Sorti en 1994.
== sf,ave 1990 3 Stargate, la porte des étoiles
Quel acteur joue Daniel Jackson dans « Stargate, la porte des étoiles » (1994) ? | James Spader | Kurt Russell | Ewan McGregor | Jeff Goldblum | Antonio Banderas
Quel rôle joue James Spader dans « Stargate, la porte des étoiles » (1994) ? | Daniel Jackson | Jack O'Neill | Obi-Wan Kenobi | Alan Grant | Le shérif de Nottingham
Dans quel film James Spader joue-t-il Daniel Jackson ? | Stargate, la porte des étoiles | Star Wars, épisode I : La Menace fantôme | Jurassic Park | Astérix et Obélix contre César | Un Indien dans la ville // Sorti en 1994.
== act,com 1990 1 Taxi
Quel acteur joue Daniel dans « Taxi » (1998) ? | Samy Naceri | Frédéric Diefenthal | Bernard Farcy | Chris Tucker | Arnold Schwarzenegger
Quel rôle joue Samy Naceri dans « Taxi » (1998) ? | Daniel | Émilien | Le commissaire Gibert | L'inspecteur Lee | L'agent J
Dans quel film Samy Naceri joue-t-il Daniel ? | Taxi | True Lies | Men in Black | Rush Hour | Pretty Woman // Sorti en 1998.
Quel film réunit Samy Naceri et Frédéric Diefenthal ? | Taxi | Men in Black | True Lies | Rush Hour | Point Break // Sorti en 1998.
== act,com 1990 2 Taxi
Quel acteur joue Émilien dans « Taxi » (1998) ? | Frédéric Diefenthal | Samy Naceri | Bernard Farcy | Arnold Schwarzenegger | Tommy Lee Jones
Quel rôle joue Frédéric Diefenthal dans « Taxi » (1998) ? | Émilien | Daniel | Le commissaire Gibert | L'agent J | L'inspecteur Lee
Dans quel film Frédéric Diefenthal joue-t-il Émilien ? | Taxi | Rush Hour | True Lies | Men in Black | Rock // Sorti en 1998.
Quelle actrice joue Lilly dans « Taxi » (1998) ? | Marion Cotillard | Emma Sjöberg | Jamie Lee Curtis | Linda Fiorentino | Rachel Weisz // Aussi dans « Inception » (2010).
Quel rôle joue Marion Cotillard dans « Taxi » (1998) ? | Lilly | Petra | Helen Tasker | Elena | Tina Carlyle
== act,com 1990 3 Taxi
Quel acteur joue le commissaire Gibert dans « Taxi » (1998) ? | Bernard Farcy | Samy Naceri | Frédéric Diefenthal | Chris Tucker | Arnold Schwarzenegger
Quel rôle joue Bernard Farcy dans « Taxi » (1998) ? | Le commissaire Gibert | Daniel | Émilien | Harry Tasker | James Carter
Quelle actrice joue Petra dans « Taxi » (1998) ? | Emma Sjöberg | Marion Cotillard | Jamie Lee Curtis | Chantal Lauby | Miou-Miou
== sf,act 1990 1 Terminator 2 : Le Jugement dernier
Quel acteur joue le T-800 dans « Terminator 2 : Le Jugement dernier » (1991) ? | Arnold Schwarzenegger | Edward Furlong | Robert Patrick | Will Smith | Bruce Willis // Aussi dans « True Lies » (1994).
Quel rôle joue Arnold Schwarzenegger dans « Terminator 2 : Le Jugement dernier » (1991) ? | Le T-800 | John Connor | Le T-1000 | Douglas Quaid | John Spartan
Dans quel film Arnold Schwarzenegger joue-t-il le T-800 ? | Terminator 2 : Le Jugement dernier | Conan le Barbare | Predator | Demolition Man | Armageddon // Sorti en 1991.
Quelle actrice joue Sarah Connor dans « Terminator 2 : Le Jugement dernier » (1991) ? | Linda Hamilton | Milla Jovovich | Sharon Stone | Linda Fiorentino | Liv Tyler // Aussi dans « Terminator » (1984).
Quel rôle joue Linda Hamilton dans « Terminator 2 : Le Jugement dernier » (1991) ? | Sarah Connor | Melina | Laurel Weaver | Grace Stamper | Lenina Huxley
Dans quel film Linda Hamilton joue-t-elle Sarah Connor ? | Terminator 2 : Le Jugement dernier | Armageddon | Men in Black | Total Recall | Independence Day // Sorti en 1991.
Quel film réunit Arnold Schwarzenegger et Linda Hamilton ? | Terminator 2 : Le Jugement dernier | Matrix | Men in Black | Demolition Man | Independence Day // Sorti en 1991.
Quel acteur joue à la fois dans « Terminator 2 : Le Jugement dernier » et dans « Total Recall » ? | Arnold Schwarzenegger | Edward Furlong | Robert Patrick | Bruce Willis | Will Smith
== sf,act 1990 2 Terminator 2 : Le Jugement dernier
Quel acteur joue John Connor dans « Terminator 2 : Le Jugement dernier » (1991) ? | Edward Furlong | Arnold Schwarzenegger | Robert Patrick | Keanu Reeves | Bruce Willis
Quel rôle joue Edward Furlong dans « Terminator 2 : Le Jugement dernier » (1991) ? | John Connor | Le T-800 | Le T-1000 | Zorg | A.J. Frost
== sf,act 1990 3 Terminator 2 : Le Jugement dernier
Quel acteur joue le T-1000 dans « Terminator 2 : Le Jugement dernier » (1991) ? | Robert Patrick | Arnold Schwarzenegger | Edward Furlong | Sylvester Stallone | Bruce Willis
Quel rôle joue Robert Patrick dans « Terminator 2 : Le Jugement dernier » (1991) ? | Le T-1000 | Le T-800 | John Connor | Simon Phoenix | A.J. Frost
== com,pol 1990 1 The Big Lebowski
Quel acteur joue le Duc dans « The Big Lebowski » (1998) ? | Jeff Bridges | John Goodman | Steve Buscemi | Jackie Chan | Alain Chabat // Aussi dans « Iron Man » (2008).
Quel rôle joue Jeff Bridges dans « The Big Lebowski » (1998) ? | Le Duc | Walter Sobchak | Donny | Jerry Lundegaard | L'inspecteur Lee
Dans quel film Jeff Bridges joue-t-il le Duc ? | The Big Lebowski | Iron Man | King Kong | Fargo | Rush Hour // Sorti en 1998.
Quel acteur joue Walter Sobchak dans « The Big Lebowski » (1998) ? | John Goodman | Jeff Bridges | Steve Buscemi | Jackie Chan | Bill Pullman // Aussi dans « The Artist » (2011).
Quel rôle joue John Goodman dans « The Big Lebowski » (1998) ? | Walter Sobchak | Le Duc | Donny | Jerry Lundegaard | L'inspecteur Lee
Dans quel film John Goodman joue-t-il Walter Sobchak ? | The Big Lebowski | The Artist | Rush Hour | Fargo | Quatre mariages et un enterrement // Sorti en 1998.
Quel film réunit Jeff Bridges et John Goodman ? | The Big Lebowski | Fargo | Rush Hour | True Lies | Coup de foudre à Notting Hill // Sorti en 1998.
== com,pol 1990 2 The Big Lebowski
Quelle actrice joue Maude Lebowski dans « The Big Lebowski » (1998) ? | Julianne Moore | Frances McDormand | Cameron Diaz | Natalie Portman | Miou-Miou // Aussi dans « Les Fils de l'homme » (2006).
Quel acteur joue Donny dans « The Big Lebowski » (1998) ? | Steve Buscemi | Jeff Bridges | John Goodman | William H. Macy | Will Smith // Aussi dans « Les Ailes de l'enfer » (1997).
Quel rôle joue Steve Buscemi dans « The Big Lebowski » (1998) ? | Donny | Le Duc | Walter Sobchak | Jerry Lundegaard | L'inspecteur Lee
Quel acteur joue Jesus Quintana dans « The Big Lebowski » (1998) ? | John Turturro | Jeff Bridges | John Goodman | Jackie Chan | Arnold Schwarzenegger // Aussi dans « Transformers » (2007).
== com,pol 1990 3 The Big Lebowski
Quel acteur joue à la fois dans « The Big Lebowski » et dans « Fargo » ? | Steve Buscemi | William H. Macy | Jeff Bridges | Jackie Chan | Scott Glenn
== pol 1990 3 The Big Lebowski
Quel acteur joue à la fois dans « The Big Lebowski » et dans « Reservoir Dogs » ? | Steve Buscemi | John Turturro | Jeff Bridges | William H. Macy | Chris Tucker
== com 1990 1 The Mask
Quel acteur joue à la fois dans « The Mask » et dans « Dumb and Dumber » ? | Jim Carrey | Jeff Daniels | Peter Greene | Christopher Lloyd | Christian Clavier
Quelle actrice joue à la fois dans « The Mask » et dans « Mary à tout prix » ? | Cameron Diaz | Marie-Anne Chazel | Christina Ricci | Anjelica Huston | Kirsten Dunst
== fan,com 1990 1 The Mask
Quel acteur joue Stanley Ipkiss dans « The Mask » (1994) ? | Jim Carrey | Peter Greene | Christopher Lloyd | Gérard Depardieu | Bill Murray // Aussi dans « Eternal Sunshine of the Spotless Mind » (2004).
Quel rôle joue Jim Carrey dans « The Mask » (1994) ? | Stanley Ipkiss | Dorian Tyrell | Gomez | Harry Dunne | Rick O'Connell
Dans quel film Jim Carrey joue-t-il Stanley Ipkiss ? | The Mask | Dumb and Dumber | Eternal Sunshine of the Spotless Mind | Casper | Les Visiteurs // Sorti en 1994.
Quelle actrice joue Tina Carlyle dans « The Mask » (1994) ? | Cameron Diaz | Christina Ricci | Andie MacDowell | Valérie Lemercier | Laetitia Casta // Aussi dans « Mary à tout prix » (1998).
Quel rôle joue Cameron Diaz dans « The Mask » (1994) ? | Tina Carlyle | Rita | Ginette | Morticia | Kim
Dans quel film Cameron Diaz joue-t-elle Tina Carlyle ? | The Mask | Mary à tout prix | Un jour sans fin | Astérix et Obélix contre César | Casper // Sorti en 1994.
Quel film réunit Jim Carrey et Cameron Diaz ? | The Mask | Astérix et Obélix contre César | Casper | Un jour sans fin | Les Visiteurs // Sorti en 1994.
Quel acteur est célèbre pour son visage élastique dans « The Mask » ? | Jim Carrey | Robin Williams | Ben Stiller | Adam Sandler | Mike Myers
== fan,com 1990 2 The Mask
Quel acteur joue Dorian Tyrell dans « The Mask » (1994) ? | Peter Greene | Jim Carrey | Gottfried John | Jean Reno | Raúl Juliá
Quel rôle joue Peter Greene dans « The Mask » (1994) ? | Dorian Tyrell | Stanley Ipkiss | Le docteur Harvey | Godefroy de Montmirail | Detritus
== dra 1990 1 Thelma et Louise
Quelle actrice joue Louise dans « Thelma et Louise » (1991) ? | Susan Sarandon | Geena Davis | Winona Ryder | Mary McDonnell | Demi Moore // Aussi dans « Les Sorcières d'Eastwick » (1987).
Quelle actrice joue Thelma dans « Thelma et Louise » (1991) ? | Geena Davis | Susan Sarandon | Madeleine Stowe | Sophie Marceau | Isabelle Adjani // Aussi dans « La Mouche » (1986).
Quel film réunit Susan Sarandon et Geena Davis ? | Thelma et Louise | La Liste de Schindler | Bodyguard | La Reine Margot | Philadelphia // Sorti en 1991.
== dra 1990 2 Thelma et Louise
Quel acteur joue J.D. dans « Thelma et Louise » (1991) ? | Brad Pitt | Harvey Keitel | Patrick Swayze | Matt Damon | Richard Gere // Aussi dans « Bullet Train » (2022).
Quel rôle joue Brad Pitt dans « Thelma et Louise » (1991) ? | J.D. | L'inspecteur Slocumb | Jack Dawson | Nicky Santoro | William Wallace
Quel acteur joue l'inspecteur Slocumb dans « Thelma et Louise » (1991) ? | Harvey Keitel | Brad Pitt | Graham Greene | Wes Studi | Hugh Grant // Aussi dans « Pulp Fiction » (1994).
Quel rôle joue Harvey Keitel dans « Thelma et Louise » (1991) ? | L'inspecteur Slocumb | J.D. | Nicky Santoro | Christian de Neuvillette | Sean Maguire
== dra 1990 1 Titanic
Quel acteur joue Jack Dawson dans « Titanic » (1997) ? | Leonardo DiCaprio | Billy Zane | Wes Bentley | Michael Clarke Duncan | Matt Damon // Aussi dans « Inception » (2010).
Quel rôle joue Leonardo DiCaprio dans « Titanic » (1997) ? | Jack Dawson | Caledon Hockley | Le lieutenant Dan | Hubert | Joe Miller
Dans quel film Leonardo DiCaprio joue-t-il Jack Dawson ? | Titanic | Le Loup de Wall Street | Killers of the Flower Moon | La Reine Margot | Le Dernier des Mohicans // Sorti en 1997.
Quelle actrice joue Rose dans « Titanic » (1997) ? | Kate Winslet | Kathy Bates | Mena Suvari | Whitney Houston | Sharon Stone // Aussi dans « Eternal Sunshine of the Spotless Mind » (2004).
Quel rôle joue Kate Winslet dans « Titanic » (1997) ? | Rose | Molly Brown | Carolyn Burnham | Anna Scott | Dressée avec le poing
Dans quel film Kate Winslet joue-t-elle Rose ? | Titanic | Eternal Sunshine of the Spotless Mind | Braveheart | Cyrano de Bergerac | Casino // Sorti en 1997.
Quel film réunit Leonardo DiCaprio et Kate Winslet ? | Titanic | Bienvenue à Gattaca | Casino | La Reine Margot | Bodyguard // Sorti en 1997.
{Paquebot}{Glaçon}Quel acteur gagne son billet pour ce bateau au poker ? | Leonardo DiCaprio | Matt Damon | Brad Pitt | Billy Zane | Johnny Depp // « Titanic ».
== dra 1990 2 Titanic
Quel acteur joue Caledon Hockley dans « Titanic » (1997) ? | Billy Zane | Leonardo DiCaprio | Robert De Niro | Tim Robbins | Michael Clarke Duncan
Quel rôle joue Billy Zane dans « Titanic » (1997) ? | Caledon Hockley | Jack Dawson | Paul Edgecomb | Œil-de-Faucon | Frank Farmer
Quelle actrice joue Molly Brown dans « Titanic » (1997) ? | Kathy Bates | Kate Winslet | Winona Ryder | Whoopi Goldberg | Geena Davis // Aussi dans « Misery » (1990).
Quel rôle joue Kathy Bates dans « Titanic » (1997) ? | Molly Brown | Rose | Cora Munro | Karen Hill | Jenny
== sf,act 1990 1 Total Recall
Quel acteur joue Douglas Quaid dans « Total Recall » (1990) ? | Arnold Schwarzenegger | Ian Holm | Keanu Reeves | Bruce Willis | Jeff Goldblum // Aussi dans « Terminator 2 : Le Jugement dernier » (1991).
Quel rôle joue Arnold Schwarzenegger dans « Total Recall » (1990) ? | Douglas Quaid | Korben Dallas | David Levinson | Neo | Harry Stamper
Dans quel film Arnold Schwarzenegger joue-t-il Douglas Quaid ? | Total Recall | Commando | True Lies | Le Cinquième Élément | Matrix // Sorti en 1990.
Quelle actrice joue Lori dans « Total Recall » (1990) ? | Sharon Stone | Rachel Ticotin | Sandra Bullock | Milla Jovovich | Linda Hamilton // Aussi dans « Basic Instinct » (1992).
Quel rôle joue Sharon Stone dans « Total Recall » (1990) ? | Lori | Melina | Trinity | Sarah Connor | Santanico Pandemonium
Dans quel film Sharon Stone joue-t-elle Lori ? | Total Recall | Basic Instinct | Casino | Demolition Man | Matrix // Sorti en 1990.
Quel film réunit Arnold Schwarzenegger et Sharon Stone ? | Total Recall | Men in Black | Demolition Man | Le Cinquième Élément | Independence Day // Sorti en 1990.
== sf,act 1990 2 Total Recall
Quelle actrice joue Melina dans « Total Recall » (1990) ? | Rachel Ticotin | Sharon Stone | Carrie-Anne Moss | Liv Tyler | Linda Fiorentino
Quel rôle joue Rachel Ticotin dans « Total Recall » (1990) ? | Melina | Lori | Sarah Connor | Trinity | Grace Stamper
== act 1990 1 True Lies
Quel acteur joue à la fois dans « True Lies » et dans « Terminator 2 : Le Jugement dernier » ? | Arnold Schwarzenegger | Robert Patrick | Edward Furlong | Will Smith | Frédéric Diefenthal
== act,com 1990 1 True Lies
Quel acteur joue Harry Tasker dans « True Lies » (1994) ? | Arnold Schwarzenegger | Tom Arnold | Samy Naceri | Jackie Chan | Quentin Tarantino // Aussi dans « Total Recall » (1990).
Quel rôle joue Arnold Schwarzenegger dans « True Lies » (1994) ? | Harry Tasker | Gib | James Carter | Daniel | L'agent J
Dans quel film Arnold Schwarzenegger joue-t-il Harry Tasker ? | True Lies | Commando | Total Recall | Taxi | Men in Black // Sorti en 1994.
Quelle actrice joue Helen Tasker dans « True Lies » (1994) ? | Jamie Lee Curtis | Emma Sjöberg | Catherine Zeta-Jones | Christina Ricci | Rachel Weisz // Aussi dans « Un fauteuil pour deux » (1983).
Quel rôle joue Jamie Lee Curtis dans « True Lies » (1994) ? | Helen Tasker | Laurel Weaver | Lilly | Annie | Lenina Huxley
Dans quel film Jamie Lee Curtis joue-t-elle Helen Tasker ? | True Lies | À couteaux tirés | Halloween, la nuit des masques | Rush Hour | Men in Black // Sorti en 1994.
Quel film réunit Arnold Schwarzenegger et Jamie Lee Curtis ? | True Lies | Taxi | Men in Black | Rush Hour | Le Fugitif // Sorti en 1994.
== act,com 1990 2 True Lies
Quel acteur joue Gib dans « True Lies » (1994) ? | Tom Arnold | Arnold Schwarzenegger | Frédéric Diefenthal | Will Smith | Jim Carrey
Quel rôle joue Tom Arnold dans « True Lies » (1994) ? | Gib | Harry Tasker | L'inspecteur Lee | L'agent J | Daniel
== com 1990 1 Un Indien dans la ville
Quel acteur joue à la fois dans « Un Indien dans la ville » et dans « Le Dîner de cons » ? | Thierry Lhermitte | Daniel Prévost | Francis Huster | Christian Clavier | Gérard Depardieu
== com,ave 1990 1 Un Indien dans la ville
Quel acteur joue Stéphane dans « Un Indien dans la ville » (1994) ? | Thierry Lhermitte | Ludwig Briand | Patrick Timsit | Gérard Depardieu | Vincent Perez // Aussi dans « Les Ripoux » (1984).
Quel rôle joue Thierry Lhermitte dans « Un Indien dans la ville » (1994) ? | Stéphane | Mimi-Siku | Richard | Christian de Neuvillette | Detritus
Dans quel film Thierry Lhermitte joue-t-il Stéphane ? | Un Indien dans la ville | Les Bronzés font du ski | Le Dîner de cons | Cyrano de Bergerac | Astérix et Obélix contre César // Sorti en 1994.
Quel film réunit Thierry Lhermitte et Ludwig Briand ? | Un Indien dans la ville | Cyrano de Bergerac | Astérix et Obélix contre César | La Momie | Quatre mariages et un enterrement // Sorti en 1994.
== com,ave 1990 2 Un Indien dans la ville
Quel acteur joue Mimi-Siku dans « Un Indien dans la ville » (1994) ? | Ludwig Briand | Thierry Lhermitte | Patrick Timsit | Gérard Depardieu | Christian Clavier
Quel rôle joue Ludwig Briand dans « Un Indien dans la ville » (1994) ? | Mimi-Siku | Stéphane | Richard | Edward Lewis | Daniel Hillard
Dans quel film Ludwig Briand joue-t-il Mimi-Siku ? | Un Indien dans la ville | Cyrano de Bergerac | Astérix et Obélix contre César | Forrest Gump | Le Masque de Zorro // Sorti en 1994.
Quel acteur joue Richard dans « Un Indien dans la ville » (1994) ? | Patrick Timsit | Thierry Lhermitte | Ludwig Briand | Gérard Depardieu | Vincent Perez
Quel rôle joue Patrick Timsit dans « Un Indien dans la ville » (1994) ? | Richard | Stéphane | Mimi-Siku | Detritus | Christian de Neuvillette
Quelle actrice joue Patricia dans « Un Indien dans la ville » (1994) ? | Miou-Miou | Laetitia Casta | Jamie Lee Curtis | Anjelica Huston | Valérie Lemercier // Aussi dans « Les Valseuses » (1974).
Quel rôle joue Miou-Miou dans « Un Indien dans la ville » (1994) ? | Patricia | Falbala | Marlène Sasseur | Mary Swanson | Elena
== com 1990 1 Un jour sans fin
Quelle actrice joue à la fois dans « Un jour sans fin » et dans « Quatre mariages et un enterrement » ? | Andie MacDowell | Valérie Lemercier | Julia Roberts | Winona Ryder | Whoopi Goldberg
== com,fan 1990 1 Un jour sans fin
Quel acteur joue Phil Connors dans « Un jour sans fin » (1993) ? | Bill Murray | Christopher Lloyd | Bill Pullman | Jim Carrey | Jean Reno // Aussi dans « Tootsie » (1982).
Quel rôle joue Bill Murray dans « Un jour sans fin » (1993) ? | Phil Connors | Godefroy de Montmirail | Dorian Tyrell | Oncle Fétide | Le docteur Harvey
Dans quel film Bill Murray joue-t-il Phil Connors ? | Un jour sans fin | Tootsie | Bienvenue à Zombieland | The Mask | La Famille Addams // Sorti en 1993.
Quelle actrice joue Rita dans « Un jour sans fin » (1993) ? | Andie MacDowell | Laetitia Casta | Valérie Lemercier | Cameron Diaz | Christina Ricci // Aussi dans « Greystoke, la légende de Tarzan » (1984).
Quel rôle joue Andie MacDowell dans « Un jour sans fin » (1993) ? | Rita | Falbala | Tina Carlyle | Morticia | Béatrice de Montmirail
Dans quel film Andie MacDowell joue-t-elle Rita ? | Un jour sans fin | Greystoke, la légende de Tarzan | Quatre mariages et un enterrement | The Mask | Astérix et Obélix contre César // Sorti en 1993.
Quel film réunit Bill Murray et Andie MacDowell ? | Un jour sans fin | La Famille Addams | Les Visiteurs | The Mask | Astérix et Obélix contre César // Sorti en 1993.
== act 1990 1 Une journée en enfer
Quel acteur joue John McClane dans « Une journée en enfer » (1995) ? | Bruce Willis | Samuel L. Jackson | Jeremy Irons | Vincent D'Onofrio | Alan Rickman // Aussi dans « Sixième Sens » (1999).
Quel rôle joue Bruce Willis dans « Une journée en enfer » (1995) ? | John McClane | Zeus Carver | Simon Gruber | Le shérif de Nottingham | Rick O'Connell
Dans quel film Bruce Willis joue-t-il John McClane ? | Une journée en enfer | Armageddon | L'Armée des douze singes | Volte-face | Braveheart // Sorti en 1995.
Quel acteur joue Zeus Carver dans « Une journée en enfer » (1995) ? | Samuel L. Jackson | Bruce Willis | Jeremy Irons | Anthony Hopkins | John Travolta // Aussi dans « Star Wars, épisode III : La Revanche des Sith » (2005).
Quel rôle joue Samuel L. Jackson dans « Une journée en enfer » (1995) ? | Zeus Carver | John McClane | Simon Gruber | Korben Dallas | Norman Stansfield
Dans quel film Samuel L. Jackson joue-t-il Zeus Carver ? | Une journée en enfer | Kingsman : Services secrets | Pulp Fiction | Demolition Man | Braveheart // Sorti en 1995.
Quel film réunit Bruce Willis et Samuel L. Jackson ? | Une journée en enfer | Matrix | Independence Day | Taxi | True Lies // Sorti en 1995.
Quel acteur joue à la fois dans « Une journée en enfer » et dans « Armageddon » ? | Bruce Willis | Samuel L. Jackson | Ben Affleck | Anthony Hopkins | Arnold Schwarzenegger
== act 1990 2 Une journée en enfer
Quel acteur joue Simon Gruber dans « Une journée en enfer » (1995) ? | Jeremy Irons | Bruce Willis | Samuel L. Jackson | Nicolas Cage | Sylvester Stallone // Aussi dans « House of Gucci » (2021).
Quel rôle joue Jeremy Irons dans « Une journée en enfer » (1995) ? | Simon Gruber | John McClane | Zeus Carver | Vincent Hanna | Sean Archer
== hor,act 1990 2 Une nuit en enfer
Quel acteur joue Seth Gecko dans « Une nuit en enfer » (1996) ? | George Clooney | Quentin Tarantino | Harvey Keitel | Brendan Fraser | Arnold Schwarzenegger // Aussi dans « Gravity » (2013).
Quel rôle joue George Clooney dans « Une nuit en enfer » (1996) ? | Seth Gecko | Richard Gecko | Jacob Fuller | David Mills | Le général Hummel
Dans quel film George Clooney joue-t-il Seth Gecko ? | Une nuit en enfer | Gravity | Ocean's Eleven | True Lies | Taxi // Sorti en 1996.
Quel film réunit George Clooney et Quentin Tarantino ? | Une nuit en enfer | Rush Hour | La Momie | Dracula | Sleepy Hollow // Sorti en 1996.
== hor,act 1990 3 Une nuit en enfer
Quel acteur joue Richard Gecko dans « Une nuit en enfer » (1996) ? | Quentin Tarantino | George Clooney | Harvey Keitel | Antonio Banderas | Bruce Willis
Quel rôle joue Quentin Tarantino dans « Une nuit en enfer » (1996) ? | Richard Gecko | Seth Gecko | Jacob Fuller | David Levinson | Neo
Dans quel film Quentin Tarantino joue-t-il Richard Gecko ? | Une nuit en enfer | Braveheart | Entretien avec un vampire | Robin des Bois, prince des voleurs | Speed // Sorti en 1996.
Quelle actrice joue Santanico Pandemonium dans « Une nuit en enfer » (1996) ? | Salma Hayek | Marion Cotillard | Natalie Portman | Rachel Weisz | Linda Hamilton
Quel rôle joue Salma Hayek dans « Une nuit en enfer » (1996) ? | Santanico Pandemonium | Leeloo | Laurel Weaver | Julie James | Lynn Sear
Quel acteur joue Jacob Fuller dans « Une nuit en enfer » (1996) ? | Harvey Keitel | George Clooney | Quentin Tarantino | Arnold Schwarzenegger | Antonio Banderas // Aussi dans « Reservoir Dogs » (1992).
Quel rôle joue Harvey Keitel dans « Une nuit en enfer » (1996) ? | Jacob Fuller | Seth Gecko | Richard Gecko | Zeus Carver | Malcolm Crowe
== pol 1990 1 Usual Suspects
Quel acteur joue Verbal Kint dans « Usual Suspects » (1995) ? | Kevin Spacey | Gabriel Byrne | Chazz Palminteri | Patrick Swayze | Harvey Keitel // Aussi dans « American Beauty » (1999).
Quel rôle joue Kevin Spacey dans « Usual Suspects » (1995) ? | Verbal Kint | Dean Keaton | Dave Kujan | Ichabod Crane | Vincent Vega
Dans quel film Kevin Spacey joue-t-il Verbal Kint ? | Usual Suspects | Seven | American Beauty | Rush Hour | Casino // Sorti en 1995.
Quel film réunit Kevin Spacey et Gabriel Byrne ? | Usual Suspects | Le Fugitif | Basic Instinct | Reservoir Dogs | Sleepy Hollow // Sorti en 1995.
== pol 1990 2 Usual Suspects
Quel acteur joue Dean Keaton dans « Usual Suspects » (1995) ? | Gabriel Byrne | Kevin Spacey | Chazz Palminteri | Al Pacino | William H. Macy
Quel rôle joue Gabriel Byrne dans « Usual Suspects » (1995) ? | Dean Keaton | Verbal Kint | Dave Kujan | M. White | David Mills
Dans quel film Gabriel Byrne joue-t-il Dean Keaton ? | Usual Suspects | Fargo | The Big Lebowski | Volte-face | Sleepy Hollow // Sorti en 1995.
Quel acteur joue Dave Kujan dans « Usual Suspects » (1995) ? | Chazz Palminteri | Kevin Spacey | Gabriel Byrne | Robert De Niro | Harrison Ford
Quel rôle joue Chazz Palminteri dans « Usual Suspects » (1995) ? | Dave Kujan | Verbal Kint | Dean Keaton | Vincent Vega | Walter Sobchak
Quel acteur joue Fred Fenster dans « Usual Suspects » (1995) ? | Benicio del Toro | Kevin Spacey | Gabriel Byrne | Michael Madsen | Johnny Depp // Aussi dans « Une bataille après l'autre » (2025).
Quel rôle joue Benicio del Toro dans « Usual Suspects » (1995) ? | Fred Fenster | Verbal Kint | Dean Keaton | Carl Showalter | Vincent Vega
== act,pol 1990 1 Volte-face
Quel acteur joue Sean Archer dans « Volte-face » (1997) ? | John Travolta | Nicolas Cage | Gary Busey | Gary Oldman | Jackie Chan // Aussi dans « Grease » (1978).
Quel rôle joue John Travolta dans « Volte-face » (1997) ? | Sean Archer | Castor Troy | Bodhi | James Carter | Richard Kimble
Dans quel film John Travolta joue-t-il Sean Archer ? | Volte-face | La Fièvre du samedi soir | Pulp Fiction | Rush Hour | Point Break // Sorti en 1997.
Quel acteur joue Castor Troy dans « Volte-face » (1997) ? | Nicolas Cage | John Travolta | Al Pacino | Patrick Swayze | Harrison Ford // Aussi dans « Benjamin Gates et le Trésor des Templiers » (2004).
Quel rôle joue Nicolas Cage dans « Volte-face » (1997) ? | Castor Troy | Sean Archer | Richard Kimble | James Carter | Bodhi
Dans quel film Nicolas Cage joue-t-il Castor Troy ? | Volte-face | Les Ailes de l'enfer | Rock | Heat | Point Break // Sorti en 1997.
Quel film réunit John Travolta et Nicolas Cage ? | Volte-face | Heat | Le Fugitif | Rush Hour | Léon // Sorti en 1997.
== pol 1990 1 Volte-face
Quel acteur joue à la fois dans « Volte-face » et dans « Pulp Fiction » ? | John Travolta | Harvey Keitel | Nicolas Cage | Jean Reno | Jackie Chan
== act 1990 2 Volte-face
Quel acteur joue à la fois dans « Volte-face » et dans « Les Ailes de l'enfer » ? | Nicolas Cage | John Cusack | Steve Buscemi | Danny Aiello | Harrison Ford
== dra 1990 1 Will Hunting
Quel acteur joue Will Hunting dans « Will Hunting » (1997) ? | Matt Damon | Robin Williams | Ben Affleck | Denzel Washington | Leonardo DiCaprio // Aussi dans « Seul sur Mars » (2015).
Quel acteur joue Sean Maguire dans « Will Hunting » (1997) ? | Robin Williams | Matt Damon | Ben Affleck | Kevin Costner | Patrick Swayze // Aussi dans « Jumanji » (1995).
Quel rôle joue Robin Williams dans « Will Hunting » (1997) ? | Sean Maguire | Chuckie | Hubert | Vincent Freeman | Itzhak Stern
Dans quel film Robin Williams joue-t-il Sean Maguire ? | Will Hunting | Hook ou la Revanche du capitaine Crochet | Le Cercle des poètes disparus | Edward aux mains d'argent | Casino // Sorti en 1997.
Quel film réunit Matt Damon et Robin Williams ? | Will Hunting | Danse avec les loups | Thelma et Louise | Philadelphia | Quatre mariages et un enterrement // Sorti en 1997.
== dra 1990 2 Will Hunting
Quel acteur joue Chuckie dans « Will Hunting » (1997) ? | Ben Affleck | Matt Damon | Robin Williams | Gary Sinise | Hugh Grant // Aussi dans « Gone Girl » (2014).
Quel rôle joue Ben Affleck dans « Will Hunting » (1997) ? | Chuckie | Sean Maguire | William Thacker | Œil-de-Faucon | Henri de Navarre
Quels deux acteurs ont reçu l'Oscar du scénario pour « Will Hunting » ? | Matt Damon et Ben Affleck | Brad Pitt et George Clooney | Tom Hanks et Tim Allen | Ethan Hawke et Jude Law | Owen Wilson et Ben Stiller
== dra 1990 3 Will Hunting
Quelle actrice joue Skylar dans « Will Hunting » (1997) ? | Minnie Driver | Annette Bening | Uma Thurman | Susan Sarandon | Sally Field
Quel rôle joue Minnie Driver dans « Will Hunting » (1997) ? | Skylar | La princesse Isabelle | Jenny | Oda Mae Brown | Rachel Marron
== act 2000 1
Quel sport Jason Statham pratiquait-il avant le cinéma ? | Le plongeon | La boxe | Le rugby | La moto | Le football // Il a fait partie de l'équipe nationale britannique.
Dans quel pays est né Russell Crowe, le héros de « Gladiator » ? | {Nouvelle-Zélande} | {Royaume-Uni} | {Irlande} | {Canada} | {Italie} // Il vit en Australie depuis l'enfance.
== sf 2000 1
Quel acteur australien a joué Wolverine pendant plus de quinze ans ? | Hugh Jackman | Chris Hemsworth | Eric Bana | Sam Worthington | Russell Crowe
== fan 2000 2
Quel acteur a remplacé Richard Harris dans le rôle de Dumbledore ? | Michael Gambon | Ian McKellen | Christopher Lee | Jim Broadbent | Richard Griffiths
== pol 2000 2
Combien d'Oscars avait reçus Leonardo DiCaprio à la sortie des « Infiltrés », en 2006 ? | Aucun | Un | Deux | Trois | Quatre // Il a dû attendre « The Revenant », en 2016.
== hor,sf 2000 2 28 jours plus tard
Quel acteur joue Jim dans « 28 jours plus tard » (2002) ? | Cillian Murphy | Brendan Gleeson | Sharlto Copley | Hugh Jackman | Clive Owen // Aussi dans « Oppenheimer » (2023).
Quel rôle joue Cillian Murphy dans « 28 jours plus tard » (2002) ? | Jim | Frank | Robert Neville | Ray Ferrier | Wolverine
Dans quel film Cillian Murphy joue-t-il Jim ? | 28 jours plus tard | Oppenheimer | Je suis une légende | Resident Evil | Star Wars, épisode III : La Revanche des Sith // Sorti en 2002.
Quel film réunit Cillian Murphy et Naomie Harris ? | 28 jours plus tard | Resident Evil | Je suis une légende | Avatar | Transformers // Sorti en 2002.
== hor,sf 2000 3 28 jours plus tard
Quelle actrice joue Selena dans « 28 jours plus tard » (2002) ? | Naomie Harris | Milla Jovovich | Alice Braga | Megan Fox | Julianne Moore
Quel rôle joue Naomie Harris dans « 28 jours plus tard » (2002) ? | Selena | Rain Ocampo | Anna | Wichita | Mme Mills
Dans quel film Naomie Harris joue-t-elle Selena ? | 28 jours plus tard | Resident Evil | Je suis une légende | Minority Report | Avatar // Sorti en 2002.
Quel acteur joue Frank dans « 28 jours plus tard » (2002) ? | Brendan Gleeson | Cillian Murphy | Vincent Cassel | Tobey Maguire | John Turturro // Aussi dans « Harry Potter et la Coupe de feu » (2005).
Quel rôle joue Brendan Gleeson dans « 28 jours plus tard » (2002) ? | Frank | Jim | Robert Neville | Joel Barish | Darry
== act,fan 2000 1 300
Quel acteur joue Léonidas dans « 300 » (2007) ? | Gerard Butler | Rodrigo Santoro | David Wenham | Christian Bale | François Berléand
Quel rôle joue Gerard Butler dans « 300 » (2007) ? | Léonidas | Xerxès | Dilios | Le Joker | Le Professeur
Dans quel film Gerard Butler joue-t-il Léonidas ? | 300 | The Dark Knight | Pirates des Caraïbes : La Malédiction du Black Pearl | Resident Evil | Sherlock Holmes // Sorti en 2007.
Quel film réunit Gerard Butler et Lena Headey ? | 300 | The Dark Knight | Troie | Le Seigneur des anneaux : La Communauté de l'anneau | Gladiator // Sorti en 2007.
== act,fan 2000 2 300
Quelle actrice joue la reine Gorgo dans « 300 » (2007) ? | Lena Headey | Famke Janssen | Samantha Morton | Keira Knightley | Angelina Jolie
Quel rôle joue Lena Headey dans « 300 » (2007) ? | La reine Gorgo | Vesper Lynd | Ann Darrow | Lara Croft | Elizabeth Swann
Dans quel film Lena Headey joue-t-elle la reine Gorgo ? | 300 | The Dark Knight | Minority Report | Tomb Raider | Taken // Sorti en 2007.
Quel acteur joue Xerxès dans « 300 » (2007) ? | Rodrigo Santoro | Gerard Butler | David Wenham | Heath Ledger | Rupert Grint
Quel rôle joue Rodrigo Santoro dans « 300 » (2007) ? | Xerxès | Léonidas | Dilios | Harvey Dent | Ray Ferrier
== act,fan 2000 3 300
Quel acteur joue Dilios dans « 300 » (2007) ? | David Wenham | Gerard Butler | Rodrigo Santoro | Heath Ledger | Will Smith
Quel rôle joue David Wenham dans « 300 » (2007) ? | Dilios | Léonidas | Xerxès | Batman | Achille
== pol 2000 1 36 quai des Orfèvres
Quel acteur joue Léo Vrinks dans « 36 quai des Orfèvres » (2004) ? | Daniel Auteuil | Gérard Depardieu | André Dussollier | Jean Reno | Robert Downey Jr. // Aussi dans « La Reine Margot » (1994).
Quel rôle joue Daniel Auteuil dans « 36 quai des Orfèvres » (2004) ? | Léo Vrinks | Denis Klein | Robert Mancini | Anton Chigurh | Ruby
Dans quel film Daniel Auteuil joue-t-il Léo Vrinks ? | 36 quai des Orfèvres | La Reine Margot | Jean de Florette | Les Rivières pourpres | Da Vinci Code // Sorti en 2004.
Quel acteur joue Denis Klein dans « 36 quai des Orfèvres » (2004) ? | Gérard Depardieu | Daniel Auteuil | André Dussollier | Joe Pantoliano | Denzel Washington // Aussi dans « L'Odyssée de Pi » (2012).
Quel rôle joue Gérard Depardieu dans « 36 quai des Orfèvres » (2004) ? | Denis Klein | Léo Vrinks | Robert Mancini | Linus Caldwell | Frank Lucas
Dans quel film Gérard Depardieu joue-t-il Denis Klein ? | 36 quai des Orfèvres | Cyrano de Bergerac | Astérix et Obélix contre César | Da Vinci Code | Les Rivières pourpres // Sorti en 2004.
Quel film réunit Daniel Auteuil et Gérard Depardieu ? | 36 quai des Orfèvres | Les Infiltrés | Les Rivières pourpres | Memento | Ocean's Eleven // Sorti en 2004.
== pol 2000 2 36 quai des Orfèvres
Quel acteur joue Robert Mancini dans « 36 quai des Orfèvres » (2004) ? | André Dussollier | Daniel Auteuil | Gérard Depardieu | Guy Pearce | George Clooney // Aussi dans « Trois hommes et un couffin » (1985).
Quel rôle joue André Dussollier dans « 36 quai des Orfèvres » (2004) ? | Robert Mancini | Léo Vrinks | Denis Klein | Alexandre Beck | Frank Abagnale Jr.
== dra 2000 1 8 Mile
Quel acteur joue B-Rabbit dans « 8 Mile » (2002) ? | Eminem | Mekhi Phifer | Robert Pattinson | Mathieu Kassovitz | Heath Ledger
Quel rôle joue Eminem dans « 8 Mile » (2002) ? | B-Rabbit | Future | Nino Quincampoix | Theo Faron | Richie Roberts
Dans quel film Eminem joue-t-il B-Rabbit ? | 8 Mile | Big Fish | Le Fabuleux Destin d'Amélie Poulain | Little Miss Sunshine | Le Labyrinthe de Pan // Sorti en 2002.
Quelle actrice joue Stephanie dans « 8 Mile » (2002) ? | Kim Basinger | Brittany Murphy | Julianne Moore | Kristen Stewart | Hilary Swank // Aussi dans « Batman » (1989).
Quel rôle joue Kim Basinger dans « 8 Mile » (2002) ? | Stephanie | Alex | Ofelia | Julian | Olive
Dans quel film Kim Basinger joue-t-elle Stephanie ? | 8 Mile | Batman | Erin Brockovich, seule contre tous | Sweeney Todd | No Country for Old Men // Sorti en 2002.
Quel film réunit Eminem et Kim Basinger ? | 8 Mile | Les Choristes | Arrête-moi si tu peux | Sweeney Todd | No Country for Old Men // Sorti en 2002.
== dra 2000 2 8 Mile
Quelle actrice joue Alex dans « 8 Mile » (2002) ? | Brittany Murphy | Kim Basinger | Cate Blanchett | Hilary Swank | Kristen Stewart
Quel rôle joue Brittany Murphy dans « 8 Mile » (2002) ? | Alex | Stephanie | Lucilla | Ofelia | Mômone
== dra 2000 3 8 Mile
Quel acteur joue Future dans « 8 Mile » (2002) ? | Mekhi Phifer | Eminem | Johnny Depp | Tommy Lee Jones | Robert Pattinson
Quel rôle joue Mekhi Phifer dans « 8 Mile » (2002) ? | Future | B-Rabbit | Frankie Dunn | Clément Mathieu | Anton Chigurh
== dra 2000 2 American Gangster
Quel acteur joue à la fois dans « American Gangster » et dans « Un homme d'exception » ? | Russell Crowe | Denzel Washington | Ed Harris | Josh Brolin | Leonardo DiCaprio
== pol,dra 2000 2 American Gangster
Quel acteur joue Frank Lucas dans « American Gangster » (2007) ? | Denzel Washington | Russell Crowe | Josh Brolin | Christopher Walken | Stanley Tucci // Aussi dans « Philadelphia » (1993).
Quel rôle joue Denzel Washington dans « American Gangster » (2007) ? | Frank Lucas | Richie Roberts | Carl Hanratty | Anton Chigurh | Danny Witwer
Dans quel film Denzel Washington joue-t-il Frank Lucas ? | American Gangster | Gladiator II | Training Day | Arrête-moi si tu peux | No Country for Old Men // Sorti en 2007.
Quel acteur joue Richie Roberts dans « American Gangster » (2007) ? | Russell Crowe | Denzel Washington | Leonardo DiCaprio | Javier Bardem | Will Smith // Aussi dans « Un homme d'exception » (2001).
Quel rôle joue Russell Crowe dans « American Gangster » (2007) ? | Richie Roberts | Frank Lucas | Carl Hanratty | Anton Chigurh | Pierre Morhange
Dans quel film Russell Crowe joue-t-il Richie Roberts ? | American Gangster | Un homme d'exception | Gladiator | Arrête-moi si tu peux | No Country for Old Men // Sorti en 2007.
Quel film réunit Denzel Washington et Russell Crowe ? | American Gangster | No Country for Old Men | Arrête-moi si tu peux | The Dark Knight | Les Fils de l'homme // Sorti en 2007.
== pol 2000 1 Arrête-moi si tu peux
Quel acteur joue à la fois dans « Arrête-moi si tu peux » et dans « Da Vinci Code » ? | Tom Hanks | Christopher Walken | Jean Reno | Gérard Depardieu | Rufus
Quel acteur joue à la fois dans « Arrête-moi si tu peux » et dans « Les Infiltrés » ? | Leonardo DiCaprio | Tom Hanks | Jack Nicholson | Russell Crowe | Stanley Tucci
== pol,com,dra 2000 1 Arrête-moi si tu peux
Quel acteur joue Frank Abagnale Jr. dans « Arrête-moi si tu peux » (2002) ? | Leonardo DiCaprio | Tom Hanks | Christopher Walken | Mathieu Kassovitz | Hugh Grant // Aussi dans « Once Upon a Time... in Hollywood » (2019).
Quel rôle joue Leonardo DiCaprio dans « Arrête-moi si tu peux » (2002) ? | Frank Abagnale Jr. | Carl Hanratty | Frank Abagnale père | Richard | Richie Roberts
Dans quel film Leonardo DiCaprio joue-t-il Frank Abagnale Jr. ? | Arrête-moi si tu peux | Titanic | Django Unchained | Le Fabuleux Destin d'Amélie Poulain | Le Diable s'habille en Prada // Sorti en 2002.
Quel acteur joue Carl Hanratty dans « Arrête-moi si tu peux » (2002) ? | Tom Hanks | Leonardo DiCaprio | Christopher Walken | Greg Kinnear | Javier Bardem // Aussi dans « La Ligne verte » (1999).
Quel rôle joue Tom Hanks dans « Arrête-moi si tu peux » (2002) ? | Carl Hanratty | Frank Abagnale Jr. | Frank Abagnale père | Nino Quincampoix | Xavier
Dans quel film Tom Hanks joue-t-il Carl Hanratty ? | Arrête-moi si tu peux | Seul au monde | Elvis | American Gangster | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2002.
Quel film réunit Leonardo DiCaprio et Tom Hanks ? | Arrête-moi si tu peux | No Country for Old Men | Tais-toi ! | American Gangster | L'Auberge espagnole // Sorti en 2002.
== pol,com,dra 2000 2 Arrête-moi si tu peux
Quel acteur joue Frank Abagnale père dans « Arrête-moi si tu peux » (2002) ? | Christopher Walken | Leonardo DiCaprio | Tom Hanks | Stanley Tucci | Mathieu Kassovitz // Aussi dans « Sleepy Hollow » (1999).
Quel rôle joue Christopher Walken dans « Arrête-moi si tu peux » (2002) ? | Frank Abagnale père | Frank Abagnale Jr. | Carl Hanratty | Ruby | Terry Benedict
Quelle actrice joue Brenda Strong dans « Arrête-moi si tu peux » (2002) ? | Amy Adams | Julia Roberts | Audrey Tautou | Anne Hathaway | Cécile de France // Aussi dans « Premier Contact » (2016).
Quel rôle joue Amy Adams dans « Arrête-moi si tu peux » (2002) ? | Brenda Strong | Tess | Andy Sachs | Olive | Isabelle
== com,ave 2000 1 Astérix et Obélix : Mission Cléopâtre
Quel acteur joue Astérix dans « Astérix et Obélix : Mission Cléopâtre » (2002) ? | Christian Clavier | Gérard Depardieu | Jamel Debbouze | Ben Stiller | Mathieu Kassovitz // Aussi dans « Le père Noël est une ordure » (1982).
Quel acteur joue Obélix dans « Astérix et Obélix : Mission Cléopâtre » (2002) ? | Gérard Depardieu | Christian Clavier | Jamel Debbouze | Ben Stiller | Daniel Radcliffe // Aussi dans « La Chèvre » (1981).
Quel film réunit Christian Clavier et Gérard Depardieu ? | Astérix et Obélix : Mission Cléopâtre | La Nuit au musée | Arrête-moi si tu peux | Pirates des Caraïbes : La Malédiction du Black Pearl | Le Pacte des loups // Sorti en 2002.
== com 2000 2 Astérix et Obélix : Mission Cléopâtre
Quel acteur joue à la fois dans « Astérix et Obélix : Mission Cléopâtre » et dans « Le Fabuleux Destin d'Amélie Poulain » ? | Jamel Debbouze | Mathieu Kassovitz | Urbain Cancelier | Ben Stiller | Jude Law
== com,ave 2000 2 Astérix et Obélix : Mission Cléopâtre
Quel acteur joue Numérobis dans « Astérix et Obélix : Mission Cléopâtre » (2002) ? | Jamel Debbouze | Christian Clavier | Gérard Depardieu | Ben Stiller | Steve Carell // Aussi dans « Sur la piste du Marsupilami » (2012).
Quel rôle joue Jamel Debbouze dans « Astérix et Obélix : Mission Cléopâtre » (2002) ? | Numérobis | Amonbofis | Otis | Jedediah | Le docteur Wonka
Quelle actrice joue Cléopâtre dans « Astérix et Obélix : Mission Cléopâtre » (2002) ? | Monica Bellucci | Jennifer Aniston | Amy Adams | Keira Knightley | Rachel McAdams // Aussi dans « Le Pacte des loups » (2001).
Quel acteur joue Amonbofis dans « Astérix et Obélix : Mission Cléopâtre » (2002) ? | Gérard Darmon | Christian Clavier | Gérard Depardieu | Owen Wilson | Daniel Radcliffe // Aussi dans « La Cité de la peur » (1994).
== com,ave 2000 3 Astérix et Obélix : Mission Cléopâtre
Quel acteur joue Otis dans « Astérix et Obélix : Mission Cléopâtre » (2002) ? | Édouard Baer | Christian Clavier | Gérard Depardieu | Ben Stiller | Steve Carell
Quel acteur joue Jules César dans « Astérix et Obélix : Mission Cléopâtre » (2002) ? | Alain Chabat | Christian Clavier | Gérard Depardieu | Robin Williams | Woody Harrelson // Aussi dans « Sur la piste du Marsupilami » (2012).
== sf,ave 2000 1 Avatar
Quel acteur joue Jake Sully dans « Avatar » (2009) ? | Sam Worthington | Stephen Lang | Hayden Christensen | Tom Cruise | Robin Williams
Quel rôle joue Sam Worthington dans « Avatar » (2009) ? | Jake Sully | Le colonel Quaritch | Anakin Skywalker | Obadiah Stane | Barbossa
Dans quel film Sam Worthington joue-t-il Jake Sully ? | Avatar | Star Wars, épisode III : La Revanche des Sith | Transformers | Le Pacte des loups | Minority Report // Sorti en 2009.
Quelle actrice joue Neytiri dans « Avatar » (2009) ? | Zoe Saldana | Sigourney Weaver | Natalie Portman | Monica Bellucci | Samantha Morton // Aussi dans « Les Gardiens de la Galaxie » (2014).
Quel rôle joue Zoe Saldana dans « Avatar » (2009) ? | Neytiri | Grace Augustine | Padmé Amidala | Agatha | Mikaela Banes
Dans quel film Zoe Saldana joue-t-elle Neytiri ? | Avatar | Les Gardiens de la Galaxie | Star Wars, épisode III : La Revanche des Sith | Benjamin Gates et le Trésor des Templiers | Tomb Raider // Sorti en 2009.
Quel film réunit Sam Worthington et Zoe Saldana ? | Avatar | Star Wars, épisode III : La Revanche des Sith | Minority Report | District 9 | Troie // Sorti en 2009.
== sf,ave 2000 2 Avatar
Quelle actrice joue Grace Augustine dans « Avatar » (2009) ? | Sigourney Weaver | Zoe Saldana | Natalie Portman | Michelle Rodriguez | Samantha Morton // Aussi dans « Aliens, le retour » (1986).
Quel rôle joue Sigourney Weaver dans « Avatar » (2009) ? | Grace Augustine | Neytiri | Alice | Fleur Delacour | Hermione Granger
== sf,ave 2000 3 Avatar
Quel acteur joue le colonel Quaritch dans « Avatar » (2009) ? | Stephen Lang | Sam Worthington | Hayden Christensen | Adrien Brody | Will Smith
Quel rôle joue Stephen Lang dans « Avatar » (2009) ? | Le colonel Quaritch | Jake Sully | Anakin Skywalker | Maximus | Sam Witwicky
== act 2000 2 Banlieue 13
Quel acteur joue Leïto dans « Banlieue 13 » (2004) ? | David Belle | Cyril Raffaelli | Vin Diesel | Joaquin Phoenix | Brad Pitt
Quel rôle joue David Belle dans « Banlieue 13 » (2004) ? | Leïto | Damien | John Anderton | Léonidas | Le professeur Xavier
Dans quel film David Belle joue-t-il Leïto ? | Banlieue 13 | The Dark Knight | Kill Bill : Volume 1 | 300 | Le Transporteur // Sorti en 2004.
Quel film réunit David Belle et Cyril Raffaelli ? | Banlieue 13 | Sherlock Holmes | Fast and Furious | Kill Bill : Volume 1 | 300 // Sorti en 2004.
== act 2000 3 Banlieue 13
Quel acteur joue Damien dans « Banlieue 13 » (2004) ? | Cyril Raffaelli | David Belle | Russell Crowe | Brad Pitt | Robert Downey Jr.
Quel rôle joue Cyril Raffaelli dans « Banlieue 13 » (2004) ? | Damien | Leïto | Ray Ferrier | Wolverine | Peter Parker
Dans quel film Cyril Raffaelli joue-t-il Damien ? | Banlieue 13 | Transformers | Resident Evil | Troie | Mr. et Mrs. Smith // Sorti en 2004.
== ave,act 2000 1 Benjamin Gates et le Trésor des Templiers
Quel acteur joue Benjamin Gates dans « Benjamin Gates et le Trésor des Templiers » (2004) ? | Nicolas Cage | Sean Bean | Brad Pitt | Robert Downey Jr. | Djimon Hounsou // Aussi dans « Les Ailes de l'enfer » (1997).
Quelle actrice joue Abigail Chase dans « Benjamin Gates et le Trésor des Templiers » (2004) ? | Diane Kruger | Angelina Jolie | Connie Nielsen | Keira Knightley | Clémence Poésy // Aussi dans « Troie » (2004).
Quel rôle joue Diane Kruger dans « Benjamin Gates et le Trésor des Templiers » (2004) ? | Abigail Chase | Irene Adler | Hélène | Neytiri | Vesper Lynd
Dans quel film Diane Kruger joue-t-elle Abigail Chase ? | Benjamin Gates et le Trésor des Templiers | Troie | Gladiator | Tomb Raider | Sherlock Holmes // Sorti en 2004.
Quel film réunit Nicolas Cage et Diane Kruger ? | Benjamin Gates et le Trésor des Templiers | Gladiator | Tomb Raider | Sherlock Holmes | Taken // Sorti en 2004.
== ave,act 2000 2 Benjamin Gates et le Trésor des Templiers
Quel acteur joue Ian Howe dans « Benjamin Gates et le Trésor des Templiers » (2004) ? | Sean Bean | Nicolas Cage | Robert Downey Jr. | Daniel Craig | Orlando Bloom // Aussi dans « Troie » (2004).
Quel rôle joue Sean Bean dans « Benjamin Gates et le Trésor des Templiers » (2004) ? | Ian Howe | Achille | Le docteur Watson | Alex West | Maximus
== com 2000 1 Bienvenue chez les Ch'tis
Quel acteur joue Antoine Bailleul dans « Bienvenue chez les Ch'tis » (2008) ? | Dany Boon | Kad Merad | Robin Williams | Gad Elmaleh | George Clooney
Quel rôle joue Dany Boon dans « Bienvenue chez les Ch'tis » (2008) ? | Antoine Bailleul | Philippe Abrams | Dieu | Ed | Daniel Cleaver
Dans quel film Dany Boon joue-t-il Antoine Bailleul ? | Bienvenue chez les Ch'tis | Le Journal de Bridget Jones | Le Diable s'habille en Prada | Le Fabuleux Destin d'Amélie Poulain | Astérix et Obélix : Mission Cléopâtre // Sorti en 2008.
Quel acteur joue Philippe Abrams dans « Bienvenue chez les Ch'tis » (2008) ? | Kad Merad | Dany Boon | Mathieu Kassovitz | Bill Murray | Christian Clavier // Aussi dans « Les Choristes » (2004).
Quel rôle joue Kad Merad dans « Bienvenue chez les Ch'tis » (2008) ? | Philippe Abrams | Antoine Bailleul | Numérobis | François Pignon | Frank Abagnale père
Dans quel film Kad Merad joue-t-il Philippe Abrams ? | Bienvenue chez les Ch'tis | Les Choristes | Mr. et Mrs. Smith | Little Miss Sunshine | Charlie et la Chocolaterie // Sorti en 2008.
Quel film réunit Dany Boon et Kad Merad ? | Bienvenue chez les Ch'tis | Zoolander | Le Journal de Bridget Jones | Shaun of the Dead | Tais-toi ! // Sorti en 2008.
{Fromage}{Lettre}Quel acteur joue le directeur de La Poste muté dans le Nord ? | Kad Merad | Dany Boon | Gad Elmaleh | Jean Dujardin | Franck Dubosc // « Bienvenue chez les Ch'tis ».
De quelle ville du Nord vient Dany Boon ? | Armentières | Lille | Dunkerque | Calais | Valenciennes
== com 2000 2 Bienvenue chez les Ch'tis
Quelle actrice joue Annabelle dans « Bienvenue chez les Ch'tis » (2008) ? | Anne Marivin | Zoé Félix | Line Renaud | Bérénice Bejo | Monica Bellucci
Quel rôle joue Anne Marivin dans « Bienvenue chez les Ch'tis » (2008) ? | Annabelle | Julie Abrams | La mère d'Antoine | Tess | Olive
== com 2000 3 Bienvenue chez les Ch'tis
Quelle actrice joue Julie Abrams dans « Bienvenue chez les Ch'tis » (2008) ? | Zoé Félix | Anne Marivin | Line Renaud | Kelly Reilly | Bérénice Bejo
Quel rôle joue Zoé Félix dans « Bienvenue chez les Ch'tis » (2008) ? | Julie Abrams | Annabelle | La mère d'Antoine | Wichita | Wendy
Quelle actrice joue la mère d'Antoine dans « Bienvenue chez les Ch'tis » (2008) ? | Line Renaud | Anne Marivin | Zoé Félix | Audrey Tautou | Abigail Breslin
== hor,com 2000 1 Bienvenue à Zombieland
Quel acteur joue Columbus dans « Bienvenue à Zombieland » (2009) ? | Jesse Eisenberg | Woody Harrelson | Bill Murray | Nick Frost | Jamel Debbouze // Aussi dans « Insaisissables » (2013).
Quel rôle joue Jesse Eisenberg dans « Bienvenue à Zombieland » (2009) ? | Columbus | Tallahassee | Ed | Pierre Niémans | Mugatu
Dans quel film Jesse Eisenberg joue-t-il Columbus ? | Bienvenue à Zombieland | The Social Network | Insaisissables | Shaun of the Dead | Astérix et Obélix : Mission Cléopâtre // Sorti en 2009.
Quel acteur joue Tallahassee dans « Bienvenue à Zombieland » (2009) ? | Woody Harrelson | Jesse Eisenberg | Bill Murray | Nick Frost | Alan Rickman // Aussi dans « Insaisissables » (2013).
Quel rôle joue Woody Harrelson dans « Bienvenue à Zombieland » (2009) ? | Tallahassee | Columbus | Antoine Bailleul | Hansel | Pierre Niémans
Dans quel film Woody Harrelson joue-t-il Tallahassee ? | Bienvenue à Zombieland | Insaisissables | Hunger Games | Shaun of the Dead | Sweeney Todd // Sorti en 2009.
Quel film réunit Jesse Eisenberg et Woody Harrelson ? | Bienvenue à Zombieland | Shaun of the Dead | L'Orphelinat | Les Autres | Bienvenue chez les Ch'tis // Sorti en 2009.
== hor,com 2000 2 Bienvenue à Zombieland
Quelle actrice joue Wichita dans « Bienvenue à Zombieland » (2009) ? | Emma Stone | Abigail Breslin | Kate Ashfield | Cécile de France | Nicole Kidman // Aussi dans « La La Land » (2017).
Quel rôle joue Emma Stone dans « Bienvenue à Zombieland » (2009) ? | Wichita | Little Rock | Liz | Brenda Strong | Grace Stewart
Quelle actrice joue Little Rock dans « Bienvenue à Zombieland » (2009) ? | Abigail Breslin | Emma Stone | Kate Ashfield | Bérénice Bejo | Milla Jovovich // Aussi dans « Little Miss Sunshine » (2006).
Quel rôle joue Abigail Breslin dans « Bienvenue à Zombieland » (2009) ? | Little Rock | Wichita | Liz | Julie Abrams | Tess
== com 2000 3 Bienvenue à Zombieland
Quelle actrice joue à la fois dans « Bienvenue à Zombieland » et dans « Little Miss Sunshine » ? | Abigail Breslin | Toni Collette | Emma Stone | Kate Ashfield | Meryl Streep
== dra 2000 2 Big Fish
Quel acteur joue à la fois dans « Big Fish » et dans « Erin Brockovich, seule contre tous » ? | Albert Finney | Ewan McGregor | Doug Jones | Robert Pattinson | Gérard Depardieu
== fan,dra 2000 2 Big Fish
Quel acteur joue Edward Bloom jeune dans « Big Fish » (2003) ? | Ewan McGregor | Albert Finney | Robert Pattinson | Sergi López | Brad Pitt // Aussi dans « Star Wars, épisode I : La Menace fantôme » (1999).
Quel rôle joue Ewan McGregor dans « Big Fish » (2003) ? | Edward Bloom jeune | Edward Bloom âgé | Le capitaine Vidal | Chuck Noland | Richie Roberts
Dans quel film Ewan McGregor joue-t-il Edward Bloom jeune ? | Big Fish | Star Wars, épisode I : La Menace fantôme | Star Wars, épisode III : La Revanche des Sith | L'Étrange Histoire de Benjamin Button | Le Labyrinthe de Pan // Sorti en 2003.
Quel acteur joue Edward Bloom âgé dans « Big Fish » (2003) ? | Albert Finney | Ewan McGregor | Taylor Lautner | Sergi López | Jack Black // Aussi dans « Le Crime de l'Orient-Express » (1974).
Quel rôle joue Albert Finney dans « Big Fish » (2003) ? | Edward Bloom âgé | Edward Bloom jeune | Le faune | Jacob Black | Władysław Szpilman
Dans quel film Albert Finney joue-t-il Edward Bloom âgé ? | Big Fish | Erin Brockovich, seule contre tous | Le Crime de l'Orient-Express | L'Étrange Histoire de Benjamin Button | Twilight, chapitre I : Fascination // Sorti en 2003.
Quel film réunit Ewan McGregor et Albert Finney ? | Big Fish | Twilight, chapitre I : Fascination | Le Labyrinthe de Pan | L'Étrange Histoire de Benjamin Button | Le Pacte des loups // Sorti en 2003.
== dra 2000 3 Big Fish
Quelle actrice joue à la fois dans « Big Fish » et dans « Sweeney Todd » ? | Helena Bonham Carter | Ivana Baquero | Kristen Stewart | Audrey Tautou | Freida Pinto
== fan,dra 2000 3 Big Fish
Quelle actrice joue la sorcière dans « Big Fish » (2003) ? | Helena Bonham Carter | Kristen Stewart | Tilda Swinton | Émilie Dequenne | Abigail Breslin // Aussi dans « Le Discours d'un roi » (2011).
Quel rôle joue Helena Bonham Carter dans « Big Fish » (2003) ? | La sorcière | Daisy | Ofelia | Emily | Édith Piaf
== com 2000 1 Brice de Nice
Quel acteur joue Brice dans « Brice de Nice » (2005) ? | Jean Dujardin | Clovis Cornillac | Johnny Depp | Christopher Walken | Jim Carrey // Aussi dans « OSS 117 : Le Caire, nid d'espions » (2006).
Quel acteur joue Marius dans « Brice de Nice » (2005) ? | Clovis Cornillac | Jean Dujardin | Jesse Eisenberg | Steve Carell | Ben Stiller // Aussi dans « Un p'tit truc en plus » (2024).
Quel rôle joue Clovis Cornillac dans « Brice de Nice » (2005) ? | Marius | Hansel | Theodore Roosevelt | Amonbofis | Xavier
Dans quel film Clovis Cornillac joue-t-il Marius ? | Brice de Nice | Un p'tit truc en plus | Le Journal de Bridget Jones | Arrête-moi si tu peux | OSS 117 : Le Caire, nid d'espions // Sorti en 2005.
Quel film réunit Jean Dujardin et Clovis Cornillac ? | Brice de Nice | La Nuit au musée | Very Bad Trip | Le Journal de Bridget Jones | Bruce tout-puissant // Sorti en 2005.
{Surfeur}{Vague}Quel acteur attend cette vague à Nice ? | Jean Dujardin | Gad Elmaleh | Jamel Debbouze | Clovis Cornillac | Kad Merad // « Brice de Nice » : ça farte ?
== com,fan 2000 1 Bruce tout-puissant
Quel acteur joue Bruce Nolan dans « Bruce tout-puissant » (2003) ? | Jim Carrey | Morgan Freeman | Johnny Depp | Ben Stiller | Daniel Radcliffe // Aussi dans « The Mask » (1994).
Quel acteur joue Dieu dans « Bruce tout-puissant » (2003) ? | Morgan Freeman | Jim Carrey | Ben Stiller | Freddie Highmore | Will Ferrell // Aussi dans « Robin des Bois, prince des voleurs » (1991).
Quel rôle joue Morgan Freeman dans « Bruce tout-puissant » (2003) ? | Dieu | Ahkmenrah | Le docteur Wonka | Xavier | Sam
Dans quel film Morgan Freeman joue-t-il Dieu ? | Bruce tout-puissant | Les Évadés | Robin des Bois, prince des voleurs | Charlie et la Chocolaterie | La Nuit au musée // Sorti en 2003.
Quel film réunit Jim Carrey et Morgan Freeman ? | Bruce tout-puissant | Charlie et la Chocolaterie | La Nuit au musée | Le Seigneur des anneaux : La Communauté de l'anneau | La Doublure // Sorti en 2003.
== com,fan 2000 2 Bruce tout-puissant
Quelle actrice joue Grace dans « Bruce tout-puissant » (2003) ? | Jennifer Aniston | Anne Marivin | Clémence Poésy | Émilie Dequenne | Emma Stone
Quel rôle joue Jennifer Aniston dans « Bruce tout-puissant » (2003) ? | Grace | La princesse Al Tarouk | Ofelia | Martine | Julie Abrams
== act 2000 1 Casino Royale
Quel acteur joue James Bond dans « Casino Royale » (2006) ? | Daniel Craig | Mads Mikkelsen | Cyril Raffaelli | Willem Dafoe | Hugh Jackman // Aussi dans « Mourir peut attendre » (2021).
Quel rôle joue Daniel Craig dans « Casino Royale » (2006) ? | James Bond | Le Chiffre | Bryan Mills | Léonidas | L'agent Simmons
Dans quel film Daniel Craig joue-t-il James Bond ? | Casino Royale | Millénium : Les hommes qui n'aimaient pas les femmes | À couteaux tirés | Transformers | Le Transporteur // Sorti en 2006.
Quelle actrice joue Vesper Lynd dans « Casino Royale » (2006) ? | Eva Green | Judi Dench | Connie Nielsen | Lena Headey | Bridget Moynahan // Aussi dans « Les Trois Mousquetaires : D'Artagnan » (2023).
Quel rôle joue Eva Green dans « Casino Royale » (2006) ? | Vesper Lynd | M | Letty | Larmina El Akmar Betouche | Hélène
Dans quel film Eva Green joue-t-elle Vesper Lynd ? | Casino Royale | Les Trois Mousquetaires : D'Artagnan | Mr. et Mrs. Smith | La Mémoire dans la peau | Resident Evil // Sorti en 2006.
Quel film réunit Daniel Craig et Eva Green ? | Casino Royale | 300 | Fast and Furious | Spider-Man | The Dark Knight // Sorti en 2006.
Quel acteur joue à la fois dans « Casino Royale » et dans « Tomb Raider » ? | Daniel Craig | Jon Voight | Mads Mikkelsen | Cyril Raffaelli | Christian Bale
== act 2000 2 Casino Royale
Quel acteur joue Le Chiffre dans « Casino Royale » (2006) ? | Mads Mikkelsen | Daniel Craig | Gerard Butler | Robert Downey Jr. | Jon Voight // Aussi dans « Indiana Jones et le Cadran de la destinée » (2023).
Quel rôle joue Mads Mikkelsen dans « Casino Royale » (2006) ? | Le Chiffre | James Bond | Dominic Toretto | Hubert Bonisseur de La Bath | Wikus van de Merwe
Quelle actrice joue M dans « Casino Royale » (2006) ? | Judi Dench | Eva Green | Shu Qi | Gwyneth Paltrow | Angelina Jolie // Aussi dans « Skyfall » (2012).
Quel rôle joue Judi Dench dans « Casino Royale » (2006) ? | M | Vesper Lynd | Susan Calvin | Alice | Larmina El Akmar Betouche
Qu'est-ce que des fans ont d'abord reproché à Daniel Craig pour jouer James Bond ? | D'être blond | D'être barbu | D'être trop grand | D'être américain | D'être trop âgé
== fan,com 2000 1 Charlie et la Chocolaterie
Quel acteur joue Willy Wonka dans « Charlie et la Chocolaterie » (2005) ? | Johnny Depp | Freddie Highmore | Christopher Lee | Ben Stiller | Jim Carrey // Aussi dans « Les Griffes de la nuit » (1984).
Quel rôle joue Johnny Depp dans « Charlie et la Chocolaterie » (2005) ? | Willy Wonka | Le docteur Wonka | Dieu | Larry Daley | Jack Sparrow
Dans quel film Johnny Depp joue-t-il Willy Wonka ? | Charlie et la Chocolaterie | Pirates des Caraïbes : La Malédiction du Black Pearl | Sleepy Hollow | La Nuit au musée | Bruce tout-puissant // Sorti en 2005.
Quel film réunit Johnny Depp et Freddie Highmore ? | Charlie et la Chocolaterie | Bruce tout-puissant | La Nuit au musée | L'Étrange Histoire de Benjamin Button | L'Auberge espagnole // Sorti en 2005.
== fan,com 2000 2 Charlie et la Chocolaterie
Quel acteur joue Charlie Bucket dans « Charlie et la Chocolaterie » (2005) ? | Freddie Highmore | Johnny Depp | Christopher Lee | Ben Stiller | Jim Carrey
Quelle actrice joue la mère de Charlie dans « Charlie et la Chocolaterie » (2005) ? | Helena Bonham Carter | Jennifer Aniston | Meryl Streep | Abigail Breslin | Émilie Dequenne // Aussi dans « Sweeney Todd » (2007).
Quel acteur joue le docteur Wonka dans « Charlie et la Chocolaterie » (2005) ? | Christopher Lee | Johnny Depp | Freddie Highmore | Ben Stiller | Jim Carrey // Aussi dans « L'Homme au pistolet d'or » (1974).
Quel rôle joue Christopher Lee dans « Charlie et la Chocolaterie » (2005) ? | Le docteur Wonka | Willy Wonka | Dieu | Larry Daley | Mani
== fan 2000 3 Charlie et la Chocolaterie
Quelle actrice joue à la fois dans « Charlie et la Chocolaterie » et dans « Big Fish » ? | Helena Bonham Carter | Émilie Dequenne | Keira Knightley | Meryl Streep | Renée Zellweger
== pol 2000 1 Da Vinci Code
Quel acteur joue Robert Langdon dans « Da Vinci Code » (2006) ? | Tom Hanks | Ian McKellen | Jean Reno | George Clooney | Gary Oldman // Aussi dans « Big » (1988).
Quel rôle joue Tom Hanks dans « Da Vinci Code » (2006) ? | Robert Langdon | Leigh Teabing | Bezu Fache | Ruby | Alonzo Harris
Dans quel film Tom Hanks joue-t-il Robert Langdon ? | Da Vinci Code | La Ligne verte | Philadelphia | Memento | 36 quai des Orfèvres // Sorti en 2006.
Quelle actrice joue Sophie Neveu dans « Da Vinci Code » (2006) ? | Audrey Tautou | Rachel McAdams | Carrie-Anne Moss | Amy Adams | Marie-Josée Croze // Aussi dans « L'Auberge espagnole » (2002).
Quel rôle joue Audrey Tautou dans « Da Vinci Code » (2006) ? | Sophie Neveu | Natalie | Madolyn | Hélène | Brenda Strong
Dans quel film Audrey Tautou joue-t-elle Sophie Neveu ? | Da Vinci Code | Le Fabuleux Destin d'Amélie Poulain | L'Auberge espagnole | American Gangster | Memento // Sorti en 2006.
Quel film réunit Tom Hanks et Audrey Tautou ? | Da Vinci Code | Ne le dis à personne | Sherlock Holmes | 36 quai des Orfèvres | Minority Report // Sorti en 2006.
== pol 2000 2 Da Vinci Code
Quel acteur joue Leigh Teabing dans « Da Vinci Code » (2006) ? | Ian McKellen | Tom Hanks | Jean Reno | Ethan Hawke | Josh Brolin // Aussi dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001).
Quel rôle joue Ian McKellen dans « Da Vinci Code » (2006) ? | Leigh Teabing | Robert Langdon | Bezu Fache | Colin Sullivan | Le Joker
Quel acteur joue Bezu Fache dans « Da Vinci Code » (2006) ? | Jean Reno | Tom Hanks | Ian McKellen | Tom Cruise | Gérard Depardieu // Aussi dans « Le Grand Bleu » (1988).
Quel rôle joue Jean Reno dans « Da Vinci Code » (2006) ? | Bezu Fache | Robert Langdon | Leigh Teabing | John Anderton | Alonzo Harris
== sf,act 2000 2 District 9
Quel acteur joue Wikus van de Merwe dans « District 9 » (2009) ? | Sharlto Copley | Tom Cruise | Shia LaBeouf | Patrick Stewart | Willem Dafoe // Aussi dans « Monkey Man » (2024).
Quel rôle joue Sharlto Copley dans « District 9 » (2009) ? | Wikus van de Merwe | John Anderton | L'agent Simmons | Wolverine | Tony Stark
Dans quel film Sharlto Copley joue-t-il Wikus van de Merwe ? | District 9 | Maléfique | Monkey Man | Resident Evil | La Guerre des mondes // Sorti en 2009.
== dra 2000 1 Erin Brockovich, seule contre tous
Quelle actrice joue Erin Brockovich dans « Erin Brockovich, seule contre tous » (2000) ? | Julia Roberts | Freida Pinto | Cate Blanchett | Hilary Swank | Michelle Williams // Aussi dans « Hook ou la Revanche du capitaine Crochet » (1991).
Quel acteur joue Ed Masry dans « Erin Brockovich, seule contre tous » (2000) ? | Albert Finney | Ewan McGregor | Heath Ledger | Javier Bardem | Clint Eastwood // Aussi dans « Le Crime de l'Orient-Express » (1974).
Quel rôle joue Albert Finney dans « Erin Brockovich, seule contre tous » (2000) ? | Ed Masry | Anton Chigurh | Edward Cullen | Chris Gardner | Frank Abagnale Jr.
Dans quel film Albert Finney joue-t-il Ed Masry ? | Erin Brockovich, seule contre tous | Le Crime de l'Orient-Express | Big Fish | Le Fabuleux Destin d'Amélie Poulain | L'Auberge espagnole // Sorti en 2000.
Quel film réunit Julia Roberts et Albert Finney ? | Erin Brockovich, seule contre tous | Le Pianiste | Million Dollar Baby | 8 Mile | Slumdog Millionaire // Sorti en 2000.
== sf,dra 2000 2 Eternal Sunshine of the Spotless Mind
Quel acteur joue Joel Barish dans « Eternal Sunshine of the Spotless Mind » (2004) ? | Jim Carrey | Elijah Wood | Michael Caine | Heath Ledger | Tom Cruise // Aussi dans « Bruce tout-puissant » (2003).
Quel rôle joue Jim Carrey dans « Eternal Sunshine of the Spotless Mind » (2004) ? | Joel Barish | Patrick | Eddie Dupris | Xavier | Chuck Noland
Dans quel film Jim Carrey joue-t-il Joel Barish ? | Eternal Sunshine of the Spotless Mind | The Mask | Bruce tout-puissant | Les Fils de l'homme | Little Miss Sunshine // Sorti en 2004.
Quelle actrice joue Clementine dans « Eternal Sunshine of the Spotless Mind » (2004) ? | Kate Winslet | Julianne Moore | Gwyneth Paltrow | Marion Cotillard | Michelle Williams // Aussi dans « Titanic » (1997).
Quel rôle joue Kate Winslet dans « Eternal Sunshine of the Spotless Mind » (2004) ? | Clementine | La sorcière | Mikaela Banes | Tornade | Selena
Dans quel film Kate Winslet joue-t-elle Clementine ? | Eternal Sunshine of the Spotless Mind | Titanic | Les Fils de l'homme | Slumdog Millionaire | Le Diable s'habille en Prada // Sorti en 2004.
Quel film réunit Jim Carrey et Kate Winslet ? | Eternal Sunshine of the Spotless Mind | Les Fils de l'homme | 28 jours plus tard | À la recherche du bonheur | Le Secret de Brokeback Mountain // Sorti en 2004.
== sf,dra 2000 3 Eternal Sunshine of the Spotless Mind
Quel acteur joue Patrick dans « Eternal Sunshine of the Spotless Mind » (2004) ? | Elijah Wood | Jim Carrey | Clive Owen | Hugh Grant | Tom Cruise // Aussi dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001).
Quel rôle joue Elijah Wood dans « Eternal Sunshine of the Spotless Mind » (2004) ? | Patrick | Joel Barish | Theo Faron | Ennis Del Mar | Xavier
== act 2000 1 Fast and Furious
Quel acteur joue Dominic Toretto dans « Fast and Furious » (2001) ? | Vin Diesel | Paul Walker | Tim Robbins | Jason Statham | Robert Downey Jr.
Quel rôle joue Vin Diesel dans « Fast and Furious » (2001) ? | Dominic Toretto | Brian O'Conner | Sam Witwicky | Ray Ferrier | Le professeur Xavier
Dans quel film Vin Diesel joue-t-il Dominic Toretto ? | Fast and Furious | Transformers | Mr. et Mrs. Smith | Casino Royale | La Mémoire dans la peau // Sorti en 2001.
Quel film réunit Vin Diesel et Paul Walker ? | Fast and Furious | X-Men | OSS 117 : Le Caire, nid d'espions | Mr. et Mrs. Smith | Benjamin Gates et le Trésor des Templiers // Sorti en 2001.
== act 2000 2 Fast and Furious
Quel acteur joue Brian O'Conner dans « Fast and Furious » (2001) ? | Paul Walker | Vin Diesel | Will Smith | Hugh Jackman | Jude Law
Quel rôle joue Paul Walker dans « Fast and Furious » (2001) ? | Brian O'Conner | Dominic Toretto | Le Bouffon vert | Maximus | Alex West
Dans quel film Paul Walker joue-t-il Brian O'Conner ? | Fast and Furious | La Mémoire dans la peau | Sherlock Holmes | Taken | Banlieue 13 // Sorti en 2001.
Quelle actrice joue Letty dans « Fast and Furious » (2001) ? | Michelle Rodriguez | Jordana Brewster | Lucy Liu | Rachel McAdams | Gwyneth Paltrow // Aussi dans « Resident Evil » (2002).
Quel rôle joue Michelle Rodriguez dans « Fast and Furious » (2001) ? | Letty | Mia Toretto | Alice | Marie | Lenore
Quelle actrice joue à la fois dans « Fast and Furious » et dans « Resident Evil » ? | Michelle Rodriguez | Milla Jovovich | Jordana Brewster | Bridget Moynahan | Kirsten Dunst
== act 2000 3 Fast and Furious
Quelle actrice joue Mia Toretto dans « Fast and Furious » (2001) ? | Jordana Brewster | Michelle Rodriguez | Eva Green | Maggie Grace | Halle Berry
Quel rôle joue Jordana Brewster dans « Fast and Furious » (2001) ? | Mia Toretto | Letty | Marie | Larmina El Akmar Betouche | Agatha
== act,ave,dra 2000 1 Gladiator
Quel acteur joue Maximus dans « Gladiator » (2000) ? | Russell Crowe | Joaquin Phoenix | Djimon Hounsou | Tom Hanks | Daniel Craig // Aussi dans « American Gangster » (2007).
Quel rôle joue Russell Crowe dans « Gladiator » (2000) ? | Maximus | Commode | Juba | Alex West | Chuck Noland
Dans quel film Russell Crowe joue-t-il Maximus ? | Gladiator | Un homme d'exception | American Gangster | Tomb Raider | Sherlock Holmes // Sorti en 2000.
Quel acteur joue Commode dans « Gladiator » (2000) ? | Joaquin Phoenix | Russell Crowe | Djimon Hounsou | Orlando Bloom | Daniel Craig // Aussi dans « Joker » (2019).
Quel rôle joue Joaquin Phoenix dans « Gladiator » (2000) ? | Commode | Maximus | Juba | Achille | Alex West
Dans quel film Joaquin Phoenix joue-t-il Commode ? | Gladiator | Joker | Napoléon | Seul au monde | Sherlock Holmes // Sorti en 2000.
Quel film réunit Russell Crowe et Joaquin Phoenix ? | Gladiator | Troie | Sherlock Holmes | Tomb Raider | Seul au monde // Sorti en 2000.
== act,ave,dra 2000 2 Gladiator
Quelle actrice joue Lucilla dans « Gladiator » (2000) ? | Connie Nielsen | Rachel McAdams | Diane Kruger | Natalie Portman | Abigail Breslin // Aussi dans « Wonder Woman » (2017).
Quel rôle joue Connie Nielsen dans « Gladiator » (2000) ? | Lucilla | Lara Croft | Abigail Chase | Irene Adler | Alma
Quel acteur joue Proximo dans « Gladiator » (2000) ? | Oliver Reed | Russell Crowe | Joaquin Phoenix | Nicolas Cage | Tom Hanks // Aussi dans « Les Trois Mousquetaires » (1973).
== dra 2000 2 Gladiator
Quel acteur joue à la fois dans « Gladiator » et dans « Un homme d'exception » ? | Russell Crowe | Joaquin Phoenix | Djimon Hounsou | Daniel Craig | Tom Hanks
== act,ave,dra 2000 3 Gladiator
Quel acteur joue Juba dans « Gladiator » (2000) ? | Djimon Hounsou | Russell Crowe | Joaquin Phoenix | Robert Downey Jr. | Brad Pitt
Quel rôle joue Djimon Hounsou dans « Gladiator » (2000) ? | Juba | Maximus | Commode | Le docteur Watson | Lord Croft
== fan,ave 2000 1 Harry Potter et la Coupe de feu
Quel acteur joue Harry Potter dans « Harry Potter et la Coupe de feu » (2005) ? | Daniel Radcliffe | Ralph Fiennes | Robert Pattinson | James McAvoy | Jack Black // Aussi dans « La Dame en noir » (2012).
Quel acteur joue Voldemort dans « Harry Potter et la Coupe de feu » (2005) ? | Ralph Fiennes | Daniel Radcliffe | Robert Pattinson | Owen Wilson | Ian McKellen // Aussi dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011).
Quel rôle joue Ralph Fiennes dans « Harry Potter et la Coupe de feu » (2005) ? | Voldemort | Cedric Diggory | Albus Dumbledore | Frodon | Larry Daley
Dans quel film Ralph Fiennes joue-t-il Voldemort ? | Harry Potter et la Coupe de feu | La Liste de Schindler | Le Menu | Le Pacte des loups | La Nuit au musée // Sorti en 2005.
Quel film réunit Daniel Radcliffe et Ralph Fiennes ? | Harry Potter et la Coupe de feu | Pirates des Caraïbes : La Malédiction du Black Pearl | La Nuit au musée | King Kong | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique // Sorti en 2005.
== fan 2000 2 Harry Potter et la Coupe de feu
Quel acteur joue à la fois dans « Harry Potter et la Coupe de feu » et dans « Twilight, chapitre I : Fascination » ? | Robert Pattinson | Michael Gambon | Brendan Gleeson | Orlando Bloom | Alan Rickman
== fan,ave 2000 2 Harry Potter et la Coupe de feu
Quel acteur joue Cedric Diggory dans « Harry Potter et la Coupe de feu » (2005) ? | Robert Pattinson | Daniel Radcliffe | Ralph Fiennes | Ian McKellen | Ben Stiller // Aussi dans « Twilight, chapitre I : Fascination » (2008).
Quel rôle joue Robert Pattinson dans « Harry Potter et la Coupe de feu » (2005) ? | Cedric Diggory | Voldemort | Albus Dumbledore | Frodon | Jean-François de Morangias
== fan,ave 2000 3 Harry Potter et la Coupe de feu
Quelle actrice joue Fleur Delacour dans « Harry Potter et la Coupe de feu » (2005) ? | Clémence Poésy | Maggie Smith | Tilda Swinton | Naomi Watts | Cate Blanchett
Quel rôle joue Clémence Poésy dans « Harry Potter et la Coupe de feu » (2005) ? | Fleur Delacour | Galadriel | Elizabeth Swann | Sylvia | Hermione Granger
Quel acteur joue Albus Dumbledore dans « Harry Potter et la Coupe de feu » (2005) ? | Michael Gambon | Daniel Radcliffe | Ralph Fiennes | William Moseley | Adrien Brody
Quel acteur joue Maugrey Fol Œil dans « Harry Potter et la Coupe de feu » (2005) ? | Brendan Gleeson | Daniel Radcliffe | Ralph Fiennes | Adrien Brody | Elijah Wood // Aussi dans « 28 jours plus tard » (2002).
== fan 2000 1 Harry Potter à l'école des sorciers
{Hibou}{Baguette magique}Quel acteur devient célèbre à 12 ans grâce à ce film ? | Daniel Radcliffe | Rupert Grint | Elijah Wood | Freddie Highmore | Robert Pattinson
== fan,ave 2000 1 Harry Potter à l'école des sorciers
Quel acteur joue Harry Potter dans « Harry Potter à l'école des sorciers » (2001) ? | Daniel Radcliffe | Rupert Grint | Alan Rickman | Johnny Depp | Ralph Fiennes // Aussi dans « La Dame en noir » (2012).
Quelle actrice joue Hermione Granger dans « Harry Potter à l'école des sorciers » (2001) ? | Emma Watson | Maggie Smith | Émilie Dequenne | Cate Blanchett | Naomi Watts // Aussi dans « La Belle et la Bête » (2017).
Quel rôle joue Emma Watson dans « Harry Potter à l'école des sorciers » (2001) ? | Hermione Granger | Minerva McGonagall | Lucy Pevensie | Galadriel | Fleur Delacour
Dans quel film Emma Watson joue-t-elle Hermione Granger ? | Harry Potter à l'école des sorciers | La Belle et la Bête | King Kong | Le Pacte des loups | Harry Potter et la Coupe de feu // Sorti en 2001.
Quel film réunit Daniel Radcliffe et Emma Watson ? | Harry Potter à l'école des sorciers | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique | Le Seigneur des anneaux : La Communauté de l'anneau | Pirates des Caraïbes : La Malédiction du Black Pearl | Le Pacte des loups // Sorti en 2001.
== fan,ave 2000 2 Harry Potter à l'école des sorciers
Quel acteur joue Ron Weasley dans « Harry Potter à l'école des sorciers » (2001) ? | Rupert Grint | Daniel Radcliffe | Alan Rickman | Adrien Brody | Ralph Fiennes
Quel rôle joue Rupert Grint dans « Harry Potter à l'école des sorciers » (2001) ? | Ron Weasley | Severus Rogue | Hagrid | Ahkmenrah | Frodon
Quel acteur joue Severus Rogue dans « Harry Potter à l'école des sorciers » (2001) ? | Alan Rickman | Daniel Radcliffe | Rupert Grint | James McAvoy | Adrien Brody // Aussi dans « Robin des Bois, prince des voleurs » (1991).
Quel rôle joue Alan Rickman dans « Harry Potter à l'école des sorciers » (2001) ? | Severus Rogue | Ron Weasley | Hagrid | Larry Daley | Grégoire de Fronsac
Quelle actrice joue Minerva McGonagall dans « Harry Potter à l'école des sorciers » (2001) ? | Maggie Smith | Emma Watson | Cate Blanchett | Monica Bellucci | Connie Nielsen // Aussi dans « Sister Act » (1992).
== fan,ave 2000 3 Harry Potter à l'école des sorciers
Quel acteur joue Hagrid dans « Harry Potter à l'école des sorciers » (2001) ? | Robbie Coltrane | Daniel Radcliffe | Rupert Grint | Elijah Wood | Samuel Le Bihan
Quel acteur joue Albus Dumbledore dans « Harry Potter à l'école des sorciers » (2001) ? | Richard Harris | Daniel Radcliffe | Rupert Grint | Samuel Le Bihan | Elijah Wood
== sf 2000 1 I, Robot
Quel acteur joue à la fois dans « I, Robot » et dans « Je suis une légende » ? | Will Smith | John Turturro | Tobey Maguire | Ian McKellen | Robert Downey Jr.
{Robot}{Chaussure}Quel acteur mène l'enquête dans ce film de 2004 ? | Will Smith | Tom Cruise | Denzel Washington | Keanu Reeves | Matt Damon // « I, Robot ».
== sf,act 2000 1 I, Robot
Quel acteur joue Del Spooner dans « I, Robot » (2004) ? | Will Smith | Patrick Stewart | Tobey Maguire | Robert Downey Jr. | Tom Cruise // Aussi dans « Men in Black » (1997).
Quel rôle joue Will Smith dans « I, Robot » (2004) ? | Del Spooner | John Anderton | Peter Parker | Magnéto | L'agent Simmons
Dans quel film Will Smith joue-t-il Del Spooner ? | I, Robot | Aladdin | Independence Day | Spider-Man | Iron Man // Sorti en 2004.
Quel film réunit Will Smith et Bridget Moynahan ? | I, Robot | Iron Man | Minority Report | La Guerre des mondes | Transformers // Sorti en 2004.
== sf,act 2000 2 I, Robot
Quelle actrice joue Susan Calvin dans « I, Robot » (2004) ? | Bridget Moynahan | Halle Berry | Megan Fox | Samantha Morton | Kirsten Dunst
Quel rôle joue Bridget Moynahan dans « I, Robot » (2004) ? | Susan Calvin | Agatha | Tornade | Alice | La Mariée
Dans quel film Bridget Moynahan joue-t-elle Susan Calvin ? | I, Robot | Iron Man | X-Men | District 9 | La Guerre des mondes // Sorti en 2004.
== act 2000 1 Iron Man
Quel acteur joue à la fois dans « Iron Man » et dans « Sherlock Holmes » ? | Robert Downey Jr. | Jude Law | Jeff Bridges | Tom Cruise | Ian McKellen
== act,sf 2000 1 Iron Man
Quel acteur joue Tony Stark dans « Iron Man » (2008) ? | Robert Downey Jr. | Jeff Bridges | John Turturro | Patrick Stewart | Tom Cruise // Aussi dans « Sherlock Holmes » (2009).
Quel rôle joue Robert Downey Jr. dans « Iron Man » (2008) ? | Tony Stark | Obadiah Stane | Sam Witwicky | Le professeur Xavier | Ray Ferrier
Dans quel film Robert Downey Jr. joue-t-il Tony Stark ? | Iron Man | Sherlock Holmes | Oppenheimer | Minority Report | Spider-Man // Sorti en 2008.
Quelle actrice joue Pepper Potts dans « Iron Man » (2008) ? | Gwyneth Paltrow | Megan Fox | Kirsten Dunst | Dakota Fanning | Milla Jovovich // Aussi dans « Seven » (1995).
Quel rôle joue Gwyneth Paltrow dans « Iron Man » (2008) ? | Pepper Potts | Susan Calvin | Tornade | Agatha | Padmé Amidala
Dans quel film Gwyneth Paltrow joue-t-elle Pepper Potts ? | Iron Man | Seven | I, Robot | La Guerre des mondes | Minority Report // Sorti en 2008.
Quel film réunit Robert Downey Jr. et Gwyneth Paltrow ? | Iron Man | X-Men | Minority Report | Spider-Man | La Guerre des mondes // Sorti en 2008.
== act,sf 2000 2 Iron Man
Quel acteur joue Obadiah Stane dans « Iron Man » (2008) ? | Jeff Bridges | Robert Downey Jr. | J. K. Simmons | Tom Cruise | Hugh Jackman // Aussi dans « The Big Lebowski » (1998).
Quel rôle joue Jeff Bridges dans « Iron Man » (2008) ? | Obadiah Stane | Tony Stark | Le Bouffon vert | Ray Ferrier | Sam Witwicky
== hor,sf 2000 1 Je suis une légende
{Chien}{Zombie}Quel acteur est seul à New York avec sa chienne Sam ? | Will Smith | Brad Pitt | Tom Cruise | Cillian Murphy | Matt Damon // « Je suis une légende ».
== sf,hor 2000 1 Je suis une légende
Quel acteur joue Robert Neville dans « Je suis une légende » (2007) ? | Will Smith | Cillian Murphy | Tobey Maguire | Tom Cruise | Jeff Bridges // Aussi dans « Men in Black » (1997).
Quel rôle joue Will Smith dans « Je suis une légende » (2007) ? | Robert Neville | Darry | Pierre Niémans | Le juge Turpin | Ed
Dans quel film Will Smith joue-t-il Robert Neville ? | Je suis une légende | Independence Day | Men in Black | Resident Evil | 28 jours plus tard // Sorti en 2007.
Quel film réunit Will Smith et Alice Braga ? | Je suis une légende | Resident Evil | 28 jours plus tard | District 9 | Sweeney Todd // Sorti en 2007.
== sf,hor 2000 2 Je suis une légende
Quelle actrice joue Anna dans « Je suis une légende » (2007) ? | Alice Braga | Naomie Harris | Michelle Rodriguez | Belén Rueda | Nadia Farès
Quel rôle joue Alice Braga dans « Je suis une légende » (2007) ? | Anna | Rain Ocampo | Selena | Padmé Amidala | Rachel Keller
Dans quel film Alice Braga joue-t-elle Anna ? | Je suis une légende | Resident Evil | 28 jours plus tard | La Guerre des mondes | Star Wars, épisode III : La Revanche des Sith // Sorti en 2007.
== hor 2000 3 Jeepers Creepers
Quel acteur joue Darry dans « Jeepers Creepers » (2001) ? | Justin Long | Jonathan Breck | Johnny Depp | Jesse Eisenberg | Tobin Bell
Quel rôle joue Justin Long dans « Jeepers Creepers » (2001) ? | Darry | Le Creeper | Mani | Max Kerkerian | Jigsaw
Dans quel film Justin Long joue-t-il Darry ? | Jeepers Creepers | Sweeney Todd | Les Rivières pourpres | Resident Evil | L'Orphelinat // Sorti en 2001.
Quelle actrice joue Trish dans « Jeepers Creepers » (2001) ? | Gina Philips | Alice Braga | Milla Jovovich | Belén Rueda | Émilie Dequenne
Quel rôle joue Gina Philips dans « Jeepers Creepers » (2001) ? | Trish | Wichita | Laura | Anna | Alice
Dans quel film Gina Philips joue-t-elle Trish ? | Jeepers Creepers | Le Cercle | Le Pacte des loups | Saw | Les Rivières pourpres // Sorti en 2001.
Quel acteur joue le Creeper dans « Jeepers Creepers » (2001) ? | Jonathan Breck | Justin Long | Jesse Eisenberg | Leigh Whannell | Johnny Depp
Quel rôle joue Jonathan Breck dans « Jeepers Creepers » (2001) ? | Le Creeper | Darry | Max Kerkerian | Jigsaw | Le juge Turpin
Quel film réunit Justin Long et Gina Philips ? | Jeepers Creepers | Les Autres | Resident Evil | Sweeney Todd | Saw // Sorti en 2001.
== act 2000 1 Kill Bill : Volume 1
Quelle actrice joue la Mariée dans « Kill Bill : Volume 1 » (2003) ? | Uma Thurman | Lucy Liu | Vivica A. Fox | Shu Qi | Diane Kruger // Aussi dans « Pulp Fiction » (1994).
Quel rôle joue Uma Thurman dans « Kill Bill : Volume 1 » (2003) ? | La Mariée | O-Ren Ishii | Vernita Green | Rachel | Larmina El Akmar Betouche
Dans quel film Uma Thurman joue-t-elle la Mariée ? | Kill Bill : Volume 1 | Pulp Fiction | Bienvenue à Gattaca | Gladiator | Transformers // Sorti en 2003.
Quel film réunit Uma Thurman et Lucy Liu ? | Kill Bill : Volume 1 | OSS 117 : Le Caire, nid d'espions | The Dark Knight | Spider-Man | Resident Evil // Sorti en 2003.
== act 2000 2 Kill Bill : Volume 1
Quelle actrice joue O-Ren Ishii dans « Kill Bill : Volume 1 » (2003) ? | Lucy Liu | Uma Thurman | Vivica A. Fox | Maggie Grace | Bérénice Bejo
Quel rôle joue Lucy Liu dans « Kill Bill : Volume 1 » (2003) ? | O-Ren Ishii | La Mariée | Vernita Green | Pepper Potts | Alice
Dans quel film Lucy Liu joue-t-elle O-Ren Ishii ? | Kill Bill : Volume 1 | Casino Royale | OSS 117 : Le Caire, nid d'espions | Benjamin Gates et le Trésor des Templiers | Sherlock Holmes // Sorti en 2003.
Quelle actrice joue Vernita Green dans « Kill Bill : Volume 1 » (2003) ? | Vivica A. Fox | Uma Thurman | Lucy Liu | Famke Janssen | Bridget Moynahan
Quel rôle joue Vivica A. Fox dans « Kill Bill : Volume 1 » (2003) ? | Vernita Green | La Mariée | O-Ren Ishii | Irene Adler | Vesper Lynd
Quelle actrice joue Elle Driver dans « Kill Bill : Volume 1 » (2003) ? | Daryl Hannah | Uma Thurman | Lucy Liu | Kirsten Dunst | Maggie Grace // Aussi dans « Blade Runner » (1982).
Quel rôle joue Daryl Hannah dans « Kill Bill : Volume 1 » (2003) ? | Elle Driver | La Mariée | O-Ren Ishii | Kim | Vesper Lynd
== ave,fan 2000 1 King Kong
Quelle actrice joue Ann Darrow dans « King Kong » (2005) ? | Naomi Watts | Keira Knightley | Tilda Swinton | Kristen Stewart | Rachel McAdams // Aussi dans « Le Cercle » (2002).
Quel rôle joue Naomi Watts dans « King Kong » (2005) ? | Ann Darrow | Elizabeth Swann | Hermione Granger | Neytiri | Grace
Dans quel film Naomi Watts joue-t-elle Ann Darrow ? | King Kong | Le Cercle | La Nuit au musée | Le Seigneur des anneaux : La Communauté de l'anneau | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique // Sorti en 2005.
Quel acteur joue Jack Driscoll dans « King Kong » (2005) ? | Adrien Brody | Jack Black | Orlando Bloom | Ben Stiller | Elijah Wood // Aussi dans « Le Pianiste » (2002).
Quel rôle joue Adrien Brody dans « King Kong » (2005) ? | Jack Driscoll | Carl Denham | Voldemort | Will Turner | Hagrid
Dans quel film Adrien Brody joue-t-il Jack Driscoll ? | King Kong | Le Pianiste | Pirates des Caraïbes : La Malédiction du Black Pearl | Le Seigneur des anneaux : La Communauté de l'anneau | La Nuit au musée // Sorti en 2005.
Quel film réunit Naomi Watts et Adrien Brody ? | King Kong | La Nuit au musée | Le Pacte des loups | Harry Potter à l'école des sorciers | Le Seigneur des anneaux : La Communauté de l'anneau // Sorti en 2005.
== ave,fan 2000 2 King Kong
Quel acteur joue Carl Denham dans « King Kong » (2005) ? | Jack Black | Adrien Brody | Johnny Depp | James McAvoy | Elijah Wood // Aussi dans « Jumanji : Bienvenue dans la jungle » (2017).
Quel rôle joue Jack Black dans « King Kong » (2005) ? | Carl Denham | Jack Driscoll | Grégoire de Fronsac | Jack Sparrow | Sam
Quel acteur a prêté ses gestes à la fois à Gollum et à King Kong ? | Andy Serkis | Doug Jones | Bill Nighy | Jack Black | Martin Freeman
== com,dra 2000 1 L'Auberge espagnole
Quel acteur joue Xavier dans « L'Auberge espagnole » (2002) ? | Romain Duris | Jamel Debbouze | Steve Carell | Stanley Tucci | Leonardo DiCaprio // Aussi dans « Coupez ! » (2022).
Quel rôle joue Romain Duris dans « L'Auberge espagnole » (2002) ? | Xavier | Frank | Nigel | Mark Darcy | Nino Quincampoix
Dans quel film Romain Duris joue-t-il Xavier ? | L'Auberge espagnole | Coupez ! | Le Règne animal | Le Journal de Bridget Jones | Little Miss Sunshine // Sorti en 2002.
Quelle actrice joue Isabelle dans « L'Auberge espagnole » (2002) ? | Cécile de France | Kelly Reilly | Audrey Tautou | Anne Hathaway | Renée Zellweger // Aussi dans « Mesrine : L'Instinct de mort » (2008).
Quel rôle joue Cécile de France dans « L'Auberge espagnole » (2002) ? | Isabelle | Wendy | Martine | Olive | Miranda Priestly
Dans quel film Cécile de France joue-t-elle Isabelle ? | L'Auberge espagnole | Mesrine : L'Instinct de mort | Le Fabuleux Destin d'Amélie Poulain | Le Diable s'habille en Prada | Le Journal de Bridget Jones // Sorti en 2002.
Quel film réunit Romain Duris et Cécile de France ? | L'Auberge espagnole | Little Miss Sunshine | Arrête-moi si tu peux | Le Journal de Bridget Jones | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2002.
== com,dra 2000 2 L'Auberge espagnole
Quelle actrice joue Wendy dans « L'Auberge espagnole » (2002) ? | Kelly Reilly | Cécile de France | Audrey Tautou | Amy Adams | Emily Blunt
Quel rôle joue Kelly Reilly dans « L'Auberge espagnole » (2002) ? | Wendy | Isabelle | Martine | Miranda Priestly | Olive
Quelle actrice joue Martine dans « L'Auberge espagnole » (2002) ? | Audrey Tautou | Cécile de France | Kelly Reilly | Abigail Breslin | Meryl Streep // Aussi dans « Le Fabuleux Destin d'Amélie Poulain » (2001).
Quel rôle joue Audrey Tautou dans « L'Auberge espagnole » (2002) ? | Martine | Isabelle | Wendy | Sheryl | Miranda Priestly
== hor 2000 3 L'Orphelinat
Quelle actrice joue Laura dans « L'Orphelinat » (2007) ? | Belén Rueda | Geraldine Chaplin | Émilie Dequenne | Naomie Harris | Fionnula Flanagan
Quel rôle joue Belén Rueda dans « L'Orphelinat » (2007) ? | Laura | La médium Aurora | Alice | Rachel Keller | Marianne
Dans quel film Belén Rueda joue-t-elle Laura ? | L'Orphelinat | Resident Evil | Je suis une légende | Les Rivières pourpres | Jeepers Creepers // Sorti en 2007.
Quelle actrice joue la médium Aurora dans « L'Orphelinat » (2007) ? | Geraldine Chaplin | Belén Rueda | Alice Braga | Kate Ashfield | Milla Jovovich
Quel rôle joue Geraldine Chaplin dans « L'Orphelinat » (2007) ? | La médium Aurora | Laura | Wichita | Sylvia | Mme Lovett
Dans quel film Geraldine Chaplin joue-t-elle la médium Aurora ? | L'Orphelinat | Les Rivières pourpres | 28 jours plus tard | Shaun of the Dead | Bienvenue à Zombieland // Sorti en 2007.
Quel film réunit Belén Rueda et Geraldine Chaplin ? | L'Orphelinat | Le Pacte des loups | Shaun of the Dead | Le Cercle | Je suis une légende // Sorti en 2007.
== fan,dra 2000 1 L'Étrange Histoire de Benjamin Button
Quel acteur joue Benjamin Button dans « L'Étrange Histoire de Benjamin Button » (2008) ? | Brad Pitt | Ewan McGregor | Elijah Wood | Samuel Le Bihan | Rami Malek // Aussi dans « Le Secret de la cité perdue » (2022).
Quelle actrice joue Daisy dans « L'Étrange Histoire de Benjamin Button » (2008) ? | Cate Blanchett | Sylvie Testud | Kate Winslet | Michelle Williams | Freida Pinto // Aussi dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001).
Quel rôle joue Cate Blanchett dans « L'Étrange Histoire de Benjamin Button » (2008) ? | Daisy | La sorcière | Ofelia | Bella Swan | Clementine
Dans quel film Cate Blanchett joue-t-elle Daisy ? | L'Étrange Histoire de Benjamin Button | Le Seigneur des anneaux : La Communauté de l'anneau | Don't Look Up : Déni cosmique | Twilight, chapitre I : Fascination | Big Fish // Sorti en 2008.
Quel film réunit Brad Pitt et Cate Blanchett ? | L'Étrange Histoire de Benjamin Button | Twilight, chapitre I : Fascination | Le Labyrinthe de Pan | Big Fish | King Kong // Sorti en 2008.
== com 2000 2 La Doublure
Quel acteur joue François Pignon dans « La Doublure » (2006) ? | Gad Elmaleh | Daniel Auteuil | Stanley Tucci | Jean Dujardin | George Clooney
Quel rôle joue Gad Elmaleh dans « La Doublure » (2006) ? | François Pignon | Pierre Levasseur | Dieu | Columbus | Frank
Dans quel film Gad Elmaleh joue-t-il François Pignon ? | La Doublure | Le Diable s'habille en Prada | Astérix et Obélix : Mission Cléopâtre | Brice de Nice | Bienvenue à Zombieland // Sorti en 2006.
Quel acteur joue Pierre Levasseur dans « La Doublure » (2006) ? | Daniel Auteuil | Gad Elmaleh | Stanley Tucci | Jamel Debbouze | Hugh Grant // Aussi dans « La Reine Margot » (1994).
Quel rôle joue Daniel Auteuil dans « La Doublure » (2006) ? | Pierre Levasseur | François Pignon | Larry Daley | Frank Abagnale Jr. | Phil
Dans quel film Daniel Auteuil joue-t-il Pierre Levasseur ? | La Doublure | 36 quai des Orfèvres | La Reine Margot | L'Auberge espagnole | Shaun of the Dead // Sorti en 2006.
Quel film réunit Gad Elmaleh et Daniel Auteuil ? | La Doublure | Very Bad Trip | Arrête-moi si tu peux | Shaun of the Dead | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2006.
== com 2000 3 La Doublure
Quelle actrice joue Elena dans « La Doublure » (2006) ? | Alice Taglioni | Anne Hathaway | Jennifer Aniston | Emma Stone | Monica Bellucci
Quel rôle joue Alice Taglioni dans « La Doublure » (2006) ? | Elena | Annabelle | Isabelle | Brenda Strong | Grace
== sf,act 2000 1 La Guerre des mondes
Quel acteur joue Ray Ferrier dans « La Guerre des mondes » (2005) ? | Tom Cruise | Tim Robbins | Hugh Jackman | Tobey Maguire | Will Smith // Aussi dans « Edge of Tomorrow » (2014).
Quel rôle joue Tom Cruise dans « La Guerre des mondes » (2005) ? | Ray Ferrier | Harlan Ogilvy | Del Spooner | Le Bouffon vert | Wikus van de Merwe
Dans quel film Tom Cruise joue-t-il Ray Ferrier ? | La Guerre des mondes | Top Gun | Entretien avec un vampire | Iron Man | I, Robot // Sorti en 2005.
Quel film réunit Tom Cruise et Dakota Fanning ? | La Guerre des mondes | Resident Evil | Transformers | I, Robot | Spider-Man // Sorti en 2005.
== sf,act 2000 2 La Guerre des mondes
Quelle actrice joue Rachel dans « La Guerre des mondes » (2005) ? | Dakota Fanning | Kirsten Dunst | Halle Berry | Michelle Rodriguez | Bridget Moynahan
Quel rôle joue Dakota Fanning dans « La Guerre des mondes » (2005) ? | Rachel | Mary Jane Watson | Alice | Tornade | Lucilla
Dans quel film Dakota Fanning joue-t-elle Rachel ? | La Guerre des mondes | Resident Evil | I, Robot | X-Men | Spider-Man // Sorti en 2005.
Quel acteur joue Harlan Ogilvy dans « La Guerre des mondes » (2005) ? | Tim Robbins | Tom Cruise | Sharlto Copley | Shia LaBeouf | Tobey Maguire // Aussi dans « Les Évadés » (1994).
Quel rôle joue Tim Robbins dans « La Guerre des mondes » (2005) ? | Harlan Ogilvy | Ray Ferrier | Cyclope | Tony Stark | Sam Witwicky
== act 2000 1 La Mémoire dans la peau
Quel acteur joue Jason Bourne dans « La Mémoire dans la peau » (2002) ? | Matt Damon | Clive Owen | Mark Strong | Russell Crowe | Vin Diesel // Aussi dans « Seul sur Mars » (2015).
Quel rôle joue Matt Damon dans « La Mémoire dans la peau » (2002) ? | Jason Bourne | Le Professeur | Alex West | Wolverine | Le docteur Watson
Dans quel film Matt Damon joue-t-il Jason Bourne ? | La Mémoire dans la peau | Ocean's Eleven | Oppenheimer | District 9 | Fast and Furious // Sorti en 2002.
Quel film réunit Matt Damon et Franka Potente ? | La Mémoire dans la peau | Transformers | Minority Report | Spider-Man | Taken // Sorti en 2002.
== act 2000 2 La Mémoire dans la peau
Quelle actrice joue Marie dans « La Mémoire dans la peau » (2002) ? | Franka Potente | Rachel McAdams | Shu Qi | Bridget Moynahan | Connie Nielsen
Quel rôle joue Franka Potente dans « La Mémoire dans la peau » (2002) ? | Marie | Kim | Susan Calvin | La reine Gorgo | Rain Ocampo
Dans quel film Franka Potente joue-t-elle Marie ? | La Mémoire dans la peau | I, Robot | Fast and Furious | District 9 | 300 // Sorti en 2002.
Quel acteur joue le Professeur dans « La Mémoire dans la peau » (2002) ? | Clive Owen | Matt Damon | James Franco | Brad Pitt | François Berléand // Aussi dans « Les Fils de l'homme » (2006).
Quel rôle joue Clive Owen dans « La Mémoire dans la peau » (2002) ? | Le Professeur | Jason Bourne | Tony Stark | Leïto | Sam Witwicky
== dra 2000 1 La Môme
Quelle actrice joue Édith Piaf dans « La Môme » (2007) ? | Marion Cotillard | Sylvie Testud | Kate Winslet | Helen Hunt | Audrey Tautou // Aussi dans « Astérix et Obélix : L'Empire du Milieu » (2023).
Quel rôle joue Marion Cotillard dans « La Môme » (2007) ? | Édith Piaf | Mômone | Alma | Latika | Sheryl
Dans quel film Marion Cotillard joue-t-elle Édith Piaf ? | La Môme | Astérix et Obélix : L'Empire du Milieu | Taxi | Eternal Sunshine of the Spotless Mind | Le Labyrinthe de Pan // Sorti en 2007.
Quel film réunit Marion Cotillard et Sylvie Testud ? | La Môme | Le Pianiste | Sweeney Todd | Gladiator | Seul au monde // Sorti en 2007.
Quelle actrice française a reçu l'Oscar pour « La Môme » ? | Marion Cotillard | Juliette Binoche | Audrey Tautou | Sophie Marceau | Catherine Deneuve
== dra 2000 2 La Môme
Quelle actrice joue Mômone dans « La Môme » (2007) ? | Sylvie Testud | Marion Cotillard | Kelly Reilly | Renée Zellweger | Connie Nielsen
Quel rôle joue Sylvie Testud dans « La Môme » (2007) ? | Mômone | Édith Piaf | Miranda Priestly | Alma | Kelly
Dans quel film Sylvie Testud joue-t-elle Mômone ? | La Môme | Le Diable s'habille en Prada | No Country for Old Men | Le Pianiste | Big Fish // Sorti en 2007.
Quel acteur joue Louis Leplée dans « La Môme » (2007) ? | Gérard Depardieu | Johnny Depp | Robert Pattinson | Gérard Jugnot | Greg Kinnear // Aussi dans « Cyrano de Bergerac » (1990).
Quel rôle joue Gérard Depardieu dans « La Môme » (2007) ? | Louis Leplée | Jamal | Nino Quincampoix | Chuck Noland | Anton Chigurh
== fan,com,ave 2000 1 La Nuit au musée
Quel acteur joue Larry Daley dans « La Nuit au musée » (2006) ? | Ben Stiller | Robin Williams | Owen Wilson | William Moseley | Jim Carrey // Aussi dans « Mary à tout prix » (1998).
Quel rôle joue Ben Stiller dans « La Nuit au musée » (2006) ? | Larry Daley | Theodore Roosevelt | Jedediah | Numérobis | Jack Driscoll
Dans quel film Ben Stiller joue-t-il Larry Daley ? | La Nuit au musée | Mary à tout prix | Zoolander | Pirates des Caraïbes : La Malédiction du Black Pearl | Le Seigneur des anneaux : La Communauté de l'anneau // Sorti en 2006.
Quel acteur joue Theodore Roosevelt dans « La Nuit au musée » (2006) ? | Robin Williams | Ben Stiller | Owen Wilson | James McAvoy | Johnny Depp // Aussi dans « Madame Doubtfire » (1993).
Quel rôle joue Robin Williams dans « La Nuit au musée » (2006) ? | Theodore Roosevelt | Larry Daley | Jedediah | Jack Sparrow | Frodon
Dans quel film Robin Williams joue-t-il Theodore Roosevelt ? | La Nuit au musée | Jumanji | Will Hunting | Bruce tout-puissant | Harry Potter à l'école des sorciers // Sorti en 2006.
Quel film réunit Ben Stiller et Robin Williams ? | La Nuit au musée | Astérix et Obélix : Mission Cléopâtre | Bruce tout-puissant | Harry Potter et la Coupe de feu | Charlie et la Chocolaterie // Sorti en 2006.
== fan,com,ave 2000 2 La Nuit au musée
Quel acteur joue Jedediah dans « La Nuit au musée » (2006) ? | Owen Wilson | Ben Stiller | Robin Williams | Elijah Wood | Daniel Radcliffe // Aussi dans « Zoolander » (2001).
Quel rôle joue Owen Wilson dans « La Nuit au musée » (2006) ? | Jedediah | Larry Daley | Theodore Roosevelt | Numérobis | Grégoire de Fronsac
Quel acteur joue Ahkmenrah dans « La Nuit au musée » (2006) ? | Rami Malek | Ben Stiller | Robin Williams | Ian McKellen | Jim Carrey // Aussi dans « Mourir peut attendre » (2021).
Quel rôle joue Rami Malek dans « La Nuit au musée » (2006) ? | Ahkmenrah | Larry Daley | Theodore Roosevelt | Sam | Jack Sparrow
== hor 2000 1 Le Cercle
Quelle actrice joue Rachel Keller dans « Le Cercle » (2002) ? | Naomi Watts | Daveigh Chase | Kate Ashfield | Belén Rueda | Émilie Dequenne // Aussi dans « King Kong » (2005).
Quel rôle joue Naomi Watts dans « Le Cercle » (2002) ? | Rachel Keller | Samara | Anna | Little Rock | Laura
Dans quel film Naomi Watts joue-t-elle Rachel Keller ? | Le Cercle | King Kong | 28 jours plus tard | Les Rivières pourpres | Sweeney Todd // Sorti en 2002.
Quel film réunit Naomi Watts et Daveigh Chase ? | Le Cercle | 28 jours plus tard | L'Orphelinat | Jeepers Creepers | Je suis une légende // Sorti en 2002.
{Cassette vidéo}{Téléphone}Quelle actrice mène l'enquête dans ce film de 2002 ? | Naomi Watts | Nicole Kidman | Milla Jovovich | Sarah Michelle Gellar | Jennifer Connelly // « Le Cercle ».
== hor 2000 2 Le Cercle
Quelle actrice joue Samara dans « Le Cercle » (2002) ? | Daveigh Chase | Naomi Watts | Belén Rueda | Kate Ashfield | Helena Bonham Carter
Quel rôle joue Daveigh Chase dans « Le Cercle » (2002) ? | Samara | Rachel Keller | Mme Mills | Mme Lovett | Liz
Dans quel film Daveigh Chase joue-t-elle Samara ? | Le Cercle | 28 jours plus tard | L'Orphelinat | Resident Evil | Les Rivières pourpres // Sorti en 2002.
== com,dra 2000 1 Le Diable s'habille en Prada
Quelle actrice joue Miranda Priestly dans « Le Diable s'habille en Prada » (2006) ? | Meryl Streep | Anne Hathaway | Emily Blunt | Abigail Breslin | Amy Adams // Aussi dans « Out of Africa » (1985).
Quel rôle joue Meryl Streep dans « Le Diable s'habille en Prada » (2006) ? | Miranda Priestly | Andy Sachs | Emily | Isabelle | Sheryl
Dans quel film Meryl Streep joue-t-elle Miranda Priestly ? | Le Diable s'habille en Prada | Don't Look Up : Déni cosmique | Out of Africa | Arrête-moi si tu peux | L'Auberge espagnole // Sorti en 2006.
Quelle actrice joue Andy Sachs dans « Le Diable s'habille en Prada » (2006) ? | Anne Hathaway | Meryl Streep | Emily Blunt | Amy Adams | Cécile de France // Aussi dans « Interstellar » (2014).
Quel rôle joue Anne Hathaway dans « Le Diable s'habille en Prada » (2006) ? | Andy Sachs | Miranda Priestly | Emily | Brenda Strong | Isabelle
Dans quel film Anne Hathaway joue-t-elle Andy Sachs ? | Le Diable s'habille en Prada | Interstellar | Le Secret de Brokeback Mountain | Little Miss Sunshine | Arrête-moi si tu peux // Sorti en 2006.
Quel film réunit Meryl Streep et Anne Hathaway ? | Le Diable s'habille en Prada | Arrête-moi si tu peux | Le Fabuleux Destin d'Amélie Poulain | L'Auberge espagnole | Le Journal de Bridget Jones // Sorti en 2006.
== dra 2000 2 Le Diable s'habille en Prada
Quelle actrice joue à la fois dans « Le Diable s'habille en Prada » et dans « Le Secret de Brokeback Mountain » ? | Anne Hathaway | Meryl Streep | Emily Blunt | Kelly Reilly | Renée Zellweger
== com,dra 2000 3 Le Diable s'habille en Prada
Quel acteur joue Nigel dans « Le Diable s'habille en Prada » (2006) ? | Stanley Tucci | Romain Duris | Rufus | Steve Carell | Hugh Grant
Quel rôle joue Stanley Tucci dans « Le Diable s'habille en Prada » (2006) ? | Nigel | Lucien | Mark Darcy | Frank | Frank Abagnale Jr.
== com 2000 1 Le Fabuleux Destin d'Amélie Poulain
{Cuillère}{France}Quelle actrice adore briser la croûte des crèmes brûlées avec cet objet ? | Audrey Tautou | Marion Cotillard | Cécile de France | Bérénice Bejo | Ludivine Sagnier // Elle joue Amélie Poulain.
== com,dra 2000 1 Le Fabuleux Destin d'Amélie Poulain
Quelle actrice joue Amélie Poulain dans « Le Fabuleux Destin d'Amélie Poulain » (2001) ? | Audrey Tautou | Amy Adams | Toni Collette | Emily Blunt | Cécile de France // Aussi dans « Da Vinci Code » (2006).
Quel film réunit Audrey Tautou et Mathieu Kassovitz ? | Le Fabuleux Destin d'Amélie Poulain | Little Miss Sunshine | Le Journal de Bridget Jones | Le Diable s'habille en Prada | Arrête-moi si tu peux // Sorti en 2001.
== com,dra 2000 2 Le Fabuleux Destin d'Amélie Poulain
Quel acteur joue Nino Quincampoix dans « Le Fabuleux Destin d'Amélie Poulain » (2001) ? | Mathieu Kassovitz | Rufus | Jamel Debbouze | Steve Carell | Leonardo DiCaprio
Quel rôle joue Mathieu Kassovitz dans « Le Fabuleux Destin d'Amélie Poulain » (2001) ? | Nino Quincampoix | Lucien | L'épicier Collignon | Nigel | Xavier
Dans quel film Mathieu Kassovitz joue-t-il Nino Quincampoix ? | Le Fabuleux Destin d'Amélie Poulain | Le Diable s'habille en Prada | Little Miss Sunshine | L'Auberge espagnole | Le Journal de Bridget Jones // Sorti en 2001.
Quel acteur joue Raphaël Poulain dans « Le Fabuleux Destin d'Amélie Poulain » (2001) ? | Rufus | Mathieu Kassovitz | Jamel Debbouze | Steve Carell | Leonardo DiCaprio
Quel acteur joue Lucien dans « Le Fabuleux Destin d'Amélie Poulain » (2001) ? | Jamel Debbouze | Mathieu Kassovitz | Rufus | Hugh Grant | Stanley Tucci // Aussi dans « Sur la piste du Marsupilami » (2012).
Quel rôle joue Jamel Debbouze dans « Le Fabuleux Destin d'Amélie Poulain » (2001) ? | Lucien | Nino Quincampoix | L'épicier Collignon | Nigel | Xavier
Quelle actrice joue à la fois dans « Le Fabuleux Destin d'Amélie Poulain » et dans « L'Auberge espagnole » ? | Audrey Tautou | Kelly Reilly | Cécile de France | Meryl Streep | Monica Bellucci
== com,dra 2000 3 Le Fabuleux Destin d'Amélie Poulain
Quel acteur joue l'épicier Collignon dans « Le Fabuleux Destin d'Amélie Poulain » (2001) ? | Urbain Cancelier | Mathieu Kassovitz | Rufus | Stanley Tucci | Romain Duris
== com,dra 2000 1 Le Journal de Bridget Jones
Quelle actrice joue Bridget Jones dans « Le Journal de Bridget Jones » (2001) ? | Renée Zellweger | Emily Blunt | Audrey Tautou | Abigail Breslin | Amy Adams
Quel acteur joue Daniel Cleaver dans « Le Journal de Bridget Jones » (2001) ? | Hugh Grant | Colin Firth | Rufus | Stanley Tucci | Leonardo DiCaprio // Aussi dans « Donjons & Dragons : L'Honneur des voleurs » (2023).
Quel rôle joue Hugh Grant dans « Le Journal de Bridget Jones » (2001) ? | Daniel Cleaver | Mark Darcy | Nigel | Frank Abagnale Jr. | Frank
Dans quel film Hugh Grant joue-t-il Daniel Cleaver ? | Le Journal de Bridget Jones | Wonka | Quatre mariages et un enterrement | Arrête-moi si tu peux | Little Miss Sunshine // Sorti en 2001.
Quel film réunit Renée Zellweger et Hugh Grant ? | Le Journal de Bridget Jones | Le Fabuleux Destin d'Amélie Poulain | Le Diable s'habille en Prada | Arrête-moi si tu peux | L'Auberge espagnole // Sorti en 2001.
== com,dra 2000 2 Le Journal de Bridget Jones
Quel acteur joue Mark Darcy dans « Le Journal de Bridget Jones » (2001) ? | Colin Firth | Hugh Grant | Tom Hanks | Jamel Debbouze | Romain Duris // Aussi dans « Kingsman : Services secrets » (2015).
Quel rôle joue Colin Firth dans « Le Journal de Bridget Jones » (2001) ? | Mark Darcy | Daniel Cleaver | Nigel | Lucien | Frank
== fan,dra 2000 2 Le Labyrinthe de Pan
Quelle actrice joue Ofelia dans « Le Labyrinthe de Pan » (2006) ? | Ivana Baquero | Kristen Stewart | Julianne Moore | Meryl Streep | Naomi Watts
Quel rôle joue Ivana Baquero dans « Le Labyrinthe de Pan » (2006) ? | Ofelia | Bella Swan | La sorcière | Daisy | Julian
Dans quel film Ivana Baquero joue-t-elle Ofelia ? | Le Labyrinthe de Pan | L'Étrange Histoire de Benjamin Button | Big Fish | Twilight, chapitre I : Fascination | Le Pianiste // Sorti en 2006.
Quel film réunit Ivana Baquero et Sergi López ? | Le Labyrinthe de Pan | Twilight, chapitre I : Fascination | L'Étrange Histoire de Benjamin Button | Big Fish | Les Fils de l'homme // Sorti en 2006.
== fan,dra 2000 3 Le Labyrinthe de Pan
Quel acteur joue le capitaine Vidal dans « Le Labyrinthe de Pan » (2006) ? | Sergi López | Doug Jones | Taylor Lautner | Ewan McGregor | Ben Stiller
Quel rôle joue Sergi López dans « Le Labyrinthe de Pan » (2006) ? | Le capitaine Vidal | Le faune | Edward Cullen | Edward Bloom âgé | Ennis Del Mar
Dans quel film Sergi López joue-t-il le capitaine Vidal ? | Le Labyrinthe de Pan | L'Étrange Histoire de Benjamin Button | Twilight, chapitre I : Fascination | Big Fish | 8 Mile // Sorti en 2006.
Quel acteur joue le faune dans « Le Labyrinthe de Pan » (2006) ? | Doug Jones | Sergi López | Robert Pattinson | Albert Finney | Brad Pitt // Aussi dans « La Forme de l'eau » (2017).
Quel rôle joue Doug Jones dans « Le Labyrinthe de Pan » (2006) ? | Le faune | Le capitaine Vidal | Edward Cullen | Edward Bloom jeune | Voldemort
== fan,ave 2000 1 Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique
Quelle actrice joue la Sorcière blanche dans « Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique » (2005) ? | Tilda Swinton | Georgie Henley | Keira Knightley | Emma Watson | Naomi Watts // Aussi dans « The Grand Budapest Hotel » (2014).
Quel acteur joue M. Tumnus dans « Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique » (2005) ? | James McAvoy | William Moseley | Samuel Le Bihan | Ben Stiller | Orlando Bloom // Aussi dans « Split » (2017).
Quel rôle joue James McAvoy dans « Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique » (2005) ? | M. Tumnus | Peter Pevensie | Voldemort | Frodon | Will Turner
Dans quel film James McAvoy joue-t-il M. Tumnus ? | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique | Split | Le Pacte des loups | King Kong | La Nuit au musée // Sorti en 2005.
Quel film réunit Tilda Swinton et James McAvoy ? | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique | La Nuit au musée | Harry Potter à l'école des sorciers | Harry Potter et la Coupe de feu | Le Pacte des loups // Sorti en 2005.
== fan,ave 2000 2 Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique
Quelle actrice joue Lucy Pevensie dans « Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique » (2005) ? | Georgie Henley | Tilda Swinton | Keira Knightley | Naomi Watts | Émilie Dequenne
Quel rôle joue Georgie Henley dans « Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique » (2005) ? | Lucy Pevensie | Hermione Granger | Ann Darrow | Elizabeth Swann | Marianne
== fan,ave 2000 3 Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique
Quel acteur joue Peter Pevensie dans « Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique » (2005) ? | William Moseley | James McAvoy | Mark Dacascos | Ben Stiller | Daniel Radcliffe
Quel rôle joue William Moseley dans « Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique » (2005) ? | Peter Pevensie | M. Tumnus | Jack Driscoll | Severus Rogue | Larry Daley
== ave,fan,hor 2000 1 Le Pacte des loups
Quel acteur joue Grégoire de Fronsac dans « Le Pacte des loups » (2001) ? | Samuel Le Bihan | Mark Dacascos | Vincent Cassel | Rupert Grint | Adrien Brody
Quel rôle joue Samuel Le Bihan dans « Le Pacte des loups » (2001) ? | Grégoire de Fronsac | Mani | Jean-François de Morangias | Voldemort | Peter Pevensie
Dans quel film Samuel Le Bihan joue-t-il Grégoire de Fronsac ? | Le Pacte des loups | Pirates des Caraïbes : La Malédiction du Black Pearl | La Nuit au musée | King Kong | Harry Potter et la Coupe de feu // Sorti en 2001.
Quel film réunit Samuel Le Bihan et Mark Dacascos ? | Le Pacte des loups | Harry Potter à l'école des sorciers | Harry Potter et la Coupe de feu | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique | King Kong // Sorti en 2001.
== ave,fan,hor 2000 2 Le Pacte des loups
Quel acteur joue Mani dans « Le Pacte des loups » (2001) ? | Mark Dacascos | Samuel Le Bihan | Vincent Cassel | Orlando Bloom | Elijah Wood
Quel rôle joue Mark Dacascos dans « Le Pacte des loups » (2001) ? | Mani | Grégoire de Fronsac | Jean-François de Morangias | Severus Rogue | Theodore Roosevelt
Dans quel film Mark Dacascos joue-t-il Mani ? | Le Pacte des loups | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique | Pirates des Caraïbes : La Malédiction du Black Pearl | King Kong | Harry Potter et la Coupe de feu // Sorti en 2001.
Quel acteur joue Jean-François de Morangias dans « Le Pacte des loups » (2001) ? | Vincent Cassel | Samuel Le Bihan | Mark Dacascos | Daniel Radcliffe | James McAvoy // Aussi dans « Mesrine : L'Instinct de mort » (2008).
Quel rôle joue Vincent Cassel dans « Le Pacte des loups » (2001) ? | Jean-François de Morangias | Grégoire de Fronsac | Mani | M. Tumnus | Ron Weasley
Quelle actrice joue Sylvia dans « Le Pacte des loups » (2001) ? | Monica Bellucci | Émilie Dequenne | Clémence Poésy | Tilda Swinton | Naomi Watts // Aussi dans « Beetlejuice Beetlejuice » (2024).
== hor 2000 2 Le Pacte des loups
Quel acteur joue à la fois dans « Le Pacte des loups » et dans « Les Rivières pourpres » ? | Vincent Cassel | Jean Reno | Samuel Le Bihan | Daniel Radcliffe | Ben Stiller
== ave 2000 3 Le Pacte des loups
Quelle actrice joue à la fois dans « Le Pacte des loups » et dans « Astérix et Obélix : Mission Cléopâtre » ? | Monica Bellucci | Émilie Dequenne | Clémence Poésy | Cate Blanchett | Emma Watson
== ave,fan,hor 2000 3 Le Pacte des loups
Quelle actrice joue Marianne dans « Le Pacte des loups » (2001) ? | Émilie Dequenne | Monica Bellucci | Clémence Poésy | Georgie Henley | Keira Knightley
Quel rôle joue Émilie Dequenne dans « Le Pacte des loups » (2001) ? | Marianne | Sylvia | Fleur Delacour | Hermione Granger | Hélène
== dra 2000 1 Le Pianiste
Quel acteur joue Władysław Szpilman dans « Le Pianiste » (2002) ? | Adrien Brody | Thomas Kretschmann | Will Smith | Ewan McGregor | Leonardo DiCaprio // Aussi dans « King Kong » (2005).
Quel rôle joue Adrien Brody dans « Le Pianiste » (2002) ? | Władysław Szpilman | Wilm Hosenfeld | Richard | Le présentateur Prem Kumar | Maximus
Dans quel film Adrien Brody joue-t-il Władysław Szpilman ? | Le Pianiste | King Kong | Seul au monde | No Country for Old Men | Big Fish // Sorti en 2002.
Quel film réunit Adrien Brody et Thomas Kretschmann ? | Le Pianiste | Little Miss Sunshine | Erin Brockovich, seule contre tous | Gladiator | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2002.
== dra 2000 2 Le Pianiste
Quel acteur joue Wilm Hosenfeld dans « Le Pianiste » (2002) ? | Thomas Kretschmann | Adrien Brody | Javier Bardem | Clive Owen | Hugh Grant
Quel rôle joue Thomas Kretschmann dans « Le Pianiste » (2002) ? | Wilm Hosenfeld | Władysław Szpilman | Louis Leplée | Frank Lucas | Rachin
Dans quel film Thomas Kretschmann joue-t-il Wilm Hosenfeld ? | Le Pianiste | Le Labyrinthe de Pan | Seul au monde | Twilight, chapitre I : Fascination | Le Journal de Bridget Jones // Sorti en 2002.
{Piano}{Pologne}Quel acteur est devenu à 29 ans le plus jeune Oscar du meilleur acteur ? | Adrien Brody | Leonardo DiCaprio | Heath Ledger | Edward Norton | Matt Damon // « Le Pianiste ».
== dra 2000 1 Le Secret de Brokeback Mountain
Quel acteur joue Ennis Del Mar dans « Le Secret de Brokeback Mountain » (2005) ? | Heath Ledger | Jake Gyllenhaal | Stanley Tucci | Dev Patel | Russell Crowe // Aussi dans « The Dark Knight » (2008).
Quel rôle joue Heath Ledger dans « Le Secret de Brokeback Mountain » (2005) ? | Ennis Del Mar | Jack Twist | Richie Roberts | Frank | John Nash
Dans quel film Heath Ledger joue-t-il Ennis Del Mar ? | Le Secret de Brokeback Mountain | The Dark Knight | Slumdog Millionaire | À la recherche du bonheur | Le Pianiste // Sorti en 2005.
Quel acteur joue Jack Twist dans « Le Secret de Brokeback Mountain » (2005) ? | Jake Gyllenhaal | Heath Ledger | Mathieu Kassovitz | Albert Finney | Romain Duris // Aussi dans « Prisoners » (2013).
Quel rôle joue Jake Gyllenhaal dans « Le Secret de Brokeback Mountain » (2005) ? | Jack Twist | Ennis Del Mar | Theo Faron | Frank Abagnale Jr. | Ed Masry
Dans quel film Jake Gyllenhaal joue-t-il Jack Twist ? | Le Secret de Brokeback Mountain | Prisoners | Eternal Sunshine of the Spotless Mind | Le Pianiste | Le Journal de Bridget Jones // Sorti en 2005.
Quel film réunit Heath Ledger et Jake Gyllenhaal ? | Le Secret de Brokeback Mountain | Eternal Sunshine of the Spotless Mind | Erin Brockovich, seule contre tous | Le Pianiste | Twilight, chapitre I : Fascination // Sorti en 2005.
== dra 2000 2 Le Secret de Brokeback Mountain
Quelle actrice joue Alma dans « Le Secret de Brokeback Mountain » (2005) ? | Michelle Williams | Anne Hathaway | Renée Zellweger | Ivana Baquero | Julianne Moore // Aussi dans « Shutter Island » (2010).
Quel rôle joue Michelle Williams dans « Le Secret de Brokeback Mountain » (2005) ? | Alma | Lureen | Isabelle | La sorcière | Julian
Quelle actrice joue Lureen dans « Le Secret de Brokeback Mountain » (2005) ? | Anne Hathaway | Michelle Williams | Hilary Swank | Helena Bonham Carter | Emily Blunt // Aussi dans « Alice au pays des merveilles » (2010).
Quel rôle joue Anne Hathaway dans « Le Secret de Brokeback Mountain » (2005) ? | Lureen | Alma | Mômone | Sheryl | Brenda Strong
== ave,fan 2000 1 Le Seigneur des anneaux : La Communauté de l'anneau
{Bague}{Volcan}Quel acteur porte cet objet jusqu'au volcan ? | Elijah Wood | Sean Astin | Orlando Bloom | Viggo Mortensen | Daniel Radcliffe // Il joue Frodon dans « Le Seigneur des anneaux ».
== fan,ave 2000 1 Le Seigneur des anneaux : La Communauté de l'anneau
Quel acteur joue Frodon dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Elijah Wood | Ian McKellen | Viggo Mortensen | Daniel Radcliffe | Samuel Le Bihan // Aussi dans « Eternal Sunshine of the Spotless Mind » (2004).
Quel rôle joue Elijah Wood dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Frodon | Gandalf | Aragorn | Larry Daley | Jack Sparrow
Dans quel film Elijah Wood joue-t-il Frodon ? | Le Seigneur des anneaux : La Communauté de l'anneau | Eternal Sunshine of the Spotless Mind | Pirates des Caraïbes : La Malédiction du Black Pearl | Le Pacte des loups | Harry Potter et la Coupe de feu // Sorti en 2001.
Quel acteur joue Gandalf dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Ian McKellen | Elijah Wood | Viggo Mortensen | Robin Williams | Daniel Radcliffe // Aussi dans « X-Men » (2000).
Quel rôle joue Ian McKellen dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Gandalf | Frodon | Aragorn | Hagrid | M. Tumnus
Dans quel film Ian McKellen joue-t-il Gandalf ? | Le Seigneur des anneaux : La Communauté de l'anneau | Da Vinci Code | X-Men | King Kong | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique // Sorti en 2001.
Quel film réunit Elijah Wood et Ian McKellen ? | Le Seigneur des anneaux : La Communauté de l'anneau | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique | Harry Potter et la Coupe de feu | King Kong | Harry Potter à l'école des sorciers // Sorti en 2001.
== fan,ave 2000 2 Le Seigneur des anneaux : La Communauté de l'anneau
Quel acteur joue Aragorn dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Viggo Mortensen | Elijah Wood | Ian McKellen | Alan Rickman | Johnny Depp // Aussi dans « Green Book » (2019).
Quel rôle joue Viggo Mortensen dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Aragorn | Frodon | Gandalf | Larry Daley | Jack Driscoll
Quel acteur joue Sam dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Sean Astin | Elijah Wood | Ian McKellen | Adrien Brody | Robert Pattinson // Aussi dans « Les Goonies » (1985).
Quel rôle joue Sean Astin dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Sam | Frodon | Gandalf | Ron Weasley | Voldemort
Quelle actrice joue Galadriel dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Cate Blanchett | Emma Watson | Tilda Swinton | Émilie Dequenne | Lena Headey // Aussi dans « Don't Look Up : Déni cosmique » (2021).
== ave 2000 3 Le Seigneur des anneaux : La Communauté de l'anneau
Quel acteur joue à la fois dans « Le Seigneur des anneaux : La Communauté de l'anneau » et dans « Troie » ? | Orlando Bloom | Brad Pitt | Eric Bana | James McAvoy | Ben Stiller
== fan 2000 3 Le Seigneur des anneaux : La Communauté de l'anneau
Quel acteur joue à la fois dans « Le Seigneur des anneaux : La Communauté de l'anneau » et dans « Charlie et la Chocolaterie » ? | Christopher Lee | Johnny Depp | Elijah Wood | Alan Rickman | Geoffrey Rush
Quelle actrice joue à la fois dans « Le Seigneur des anneaux : La Communauté de l'anneau » et dans « L'Étrange Histoire de Benjamin Button » ? | Cate Blanchett | Tilda Swinton | Naomi Watts | Emma Watson | Émilie Dequenne
== fan,ave 2000 3 Le Seigneur des anneaux : La Communauté de l'anneau
Quel acteur joue Saroumane dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Christopher Lee | Elijah Wood | Ian McKellen | Daniel Radcliffe | Samuel Le Bihan // Aussi dans « The Wicker Man » (1973).
Quel acteur joue Legolas dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001) ? | Orlando Bloom | Elijah Wood | Ian McKellen | Ben Stiller | Geoffrey Rush // Aussi dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003).
== act 2000 1 Le Transporteur
Quel acteur joue Frank Martin dans « Le Transporteur » (2002) ? | Jason Statham | François Berléand | Christian Bale | Paul Walker | David Belle // Aussi dans « Expendables : Unité spéciale » (2010).
Quel rôle joue Jason Statham dans « Le Transporteur » (2002) ? | Frank Martin | L'inspecteur Tarconi | J. Jonah Jameson | Ian Howe | Achille
Dans quel film Jason Statham joue-t-il Frank Martin ? | Le Transporteur | Expendables : Unité spéciale | 300 | X-Men | Troie // Sorti en 2002.
Quel film réunit Jason Statham et Shu Qi ? | Le Transporteur | OSS 117 : Le Caire, nid d'espions | Gladiator | Troie | Sherlock Holmes // Sorti en 2002.
== act 2000 2 Le Transporteur
Quelle actrice joue Lai dans « Le Transporteur » (2002) ? | Shu Qi | Aure Atika | Jordana Brewster | Lucy Liu | Lena Headey
Quel rôle joue Shu Qi dans « Le Transporteur » (2002) ? | Lai | Hélène | Irene Adler | Rachel | La reine Gorgo
Dans quel film Shu Qi joue-t-elle Lai ? | Le Transporteur | Banlieue 13 | I, Robot | Spider-Man | OSS 117 : Le Caire, nid d'espions // Sorti en 2002.
Quel acteur joue l'inspecteur Tarconi dans « Le Transporteur » (2002) ? | François Berléand | Jason Statham | Nicolas Cage | Robert Downey Jr. | Shia LaBeouf // Aussi dans « Les Choristes » (2004).
Quel rôle joue François Berléand dans « Le Transporteur » (2002) ? | L'inspecteur Tarconi | Frank Martin | James Bond | Dominic Toretto | Achille
== hor 2000 1 Les Autres
Quelle actrice joue Grace Stewart dans « Les Autres » (2001) ? | Nicole Kidman | Fionnula Flanagan | Naomie Harris | Belén Rueda | Alice Braga
Quel rôle joue Nicole Kidman dans « Les Autres » (2001) ? | Grace Stewart | Mme Mills | Fanny Ferreira | Laura | Liz
Dans quel film Nicole Kidman joue-t-elle Grace Stewart ? | Les Autres | Saw | Resident Evil | Sweeney Todd | Bienvenue à Zombieland // Sorti en 2001.
Quel film réunit Nicole Kidman et Fionnula Flanagan ? | Les Autres | Le Pacte des loups | Resident Evil | Jeepers Creepers | Je suis une légende // Sorti en 2001.
== hor 2000 2 Les Autres
Quelle actrice joue Mme Mills dans « Les Autres » (2001) ? | Fionnula Flanagan | Nicole Kidman | Helena Bonham Carter | Belén Rueda | Milla Jovovich
Quel rôle joue Fionnula Flanagan dans « Les Autres » (2001) ? | Mme Mills | Grace Stewart | Mme Lovett | Little Rock | Rachel Keller
Dans quel film Fionnula Flanagan joue-t-elle Mme Mills ? | Les Autres | Jeepers Creepers | Shaun of the Dead | Saw | 28 jours plus tard // Sorti en 2001.
== dra 2000 1 Les Choristes
Quel acteur joue Clément Mathieu dans « Les Choristes » (2004) ? | Gérard Jugnot | François Berléand | Jean-Baptiste Maunier | Sergi López | Clint Eastwood // Aussi dans « Le père Noël est une ordure » (1982).
Quel rôle joue Gérard Jugnot dans « Les Choristes » (2004) ? | Clément Mathieu | Rachin | Pierre Morhange | Anton Chigurh | Frankie Dunn
Dans quel film Gérard Jugnot joue-t-il Clément Mathieu ? | Les Choristes | Les Bronzés font du ski | Papy fait de la résistance | Erin Brockovich, seule contre tous | Little Miss Sunshine // Sorti en 2004.
Quel acteur joue Rachin dans « Les Choristes » (2004) ? | François Berléand | Gérard Jugnot | Jean-Baptiste Maunier | Steve Carell | Clint Eastwood // Aussi dans « Le Transporteur » (2002).
Quel rôle joue François Berléand dans « Les Choristes » (2004) ? | Rachin | Clément Mathieu | Pierre Morhange | John Nash | Chuck Noland
Dans quel film François Berléand joue-t-il Rachin ? | Les Choristes | Le Transporteur | Slumdog Millionaire | Le Diable s'habille en Prada | American Gangster // Sorti en 2004.
Quel film réunit Gérard Jugnot et François Berléand ? | Les Choristes | Le Secret de Brokeback Mountain | Gladiator | Twilight, chapitre I : Fascination | Sweeney Todd // Sorti en 2004.
== dra 2000 2 Les Choristes
Quel acteur joue Pierre Morhange dans « Les Choristes » (2004) ? | Jean-Baptiste Maunier | Gérard Jugnot | François Berléand | Colin Firth | Romain Duris
Quel rôle joue Jean-Baptiste Maunier dans « Les Choristes » (2004) ? | Pierre Morhange | Clément Mathieu | Rachin | Le capitaine Vidal | Frank Lucas
Quel acteur joue Chabert dans « Les Choristes » (2004) ? | Kad Merad | Gérard Jugnot | François Berléand | Gérard Depardieu | Tom Hanks // Aussi dans « Bienvenue chez les Ch'tis » (2008).
Quel rôle joue Kad Merad dans « Les Choristes » (2004) ? | Chabert | Clément Mathieu | Rachin | Maximus | Chuck Noland
== sf,dra 2000 2 Les Fils de l'homme
Quel acteur joue Theo Faron dans « Les Fils de l'homme » (2006) ? | Clive Owen | Michael Caine | Jim Carrey | Joaquin Phoenix | Cillian Murphy // Aussi dans « La Mémoire dans la peau » (2002).
Quel rôle joue Clive Owen dans « Les Fils de l'homme » (2006) ? | Theo Faron | Jasper | Patrick | L'agent Simmons | Frankie Dunn
Dans quel film Clive Owen joue-t-il Theo Faron ? | Les Fils de l'homme | La Mémoire dans la peau | Eternal Sunshine of the Spotless Mind | Sweeney Todd | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2006.
Quelle actrice joue Julian dans « Les Fils de l'homme » (2006) ? | Julianne Moore | Sylvie Testud | Helena Bonham Carter | Kristen Stewart | Hilary Swank // Aussi dans « The Big Lebowski » (1998).
Quel rôle joue Julianne Moore dans « Les Fils de l'homme » (2006) ? | Julian | Clementine | Brenda Strong | Pepper Potts | Tornade
Dans quel film Julianne Moore joue-t-elle Julian ? | Les Fils de l'homme | The Big Lebowski | Eternal Sunshine of the Spotless Mind | Sweeney Todd | Transformers // Sorti en 2006.
Quel film réunit Clive Owen et Julianne Moore ? | Les Fils de l'homme | Eternal Sunshine of the Spotless Mind | Le Fabuleux Destin d'Amélie Poulain | Resident Evil | District 9 // Sorti en 2006.
== sf,dra 2000 3 Les Fils de l'homme
Quel acteur joue Jasper dans « Les Fils de l'homme » (2006) ? | Michael Caine | Clive Owen | Alan Rickman | Javier Bardem | Doug Jones // Aussi dans « L'Homme qui voulut être roi » (1975).
Quel rôle joue Michael Caine dans « Les Fils de l'homme » (2006) ? | Jasper | Theo Faron | Clément Mathieu | Frank | John Nash
== pol 2000 1 Les Infiltrés
Quel acteur joue Billy Costigan dans « Les Infiltrés » (2006) ? | Leonardo DiCaprio | Matt Damon | Jack Nicholson | Vincent Cassel | Brad Pitt // Aussi dans « Le Loup de Wall Street » (2013).
Quel rôle joue Leonardo DiCaprio dans « Les Infiltrés » (2006) ? | Billy Costigan | Colin Sullivan | Frank Costello | Frank Abagnale Jr. | Batman
Dans quel film Leonardo DiCaprio joue-t-il Billy Costigan ? | Les Infiltrés | Inception | Shutter Island | Tais-toi ! | No Country for Old Men // Sorti en 2006.
Quel acteur joue Colin Sullivan dans « Les Infiltrés » (2006) ? | Matt Damon | Leonardo DiCaprio | Jack Nicholson | Tom Cruise | Daniel Auteuil // Aussi dans « Oppenheimer » (2023).
Quel rôle joue Matt Damon dans « Les Infiltrés » (2006) ? | Colin Sullivan | Billy Costigan | Frank Costello | Guido | Robert Langdon
Dans quel film Matt Damon joue-t-il Colin Sullivan ? | Les Infiltrés | Ocean's Eleven | Interstellar | Mesrine : L'Instinct de mort | American Gangster // Sorti en 2006.
Quel film réunit Leonardo DiCaprio et Matt Damon ? | Les Infiltrés | The Dark Knight | Mesrine : L'Instinct de mort | Sherlock Holmes | Les Rivières pourpres // Sorti en 2006.
== pol 2000 2 Les Infiltrés
Quel acteur joue Frank Costello dans « Les Infiltrés » (2006) ? | Jack Nicholson | Leonardo DiCaprio | Matt Damon | Gérard Depardieu | Christian Bale // Aussi dans « Shining » (1980).
Quel rôle joue Jack Nicholson dans « Les Infiltrés » (2006) ? | Frank Costello | Billy Costigan | Colin Sullivan | Anton Chigurh | Guido
Quel acteur joue le sergent Dignam dans « Les Infiltrés » (2006) ? | Mark Wahlberg | Leonardo DiCaprio | Matt Damon | Tom Hanks | Jean Reno // Aussi dans « Uncharted » (2022).
Quel rôle joue Mark Wahlberg dans « Les Infiltrés » (2006) ? | Le sergent Dignam | Billy Costigan | Colin Sullivan | Ruby | Alexandre Beck
Quelle actrice joue Madolyn dans « Les Infiltrés » (2006) ? | Vera Farmiga | Audrey Tautou | Rachel McAdams | Cécile de France | Nadia Farès // Aussi dans « Conjuring : Les Dossiers Warren » (2013).
== pol 2000 1 Les Rivières pourpres
Quel acteur joue à la fois dans « Les Rivières pourpres » et dans « Tais-toi ! » ? | Jean Reno | Vincent Cassel | Gérard Depardieu | Robert Downey Jr. | Samuel Le Bihan
Quel acteur joue à la fois dans « Les Rivières pourpres » et dans « Mesrine : L'Instinct de mort » ? | Vincent Cassel | Gérard Depardieu | Jean Reno | Tobin Bell | Leonardo DiCaprio
== pol,hor 2000 1 Les Rivières pourpres
Quel acteur joue Pierre Niémans dans « Les Rivières pourpres » (2000) ? | Jean Reno | Vincent Cassel | Denzel Washington | Josh Brolin | Cillian Murphy // Aussi dans « Da Vinci Code » (2006).
Quel rôle joue Jean Reno dans « Les Rivières pourpres » (2000) ? | Pierre Niémans | Max Kerkerian | Rusty Ryan | Jigsaw | Bezu Fache
Dans quel film Jean Reno joue-t-il Pierre Niémans ? | Les Rivières pourpres | Da Vinci Code | Léon | The Dark Knight | Le Pacte des loups // Sorti en 2000.
Quel acteur joue Max Kerkerian dans « Les Rivières pourpres » (2000) ? | Vincent Cassel | Jean Reno | Will Smith | Matt Damon | Cary Elwes // Aussi dans « Black Swan » (2010).
Quel rôle joue Vincent Cassel dans « Les Rivières pourpres » (2000) ? | Max Kerkerian | Pierre Niémans | Leonard Shelby | Batman | Quentin
Dans quel film Vincent Cassel joue-t-il Max Kerkerian ? | Les Rivières pourpres | Astérix et Obélix : L'Empire du Milieu | Mesrine : L'Instinct de mort | Le Pacte des loups | Resident Evil // Sorti en 2000.
Quel film réunit Jean Reno et Vincent Cassel ? | Les Rivières pourpres | Bienvenue à Zombieland | The Dark Knight | Memento | Ne le dis à personne // Sorti en 2000.
== pol 2000 2 Les Rivières pourpres
Quel acteur joue à la fois dans « Les Rivières pourpres » et dans « Da Vinci Code » ? | Jean Reno | Ian McKellen | Tom Hanks | Brad Pitt | Denzel Washington
== pol,hor 2000 2 Les Rivières pourpres
Quelle actrice joue Fanny Ferreira dans « Les Rivières pourpres » (2000) ? | Nadia Farès | Nicole Kidman | Naomie Harris | Julia Roberts | Monica Bellucci
Quel rôle joue Nadia Farès dans « Les Rivières pourpres » (2000) ? | Fanny Ferreira | Irene Adler | Sophie Neveu | Agatha | Grace Stewart
== com,dra 2000 2 Little Miss Sunshine
Quelle actrice joue Olive dans « Little Miss Sunshine » (2006) ? | Abigail Breslin | Toni Collette | Audrey Tautou | Renée Zellweger | Kelly Reilly // Aussi dans « Bienvenue à Zombieland » (2009).
Quel rôle joue Abigail Breslin dans « Little Miss Sunshine » (2006) ? | Olive | Sheryl | Emily | Isabelle | Maggie Fitzgerald
Dans quel film Abigail Breslin joue-t-elle Olive ? | Little Miss Sunshine | Bienvenue à Zombieland | Le Fabuleux Destin d'Amélie Poulain | Le Diable s'habille en Prada | L'Auberge espagnole // Sorti en 2006.
Quel film réunit Abigail Breslin et Steve Carell ? | Little Miss Sunshine | Le Journal de Bridget Jones | Arrête-moi si tu peux | Le Diable s'habille en Prada | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2006.
== com,dra 2000 3 Little Miss Sunshine
Quel acteur joue Frank dans « Little Miss Sunshine » (2006) ? | Steve Carell | Greg Kinnear | Colin Firth | Tom Hanks | Stanley Tucci
Quel rôle joue Steve Carell dans « Little Miss Sunshine » (2006) ? | Frank | Richard | Carl Hanratty | Xavier | Daniel Cleaver
Dans quel film Steve Carell joue-t-il Frank ? | Little Miss Sunshine | Le Fabuleux Destin d'Amélie Poulain | Le Diable s'habille en Prada | L'Auberge espagnole | Arrête-moi si tu peux // Sorti en 2006.
Quelle actrice joue Sheryl dans « Little Miss Sunshine » (2006) ? | Toni Collette | Abigail Breslin | Renée Zellweger | Audrey Tautou | Kelly Reilly // Aussi dans « Sixième Sens » (1999).
Quel rôle joue Toni Collette dans « Little Miss Sunshine » (2006) ? | Sheryl | Olive | Andy Sachs | Brenda Strong | Isabelle
Quel acteur joue Richard dans « Little Miss Sunshine » (2006) ? | Greg Kinnear | Steve Carell | Rufus | Hugh Grant | Romain Duris
Quel rôle joue Greg Kinnear dans « Little Miss Sunshine » (2006) ? | Richard | Frank | Nino Quincampoix | Frank Abagnale Jr. | Nigel
== pol 2000 2 Memento
Quel acteur joue Leonard Shelby dans « Memento » (2000) ? | Guy Pearce | Joe Pantoliano | Gérard Depardieu | Tom Cruise | Leonardo DiCaprio
Quel rôle joue Guy Pearce dans « Memento » (2000) ? | Leonard Shelby | Teddy | Alexandre Beck | Billy Costigan | Léo Vrinks
Dans quel film Guy Pearce joue-t-il Leonard Shelby ? | Memento | Les Rivières pourpres | Da Vinci Code | Ocean's Eleven | Sherlock Holmes // Sorti en 2000.
Quelle actrice joue Natalie dans « Memento » (2000) ? | Carrie-Anne Moss | Vera Farmiga | Amy Adams | Rachel McAdams | Cécile de France // Aussi dans « Matrix » (1999).
Quel rôle joue Carrie-Anne Moss dans « Memento » (2000) ? | Natalie | Sophie Neveu | Margot | Jeanne Schneider | Agatha
Dans quel film Carrie-Anne Moss joue-t-elle Natalie ? | Memento | Matrix | 36 quai des Orfèvres | Mesrine : L'Instinct de mort | Ne le dis à personne // Sorti en 2000.
Quel film réunit Guy Pearce et Carrie-Anne Moss ? | Memento | Arrête-moi si tu peux | Minority Report | Da Vinci Code | No Country for Old Men // Sorti en 2000.
== pol 2000 3 Memento
Quel acteur joue Teddy dans « Memento » (2000) ? | Joe Pantoliano | Guy Pearce | Denzel Washington | Daniel Auteuil | Tom Hanks
Quel rôle joue Joe Pantoliano dans « Memento » (2000) ? | Teddy | Leonard Shelby | Alfred | Frank Costello | Alonzo Harris
== pol 2000 1 Mesrine : L'Instinct de mort
Quel acteur joue Jacques Mesrine dans « Mesrine : L'Instinct de mort » (2008) ? | Vincent Cassel | Gérard Depardieu | Jude Law | Jean Reno | Colin Farrell // Aussi dans « Black Swan » (2010).
Quelle actrice joue Jeanne Schneider dans « Mesrine : L'Instinct de mort » (2008) ? | Cécile de France | Rachel McAdams | Marie-Josée Croze | Amy Adams | Audrey Tautou // Aussi dans « L'Auberge espagnole » (2002).
Quel rôle joue Cécile de France dans « Mesrine : L'Instinct de mort » (2008) ? | Jeanne Schneider | Natalie | Margot | Tess | Sophie Neveu
Dans quel film Cécile de France joue-t-elle Jeanne Schneider ? | Mesrine : L'Instinct de mort | L'Auberge espagnole | Da Vinci Code | No Country for Old Men | Training Day // Sorti en 2008.
Quel film réunit Vincent Cassel et Cécile de France ? | Mesrine : L'Instinct de mort | Les Infiltrés | Ne le dis à personne | No Country for Old Men | Minority Report // Sorti en 2008.
== pol 2000 2 Mesrine : L'Instinct de mort
Quel acteur joue Guido dans « Mesrine : L'Instinct de mort » (2008) ? | Gérard Depardieu | Vincent Cassel | Aaron Eckhart | Daniel Auteuil | Tom Cruise // Aussi dans « La Chèvre » (1981).
Quel rôle joue Gérard Depardieu dans « Mesrine : L'Instinct de mort » (2008) ? | Guido | Ruby | Léo Vrinks | John Anderton | Frank Costello
== dra 2000 1 Million Dollar Baby
Quelle actrice joue Maggie Fitzgerald dans « Million Dollar Baby » (2004) ? | Hilary Swank | Connie Nielsen | Michelle Williams | Julia Roberts | Helen Hunt
Quel rôle joue Hilary Swank dans « Million Dollar Baby » (2004) ? | Maggie Fitzgerald | Bella Swan | Brenda Strong | Lucilla | Mme Lovett
Dans quel film Hilary Swank joue-t-elle Maggie Fitzgerald ? | Million Dollar Baby | Le Secret de Brokeback Mountain | Les Fils de l'homme | Sweeney Todd | Le Diable s'habille en Prada // Sorti en 2004.
Quel acteur joue Frankie Dunn dans « Million Dollar Baby » (2004) ? | Clint Eastwood | Morgan Freeman | Tom Hanks | Russell Crowe | Brad Pitt // Aussi dans « L'Inspecteur Harry » (1971).
Quel rôle joue Clint Eastwood dans « Million Dollar Baby » (2004) ? | Frankie Dunn | Eddie Dupris | William Parcher | Edward Cullen | Ed Masry
Dans quel film Clint Eastwood joue-t-il Frankie Dunn ? | Million Dollar Baby | L'Inspecteur Harry | Seul au monde | La Môme | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2004.
Quel film réunit Hilary Swank et Clint Eastwood ? | Million Dollar Baby | À la recherche du bonheur | American Gangster | No Country for Old Men | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2004.
== dra 2000 2 Million Dollar Baby
Quel acteur joue Eddie Dupris dans « Million Dollar Baby » (2004) ? | Morgan Freeman | Clint Eastwood | Dev Patel | Jake Gyllenhaal | Ewan McGregor // Aussi dans « Les Évadés » (1994).
Quel rôle joue Morgan Freeman dans « Million Dollar Baby » (2004) ? | Eddie Dupris | Frankie Dunn | Theo Faron | Edward Bloom âgé | Edward Cullen
== sf,act 2000 1 Minority Report
Quel acteur joue à la fois dans « Minority Report » et dans « La Guerre des mondes » ? | Tom Cruise | Tim Robbins | Colin Farrell | Willem Dafoe | Robert Downey Jr.
== sf,pol,act 2000 1 Minority Report
Quel acteur joue John Anderton dans « Minority Report » (2002) ? | Tom Cruise | Colin Farrell | Tim Robbins | Christian Bale | Hugh Jackman // Aussi dans « La Guerre des mondes » (2005).
Quel rôle joue Tom Cruise dans « Minority Report » (2002) ? | John Anderton | Danny Witwer | Ray Ferrier | L'agent Simmons | Le Joker
Dans quel film Tom Cruise joue-t-il John Anderton ? | Minority Report | Top Gun : Maverick | Entretien avec un vampire | Iron Man | I, Robot // Sorti en 2002.
Quel acteur joue Danny Witwer dans « Minority Report » (2002) ? | Colin Farrell | Tom Cruise | Jude Law | Sharlto Copley | Robert Downey Jr. // Aussi dans « The Batman » (2022).
Quel rôle joue Colin Farrell dans « Minority Report » (2002) ? | Danny Witwer | John Anderton | Le Bouffon vert | Batman | Le docteur Watson
Dans quel film Colin Farrell joue-t-il Danny Witwer ? | Minority Report | The Batman | Les Animaux fantastiques | Transformers | District 9 // Sorti en 2002.
Quel film réunit Tom Cruise et Colin Farrell ? | Minority Report | Iron Man | The Dark Knight | Transformers | X-Men // Sorti en 2002.
== sf,pol,act 2000 2 Minority Report
Quelle actrice joue Agatha dans « Minority Report » (2002) ? | Samantha Morton | Milla Jovovich | Halle Berry | Megan Fox | Rachel McAdams
Quel rôle joue Samantha Morton dans « Minority Report » (2002) ? | Agatha | Rain Ocampo | Mikaela Banes | Irene Adler | Tornade
== act 2000 1 Mr. et Mrs. Smith
Quel acteur joue à la fois dans « Mr. et Mrs. Smith » et dans « Troie » ? | Brad Pitt | Orlando Bloom | Sean Bean | Jean Dujardin | Romain Duris
Quelle actrice joue à la fois dans « Mr. et Mrs. Smith » et dans « Tomb Raider » ? | Angelina Jolie | Bérénice Bejo | Famke Janssen | Kirsten Dunst | Megan Fox
== act,com 2000 1 Mr. et Mrs. Smith
Quel acteur joue John Smith dans « Mr. et Mrs. Smith » (2005) ? | Brad Pitt | Leonardo DiCaprio | Vin Diesel | Cyril Raffaelli | Jason Statham // Aussi dans « Entretien avec un vampire » (1994).
Quelle actrice joue Jane Smith dans « Mr. et Mrs. Smith » (2005) ? | Angelina Jolie | Samantha Morton | Kirsten Dunst | Diane Kruger | Jordana Brewster // Aussi dans « Tomb Raider » (2001).
Quel film réunit Brad Pitt et Angelina Jolie ? | Mr. et Mrs. Smith | OSS 117 : Le Caire, nid d'espions | Le Journal de Bridget Jones | Fast and Furious | Little Miss Sunshine // Sorti en 2005.
== com 2000 1 Mr. et Mrs. Smith
Quel acteur joue à la fois dans « Mr. et Mrs. Smith » et dans « Ocean's Eleven » ? | Brad Pitt | Matt Damon | George Clooney | Jean Dujardin | Jason Statham
== pol 2000 2 Ne le dis à personne
Quel acteur joue Alexandre Beck dans « Ne le dis à personne » (2006) ? | François Cluzet | Tommy Lee Jones | Guy Pearce | Heath Ledger | Denzel Washington // Aussi dans « Intouchables » (2011).
Quel rôle joue François Cluzet dans « Ne le dis à personne » (2006) ? | Alexandre Beck | Alonzo Harris | Anton Chigurh | Frank Abagnale Jr. | Léo Vrinks
Dans quel film François Cluzet joue-t-il Alexandre Beck ? | Ne le dis à personne | Intouchables | Ocean's Eleven | Minority Report | Les Rivières pourpres // Sorti en 2006.
Quel film réunit François Cluzet et Marie-Josée Croze ? | Ne le dis à personne | Memento | No Country for Old Men | Minority Report | Sherlock Holmes // Sorti en 2006.
== pol 2000 3 Ne le dis à personne
Quelle actrice joue Margot dans « Ne le dis à personne » (2006) ? | Marie-Josée Croze | Kristin Scott Thomas | Nadia Farès | Carrie-Anne Moss | Cécile de France
Quel rôle joue Marie-Josée Croze dans « Ne le dis à personne » (2006) ? | Margot | Hélène | Agatha | Madolyn | Brenda Strong
Dans quel film Marie-Josée Croze joue-t-elle Margot ? | Ne le dis à personne | Arrête-moi si tu peux | Les Rivières pourpres | Tais-toi ! | Ocean's Eleven // Sorti en 2006.
Quelle actrice joue Hélène dans « Ne le dis à personne » (2006) ? | Kristin Scott Thomas | Marie-Josée Croze | Nadia Farès | Cécile de France | Vera Farmiga
Quel rôle joue Kristin Scott Thomas dans « Ne le dis à personne » (2006) ? | Hélène | Margot | Madolyn | Jeanne Schneider | Sophie Neveu
== pol,dra 2000 2 No Country for Old Men
Quel acteur joue Anton Chigurh dans « No Country for Old Men » (2007) ? | Javier Bardem | Josh Brolin | Tommy Lee Jones | Leonardo DiCaprio | Denzel Washington // Aussi dans « Dune, deuxième partie » (2024).
Quel rôle joue Javier Bardem dans « No Country for Old Men » (2007) ? | Anton Chigurh | Llewelyn Moss | Le shérif Bell | Frank Abagnale Jr. | Frank Lucas
Dans quel film Javier Bardem joue-t-il Anton Chigurh ? | No Country for Old Men | La Petite Sirène | F1, le film | Arrête-moi si tu peux | American Gangster // Sorti en 2007.
Quel acteur joue Llewelyn Moss dans « No Country for Old Men » (2007) ? | Josh Brolin | Javier Bardem | Tommy Lee Jones | Russell Crowe | Leonardo DiCaprio // Aussi dans « Les Goonies » (1985).
Quel rôle joue Josh Brolin dans « No Country for Old Men » (2007) ? | Llewelyn Moss | Anton Chigurh | Le shérif Bell | Frank Abagnale Jr. | Daniel Cleaver
Dans quel film Josh Brolin joue-t-il Llewelyn Moss ? | No Country for Old Men | Les Goonies | Arrête-moi si tu peux | American Gangster | 8 Mile // Sorti en 2007.
Quel film réunit Javier Bardem et Josh Brolin ? | No Country for Old Men | Arrête-moi si tu peux | Gladiator | Le Labyrinthe de Pan | Les Rivières pourpres // Sorti en 2007.
== pol,dra 2000 3 No Country for Old Men
Quel acteur joue le shérif Bell dans « No Country for Old Men » (2007) ? | Tommy Lee Jones | Javier Bardem | Josh Brolin | Leonardo DiCaprio | Denzel Washington // Aussi dans « Le Fugitif » (1993).
Quel rôle joue Tommy Lee Jones dans « No Country for Old Men » (2007) ? | Le shérif Bell | Anton Chigurh | Llewelyn Moss | Frank Abagnale Jr. | Ed Masry
== com 2000 1 OSS 117 : Le Caire, nid d'espions
Quel acteur joue à la fois dans « OSS 117 : Le Caire, nid d'espions » et dans « Brice de Nice » ? | Jean Dujardin | Clovis Cornillac | Brad Pitt | Heath Ledger | Daniel Craig
== com,act 2000 1 OSS 117 : Le Caire, nid d'espions
Quel acteur joue Hubert Bonisseur de La Bath dans « OSS 117 : Le Caire, nid d'espions » (2006) ? | Jean Dujardin | Brad Pitt | Johnny Depp | Simon Pegg | Russell Crowe // Aussi dans « Brice de Nice » (2005).
Quel rôle joue Jean Dujardin dans « OSS 117 : Le Caire, nid d'espions » (2006) ? | Hubert Bonisseur de La Bath | Wolverine | Sam Witwicky | Achille | Frank Abagnale Jr.
Dans quel film Jean Dujardin joue-t-il Hubert Bonisseur de La Bath ? | OSS 117 : Le Caire, nid d'espions | The Artist | Brice de Nice | Mr. et Mrs. Smith | Kill Bill : Volume 1 // Sorti en 2006.
Quelle actrice joue Larmina El Akmar Betouche dans « OSS 117 : Le Caire, nid d'espions » (2006) ? | Bérénice Bejo | Aure Atika | Helena Bonham Carter | Amy Adams | Kirsten Dunst // Aussi dans « The Artist » (2011).
Quel rôle joue Bérénice Bejo dans « OSS 117 : Le Caire, nid d'espions » (2006) ? | Larmina El Akmar Betouche | La princesse Al Tarouk | Irene Adler | Sheryl | Hélène
Dans quel film Bérénice Bejo joue-t-elle Larmina El Akmar Betouche ? | OSS 117 : Le Caire, nid d'espions | The Artist | Coupez ! | Mr. et Mrs. Smith | I, Robot // Sorti en 2006.
Quel film réunit Jean Dujardin et Bérénice Bejo ? | OSS 117 : Le Caire, nid d'espions | Mr. et Mrs. Smith | La Mémoire dans la peau | Troie | Little Miss Sunshine // Sorti en 2006.
== com,act 2000 2 OSS 117 : Le Caire, nid d'espions
Quelle actrice joue la princesse Al Tarouk dans « OSS 117 : Le Caire, nid d'espions » (2006) ? | Aure Atika | Bérénice Bejo | Maggie Grace | Toni Collette | Milla Jovovich
Quel rôle joue Aure Atika dans « OSS 117 : Le Caire, nid d'espions » (2006) ? | La princesse Al Tarouk | Larmina El Akmar Betouche | Isabelle | Pepper Potts | La Mariée
== pol,com 2000 1 Ocean's Eleven
Quel acteur joue Danny Ocean dans « Ocean's Eleven » (2001) ? | George Clooney | Brad Pitt | Matt Damon | Leonardo DiCaprio | Gérard Depardieu // Aussi dans « Gravity » (2013).
Quel acteur joue Rusty Ryan dans « Ocean's Eleven » (2001) ? | Brad Pitt | George Clooney | Matt Damon | Jean Reno | Leonardo DiCaprio // Aussi dans « L'Armée des douze singes » (1995).
Quel rôle joue Brad Pitt dans « Ocean's Eleven » (2001) ? | Rusty Ryan | Linus Caldwell | Terry Benedict | Carl Hanratty | Léo Vrinks
Dans quel film Brad Pitt joue-t-il Rusty Ryan ? | Ocean's Eleven | L'Armée des douze singes | Le Secret de la cité perdue | Arrête-moi si tu peux | Tais-toi ! // Sorti en 2001.
Quel film réunit George Clooney et Brad Pitt ? | Ocean's Eleven | Tais-toi ! | Arrête-moi si tu peux | Memento | OSS 117 : Le Caire, nid d'espions // Sorti en 2001.
== pol 2000 2 Ocean's Eleven
Quel acteur joue à la fois dans « Ocean's Eleven » et dans « Les Infiltrés » ? | Matt Damon | Andy Garcia | Brad Pitt | Jean Reno | Stanley Tucci
== pol,com 2000 2 Ocean's Eleven
Quel acteur joue Linus Caldwell dans « Ocean's Eleven » (2001) ? | Matt Damon | George Clooney | Brad Pitt | Leonardo DiCaprio | Jean Reno // Aussi dans « Interstellar » (2014).
Quel rôle joue Matt Damon dans « Ocean's Eleven » (2001) ? | Linus Caldwell | Rusty Ryan | Terry Benedict | Carl Hanratty | Ruby
Quelle actrice joue Tess dans « Ocean's Eleven » (2001) ? | Julia Roberts | Amy Adams | Kelly Reilly | Rachel McAdams | Cécile de France // Aussi dans « Coup de foudre à Notting Hill » (1999).
Quel rôle joue Julia Roberts dans « Ocean's Eleven » (2001) ? | Tess | Sophie Neveu | Natalie | Irene Adler | Fanny Ferreira
Quel acteur joue Terry Benedict dans « Ocean's Eleven » (2001) ? | Andy Garcia | George Clooney | Brad Pitt | Gérard Depardieu | Leonardo DiCaprio // Aussi dans « Les Incorruptibles » (1987).
== ave,fan 2000 1 Pirates des Caraïbes : La Malédiction du Black Pearl
Quel acteur joue Jack Sparrow dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003) ? | Johnny Depp | Orlando Bloom | Geoffrey Rush | Samuel Le Bihan | Daniel Radcliffe // Aussi dans « Edward aux mains d'argent » (1990).
Quel rôle joue Johnny Depp dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003) ? | Jack Sparrow | Will Turner | Barbossa | Voldemort | Aragorn
Dans quel film Johnny Depp joue-t-il Jack Sparrow ? | Pirates des Caraïbes : La Malédiction du Black Pearl | Sleepy Hollow | Sweeney Todd | Harry Potter et la Coupe de feu | King Kong // Sorti en 2003.
Quel acteur joue Will Turner dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003) ? | Orlando Bloom | Johnny Depp | Geoffrey Rush | Ben Stiller | Daniel Radcliffe // Aussi dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001).
Quel rôle joue Orlando Bloom dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003) ? | Will Turner | Jack Sparrow | Barbossa | Jean-François de Morangias | Larry Daley
Dans quel film Orlando Bloom joue-t-il Will Turner ? | Pirates des Caraïbes : La Malédiction du Black Pearl | Le Seigneur des anneaux : La Communauté de l'anneau | Troie | Harry Potter à l'école des sorciers | Le Pacte des loups // Sorti en 2003.
Quel film réunit Johnny Depp et Orlando Bloom ? | Pirates des Caraïbes : La Malédiction du Black Pearl | Harry Potter et la Coupe de feu | Le Pacte des loups | Harry Potter à l'école des sorciers | La Nuit au musée // Sorti en 2003.
{Boussole}{Crâne}Quel acteur s'est inspiré du guitariste Keith Richards pour ce rôle de pirate ? | Johnny Depp | Orlando Bloom | Geoffrey Rush | Javier Bardem | Bill Nighy // Pour Jack Sparrow.
== fan 2000 1 Pirates des Caraïbes : La Malédiction du Black Pearl
Quel acteur joue à la fois dans « Pirates des Caraïbes : La Malédiction du Black Pearl » et dans « Charlie et la Chocolaterie » ? | Johnny Depp | Christopher Lee | Freddie Highmore | Daniel Radcliffe | Ian McKellen
== ave,fan 2000 2 Pirates des Caraïbes : La Malédiction du Black Pearl
Quelle actrice joue Elizabeth Swann dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003) ? | Keira Knightley | Cate Blanchett | Naomi Watts | Monica Bellucci | Tilda Swinton
Quel rôle joue Keira Knightley dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003) ? | Elizabeth Swann | Fleur Delacour | Lucy Pevensie | Galadriel | Marianne
Quel acteur joue Barbossa dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003) ? | Geoffrey Rush | Johnny Depp | Orlando Bloom | Daniel Radcliffe | Vincent Cassel // Aussi dans « Le Discours d'un roi » (2011).
Quel rôle joue Geoffrey Rush dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003) ? | Barbossa | Jack Sparrow | Will Turner | Voldemort | Jean-François de Morangias
== ave,fan 2000 3 Pirates des Caraïbes : La Malédiction du Black Pearl
Quel acteur joue à la fois dans « Pirates des Caraïbes : La Malédiction du Black Pearl » et dans « Le Seigneur des anneaux : La Communauté de l'anneau » ? | Orlando Bloom | Ian McKellen | Geoffrey Rush | Adrien Brody | James McAvoy
== hor,act,sf 2000 1 Resident Evil
Quelle actrice joue Alice dans « Resident Evil » (2002) ? | Milla Jovovich | Michelle Rodriguez | Gwyneth Paltrow | Alice Braga | Bridget Moynahan // Aussi dans « Le Cinquième Élément » (1997).
Quel rôle joue Milla Jovovich dans « Resident Evil » (2002) ? | Alice | Rain Ocampo | Rachel | Tornade | Pepper Potts
Dans quel film Milla Jovovich joue-t-elle Alice ? | Resident Evil | Le Cinquième Élément | 28 jours plus tard | Transformers | I, Robot // Sorti en 2002.
Quelle actrice joue Rain Ocampo dans « Resident Evil » (2002) ? | Michelle Rodriguez | Milla Jovovich | Bridget Moynahan | Dakota Fanning | Samantha Morton // Aussi dans « Donjons & Dragons : L'Honneur des voleurs » (2023).
Quel rôle joue Michelle Rodriguez dans « Resident Evil » (2002) ? | Rain Ocampo | Alice | Pepper Potts | Mary Jane Watson | Susan Calvin
Dans quel film Michelle Rodriguez joue-t-elle Rain Ocampo ? | Resident Evil | Donjons & Dragons : L'Honneur des voleurs | Fast and Furious | District 9 | Je suis une légende // Sorti en 2002.
Quel film réunit Milla Jovovich et Michelle Rodriguez ? | Resident Evil | Spider-Man | Transformers | Minority Report | X-Men // Sorti en 2002.
== hor 2000 1 Saw
Quel acteur joue Jigsaw dans « Saw » (2004) ? | Tobin Bell | Cary Elwes | Leigh Whannell | Cillian Murphy | Woody Harrelson
Quel rôle joue Tobin Bell dans « Saw » (2004) ? | Jigsaw | Le docteur Gordon | Adam | Darry | Jim
Dans quel film Tobin Bell joue-t-il Jigsaw ? | Saw | 28 jours plus tard | Le Cercle | Sweeney Todd | Le Pacte des loups // Sorti en 2004.
Quel acteur joue le docteur Gordon dans « Saw » (2004) ? | Cary Elwes | Tobin Bell | Leigh Whannell | Jean Reno | Cillian Murphy // Aussi dans « Princess Bride » (1987).
Quel rôle joue Cary Elwes dans « Saw » (2004) ? | Le docteur Gordon | Jigsaw | Adam | Pierre Niémans | Grégoire de Fronsac
Dans quel film Cary Elwes joue-t-il le docteur Gordon ? | Saw | Princess Bride | Le Pacte des loups | Les Autres | 28 jours plus tard // Sorti en 2004.
Quel film réunit Tobin Bell et Cary Elwes ? | Saw | Bienvenue à Zombieland | Resident Evil | Sweeney Todd | Je suis une légende // Sorti en 2004.
== hor 2000 2 Saw
Quel acteur joue Adam dans « Saw » (2004) ? | Leigh Whannell | Tobin Bell | Cary Elwes | Justin Long | Will Smith
Quel rôle joue Leigh Whannell dans « Saw » (2004) ? | Adam | Jigsaw | Le docteur Gordon | Tallahassee | Pierre Niémans
Quel acteur joue l'inspecteur Tapp dans « Saw » (2004) ? | Danny Glover | Tobin Bell | Cary Elwes | Alan Rickman | Jean Reno // Aussi dans « L'Arme fatale » (1987).
Quel rôle joue Danny Glover dans « Saw » (2004) ? | L'inspecteur Tapp | Jigsaw | Le docteur Gordon | Columbus | Ed
== ave,dra 2000 1 Seul au monde
Quel acteur joue Chuck Noland dans « Seul au monde » (2000) ? | Tom Hanks | Djimon Hounsou | Rufus | Steve Carell | Jon Voight // Aussi dans « Forrest Gump » (1994).
Quel rôle joue Tom Hanks dans « Seul au monde » (2000) ? | Chuck Noland | Maximus | Jasper | Louis Leplée | Ian Howe
Dans quel film Tom Hanks joue-t-il Chuck Noland ? | Seul au monde | Big | Da Vinci Code | Gladiator | Les Fils de l'homme // Sorti en 2000.
Quel film réunit Tom Hanks et Helen Hunt ? | Seul au monde | Gladiator | L'Étrange Histoire de Benjamin Button | Le Labyrinthe de Pan | Little Miss Sunshine // Sorti en 2000.
== dra 2000 1 Seul au monde
Quel acteur joue à la fois dans « Seul au monde » et dans « Arrête-moi si tu peux » ? | Tom Hanks | Christopher Walken | Leonardo DiCaprio | Joaquin Phoenix | Brad Pitt
== ave,dra 2000 2 Seul au monde
Quelle actrice joue Kelly dans « Seul au monde » (2000) ? | Helen Hunt | Connie Nielsen | Audrey Tautou | Jennifer Connelly | Freida Pinto
Quel rôle joue Helen Hunt dans « Seul au monde » (2000) ? | Kelly | Lucilla | Mme Lovett | Clementine | Marianne
Dans quel film Helen Hunt joue-t-elle Kelly ? | Seul au monde | Gladiator | Le Labyrinthe de Pan | Astérix et Obélix : Mission Cléopâtre | Star Wars, épisode III : La Revanche des Sith // Sorti en 2000.
== hor,com 2000 1 Shaun of the Dead
Quel acteur joue Shaun dans « Shaun of the Dead » (2004) ? | Simon Pegg | Nick Frost | Jesse Eisenberg | Justin Long | Romain Duris
Quel film réunit Simon Pegg et Nick Frost ? | Shaun of the Dead | Bienvenue à Zombieland | Resident Evil | Le Fabuleux Destin d'Amélie Poulain | Brice de Nice // Sorti en 2004.
== hor,com 2000 2 Shaun of the Dead
Quel acteur joue Ed dans « Shaun of the Dead » (2004) ? | Nick Frost | Simon Pegg | Brad Pitt | Johnny Depp | Freddie Highmore
Quel rôle joue Nick Frost dans « Shaun of the Dead » (2004) ? | Ed | Columbus | Nino Quincampoix | Hubert Bonisseur de La Bath | François Pignon
Dans quel film Nick Frost joue-t-il Ed ? | Shaun of the Dead | Bienvenue à Zombieland | Arrête-moi si tu peux | Le Cercle | Astérix et Obélix : Mission Cléopâtre // Sorti en 2004.
Quelle actrice joue Liz dans « Shaun of the Dead » (2004) ? | Kate Ashfield | Emma Stone | Meryl Streep | Naomi Watts | Émilie Dequenne
Quel rôle joue Kate Ashfield dans « Shaun of the Dead » (2004) ? | Liz | Wichita | Trish | Selena | Olive
== pol 2000 1 Sherlock Holmes
{Loupe}{Violon}Quel acteur américain joue ce détective en 2009 ? | Robert Downey Jr. | Jude Law | Johnny Depp | Hugh Jackman | Brad Pitt // « Sherlock Holmes ».
== pol,act,ave 2000 1 Sherlock Holmes
Quel acteur joue Sherlock Holmes dans « Sherlock Holmes » (2009) ? | Robert Downey Jr. | Jude Law | Mark Strong | Joaquin Phoenix | Gary Oldman // Aussi dans « Iron Man » (2008).
Quel acteur joue le docteur Watson dans « Sherlock Holmes » (2009) ? | Jude Law | Robert Downey Jr. | Mark Strong | Nicolas Cage | Russell Crowe // Aussi dans « Bienvenue à Gattaca » (1997).
Quel rôle joue Jude Law dans « Sherlock Holmes » (2009) ? | Le docteur Watson | Lord Blackwood | Batman | Danny Witwer | Maximus
Dans quel film Jude Law joue-t-il le docteur Watson ? | Sherlock Holmes | Bienvenue à Gattaca | The Dark Knight | Tomb Raider | Troie // Sorti en 2009.
Quel film réunit Robert Downey Jr. et Jude Law ? | Sherlock Holmes | Benjamin Gates et le Trésor des Templiers | The Dark Knight | Gladiator | Minority Report // Sorti en 2009.
== pol,act,ave 2000 2 Sherlock Holmes
Quelle actrice joue Irene Adler dans « Sherlock Holmes » (2009) ? | Rachel McAdams | Diane Kruger | Angelina Jolie | Lena Headey | Bridget Moynahan
Quel rôle joue Rachel McAdams dans « Sherlock Holmes » (2009) ? | Irene Adler | Agatha | Hélène | Lucilla | Lara Croft
Quel acteur joue Lord Blackwood dans « Sherlock Holmes » (2009) ? | Mark Strong | Robert Downey Jr. | Jude Law | Heath Ledger | Joaquin Phoenix // Aussi dans « Kingsman : Services secrets » (2015).
Quel rôle joue Mark Strong dans « Sherlock Holmes » (2009) ? | Lord Blackwood | Le docteur Watson | Batman | Juba | Alex West
== dra 2000 1 Slumdog Millionaire
Quel acteur joue Jamal dans « Slumdog Millionaire » (2008) ? | Dev Patel | Anil Kapoor | Leonardo DiCaprio | Eminem | Steve Carell // Aussi dans « Monkey Man » (2024).
Quel rôle joue Dev Patel dans « Slumdog Millionaire » (2008) ? | Jamal | Le présentateur Prem Kumar | Le capitaine Vidal | Frank Abagnale Jr. | Frank
Dans quel film Dev Patel joue-t-il Jamal ? | Slumdog Millionaire | Monkey Man | Million Dollar Baby | Twilight, chapitre I : Fascination | Big Fish // Sorti en 2008.
Quel film réunit Dev Patel et Freida Pinto ? | Slumdog Millionaire | Little Miss Sunshine | Le Diable s'habille en Prada | À la recherche du bonheur | Un homme d'exception // Sorti en 2008.
== dra 2000 2 Slumdog Millionaire
Quelle actrice joue Latika dans « Slumdog Millionaire » (2008) ? | Freida Pinto | Kristen Stewart | Renée Zellweger | Anne Hathaway | Cécile de France
Quel rôle joue Freida Pinto dans « Slumdog Millionaire » (2008) ? | Latika | Miranda Priestly | Bella Swan | Stephanie | Julian
Dans quel film Freida Pinto joue-t-elle Latika ? | Slumdog Millionaire | Le Labyrinthe de Pan | Le Secret de Brokeback Mountain | Sweeney Todd | Twilight, chapitre I : Fascination // Sorti en 2008.
Quel acteur joue le présentateur Prem Kumar dans « Slumdog Millionaire » (2008) ? | Anil Kapoor | Dev Patel | Leonardo DiCaprio | Doug Jones | Stanley Tucci
Quel rôle joue Anil Kapoor dans « Slumdog Millionaire » (2008) ? | Le présentateur Prem Kumar | Jamal | Edward Cullen | Władysław Szpilman | Le faune
== sf 2000 1 Spider-Man
{Araignée}{États-Unis}Quel acteur joue ce héros en 2002 ? | Tobey Maguire | Andrew Garfield | Tom Holland | James Franco | Jake Gyllenhaal // « Spider-Man ».
== sf,act 2000 1 Spider-Man
Quel acteur joue Peter Parker dans « Spider-Man » (2002) ? | Tobey Maguire | Willem Dafoe | James Franco | Tom Cruise | Will Smith
Quel rôle joue Tobey Maguire dans « Spider-Man » (2002) ? | Peter Parker | Le Bouffon vert | Harry Osborn | Le professeur Xavier | John Anderton
Dans quel film Tobey Maguire joue-t-il Peter Parker ? | Spider-Man | District 9 | Iron Man | Minority Report | Resident Evil // Sorti en 2002.
Quelle actrice joue Mary Jane Watson dans « Spider-Man » (2002) ? | Kirsten Dunst | Gwyneth Paltrow | Samantha Morton | Dakota Fanning | Diane Kruger // Aussi dans « Jumanji » (1995).
Quel rôle joue Kirsten Dunst dans « Spider-Man » (2002) ? | Mary Jane Watson | Pepper Potts | Tornade | Alice | O-Ren Ishii
Dans quel film Kirsten Dunst joue-t-elle Mary Jane Watson ? | Spider-Man | Jumanji | Entretien avec un vampire | La Guerre des mondes | Resident Evil // Sorti en 2002.
Quel film réunit Tobey Maguire et Kirsten Dunst ? | Spider-Man | La Guerre des mondes | District 9 | X-Men | I, Robot // Sorti en 2002.
== sf,act 2000 2 Spider-Man
Quel acteur joue le Bouffon vert dans « Spider-Man » (2002) ? | Willem Dafoe | Tobey Maguire | James Franco | Will Smith | Jeff Bridges // Aussi dans « The Grand Budapest Hotel » (2014).
Quel rôle joue Willem Dafoe dans « Spider-Man » (2002) ? | Le Bouffon vert | Peter Parker | Harry Osborn | Wikus van de Merwe | Sam Witwicky
Quel acteur joue J. Jonah Jameson dans « Spider-Man » (2002) ? | J. K. Simmons | Tobey Maguire | Willem Dafoe | Patrick Stewart | Robert Downey Jr. // Aussi dans « Whiplash » (2014).
== sf,act 2000 3 Spider-Man
Quel acteur joue Harry Osborn dans « Spider-Man » (2002) ? | James Franco | Tobey Maguire | Willem Dafoe | Sharlto Copley | Tom Cruise
Quel rôle joue James Franco dans « Spider-Man » (2002) ? | Harry Osborn | Peter Parker | Le Bouffon vert | Magnéto | Del Spooner
== sf,ave 2000 1 Star Wars, épisode III : La Revanche des Sith
Quel acteur joue Anakin Skywalker dans « Star Wars, épisode III : La Revanche des Sith » (2005) ? | Hayden Christensen | Ewan McGregor | Ian McDiarmid | Robin Williams | Will Smith
Quel rôle joue Hayden Christensen dans « Star Wars, épisode III : La Revanche des Sith » (2005) ? | Anakin Skywalker | Obi-Wan Kenobi | Palpatine | Maximus | Del Spooner
Dans quel film Hayden Christensen joue-t-il Anakin Skywalker ? | Star Wars, épisode III : La Revanche des Sith | Avatar | Les Fils de l'homme | 28 jours plus tard | La Nuit au musée // Sorti en 2005.
Quel acteur joue Obi-Wan Kenobi dans « Star Wars, épisode III : La Revanche des Sith » (2005) ? | Ewan McGregor | Hayden Christensen | Ian McDiarmid | Sam Worthington | Ralph Fiennes // Aussi dans « Big Fish » (2003).
Quel rôle joue Ewan McGregor dans « Star Wars, épisode III : La Revanche des Sith » (2005) ? | Obi-Wan Kenobi | Anakin Skywalker | Palpatine | Jake Sully | L'agent Simmons
Dans quel film Ewan McGregor joue-t-il Obi-Wan Kenobi ? | Star Wars, épisode III : La Revanche des Sith | Big Fish | Avatar | Le Pacte des loups | Sherlock Holmes // Sorti en 2005.
Quel film réunit Hayden Christensen et Ewan McGregor ? | Star Wars, épisode III : La Revanche des Sith | Avatar | Tomb Raider | Resident Evil | Seul au monde // Sorti en 2005.
== sf,ave 2000 2 Star Wars, épisode III : La Revanche des Sith
Quelle actrice joue Padmé Amidala dans « Star Wars, épisode III : La Revanche des Sith » (2005) ? | Natalie Portman | Zoe Saldana | Kate Winslet | Naomi Watts | Megan Fox // Aussi dans « Black Swan » (2010).
Quel rôle joue Natalie Portman dans « Star Wars, épisode III : La Revanche des Sith » (2005) ? | Padmé Amidala | Neytiri | Kelly | Abigail Chase | Jean Grey
Quel acteur joue Mace Windu dans « Star Wars, épisode III : La Revanche des Sith » (2005) ? | Samuel L. Jackson | Hayden Christensen | Ewan McGregor | Sam Worthington | Hugh Jackman // Aussi dans « Une journée en enfer » (1995).
== sf,ave 2000 3 Star Wars, épisode III : La Revanche des Sith
Quel acteur joue Palpatine dans « Star Wars, épisode III : La Revanche des Sith » (2005) ? | Ian McDiarmid | Hayden Christensen | Ewan McGregor | Stephen Lang | Robert Downey Jr.
Quel rôle joue Ian McDiarmid dans « Star Wars, épisode III : La Revanche des Sith » (2005) ? | Palpatine | Anakin Skywalker | Obi-Wan Kenobi | Le colonel Quaritch | Del Spooner
== hor,dra 2000 2 Sweeney Todd
Quel acteur joue Sweeney Todd dans « Sweeney Todd » (2007) ? | Johnny Depp | Alan Rickman | Bill Murray | Clint Eastwood | Elijah Wood // Aussi dans « Sleepy Hollow » (1999).
Quelle actrice joue Mme Lovett dans « Sweeney Todd » (2007) ? | Helena Bonham Carter | Kristen Stewart | Julia Roberts | Kate Winslet | Ivana Baquero // Aussi dans « Big Fish » (2003).
Quel rôle joue Helena Bonham Carter dans « Sweeney Todd » (2007) ? | Mme Lovett | Maggie Fitzgerald | Fanny Ferreira | Marianne | Grace Stewart
Dans quel film Helena Bonham Carter joue-t-elle Mme Lovett ? | Sweeney Todd | Le Discours d'un roi | Alice au pays des merveilles | Les Rivières pourpres | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2007.
Quel film réunit Johnny Depp et Helena Bonham Carter ? | Sweeney Todd | Erin Brockovich, seule contre tous | Jeepers Creepers | Les Choristes | L'Auberge espagnole // Sorti en 2007.
== hor,dra 2000 3 Sweeney Todd
Quel acteur joue le juge Turpin dans « Sweeney Todd » (2007) ? | Alan Rickman | Johnny Depp | Simon Pegg | Rufus | Eminem // Aussi dans « Piège de cristal » (1988).
Quel rôle joue Alan Rickman dans « Sweeney Todd » (2007) ? | Le juge Turpin | Grégoire de Fronsac | Mark Darcy | Ed | Władysław Szpilman
== com,pol 2000 1 Tais-toi !
Quel acteur joue Ruby dans « Tais-toi ! » (2003) ? | Jean Reno | Gérard Depardieu | Leonardo DiCaprio | George Clooney | Matt Damon // Aussi dans « Subway » (1985).
Quel rôle joue Jean Reno dans « Tais-toi ! » (2003) ? | Ruby | Quentin | Frank Abagnale Jr. | Rusty Ryan | Batman
Dans quel film Jean Reno joue-t-il Ruby ? | Tais-toi ! | Les Visiteurs | Da Vinci Code | Ocean's Eleven | Arrête-moi si tu peux // Sorti en 2003.
Quel acteur joue Quentin dans « Tais-toi ! » (2003) ? | Gérard Depardieu | Jean Reno | Leonardo DiCaprio | George Clooney | Denzel Washington // Aussi dans « Cyrano de Bergerac » (1990).
Quel rôle joue Gérard Depardieu dans « Tais-toi ! » (2003) ? | Quentin | Ruby | Rusty Ryan | Frank Abagnale Jr. | L'épicier Collignon
Dans quel film Gérard Depardieu joue-t-il Quentin ? | Tais-toi ! | Les Fugitifs | Jean de Florette | Arrête-moi si tu peux | Ocean's Eleven // Sorti en 2003.
Quel film réunit Jean Reno et Gérard Depardieu ? | Tais-toi ! | Ocean's Eleven | Arrête-moi si tu peux | La Nuit au musée | Le Fabuleux Destin d'Amélie Poulain // Sorti en 2003.
== pol 2000 1 Tais-toi !
Quel acteur joue à la fois dans « Tais-toi ! » et dans « 36 quai des Orfèvres » ? | Gérard Depardieu | André Dussollier | Daniel Auteuil | Brad Pitt | Tom Hanks
== pol 2000 2 Tais-toi !
Quel acteur joue à la fois dans « Tais-toi ! » et dans « Mesrine : L'Instinct de mort » ? | Gérard Depardieu | Vincent Cassel | Jean Reno | Leonardo DiCaprio | Brad Pitt
== act 2000 1 Taken
Quel acteur joue Bryan Mills dans « Taken » (2008) ? | Liam Neeson | François Berléand | Tom Cruise | Eric Bana | Russell Crowe // Aussi dans « La Liste de Schindler » (1993).
Quel rôle joue Liam Neeson dans « Taken » (2008) ? | Bryan Mills | Wikus van de Merwe | James Bond | Harlan Ogilvy | Del Spooner
Dans quel film Liam Neeson joue-t-il Bryan Mills ? | Taken | La Liste de Schindler | Star Wars, épisode I : La Menace fantôme | Transformers | District 9 // Sorti en 2008.
Quel film réunit Liam Neeson et Maggie Grace ? | Taken | Tomb Raider | Banlieue 13 | 300 | I, Robot // Sorti en 2008.
== act 2000 2 Taken
Quelle actrice joue Kim dans « Taken » (2008) ? | Maggie Grace | Famke Janssen | Diane Kruger | Lena Headey | Connie Nielsen
Quel rôle joue Maggie Grace dans « Taken » (2008) ? | Kim | Lenore | Alice | Susan Calvin | Pepper Potts
Dans quel film Maggie Grace joue-t-elle Kim ? | Taken | Transformers | OSS 117 : Le Caire, nid d'espions | Tomb Raider | La Mémoire dans la peau // Sorti en 2008.
Quelle actrice joue Lenore dans « Taken » (2008) ? | Famke Janssen | Maggie Grace | Bridget Moynahan | Michelle Rodriguez | Connie Nielsen // Aussi dans « X-Men » (2000).
Quel rôle joue Famke Janssen dans « Taken » (2008) ? | Lenore | Kim | Lai | La Mariée | Mary Jane Watson
== act 2000 3 Taken
Quelle actrice joue à la fois dans « Taken » et dans « X-Men » ? | Famke Janssen | Maggie Grace | Halle Berry | Eva Green | Bridget Moynahan
== act,fan 2000 1 The Dark Knight
{Joker}{Chauve-souris}Quel acteur a reçu un Oscar après sa mort pour ce film ? | Heath Ledger | Paul Walker | River Phoenix | Christian Bale | Aaron Eckhart // Pour le Joker de « The Dark Knight ».
== act,fan,pol 2000 1 The Dark Knight
Quel acteur joue Batman dans « The Dark Knight » (2008) ? | Christian Bale | Heath Ledger | Aaron Eckhart | Robert Downey Jr. | Colin Farrell
Quel rôle joue Christian Bale dans « The Dark Knight » (2008) ? | Batman | Le Joker | Harvey Dent | Le docteur Watson | Xerxès
Dans quel film Christian Bale joue-t-il Batman ? | The Dark Knight | Minority Report | Sherlock Holmes | 300 | Benjamin Gates et le Trésor des Templiers // Sorti en 2008.
Quel acteur joue le Joker dans « The Dark Knight » (2008) ? | Heath Ledger | Christian Bale | Aaron Eckhart | Gerard Butler | Robert Downey Jr. // Aussi dans « Le Secret de Brokeback Mountain » (2005).
Quel rôle joue Heath Ledger dans « The Dark Knight » (2008) ? | Le Joker | Batman | Harvey Dent | Le docteur Watson | Léonidas
Dans quel film Heath Ledger joue-t-il le Joker ? | The Dark Knight | Le Secret de Brokeback Mountain | Minority Report | Sherlock Holmes | 300 // Sorti en 2008.
Quel film réunit Christian Bale et Heath Ledger ? | The Dark Knight | Minority Report | Sherlock Holmes | 300 | Training Day // Sorti en 2008.
== act,fan,pol 2000 2 The Dark Knight
Quel acteur joue Harvey Dent dans « The Dark Knight » (2008) ? | Aaron Eckhart | Christian Bale | Heath Ledger | Gerard Butler | Tom Cruise
Quel rôle joue Aaron Eckhart dans « The Dark Knight » (2008) ? | Harvey Dent | Batman | Le Joker | Lord Blackwood | John Anderton
Quel acteur joue James Gordon dans « The Dark Knight » (2008) ? | Gary Oldman | Christian Bale | Heath Ledger | Robert Downey Jr. | Gerard Butler // Aussi dans « Léon » (1994).
Quel rôle joue Gary Oldman dans « The Dark Knight » (2008) ? | James Gordon | Batman | Le Joker | Dilios | Le docteur Watson
Quel acteur joue Alfred dans « The Dark Knight » (2008) ? | Michael Caine | Christian Bale | Heath Ledger | Jude Law | Tom Cruise // Aussi dans « Interstellar » (2014).
== ave,act 2000 1 Tomb Raider
Quelle actrice joue Lara Croft dans « Tomb Raider » (2001) ? | Angelina Jolie | Diane Kruger | Connie Nielsen | Rachel McAdams | Franka Potente // Aussi dans « Mr. et Mrs. Smith » (2005).
Quel rôle joue Angelina Jolie dans « Tomb Raider » (2001) ? | Lara Croft | Hélène | Lucilla | Fleur Delacour | Grace Augustine
Dans quel film Angelina Jolie joue-t-elle Lara Croft ? | Tomb Raider | Maléfique | Mr. et Mrs. Smith | Sherlock Holmes | Gladiator // Sorti en 2001.
Quel acteur joue Alex West dans « Tomb Raider » (2001) ? | Daniel Craig | Jon Voight | Sean Bean | Brad Pitt | Jude Law // Aussi dans « À couteaux tirés » (2019).
Quel rôle joue Daniel Craig dans « Tomb Raider » (2001) ? | Alex West | Lord Croft | Le docteur Watson | Commode | Achille
Dans quel film Daniel Craig joue-t-il Alex West ? | Tomb Raider | À couteaux tirés | Casino Royale | Troie | Sherlock Holmes // Sorti en 2001.
Quel film réunit Angelina Jolie et Daniel Craig ? | Tomb Raider | Benjamin Gates et le Trésor des Templiers | Gladiator | Sherlock Holmes | Troie // Sorti en 2001.
== ave,act 2000 2 Tomb Raider
Quel acteur joue Lord Croft dans « Tomb Raider » (2001) ? | Jon Voight | Daniel Craig | Joaquin Phoenix | Brad Pitt | Nicolas Cage // Aussi dans « Mission : Impossible » (1996).
Quel rôle joue Jon Voight dans « Tomb Raider » (2001) ? | Lord Croft | Alex West | Maximus | Ian Howe | Achille
== pol 2000 1 Training Day
Quel acteur joue Alonzo Harris dans « Training Day » (2001) ? | Denzel Washington | Ethan Hawke | Jude Law | Jean Reno | Joe Pantoliano // Aussi dans « American Gangster » (2007).
Quel rôle joue Denzel Washington dans « Training Day » (2001) ? | Alonzo Harris | Jake Hoyt | Rusty Ryan | Alexandre Beck | Léo Vrinks
Dans quel film Denzel Washington joue-t-il Alonzo Harris ? | Training Day | Philadelphia | Gladiator II | Ne le dis à personne | No Country for Old Men // Sorti en 2001.
Quel acteur joue Jake Hoyt dans « Training Day » (2001) ? | Ethan Hawke | Denzel Washington | Vincent Cassel | Jean Reno | Aaron Eckhart // Aussi dans « Le Cercle des poètes disparus » (1989).
Quel rôle joue Ethan Hawke dans « Training Day » (2001) ? | Jake Hoyt | Alonzo Harris | Linus Caldwell | Pierre Niémans | John Anderton
Dans quel film Ethan Hawke joue-t-il Jake Hoyt ? | Training Day | Le Cercle des poètes disparus | Bienvenue à Gattaca | 36 quai des Orfèvres | Minority Report // Sorti en 2001.
Quel film réunit Denzel Washington et Ethan Hawke ? | Training Day | Da Vinci Code | Ocean's Eleven | No Country for Old Men | Ne le dis à personne // Sorti en 2001.
== pol 2000 2 Training Day
Quel acteur joue à la fois dans « Training Day » et dans « American Gangster » ? | Denzel Washington | Ethan Hawke | Russell Crowe | André Dussollier | Jean Reno
== sf,act 2000 1 Transformers
Quel acteur joue Sam Witwicky dans « Transformers » (2007) ? | Shia LaBeouf | John Turturro | Will Smith | Hugh Jackman | Tobey Maguire
Quel rôle joue Shia LaBeouf dans « Transformers » (2007) ? | Sam Witwicky | L'agent Simmons | Wikus van de Merwe | Peter Parker | Harlan Ogilvy
Dans quel film Shia LaBeouf joue-t-il Sam Witwicky ? | Transformers | Resident Evil | I, Robot | La Guerre des mondes | Iron Man // Sorti en 2007.
Quel film réunit Shia LaBeouf et Megan Fox ? | Transformers | District 9 | Iron Man | Minority Report | La Guerre des mondes // Sorti en 2007.
== sf,act 2000 2 Transformers
Quelle actrice joue Mikaela Banes dans « Transformers » (2007) ? | Megan Fox | Michelle Rodriguez | Halle Berry | Samantha Morton | Angelina Jolie
Quel rôle joue Megan Fox dans « Transformers » (2007) ? | Mikaela Banes | Mary Jane Watson | Agatha | Susan Calvin | Alice
Dans quel film Megan Fox joue-t-elle Mikaela Banes ? | Transformers | La Guerre des mondes | Iron Man | District 9 | X-Men // Sorti en 2007.
Quel acteur joue l'agent Simmons dans « Transformers » (2007) ? | John Turturro | Shia LaBeouf | Tom Cruise | James Franco | Patrick Stewart // Aussi dans « The Big Lebowski » (1998).
Quel rôle joue John Turturro dans « Transformers » (2007) ? | L'agent Simmons | Sam Witwicky | Wolverine | Tony Stark | Ray Ferrier
== ave,act 2000 1 Troie
Quel acteur joue Achille dans « Troie » (2004) ? | Brad Pitt | Eric Bana | Orlando Bloom | Daniel Craig | Russell Crowe // Aussi dans « Bullet Train » (2022).
Quel rôle joue Brad Pitt dans « Troie » (2004) ? | Achille | Hector | Pâris | Alex West | Maximus
Dans quel film Brad Pitt joue-t-il Achille ? | Troie | F1, le film | L'Étrange Histoire de Benjamin Button | Gladiator | Tomb Raider // Sorti en 2004.
Quel film réunit Brad Pitt et Eric Bana ? | Troie | Gladiator | Sherlock Holmes | Tomb Raider | District 9 // Sorti en 2004.
== ave,act 2000 2 Troie
Quel acteur joue Hector dans « Troie » (2004) ? | Eric Bana | Brad Pitt | Orlando Bloom | Joaquin Phoenix | Daniel Craig
Quel rôle joue Eric Bana dans « Troie » (2004) ? | Hector | Achille | Pâris | Ian Howe | Alex West
Dans quel film Eric Bana joue-t-il Hector ? | Troie | Benjamin Gates et le Trésor des Templiers | Tomb Raider | Gladiator | Sherlock Holmes // Sorti en 2004.
Quel acteur joue Pâris dans « Troie » (2004) ? | Orlando Bloom | Brad Pitt | Eric Bana | Russell Crowe | Nicolas Cage // Aussi dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003).
Quel rôle joue Orlando Bloom dans « Troie » (2004) ? | Pâris | Achille | Hector | Alex West | Le docteur Watson
Quelle actrice joue Hélène dans « Troie » (2004) ? | Diane Kruger | Rachel McAdams | Connie Nielsen | Kirsten Dunst | Eva Green // Aussi dans « Benjamin Gates et le Trésor des Templiers » (2004).
Quel rôle joue Diane Kruger dans « Troie » (2004) ? | Hélène | Abigail Chase | Lucilla | Irene Adler | Marianne
Quel acteur joue Ulysse dans « Troie » (2004) ? | Sean Bean | Brad Pitt | Eric Bana | Nicolas Cage | Russell Crowe // Aussi dans « GoldenEye » (1995).
== fan 2000 1 Twilight, chapitre I : Fascination
{Pomme}{Vampire}Quel acteur de « Harry Potter » joue le vampire de ce film de 2008 ? | Robert Pattinson | Daniel Radcliffe | Rupert Grint | Tom Felton | Matthew Lewis // « Twilight ».
== fan,dra 2000 1 Twilight, chapitre I : Fascination
Quelle actrice joue Bella Swan dans « Twilight, chapitre I : Fascination » (2008) ? | Kristen Stewart | Ivana Baquero | Helena Bonham Carter | Cate Blanchett | Emma Watson
Quel rôle joue Kristen Stewart dans « Twilight, chapitre I : Fascination » (2008) ? | Bella Swan | Daisy | La sorcière | Ofelia | Marianne
Dans quel film Kristen Stewart joue-t-elle Bella Swan ? | Twilight, chapitre I : Fascination | Big Fish | Le Labyrinthe de Pan | L'Étrange Histoire de Benjamin Button | Le Pianiste // Sorti en 2008.
Quel acteur joue Edward Cullen dans « Twilight, chapitre I : Fascination » (2008) ? | Robert Pattinson | Taylor Lautner | Sergi López | Russell Crowe | Johnny Depp // Aussi dans « The Batman » (2022).
Quel rôle joue Robert Pattinson dans « Twilight, chapitre I : Fascination » (2008) ? | Edward Cullen | Jacob Black | Le capitaine Vidal | Xavier | Ed Masry
Dans quel film Robert Pattinson joue-t-il Edward Cullen ? | Twilight, chapitre I : Fascination | Tenet | The Batman | L'Étrange Histoire de Benjamin Button | Big Fish // Sorti en 2008.
Quel film réunit Kristen Stewart et Robert Pattinson ? | Twilight, chapitre I : Fascination | Big Fish | Le Labyrinthe de Pan | L'Étrange Histoire de Benjamin Button | Seul au monde // Sorti en 2008.
== fan,dra 2000 2 Twilight, chapitre I : Fascination
Quel acteur joue Jacob Black dans « Twilight, chapitre I : Fascination » (2008) ? | Taylor Lautner | Robert Pattinson | Ewan McGregor | Doug Jones | Brad Pitt
Quel rôle joue Taylor Lautner dans « Twilight, chapitre I : Fascination » (2008) ? | Jacob Black | Edward Cullen | Le faune | Léonidas | Llewelyn Moss
== dra 2000 2 Un homme d'exception
Quel acteur joue John Nash dans « Un homme d'exception » (2001) ? | Russell Crowe | Ed Harris | Gérard Depardieu | Mathieu Kassovitz | Ewan McGregor // Aussi dans « Gladiator » (2000).
Quel rôle joue Russell Crowe dans « Un homme d'exception » (2001) ? | John Nash | William Parcher | Władysław Szpilman | Edward Bloom jeune | Joel Barish
Dans quel film Russell Crowe joue-t-il John Nash ? | Un homme d'exception | Gladiator | American Gangster | À la recherche du bonheur | L'Étrange Histoire de Benjamin Button // Sorti en 2001.
Quelle actrice joue Alicia Nash dans « Un homme d'exception » (2001) ? | Jennifer Connelly | Hilary Swank | Julianne Moore | Kim Basinger | Cate Blanchett // Aussi dans « Labyrinthe » (1986).
Quel rôle joue Jennifer Connelly dans « Un homme d'exception » (2001) ? | Alicia Nash | Olive | Édith Piaf | Alma | Daisy
Dans quel film Jennifer Connelly joue-t-elle Alicia Nash ? | Un homme d'exception | Il était une fois en Amérique | Top Gun : Maverick | Million Dollar Baby | 8 Mile // Sorti en 2001.
Quel film réunit Russell Crowe et Jennifer Connelly ? | Un homme d'exception | Le Diable s'habille en Prada | L'Auberge espagnole | Eternal Sunshine of the Spotless Mind | Les Choristes // Sorti en 2001.
== dra 2000 3 Un homme d'exception
Quel acteur joue William Parcher dans « Un homme d'exception » (2001) ? | Ed Harris | Russell Crowe | Mathieu Kassovitz | Josh Brolin | Sergi López // Aussi dans « Rock » (1996).
Quel rôle joue Ed Harris dans « Un homme d'exception » (2001) ? | William Parcher | John Nash | Patrick | Chuck Noland | Lucien
== com 2000 1 Very Bad Trip
Quel acteur joue Phil dans « Very Bad Trip » (2009) ? | Bradley Cooper | Zach Galifianakis | Ed Helms | Brad Pitt | Dany Boon // Aussi dans « A Star Is Born » (2018).
Quel rôle joue Bradley Cooper dans « Very Bad Trip » (2009) ? | Phil | Alan | Stu | Dieu | Hansel
Dans quel film Bradley Cooper joue-t-il Phil ? | Very Bad Trip | A Star Is Born | Bruce tout-puissant | Le Journal de Bridget Jones | La Doublure // Sorti en 2009.
Quel film réunit Bradley Cooper et Zach Galifianakis ? | Very Bad Trip | Tais-toi ! | La Doublure | Astérix et Obélix : Mission Cléopâtre | Brice de Nice // Sorti en 2009.
== com 2000 2 Very Bad Trip
Quel acteur joue Alan dans « Very Bad Trip » (2009) ? | Zach Galifianakis | Bradley Cooper | Ed Helms | Jean Reno | Romain Duris
Quel rôle joue Zach Galifianakis dans « Very Bad Trip » (2009) ? | Alan | Phil | Stu | Frank Abagnale Jr. | Nigel
Dans quel film Zach Galifianakis joue-t-il Alan ? | Very Bad Trip | Mr. et Mrs. Smith | Le Fabuleux Destin d'Amélie Poulain | La Doublure | Arrête-moi si tu peux // Sorti en 2009.
Quel acteur joue Stu dans « Very Bad Trip » (2009) ? | Ed Helms | Bradley Cooper | Zach Galifianakis | Jim Carrey | Freddie Highmore
Quel rôle joue Ed Helms dans « Very Bad Trip » (2009) ? | Stu | Phil | Alan | Nino Quincampoix | Larry Daley
== com 2000 3 Very Bad Trip
Quel acteur joue M. Chow dans « Very Bad Trip » (2009) ? | Ken Jeong | Bradley Cooper | Zach Galifianakis | Romain Duris | Ben Stiller
Quel rôle joue Ken Jeong dans « Very Bad Trip » (2009) ? | M. Chow | Phil | Alan | Lucien | Theodore Roosevelt
== sf,act 2000 1 X-Men
Quel acteur joue Wolverine dans « X-Men » (2000) ? | Hugh Jackman | Patrick Stewart | Ian McKellen | Robert Downey Jr. | Will Smith // Aussi dans « Deadpool et Wolverine » (2024).
Quel rôle joue Hugh Jackman dans « X-Men » (2000) ? | Wolverine | Le professeur Xavier | Magnéto | John Anderton | Del Spooner
Dans quel film Hugh Jackman joue-t-il Wolverine ? | X-Men | Prisoners | La Guerre des mondes | I, Robot | District 9 // Sorti en 2000.
Quel film réunit Hugh Jackman et Patrick Stewart ? | X-Men | Iron Man | Transformers | Resident Evil | La Guerre des mondes // Sorti en 2000.
== sf,act 2000 2 X-Men
Quel acteur joue le professeur Xavier dans « X-Men » (2000) ? | Patrick Stewart | Hugh Jackman | Ian McKellen | Willem Dafoe | Tim Robbins
Quel rôle joue Patrick Stewart dans « X-Men » (2000) ? | Le professeur Xavier | Wolverine | Magnéto | Tony Stark | Ray Ferrier
Dans quel film Patrick Stewart joue-t-il le professeur Xavier ? | X-Men | Transformers | District 9 | Spider-Man | Minority Report // Sorti en 2000.
Quel acteur joue Magnéto dans « X-Men » (2000) ? | Ian McKellen | Hugh Jackman | Patrick Stewart | Will Smith | Sharlto Copley // Aussi dans « Da Vinci Code » (2006).
Quel rôle joue Ian McKellen dans « X-Men » (2000) ? | Magnéto | Wolverine | Le professeur Xavier | Peter Parker | Ray Ferrier
Quelle actrice joue Jean Grey dans « X-Men » (2000) ? | Famke Janssen | Halle Berry | Dakota Fanning | Michelle Rodriguez | Samantha Morton // Aussi dans « Taken » (2008).
== sf,act 2000 3 X-Men
Quelle actrice joue Tornade dans « X-Men » (2000) ? | Halle Berry | Famke Janssen | Milla Jovovich | Megan Fox | Samantha Morton
Quel rôle joue Halle Berry dans « X-Men » (2000) ? | Tornade | Jean Grey | Rain Ocampo | Mikaela Banes | Agatha
Quel acteur joue Cyclope dans « X-Men » (2000) ? | James Marsden | Hugh Jackman | Patrick Stewart | John Turturro | James Franco
== com 2000 1 Zoolander
Quel acteur joue Derek Zoolander dans « Zoolander » (2001) ? | Ben Stiller | Owen Wilson | Will Ferrell | Johnny Depp | Brad Pitt // Aussi dans « La Nuit au musée » (2006).
Quel acteur joue Hansel dans « Zoolander » (2001) ? | Owen Wilson | Ben Stiller | Will Ferrell | Jean Dujardin | Urbain Cancelier // Aussi dans « La Nuit au musée » (2006).
Quel rôle joue Owen Wilson dans « Zoolander » (2001) ? | Hansel | Mugatu | Phil | Ed | Tallahassee
Dans quel film Owen Wilson joue-t-il Hansel ? | Zoolander | La Nuit au musée | Ocean's Eleven | Mr. et Mrs. Smith | Tais-toi ! // Sorti en 2001.
Quel film réunit Ben Stiller et Owen Wilson ? | Zoolander | Bienvenue à Zombieland | Tais-toi ! | Brice de Nice | La Doublure // Sorti en 2001.
== com 2000 2 Zoolander
Quel acteur joue Mugatu dans « Zoolander » (2001) ? | Will Ferrell | Ben Stiller | Owen Wilson | Jesse Eisenberg | Leonardo DiCaprio // Aussi dans « Barbie » (2023).
Quel rôle joue Will Ferrell dans « Zoolander » (2001) ? | Mugatu | Hansel | Ed | Columbus | François Pignon
== dra 2000 1 À la recherche du bonheur
Quel acteur joue Chris Gardner dans « À la recherche du bonheur » (2006) ? | Will Smith | Jaden Smith | Tom Hanks | Colin Firth | Denzel Washington // Aussi dans « Je suis une légende » (2007).
Quel rôle joue Will Smith dans « À la recherche du bonheur » (2006) ? | Chris Gardner | Christopher | B-Rabbit | Ed Masry | Eddie Dupris
Dans quel film Will Smith joue-t-il Chris Gardner ? | À la recherche du bonheur | I, Robot | Independence Day | Le Diable s'habille en Prada | L'Auberge espagnole // Sorti en 2006.
Quel film réunit Will Smith et Jaden Smith ? | À la recherche du bonheur | Les Choristes | Sweeney Todd | Erin Brockovich, seule contre tous | Le Journal de Bridget Jones // Sorti en 2006.
== dra 2000 2 À la recherche du bonheur
Quel acteur joue Christopher dans « À la recherche du bonheur » (2006) ? | Jaden Smith | Will Smith | Thomas Kretschmann | Gérard Jugnot | Rufus
Quel rôle joue Jaden Smith dans « À la recherche du bonheur » (2006) ? | Christopher | Chris Gardner | Ed Masry | Chuck Noland | Ennis Del Mar
Dans quel film Jaden Smith joue-t-il Christopher ? | À la recherche du bonheur | Le Pianiste | 8 Mile | L'Étrange Histoire de Benjamin Button | Little Miss Sunshine // Sorti en 2006.
== act 2010 1
Quel acteur a longtemps été catcheur sous le nom de « The Rock » ? | Dwayne Johnson | Dave Bautista | John Cena | Vin Diesel | Jason Momoa
Quelle actrice a été Miss Israël avant de jouer Wonder Woman ? | Gal Gadot | Natalie Portman | Mila Kunis | Scarlett Johansson | Ana de Armas
De quel pays vient Chris Hemsworth, qui joue Thor ? | {Australie} | {Norvège} | {Suède} | {États-Unis} | {Islande}
== act 2010 2
Sur quel célèbre gratte-ciel Tom Cruise a-t-il grimpé pour « Mission : Impossible, Protocole fantôme » ? | Le Burj Khalifa, à Dubaï | L'Empire State Building, à New York | La tour Montparnasse, à Paris | Le Shard, à Londres | Les tours Petronas, à Kuala Lumpur
== dra 2010 2
Quelle actrice détient le record de nominations aux Oscars ? | Meryl Streep | Katharine Hepburn | Cate Blanchett | Jane Fonda | Julia Roberts // Katharine Hepburn garde le record de victoires chez les actrices : quatre.
== dra 2010 1 A Star Is Born
Quelle actrice joue Ally dans « A Star Is Born » (2018) ? | Lady Gaga | Karin Viard | Margaux Châtelier | Bérénice Bejo | Sandra Bullock // Aussi dans « House of Gucci » (2021).
Quel rôle joue Lady Gaga dans « A Star Is Born » (2018) ? | Ally | Gigi | Amy Dunne | Sharon Tate | Naomi
Dans quel film Lady Gaga joue-t-elle Ally ? | A Star Is Born | House of Gucci | Le Loup de Wall Street | Interstellar | The Artist // Sorti en 2018.
Quel acteur joue Jackson Maine dans « A Star Is Born » (2018) ? | Bradley Cooper | Sam Elliott | Doug Jones | Ben Affleck | Jesse Eisenberg // Aussi dans « Very Bad Trip » (2009).
Quel rôle joue Bradley Cooper dans « A Star Is Born » (2018) ? | Jackson Maine | Bobby Maine | Le docteur Mann | Hugh Glass | Desi Collings
Dans quel film Bradley Cooper joue-t-il Jackson Maine ? | A Star Is Born | Very Bad Trip | Green Book | Prisoners | Black Swan // Sorti en 2018.
Quel film réunit Lady Gaga et Bradley Cooper ? | A Star Is Born | Black Swan | Django Unchained | Belle et Sébastien | Gone Girl // Sorti en 2018.
== dra 2010 2 A Star Is Born
Quel acteur joue Bobby Maine dans « A Star Is Born » (2018) ? | Sam Elliott | Bradley Cooper | Jake Gyllenhaal | George Clooney | Miles Teller
Quel rôle joue Sam Elliott dans « A Star Is Born » (2018) ? | Bobby Maine | Jackson Maine | Thomas Leroy | L'homme amphibie | Cooper
== fan,ave,com 2010 1 Aladdin
Quel acteur joue le Génie dans « Aladdin » (2019) ? | Will Smith | Mena Massoud | Marwan Kenzari | Dwayne Johnson | Chris Pine // Aussi dans « Independence Day » (1996).
Quel rôle joue Will Smith dans « Aladdin » (2019) ? | Le Génie | Jafar | Mouse Finbar | Pablito Camaron | Norbert Dragonneau
Dans quel film Will Smith joue-t-il le Génie ? | Aladdin | À la recherche du bonheur | Je suis une légende | Jumanji : Bienvenue dans la jungle | Harry Potter et les Reliques de la Mort : 2e partie // Sorti en 2019.
Quel film réunit Will Smith et Mena Massoud ? | Aladdin | Jumanji : Bienvenue dans la jungle | Maléfique | Le Hobbit : Un voyage inattendu | Wonder Woman // Sorti en 2019.
== fan,ave,com 2010 2 Aladdin
Quel acteur joue Aladdin dans « Aladdin » (2019) ? | Mena Massoud | Will Smith | Marwan Kenzari | Dwayne Johnson | Gilles Lellouche
Quelle actrice joue Jasmine dans « Aladdin » (2019) ? | Naomi Scott | Karen Gillan | Helena Bonham Carter | Gal Gadot | Elle Fanning
Quel rôle joue Naomi Scott dans « Aladdin » (2019) ? | Jasmine | Tina | Gamora | Antiope | Madame D.
== fan,ave,com 2010 3 Aladdin
Quel acteur joue Jafar dans « Aladdin » (2019) ? | Marwan Kenzari | Will Smith | Mena Massoud | Dwayne Johnson | Johnny Depp
Quel rôle joue Marwan Kenzari dans « Aladdin » (2019) ? | Jafar | Le Génie | Smolder Bravestone | Star-Lord | M. Gustave
== fan 2010 1 Alice au pays des merveilles
{Chapeau}{Lapin}Quel acteur joue le Chapelier fou en 2010 ? | Johnny Depp | Robert Downey Jr. | Jim Carrey | Tim Curry | Eddie Redmayne
== fan,ave 2010 1 Alice au pays des merveilles
Quel acteur joue le Chapelier fou dans « Alice au pays des merveilles » (2010) ? | Johnny Depp | Ian McKellen | Will Smith | Sam Riley | Chris Pine // Aussi dans « Les Griffes de la nuit » (1984).
Quel rôle joue Johnny Depp dans « Alice au pays des merveilles » (2010) ? | Le Chapelier fou | Diaval | Steve Trevor | Percival Graves | Voldemort
Dans quel film Johnny Depp joue-t-il le Chapelier fou ? | Alice au pays des merveilles | Le Crime de l'Orient-Express | Les Griffes de la nuit | Aladdin | Jumanji : Bienvenue dans la jungle // Sorti en 2010.
Quel film réunit Johnny Depp et Mia Wasikowska ? | Alice au pays des merveilles | Jumanji : Bienvenue dans la jungle | Aladdin | Maléfique | Wonder Woman // Sorti en 2010.
== ave 2010 2 Alice au pays des merveilles
Quelle actrice joue à la fois dans « Alice au pays des merveilles » et dans « Interstellar » ? | Anne Hathaway | Helena Bonham Carter | Jessica Chastain | Katherine Waterston | Angelina Jolie
== fan,ave 2010 2 Alice au pays des merveilles
Quelle actrice joue Alice dans « Alice au pays des merveilles » (2010) ? | Mia Wasikowska | Helena Bonham Carter | Anne Hathaway | Gal Gadot | Karen Gillan
Quelle actrice joue la Reine rouge dans « Alice au pays des merveilles » (2010) ? | Helena Bonham Carter | Mia Wasikowska | Anne Hathaway | Angelina Jolie | Gal Gadot // Aussi dans « Enola Holmes » (2020).
Quel rôle joue Helena Bonham Carter dans « Alice au pays des merveilles » (2010) ? | La Reine rouge | La Reine blanche | Aurore | Ruby Roundhouse | Bellatrix Lestrange
Quelle actrice joue la Reine blanche dans « Alice au pays des merveilles » (2010) ? | Anne Hathaway | Mia Wasikowska | Helena Bonham Carter | Louise Bourgoin | Angelina Jolie // Aussi dans « Interstellar » (2014).
Quel rôle joue Anne Hathaway dans « Alice au pays des merveilles » (2010) ? | La Reine blanche | La Reine rouge | Ruby Roundhouse | Aurore | Jasmine
Quelle actrice joue à la fois dans « Alice au pays des merveilles » et dans « Harry Potter et les Reliques de la Mort : 2e partie » ? | Helena Bonham Carter | Louise Bourgoin | Katherine Waterston | Angelina Jolie | Gal Gadot
== act,sf 2010 1 Avengers
Quel acteur joue Tony Stark dans « Avengers » (2012) ? | Robert Downey Jr. | Chris Hemsworth | Chris Evans | Tom Hardy | Tom Cruise // Aussi dans « Iron Man » (2008).
Quel rôle joue Robert Downey Jr. dans « Avengers » (2012) ? | Tony Stark | Thor | Captain America | Le professeur Norman | Owen Grady
Dans quel film Robert Downey Jr. joue-t-il Tony Stark ? | Avengers | Sherlock Holmes | Oppenheimer | World War Z | Edge of Tomorrow // Sorti en 2012.
Quelle actrice joue Black Widow dans « Avengers » (2012) ? | Scarlett Johansson | Emily Blunt | Charlize Theron | Jennifer Lawrence | Mireille Enos // Aussi dans « Lucy » (2014).
Quel rôle joue Scarlett Johansson dans « Avengers » (2012) ? | Black Widow | Furiosa | Katniss Everdeen | Mal | Nakia
Dans quel film Scarlett Johansson joue-t-elle Black Widow ? | Avengers | Lucy | Inception | Mad Max : Fury Road | Hunger Games // Sorti en 2012.
Quel film réunit Robert Downey Jr. et Scarlett Johansson ? | Avengers | Mad Max : Fury Road | Edge of Tomorrow | Jurassic World | Hunger Games // Sorti en 2012.
Quelle actrice joue à la fois dans « Avengers » et dans « Lucy » ? | Scarlett Johansson | Charlize Theron | Lupita Nyong'o | Elizabeth Banks | Jessica Chastain
== act,sf 2010 2 Avengers
Quel acteur joue Thor dans « Avengers » (2012) ? | Chris Hemsworth | Robert Downey Jr. | Chris Evans | Nicholas Hoult | Joseph Gordon-Levitt
Quel rôle joue Chris Hemsworth dans « Avengers » (2012) ? | Thor | Tony Stark | Captain America | Le professeur Norman | William Cage
Quel acteur joue Captain America dans « Avengers » (2012) ? | Chris Evans | Robert Downey Jr. | Chris Hemsworth | Omar Sy | Liam Hemsworth // Aussi dans « À couteaux tirés » (2019).
Quel rôle joue Chris Evans dans « Avengers » (2012) ? | Captain America | Tony Stark | Thor | Immortan Joe | Gale Hawthorne
Quel acteur joue Hulk dans « Avengers » (2012) ? | Mark Ruffalo | Robert Downey Jr. | Chris Hemsworth | Nicholas Hoult | Morgan Freeman // Aussi dans « Pauvres créatures » (2023).
== act 2010 3 Avengers
Quel acteur joue à la fois dans « Avengers » et dans « Insaisissables » ? | Mark Ruffalo | Chris Evans | Jeremy Renner | Morgan Freeman | Donald Sutherland
== act,sf 2010 3 Avengers
Quel acteur joue Loki dans « Avengers » (2012) ? | Tom Hiddleston | Robert Downey Jr. | Chris Hemsworth | Elliot Page | Morgan Freeman
Quel acteur joue Hawkeye dans « Avengers » (2012) ? | Jeremy Renner | Robert Downey Jr. | Chris Hemsworth | Liam Hemsworth | Chadwick Boseman // Aussi dans « Premier Contact » (2016).
== sf 2010 3 Avengers
Quel acteur joue à la fois dans « Avengers » et dans « Premier Contact » ? | Jeremy Renner | Chris Hemsworth | Tom Hiddleston | Leonardo DiCaprio | Chris Pratt
== com 2010 1 Babysitting
Quel acteur joue Franck dans « Babysitting » (2014) ? | Philippe Lacheau | Tarek Boudali | Mena Massoud | Leonardo DiCaprio | Ary Abittan // Aussi dans « Épouse-moi mon pote » (2017).
Quel rôle joue Philippe Lacheau dans « Babysitting » (2014) ? | Franck | Sam | Tony Lip | Al Zimmer | Pablito Camaron
Dans quel film Philippe Lacheau joue-t-il Franck ? | Babysitting | Épouse-moi mon pote | Green Book | Intouchables | Once Upon a Time... in Hollywood // Sorti en 2014.
Quel film réunit Philippe Lacheau et Alice David ? | Babysitting | Le Sens de la fête | Mes meilleures amies | Sur la piste du Marsupilami | Green Book // Sorti en 2014.
== com 2010 2 Babysitting
Quelle actrice joue Sonia dans « Babysitting » (2014) ? | Alice David | Morena Baccarin | Emma Stone | Ana de Armas | Kristen Wiig
Quel rôle joue Alice David dans « Babysitting » (2014) ? | Sonia | Gigi | Élisabeth | Vanessa | Nebula
Dans quel film Alice David joue-t-elle Sonia ? | Babysitting | Kingsman : Services secrets | La La Land | The Artist | Le Sens de la fête // Sorti en 2014.
Quel acteur joue Sam dans « Babysitting » (2014) ? | Tarek Boudali | Philippe Lacheau | Will Smith | Gilles Lellouche | Ryan Reynolds // Aussi dans « Épouse-moi mon pote » (2017).
Quel rôle joue Tarek Boudali dans « Babysitting » (2014) ? | Sam | Franck | Sebastian | Jordan Belfort | Max
== ave,dra 2010 2 Belle et Sébastien
Quel acteur joue Sébastien dans « Belle et Sébastien » (2013) ? | Félix Bossuet | Tchéky Karyo | Matthew McConaughey | Suraj Sharma | Leonardo DiCaprio
Quel film réunit Félix Bossuet et Tchéky Karyo ? | Belle et Sébastien | The Revenant | Django Unchained | Interstellar | L'Odyssée de Pi // Sorti en 2013.
== ave,dra 2010 3 Belle et Sébastien
Quel acteur joue César dans « Belle et Sébastien » (2013) ? | Tchéky Karyo | Félix Bossuet | Matthew McConaughey | Suraj Sharma | Tom Hardy
Quel rôle joue Tchéky Karyo dans « Belle et Sébastien » (2013) ? | César | Hugh Glass | King Schultz | Pi adulte | Cooper
Dans quel film Tchéky Karyo joue-t-il César ? | Belle et Sébastien | Interstellar | The Revenant | L'Odyssée de Pi | Django Unchained // Sorti en 2013.
Quelle actrice joue Angélina dans « Belle et Sébastien » (2013) ? | Margaux Châtelier | Anne Hathaway | Helena Bonham Carter | Bryce Dallas Howard | Jennifer Lawrence
Quel rôle joue Margaux Châtelier dans « Belle et Sébastien » (2013) ? | Angélina | Broomhilda | Murphy adulte | Tina | Naomi
== act,sf 2010 1 Black Panther
Quel acteur joue T'Challa dans « Black Panther » (2018) ? | Chadwick Boseman | Michael B. Jordan | Liam Hemsworth | Leonardo DiCaprio | Robert Downey Jr.
Quel rôle joue Chadwick Boseman dans « Black Panther » (2018) ? | T'Challa | Killmonger | Gale Hawthorne | Dom Cobb | Gerry Lane
Dans quel film Chadwick Boseman joue-t-il T'Challa ? | Black Panther | Mad Max : Fury Road | Avengers | World War Z | Edge of Tomorrow // Sorti en 2018.
Quel acteur joue Killmonger dans « Black Panther » (2018) ? | Michael B. Jordan | Chadwick Boseman | Chris Pratt | Nicholas Hoult | Tom Cruise // Aussi dans « Sinners » (2025).
Quel rôle joue Michael B. Jordan dans « Black Panther » (2018) ? | Killmonger | T'Challa | Owen Grady | Max Rockatansky | Gerry Lane
Dans quel film Michael B. Jordan joue-t-il Killmonger ? | Black Panther | Sinners | Edge of Tomorrow | Mad Max : Fury Road | Jurassic World // Sorti en 2018.
Quel film réunit Chadwick Boseman et Michael B. Jordan ? | Black Panther | Hunger Games | Edge of Tomorrow | Mad Max : Fury Road | Avengers // Sorti en 2018.
== act,sf 2010 2 Black Panther
Quelle actrice joue Nakia dans « Black Panther » (2018) ? | Lupita Nyong'o | Danai Gurira | Letitia Wright | Scarlett Johansson | Emily Blunt
Quel rôle joue Lupita Nyong'o dans « Black Panther » (2018) ? | Nakia | Okoye | Shuri | Furiosa | Claire Dearing
== act,sf 2010 3 Black Panther
Quelle actrice joue Okoye dans « Black Panther » (2018) ? | Danai Gurira | Lupita Nyong'o | Letitia Wright | Charlize Theron | Jennifer Lawrence
Quel rôle joue Danai Gurira dans « Black Panther » (2018) ? | Okoye | Nakia | Shuri | Claire Dearing | Rita Vrataski
Quelle actrice joue Shuri dans « Black Panther » (2018) ? | Letitia Wright | Lupita Nyong'o | Danai Gurira | Elizabeth Banks | Charlize Theron
== dra,hor 2010 1 Black Swan
Quelle actrice joue Nina dans « Black Swan » (2010) ? | Natalie Portman | Mila Kunis | Margot Robbie | Emily Blunt | Frances Conroy // Aussi dans « Star Wars, épisode I : La Menace fantôme » (1999).
Quel rôle joue Natalie Portman dans « Black Swan » (2010) ? | Nina | Lily | Yvonne | Elise Rainier | Angélina
Dans quel film Natalie Portman joue-t-elle Nina ? | Black Swan | Léon | Star Wars, épisode I : La Menace fantôme | Conjuring : Les Dossiers Warren | Prisoners // Sorti en 2010.
Quel film réunit Natalie Portman et Mila Kunis ? | Black Swan | La Famille Bélier | Interstellar | Sans un bruit | Gone Girl // Sorti en 2010.
== hor,dra 2010 1 Black Swan
{Cygne}{Chaussons de danse}Quelle actrice a reçu l'Oscar pour ce film ? | Natalie Portman | Mila Kunis | Winona Ryder | Keira Knightley | Kirsten Dunst // « Black Swan ».
== dra,hor 2010 2 Black Swan
Quelle actrice joue Lily dans « Black Swan » (2010) ? | Mila Kunis | Natalie Portman | Lucy Boynton | Mireille Enos | Rosamund Pike
Quel rôle joue Mila Kunis dans « Black Swan » (2010) ? | Lily | Nina | Beverly | La reine Elizabeth | Amelia Brand
Dans quel film Mila Kunis joue-t-elle Lily ? | Black Swan | Whiplash | Split | Gravity | Hippocrate // Sorti en 2010.
Quel acteur joue Thomas Leroy dans « Black Swan » (2010) ? | Vincent Cassel | Patrick Wilson | Robert De Niro | Matt Damon | Bradley Cooper // Aussi dans « Les Rivières pourpres » (2000).
Quel rôle joue Vincent Cassel dans « Black Swan » (2010) ? | Thomas Leroy | Donnie Azoff | Desi Collings | King Schultz | Ian Donnelly
== pol 2010 1 Blade Runner 2049
Quel acteur joue à la fois dans « Blade Runner 2049 » et dans « Drive » ? | Ryan Gosling | Jared Leto | Oscar Isaac | Tom Cruise | Brad Pitt
== sf,pol 2010 1 Blade Runner 2049
Quel acteur joue l'agent K dans « Blade Runner 2049 » (2017) ? | Ryan Gosling | Harrison Ford | Jared Leto | Dave Bautista | Jesse Eisenberg // Aussi dans « Barbie » (2023).
Quel rôle joue Ryan Gosling dans « Blade Runner 2049 » (2017) ? | L'agent K | Rick Deckard | Niander Wallace | Thor | Nux
Dans quel film Ryan Gosling joue-t-il l'agent K ? | Blade Runner 2049 | Barbie | The Fall Guy | Gone Girl | Le Crime de l'Orient-Express // Sorti en 2017.
Quel acteur joue Rick Deckard dans « Blade Runner 2049 » (2017) ? | Harrison Ford | Ryan Gosling | Jared Leto | Morgan Freeman | Chadwick Boseman // Aussi dans « La Guerre des étoiles » (1977).
Quel rôle joue Harrison Ford dans « Blade Runner 2049 » (2017) ? | Rick Deckard | L'agent K | Niander Wallace | Tony Stark | Star-Lord
Dans quel film Harrison Ford joue-t-il Rick Deckard ? | Blade Runner 2049 | Le Fugitif | Indiana Jones et le Cadran de la destinée | Le Crime de l'Orient-Express | Jurassic World // Sorti en 2017.
Quel film réunit Ryan Gosling et Harrison Ford ? | Blade Runner 2049 | Insaisissables | Hunger Games | Shutter Island | World War Z // Sorti en 2017.
== pol 2010 2 Blade Runner 2049
Quelle actrice joue à la fois dans « Blade Runner 2049 » et dans « À couteaux tirés » ? | Ana de Armas | Sylvia Hoeks | Jamie Lee Curtis | Michelle Pfeiffer | Elizabeth Banks
== sf,pol 2010 2 Blade Runner 2049
Quelle actrice joue Joi dans « Blade Runner 2049 » (2017) ? | Ana de Armas | Sylvia Hoeks | Mélanie Laurent | Scarlett Johansson | Danai Gurira // Aussi dans « À couteaux tirés » (2019).
Quel rôle joue Ana de Armas dans « Blade Runner 2049 » (2017) ? | Joi | Luv | Jacqueline Michel | Nebula | Claire Dearing
Quel acteur joue Niander Wallace dans « Blade Runner 2049 » (2017) ? | Jared Leto | Ryan Gosling | Harrison Ford | Tom Cruise | Chris Pratt // Aussi dans « House of Gucci » (2021).
Quel rôle joue Jared Leto dans « Blade Runner 2049 » (2017) ? | Niander Wallace | L'agent K | Rick Deckard | T'Challa | Standard
== sf,pol 2010 3 Blade Runner 2049
Quelle actrice joue Luv dans « Blade Runner 2049 » (2017) ? | Sylvia Hoeks | Ana de Armas | Zoe Saldana | Emily Blunt | Marion Cotillard
== dra 2010 1 Bohemian Rhapsody
Quel acteur joue Freddie Mercury dans « Bohemian Rhapsody » (2018) ? | Rami Malek | Gwilym Lee | Ben Hardy | Christoph Waltz | Michael Shannon // Aussi dans « Mourir peut attendre » (2021).
Quel rôle joue Rami Malek dans « Bohemian Rhapsody » (2018) ? | Freddie Mercury | Brian May | Roger Taylor | Andrew | Pi
Dans quel film Rami Malek joue-t-il Freddie Mercury ? | Bohemian Rhapsody | Mourir peut attendre | La Nuit au musée | L'Odyssée de Pi | Django Unchained // Sorti en 2018.
Quel film réunit Rami Malek et Lucy Boynton ? | Bohemian Rhapsody | A Star Is Born | La Forme de l'eau | Green Book | Black Swan // Sorti en 2018.
== dra 2010 2 Bohemian Rhapsody
Quelle actrice joue Mary Austin dans « Bohemian Rhapsody » (2018) ? | Lucy Boynton | Sally Hawkins | Zazie Beetz | Margot Robbie | Bérénice Bejo
Quel rôle joue Lucy Boynton dans « Bohemian Rhapsody » (2018) ? | Mary Austin | Elisa | Nina | Penny Fleck | Naomi
Dans quel film Lucy Boynton joue-t-elle Mary Austin ? | Bohemian Rhapsody | A Star Is Born | Le Discours d'un roi | Le Loup de Wall Street | The Revenant // Sorti en 2018.
Quel acteur joue Brian May dans « Bohemian Rhapsody » (2018) ? | Gwilym Lee | Rami Malek | Ben Hardy | Michael Caine | Sam Elliott
Quel rôle joue Gwilym Lee dans « Bohemian Rhapsody » (2018) ? | Brian May | Freddie Mercury | Roger Taylor | L'homme amphibie | Matt Kowalski
== dra 2010 3 Bohemian Rhapsody
Quel acteur joue Roger Taylor dans « Bohemian Rhapsody » (2018) ? | Ben Hardy | Rami Malek | Gwilym Lee | Bradley Cooper | J. K. Simmons
Quel rôle joue Ben Hardy dans « Bohemian Rhapsody » (2018) ? | Roger Taylor | Freddie Mercury | Brian May | Mark Zuckerberg | Pierre Bergé
== hor 2010 1 Conjuring : Les Dossiers Warren
Quelle actrice joue Lorraine Warren dans « Conjuring : Les Dossiers Warren » (2013) ? | Vera Farmiga | Lili Taylor | Toni Collette | Millicent Simmonds | Sophia Lillis // Aussi dans « Les Infiltrés » (2006).
Quel acteur joue Ed Warren dans « Conjuring : Les Dossiers Warren » (2013) ? | Patrick Wilson | John Krasinski | Vincent Cassel | Daniel Kaluuya | Jaeden Martell // Aussi dans « Insidious » (2011).
Quel film réunit Vera Farmiga et Patrick Wilson ? | Conjuring : Les Dossiers Warren | Split | Hérédité | Ça | Midsommar // Sorti en 2013.
Quel acteur joue à la fois dans « Conjuring : Les Dossiers Warren » et dans « Insidious » ? | Patrick Wilson | Ty Simpkins | Vincent Cassel | James McAvoy | Jaeden Martell
== hor 2010 2 Conjuring : Les Dossiers Warren
Quelle actrice joue Carolyn Perron dans « Conjuring : Les Dossiers Warren » (2013) ? | Lili Taylor | Vera Farmiga | Natalie Portman | Milly Shapiro | Mireille Enos
Quel rôle joue Lili Taylor dans « Conjuring : Les Dossiers Warren » (2013) ? | Carolyn Perron | Missy Armitage | Renai Lambert | Dani | Beverly
== act,com 2010 1 Deadpool
Quel acteur joue Deadpool dans « Deadpool » (2016) ? | Ryan Reynolds | Ed Skrein | Samuel L. Jackson | Jet Li | Chris Evans // Aussi dans « Deadpool et Wolverine » (2024).
Quel film réunit Ryan Reynolds et Morena Baccarin ? | Deadpool | Kingsman : Services secrets | Hunger Games | À couteaux tirés | Les Gardiens de la Galaxie // Sorti en 2016.
== act,com 2010 2 Deadpool
Quelle actrice joue Vanessa dans « Deadpool » (2016) ? | Morena Baccarin | Jennifer Lawrence | Zoe Saldana | Valérie Benguigui | Ana de Armas
Quel rôle joue Morena Baccarin dans « Deadpool » (2016) ? | Vanessa | Gazelle | Furiosa | Annie | Magalie
Dans quel film Morena Baccarin joue-t-elle Vanessa ? | Deadpool | Kingsman : Services secrets | La La Land | Insaisissables | Hippocrate // Sorti en 2016.
Quel acteur joue Ajax dans « Deadpool » (2016) ? | Ed Skrein | Ryan Reynolds | Taron Egerton | Daniel Craig | Morgan Freeman
Quel rôle joue Ed Skrein dans « Deadpool » (2016) ? | Ajax | Eggsy | Sebastian | Drax | Owen Grady
== act,dra,ave 2010 1 Django Unchained
Quel acteur joue Django dans « Django Unchained » (2013) ? | Jamie Foxx | Christoph Waltz | Leonardo DiCaprio | Tom Hardy | Josh Hutcherson
Quel acteur joue King Schultz dans « Django Unchained » (2013) ? | Christoph Waltz | Jamie Foxx | Leonardo DiCaprio | Chris Pratt | Tchéky Karyo // Aussi dans « Frankenstein » (2025).
Quel rôle joue Christoph Waltz dans « Django Unchained » (2013) ? | King Schultz | Calvin Candie | Stephen | Pi | César
Dans quel film Christoph Waltz joue-t-il King Schultz ? | Django Unchained | Frankenstein | L'Odyssée de Pi | Jurassic World | The Revenant // Sorti en 2013.
Quel film réunit Jamie Foxx et Christoph Waltz ? | Django Unchained | Belle et Sébastien | L'Odyssée de Pi | Interstellar | The Revenant // Sorti en 2013.
== act,dra,ave 2010 2 Django Unchained
Quel acteur joue Calvin Candie dans « Django Unchained » (2013) ? | Leonardo DiCaprio | Jamie Foxx | Christoph Waltz | Matt Damon | Chris Pine // Aussi dans « Killers of the Flower Moon » (2023).
Quel rôle joue Leonardo DiCaprio dans « Django Unchained » (2013) ? | Calvin Candie | King Schultz | Stephen | Andrew Henry | Owen Grady
Quel acteur joue Stephen dans « Django Unchained » (2013) ? | Samuel L. Jackson | Jamie Foxx | Christoph Waltz | Suraj Sharma | Chris Pine // Aussi dans « Une journée en enfer » (1995).
Quel rôle joue Samuel L. Jackson dans « Django Unchained » (2013) ? | Stephen | King Schultz | Calvin Candie | Peeta Mellark | Le professeur Brand
== dra 2010 2 Django Unchained
Quel acteur joue à la fois dans « Django Unchained » et dans « Le Loup de Wall Street » ? | Leonardo DiCaprio | Jean Dujardin | Matthew McConaughey | Domhnall Gleeson | Suraj Sharma
== act,dra,ave 2010 3 Django Unchained
Quelle actrice joue Broomhilda dans « Django Unchained » (2013) ? | Kerry Washington | Anne Hathaway | Bryce Dallas Howard | Robin Wright | Elizabeth Banks
== pol,act 2010 1 Drive
Quel acteur joue le pilote dans « Drive » (2011) ? | Ryan Gosling | Bryan Cranston | Oscar Isaac | Jesse Eisenberg | Brad Pitt // Aussi dans « La La Land » (2017).
Quel rôle joue Ryan Gosling dans « Drive » (2011) ? | Le pilote | Shannon | Standard | J. Daniel Atlas | Gerry Lane
Dans quel film Ryan Gosling joue-t-il le pilote ? | Drive | Barbie | Blade Runner 2049 | Insaisissables | Kingsman : Services secrets // Sorti en 2011.
Quel film réunit Ryan Gosling et Carey Mulligan ? | Drive | Insaisissables | Django Unchained | Mad Max : Fury Road | Joker // Sorti en 2011.
== pol,act 2010 2 Drive
Quelle actrice joue Irene dans « Drive » (2011) ? | Carey Mulligan | Isla Fisher | Bérénice Marlohe | Ana de Armas | Robin Wright
Quel rôle joue Carey Mulligan dans « Drive » (2011) ? | Irene | Henley Reeves | Mary Debenham | Karin Lane | Black Widow
Dans quel film Carey Mulligan joue-t-elle Irene ? | Drive | Insaisissables | Wonder Woman | La French | Le Loup de Wall Street // Sorti en 2011.
Quel acteur joue Shannon dans « Drive » (2011) ? | Bryan Cranston | Ryan Gosling | Oscar Isaac | Jesse Eisenberg | Ben Affleck
Quel rôle joue Bryan Cranston dans « Drive » (2011) ? | Shannon | Le pilote | Standard | Ajax | Ransom Drysdale
Quel acteur joue Standard dans « Drive » (2011) ? | Oscar Isaac | Ryan Gosling | Bryan Cranston | Woody Harrelson | Christopher Plummer // Aussi dans « Dune » (2021).
Quel rôle joue Oscar Isaac dans « Drive » (2011) ? | Standard | Le pilote | Shannon | J. Daniel Atlas | Tony Stark
== sf 2010 2 Edge of Tomorrow
Quelle actrice joue à la fois dans « Edge of Tomorrow » et dans « Sans un bruit » ? | Emily Blunt | Millicent Simmonds | Charlize Theron | Jennifer Lawrence | Lupita Nyong'o
== sf,act 2010 2 Edge of Tomorrow
Quel acteur joue William Cage dans « Edge of Tomorrow » (2014) ? | Tom Cruise | Brad Pitt | Omar Sy | Robert Downey Jr. | Chadwick Boseman // Aussi dans « Rain Man » (1988).
Quel rôle joue Tom Cruise dans « Edge of Tomorrow » (2014) ? | William Cage | Gerry Lane | Max Rockatansky | Owen Grady | Tony Stark
Dans quel film Tom Cruise joue-t-il William Cage ? | Edge of Tomorrow | Mission : Impossible | Minority Report | Hunger Games | Inception // Sorti en 2014.
Quelle actrice joue Rita Vrataski dans « Edge of Tomorrow » (2014) ? | Emily Blunt | Bryce Dallas Howard | Scarlett Johansson | Lupita Nyong'o | Morena Baccarin // Aussi dans « Sans un bruit » (2018).
Quel rôle joue Emily Blunt dans « Edge of Tomorrow » (2014) ? | Rita Vrataski | Okoye | Mal | Claire Dearing | Furiosa
Dans quel film Emily Blunt joue-t-elle Rita Vrataski ? | Edge of Tomorrow | Oppenheimer | Jungle Cruise | Jurassic World | Black Panther // Sorti en 2014.
Quel film réunit Tom Cruise et Emily Blunt ? | Edge of Tomorrow | Avengers | Lucy | Inception | Jurassic World // Sorti en 2014.
== act 2010 1 Expendables : Unité spéciale
Quel acteur joue Barney Ross dans « Expendables : Unité spéciale » (2010) ? | Sylvester Stallone | Jason Statham | Dolph Lundgren | Nicholas Hoult | Josh Hutcherson // Aussi dans « Rocky 4 » (1985).
Quel rôle joue Sylvester Stallone dans « Expendables : Unité spéciale » (2010) ? | Barney Ross | Lee Christmas | Gunner Jensen | Tony Stark | King Schultz
Dans quel film Sylvester Stallone joue-t-il Barney Ross ? | Expendables : Unité spéciale | Rambo | Rocky 4 | Lucy | World War Z // Sorti en 2010.
Quel acteur joue Lee Christmas dans « Expendables : Unité spéciale » (2010) ? | Jason Statham | Sylvester Stallone | Dolph Lundgren | Christoph Waltz | Joseph Gordon-Levitt // Aussi dans « Le Transporteur » (2002).
Quel rôle joue Jason Statham dans « Expendables : Unité spéciale » (2010) ? | Lee Christmas | Barney Ross | Gunner Jensen | Arthur | Peeta Mellark
Dans quel film Jason Statham joue-t-il Lee Christmas ? | Expendables : Unité spéciale | Le Transporteur | Insaisissables | Skyfall | Black Panther // Sorti en 2010.
Quel film réunit Sylvester Stallone et Jason Statham ? | Expendables : Unité spéciale | Inception | Wonder Woman | World War Z | Kingsman : Services secrets // Sorti en 2010.
== act 2010 2 Expendables : Unité spéciale
Quel acteur joue Gunner Jensen dans « Expendables : Unité spéciale » (2010) ? | Dolph Lundgren | Sylvester Stallone | Jason Statham | Choi Min-sik | Javier Bardem // Aussi dans « Rocky 4 » (1985).
Quel rôle joue Dolph Lundgren dans « Expendables : Unité spéciale » (2010) ? | Gunner Jensen | Barney Ross | Lee Christmas | Le professeur Norman | Viggo Tarasov
== act 2010 3 Expendables : Unité spéciale
Quel acteur joue Yin Yang dans « Expendables : Unité spéciale » (2010) ? | Jet Li | Sylvester Stallone | Jason Statham | Chris Pine | Omar Sy
Quel rôle joue Jet Li dans « Expendables : Unité spéciale » (2010) ? | Yin Yang | Barney Ross | Lee Christmas | Owen Grady | Le pilote
== hor 2010 1 Get Out
Quel acteur joue Chris Washington dans « Get Out » (2017) ? | Daniel Kaluuya | Lil Rel Howery | Brad Pitt | Jack Reynor | Daniel Radcliffe // Aussi dans « Nope » (2022).
Quel rôle joue Daniel Kaluuya dans « Get Out » (2017) ? | Chris Washington | Rod | Christian | Kevin Wendell Crumb | Grippe-Sou
Dans quel film Daniel Kaluuya joue-t-il Chris Washington ? | Get Out | Nope | Midsommar | World War Z | La Dame en noir // Sorti en 2017.
Quelle actrice joue Rose Armitage dans « Get Out » (2017) ? | Allison Williams | Catherine Keener | Emily Blunt | Anya Taylor-Joy | Toni Collette // Aussi dans « M3GAN » (2022).
Quel rôle joue Allison Williams dans « Get Out » (2017) ? | Rose Armitage | Missy Armitage | Renai Lambert | Beverly | Carolyn Perron
Dans quel film Allison Williams joue-t-elle Rose Armitage ? | Get Out | M3GAN | Insidious | Split | Ça // Sorti en 2017.
Quel film réunit Daniel Kaluuya et Allison Williams ? | Get Out | Insidious | Hérédité | La Dame en noir | World War Z // Sorti en 2017.
== hor 2010 2 Get Out
Quelle actrice joue Missy Armitage dans « Get Out » (2017) ? | Catherine Keener | Allison Williams | Anya Taylor-Joy | Vera Farmiga | Milly Shapiro
Quel rôle joue Catherine Keener dans « Get Out » (2017) ? | Missy Armitage | Rose Armitage | Beverly | Regan Abbott | Renai Lambert
== hor 2010 3 Get Out
Quel acteur joue Rod dans « Get Out » (2017) ? | Lil Rel Howery | Daniel Kaluuya | John Krasinski | Brad Pitt | James McAvoy
Quel rôle joue Lil Rel Howery dans « Get Out » (2017) ? | Rod | Chris Washington | Lee Abbott | Josh Lambert | Bill
== pol,dra 2010 1 Gone Girl
Quel acteur joue Nick Dunne dans « Gone Girl » (2014) ? | Ben Affleck | Neil Patrick Harris | Tyler Perry | Leonardo DiCaprio | Joaquin Phoenix // Aussi dans « Will Hunting » (1997).
Quel rôle joue Ben Affleck dans « Gone Girl » (2014) ? | Nick Dunne | Desi Collings | Tanner Bolt | Murray Franklin | Jean-Jacques Saurel
Dans quel film Ben Affleck joue-t-il Nick Dunne ? | Gone Girl | Will Hunting | Armageddon | Prisoners | Joker // Sorti en 2014.
Quel film réunit Ben Affleck et Rosamund Pike ? | Gone Girl | Le Loup de Wall Street | Prisoners | Joker | Drive // Sorti en 2014.
== pol,dra 2010 2 Gone Girl
Quelle actrice joue Amy Dunne dans « Gone Girl » (2014) ? | Rosamund Pike | Zazie Beetz | Margot Robbie | Audrey Fleurot | Sally Hawkins
Quel rôle joue Rosamund Pike dans « Gone Girl » (2014) ? | Amy Dunne | Sophie Dumond | Paula | Mary Debenham | Elisa
Dans quel film Rosamund Pike joue-t-elle Amy Dunne ? | Gone Girl | Prisoners | Joker | Le Loup de Wall Street | Le Discours d'un roi // Sorti en 2014.
Quel acteur joue Desi Collings dans « Gone Girl » (2014) ? | Neil Patrick Harris | Ben Affleck | Tyler Perry | Leonardo DiCaprio | Hugh Jackman
Quel rôle joue Neil Patrick Harris dans « Gone Girl » (2014) ? | Desi Collings | Nick Dunne | Tanner Bolt | Keller Dover | Donnie Azoff
== pol,dra 2010 3 Gone Girl
Quel acteur joue Tanner Bolt dans « Gone Girl » (2014) ? | Tyler Perry | Ben Affleck | Neil Patrick Harris | Hugh Jackman | Joaquin Phoenix
Quel rôle joue Tyler Perry dans « Gone Girl » (2014) ? | Tanner Bolt | Nick Dunne | Desi Collings | Alex Jones | Arthur Fleck
== sf,dra 2010 1 Gravity
Quelle actrice joue Ryan Stone dans « Gravity » (2013) ? | Sandra Bullock | Mackenzie Foy | Lupita Nyong'o | Mila Kunis | Charlize Theron // Aussi dans « Demolition Man » (1993).
Quel rôle joue Sandra Bullock dans « Gravity » (2013) ? | Ryan Stone | Murphy adulte | Katniss Everdeen | Angélina | Mary Austin
Dans quel film Sandra Bullock joue-t-elle Ryan Stone ? | Gravity | Le Secret de la cité perdue | Demolition Man | Interstellar | Premier Contact // Sorti en 2013.
Quel acteur joue Matt Kowalski dans « Gravity » (2013) ? | George Clooney | Jeremy Renner | Matt Damon | Jesse Eisenberg | Tom Hardy // Aussi dans « Une nuit en enfer » (1996).
Quel rôle joue George Clooney dans « Gravity » (2013) ? | Matt Kowalski | Cooper | César | Kylo Ren | Dom Cobb
Dans quel film George Clooney joue-t-il Matt Kowalski ? | Gravity | Ocean's Eleven | Une nuit en enfer | Interstellar | Premier Contact // Sorti en 2013.
Quel film réunit Sandra Bullock et George Clooney ? | Gravity | Interstellar | Premier Contact | L'Odyssée de Pi | The Artist // Sorti en 2013.
== dra,com 2010 1 Green Book
Quel acteur joue Tony Lip dans « Green Book » (2019) ? | Viggo Mortensen | Mahershala Ali | Leonardo DiCaprio | Éric Elmosnino | Jean Dujardin // Aussi dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001).
Quel rôle joue Viggo Mortensen dans « Green Book » (2019) ? | Tony Lip | Don Shirley | Sebastian | Jordan Belfort | Rodolphe
Dans quel film Viggo Mortensen joue-t-il Tony Lip ? | Green Book | Le Seigneur des anneaux : La Communauté de l'anneau | La La Land | The Artist | Intouchables // Sorti en 2019.
Quel film réunit Viggo Mortensen et Mahershala Ali ? | Green Book | La La Land | Hippocrate | Once Upon a Time... in Hollywood | Le Loup de Wall Street // Sorti en 2019.
== dra,com 2010 2 Green Book
Quel acteur joue Don Shirley dans « Green Book » (2019) ? | Mahershala Ali | Viggo Mortensen | François Damiens | Jean Dujardin | Brad Pitt
Quel rôle joue Mahershala Ali dans « Green Book » (2019) ? | Don Shirley | Tony Lip | Rick Dalton | Abdel | Driss
Dans quel film Mahershala Ali joue-t-il Don Shirley ? | Green Book | Once Upon a Time... in Hollywood | La La Land | The Artist | La Famille Bélier // Sorti en 2019.
== fan,ave 2010 1 Harry Potter et les Reliques de la Mort : 2e partie
Quel acteur joue Harry Potter dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011) ? | Daniel Radcliffe | Ralph Fiennes | Alan Rickman | Martin Freeman | Chris Pine // Aussi dans « Harry Potter et la Coupe de feu » (2005).
Quel acteur joue Voldemort dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011) ? | Ralph Fiennes | Daniel Radcliffe | Alan Rickman | Marwan Kenzari | Colin Farrell // Aussi dans « Le Menu » (2022).
Quel rôle joue Ralph Fiennes dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011) ? | Voldemort | Severus Rogue | Neville Londubat | Le Génie | Stéphane
Dans quel film Ralph Fiennes joue-t-il Voldemort ? | Harry Potter et les Reliques de la Mort : 2e partie | La Liste de Schindler | The Grand Budapest Hotel | Alice au pays des merveilles | Les Aventures extraordinaires d'Adèle Blanc-Sec // Sorti en 2011.
Quel film réunit Daniel Radcliffe et Ralph Fiennes ? | Harry Potter et les Reliques de la Mort : 2e partie | Jumanji : Bienvenue dans la jungle | Le Hobbit : Un voyage inattendu | Les Animaux fantastiques | Les Aventures extraordinaires d'Adèle Blanc-Sec // Sorti en 2011.
== ave 2010 2 Harry Potter et les Reliques de la Mort : 2e partie
Quel acteur joue à la fois dans « Harry Potter et les Reliques de la Mort : 2e partie » et dans « The Grand Budapest Hotel » ? | Ralph Fiennes | Alan Rickman | Tony Revolori | Ian McKellen | Dwayne Johnson
== fan,ave 2010 2 Harry Potter et les Reliques de la Mort : 2e partie
Quelle actrice joue Bellatrix Lestrange dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011) ? | Helena Bonham Carter | Mia Wasikowska | Gal Gadot | Angelina Jolie | Katherine Waterston // Aussi dans « Enola Holmes » (2020).
Quel rôle joue Helena Bonham Carter dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011) ? | Bellatrix Lestrange | La Reine rouge | Agatha | Broomhilda | Melissa Lewis
Quel acteur joue Severus Rogue dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011) ? | Alan Rickman | Daniel Radcliffe | Ralph Fiennes | Will Smith | Sharlto Copley // Aussi dans « Sweeney Todd » (2007).
Quel rôle joue Alan Rickman dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011) ? | Severus Rogue | Voldemort | Neville Londubat | Steve Trevor | Smolder Bravestone
== fan,ave 2010 3 Harry Potter et les Reliques de la Mort : 2e partie
Quel acteur joue Neville Londubat dans « Harry Potter et les Reliques de la Mort : 2e partie » (2011) ? | Matthew Lewis | Daniel Radcliffe | Ralph Fiennes | Chris Pine | Richard Armitage
== dra,com 2010 3 Hippocrate
Quel acteur joue Benjamin dans « Hippocrate » (2014) ? | Vincent Lacoste | Reda Kateb | Jacques Gamblin | John Legend | Leonardo DiCaprio
Quel rôle joue Vincent Lacoste dans « Hippocrate » (2014) ? | Benjamin | Abdel | Le professeur Barois | Rodolphe | Jordan Belfort
Dans quel film Vincent Lacoste joue-t-il Benjamin ? | Hippocrate | Green Book | La Famille Bélier | The Artist | Intouchables // Sorti en 2014.
Quel acteur joue Abdel dans « Hippocrate » (2014) ? | Reda Kateb | Vincent Lacoste | Jacques Gamblin | John Legend | François Cluzet
Quel rôle joue Reda Kateb dans « Hippocrate » (2014) ? | Abdel | Benjamin | Le professeur Barois | M. Thomasson | George Valentin
Dans quel film Reda Kateb joue-t-il Abdel ? | Hippocrate | Once Upon a Time... in Hollywood | The Artist | Intouchables | Green Book // Sorti en 2014.
Quel acteur joue le professeur Barois dans « Hippocrate » (2014) ? | Jacques Gamblin | Vincent Lacoste | Reda Kateb | Jonah Hill | Jean Dujardin
Quel rôle joue Jacques Gamblin dans « Hippocrate » (2014) ? | Le professeur Barois | Benjamin | Abdel | Jordan Belfort | Sebastian
Quel film réunit Vincent Lacoste et Reda Kateb ? | Hippocrate | La Famille Bélier | La La Land | Intouchables | Once Upon a Time... in Hollywood // Sorti en 2014.
== sf 2010 1 Hunger Games
{Arc et flèche}{Oiseau}Quelle actrice est la meilleure à l'arc dans ce film de 2012 ? | Jennifer Lawrence | Shailene Woodley | Kristen Stewart | Emma Watson | Elizabeth Olsen // « Hunger Games ».
== sf,act,ave 2010 1 Hunger Games
Quelle actrice joue Katniss Everdeen dans « Hunger Games » (2012) ? | Jennifer Lawrence | Elizabeth Banks | Bryce Dallas Howard | Karen Gillan | Lupita Nyong'o // Aussi dans « Don't Look Up : Déni cosmique » (2021).
Quel rôle joue Jennifer Lawrence dans « Hunger Games » (2012) ? | Katniss Everdeen | Effie Trinket | Claire Dearing | Nebula | Rey
Dans quel film Jennifer Lawrence joue-t-elle Katniss Everdeen ? | Hunger Games | Don't Look Up : Déni cosmique | Jurassic World | Interstellar | Lucy // Sorti en 2012.
Quel film réunit Jennifer Lawrence et Josh Hutcherson ? | Hunger Games | Jurassic World | Wonder Woman | Interstellar | Black Panther // Sorti en 2012.
== act 2010 2 Hunger Games
Quel acteur joue à la fois dans « Hunger Games » et dans « Insaisissables » ? | Woody Harrelson | Donald Sutherland | Josh Hutcherson | Chris Pratt | Leonardo DiCaprio
== sf,act,ave 2010 2 Hunger Games
Quel acteur joue Peeta Mellark dans « Hunger Games » (2012) ? | Josh Hutcherson | Liam Hemsworth | Woody Harrelson | Omar Sy | Lee Pace
Quel rôle joue Josh Hutcherson dans « Hunger Games » (2012) ? | Peeta Mellark | Gale Hawthorne | Haymitch | Barry | Poe Dameron
Dans quel film Josh Hutcherson joue-t-il Peeta Mellark ? | Hunger Games | Jurassic World | Interstellar | Black Panther | Inception // Sorti en 2012.
Quel acteur joue Gale Hawthorne dans « Hunger Games » (2012) ? | Liam Hemsworth | Josh Hutcherson | Woody Harrelson | Chris Pratt | Christoph Waltz
Quel rôle joue Liam Hemsworth dans « Hunger Games » (2012) ? | Gale Hawthorne | Peeta Mellark | Haymitch | Barry | Mark Watney
Quel acteur joue Haymitch dans « Hunger Games » (2012) ? | Woody Harrelson | Josh Hutcherson | Liam Hemsworth | Chris Pratt | John Boyega // Aussi dans « Bienvenue à Zombieland » (2009).
Quel rôle joue Woody Harrelson dans « Hunger Games » (2012) ? | Haymitch | Peeta Mellark | Gale Hawthorne | Barry | Cooper
== sf,act,ave 2010 3 Hunger Games
Quelle actrice joue Effie Trinket dans « Hunger Games » (2012) ? | Elizabeth Banks | Jennifer Lawrence | Charlize Theron | Scarlett Johansson | Mireille Enos
Quel acteur joue le président Snow dans « Hunger Games » (2012) ? | Donald Sutherland | Josh Hutcherson | Liam Hemsworth | Chris Pratt | Leonardo DiCaprio // Aussi dans « M*A*S*H » (1970).
== hor 2010 2 Hérédité
Quelle actrice joue Annie Graham dans « Hérédité » (2018) ? | Toni Collette | Milly Shapiro | Anya Taylor-Joy | Vera Farmiga | Sophia Lillis // Aussi dans « Little Miss Sunshine » (2006).
Quel rôle joue Toni Collette dans « Hérédité » (2018) ? | Annie Graham | Charlie Graham | Dani | Evelyn Abbott | Missy Armitage
Dans quel film Toni Collette joue-t-elle Annie Graham ? | Hérédité | Sixième Sens | Little Miss Sunshine | Midsommar | World War Z // Sorti en 2018.
Quel film réunit Toni Collette et Alex Wolff ? | Hérédité | Sans un bruit | Conjuring : Les Dossiers Warren | Insidious | Midsommar // Sorti en 2018.
== hor 2010 3 Hérédité
Quel acteur joue Peter Graham dans « Hérédité » (2018) ? | Alex Wolff | Ciarán Hinds | Daniel Kaluuya | Bill Skarsgård | Patrick Wilson
Quel rôle joue Alex Wolff dans « Hérédité » (2018) ? | Peter Graham | Josh Lambert | Arthur Kipps | Lee Abbott | Grippe-Sou
Dans quel film Alex Wolff joue-t-il Peter Graham ? | Hérédité | Midsommar | Conjuring : Les Dossiers Warren | La Dame en noir | Split // Sorti en 2018.
Quelle actrice joue Charlie Graham dans « Hérédité » (2018) ? | Milly Shapiro | Toni Collette | Vera Farmiga | Emily Blunt | Anya Taylor-Joy
Quel rôle joue Milly Shapiro dans « Hérédité » (2018) ? | Charlie Graham | Annie Graham | Dani | Renai Lambert | Beverly
== sf,act 2010 1 Inception
Quel acteur joue Dom Cobb dans « Inception » (2010) ? | Leonardo DiCaprio | Joseph Gordon-Levitt | Elliot Page | Omar Sy | Robert Downey Jr. // Aussi dans « Shutter Island » (2010).
Quel rôle joue Leonardo DiCaprio dans « Inception » (2010) ? | Dom Cobb | Arthur | Ariane | Owen Grady | Nux
Dans quel film Leonardo DiCaprio joue-t-il Dom Cobb ? | Inception | Une bataille après l'autre | Don't Look Up : Déni cosmique | Avengers | Hunger Games // Sorti en 2010.
Quel film réunit Leonardo DiCaprio et Joseph Gordon-Levitt ? | Inception | Jurassic World | Hunger Games | Edge of Tomorrow | Lucy // Sorti en 2010.
== sf,act 2010 2 Inception
Quel acteur joue Arthur dans « Inception » (2010) ? | Joseph Gordon-Levitt | Leonardo DiCaprio | Elliot Page | Robert Downey Jr. | Chris Pratt
Quel rôle joue Joseph Gordon-Levitt dans « Inception » (2010) ? | Arthur | Dom Cobb | Ariane | Peeta Mellark | M. Jang
Dans quel film Joseph Gordon-Levitt joue-t-il Arthur ? | Inception | Edge of Tomorrow | Lucy | World War Z | Mad Max : Fury Road // Sorti en 2010.
Quel acteur joue Ariane dans « Inception » (2010) ? | Elliot Page | Leonardo DiCaprio | Joseph Gordon-Levitt | Chris Pratt | Jeremy Renner
Quel rôle joue Elliot Page dans « Inception » (2010) ? | Ariane | Dom Cobb | Arthur | Max Rockatansky | Tony Stark
Quelle actrice joue Mal dans « Inception » (2010) ? | Marion Cotillard | Lupita Nyong'o | Charlize Theron | Emily Blunt | Elizabeth Banks // Aussi dans « Taxi » (1998).
Quel rôle joue Marion Cotillard dans « Inception » (2010) ? | Mal | Black Widow | Karin Lane | Furiosa | Claire Dearing
Quel acteur joue Eames dans « Inception » (2010) ? | Tom Hardy | Leonardo DiCaprio | Joseph Gordon-Levitt | Chadwick Boseman | Nicholas Hoult // Aussi dans « The Revenant » (2016).
== pol,act 2010 1 Insaisissables
Quel acteur joue J. Daniel Atlas dans « Insaisissables » (2013) ? | Jesse Eisenberg | Woody Harrelson | Mark Ruffalo | Ryan Gosling | Ben Affleck // Aussi dans « The Social Network » (2010).
Quel rôle joue Jesse Eisenberg dans « Insaisissables » (2013) ? | J. Daniel Atlas | Merritt McKinney | Dylan Rhodes | Shannon | Dom Cobb
Dans quel film Jesse Eisenberg joue-t-il J. Daniel Atlas ? | Insaisissables | Bienvenue à Zombieland | The Social Network | Drive | Le Crime de l'Orient-Express // Sorti en 2013.
Quel acteur joue Merritt McKinney dans « Insaisissables » (2013) ? | Woody Harrelson | Jesse Eisenberg | Mark Ruffalo | Ryan Gosling | Kenneth Branagh // Aussi dans « Bienvenue à Zombieland » (2009).
Quel rôle joue Woody Harrelson dans « Insaisissables » (2013) ? | Merritt McKinney | J. Daniel Atlas | Dylan Rhodes | Shannon | Ajax
Dans quel film Woody Harrelson joue-t-il Merritt McKinney ? | Insaisissables | Hunger Games | Bienvenue à Zombieland | Drive | Black Panther // Sorti en 2013.
Quel film réunit Jesse Eisenberg et Woody Harrelson ? | Insaisissables | Drive | John Wick | Le Crime de l'Orient-Express | Jurassic World // Sorti en 2013.
== pol,act 2010 2 Insaisissables
Quel acteur joue Dylan Rhodes dans « Insaisissables » (2013) ? | Mark Ruffalo | Jesse Eisenberg | Woody Harrelson | Ryan Gosling | Sylvester Stallone // Aussi dans « Shutter Island » (2010).
Quel rôle joue Mark Ruffalo dans « Insaisissables » (2013) ? | Dylan Rhodes | J. Daniel Atlas | Merritt McKinney | Shannon | Le juge Pierre Michel
== pol,act 2010 3 Insaisissables
Quelle actrice joue Henley Reeves dans « Insaisissables » (2013) ? | Isla Fisher | Mélanie Laurent | Scarlett Johansson | Jamie Lee Curtis | Bryce Dallas Howard
Quel rôle joue Isla Fisher dans « Insaisissables » (2013) ? | Henley Reeves | Alma Dray | Irene | Marta Cabrera | Furiosa
Quel acteur joue Jack Wilder dans « Insaisissables » (2013) ? | Dave Franco | Jesse Eisenberg | Woody Harrelson | Bryan Cranston | Leonardo DiCaprio
Quelle actrice joue Alma Dray dans « Insaisissables » (2013) ? | Mélanie Laurent | Isla Fisher | Carey Mulligan | Ana de Armas | Morena Baccarin
== hor 2010 1 Insidious
Quel acteur joue Josh Lambert dans « Insidious » (2011) ? | Patrick Wilson | Ty Simpkins | Ciarán Hinds | Jaeden Martell | Daniel Kaluuya // Aussi dans « Conjuring : Les Dossiers Warren » (2013).
Quel rôle joue Patrick Wilson dans « Insidious » (2011) ? | Josh Lambert | Dalton Lambert | Grippe-Sou | Gerry Lane | Arthur Kipps
Dans quel film Patrick Wilson joue-t-il Josh Lambert ? | Insidious | Conjuring : Les Dossiers Warren | Get Out | Ça | Black Swan // Sorti en 2011.
Quelle actrice joue Renai Lambert dans « Insidious » (2011) ? | Rose Byrne | Lin Shaye | Allison Williams | Vera Farmiga | Florence Pugh // Aussi dans « Mes meilleures amies » (2011).
Quel rôle joue Rose Byrne dans « Insidious » (2011) ? | Renai Lambert | Elise Rainier | Beverly | Carolyn Perron | Dani
Dans quel film Rose Byrne joue-t-elle Renai Lambert ? | Insidious | Mes meilleures amies | World War Z | Black Swan | Midsommar // Sorti en 2011.
Quel film réunit Patrick Wilson et Rose Byrne ? | Insidious | Black Swan | Hérédité | World War Z | Sans un bruit // Sorti en 2011.
== hor 2010 2 Insidious
Quelle actrice joue Elise Rainier dans « Insidious » (2011) ? | Lin Shaye | Rose Byrne | Emily Blunt | Anya Taylor-Joy | Mireille Enos
Quel rôle joue Lin Shaye dans « Insidious » (2011) ? | Elise Rainier | Renai Lambert | Beverly | Charlie Graham | Carolyn Perron
== hor 2010 3 Insidious
Quel acteur joue Dalton Lambert dans « Insidious » (2011) ? | Ty Simpkins | Patrick Wilson | Brad Pitt | James McAvoy | Finn Wolfhard
Quel rôle joue Ty Simpkins dans « Insidious » (2011) ? | Dalton Lambert | Josh Lambert | Lee Abbott | Thomas Leroy | Christian
== sf,ave,dra 2010 1 Interstellar
Quel acteur joue Cooper dans « Interstellar » (2014) ? | Matthew McConaughey | Matt Damon | Michael Caine | Josh Hutcherson | Lee Pace // Aussi dans « Le Loup de Wall Street » (2013).
Quel rôle joue Matthew McConaughey dans « Interstellar » (2014) ? | Cooper | Le docteur Mann | Le professeur Brand | Pi | Owen Grady
Dans quel film Matthew McConaughey joue-t-il Cooper ? | Interstellar | Le Loup de Wall Street | Les Gardiens de la Galaxie | Ready Player One | Star Wars : Le Réveil de la Force // Sorti en 2014.
Quelle actrice joue Amelia Brand dans « Interstellar » (2014) ? | Anne Hathaway | Jessica Chastain | Mackenzie Foy | Zoe Saldana | Amy Adams // Aussi dans « Le Diable s'habille en Prada » (2006).
Quel rôle joue Anne Hathaway dans « Interstellar » (2014) ? | Amelia Brand | Murphy adulte | Murphy enfant | Louise Banks | Art3mis
Dans quel film Anne Hathaway joue-t-elle Amelia Brand ? | Interstellar | Le Secret de Brokeback Mountain | Le Diable s'habille en Prada | Seul sur Mars | Hunger Games // Sorti en 2014.
Quel film réunit Matthew McConaughey et Anne Hathaway ? | Interstellar | Jurassic World | Ready Player One | Star Wars : Le Réveil de la Force | Les Gardiens de la Galaxie // Sorti en 2014.
== dra 2010 2 Interstellar
Quel acteur joue à la fois dans « Interstellar » et dans « Le Loup de Wall Street » ? | Matthew McConaughey | Jonah Hill | Matt Damon | Irrfan Khan | Jeremy Renner
== sf,ave,dra 2010 2 Interstellar
Quelle actrice joue Murphy adulte dans « Interstellar » (2014) ? | Jessica Chastain | Anne Hathaway | Mackenzie Foy | Zoe Saldana | Amy Adams // Aussi dans « Seul sur Mars » (2015).
Quel rôle joue Jessica Chastain dans « Interstellar » (2014) ? | Murphy adulte | Amelia Brand | Murphy enfant | Broomhilda | Rey
Quel acteur joue le docteur Mann dans « Interstellar » (2014) ? | Matt Damon | Matthew McConaughey | Michael Caine | Jeremy Renner | Tye Sheridan // Aussi dans « Les Infiltrés » (2006).
== sf,ave,dra 2010 3 Interstellar
Quelle actrice joue Murphy enfant dans « Interstellar » (2014) ? | Mackenzie Foy | Anne Hathaway | Jessica Chastain | Jennifer Lawrence | Amy Adams
Quel rôle joue Mackenzie Foy dans « Interstellar » (2014) ? | Murphy enfant | Amelia Brand | Murphy adulte | Rey | Gamora
Quel acteur joue le professeur Brand dans « Interstellar » (2014) ? | Michael Caine | Matthew McConaughey | Matt Damon | Adam Driver | Chris Pratt // Aussi dans « The Dark Knight » (2008).
== com 2010 1 Intouchables
{Fauteuil roulant}{Voiture}Quel acteur pousse ce fauteuil dans le grand succès français de 2011 ? | Omar Sy | François Cluzet | Jamel Debbouze | Kad Merad | Jean Dujardin // « Intouchables » : il a reçu le César du meilleur acteur.
== com,dra 2010 1 Intouchables
Quel acteur joue Driss dans « Intouchables » (2011) ? | Omar Sy | François Cluzet | Leonardo DiCaprio | Vincent Lacoste | John Goodman // Aussi dans « Jurassic World » (2015).
Quel rôle joue Omar Sy dans « Intouchables » (2011) ? | Driss | Philippe | Tony Lip | Jordan Belfort | George Valentin
Dans quel film Omar Sy joue-t-il Driss ? | Intouchables | Jurassic World | Green Book | La La Land | Le Loup de Wall Street // Sorti en 2011.
Quel acteur joue Philippe dans « Intouchables » (2011) ? | François Cluzet | Omar Sy | Vincent Lacoste | Leonardo DiCaprio | Ryan Gosling // Aussi dans « Ne le dis à personne » (2006).
Quel rôle joue François Cluzet dans « Intouchables » (2011) ? | Philippe | Driss | Rick Dalton | Abdel | Rodolphe
Dans quel film François Cluzet joue-t-il Philippe ? | Intouchables | Ne le dis à personne | The Artist | La Famille Bélier | Le Loup de Wall Street // Sorti en 2011.
Quel film réunit Omar Sy et François Cluzet ? | Intouchables | Green Book | La La Land | Le Loup de Wall Street | La Famille Bélier // Sorti en 2011.
== com,dra 2010 2 Intouchables
Quelle actrice joue Magalie dans « Intouchables » (2011) ? | Audrey Fleurot | Anne Le Ny | Bérénice Bejo | Margot Robbie | Lucy Boynton
Quel rôle joue Audrey Fleurot dans « Intouchables » (2011) ? | Magalie | Yvonne | Pussycat | Naomi | Agatha
== com,dra 2010 3 Intouchables
Quelle actrice joue Yvonne dans « Intouchables » (2011) ? | Anne Le Ny | Audrey Fleurot | Margot Robbie | Louane | Jamie Lee Curtis
Quel rôle joue Anne Le Ny dans « Intouchables » (2011) ? | Yvonne | Magalie | Naomi | Paula | Mia
== act 2010 1 John Wick
Quel acteur joue John Wick dans « John Wick » (2014) ? | Keanu Reeves | Michael Nyqvist | Ian McShane | Colin Firth | Christoph Waltz // Aussi dans « Point Break » (1991).
Quel film réunit Keanu Reeves et Michael Nyqvist ? | John Wick | World War Z | Avengers | Inception | Black Panther // Sorti en 2014.
{Chien}{Voiture}Quel acteur se venge pour ces deux pertes dans ce film de 2014 ? | Keanu Reeves | Liam Neeson | Jason Statham | Denzel Washington | Ryan Gosling // « John Wick ».
== act 2010 2 John Wick
Quel acteur joue Viggo Tarasov dans « John Wick » (2014) ? | Michael Nyqvist | Keanu Reeves | Ian McShane | Omar Sy | Javier Bardem
Quel rôle joue Michael Nyqvist dans « John Wick » (2014) ? | Viggo Tarasov | Winston | Marcus | Steve Trevor | Dom Cobb
Dans quel film Michael Nyqvist joue-t-il Viggo Tarasov ? | John Wick | Drive | Skyfall | Jurassic World | Expendables : Unité spéciale // Sorti en 2014.
Quel acteur joue Winston dans « John Wick » (2014) ? | Ian McShane | Keanu Reeves | Michael Nyqvist | Tom Hardy | Joseph Gordon-Levitt
Quel rôle joue Ian McShane dans « John Wick » (2014) ? | Winston | Viggo Tarasov | Marcus | Barney Ross | Dylan Rhodes
Quel acteur joue Marcus dans « John Wick » (2014) ? | Willem Dafoe | Keanu Reeves | Michael Nyqvist | Chris Pratt | Jesse Eisenberg // Aussi dans « Platoon » (1986).
Quel rôle joue Willem Dafoe dans « John Wick » (2014) ? | Marcus | Viggo Tarasov | Winston | Owen Grady | T'Challa
== dra,pol 2010 1 Joker
Quel acteur joue Arthur Fleck dans « Joker » (2019) ? | Joaquin Phoenix | Robert De Niro | Ben Affleck | Matthew McConaughey | Hugh Jackman // Aussi dans « Napoléon » (2023).
Quel rôle joue Joaquin Phoenix dans « Joker » (2019) ? | Arthur Fleck | Murray Franklin | Jordan Belfort | Keller Dover | Nick Dunne
Dans quel film Joaquin Phoenix joue-t-il Arthur Fleck ? | Joker | Gladiator | Napoléon | Gone Girl | Prisoners // Sorti en 2019.
Quel acteur joue Murray Franklin dans « Joker » (2019) ? | Robert De Niro | Joaquin Phoenix | Ben Affleck | Matthew McConaughey | Matt Damon // Aussi dans « Taxi Driver » (1976).
Quel rôle joue Robert De Niro dans « Joker » (2019) ? | Murray Franklin | Arthur Fleck | Nick Dunne | L'inspecteur Loki | Mark Hanna
Dans quel film Robert De Niro joue-t-il Murray Franklin ? | Joker | Taxi Driver | Voyage au bout de l'enfer | Le Loup de Wall Street | Gone Girl // Sorti en 2019.
Quel film réunit Joaquin Phoenix et Robert De Niro ? | Joker | Le Loup de Wall Street | Gone Girl | Prisoners | Insaisissables // Sorti en 2019.
== pol 2010 1 Joker
{Clown}{Échelle}Quel acteur danse dans un escalier dans ce film de 2019 ? | Joaquin Phoenix | Jared Leto | Heath Ledger | Barry Keoghan | Robert De Niro // « Joker » lui a valu l'Oscar.
== dra,pol 2010 2 Joker
Quelle actrice joue Sophie Dumond dans « Joker » (2019) ? | Zazie Beetz | Frances Conroy | Margot Robbie | Amy Adams | Michelle Williams
Quel rôle joue Zazie Beetz dans « Joker » (2019) ? | Sophie Dumond | Penny Fleck | Amy Dunne | Irene | La reine Elizabeth
== dra,pol 2010 3 Joker
Quelle actrice joue Penny Fleck dans « Joker » (2019) ? | Frances Conroy | Zazie Beetz | Ana de Armas | Sally Hawkins | Bérénice Bejo
Quel rôle joue Frances Conroy dans « Joker » (2019) ? | Penny Fleck | Sophie Dumond | Naomi | Jacqueline Michel | Ryan Stone
== ave,com,fan 2010 1 Jumanji : Bienvenue dans la jungle
Quel acteur joue Smolder Bravestone dans « Jumanji : Bienvenue dans la jungle » (2017) ? | Dwayne Johnson | Kevin Hart | Jack Black | Will Smith | Sam Riley // Aussi dans « Jungle Cruise » (2021).
Quel rôle joue Dwayne Johnson dans « Jumanji : Bienvenue dans la jungle » (2017) ? | Smolder Bravestone | Mouse Finbar | Shelly Oberon | Le Génie | Voldemort
Dans quel film Dwayne Johnson joue-t-il Smolder Bravestone ? | Jumanji : Bienvenue dans la jungle | Jungle Cruise | Aladdin | Sur la piste du Marsupilami | The Grand Budapest Hotel // Sorti en 2017.
Quelle actrice joue Ruby Roundhouse dans « Jumanji : Bienvenue dans la jungle » (2017) ? | Karen Gillan | Naomi Scott | Mia Wasikowska | Saoirse Ronan | Angelina Jolie // Aussi dans « Les Gardiens de la Galaxie » (2014).
Quel rôle joue Karen Gillan dans « Jumanji : Bienvenue dans la jungle » (2017) ? | Ruby Roundhouse | Jasmine | La Reine rouge | Aurore | Madame D.
Dans quel film Karen Gillan joue-t-elle Ruby Roundhouse ? | Jumanji : Bienvenue dans la jungle | Les Gardiens de la Galaxie | Aladdin | Wonder Woman | Les Animaux fantastiques // Sorti en 2017.
Quel film réunit Dwayne Johnson et Karen Gillan ? | Jumanji : Bienvenue dans la jungle | Aladdin | Les Animaux fantastiques | Les Aventures extraordinaires d'Adèle Blanc-Sec | Alice au pays des merveilles // Sorti en 2017.
== ave,com 2010 2 Jumanji : Bienvenue dans la jungle
Quelle actrice joue à la fois dans « Jumanji : Bienvenue dans la jungle » et dans « Les Gardiens de la Galaxie » ? | Karen Gillan | Zoe Saldana | Naomi Scott | Helena Bonham Carter | Louise Bourgoin
== ave,com,fan 2010 2 Jumanji : Bienvenue dans la jungle
Quel acteur joue Mouse Finbar dans « Jumanji : Bienvenue dans la jungle » (2017) ? | Kevin Hart | Dwayne Johnson | Jack Black | Mena Massoud | Johnny Depp
Quel rôle joue Kevin Hart dans « Jumanji : Bienvenue dans la jungle » (2017) ? | Mouse Finbar | Smolder Bravestone | Shelly Oberon | Le Génie | Severus Rogue
Quel acteur joue Shelly Oberon dans « Jumanji : Bienvenue dans la jungle » (2017) ? | Jack Black | Dwayne Johnson | Kevin Hart | Mena Massoud | Martin Freeman // Aussi dans « King Kong » (2005).
Quel rôle joue Jack Black dans « Jumanji : Bienvenue dans la jungle » (2017) ? | Shelly Oberon | Smolder Bravestone | Mouse Finbar | Jafar | Dan Geraldo
== ave,com,fan 2010 3 Jumanji : Bienvenue dans la jungle
Quel acteur joue Seaplane dans « Jumanji : Bienvenue dans la jungle » (2017) ? | Nick Jonas | Dwayne Johnson | Kevin Hart | Will Smith | Jamel Debbouze
== sf,ave 2010 1 Jurassic World
Quel acteur joue à la fois dans « Jurassic World » et dans « Les Gardiens de la Galaxie » ? | Chris Pratt | Omar Sy | Dave Bautista | Josh Hutcherson | Tye Sheridan
== sf,ave,act 2010 1 Jurassic World
Quel acteur joue Owen Grady dans « Jurassic World » (2015) ? | Chris Pratt | Omar Sy | Josh Hutcherson | Adam Driver | Jamie Foxx // Aussi dans « Les Gardiens de la Galaxie » (2014).
Quel rôle joue Chris Pratt dans « Jurassic World » (2015) ? | Owen Grady | Barry | Peeta Mellark | Gerry Lane | Star-Lord
Dans quel film Chris Pratt joue-t-il Owen Grady ? | Jurassic World | Les Gardiens de la Galaxie | Hunger Games | Avengers | Black Panther // Sorti en 2015.
Quel film réunit Chris Pratt et Bryce Dallas Howard ? | Jurassic World | Hunger Games | Edge of Tomorrow | Interstellar | Avengers // Sorti en 2015.
== sf 2010 2 Jurassic World
Quel acteur français joue le dresseur de raptors Barry dans « Jurassic World » ? | Omar Sy | Jean Reno | Vincent Cassel | Tahar Rahim | Jean Dujardin
== sf,ave,act 2010 2 Jurassic World
Quelle actrice joue Claire Dearing dans « Jurassic World » (2015) ? | Bryce Dallas Howard | Jennifer Lawrence | Connie Nielsen | Emily Blunt | Daisy Ridley
Quel rôle joue Bryce Dallas Howard dans « Jurassic World » (2015) ? | Claire Dearing | Katniss Everdeen | Gamora | La reine Hippolyte | Furiosa
Dans quel film Bryce Dallas Howard joue-t-elle Claire Dearing ? | Jurassic World | Hunger Games | Wonder Woman | Django Unchained | Star Wars : Le Réveil de la Force // Sorti en 2015.
Quel acteur joue Barry dans « Jurassic World » (2015) ? | Omar Sy | Chris Pratt | Josh Hutcherson | Matt Damon | Tom Cruise // Aussi dans « Intouchables » (2011).
Quel rôle joue Omar Sy dans « Jurassic World » (2015) ? | Barry | Owen Grady | Peeta Mellark | Star-Lord | Mark Watney
== act,com 2010 1 Kingsman : Services secrets
Quel acteur joue Harry Hart dans « Kingsman : Services secrets » (2015) ? | Colin Firth | Taron Egerton | Samuel L. Jackson | Ryan Reynolds | Ryan Gosling // Aussi dans « Le Discours d'un roi » (2011).
Quel rôle joue Colin Firth dans « Kingsman : Services secrets » (2015) ? | Harry Hart | Eggsy | Richmond Valentine | Ajax | Killmonger
Dans quel film Colin Firth joue-t-il Harry Hart ? | Kingsman : Services secrets | Le Journal de Bridget Jones | Le Discours d'un roi | Deadpool | Le Loup de Wall Street // Sorti en 2015.
Quel film réunit Colin Firth et Taron Egerton ? | Kingsman : Services secrets | Deadpool | Le Loup de Wall Street | Hippocrate | Edge of Tomorrow // Sorti en 2015.
== act 2010 2 Kingsman : Services secrets
Quel acteur joue à la fois dans « Kingsman : Services secrets » et dans « Django Unchained » ? | Samuel L. Jackson | Christoph Waltz | Taron Egerton | Liam Hemsworth | Chris Pratt
== act,com 2010 2 Kingsman : Services secrets
Quel acteur joue Eggsy dans « Kingsman : Services secrets » (2015) ? | Taron Egerton | Colin Firth | Samuel L. Jackson | Ryan Reynolds | Josh Hutcherson
Quel rôle joue Taron Egerton dans « Kingsman : Services secrets » (2015) ? | Eggsy | Harry Hart | Richmond Valentine | Ajax | William Cage
Dans quel film Taron Egerton joue-t-il Eggsy ? | Kingsman : Services secrets | Deadpool | Lucy | Inception | Sur la piste du Marsupilami // Sorti en 2015.
Quel acteur joue Richmond Valentine dans « Kingsman : Services secrets » (2015) ? | Samuel L. Jackson | Colin Firth | Taron Egerton | Ryan Reynolds | Woody Harrelson // Aussi dans « Une journée en enfer » (1995).
Quel rôle joue Samuel L. Jackson dans « Kingsman : Services secrets » (2015) ? | Richmond Valentine | Harry Hart | Eggsy | Ajax | Nux
Quel acteur joue Merlin dans « Kingsman : Services secrets » (2015) ? | Mark Strong | Colin Firth | Taron Egerton | Ed Skrein | François Damiens // Aussi dans « Sherlock Holmes » (2009).
Quel rôle joue Mark Strong dans « Kingsman : Services secrets » (2015) ? | Merlin | Harry Hart | Eggsy | Tony Lip | Benjamin
== act,com 2010 3 Kingsman : Services secrets
Quelle actrice joue Gazelle dans « Kingsman : Services secrets » (2015) ? | Sofia Boutella | Ana de Armas | Margot Robbie | Kristen Wiig | Naomi Scott
== ave,dra 2010 2 L'Odyssée de Pi
Quel acteur joue Pi dans « L'Odyssée de Pi » (2012) ? | Suraj Sharma | Irrfan Khan | Gérard Depardieu | Matthew McConaughey | Tom Hardy
Quel rôle joue Suraj Sharma dans « L'Odyssée de Pi » (2012) ? | Pi | Pi adulte | Le cuisinier | Calvin Candie | John Fitzgerald
Dans quel film Suraj Sharma joue-t-il Pi ? | L'Odyssée de Pi | The Revenant | Interstellar | Django Unchained | Belle et Sébastien // Sorti en 2012.
Quel film réunit Suraj Sharma et Irrfan Khan ? | L'Odyssée de Pi | Django Unchained | Belle et Sébastien | Interstellar | The Revenant // Sorti en 2012.
{Tigre}{Voilier}Quel acteur français fait une apparition en cuisinier dans ce film ? | Gérard Depardieu | Jean Reno | Daniel Auteuil | Omar Sy | Vincent Cassel // « L'Odyssée de Pi ».
== ave,dra 2010 3 L'Odyssée de Pi
Quel acteur joue Pi adulte dans « L'Odyssée de Pi » (2012) ? | Irrfan Khan | Suraj Sharma | Gérard Depardieu | Matthew McConaughey | Tom Hardy
Quel rôle joue Irrfan Khan dans « L'Odyssée de Pi » (2012) ? | Pi adulte | Pi | Le cuisinier | King Schultz | Hugh Glass
Dans quel film Irrfan Khan joue-t-il Pi adulte ? | L'Odyssée de Pi | Interstellar | The Revenant | Belle et Sébastien | Django Unchained // Sorti en 2012.
Quel acteur joue le cuisinier dans « L'Odyssée de Pi » (2012) ? | Gérard Depardieu | Suraj Sharma | Irrfan Khan | Félix Bossuet | Leonardo DiCaprio // Aussi dans « Cyrano de Bergerac » (1990).
Quel rôle joue Gérard Depardieu dans « L'Odyssée de Pi » (2012) ? | Le cuisinier | Pi | Pi adulte | Calvin Candie | Hugh Glass
== fan 2010 1 La Belle et la Bête
Quelle actrice joue Belle dans « La Belle et la Bête » (2017) ? | Emma Watson | Elle Fanning | Gal Gadot | Naomi Scott | Mia Wasikowska // Aussi dans « Harry Potter à l'école des sorciers » (2001).
Quel film réunit Emma Watson et Dan Stevens ? | La Belle et la Bête | Alice au pays des merveilles | Les Animaux fantastiques | Jumanji : Bienvenue dans la jungle | Les Aventures extraordinaires d'Adèle Blanc-Sec // Sorti en 2017.
{Rose}{Tasse}Quelle actrice joue la jeune fille du château en 2017 ? | Emma Watson | Emma Stone | Lily James | Elle Fanning | Anne Hathaway // « La Belle et la Bête ».
== fan 2010 2 La Belle et la Bête
Quel acteur joue la Bête dans « La Belle et la Bête » (2017) ? | Dan Stevens | Luke Evans | Josh Gad | Sharlto Copley | Doug Jones
Quel acteur joue Gaston dans « La Belle et la Bête » (2017) ? | Luke Evans | Dan Stevens | Josh Gad | Chris Pine | Johnny Depp
Quel rôle joue Luke Evans dans « La Belle et la Bête » (2017) ? | Gaston | LeFou | Maurice | Grippe-Sou | Dieuleveult
== fan 2010 3 La Belle et la Bête
Quel acteur joue LeFou dans « La Belle et la Bête » (2017) ? | Josh Gad | Dan Stevens | Luke Evans | Daniel Radcliffe | Gilles Lellouche
Quel rôle joue Josh Gad dans « La Belle et la Bête » (2017) ? | LeFou | Gaston | Maurice | Dieuleveult | Strickland
Quel acteur joue Maurice dans « La Belle et la Bête » (2017) ? | Kevin Kline | Dan Stevens | Luke Evans | Dan Fogler | Martin Freeman
== hor 2010 2 La Dame en noir
Quel acteur joue Arthur Kipps dans « La Dame en noir » (2012) ? | Daniel Radcliffe | Ciarán Hinds | Bill Skarsgård | Patrick Wilson | John Krasinski // Aussi dans « Harry Potter à l'école des sorciers » (2001).
Quel rôle joue Daniel Radcliffe dans « La Dame en noir » (2012) ? | Arthur Kipps | Sam Daily | Chris Washington | Thomas Leroy | Bill
Dans quel film Daniel Radcliffe joue-t-il Arthur Kipps ? | La Dame en noir | Harry Potter et la Coupe de feu | Harry Potter et les Reliques de la Mort : 2e partie | World War Z | Ça // Sorti en 2012.
Quel film réunit Daniel Radcliffe et Ciarán Hinds ? | La Dame en noir | Split | Sans un bruit | Conjuring : Les Dossiers Warren | Insidious // Sorti en 2012.
== hor 2010 3 La Dame en noir
Quel acteur joue Sam Daily dans « La Dame en noir » (2012) ? | Ciarán Hinds | Daniel Radcliffe | Jack Reynor | Brad Pitt | John Krasinski
Quel rôle joue Ciarán Hinds dans « La Dame en noir » (2012) ? | Sam Daily | Arthur Kipps | Peter Graham | Chris Washington | Kevin Wendell Crumb
Dans quel film Ciarán Hinds joue-t-il Sam Daily ? | La Dame en noir | Get Out | Split | World War Z | Black Swan // Sorti en 2012.
== com 2010 1 La Famille Bélier
Quelle chanteuse révélée par « The Voice » joue dans « La Famille Bélier » ? | Louane | Jenifer | Zaz | Angèle | Pomme
== com,dra 2010 1 La Famille Bélier
Quelle actrice joue Paula dans « La Famille Bélier » (2014) ? | Louane | Karin Viard | Audrey Fleurot | Margot Robbie | Emma Stone
Quel rôle joue Louane dans « La Famille Bélier » (2014) ? | Paula | Gigi | Magalie | Pussycat | Peppy Miller
Dans quel film Louane joue-t-elle Paula ? | La Famille Bélier | Green Book | Intouchables | The Artist | Hippocrate // Sorti en 2014.
Quel film réunit Louane et Karin Viard ? | La Famille Bélier | Green Book | Once Upon a Time... in Hollywood | The Artist | Le Loup de Wall Street // Sorti en 2014.
== com,dra 2010 2 La Famille Bélier
Quelle actrice joue Gigi dans « La Famille Bélier » (2014) ? | Karin Viard | Louane | Margot Robbie | Emma Stone | Audrey Fleurot
Quel rôle joue Karin Viard dans « La Famille Bélier » (2014) ? | Gigi | Paula | Naomi | Yvonne | Mia
Dans quel film Karin Viard joue-t-elle Gigi ? | La Famille Bélier | Green Book | Le Loup de Wall Street | Intouchables | Hippocrate // Sorti en 2014.
Quel acteur joue Rodolphe dans « La Famille Bélier » (2014) ? | François Damiens | Éric Elmosnino | Ryan Gosling | Omar Sy | Jean Dujardin
Quel rôle joue François Damiens dans « La Famille Bélier » (2014) ? | Rodolphe | M. Thomasson | Rick Dalton | Tony Lip | Mark Hanna
== com,dra 2010 3 La Famille Bélier
Quel acteur joue M. Thomasson dans « La Famille Bélier » (2014) ? | Éric Elmosnino | François Damiens | John Legend | Jean Dujardin | Leonardo DiCaprio
Quel rôle joue Éric Elmosnino dans « La Famille Bélier » (2014) ? | M. Thomasson | Rodolphe | Benjamin | Mark Hanna | Sebastian
== fan,dra 2010 2 La Forme de l'eau
Quelle actrice joue Elisa dans « La Forme de l'eau » (2017) ? | Sally Hawkins | Octavia Spencer | Helena Bonham Carter | Zazie Beetz | Robin Wright
Quel rôle joue Sally Hawkins dans « La Forme de l'eau » (2017) ? | Elisa | Zelda | Mary Austin | Antiope | Beverly
Dans quel film Sally Hawkins joue-t-elle Elisa ? | La Forme de l'eau | Wonder Woman | A Star Is Born | Jumanji : Bienvenue dans la jungle | The Revenant // Sorti en 2017.
Quel acteur joue l'homme amphibie dans « La Forme de l'eau » (2017) ? | Doug Jones | Michael Shannon | Armie Hammer | Vincent Cassel | Ben Affleck // Aussi dans « Le Labyrinthe de Pan » (2006).
Quel rôle joue Doug Jones dans « La Forme de l'eau » (2017) ? | L'homme amphibie | Strickland | Driss | Andrew | Pierre Bergé
Dans quel film Doug Jones joue-t-il l'homme amphibie ? | La Forme de l'eau | Le Labyrinthe de Pan | Gravity | Once Upon a Time... in Hollywood | L'Odyssée de Pi // Sorti en 2017.
Quel film réunit Sally Hawkins et Doug Jones ? | La Forme de l'eau | Les Aventures extraordinaires d'Adèle Blanc-Sec | The Revenant | Alice au pays des merveilles | Ça // Sorti en 2017.
== fan,dra 2010 3 La Forme de l'eau
Quel acteur joue Strickland dans « La Forme de l'eau » (2017) ? | Michael Shannon | Doug Jones | Colin Firth | Ben Affleck | Jamie Foxx
Quel rôle joue Michael Shannon dans « La Forme de l'eau » (2017) ? | Strickland | L'homme amphibie | Bobby Maine | Bilbon Sacquet | Tony Lip
Quelle actrice joue Zelda dans « La Forme de l'eau » (2017) ? | Octavia Spencer | Sally Hawkins | Sandra Bullock | Lucy Boynton | Helena Bonham Carter
Quel rôle joue Octavia Spencer dans « La Forme de l'eau » (2017) ? | Zelda | Elisa | Ally | Yvonne | Victoire Doutreleau
== pol 2010 1 La French
Quel acteur joue le juge Pierre Michel dans « La French » (2014) ? | Jean Dujardin | Gilles Lellouche | Joaquin Phoenix | Stellan Skarsgård | Ben Kingsley // Aussi dans « Novembre » (2022).
Quel rôle joue Jean Dujardin dans « La French » (2014) ? | Le juge Pierre Michel | Gaëtan Zampa | Henrik Vanger | Benoit Blanc | Teddy Daniels
Dans quel film Jean Dujardin joue-t-il le juge Pierre Michel ? | La French | Brice de Nice | OSS 117 : Le Caire, nid d'espions | Drive | Joker // Sorti en 2014.
Quel acteur joue Gaëtan Zampa dans « La French » (2014) ? | Gilles Lellouche | Jean Dujardin | Ryan Gosling | Jonah Hill | Woody Harrelson // Aussi dans « BAC Nord » (2021).
Quel rôle joue Gilles Lellouche dans « La French » (2014) ? | Gaëtan Zampa | Le juge Pierre Michel | J. Daniel Atlas | Shannon | Jordan Belfort
Dans quel film Gilles Lellouche joue-t-il Gaëtan Zampa ? | La French | Astérix et Obélix : L'Empire du Milieu | BAC Nord | Joker | Le Crime de l'Orient-Express // Sorti en 2014.
Quel film réunit Jean Dujardin et Gilles Lellouche ? | La French | Joker | Millénium : Les hommes qui n'aimaient pas les femmes | Drive | Shutter Island // Sorti en 2014.
== pol 2010 2 La French
Quelle actrice joue Jacqueline Michel dans « La French » (2014) ? | Céline Sallette | Ana de Armas | Michelle Pfeiffer | Sylvia Hoeks | Michelle Williams
Quel rôle joue Céline Sallette dans « La French » (2014) ? | Jacqueline Michel | Dolores | Henley Reeves | Amy Dunne | Luv
== com,dra 2010 1 La La Land
Quel acteur joue Sebastian dans « La La Land » (2017) ? | Ryan Gosling | John Legend | Omar Sy | Éric Elmosnino | Jean Dujardin // Aussi dans « The Fall Guy » (2024).
Quel rôle joue Ryan Gosling dans « La La Land » (2017) ? | Sebastian | Keith | George Valentin | Benjamin | Driss
Dans quel film Ryan Gosling joue-t-il Sebastian ? | La La Land | The Fall Guy | Barbie | Hippocrate | Intouchables // Sorti en 2017.
Quelle actrice joue Mia dans « La La Land » (2017) ? | Emma Stone | Bérénice Bejo | Karin Viard | Margot Robbie | Sofia Boutella // Aussi dans « Pauvres créatures » (2023).
Quel rôle joue Emma Stone dans « La La Land » (2017) ? | Mia | Paula | Sharon Tate | Peppy Miller | Sophie Dumond
Dans quel film Emma Stone joue-t-elle Mia ? | La La Land | Bienvenue à Zombieland | Pauvres créatures | Intouchables | La Famille Bélier // Sorti en 2017.
Quel film réunit Ryan Gosling et Emma Stone ? | La La Land | The Artist | Once Upon a Time... in Hollywood | Green Book | Intouchables // Sorti en 2017.
== com,dra 2010 2 La La Land
Quel acteur joue Keith dans « La La Land » (2017) ? | John Legend | Ryan Gosling | Leonardo DiCaprio | Brad Pitt | Reda Kateb
Quel rôle joue John Legend dans « La La Land » (2017) ? | Keith | Sebastian | George Valentin | M. Thomasson | Tony Lip
== pol 2010 1 Le Crime de l'Orient-Express
Quel acteur joue Hercule Poirot dans « Le Crime de l'Orient-Express » (2017) ? | Kenneth Branagh | Johnny Depp | Jesse Eisenberg | Jean Dujardin | Leonardo DiCaprio // Aussi dans « Tenet » (2020).
Quel rôle joue Kenneth Branagh dans « Le Crime de l'Orient-Express » (2017) ? | Hercule Poirot | Samuel Ratchett | Teddy Daniels | Mikael Blomkvist | Harlan Thrombey
Dans quel film Kenneth Branagh joue-t-il Hercule Poirot ? | Le Crime de l'Orient-Express | Tenet | Millénium : Les hommes qui n'aimaient pas les femmes | Le Loup de Wall Street | Blade Runner 2049 // Sorti en 2017.
Quel acteur joue Samuel Ratchett dans « Le Crime de l'Orient-Express » (2017) ? | Johnny Depp | Kenneth Branagh | Neil Patrick Harris | Daniel Craig | Joaquin Phoenix // Aussi dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003).
Quel rôle joue Johnny Depp dans « Le Crime de l'Orient-Express » (2017) ? | Samuel Ratchett | Hercule Poirot | Teddy Daniels | Benoit Blanc | L'agent K
Dans quel film Johnny Depp joue-t-il Samuel Ratchett ? | Le Crime de l'Orient-Express | Les Griffes de la nuit | Sleepy Hollow | La French | Blade Runner 2049 // Sorti en 2017.
Quel film réunit Kenneth Branagh et Johnny Depp ? | Le Crime de l'Orient-Express | Prisoners | Insaisissables | Gone Girl | Le Loup de Wall Street // Sorti en 2017.
== pol 2010 2 Le Crime de l'Orient-Express
Quelle actrice joue Caroline Hubbard dans « Le Crime de l'Orient-Express » (2017) ? | Michelle Pfeiffer | Daisy Ridley | Margot Robbie | Rooney Mara | Rosamund Pike // Aussi dans « Les Sorcières d'Eastwick » (1987).
Quel rôle joue Michelle Pfeiffer dans « Le Crime de l'Orient-Express » (2017) ? | Caroline Hubbard | Mary Debenham | Jacqueline Michel | Naomi | Amy Dunne
Quelle actrice joue Mary Debenham dans « Le Crime de l'Orient-Express » (2017) ? | Daisy Ridley | Michelle Pfeiffer | Sylvia Hoeks | Michelle Williams | Rooney Mara // Aussi dans « Star Wars : Le Réveil de la Force » (2015).
Quel rôle joue Daisy Ridley dans « Le Crime de l'Orient-Express » (2017) ? | Mary Debenham | Caroline Hubbard | Sophie Dumond | Dolores | Joi
== dra 2010 1 Le Discours d'un roi
Quel acteur joue le roi George VI dans « Le Discours d'un roi » (2011) ? | Colin Firth | Geoffrey Rush | François Damiens | Bradley Cooper | Jake Gyllenhaal // Aussi dans « Le Journal de Bridget Jones » (2001).
Quel rôle joue Colin Firth dans « Le Discours d'un roi » (2011) ? | Le roi George VI | Lionel Logue | L'homme amphibie | Pierre Bergé | Nick Dunne
Dans quel film Colin Firth joue-t-il le roi George VI ? | Le Discours d'un roi | Kingsman : Services secrets | Le Journal de Bridget Jones | The Artist | Black Swan // Sorti en 2011.
Quel acteur joue Lionel Logue dans « Le Discours d'un roi » (2011) ? | Geoffrey Rush | Colin Firth | Bradley Cooper | George Clooney | Jean Dujardin // Aussi dans « Pirates des Caraïbes : La Malédiction du Black Pearl » (2003).
Quel rôle joue Geoffrey Rush dans « Le Discours d'un roi » (2011) ? | Lionel Logue | Le roi George VI | Benjamin | Andrew | Eduardo Saverin
Dans quel film Geoffrey Rush joue-t-il Lionel Logue ? | Le Discours d'un roi | Pirates des Caraïbes : La Malédiction du Black Pearl | The Revenant | Yves Saint Laurent | La La Land // Sorti en 2011.
Quel film réunit Colin Firth et Geoffrey Rush ? | Le Discours d'un roi | La La Land | Whiplash | L'Odyssée de Pi | La Famille Bélier // Sorti en 2011.
== dra 2010 2 Le Discours d'un roi
Quelle actrice joue la reine Elizabeth dans « Le Discours d'un roi » (2011) ? | Helena Bonham Carter | Charlotte Le Bon | Margaux Châtelier | Mila Kunis | Sally Hawkins // Aussi dans « Alice au pays des merveilles » (2010).
Quel rôle joue Helena Bonham Carter dans « Le Discours d'un roi » (2011) ? | La reine Elizabeth | Naomi | Amy Dunne | Murphy adulte | Angélina
== fan,ave 2010 1 Le Hobbit : Un voyage inattendu
Quel acteur joue Bilbon Sacquet dans « Le Hobbit : Un voyage inattendu » (2012) ? | Martin Freeman | Ian McKellen | Richard Armitage | Johnny Depp | Sharlto Copley
Quel rôle joue Martin Freeman dans « Le Hobbit : Un voyage inattendu » (2012) ? | Bilbon Sacquet | Gandalf | Thorin | Voldemort | Steve Trevor
Dans quel film Martin Freeman joue-t-il Bilbon Sacquet ? | Le Hobbit : Un voyage inattendu | Les Animaux fantastiques | Harry Potter et les Reliques de la Mort : 2e partie | Wonder Woman | Aladdin // Sorti en 2012.
Quel acteur joue Gandalf dans « Le Hobbit : Un voyage inattendu » (2012) ? | Ian McKellen | Martin Freeman | Richard Armitage | Dwayne Johnson | Johnny Depp // Aussi dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001).
Quel rôle joue Ian McKellen dans « Le Hobbit : Un voyage inattendu » (2012) ? | Gandalf | Bilbon Sacquet | Thorin | Steve Trevor | Norbert Dragonneau
Dans quel film Ian McKellen joue-t-il Gandalf ? | Le Hobbit : Un voyage inattendu | X-Men | Da Vinci Code | Alice au pays des merveilles | Wonder Woman // Sorti en 2012.
Quel film réunit Martin Freeman et Ian McKellen ? | Le Hobbit : Un voyage inattendu | Les Aventures extraordinaires d'Adèle Blanc-Sec | Maléfique | Jumanji : Bienvenue dans la jungle | Harry Potter et les Reliques de la Mort : 2e partie // Sorti en 2012.
== fan,ave 2010 2 Le Hobbit : Un voyage inattendu
Quel acteur joue Thorin dans « Le Hobbit : Un voyage inattendu » (2012) ? | Richard Armitage | Martin Freeman | Ian McKellen | Chris Pine | Ralph Fiennes
Quel rôle joue Richard Armitage dans « Le Hobbit : Un voyage inattendu » (2012) ? | Thorin | Bilbon Sacquet | Gandalf | Jafar | Stéphane
== fan,ave 2010 3 Le Hobbit : Un voyage inattendu
Quel acteur joue Gollum dans « Le Hobbit : Un voyage inattendu » (2012) ? | Andy Serkis | Martin Freeman | Ian McKellen | Mathieu Amalric | Dwayne Johnson
Quel rôle joue Andy Serkis dans « Le Hobbit : Un voyage inattendu » (2012) ? | Gollum | Bilbon Sacquet | Gandalf | Mouse Finbar | Steve Trevor
== com,dra,pol 2010 1 Le Loup de Wall Street
Quel acteur joue Jordan Belfort dans « Le Loup de Wall Street » (2013) ? | Leonardo DiCaprio | Jonah Hill | Matthew McConaughey | John Goodman | Ben Affleck // Aussi dans « Titanic » (1997).
Quel rôle joue Leonardo DiCaprio dans « Le Loup de Wall Street » (2013) ? | Jordan Belfort | Donnie Azoff | Mark Hanna | Alex Jones | Nick Dunne
Dans quel film Leonardo DiCaprio joue-t-il Jordan Belfort ? | Le Loup de Wall Street | Titanic | Killers of the Flower Moon | Prisoners | Hippocrate // Sorti en 2013.
Quelle actrice joue Naomi dans « Le Loup de Wall Street » (2013) ? | Margot Robbie | Frances Conroy | Emma Stone | Rosamund Pike | Ana de Armas // Aussi dans « Once Upon a Time... in Hollywood » (2019).
Quel rôle joue Margot Robbie dans « Le Loup de Wall Street » (2013) ? | Naomi | Sharon Tate | Amy Dunne | Yvonne | Peppy Miller
Dans quel film Margot Robbie joue-t-elle Naomi ? | Le Loup de Wall Street | Barbie | Once Upon a Time... in Hollywood | Gone Girl | La La Land // Sorti en 2013.
Quel film réunit Leonardo DiCaprio et Margot Robbie ? | Le Loup de Wall Street | La Famille Bélier | Prisoners | La La Land | À couteaux tirés // Sorti en 2013.
== com,dra,pol 2010 2 Le Loup de Wall Street
Quel acteur joue Donnie Azoff dans « Le Loup de Wall Street » (2013) ? | Jonah Hill | Leonardo DiCaprio | Matthew McConaughey | Viggo Mortensen | Ben Affleck // Aussi dans « Don't Look Up : Déni cosmique » (2021).
Quel rôle joue Jonah Hill dans « Le Loup de Wall Street » (2013) ? | Donnie Azoff | Jordan Belfort | Mark Hanna | George Valentin | Don Shirley
Quel acteur joue Mark Hanna dans « Le Loup de Wall Street » (2013) ? | Matthew McConaughey | Leonardo DiCaprio | Jonah Hill | John Goodman | Paul Dano // Aussi dans « Interstellar » (2014).
Quel rôle joue Matthew McConaughey dans « Le Loup de Wall Street » (2013) ? | Mark Hanna | Jordan Belfort | Donnie Azoff | Sebastian | Driss
== com,dra 2010 3 Le Loup de Wall Street
Quel acteur joue à la fois dans « Le Loup de Wall Street » et dans « The Artist » ? | Jean Dujardin | John Goodman | Jonah Hill | Ryan Gosling | Mahershala Ali
== pol 2010 3 Le Loup de Wall Street
Quel acteur joue à la fois dans « Le Loup de Wall Street » et dans « La French » ? | Jean Dujardin | Gilles Lellouche | Matthew McConaughey | Mahershala Ali | Hugh Jackman
== com 2010 1 Le Prénom
Quel acteur joue Vincent dans « Le Prénom » (2012) ? | Patrick Bruel | Charles Berling | Guillaume de Tonquédec | Ryan Reynolds | Jean-Pierre Bacri
Quel rôle joue Patrick Bruel dans « Le Prénom » (2012) ? | Vincent | Pierre | Claude | M. Gustave | Sebastian
Dans quel film Patrick Bruel joue-t-il Vincent ? | Le Prénom | Kingsman : Services secrets | Les Gardiens de la Galaxie | Mes meilleures amies | Deadpool // Sorti en 2012.
Quel film réunit Patrick Bruel et Valérie Benguigui ? | Le Prénom | Sur la piste du Marsupilami | Qu'est-ce qu'on a fait au Bon Dieu ? | Deadpool | Le Sens de la fête // Sorti en 2012.
== com 2010 2 Le Prénom
Quelle actrice joue Élisabeth dans « Le Prénom » (2012) ? | Valérie Benguigui | Judith El Zein | Emma Stone | Eye Haïdara | Margot Robbie
Quel rôle joue Valérie Benguigui dans « Le Prénom » (2012) ? | Élisabeth | Anna | Gazelle | Agatha | Marta Cabrera
Dans quel film Valérie Benguigui joue-t-elle Élisabeth ? | Le Prénom | The Grand Budapest Hotel | Green Book | Les Gardiens de la Galaxie | Jumanji : Bienvenue dans la jungle // Sorti en 2012.
Quel acteur joue Pierre dans « Le Prénom » (2012) ? | Charles Berling | Patrick Bruel | Guillaume de Tonquédec | Daniel Craig | Nick Jonas
Quel rôle joue Charles Berling dans « Le Prénom » (2012) ? | Pierre | Vincent | Claude | Benjamin | Jean-Jacques Saurel
== com 2010 3 Le Prénom
Quel acteur joue Claude dans « Le Prénom » (2012) ? | Guillaume de Tonquédec | Patrick Bruel | Charles Berling | Jean Dujardin | Tarek Boudali
Quel rôle joue Guillaume de Tonquédec dans « Le Prénom » (2012) ? | Claude | Vincent | Pierre | Pablito Camaron | Le Génie
Quelle actrice joue Anna dans « Le Prénom » (2012) ? | Judith El Zein | Valérie Benguigui | Audrey Fleurot | Zoe Saldana | Saoirse Ronan
== com 2010 1 Le Sens de la fête
Quel acteur joue Max dans « Le Sens de la fête » (2017) ? | Jean-Pierre Bacri | Gilles Lellouche | Jean-Paul Rouve | Ryan Gosling | Daniel Craig
Quel rôle joue Jean-Pierre Bacri dans « Le Sens de la fête » (2017) ? | Max | James | Guy | Harry Hart | Mark Hanna
Dans quel film Jean-Pierre Bacri joue-t-il Max ? | Le Sens de la fête | Mes meilleures amies | Le Prénom | Sur la piste du Marsupilami | La Famille Bélier // Sorti en 2017.
Quel acteur joue James dans « Le Sens de la fête » (2017) ? | Gilles Lellouche | Jean-Pierre Bacri | Jean-Paul Rouve | Ryan Gosling | Patrick Bruel // Aussi dans « Les Aventures extraordinaires d'Adèle Blanc-Sec » (2010).
Quel rôle joue Gilles Lellouche dans « Le Sens de la fête » (2017) ? | James | Max | Guy | Abdel | Rodolphe
Dans quel film Gilles Lellouche joue-t-il James ? | Le Sens de la fête | Astérix et Obélix : L'Empire du Milieu | BAC Nord | Qu'est-ce qu'on a fait au Bon Dieu ? | Deadpool // Sorti en 2017.
Quel film réunit Jean-Pierre Bacri et Gilles Lellouche ? | Le Sens de la fête | Sur la piste du Marsupilami | Hippocrate | Once Upon a Time... in Hollywood | Jumanji : Bienvenue dans la jungle // Sorti en 2017.
== com 2010 2 Le Sens de la fête
Quel acteur joue Guy dans « Le Sens de la fête » (2017) ? | Jean-Paul Rouve | Jean-Pierre Bacri | Gilles Lellouche | Jamel Debbouze | Leonardo DiCaprio
Quel rôle joue Jean-Paul Rouve dans « Le Sens de la fête » (2017) ? | Guy | Max | James | Charles | Rodolphe
== com 2010 3 Le Sens de la fête
Quelle actrice joue Adèle dans « Le Sens de la fête » (2017) ? | Eye Haïdara | Alice David | Kristen Wiig | Emma Stone | Margot Robbie
Quel rôle joue Eye Haïdara dans « Le Sens de la fête » (2017) ? | Adèle | Mia | Jasmine | Magalie | Pussycat
== fan,ave 2010 1 Les Animaux fantastiques
Quel acteur joue Norbert Dragonneau dans « Les Animaux fantastiques » (2016) ? | Eddie Redmayne | Dan Fogler | Colin Farrell | Gilles Lellouche | Johnny Depp
Quel rôle joue Eddie Redmayne dans « Les Animaux fantastiques » (2016) ? | Norbert Dragonneau | Jacob Kowalski | Percival Graves | L'inspecteur Caponi | Smolder Bravestone
Dans quel film Eddie Redmayne joue-t-il Norbert Dragonneau ? | Les Animaux fantastiques | Alice au pays des merveilles | Wonder Woman | Aladdin | Le Hobbit : Un voyage inattendu // Sorti en 2016.
Quel film réunit Eddie Redmayne et Katherine Waterston ? | Les Animaux fantastiques | Le Hobbit : Un voyage inattendu | Alice au pays des merveilles | Jumanji : Bienvenue dans la jungle | Harry Potter et les Reliques de la Mort : 2e partie // Sorti en 2016.
== fan,ave 2010 2 Les Animaux fantastiques
Quelle actrice joue Tina dans « Les Animaux fantastiques » (2016) ? | Katherine Waterston | Angelina Jolie | Karen Gillan | Gal Gadot | Louise Bourgoin
Quel rôle joue Katherine Waterston dans « Les Animaux fantastiques » (2016) ? | Tina | Antiope | Ruby Roundhouse | Jasmine | La Reine rouge
Dans quel film Katherine Waterston joue-t-elle Tina ? | Les Animaux fantastiques | Le Hobbit : Un voyage inattendu | Maléfique | Wonder Woman | Les Aventures extraordinaires d'Adèle Blanc-Sec // Sorti en 2016.
Quel acteur joue Jacob Kowalski dans « Les Animaux fantastiques » (2016) ? | Dan Fogler | Eddie Redmayne | Colin Farrell | Johnny Depp | Sharlto Copley
Quel rôle joue Dan Fogler dans « Les Animaux fantastiques » (2016) ? | Jacob Kowalski | Norbert Dragonneau | Percival Graves | Le Génie | Dieuleveult
Quel acteur joue Percival Graves dans « Les Animaux fantastiques » (2016) ? | Colin Farrell | Eddie Redmayne | Dan Fogler | Chris Pine | Daniel Radcliffe // Aussi dans « The Batman » (2022).
Quel rôle joue Colin Farrell dans « Les Animaux fantastiques » (2016) ? | Percival Graves | Norbert Dragonneau | Jacob Kowalski | Gandalf | L'inspecteur Caponi
== ave,fan 2010 1 Les Aventures extraordinaires d'Adèle Blanc-Sec
Quelle actrice joue Adèle Blanc-Sec dans « Les Aventures extraordinaires d'Adèle Blanc-Sec » (2010) ? | Louise Bourgoin | Connie Nielsen | Angelina Jolie | Helena Bonham Carter | Katherine Waterston
Quel acteur joue l'inspecteur Caponi dans « Les Aventures extraordinaires d'Adèle Blanc-Sec » (2010) ? | Gilles Lellouche | Mathieu Amalric | Sam Riley | Johnny Depp | Martin Freeman // Aussi dans « Le Sens de la fête » (2017).
Quel rôle joue Gilles Lellouche dans « Les Aventures extraordinaires d'Adèle Blanc-Sec » (2010) ? | L'inspecteur Caponi | Dieuleveult | Thorin | Le Génie | Voldemort
Dans quel film Gilles Lellouche joue-t-il l'inspecteur Caponi ? | Les Aventures extraordinaires d'Adèle Blanc-Sec | Astérix et Obélix : L'Empire du Milieu | Le Sens de la fête | Alice au pays des merveilles | Aladdin // Sorti en 2010.
Quel film réunit Louise Bourgoin et Gilles Lellouche ? | Les Aventures extraordinaires d'Adèle Blanc-Sec | Les Animaux fantastiques | Wonder Woman | Alice au pays des merveilles | Le Hobbit : Un voyage inattendu // Sorti en 2010.
== ave,fan 2010 2 Les Aventures extraordinaires d'Adèle Blanc-Sec
Quel acteur joue Dieuleveult dans « Les Aventures extraordinaires d'Adèle Blanc-Sec » (2010) ? | Mathieu Amalric | Gilles Lellouche | Ralph Fiennes | Will Smith | Martin Freeman
Quel rôle joue Mathieu Amalric dans « Les Aventures extraordinaires d'Adèle Blanc-Sec » (2010) ? | Dieuleveult | L'inspecteur Caponi | Jacob Kowalski | Diaval | Voldemort
== sf,ave,com 2010 1 Les Gardiens de la Galaxie
Quel acteur joue Star-Lord dans « Les Gardiens de la Galaxie » (2014) ? | Chris Pratt | Dave Bautista | Lee Pace | Ben Mendelsohn | Will Smith // Aussi dans « Jurassic World » (2015).
Quel rôle joue Chris Pratt dans « Les Gardiens de la Galaxie » (2014) ? | Star-Lord | Drax | Ronan | Kylo Ren | Wade Watts
Dans quel film Chris Pratt joue-t-il Star-Lord ? | Les Gardiens de la Galaxie | Jurassic World | Sur la piste du Marsupilami | Interstellar | Jumanji : Bienvenue dans la jungle // Sorti en 2014.
Quelle actrice joue Gamora dans « Les Gardiens de la Galaxie » (2014) ? | Zoe Saldana | Karen Gillan | Bryce Dallas Howard | Elizabeth Banks | Anne Hathaway // Aussi dans « Avatar » (2009).
Quel rôle joue Zoe Saldana dans « Les Gardiens de la Galaxie » (2014) ? | Gamora | Nebula | Ruby Roundhouse | Claire Dearing | Jasmine
Dans quel film Zoe Saldana joue-t-elle Gamora ? | Les Gardiens de la Galaxie | Avatar | The Grand Budapest Hotel | Sur la piste du Marsupilami | Jurassic World // Sorti en 2014.
Quel film réunit Chris Pratt et Zoe Saldana ? | Les Gardiens de la Galaxie | Star Wars : Le Réveil de la Force | Sur la piste du Marsupilami | Aladdin | Interstellar // Sorti en 2014.
== sf,ave,com 2010 2 Les Gardiens de la Galaxie
Quel acteur joue Drax dans « Les Gardiens de la Galaxie » (2014) ? | Dave Bautista | Chris Pratt | Lee Pace | Matt Damon | Kevin Hart // Aussi dans « Glass Onion : Une histoire à couteaux tirés » (2022).
Quel rôle joue Dave Bautista dans « Les Gardiens de la Galaxie » (2014) ? | Drax | Star-Lord | Ronan | Finn | Dan Geraldo
Quelle actrice joue Nebula dans « Les Gardiens de la Galaxie » (2014) ? | Karen Gillan | Zoe Saldana | Jennifer Lawrence | Olivia Cooke | Saoirse Ronan // Aussi dans « Jumanji : Bienvenue dans la jungle » (2017).
Quel rôle joue Karen Gillan dans « Les Gardiens de la Galaxie » (2014) ? | Nebula | Gamora | Melissa Lewis | Amelia Brand | Madame D.
== sf,ave,com 2010 3 Les Gardiens de la Galaxie
Quel acteur joue Ronan dans « Les Gardiens de la Galaxie » (2014) ? | Lee Pace | Chris Pratt | Dave Bautista | Matt Damon | Kevin Hart
== act,sf 2010 1 Lucy
Quelle actrice joue Lucy dans « Lucy » (2014) ? | Scarlett Johansson | Jennifer Lawrence | Emily Blunt | Lupita Nyong'o | Bryce Dallas Howard // Aussi dans « Avengers » (2012).
Quel acteur joue le professeur Norman dans « Lucy » (2014) ? | Morgan Freeman | Choi Min-sik | Robert Downey Jr. | Brad Pitt | Chris Pratt // Aussi dans « Robin des Bois, prince des voleurs » (1991).
Quel rôle joue Morgan Freeman dans « Lucy » (2014) ? | Le professeur Norman | M. Jang | Dom Cobb | Gerry Lane | Max Rockatansky
Dans quel film Morgan Freeman joue-t-il le professeur Norman ? | Lucy | Seven | Bruce tout-puissant | Mad Max : Fury Road | Avengers // Sorti en 2014.
Quel film réunit Scarlett Johansson et Morgan Freeman ? | Lucy | Hunger Games | World War Z | Mad Max : Fury Road | Jurassic World // Sorti en 2014.
== act,sf 2010 2 Lucy
Quel acteur joue M. Jang dans « Lucy » (2014) ? | Choi Min-sik | Morgan Freeman | Robert Downey Jr. | Tom Hardy | Tom Cruise
Quel rôle joue Choi Min-sik dans « Lucy » (2014) ? | M. Jang | Le professeur Norman | Max Rockatansky | William Cage | T'Challa
== act,sf 2010 1 Mad Max : Fury Road
Quel acteur joue Max Rockatansky dans « Mad Max : Fury Road » (2015) ? | Tom Hardy | Nicholas Hoult | Hugh Keays-Byrne | Chadwick Boseman | Omar Sy // Aussi dans « The Revenant » (2016).
Quel rôle joue Tom Hardy dans « Mad Max : Fury Road » (2015) ? | Max Rockatansky | Nux | Immortan Joe | William Cage | Dom Cobb
Dans quel film Tom Hardy joue-t-il Max Rockatansky ? | Mad Max : Fury Road | The Revenant | Inception | Avengers | Hunger Games // Sorti en 2015.
Quel film réunit Tom Hardy et Charlize Theron ? | Mad Max : Fury Road | Jurassic World | Hunger Games | Black Panther | World War Z // Sorti en 2015.
== act,sf 2010 2 Mad Max : Fury Road
Quelle actrice joue Furiosa dans « Mad Max : Fury Road » (2015) ? | Charlize Theron | Emily Blunt | Mireille Enos | Lupita Nyong'o | Marion Cotillard
Quel rôle joue Charlize Theron dans « Mad Max : Fury Road » (2015) ? | Furiosa | Mal | Shuri | Katniss Everdeen | Rita Vrataski
Dans quel film Charlize Theron joue-t-elle Furiosa ? | Mad Max : Fury Road | Edge of Tomorrow | Lucy | World War Z | Black Panther // Sorti en 2015.
Quel acteur joue Nux dans « Mad Max : Fury Road » (2015) ? | Nicholas Hoult | Tom Hardy | Hugh Keays-Byrne | Robert Downey Jr. | Leonardo DiCaprio // Aussi dans « Superman » (2025).
Quel rôle joue Nicholas Hoult dans « Mad Max : Fury Road » (2015) ? | Nux | Max Rockatansky | Immortan Joe | Dom Cobb | Gerry Lane
Quel acteur joue Immortan Joe dans « Mad Max : Fury Road » (2015) ? | Hugh Keays-Byrne | Tom Hardy | Nicholas Hoult | Chris Hemsworth | Leonardo DiCaprio // Aussi dans « Mad Max » (1979).
Quel rôle joue Hugh Keays-Byrne dans « Mad Max : Fury Road » (2015) ? | Immortan Joe | Max Rockatansky | Nux | Gerry Lane | William Cage
== act,sf 2010 3 Mad Max : Fury Road
Quel acteur joue à la fois dans « Mad Max : Fury Road » et dans « Inception » ? | Tom Hardy | Nicholas Hoult | Hugh Keays-Byrne | Omar Sy | Tom Cruise
== fan,ave 2010 1 Maléfique
Quelle actrice joue Maléfique dans « Maléfique » (2014) ? | Angelina Jolie | Elle Fanning | Mia Wasikowska | Naomi Scott | Gal Gadot // Aussi dans « Tomb Raider » (2001).
Quelle actrice joue Aurore dans « Maléfique » (2014) ? | Elle Fanning | Angelina Jolie | Helena Bonham Carter | Gal Gadot | Karen Gillan // Aussi dans « Un parfait inconnu » (2024).
Quel rôle joue Elle Fanning dans « Maléfique » (2014) ? | Aurore | Jasmine | Ruby Roundhouse | Tina | Bellatrix Lestrange
Dans quel film Elle Fanning joue-t-elle Aurore ? | Maléfique | Un parfait inconnu | Alice au pays des merveilles | Les Aventures extraordinaires d'Adèle Blanc-Sec | Le Hobbit : Un voyage inattendu // Sorti en 2014.
Quel film réunit Angelina Jolie et Elle Fanning ? | Maléfique | Wonder Woman | Les Animaux fantastiques | Jumanji : Bienvenue dans la jungle | Alice au pays des merveilles // Sorti en 2014.
== fan,ave 2010 2 Maléfique
Quel acteur joue Stéphane dans « Maléfique » (2014) ? | Sharlto Copley | Sam Riley | Richard Armitage | Johnny Depp | Daniel Radcliffe // Aussi dans « District 9 » (2009).
Quel rôle joue Sharlto Copley dans « Maléfique » (2014) ? | Stéphane | Diaval | Severus Rogue | L'inspecteur Caponi | Bilbon Sacquet
== fan,ave 2010 3 Maléfique
Quel acteur joue Diaval dans « Maléfique » (2014) ? | Sam Riley | Sharlto Copley | Johnny Depp | Ian McKellen | Daniel Radcliffe
Quel rôle joue Sam Riley dans « Maléfique » (2014) ? | Diaval | Stéphane | Le Chapelier fou | Gandalf | Jafar
== com 2010 2 Mes meilleures amies
Quelle actrice joue Annie dans « Mes meilleures amies » (2011) ? | Kristen Wiig | Melissa McCarthy | Maya Rudolph | Louane | Saoirse Ronan
Quel rôle joue Kristen Wiig dans « Mes meilleures amies » (2011) ? | Annie | Megan | Lillian | Élisabeth | Gazelle
Dans quel film Kristen Wiig joue-t-elle Annie ? | Mes meilleures amies | La Famille Bélier | Aladdin | Épouse-moi mon pote | Le Prénom // Sorti en 2011.
Quelle actrice joue Megan dans « Mes meilleures amies » (2011) ? | Melissa McCarthy | Kristen Wiig | Maya Rudolph | Louane | Saoirse Ronan // Aussi dans « La Petite Sirène » (2023).
Quel rôle joue Melissa McCarthy dans « Mes meilleures amies » (2011) ? | Megan | Annie | Lillian | Agatha | Adèle
Dans quel film Melissa McCarthy joue-t-elle Megan ? | Mes meilleures amies | La Petite Sirène | Babysitting | Le Prénom | The Artist // Sorti en 2011.
Quel film réunit Kristen Wiig et Melissa McCarthy ? | Mes meilleures amies | Once Upon a Time... in Hollywood | Le Loup de Wall Street | Sur la piste du Marsupilami | The Grand Budapest Hotel // Sorti en 2011.
== com 2010 3 Mes meilleures amies
Quelle actrice joue Lillian dans « Mes meilleures amies » (2011) ? | Maya Rudolph | Kristen Wiig | Melissa McCarthy | Chantal Lauby | Audrey Fleurot
Quel rôle joue Maya Rudolph dans « Mes meilleures amies » (2011) ? | Lillian | Annie | Megan | Gazelle | Gamora
Quelle actrice joue Helen dans « Mes meilleures amies » (2011) ? | Rose Byrne | Kristen Wiig | Melissa McCarthy | Judith El Zein | Karen Gillan // Aussi dans « Insidious » (2011).
Quel rôle joue Rose Byrne dans « Mes meilleures amies » (2011) ? | Helen | Annie | Megan | Pussycat | Linda Drysdale
== hor 2010 2 Midsommar
Quelle actrice joue Dani dans « Midsommar » (2019) ? | Florence Pugh | Mila Kunis | Millicent Simmonds | Milly Shapiro | Vera Farmiga // Aussi dans « Dune, deuxième partie » (2024).
Quel rôle joue Florence Pugh dans « Midsommar » (2019) ? | Dani | Annie Graham | Elise Rainier | Rose Armitage | Nina
Dans quel film Florence Pugh joue-t-elle Dani ? | Midsommar | Oppenheimer | Dune, deuxième partie | Ça | World War Z // Sorti en 2019.
Quel film réunit Florence Pugh et Jack Reynor ? | Midsommar | World War Z | Sans un bruit | Ça | Insidious // Sorti en 2019.
== hor 2010 3 Midsommar
Quel acteur joue Christian dans « Midsommar » (2019) ? | Jack Reynor | Daniel Radcliffe | Patrick Wilson | Daniel Kaluuya | Bill Skarsgård
Quel rôle joue Jack Reynor dans « Midsommar » (2019) ? | Christian | Arthur Kipps | Peter Graham | Thomas Leroy | Josh Lambert
Dans quel film Jack Reynor joue-t-il Christian ? | Midsommar | World War Z | Conjuring : Les Dossiers Warren | Split | Get Out // Sorti en 2019.
== pol 2010 1 Millénium : Les hommes qui n'aimaient pas les femmes
Quel acteur joue Mikael Blomkvist dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012) ? | Daniel Craig | Christopher Plummer | Stellan Skarsgård | Jake Gyllenhaal | Mark Ruffalo // Aussi dans « Skyfall » (2012).
Quel rôle joue Daniel Craig dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012) ? | Mikael Blomkvist | Henrik Vanger | Martin Vanger | Le pilote | Keller Dover
Dans quel film Daniel Craig joue-t-il Mikael Blomkvist ? | Millénium : Les hommes qui n'aimaient pas les femmes | Tomb Raider | Mourir peut attendre | Blade Runner 2049 | Le Crime de l'Orient-Express // Sorti en 2012.
Quel film réunit Daniel Craig et Rooney Mara ? | Millénium : Les hommes qui n'aimaient pas les femmes | Shutter Island | La French | Le Loup de Wall Street | Le Crime de l'Orient-Express // Sorti en 2012.
== pol 2010 2 Millénium : Les hommes qui n'aimaient pas les femmes
Quelle actrice joue Lisbeth Salander dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012) ? | Rooney Mara | Ana de Armas | Zazie Beetz | Rosamund Pike | Margot Robbie
Quel rôle joue Rooney Mara dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012) ? | Lisbeth Salander | Luv | Henley Reeves | Dolores | Sophie Dumond
Dans quel film Rooney Mara joue-t-elle Lisbeth Salander ? | Millénium : Les hommes qui n'aimaient pas les femmes | Le Loup de Wall Street | Shutter Island | Joker | La French // Sorti en 2012.
Quel acteur joue Henrik Vanger dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012) ? | Christopher Plummer | Daniel Craig | Stellan Skarsgård | Ryan Gosling | Jake Gyllenhaal // Aussi dans « L'Homme qui voulut être roi » (1975).
Quel rôle joue Christopher Plummer dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012) ? | Henrik Vanger | Mikael Blomkvist | Martin Vanger | Desi Collings | Merritt McKinney
Quel acteur joue Martin Vanger dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012) ? | Stellan Skarsgård | Daniel Craig | Christopher Plummer | Matthew McConaughey | Ryan Gosling // Aussi dans « Dune » (2021).
Quel rôle joue Stellan Skarsgård dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012) ? | Martin Vanger | Mikael Blomkvist | Henrik Vanger | Gaëtan Zampa | Benoit Blanc
== com,dra 2010 1 Once Upon a Time... in Hollywood
Quel acteur joue Rick Dalton dans « Once Upon a Time... in Hollywood » (2019) ? | Leonardo DiCaprio | Brad Pitt | John Legend | Vincent Lacoste | Matthew McConaughey // Aussi dans « Inception » (2010).
Quel rôle joue Leonardo DiCaprio dans « Once Upon a Time... in Hollywood » (2019) ? | Rick Dalton | Cliff Booth | Don Shirley | Driss | Jordan Belfort
Dans quel film Leonardo DiCaprio joue-t-il Rick Dalton ? | Once Upon a Time... in Hollywood | Une bataille après l'autre | Arrête-moi si tu peux | Le Loup de Wall Street | Green Book // Sorti en 2019.
Quel acteur joue Cliff Booth dans « Once Upon a Time... in Hollywood » (2019) ? | Brad Pitt | Leonardo DiCaprio | Viggo Mortensen | Jean Dujardin | François Damiens // Aussi dans « Entretien avec un vampire » (1994).
Quel rôle joue Brad Pitt dans « Once Upon a Time... in Hollywood » (2019) ? | Cliff Booth | Rick Dalton | Sebastian | M. Thomasson | Tony Lip
Dans quel film Brad Pitt joue-t-il Cliff Booth ? | Once Upon a Time... in Hollywood | F1, le film | Seven | Hippocrate | La La Land // Sorti en 2019.
Quel film réunit Leonardo DiCaprio et Brad Pitt ? | Once Upon a Time... in Hollywood | Green Book | Intouchables | La Famille Bélier | La La Land // Sorti en 2019.
== com,dra 2010 2 Once Upon a Time... in Hollywood
Quelle actrice joue Sharon Tate dans « Once Upon a Time... in Hollywood » (2019) ? | Margot Robbie | Margaret Qualley | Louane | Audrey Fleurot | Bérénice Bejo // Aussi dans « Le Loup de Wall Street » (2013).
Quel rôle joue Margot Robbie dans « Once Upon a Time... in Hollywood » (2019) ? | Sharon Tate | Pussycat | Mia | Magalie | Paula
Quelle actrice joue Pussycat dans « Once Upon a Time... in Hollywood » (2019) ? | Margaret Qualley | Margot Robbie | Karin Viard | Audrey Fleurot | Bérénice Bejo // Aussi dans « The Substance » (2024).
Quel rôle joue Margaret Qualley dans « Once Upon a Time... in Hollywood » (2019) ? | Pussycat | Sharon Tate | Paula | Magalie | Mia
== sf,dra 2010 2 Premier Contact
Quelle actrice joue Louise Banks dans « Premier Contact » (2016) ? | Amy Adams | Sandra Bullock | Jessica Chastain | Charlize Theron | Charlotte Le Bon // Aussi dans « Arrête-moi si tu peux » (2002).
Quel rôle joue Amy Adams dans « Premier Contact » (2016) ? | Louise Banks | Murphy enfant | Shuri | Art3mis | Gamora
Dans quel film Amy Adams joue-t-elle Louise Banks ? | Premier Contact | Arrête-moi si tu peux | Interstellar | Gravity | Once Upon a Time... in Hollywood // Sorti en 2016.
Quel acteur joue Ian Donnelly dans « Premier Contact » (2016) ? | Jeremy Renner | George Clooney | Matthew McConaughey | Miles Teller | Tom Hardy // Aussi dans « Avengers » (2012).
Quel rôle joue Jeremy Renner dans « Premier Contact » (2016) ? | Ian Donnelly | Cooper | Mark Zuckerberg | Sebastian | L'homme amphibie
Dans quel film Jeremy Renner joue-t-il Ian Donnelly ? | Premier Contact | Avengers | Interstellar | Gravity | Bohemian Rhapsody // Sorti en 2016.
Quel film réunit Amy Adams et Jeremy Renner ? | Premier Contact | Interstellar | Gravity | The Revenant | Intouchables // Sorti en 2016.
== pol,dra 2010 1 Prisoners
Quel acteur joue Keller Dover dans « Prisoners » (2013) ? | Hugh Jackman | Jake Gyllenhaal | Paul Dano | Neil Patrick Harris | Leonardo DiCaprio // Aussi dans « X-Men » (2000).
Quel rôle joue Hugh Jackman dans « Prisoners » (2013) ? | Keller Dover | L'inspecteur Loki | Alex Jones | Nick Dunne | Arthur Fleck
Dans quel film Hugh Jackman joue-t-il Keller Dover ? | Prisoners | Deadpool et Wolverine | X-Men | Le Loup de Wall Street | Gone Girl // Sorti en 2013.
Quel acteur joue l'inspecteur Loki dans « Prisoners » (2013) ? | Jake Gyllenhaal | Hugh Jackman | Paul Dano | Joaquin Phoenix | Neil Patrick Harris // Aussi dans « Le Secret de Brokeback Mountain » (2005).
Quel rôle joue Jake Gyllenhaal dans « Prisoners » (2013) ? | L'inspecteur Loki | Keller Dover | Alex Jones | Jordan Belfort | Arthur Fleck
Dans quel film Jake Gyllenhaal joue-t-il l'inspecteur Loki ? | Prisoners | Le Secret de Brokeback Mountain | Gone Girl | Joker | Le Loup de Wall Street // Sorti en 2013.
Quel film réunit Hugh Jackman et Jake Gyllenhaal ? | Prisoners | Joker | Gone Girl | Le Loup de Wall Street | The Revenant // Sorti en 2013.
== pol,dra 2010 2 Prisoners
Quel acteur joue Alex Jones dans « Prisoners » (2013) ? | Paul Dano | Hugh Jackman | Jake Gyllenhaal | Leonardo DiCaprio | Neil Patrick Harris // Aussi dans « The Batman » (2022).
Quel rôle joue Paul Dano dans « Prisoners » (2013) ? | Alex Jones | Keller Dover | L'inspecteur Loki | Jordan Belfort | Arthur Fleck
== com 2010 1 Qu'est-ce qu'on a fait au Bon Dieu ?
Quel acteur joue Claude Verneuil dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Christian Clavier | Ary Abittan | Medi Sadoun | Ryan Gosling | Jean-Pierre Bacri // Aussi dans « Le père Noël est une ordure » (1982).
Quel rôle joue Christian Clavier dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Claude Verneuil | David | Rachid | Yassine | Harlan Thrombey
Dans quel film Christian Clavier joue-t-il Claude Verneuil ? | Qu'est-ce qu'on a fait au Bon Dieu ? | Le père Noël est une ordure | Les Visiteurs | Épouse-moi mon pote | The Artist // Sorti en 2014.
Quelle actrice joue Marie Verneuil dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Chantal Lauby | Audrey Fleurot | Alice David | Karen Gillan | Louane // Aussi dans « La Cité de la peur » (1994).
Quel rôle joue Chantal Lauby dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Marie Verneuil | Vanessa | Jasmine | Adèle | Peppy Miller
Dans quel film Chantal Lauby joue-t-elle Marie Verneuil ? | Qu'est-ce qu'on a fait au Bon Dieu ? | La Cité de la peur | Le Sens de la fête | Le Loup de Wall Street | La Famille Bélier // Sorti en 2014.
Quel film réunit Christian Clavier et Chantal Lauby ? | Qu'est-ce qu'on a fait au Bon Dieu ? | La La Land | Mes meilleures amies | À couteaux tirés | The Grand Budapest Hotel // Sorti en 2014.
== com 2010 2 Qu'est-ce qu'on a fait au Bon Dieu ?
Quel acteur joue David dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Ary Abittan | Christian Clavier | Medi Sadoun | Ryan Gosling | Tarek Boudali
Quel rôle joue Ary Abittan dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | David | Claude Verneuil | Rachid | Don Shirley | Driss
== com 2010 3 Qu'est-ce qu'on a fait au Bon Dieu ?
Quel acteur joue Rachid dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Medi Sadoun | Christian Clavier | Ary Abittan | Patrick Bruel | Dwayne Johnson
Quel rôle joue Medi Sadoun dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Rachid | Claude Verneuil | David | James | Sebastian
Quel acteur joue Chao dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Frédéric Chau | Christian Clavier | Ary Abittan | Jean Dujardin | Ryan Reynolds
Quel acteur joue Charles dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Noom Diawara | Christian Clavier | Ary Abittan | John Legend | Jean Dujardin
Quel acteur joue André Koffi dans « Qu'est-ce qu'on a fait au Bon Dieu ? » (2014) ? | Pascal N'Zonzi | Christian Clavier | Ary Abittan | Alain Chabat | Leonardo DiCaprio
== sf,ave 2010 2 Ready Player One
Quel acteur joue Wade Watts dans « Ready Player One » (2018) ? | Tye Sheridan | Ben Mendelsohn | Mark Rylance | Chris Pratt | Omar Sy
Quel rôle joue Tye Sheridan dans « Ready Player One » (2018) ? | Wade Watts | Nolan Sorrento | James Halliday | Owen Grady | Mark Watney
Dans quel film Tye Sheridan joue-t-il Wade Watts ? | Ready Player One | Hunger Games | Les Gardiens de la Galaxie | Jurassic World | Interstellar // Sorti en 2018.
Quel film réunit Tye Sheridan et Olivia Cooke ? | Ready Player One | Star Wars : Le Réveil de la Force | Interstellar | Seul sur Mars | Jurassic World // Sorti en 2018.
== sf,ave 2010 3 Ready Player One
Quelle actrice joue Art3mis dans « Ready Player One » (2018) ? | Olivia Cooke | Jennifer Lawrence | Daisy Ridley | Zoe Saldana | Anne Hathaway
Quel rôle joue Olivia Cooke dans « Ready Player One » (2018) ? | Art3mis | Claire Dearing | Gamora | Amelia Brand | Melissa Lewis
Dans quel film Olivia Cooke joue-t-elle Art3mis ? | Ready Player One | Jurassic World | Hunger Games | Seul sur Mars | Interstellar // Sorti en 2018.
Quel acteur joue Nolan Sorrento dans « Ready Player One » (2018) ? | Ben Mendelsohn | Tye Sheridan | Mark Rylance | Chris Pratt | Dave Bautista
Quel rôle joue Ben Mendelsohn dans « Ready Player One » (2018) ? | Nolan Sorrento | Wade Watts | James Halliday | Mark Watney | Owen Grady
Quel acteur joue James Halliday dans « Ready Player One » (2018) ? | Mark Rylance | Tye Sheridan | Ben Mendelsohn | Matthew McConaughey | Chris Pratt
Quel rôle joue Mark Rylance dans « Ready Player One » (2018) ? | James Halliday | Wade Watts | Nolan Sorrento | Peeta Mellark | Finn
== hor 2010 1 Sans un bruit
{Oreille}{Interdit}Quels acteurs, mariés dans la vraie vie, jouent un couple dans « Sans un bruit » ? | Emily Blunt et John Krasinski | Brad Pitt et Angelina Jolie | Blake Lively et Ryan Reynolds | Penélope Cruz et Javier Bardem | Eva Mendes et Ryan Gosling
== hor,sf 2010 1 Sans un bruit
Quelle actrice joue Evelyn Abbott dans « Sans un bruit » (2018) ? | Emily Blunt | Millicent Simmonds | Lupita Nyong'o | Marion Cotillard | Allison Williams // Aussi dans « Jungle Cruise » (2021).
Quel rôle joue Emily Blunt dans « Sans un bruit » (2018) ? | Evelyn Abbott | Regan Abbott | Karin Lane | Carolyn Perron | Mal
Dans quel film Emily Blunt joue-t-elle Evelyn Abbott ? | Sans un bruit | Edge of Tomorrow | Jungle Cruise | World War Z | Jurassic World // Sorti en 2018.
Quel film réunit Emily Blunt et John Krasinski ? | Sans un bruit | World War Z | Black Panther | Avengers | Star Wars : Le Réveil de la Force // Sorti en 2018.
== hor,sf 2010 2 Sans un bruit
Quel acteur joue Lee Abbott dans « Sans un bruit » (2018) ? | John Krasinski | Brad Pitt | James McAvoy | Ciarán Hinds | Tye Sheridan
Quel rôle joue John Krasinski dans « Sans un bruit » (2018) ? | Lee Abbott | Owen Grady | Star-Lord | Dalton Lambert | Dom Cobb
Dans quel film John Krasinski joue-t-il Lee Abbott ? | Sans un bruit | World War Z | Gravity | Seul sur Mars | Premier Contact // Sorti en 2018.
Quelle actrice joue Regan Abbott dans « Sans un bruit » (2018) ? | Millicent Simmonds | Emily Blunt | Anya Taylor-Joy | Zoe Saldana | Lupita Nyong'o
Quel rôle joue Millicent Simmonds dans « Sans un bruit » (2018) ? | Regan Abbott | Evelyn Abbott | Karin Lane | Annie Graham | Mal
== sf 2010 1 Seul sur Mars
{Pomme de terre}{Fusée}Quel acteur cultive ces légumes sur une autre planète ? | Matt Damon | Matthew McConaughey | George Clooney | Ryan Gosling | Tom Cruise // « Seul sur Mars ».
== sf,ave 2010 1 Seul sur Mars
Quel acteur joue Mark Watney dans « Seul sur Mars » (2015) ? | Matt Damon | John Boyega | Chris Pratt | Lee Pace | Josh Hutcherson // Aussi dans « Will Hunting » (1997).
Quel rôle joue Matt Damon dans « Seul sur Mars » (2015) ? | Mark Watney | Wade Watts | Barry | Finn | Peeta Mellark
Dans quel film Matt Damon joue-t-il Mark Watney ? | Seul sur Mars | Les Infiltrés | Oppenheimer | Interstellar | Hunger Games // Sorti en 2015.
Quelle actrice joue Melissa Lewis dans « Seul sur Mars » (2015) ? | Jessica Chastain | Olivia Cooke | Zoe Saldana | Jennifer Lawrence | Bryce Dallas Howard // Aussi dans « Interstellar » (2014).
Quel rôle joue Jessica Chastain dans « Seul sur Mars » (2015) ? | Melissa Lewis | Amelia Brand | Rey | Art3mis | Gamora
Dans quel film Jessica Chastain joue-t-elle Melissa Lewis ? | Seul sur Mars | Interstellar | Star Wars : Le Réveil de la Force | Les Gardiens de la Galaxie | Hunger Games // Sorti en 2015.
Quel film réunit Matt Damon et Jessica Chastain ? | Seul sur Mars | Jurassic World | Star Wars : Le Réveil de la Force | Les Gardiens de la Galaxie | Hunger Games // Sorti en 2015.
== pol 2010 1 Shutter Island
Quel acteur joue Teddy Daniels dans « Shutter Island » (2010) ? | Leonardo DiCaprio | Mark Ruffalo | Ben Kingsley | Johnny Depp | Jonah Hill // Aussi dans « Les Infiltrés » (2006).
Quel rôle joue Leonardo DiCaprio dans « Shutter Island » (2010) ? | Teddy Daniels | Chuck Aule | Le docteur Cawley | Le juge Pierre Michel | Rick Deckard
Dans quel film Leonardo DiCaprio joue-t-il Teddy Daniels ? | Shutter Island | Inception | Once Upon a Time... in Hollywood | Blade Runner 2049 | Joker // Sorti en 2010.
Quel acteur joue Chuck Aule dans « Shutter Island » (2010) ? | Mark Ruffalo | Leonardo DiCaprio | Ben Kingsley | Jean Dujardin | Kenneth Branagh // Aussi dans « Avengers » (2012).
Quel rôle joue Mark Ruffalo dans « Shutter Island » (2010) ? | Chuck Aule | Teddy Daniels | Le docteur Cawley | L'agent K | Benoit Blanc
Dans quel film Mark Ruffalo joue-t-il Chuck Aule ? | Shutter Island | Avengers | Insaisissables | Le Crime de l'Orient-Express | Joker // Sorti en 2010.
Quel film réunit Leonardo DiCaprio et Mark Ruffalo ? | Shutter Island | Le Crime de l'Orient-Express | Drive | Prisoners | Blade Runner 2049 // Sorti en 2010.
== pol 2010 2 Shutter Island
Quel acteur joue le docteur Cawley dans « Shutter Island » (2010) ? | Ben Kingsley | Leonardo DiCaprio | Mark Ruffalo | Kenneth Branagh | Jean Dujardin // Aussi dans « La Liste de Schindler » (1993).
Quel rôle joue Ben Kingsley dans « Shutter Island » (2010) ? | Le docteur Cawley | Teddy Daniels | Chuck Aule | Jordan Belfort | Le juge Pierre Michel
Quelle actrice joue Dolores dans « Shutter Island » (2010) ? | Michelle Williams | Rosamund Pike | Céline Sallette | Isla Fisher | Rooney Mara // Aussi dans « Le Secret de Brokeback Mountain » (2005).
Quel rôle joue Michelle Williams dans « Shutter Island » (2010) ? | Dolores | Irene | Lisbeth Salander | Joi | Henley Reeves
Quel acteur joue à la fois dans « Shutter Island » et dans « Insaisissables » ? | Mark Ruffalo | Woody Harrelson | Leonardo DiCaprio | Kenneth Branagh | Daniel Craig
== act 2010 1 Skyfall
Quel acteur joue James Bond dans « Skyfall » (2012) ? | Daniel Craig | Javier Bardem | Ben Whishaw | Ian McShane | Jesse Eisenberg // Aussi dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012).
Quel rôle joue Daniel Craig dans « Skyfall » (2012) ? | James Bond | Raoul Silva | Q | Ajax | Calvin Candie
Dans quel film Daniel Craig joue-t-il James Bond ? | Skyfall | Glass Onion : Une histoire à couteaux tirés | À couteaux tirés | Kingsman : Services secrets | Drive // Sorti en 2012.
Quel acteur joue Raoul Silva dans « Skyfall » (2012) ? | Javier Bardem | Daniel Craig | Ben Whishaw | Morgan Freeman | Tom Cruise // Aussi dans « Dune, deuxième partie » (2024).
Quel rôle joue Javier Bardem dans « Skyfall » (2012) ? | Raoul Silva | James Bond | Q | T'Challa | J. Daniel Atlas
Dans quel film Javier Bardem joue-t-il Raoul Silva ? | Skyfall | F1, le film | Dune, deuxième partie | Avengers | Lucy // Sorti en 2012.
Quel film réunit Daniel Craig et Javier Bardem ? | Skyfall | John Wick | Edge of Tomorrow | Inception | World War Z // Sorti en 2012.
== act 2010 2 Skyfall
Quelle actrice joue M dans « Skyfall » (2012) ? | Judi Dench | Bérénice Marlohe | Gal Gadot | Emily Blunt | Mireille Enos // Aussi dans « Casino Royale » (2006).
Quel rôle joue Judi Dench dans « Skyfall » (2012) ? | M | Sévérine | Black Widow | Furiosa | Henley Reeves
== act 2010 3 Skyfall
Quelle actrice joue Sévérine dans « Skyfall » (2012) ? | Bérénice Marlohe | Judi Dench | Danai Gurira | Sofia Boutella | Gal Gadot
Quel rôle joue Bérénice Marlohe dans « Skyfall » (2012) ? | Sévérine | M | Claire Dearing | Katniss Everdeen | Alma Dray
Quel acteur joue Q dans « Skyfall » (2012) ? | Ben Whishaw | Daniel Craig | Javier Bardem | Jesse Eisenberg | Taron Egerton
== hor 2010 1 Split
Quel acteur joue Kevin Wendell Crumb dans « Split » (2017) ? | James McAvoy | Patrick Wilson | Bill Skarsgård | John Krasinski | Brad Pitt // Aussi dans « Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique » (2005).
Quel rôle joue James McAvoy dans « Split » (2017) ? | Kevin Wendell Crumb | Lee Abbott | Christian | Peter Graham | Arthur Kipps
Dans quel film James McAvoy joue-t-il Kevin Wendell Crumb ? | Split | Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique | World War Z | Get Out | Black Swan // Sorti en 2017.
Quelle actrice joue Casey Cooke dans « Split » (2017) ? | Anya Taylor-Joy | Vera Farmiga | Lin Shaye | Catherine Keener | Emily Blunt // Aussi dans « Le Menu » (2022).
Quel rôle joue Anya Taylor-Joy dans « Split » (2017) ? | Casey Cooke | Rose Armitage | Beverly | Carolyn Perron | Elise Rainier
Dans quel film Anya Taylor-Joy joue-t-elle Casey Cooke ? | Split | Le Menu | Insidious | Get Out | Hérédité // Sorti en 2017.
Quel film réunit James McAvoy et Anya Taylor-Joy ? | Split | Midsommar | Insidious | Hérédité | La Dame en noir // Sorti en 2017.
== sf,ave 2010 1 Star Wars : Le Réveil de la Force
Quelle actrice joue Rey dans « Star Wars : Le Réveil de la Force » (2015) ? | Daisy Ridley | Bryce Dallas Howard | Jennifer Lawrence | Anne Hathaway | Zoe Saldana // Aussi dans « Le Crime de l'Orient-Express » (2017).
Quel rôle joue Daisy Ridley dans « Star Wars : Le Réveil de la Force » (2015) ? | Rey | Claire Dearing | Nebula | Melissa Lewis | Katniss Everdeen
Dans quel film Daisy Ridley joue-t-elle Rey ? | Star Wars : Le Réveil de la Force | Le Crime de l'Orient-Express | Les Gardiens de la Galaxie | Ready Player One | Hunger Games // Sorti en 2015.
Quel film réunit Daisy Ridley et John Boyega ? | Star Wars : Le Réveil de la Force | Hunger Games | Ready Player One | Jurassic World | Les Gardiens de la Galaxie // Sorti en 2015.
== sf,ave 2010 2 Star Wars : Le Réveil de la Force
Quel acteur joue Finn dans « Star Wars : Le Réveil de la Force » (2015) ? | John Boyega | Adam Driver | Oscar Isaac | Dave Bautista | Woody Harrelson
Quel rôle joue John Boyega dans « Star Wars : Le Réveil de la Force » (2015) ? | Finn | Kylo Ren | Poe Dameron | Barry | Peeta Mellark
Dans quel film John Boyega joue-t-il Finn ? | Star Wars : Le Réveil de la Force | Seul sur Mars | Hunger Games | Jurassic World | Interstellar // Sorti en 2015.
Quel acteur joue Kylo Ren dans « Star Wars : Le Réveil de la Force » (2015) ? | Adam Driver | John Boyega | Oscar Isaac | Tye Sheridan | Josh Hutcherson // Aussi dans « House of Gucci » (2021).
Quel rôle joue Adam Driver dans « Star Wars : Le Réveil de la Force » (2015) ? | Kylo Ren | Finn | Poe Dameron | James Halliday | Peeta Mellark
Quel acteur joue Poe Dameron dans « Star Wars : Le Réveil de la Force » (2015) ? | Oscar Isaac | John Boyega | Adam Driver | Chris Pratt | Tye Sheridan // Aussi dans « Drive » (2011).
Quel rôle joue Oscar Isaac dans « Star Wars : Le Réveil de la Force » (2015) ? | Poe Dameron | Finn | Kylo Ren | Star-Lord | Mark Watney
Quel acteur joue Han Solo dans « Star Wars : Le Réveil de la Force » (2015) ? | Harrison Ford | John Boyega | Adam Driver | Matt Damon | Dave Bautista // Aussi dans « Le Fugitif » (1993).
== sf 2010 3 Star Wars : Le Réveil de la Force
Quel acteur joue à la fois dans « Star Wars : Le Réveil de la Force » et dans « Blade Runner 2049 » ? | Harrison Ford | Ryan Gosling | Jared Leto | Lee Pace | Matt Damon
== com,ave 2010 2 Sur la piste du Marsupilami
Quel acteur joue Pablito Camaron dans « Sur la piste du Marsupilami » (2012) ? | Jamel Debbouze | Alain Chabat | Lambert Wilson | Tony Revolori | Dwayne Johnson // Aussi dans « Le Fabuleux Destin d'Amélie Poulain » (2001).
Quel rôle joue Jamel Debbouze dans « Sur la piste du Marsupilami » (2012) ? | Pablito Camaron | Dan Geraldo | Le général Pochero | Smolder Bravestone | Drax
Dans quel film Jamel Debbouze joue-t-il Pablito Camaron ? | Sur la piste du Marsupilami | Le Fabuleux Destin d'Amélie Poulain | Astérix et Obélix : Mission Cléopâtre | Les Gardiens de la Galaxie | Jumanji : Bienvenue dans la jungle // Sorti en 2012.
Quel acteur joue Dan Geraldo dans « Sur la piste du Marsupilami » (2012) ? | Alain Chabat | Jamel Debbouze | Lambert Wilson | Dwayne Johnson | Mena Massoud // Aussi dans « La Cité de la peur » (1994).
Quel rôle joue Alain Chabat dans « Sur la piste du Marsupilami » (2012) ? | Dan Geraldo | Pablito Camaron | Le général Pochero | Shelly Oberon | Drax
Dans quel film Alain Chabat joue-t-il Dan Geraldo ? | Sur la piste du Marsupilami | Astérix et Obélix : Mission Cléopâtre | La Cité de la peur | Les Gardiens de la Galaxie | Jumanji : Bienvenue dans la jungle // Sorti en 2012.
Quel film réunit Jamel Debbouze et Alain Chabat ? | Sur la piste du Marsupilami | The Grand Budapest Hotel | Aladdin | Jumanji : Bienvenue dans la jungle | Les Gardiens de la Galaxie // Sorti en 2012.
== com,ave 2010 3 Sur la piste du Marsupilami
Quel acteur joue le général Pochero dans « Sur la piste du Marsupilami » (2012) ? | Lambert Wilson | Jamel Debbouze | Alain Chabat | Tony Revolori | Kevin Hart
Quel rôle joue Lambert Wilson dans « Sur la piste du Marsupilami » (2012) ? | Le général Pochero | Pablito Camaron | Dan Geraldo | Shelly Oberon | Zero
== com 2010 1 The Artist
Quel acteur français a reçu l'Oscar pour un film muet, en 2012 ? | Jean Dujardin | Omar Sy | Vincent Cassel | Gérard Depardieu | Jean Reno // « The Artist ».
== com,dra 2010 1 The Artist
Quel acteur joue George Valentin dans « The Artist » (2011) ? | Jean Dujardin | John Goodman | Leonardo DiCaprio | Matthew McConaughey | François Damiens // Aussi dans « Novembre » (2022).
Quel rôle joue Jean Dujardin dans « The Artist » (2011) ? | George Valentin | Al Zimmer | Sebastian | Cliff Booth | Tony Lip
Dans quel film Jean Dujardin joue-t-il George Valentin ? | The Artist | La French | Le Loup de Wall Street | Green Book | Intouchables // Sorti en 2011.
Quelle actrice joue Peppy Miller dans « The Artist » (2011) ? | Bérénice Bejo | Louane | Emma Stone | Margot Robbie | Audrey Fleurot // Aussi dans « Coupez ! » (2022).
Quel rôle joue Bérénice Bejo dans « The Artist » (2011) ? | Peppy Miller | Sharon Tate | Magalie | Paula | Naomi
Dans quel film Bérénice Bejo joue-t-elle Peppy Miller ? | The Artist | OSS 117 : Le Caire, nid d'espions | Coupez ! | La Famille Bélier | Hippocrate // Sorti en 2011.
Quel film réunit Jean Dujardin et Bérénice Bejo ? | The Artist | Hippocrate | La Famille Bélier | Once Upon a Time... in Hollywood | La La Land // Sorti en 2011.
== com,dra 2010 2 The Artist
Quel acteur joue Al Zimmer dans « The Artist » (2011) ? | John Goodman | Jean Dujardin | Ryan Gosling | Reda Kateb | Leonardo DiCaprio // Aussi dans « The Big Lebowski » (1998).
Quel rôle joue John Goodman dans « The Artist » (2011) ? | Al Zimmer | George Valentin | Sebastian | Rick Dalton | Rodolphe
== com,ave 2010 2 The Grand Budapest Hotel
Quel acteur joue M. Gustave dans « The Grand Budapest Hotel » (2014) ? | Ralph Fiennes | Tony Revolori | Willem Dafoe | Mena Massoud | Jamel Debbouze // Aussi dans « Le Menu » (2022).
Quel rôle joue Ralph Fiennes dans « The Grand Budapest Hotel » (2014) ? | M. Gustave | Zero | Jopling | Le Génie | Dan Geraldo
Dans quel film Ralph Fiennes joue-t-il M. Gustave ? | The Grand Budapest Hotel | Harry Potter et les Reliques de la Mort : 2e partie | Le Menu | Jumanji : Bienvenue dans la jungle | Les Gardiens de la Galaxie // Sorti en 2014.
Quel film réunit Ralph Fiennes et Tony Revolori ? | The Grand Budapest Hotel | Aladdin | Jumanji : Bienvenue dans la jungle | Sur la piste du Marsupilami | Les Gardiens de la Galaxie // Sorti en 2014.
== com,ave 2010 3 The Grand Budapest Hotel
Quel acteur joue Zero dans « The Grand Budapest Hotel » (2014) ? | Tony Revolori | Ralph Fiennes | Willem Dafoe | Dave Bautista | Kevin Hart
Quel rôle joue Tony Revolori dans « The Grand Budapest Hotel » (2014) ? | Zero | M. Gustave | Jopling | Star-Lord | Pablito Camaron
Dans quel film Tony Revolori joue-t-il Zero ? | The Grand Budapest Hotel | Aladdin | Les Gardiens de la Galaxie | Sur la piste du Marsupilami | Jumanji : Bienvenue dans la jungle // Sorti en 2014.
Quelle actrice joue Agatha dans « The Grand Budapest Hotel » (2014) ? | Saoirse Ronan | Tilda Swinton | Karen Gillan | Ana de Armas | Bryce Dallas Howard
Quel rôle joue Saoirse Ronan dans « The Grand Budapest Hotel » (2014) ? | Agatha | Madame D. | Gamora | Yvonne | Sharon Tate
Quelle actrice joue Madame D. dans « The Grand Budapest Hotel » (2014) ? | Tilda Swinton | Saoirse Ronan | Karen Gillan | Jessica Chastain | Elizabeth Banks // Aussi dans « Le Monde de Narnia : Le Lion, la Sorcière blanche et l'Armoire magique » (2005).
Quel rôle joue Tilda Swinton dans « The Grand Budapest Hotel » (2014) ? | Madame D. | Agatha | Gamora | Ruby Roundhouse | Magalie
Quel acteur joue Jopling dans « The Grand Budapest Hotel » (2014) ? | Willem Dafoe | Ralph Fiennes | Tony Revolori | Alain Chabat | Chris Pratt // Aussi dans « Platoon » (1986).
== ave,dra 2010 1 The Revenant
Quel acteur joue Hugh Glass dans « The Revenant » (2016) ? | Leonardo DiCaprio | Tom Hardy | Domhnall Gleeson | Jamie Foxx | Félix Bossuet // Aussi dans « Le Loup de Wall Street » (2013).
Quel rôle joue Leonardo DiCaprio dans « The Revenant » (2016) ? | Hugh Glass | John Fitzgerald | Andrew Henry | Calvin Candie | César
Dans quel film Leonardo DiCaprio joue-t-il Hugh Glass ? | The Revenant | Django Unchained | Inception | L'Odyssée de Pi | Belle et Sébastien // Sorti en 2016.
Quel acteur joue John Fitzgerald dans « The Revenant » (2016) ? | Tom Hardy | Leonardo DiCaprio | Domhnall Gleeson | Matthew McConaughey | Irrfan Khan // Aussi dans « Mad Max : Fury Road » (2015).
Quel rôle joue Tom Hardy dans « The Revenant » (2016) ? | John Fitzgerald | Hugh Glass | Andrew Henry | Cooper | César
Dans quel film Tom Hardy joue-t-il John Fitzgerald ? | The Revenant | Inception | Mad Max : Fury Road | Interstellar | L'Odyssée de Pi // Sorti en 2016.
Quel film réunit Leonardo DiCaprio et Tom Hardy ? | The Revenant | Interstellar | L'Odyssée de Pi | Belle et Sébastien | La Famille Bélier // Sorti en 2016.
{Ours brun}{Neige}Quel acteur a enfin reçu un Oscar pour ce film ? | Leonardo DiCaprio | Tom Hardy | Brad Pitt | Matt Damon | Christian Bale // « The Revenant ».
== dra 2010 1 The Revenant
Quel acteur joue à la fois dans « The Revenant » et dans « Once Upon a Time... in Hollywood » ? | Leonardo DiCaprio | Tom Hardy | Domhnall Gleeson | Christoph Waltz | Michael Caine
== ave,dra 2010 2 The Revenant
Quel acteur joue Andrew Henry dans « The Revenant » (2016) ? | Domhnall Gleeson | Leonardo DiCaprio | Tom Hardy | Jamie Foxx | Suraj Sharma
Quel rôle joue Domhnall Gleeson dans « The Revenant » (2016) ? | Andrew Henry | Hugh Glass | John Fitzgerald | King Schultz | Le cuisinier
== dra 2010 1 The Social Network
Quel acteur joue Mark Zuckerberg dans « The Social Network » (2010) ? | Jesse Eisenberg | Andrew Garfield | Justin Timberlake | Rami Malek | Miles Teller // Aussi dans « Insaisissables » (2013).
Quel rôle joue Jesse Eisenberg dans « The Social Network » (2010) ? | Mark Zuckerberg | Eduardo Saverin | Sean Parker | Roger Taylor | Cooper
Dans quel film Jesse Eisenberg joue-t-il Mark Zuckerberg ? | The Social Network | Bienvenue à Zombieland | Insaisissables | Whiplash | La Famille Bélier // Sorti en 2010.
Quel film réunit Jesse Eisenberg et Andrew Garfield ? | The Social Network | Le Loup de Wall Street | The Revenant | Le Discours d'un roi | Premier Contact // Sorti en 2010.
== dra 2010 2 The Social Network
Quel acteur joue Eduardo Saverin dans « The Social Network » (2010) ? | Andrew Garfield | Jesse Eisenberg | Justin Timberlake | Joaquin Phoenix | Leonardo DiCaprio
Quel rôle joue Andrew Garfield dans « The Social Network » (2010) ? | Eduardo Saverin | Mark Zuckerberg | Sean Parker | Pierre Bergé | George Valentin
Dans quel film Andrew Garfield joue-t-il Eduardo Saverin ? | The Social Network | The Revenant | Green Book | Prisoners | Yves Saint Laurent // Sorti en 2010.
Quel acteur joue Sean Parker dans « The Social Network » (2010) ? | Justin Timberlake | Jesse Eisenberg | Andrew Garfield | François Damiens | Ryan Gosling
Quel rôle joue Justin Timberlake dans « The Social Network » (2010) ? | Sean Parker | Mark Zuckerberg | Eduardo Saverin | Tanner Bolt | Rick Dalton
Quel acteur joue les jumeaux Winklevoss dans « The Social Network » (2010) ? | Armie Hammer | Jesse Eisenberg | Andrew Garfield | Domhnall Gleeson | Matthew McConaughey // Aussi dans « Mort sur le Nil » (2022).
Quel rôle joue Armie Hammer dans « The Social Network » (2010) ? | Les jumeaux Winklevoss | Mark Zuckerberg | Eduardo Saverin | Andrew | Pi
== dra 2010 1 Whiplash
Quel acteur joue Andrew dans « Whiplash » (2014) ? | Miles Teller | J. K. Simmons | Gérard Depardieu | Félix Bossuet | Jacques Gamblin // Aussi dans « Top Gun : Maverick » (2022).
Quel rôle joue Miles Teller dans « Whiplash » (2014) ? | Andrew | Terence Fletcher | Tony Lip | Driss | Benjamin
Dans quel film Miles Teller joue-t-il Andrew ? | Whiplash | Top Gun : Maverick | Yves Saint Laurent | The Revenant | Green Book // Sorti en 2014.
Quel acteur joue Terence Fletcher dans « Whiplash » (2014) ? | J. K. Simmons | Miles Teller | Vincent Lacoste | Tom Hardy | Hugh Jackman // Aussi dans « Spider-Man » (2002).
Quel rôle joue J. K. Simmons dans « Whiplash » (2014) ? | Terence Fletcher | Andrew | L'inspecteur Loki | Benjamin | Jackson Maine
Dans quel film J. K. Simmons joue-t-il Terence Fletcher ? | Whiplash | Spider-Man | The Social Network | Intouchables | The Revenant // Sorti en 2014.
Quel film réunit Miles Teller et J. K. Simmons ? | Whiplash | The Artist | Green Book | Belle et Sébastien | Intouchables // Sorti en 2014.
{Tambour}{Note de musique}Quel acteur joue le terrible professeur de ce film ? | J. K. Simmons | Kevin Spacey | Bryan Cranston | Michael Keaton | Stanley Tucci // « Whiplash ».
== act,fan,ave 2010 1 Wonder Woman
Quelle actrice joue Diana Prince dans « Wonder Woman » (2017) ? | Gal Gadot | Robin Wright | Connie Nielsen | Angelina Jolie | Mia Wasikowska // Aussi dans « Mort sur le Nil » (2022).
Quel rôle joue Gal Gadot dans « Wonder Woman » (2017) ? | Diana Prince | Antiope | La reine Hippolyte | Claire Dearing | La Reine rouge
Dans quel film Gal Gadot joue-t-elle Diana Prince ? | Wonder Woman | Mort sur le Nil | Jurassic World | Django Unchained | Harry Potter et les Reliques de la Mort : 2e partie // Sorti en 2017.
Quel acteur joue Steve Trevor dans « Wonder Woman » (2017) ? | Chris Pine | Martin Freeman | Daniel Radcliffe | Gilles Lellouche | Eddie Redmayne // Aussi dans « Donjons & Dragons : L'Honneur des voleurs » (2023).
Quel rôle joue Chris Pine dans « Wonder Woman » (2017) ? | Steve Trevor | Owen Grady | King Schultz | Le Génie | Norbert Dragonneau
Dans quel film Chris Pine joue-t-il Steve Trevor ? | Wonder Woman | Donjons & Dragons : L'Honneur des voleurs | Harry Potter et les Reliques de la Mort : 2e partie | Alice au pays des merveilles | Maléfique // Sorti en 2017.
Quel film réunit Gal Gadot et Chris Pine ? | Wonder Woman | Jurassic World | Hunger Games | Les Aventures extraordinaires d'Adèle Blanc-Sec | Maléfique // Sorti en 2017.
== act,fan,ave 2010 2 Wonder Woman
Quelle actrice joue Antiope dans « Wonder Woman » (2017) ? | Robin Wright | Gal Gadot | Connie Nielsen | Helena Bonham Carter | Jennifer Lawrence // Aussi dans « Princess Bride » (1987).
Quel rôle joue Robin Wright dans « Wonder Woman » (2017) ? | Antiope | Diana Prince | La reine Hippolyte | La Reine rouge | Broomhilda
Quelle actrice joue la reine Hippolyte dans « Wonder Woman » (2017) ? | Connie Nielsen | Gal Gadot | Robin Wright | Jennifer Lawrence | Karen Gillan // Aussi dans « Gladiator » (2000).
Quel rôle joue Connie Nielsen dans « Wonder Woman » (2017) ? | La reine Hippolyte | Diana Prince | Antiope | Claire Dearing | Katniss Everdeen
== hor,act,sf 2010 1 World War Z
Quel acteur joue Gerry Lane dans « World War Z » (2013) ? | Brad Pitt | Chris Hemsworth | Liam Hemsworth | Elliot Page | Choi Min-sik // Aussi dans « Mr. et Mrs. Smith » (2005).
Quel rôle joue Brad Pitt dans « World War Z » (2013) ? | Gerry Lane | Thor | Gale Hawthorne | T'Challa | Ariane
Dans quel film Brad Pitt joue-t-il Gerry Lane ? | World War Z | Seven | Bullet Train | Avengers | Black Panther // Sorti en 2013.
Quel film réunit Brad Pitt et Mireille Enos ? | World War Z | Black Panther | Avengers | Mad Max : Fury Road | Inception // Sorti en 2013.
== hor,act,sf 2010 2 World War Z
Quelle actrice joue Karin Lane dans « World War Z » (2013) ? | Mireille Enos | Millicent Simmonds | Emily Blunt | Jennifer Lawrence | Bryce Dallas Howard
Quel rôle joue Mireille Enos dans « World War Z » (2013) ? | Karin Lane | Mal | Furiosa | Nakia | Black Widow
Dans quel film Mireille Enos joue-t-elle Karin Lane ? | World War Z | Sans un bruit | Avengers | Black Panther | Lucy // Sorti en 2013.
== dra 2010 2 Yves Saint Laurent
Quel acteur joue Yves Saint Laurent dans « Yves Saint Laurent » (2014) ? | Pierre Niney | Guillaume Gallienne | Ryan Gosling | Omar Sy | Jake Gyllenhaal // Aussi dans « Le Comte de Monte-Cristo » (2024).
Quel film réunit Pierre Niney et Guillaume Gallienne ? | Yves Saint Laurent | La Forme de l'eau | Le Discours d'un roi | Whiplash | Joker // Sorti en 2014.
== dra 2010 3 Yves Saint Laurent
Quel acteur joue Pierre Bergé dans « Yves Saint Laurent » (2014) ? | Guillaume Gallienne | Pierre Niney | Bradley Cooper | Félix Bossuet | Jeremy Renner
Quel rôle joue Guillaume Gallienne dans « Yves Saint Laurent » (2014) ? | Pierre Bergé | Calvin Candie | Le docteur Mann | Lionel Logue | Al Zimmer
Dans quel film Guillaume Gallienne joue-t-il Pierre Bergé ? | Yves Saint Laurent | Le Discours d'un roi | La Famille Bélier | Black Swan | Le Loup de Wall Street // Sorti en 2014.
Quelle actrice joue Victoire Doutreleau dans « Yves Saint Laurent » (2014) ? | Charlotte Le Bon | Frances Conroy | Rosamund Pike | Kerry Washington | Anne Hathaway
Quel rôle joue Charlotte Le Bon dans « Yves Saint Laurent » (2014) ? | Victoire Doutreleau | Mary Austin | Sharon Tate | Penny Fleck | Magalie
== pol,com 2010 1 À couteaux tirés
Quel acteur joue Benoit Blanc dans « À couteaux tirés » (2019) ? | Daniel Craig | Chris Evans | Christopher Plummer | Leonardo DiCaprio | Will Smith // Aussi dans « Skyfall » (2012).
Quel rôle joue Daniel Craig dans « À couteaux tirés » (2019) ? | Benoit Blanc | Ransom Drysdale | Harlan Thrombey | Jordan Belfort | Cliff Booth
Dans quel film Daniel Craig joue-t-il Benoit Blanc ? | À couteaux tirés | Millénium : Les hommes qui n'aimaient pas les femmes | Tomb Raider | Le Loup de Wall Street | The Grand Budapest Hotel // Sorti en 2019.
Quelle actrice joue Marta Cabrera dans « À couteaux tirés » (2019) ? | Ana de Armas | Jamie Lee Curtis | Zazie Beetz | Zoe Saldana | Rooney Mara // Aussi dans « Blade Runner 2049 » (2017).
Quel rôle joue Ana de Armas dans « À couteaux tirés » (2019) ? | Marta Cabrera | Linda Drysdale | Naomi | Annie | Joi
Dans quel film Ana de Armas joue-t-elle Marta Cabrera ? | À couteaux tirés | Mourir peut attendre | Blade Runner 2049 | Le Loup de Wall Street | Qu'est-ce qu'on a fait au Bon Dieu ? // Sorti en 2019.
Quel film réunit Daniel Craig et Ana de Armas ? | À couteaux tirés | Le Loup de Wall Street | The Grand Budapest Hotel | Prisoners | Jumanji : Bienvenue dans la jungle // Sorti en 2019.
== pol,com 2010 2 À couteaux tirés
Quel acteur joue Ransom Drysdale dans « À couteaux tirés » (2019) ? | Chris Evans | Daniel Craig | Christopher Plummer | Leonardo DiCaprio | Stellan Skarsgård // Aussi dans « Avengers » (2012).
Quel rôle joue Chris Evans dans « À couteaux tirés » (2019) ? | Ransom Drysdale | Benoit Blanc | Harlan Thrombey | Jean-Jacques Saurel | Cliff Booth
Quel acteur joue Harlan Thrombey dans « À couteaux tirés » (2019) ? | Christopher Plummer | Daniel Craig | Chris Evans | Leonardo DiCaprio | Jamel Debbouze // Aussi dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012).
Quel rôle joue Christopher Plummer dans « À couteaux tirés » (2019) ? | Harlan Thrombey | Benoit Blanc | Ransom Drysdale | Jordan Belfort | Samuel Ratchett
Quelle actrice joue Linda Drysdale dans « À couteaux tirés » (2019) ? | Jamie Lee Curtis | Ana de Armas | Isla Fisher | Karen Gillan | Zoe Saldana // Aussi dans « Everything Everywhere All at Once » (2022).
== hor 2010 1 Ça
{Clown}{Ballon gonflable}Quel acteur suédois joue ce clown terrifiant en 2017 ? | Bill Skarsgård | Stellan Skarsgård | Alexander Skarsgård | Joel Kinnaman | Mads Mikkelsen // « Ça » : Stellan est son père et Alexander son frère.
== hor,fan 2010 1 Ça
Quel acteur joue Grippe-Sou dans « Ça » (2017) ? | Bill Skarsgård | Jaeden Martell | Finn Wolfhard | Dan Stevens | Patrick Wilson // Aussi dans « Nosferatu » (2024).
Quel rôle joue Bill Skarsgård dans « Ça » (2017) ? | Grippe-Sou | Bill | Richie | Stéphane | Strickland
Dans quel film Bill Skarsgård joue-t-il Grippe-Sou ? | Ça | Nosferatu | Get Out | Midsommar | Insidious // Sorti en 2017.
Quel film réunit Bill Skarsgård et Jaeden Martell ? | Ça | Black Swan | La Dame en noir | Wonder Woman | Les Animaux fantastiques // Sorti en 2017.
== hor,fan 2010 2 Ça
Quel acteur joue Bill dans « Ça » (2017) ? | Jaeden Martell | Bill Skarsgård | Finn Wolfhard | Alex Wolff | Lil Rel Howery
Quel rôle joue Jaeden Martell dans « Ça » (2017) ? | Bill | Grippe-Sou | Richie | Josh Lambert | Smolder Bravestone
Dans quel film Jaeden Martell joue-t-il Bill ? | Ça | Les Aventures extraordinaires d'Adèle Blanc-Sec | Alice au pays des merveilles | Split | Midsommar // Sorti en 2017.
Quel acteur joue Richie dans « Ça » (2017) ? | Finn Wolfhard | Bill Skarsgård | Jaeden Martell | Jack Reynor | Ty Simpkins // Aussi dans « SOS Fantômes : L'Héritage » (2021).
Quel rôle joue Finn Wolfhard dans « Ça » (2017) ? | Richie | Grippe-Sou | Bill | Chris Washington | Christian
== hor,fan 2010 3 Ça
Quelle actrice joue Beverly dans « Ça » (2017) ? | Sophia Lillis | Sally Hawkins | Vera Farmiga | Gal Gadot | Natalie Portman
Quel rôle joue Sophia Lillis dans « Ça » (2017) ? | Beverly | Elisa | Elise Rainier | Diana Prince | Annie Graham
== com 2010 2 Épouse-moi mon pote
Quel acteur joue Yassine dans « Épouse-moi mon pote » (2017) ? | Tarek Boudali | Philippe Lacheau | Dwayne Johnson | Christian Clavier | Omar Sy // Aussi dans « Babysitting » (2014).
Quel rôle joue Tarek Boudali dans « Épouse-moi mon pote » (2017) ? | Yassine | Fred | Jordan Belfort | Tony Lip | M. Gustave
Dans quel film Tarek Boudali joue-t-il Yassine ? | Épouse-moi mon pote | Babysitting | Intouchables | Le Prénom | The Artist // Sorti en 2017.
Quel acteur joue Fred dans « Épouse-moi mon pote » (2017) ? | Philippe Lacheau | Tarek Boudali | Ryan Gosling | Leonardo DiCaprio | Vincent Lacoste // Aussi dans « Babysitting » (2014).
Quel rôle joue Philippe Lacheau dans « Épouse-moi mon pote » (2017) ? | Fred | Yassine | Jafar | Claude Verneuil | Tony Lip
Dans quel film Philippe Lacheau joue-t-il Fred ? | Épouse-moi mon pote | Babysitting | Deadpool | The Artist | Qu'est-ce qu'on a fait au Bon Dieu ? // Sorti en 2017.
Quel film réunit Tarek Boudali et Philippe Lacheau ? | Épouse-moi mon pote | La Famille Bélier | À couteaux tirés | The Grand Budapest Hotel | Hippocrate // Sorti en 2017.
== hor 2020 1
Quelle jeune actrice, héroïne de la série « Mercredi », joue dans « Scream » en 2022 ? | Jenna Ortega | Millie Bobby Brown | Sadie Sink | Mckenna Grace | Anya Taylor-Joy
== com,dra 2020 1 Adieu les cons
Quelle actrice joue Suze Trappet dans « Adieu les cons » (2020) ? | Virginie Efira | Emma Stone | Marion Barbeau | Winona Ryder | Kerry Condon
Quel rôle joue Virginie Efira dans « Adieu les cons » (2020) ? | Suze Trappet | Kate Dibiasky | Andi Brand | Kate McKenna | Holga
Dans quel film Virginie Efira joue-t-elle Suze Trappet ? | Adieu les cons | Pauvres créatures | En corps | Astérix et Obélix : L'Empire du Milieu | Barbie // Sorti en 2020.
Quel film réunit Virginie Efira et Albert Dupontel ? | Adieu les cons | En corps | Pauvres créatures | Oppenheimer | The Whale // Sorti en 2020.
== com,dra 2020 2 Adieu les cons
Quel acteur joue Jean-Baptiste Cuchas dans « Adieu les cons » (2020) ? | Albert Dupontel | Nicolas Marié | Willem Dafoe | Pio Marmaï | Timothée Chalamet
Quel rôle joue Albert Dupontel dans « Adieu les cons » (2020) ? | Jean-Baptiste Cuchas | M. Blin | Henri | Randall Mindy | Rémi
Dans quel film Albert Dupontel joue-t-il Jean-Baptiste Cuchas ? | Adieu les cons | En corps | Pauvres créatures | Le Secret de la cité perdue | Boîte noire // Sorti en 2020.
Quel acteur joue M. Blin dans « Adieu les cons » (2020) ? | Nicolas Marié | Albert Dupontel | Mark Ruffalo | Hofesh Shechter | Ryan Gosling
Quel rôle joue Nicolas Marié dans « Adieu les cons » (2020) ? | M. Blin | Jean-Baptiste Cuchas | Loïc | Max McCandles | Philippe Rénier
== dra 2020 1 Anatomie d'une chute
{Chien}{Neige}Quelle actrice allemande est l'héroïne de cette Palme d'or 2023 ? | Sandra Hüller | Diane Kruger | Vicky Krieps | Nina Hoss | Paula Beer // « Anatomie d'une chute ».
== dra,pol 2020 1 Anatomie d'une chute
Dans quel film Sandra Hüller joue-t-elle Sandra ? | Anatomie d'une chute | Killers of the Flower Moon | La Nuit du 12 | House of Gucci | L'Amour ouf // Sorti en 2023.
Quel film réunit Sandra Hüller et Swann Arlaud ? | Anatomie d'une chute | House of Gucci | Novembre | Boîte noire | La Nuit du 12 // Sorti en 2023.
== dra,pol 2020 2 Anatomie d'une chute
Quel acteur joue maître Vincent Renzi dans « Anatomie d'une chute » (2023) ? | Swann Arlaud | Milo Machado-Graner | Antoine Reinartz | Leonardo DiCaprio | François Civil
Quel rôle joue Swann Arlaud dans « Anatomie d'une chute » (2023) ? | Maître Vincent Renzi | Daniel | L'avocat général | Mathieu Vasseur | Fred
Dans quel film Swann Arlaud joue-t-il maître Vincent Renzi ? | Anatomie d'une chute | L'Amour ouf | Killers of the Flower Moon | Novembre | La Nuit du 12 // Sorti en 2023.
Quel acteur joue Daniel dans « Anatomie d'une chute » (2023) ? | Milo Machado-Graner | Swann Arlaud | Antoine Reinartz | Adam Driver | Pierre Niney
Quel rôle joue Milo Machado-Graner dans « Anatomie d'une chute » (2023) ? | Daniel | Maître Vincent Renzi | L'avocat général | La Brosse | Yohan
== dra,pol 2020 3 Anatomie d'une chute
Quel acteur joue l'avocat général dans « Anatomie d'une chute » (2023) ? | Antoine Reinartz | Swann Arlaud | Milo Machado-Graner | Al Pacino | Jean Dujardin
Quel rôle joue Antoine Reinartz dans « Anatomie d'une chute » (2023) ? | L'avocat général | Maître Vincent Renzi | Daniel | Marco | Marceau
== com 2020 1 Antoinette dans les Cévennes
Quelle actrice joue Antoinette dans « Antoinette dans les Cévennes » (2020) ? | Laure Calamy | Olivia Côte | Jodie Comer | Bérénice Bejo | Kate Hudson
Quel film réunit Laure Calamy et Benjamin Lavernhe ? | Antoinette dans les Cévennes | Pauvres créatures | Wonka | Coupez ! | Un p'tit truc en plus // Sorti en 2020.
{Âne}{Valise}Quelle actrice randonne avec cet animal en 2020 ? | Laure Calamy | Virginie Efira | Camille Cottin | Karin Viard | Léa Drucker // « Antoinette dans les Cévennes » : l'âne s'appelle Patrick.
== com 2020 2 Antoinette dans les Cévennes
Quel acteur joue Vladimir dans « Antoinette dans les Cévennes » (2020) ? | Benjamin Lavernhe | Dwayne Johnson | Taika Waititi | Ralph Fiennes | Artus
Quel rôle joue Benjamin Lavernhe dans « Antoinette dans les Cévennes » (2020) ? | Vladimir | Edgin | Waymond Wang | Coccinelle | Wolf Jackson
Dans quel film Benjamin Lavernhe joue-t-il Vladimir ? | Antoinette dans les Cévennes | Don't Look Up : Déni cosmique | Le Menu | En corps | SOS Fantômes : L'Héritage // Sorti en 2020.
Quelle actrice joue Éléonore dans « Antoinette dans les Cévennes » (2020) ? | Olivia Côte | Laure Calamy | Marion Cotillard | Bérénice Bejo | Stephanie Hsu
Quel rôle joue Olivia Côte dans « Antoinette dans les Cévennes » (2020) ? | Éléonore | Joy | Lily Houghton | Andi Brand | Brie Evantee
== com,ave 2020 1 Astérix et Obélix : L'Empire du Milieu
Quel acteur joue Astérix dans « Astérix et Obélix : L'Empire du Milieu » (2023) ? | Guillaume Canet | Gilles Lellouche | Vincent Cassel | Dwayne Johnson | Chris Pine
Quel acteur joue Obélix dans « Astérix et Obélix : L'Empire du Milieu » (2023) ? | Gilles Lellouche | Guillaume Canet | Vincent Cassel | Channing Tatum | Dwayne Johnson // Aussi dans « La French » (2014).
Quel film réunit Guillaume Canet et Gilles Lellouche ? | Astérix et Obélix : L'Empire du Milieu | Donjons & Dragons : L'Honneur des voleurs | Jungle Cruise | Le Secret de la cité perdue | Everything Everywhere All at Once // Sorti en 2023.
== com,ave 2020 2 Astérix et Obélix : L'Empire du Milieu
Quel acteur joue Jules César dans « Astérix et Obélix : L'Empire du Milieu » (2023) ? | Vincent Cassel | Guillaume Canet | Gilles Lellouche | Justice Smith | Dwayne Johnson // Aussi dans « La Haine » (1995).
Quel rôle joue Vincent Cassel dans « Astérix et Obélix : L'Empire du Milieu » (2023) ? | Jules César | Graindemaïs | Alan | Frank Wolff | Edgin
Quelle actrice joue Cléopâtre dans « Astérix et Obélix : L'Empire du Milieu » (2023) ? | Marion Cotillard | Emily Blunt | Sandra Bullock | Millie Bobby Brown | Anya Taylor-Joy // Aussi dans « Taxi » (1998).
Quel rôle joue Marion Cotillard dans « Astérix et Obélix : L'Empire du Milieu » (2023) ? | Cléopâtre | Loretta Sage | Lily Houghton | Holga | Suze Trappet
== com,ave 2020 3 Astérix et Obélix : L'Empire du Milieu
Quel acteur joue Graindemaïs dans « Astérix et Obélix : L'Empire du Milieu » (2023) ? | Jonathan Cohen | Guillaume Canet | Gilles Lellouche | Jesse Plemons | Chris Pine
== pol,act 2020 1 BAC Nord
Quel acteur joue Greg dans « BAC Nord » (2021) ? | Gilles Lellouche | François Civil | Karim Leklou | Paul Dano | Damson Idris // Aussi dans « Le Sens de la fête » (2017).
Quel rôle joue Gilles Lellouche dans « BAC Nord » (2021) ? | Greg | Antoine | Yass | Peter Parker | Sonny Hayes
Dans quel film Gilles Lellouche joue-t-il Greg ? | BAC Nord | Le Sens de la fête | Astérix et Obélix : L'Empire du Milieu | The Batman | Mort sur le Nil // Sorti en 2021.
Quel acteur joue Antoine dans « BAC Nord » (2021) ? | François Civil | Gilles Lellouche | Karim Leklou | Robert Pattinson | Rami Malek // Aussi dans « Les Trois Mousquetaires : D'Artagnan » (2023).
Quel rôle joue François Civil dans « BAC Nord » (2021) ? | Antoine | Greg | Yass | James Gordon | Victor Sullivan
Dans quel film François Civil joue-t-il Antoine ? | BAC Nord | Les Trois Mousquetaires : D'Artagnan | L'Amour ouf | The Batman | The Fall Guy // Sorti en 2021.
Quel film réunit Gilles Lellouche et François Civil ? | BAC Nord | The Batman | Gladiator II | F1, le film | Une bataille après l'autre // Sorti en 2021.
== pol,act 2020 2 BAC Nord
Quel acteur joue Yass dans « BAC Nord » (2021) ? | Karim Leklou | Gilles Lellouche | François Civil | Robert Pattinson | Vincent Cassel
Quel rôle joue Karim Leklou dans « BAC Nord » (2021) ? | Yass | Greg | Antoine | Le Sphinx | Tiger
Quelle actrice joue Nora dans « BAC Nord » (2021) ? | Adèle Exarchopoulos | Zoë Kravitz | Millie Bobby Brown | Jennifer Connelly | Sandra Hüller // Aussi dans « L'Amour ouf » (2024).
Quel rôle joue Adèle Exarchopoulos dans « BAC Nord » (2021) ? | Nora | Helena Shaw | Loïs Lane | Patrizia Reggiani | Wanda Maximoff
== com,fan 2020 1 Barbie
Quelle actrice joue Barbie dans « Barbie » (2023) ? | Margot Robbie | America Ferrera | Kate McKinnon | Emily Blunt | Winona Ryder // Aussi dans « Le Loup de Wall Street » (2013).
Quel acteur joue Ken dans « Barbie » (2023) ? | Ryan Gosling | Will Ferrell | Dwayne Johnson | Willem Dafoe | Timothée Chalamet // Aussi dans « The Fall Guy » (2024).
Quel rôle joue Ryan Gosling dans « Barbie » (2023) ? | Ken | Le PDG de Mattel | Wolf Jackson | Gary Grooberson | Forge
Dans quel film Ryan Gosling joue-t-il Ken ? | Barbie | Blade Runner 2049 | La La Land | Beetlejuice Beetlejuice | Donjons & Dragons : L'Honneur des voleurs // Sorti en 2023.
Quel film réunit Margot Robbie et Ryan Gosling ? | Barbie | SOS Fantômes : L'Héritage | Wonka | Beetlejuice Beetlejuice | Jungle Cruise // Sorti en 2023.
== fan,com 2020 1 Barbie
{Poupées}{Voiture}Quelle actrice joue cette poupée en 2023 ? | Margot Robbie | Emma Stone | Florence Pugh | Zendaya | Sydney Sweeney // « Barbie ».
Quel acteur joue Ken dans « Barbie » et chante « I'm Just Ken » ? | Ryan Gosling | Ryan Reynolds | Glen Powell | Timothée Chalamet | Chris Evans
== com,fan 2020 2 Barbie
Quelle actrice joue Gloria dans « Barbie » (2023) ? | America Ferrera | Margot Robbie | Kate McKinnon | Michelle Rodriguez | Winona Ryder
Quel rôle joue America Ferrera dans « Barbie » (2023) ? | Gloria | Callie | Mme Scrubbit | Lydia Deetz | Holga
Quel acteur joue le PDG de Mattel dans « Barbie » (2023) ? | Will Ferrell | Ryan Gosling | Michael Keaton | Paul Rudd | Hugh Grant // Aussi dans « Zoolander » (2001).
Quel rôle joue Will Ferrell dans « Barbie » (2023) ? | Le PDG de Mattel | Ken | Simon | Un Oompa-Loompa | MacGregor Houghton
== com,fan 2020 3 Barbie
Quelle actrice joue Barbie Bizarre dans « Barbie » (2023) ? | Kate McKinnon | Margot Robbie | America Ferrera | Michelle Rodriguez | Jenna Ortega
== fan,com,hor 2020 1 Beetlejuice Beetlejuice
Quel acteur joue Beetlejuice dans « Beetlejuice Beetlejuice » (2024) ? | Michael Keaton | Willem Dafoe | Romain Duris | Jacob Elordi | Timothée Chalamet // Aussi dans « Batman » (1989).
Quelle actrice joue Lydia Deetz dans « Beetlejuice Beetlejuice » (2024) ? | Winona Ryder | Jenna Ortega | Monica Bellucci | Lily-Rose Depp | Bérénice Bejo // Aussi dans « Beetlejuice » (1988).
Quel rôle joue Winona Ryder dans « Beetlejuice Beetlejuice » (2024) ? | Lydia Deetz | Astrid | Delores | Callie | Margot
Dans quel film Winona Ryder joue-t-elle Lydia Deetz ? | Beetlejuice Beetlejuice | Dracula | Edward aux mains d'argent | Wonka | Barbie // Sorti en 2024.
Quel film réunit Michael Keaton et Winona Ryder ? | Beetlejuice Beetlejuice | Nosferatu | SOS Fantômes : L'Héritage | Barbie | Jungle Cruise // Sorti en 2024.
== fan,com,hor 2020 2 Beetlejuice Beetlejuice
Quelle actrice joue Astrid dans « Beetlejuice Beetlejuice » (2024) ? | Jenna Ortega | Winona Ryder | Monica Bellucci | Emily Blunt | Carrie Coon // Aussi dans « Scream » (2022).
Quel rôle joue Jenna Ortega dans « Beetlejuice Beetlejuice » (2024) ? | Astrid | Lydia Deetz | Delores | Phoebe | Holga
Quelle actrice joue Delores dans « Beetlejuice Beetlejuice » (2024) ? | Monica Bellucci | Winona Ryder | Jenna Ortega | Anya Taylor-Joy | Lily-Rose Depp // Aussi dans « Astérix et Obélix : Mission Cléopâtre » (2002).
Quel rôle joue Monica Bellucci dans « Beetlejuice Beetlejuice » (2024) ? | Delores | Lydia Deetz | Astrid | Elizabeth | Holga
Quel acteur joue Wolf Jackson dans « Beetlejuice Beetlejuice » (2024) ? | Willem Dafoe | Michael Keaton | Chris Pine | Bill Skarsgård | Oscar Isaac // Aussi dans « Spider-Man » (2002).
== hor 2020 2 Beetlejuice Beetlejuice
Quelle actrice joue à la fois dans « Beetlejuice Beetlejuice » et dans « Scream » ? | Jenna Ortega | Winona Ryder | Melissa Barrera | Margot Robbie | Lily-Rose Depp
== com 2020 3 Beetlejuice Beetlejuice
Quel acteur joue à la fois dans « Beetlejuice Beetlejuice » et dans « Pauvres créatures » ? | Willem Dafoe | Mark Ruffalo | Michael Keaton | Chris Pine | Ralph Fiennes
== fan,hor 2020 3 Beetlejuice Beetlejuice
Quel acteur joue à la fois dans « Beetlejuice Beetlejuice » et dans « Nosferatu » ? | Willem Dafoe | Nicholas Hoult | Michael Keaton | Paul Rudd | Romain Duris
== pol,dra 2020 1 Boîte noire
Quel acteur joue Mathieu Vasseur dans « Boîte noire » (2021) ? | Pierre Niney | André Dussollier | Swann Arlaud | Malik Frikah | Jérémie Renier // Aussi dans « Yves Saint Laurent » (2014).
Quel rôle joue Pierre Niney dans « Boîte noire » (2021) ? | Mathieu Vasseur | Philippe Rénier | Fred | Yohan | Daniel
Dans quel film Pierre Niney joue-t-il Mathieu Vasseur ? | Boîte noire | Le Comte de Monte-Cristo | Yves Saint Laurent | La Nuit du 12 | L'Amour ouf // Sorti en 2021.
Quel film réunit Pierre Niney et Lou de Laâge ? | Boîte noire | Novembre | La Nuit du 12 | Anatomie d'une chute | House of Gucci // Sorti en 2021.
== pol,dra 2020 2 Boîte noire
Quelle actrice joue Noémie dans « Boîte noire » (2021) ? | Lou de Laâge | Anaïs Demoustier | Lily Gladstone | Lady Gaga | Mallory Wanecque
Quel rôle joue Lou de Laâge dans « Boîte noire » (2021) ? | Noémie | Sandra | Héloïse | Ellie | Joséphine
Dans quel film Lou de Laâge joue-t-elle Noémie ? | Boîte noire | House of Gucci | Novembre | Killers of the Flower Moon | Anatomie d'une chute // Sorti en 2021.
Quel acteur joue Philippe Rénier dans « Boîte noire » (2021) ? | André Dussollier | Pierre Niney | Jesse Plemons | Jean Dujardin | Al Pacino // Aussi dans « 36 quai des Orfèvres » (2004).
Quel rôle joue André Dussollier dans « Boîte noire » (2021) ? | Philippe Rénier | Mathieu Vasseur | Daniel | Marco | Ernest Burkhart
== act 2020 1 Bullet Train
Quel acteur joue à la fois dans « Bullet Train » et dans « F1, le film » ? | Brad Pitt | Brian Tyree Henry | Javier Bardem | Ryan Reynolds | Ke Huy Quan
== act,com 2020 1 Bullet Train
Quel acteur joue Coccinelle dans « Bullet Train » (2022) ? | Brad Pitt | Aaron Taylor-Johnson | Brian Tyree Henry | Ryan Reynolds | Ke Huy Quan // Aussi dans « Mr. et Mrs. Smith » (2005).
Quel rôle joue Brad Pitt dans « Bullet Train » (2022) ? | Coccinelle | Tangerine | Lemon | Colt Seavers | Guy
Dans quel film Brad Pitt joue-t-il Coccinelle ? | Bullet Train | Seven | L'Armée des douze singes | The Fall Guy | Deadpool et Wolverine // Sorti en 2022.
Quel acteur joue Tangerine dans « Bullet Train » (2022) ? | Aaron Taylor-Johnson | Brad Pitt | Brian Tyree Henry | Ke Huy Quan | Hugh Jackman // Aussi dans « The Fall Guy » (2024).
Quel rôle joue Aaron Taylor-Johnson dans « Bullet Train » (2022) ? | Tangerine | Coccinelle | Lemon | Waymond Wang | Paradox
Dans quel film Aaron Taylor-Johnson joue-t-il Tangerine ? | Bullet Train | The Fall Guy | Everything Everywhere All at Once | Deadpool et Wolverine | Mourir peut attendre // Sorti en 2022.
Quel film réunit Brad Pitt et Aaron Taylor-Johnson ? | Bullet Train | Deadpool et Wolverine | Everything Everywhere All at Once | Dune, deuxième partie | Les Trois Mousquetaires : D'Artagnan // Sorti en 2022.
== act,com 2020 2 Bullet Train
Quelle actrice joue le Prince dans « Bullet Train » (2022) ? | Joey King | Michelle Yeoh | Jennifer Connelly | Sophia Ali | Jennifer Lawrence
Quel rôle joue Joey King dans « Bullet Train » (2022) ? | Le Prince | Jody Moreno | Deirdre | Wanda Maximoff | Phoebe
== com 2020 2 Bullet Train
Quel acteur joue à la fois dans « Bullet Train » et dans « Le Secret de la cité perdue » ? | Brad Pitt | Channing Tatum | Brian Tyree Henry | Matthew Macfadyen | Edward Norton
== act,com 2020 3 Bullet Train
Quel acteur joue Lemon dans « Bullet Train » (2022) ? | Brian Tyree Henry | Brad Pitt | Aaron Taylor-Johnson | Ryan Reynolds | Ke Huy Quan
Quel rôle joue Brian Tyree Henry dans « Bullet Train » (2022) ? | Lemon | Coccinelle | Tangerine | Waymond Wang | Colt Seavers
Quel acteur joue à la fois dans « Bullet Train » et dans « The Fall Guy » ? | Aaron Taylor-Johnson | Brian Tyree Henry | Brad Pitt | Hugh Jackman | Ke Huy Quan
== com,hor 2020 2 Coupez !
Quel acteur joue Rémi dans « Coupez ! » (2022) ? | Romain Duris | Finnegan Oldfield | Michael Keaton | Ralph Fiennes | Mark Ruffalo // Aussi dans « Les Trois Mousquetaires : D'Artagnan » (2023).
Quel rôle joue Romain Duris dans « Coupez ! » (2022) ? | Rémi | Raphaël | Tyler | Jules César | La créature
Dans quel film Romain Duris joue-t-il Rémi ? | Coupez ! | Le Règne animal | L'Auberge espagnole | Le Menu | Beetlejuice Beetlejuice // Sorti en 2022.
Quelle actrice joue Nadia dans « Coupez ! » (2022) ? | Bérénice Bejo | Demi Moore | Mckenna Grace | Olivia Colman | Keke Palmer // Aussi dans « The Artist » (2011).
Quel rôle joue Bérénice Bejo dans « Coupez ! » (2022) ? | Nadia | Lydia Deetz | Margot | Birdie Jay | Jody Moreno
Dans quel film Bérénice Bejo joue-t-elle Nadia ? | Coupez ! | OSS 117 : Le Caire, nid d'espions | The Artist | Beetlejuice Beetlejuice | Le Menu // Sorti en 2022.
Quel film réunit Romain Duris et Bérénice Bejo ? | Coupez ! | Le Menu | Beetlejuice Beetlejuice | Adieu les cons | En corps // Sorti en 2022.
== com,hor 2020 3 Coupez !
Quel acteur joue Raphaël dans « Coupez ! » (2022) ? | Finnegan Oldfield | Romain Duris | Willem Dafoe | Nicholas Hoult | Channing Tatum
Quel rôle joue Finnegan Oldfield dans « Coupez ! » (2022) ? | Raphaël | Rémi | Tyler | Joel | Benoit Blanc
== act,com,sf 2020 1 Deadpool et Wolverine
Quel acteur joue Deadpool dans « Deadpool et Wolverine » (2024) ? | Ryan Reynolds | Hugh Jackman | Matthew Macfadyen | Willem Dafoe | Brad Pitt // Aussi dans « Deadpool » (2016).
Quel acteur joue Wolverine dans « Deadpool et Wolverine » (2024) ? | Hugh Jackman | Ryan Reynolds | Matthew Macfadyen | Ke Huy Quan | Ryan Gosling // Aussi dans « X-Men » (2000).
Quel film réunit Ryan Reynolds et Hugh Jackman ? | Deadpool et Wolverine | Everything Everywhere All at Once | Bullet Train | Superman | Pauvres créatures // Sorti en 2024.
== com,sf 2020 1 Deadpool et Wolverine
Quel acteur joue à la fois dans « Deadpool et Wolverine » et dans « Free Guy » ? | Ryan Reynolds | Joe Keery | Matthew Macfadyen | Ke Huy Quan | Timothée Chalamet
== act,com,sf 2020 2 Deadpool et Wolverine
Quel acteur joue Paradox dans « Deadpool et Wolverine » (2024) ? | Matthew Macfadyen | Ryan Reynolds | Hugh Jackman | Timothée Chalamet | Joe Keery
Quel rôle joue Matthew Macfadyen dans « Deadpool et Wolverine » (2024) ? | Paradox | Waymond Wang | Jason Orlean | Coccinelle | Antwan
== fan,act 2020 1 Doctor Strange in the Multiverse of Madness
Quel acteur joue Stephen Strange dans « Doctor Strange in the Multiverse of Madness » (2022) ? | Benedict Cumberbatch | Benedict Wong | Michael Keaton | Gilles Lellouche | David Corenswet // Aussi dans « Spider-Man : No Way Home » (2021).
Quel film réunit Benedict Cumberbatch et Elizabeth Olsen ? | Doctor Strange in the Multiverse of Madness | Gladiator II | Une bataille après l'autre | Superman | Everything Everywhere All at Once // Sorti en 2022.
== fan,act 2020 2 Doctor Strange in the Multiverse of Madness
Quelle actrice joue Wanda Maximoff dans « Doctor Strange in the Multiverse of Madness » (2022) ? | Elizabeth Olsen | Xochitl Gomez | Jennifer Connelly | Halle Bailey | Emily Blunt
Quel rôle joue Elizabeth Olsen dans « Doctor Strange in the Multiverse of Madness » (2022) ? | Wanda Maximoff | America Chavez | Deirdre | Kat | Milady de Winter
Dans quel film Elizabeth Olsen joue-t-elle Wanda Maximoff ? | Doctor Strange in the Multiverse of Madness | Spider-Man : No Way Home | Gladiator II | Tenet | Deadpool et Wolverine // Sorti en 2022.
== act 2020 3 Doctor Strange in the Multiverse of Madness
Quel acteur joue à la fois dans « Doctor Strange in the Multiverse of Madness » et dans « Spider-Man : No Way Home » ? | Benedict Cumberbatch | Benedict Wong | Alfred Molina | Michael B. Jordan | Mads Mikkelsen
== fan,act 2020 3 Doctor Strange in the Multiverse of Madness
Quelle actrice joue America Chavez dans « Doctor Strange in the Multiverse of Madness » (2022) ? | Xochitl Gomez | Elizabeth Olsen | Hailee Steinfeld | Adèle Exarchopoulos | Connie Nielsen
Quel rôle joue Xochitl Gomez dans « Doctor Strange in the Multiverse of Madness » (2022) ? | America Chavez | Wanda Maximoff | Helena Shaw | Elphaba | Evelyn Wang
== sf,com 2020 1 Don't Look Up : Déni cosmique
Quel acteur joue Randall Mindy dans « Don't Look Up : Déni cosmique » (2021) ? | Leonardo DiCaprio | Jonah Hill | Ryan Reynolds | Ke Huy Quan | Mark Ruffalo // Aussi dans « Le Loup de Wall Street » (2013).
Quel rôle joue Leonardo DiCaprio dans « Don't Look Up : Déni cosmique » (2021) ? | Randall Mindy | Jason Orlean | Guy | Duncan Wedderburn | OJ Haywood
Dans quel film Leonardo DiCaprio joue-t-il Randall Mindy ? | Don't Look Up : Déni cosmique | Django Unchained | Once Upon a Time... in Hollywood | Deadpool et Wolverine | Pauvres créatures // Sorti en 2021.
Quelle actrice joue Kate Dibiasky dans « Don't Look Up : Déni cosmique » (2021) ? | Jennifer Lawrence | Meryl Streep | Cate Blanchett | Michelle Yeoh | Emma Stone // Aussi dans « Hunger Games » (2012).
Quel rôle joue Jennifer Lawrence dans « Don't Look Up : Déni cosmique » (2021) ? | Kate Dibiasky | La présidente Orlean | Brie Evantee | Deirdre | Margot
Dans quel film Jennifer Lawrence joue-t-elle Kate Dibiasky ? | Don't Look Up : Déni cosmique | Hunger Games | Free Guy | Everything Everywhere All at Once | Deadpool et Wolverine // Sorti en 2021.
Quel film réunit Leonardo DiCaprio et Jennifer Lawrence ? | Don't Look Up : Déni cosmique | Deadpool et Wolverine | Everything Everywhere All at Once | Free Guy | Pauvres créatures // Sorti en 2021.
== sf,com 2020 2 Don't Look Up : Déni cosmique
Quelle actrice joue la présidente Orlean dans « Don't Look Up : Déni cosmique » (2021) ? | Meryl Streep | Jennifer Lawrence | Cate Blanchett | Emma Stone | Michelle Yeoh // Aussi dans « Le Diable s'habille en Prada » (2006).
Quel rôle joue Meryl Streep dans « Don't Look Up : Déni cosmique » (2021) ? | La présidente Orlean | Kate Dibiasky | Brie Evantee | Deirdre | Bella Baxter
Quel acteur joue Jason Orlean dans « Don't Look Up : Déni cosmique » (2021) ? | Jonah Hill | Leonardo DiCaprio | Ryan Reynolds | Mark Ruffalo | Timothée Chalamet // Aussi dans « Le Loup de Wall Street » (2013).
Quel rôle joue Jonah Hill dans « Don't Look Up : Déni cosmique » (2021) ? | Jason Orlean | Randall Mindy | Guy | Duncan Wedderburn | Paradox
Quelle actrice joue Brie Evantee dans « Don't Look Up : Déni cosmique » (2021) ? | Cate Blanchett | Jennifer Lawrence | Meryl Streep | Jamie Lee Curtis | Jodie Comer // Aussi dans « Le Seigneur des anneaux : La Communauté de l'anneau » (2001).
== fan,ave,com 2020 1 Donjons & Dragons : L'Honneur des voleurs
Quel acteur joue Edgin dans « Donjons & Dragons : L'Honneur des voleurs » (2023) ? | Chris Pine | Hugh Grant | Justice Smith | Dwayne Johnson | Guillaume Canet // Aussi dans « Wonder Woman » (2017).
Quel rôle joue Chris Pine dans « Donjons & Dragons : L'Honneur des voleurs » (2023) ? | Edgin | Forge | Simon | Frank Wolff | Ken
Dans quel film Chris Pine joue-t-il Edgin ? | Donjons & Dragons : L'Honneur des voleurs | Wonder Woman | Jungle Cruise | Barbie | SOS Fantômes : L'Héritage // Sorti en 2023.
Quelle actrice joue Holga dans « Donjons & Dragons : L'Honneur des voleurs » (2023) ? | Michelle Rodriguez | Marion Cotillard | Carrie Coon | Olivia Colman | Jenna Ortega // Aussi dans « Resident Evil » (2002).
Quel rôle joue Michelle Rodriguez dans « Donjons & Dragons : L'Honneur des voleurs » (2023) ? | Holga | Lily Houghton | Lydia Deetz | Cléopâtre | Mme Scrubbit
Dans quel film Michelle Rodriguez joue-t-elle Holga ? | Donjons & Dragons : L'Honneur des voleurs | Fast and Furious | Resident Evil | Jungle Cruise | Barbie // Sorti en 2023.
Quel film réunit Chris Pine et Michelle Rodriguez ? | Donjons & Dragons : L'Honneur des voleurs | Jungle Cruise | Beetlejuice Beetlejuice | Le Secret de la cité perdue | Wonka // Sorti en 2023.
== fan,ave,com 2020 2 Donjons & Dragons : L'Honneur des voleurs
Quel acteur joue Forge dans « Donjons & Dragons : L'Honneur des voleurs » (2023) ? | Hugh Grant | Chris Pine | Justice Smith | Dwayne Johnson | Michael Keaton // Aussi dans « Wonka » (2023).
Quel rôle joue Hugh Grant dans « Donjons & Dragons : L'Honneur des voleurs » (2023) ? | Forge | Edgin | Simon | MacGregor Houghton | Gary Grooberson
== fan,com 2020 2 Donjons & Dragons : L'Honneur des voleurs
Quel acteur joue à la fois dans « Donjons & Dragons : L'Honneur des voleurs » et dans « Wonka » ? | Hugh Grant | Regé-Jean Page | Chris Pine | Jack Whitehall | Paul Rudd
== fan,ave,com 2020 3 Donjons & Dragons : L'Honneur des voleurs
Quel acteur joue Simon dans « Donjons & Dragons : L'Honneur des voleurs » (2023) ? | Justice Smith | Chris Pine | Hugh Grant | Dwayne Johnson | Ryan Gosling
Quel rôle joue Justice Smith dans « Donjons & Dragons : L'Honneur des voleurs » (2023) ? | Simon | Edgin | Forge | Le prince Joachim | Wolf Jackson
Quel acteur joue Xenk dans « Donjons & Dragons : L'Honneur des voleurs » (2023) ? | Regé-Jean Page | Chris Pine | Hugh Grant | Guillaume Canet | Ryan Gosling
== sf 2020 1 Dune
Quelle actrice joue à la fois dans « Dune » et dans « Spider-Man : No Way Home » ? | Zendaya | Rebecca Ferguson | Léa Seydoux | Phoebe Waller-Bridge | Elisabeth Moss
{Ver}{Soleil}Quel acteur franco-américain est le héros de ce film sur une planète de sable ? | Timothée Chalamet | Pierre Niney | Tom Holland | Austin Butler | Paul Mescal // « Dune ».
== sf,ave 2020 1 Dune
Quel acteur joue Paul Atréides dans « Dune » (2021) ? | Timothée Chalamet | Oscar Isaac | Jason Momoa | Austin Butler | Mark Ruffalo // Aussi dans « Dune, deuxième partie » (2024).
Quel rôle joue Timothée Chalamet dans « Dune » (2021) ? | Paul Atréides | Leto Atréides | Duncan Idaho | Stilgar | Jules César
Dans quel film Timothée Chalamet joue-t-il Paul Atréides ? | Dune | Un parfait inconnu | Wonka | Don't Look Up : Déni cosmique | Jungle Cruise // Sorti en 2021.
Quelle actrice joue Chani dans « Dune » (2021) ? | Zendaya | Rebecca Ferguson | Florence Pugh | Emily Blunt | Elizabeth Debicki // Aussi dans « Spider-Man : No Way Home » (2021).
Quel rôle joue Zendaya dans « Dune » (2021) ? | Chani | Dame Jessica | La princesse Irulan | MJ | Lucilla
Dans quel film Zendaya joue-t-elle Chani ? | Dune | Spider-Man : No Way Home | Free Guy | Everything Everywhere All at Once | Tenet // Sorti en 2021.
Quel film réunit Timothée Chalamet et Zendaya ? | Dune | Gladiator II | Les Trois Mousquetaires : D'Artagnan | Everything Everywhere All at Once | Invisible Man // Sorti en 2021.
== sf,ave 2020 2 Dune
Quelle actrice joue dame Jessica dans « Dune » (2021) ? | Rebecca Ferguson | Zendaya | Florence Pugh | Allison Williams | Keke Palmer
Quel rôle joue Rebecca Ferguson dans « Dune » (2021) ? | Dame Jessica | Chani | La princesse Irulan | Lucilla | Cady
Quel acteur joue Leto Atréides dans « Dune » (2021) ? | Oscar Isaac | Timothée Chalamet | Jason Momoa | Austin Butler | François Civil // Aussi dans « Drive » (2011).
Quel rôle joue Oscar Isaac dans « Dune » (2021) ? | Leto Atréides | Paul Atréides | Duncan Idaho | Feyd-Rautha | Harvey
== sf,ave 2020 3 Dune
Quel acteur joue Duncan Idaho dans « Dune » (2021) ? | Jason Momoa | Timothée Chalamet | Oscar Isaac | Austin Butler | Ke Huy Quan
Quel acteur joue le baron Harkonnen dans « Dune » (2021) ? | Stellan Skarsgård | Timothée Chalamet | Oscar Isaac | Javier Bardem | Joe Keery // Aussi dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012).
== sf,act 2020 1 Dune, deuxième partie
Quelle actrice joue à la fois dans « Dune, deuxième partie » et dans « Spider-Man : No Way Home » ? | Zendaya | Florence Pugh | Léa Seydoux | Michelle Yeoh | Sophia Ali
== sf,ave,act 2020 1 Dune, deuxième partie
Quel acteur joue Paul Atréides dans « Dune, deuxième partie » (2024) ? | Timothée Chalamet | Austin Butler | Javier Bardem | Oscar Isaac | Ke Huy Quan // Aussi dans « Dune » (2021).
Quel rôle joue Timothée Chalamet dans « Dune, deuxième partie » (2024) ? | Paul Atréides | Feyd-Rautha | Stilgar | Duncan Idaho | Nathan Drake
Dans quel film Timothée Chalamet joue-t-il Paul Atréides ? | Dune, deuxième partie | Wonka | Un parfait inconnu | Superman | Everything Everywhere All at Once // Sorti en 2024.
Quelle actrice joue Chani dans « Dune, deuxième partie » (2024) ? | Zendaya | Florence Pugh | Léa Seydoux | Eva Green | Rebecca Ferguson // Aussi dans « Dune » (2021).
Quel rôle joue Zendaya dans « Dune, deuxième partie » (2024) ? | Chani | La princesse Irulan | Margot Fenring | Dame Jessica | Milady de Winter
Dans quel film Zendaya joue-t-elle Chani ? | Dune, deuxième partie | Spider-Man : No Way Home | Superman | Uncharted | Indiana Jones et le Cadran de la destinée // Sorti en 2024.
Quel film réunit Timothée Chalamet et Zendaya ? | Dune, deuxième partie | Les Trois Mousquetaires : D'Artagnan | Indiana Jones et le Cadran de la destinée | Superman | Gladiator II // Sorti en 2024.
== sf,ave,act 2020 2 Dune, deuxième partie
Quel acteur joue Feyd-Rautha dans « Dune, deuxième partie » (2024) ? | Austin Butler | Timothée Chalamet | Javier Bardem | Tom Holland | Alfred Molina // Aussi dans « Elvis » (2022).
Quel rôle joue Austin Butler dans « Dune, deuxième partie » (2024) ? | Feyd-Rautha | Paul Atréides | Stilgar | Peter Parker | Nathan Drake
Quelle actrice joue la princesse Irulan dans « Dune, deuxième partie » (2024) ? | Florence Pugh | Zendaya | Léa Seydoux | Phoebe Waller-Bridge | Rebecca Ferguson // Aussi dans « Midsommar » (2019).
Quel rôle joue Florence Pugh dans « Dune, deuxième partie » (2024) ? | La princesse Irulan | Chani | Margot Fenring | Constance Bonacieux | Kat
Quel acteur joue Stilgar dans « Dune, deuxième partie » (2024) ? | Javier Bardem | Timothée Chalamet | Austin Butler | David Corenswet | Vincent Cassel // Aussi dans « F1, le film » (2025).
== act 2020 3 Dune, deuxième partie
Quel acteur joue à la fois dans « Dune, deuxième partie » et dans « F1, le film » ? | Javier Bardem | Timothée Chalamet | Austin Butler | Paul Mescal | Harrison Ford
== sf,ave,act 2020 3 Dune, deuxième partie
Quelle actrice joue Margot Fenring dans « Dune, deuxième partie » (2024) ? | Léa Seydoux | Zendaya | Florence Pugh | Michelle Yeoh | Rebecca Ferguson // Aussi dans « Mourir peut attendre » (2021).
== dra 2020 1 Elvis
Quel acteur joue Elvis Presley dans « Elvis » (2022) ? | Austin Butler | Tom Hanks | Willem Dafoe | Romain Duris | Swann Arlaud // Aussi dans « Dune, deuxième partie » (2024).
Quel acteur joue le colonel Parker dans « Elvis » (2022) ? | Tom Hanks | Austin Butler | Bastien Bouillon | François Civil | Edward Norton // Aussi dans « La Ligne verte » (1999).
Quel rôle joue Tom Hanks dans « Elvis » (2022) ? | Le colonel Parker | Duncan Wedderburn | Pierre Roche | Le colonel Lockjaw | Fred
Dans quel film Tom Hanks joue-t-il le colonel Parker ? | Elvis | Seul au monde | Philadelphia | Le Règne animal | Killers of the Flower Moon // Sorti en 2022.
Quel film réunit Austin Butler et Tom Hanks ? | Elvis | Boîte noire | Anatomie d'une chute | Une bataille après l'autre | Novembre // Sorti en 2022.
== dra 2020 2 Elvis
Quelle actrice joue Priscilla dans « Elvis » (2022) ? | Olivia DeJonge | Virginie Efira | Lou de Laâge | Monica Barbaro | Chase Infiniti
Quel rôle joue Olivia DeJonge dans « Elvis » (2022) ? | Priscilla | Élise | Mollie | Bella Baxter | Patrizia Reggiani
== com,dra 2020 2 En corps
Quelle actrice joue Élise dans « En corps » (2022) ? | Marion Barbeau | Carrie Coon | Teyana Taylor | Anaïs Demoustier | Monica Barbaro
Quel rôle joue Marion Barbeau dans « En corps » (2022) ? | Élise | Suze Trappet | Joan Baez | Julia | Le Prince
Dans quel film Marion Barbeau joue-t-elle Élise ? | En corps | Adieu les cons | Pauvres créatures | Glass Onion : Une histoire à couteaux tirés | Bullet Train // Sorti en 2022.
Quel film réunit Marion Barbeau et Hofesh Shechter ? | En corps | Adieu les cons | Pauvres créatures | Un parfait inconnu | Free Guy // Sorti en 2022.
== com,dra 2020 3 En corps
Quel acteur joue Henri dans « En corps » (2022) ? | Denis Podalydès | Hofesh Shechter | Pio Marmaï | Willem Dafoe | Albert Dupontel
Quel rôle joue Denis Podalydès dans « En corps » (2022) ? | Henri | Loïc | Godwin Baxter | Jean-Baptiste Cuchas | Trevor
Quel acteur joue Loïc dans « En corps » (2022) ? | Pio Marmaï | Hofesh Shechter | Denis Podalydès | Albert Dupontel | Mark Ruffalo // Aussi dans « Les Trois Mousquetaires : D'Artagnan » (2023).
Quel rôle joue Pio Marmaï dans « En corps » (2022) ? | Loïc | Henri | Godwin Baxter | Jean-Baptiste Cuchas | Émile
== pol 2020 1 Enola Holmes
Quelle actrice de « Stranger Things » joue la petite sœur de Sherlock Holmes ? | Millie Bobby Brown | Sadie Sink | Jenna Ortega | Natalia Dyer | Maya Hawke // « Enola Holmes ».
== pol,ave 2020 1 Enola Holmes
Quelle actrice joue Enola Holmes dans « Enola Holmes » (2020) ? | Millie Bobby Brown | Helena Bonham Carter | Lady Gaga | Janelle Monáe | Zoë Kravitz
Quel film réunit Millie Bobby Brown et Henry Cavill ? | Enola Holmes | Gladiator II | BAC Nord | Mort sur le Nil | Boîte noire // Sorti en 2020.
== pol,ave 2020 2 Enola Holmes
Quel acteur joue Sherlock Holmes dans « Enola Holmes » (2020) ? | Henry Cavill | Sam Claflin | Louis Partridge | Paul Mescal | Gilles Lellouche
Quel acteur joue Mycroft Holmes dans « Enola Holmes » (2020) ? | Sam Claflin | Henry Cavill | Louis Partridge | François Civil | Timothée Chalamet
Quelle actrice joue Eudoria Holmes dans « Enola Holmes » (2020) ? | Helena Bonham Carter | Millie Bobby Brown | Lily Gladstone | Florence Pugh | Mallory Wanecque // Aussi dans « Le Discours d'un roi » (2011).
== pol,ave 2020 3 Enola Holmes
Quel acteur joue Tewkesbury dans « Enola Holmes » (2020) ? | Louis Partridge | Henry Cavill | Sam Claflin | Timothée Chalamet | Javier Bardem
== sf,com,act 2020 1 Everything Everywhere All at Once
Quelle actrice joue Evelyn Wang dans « Everything Everywhere All at Once » (2022) ? | Michelle Yeoh | Jamie Lee Curtis | Stephanie Hsu | Joey King | Emma Stone // Aussi dans « Wicked » (2024).
Quel rôle joue Michelle Yeoh dans « Everything Everywhere All at Once » (2022) ? | Evelyn Wang | Deirdre | Joy | Molotov Girl | La présidente Orlean
Dans quel film Michelle Yeoh joue-t-elle Evelyn Wang ? | Everything Everywhere All at Once | Wicked | Deadpool et Wolverine | Tenet | Dune, deuxième partie // Sorti en 2022.
Quel acteur joue Waymond Wang dans « Everything Everywhere All at Once » (2022) ? | Ke Huy Quan | Hugh Jackman | Jonah Hill | Ryan Reynolds | Brad Pitt // Aussi dans « Indiana Jones et le Temple maudit » (1984).
Quel rôle joue Ke Huy Quan dans « Everything Everywhere All at Once » (2022) ? | Waymond Wang | Paradox | Guy | Colt Seavers | Peter Parker
Dans quel film Ke Huy Quan joue-t-il Waymond Wang ? | Everything Everywhere All at Once | Indiana Jones et le Temple maudit | Les Goonies | Deadpool et Wolverine | Dune, deuxième partie // Sorti en 2022.
Quel film réunit Michelle Yeoh et Ke Huy Quan ? | Everything Everywhere All at Once | Deadpool et Wolverine | Dune, deuxième partie | Tenet | Pauvres créatures // Sorti en 2022.
== sf 2020 2 Everything Everywhere All at Once
Quel enfant acteur des années 80 a reçu l'Oscar pour « Everything Everywhere All at Once » ? | Ke Huy Quan | Corey Feldman | Macaulay Culkin | Sean Astin | Ralph Macchio // Il jouait Demi-Lune dans « Indiana Jones » et Data dans « Les Goonies ».
== sf,com,act 2020 2 Everything Everywhere All at Once
Quelle actrice joue Deirdre dans « Everything Everywhere All at Once » (2022) ? | Jamie Lee Curtis | Michelle Yeoh | Stephanie Hsu | Florence Pugh | Joey King // Aussi dans « Halloween, la nuit des masques » (1978).
Quel rôle joue Jamie Lee Curtis dans « Everything Everywhere All at Once » (2022) ? | Deirdre | Evelyn Wang | Joy | MJ | La princesse Irulan
== sf,com,act 2020 3 Everything Everywhere All at Once
Quelle actrice joue Joy dans « Everything Everywhere All at Once » (2022) ? | Stephanie Hsu | Michelle Yeoh | Jamie Lee Curtis | Rachel Brosnahan | Elizabeth Debicki
Quel rôle joue Stephanie Hsu dans « Everything Everywhere All at Once » (2022) ? | Joy | Evelyn Wang | Deirdre | Kat | Jody Moreno
== act,dra 2020 1 F1, le film
Quel acteur joue Sonny Hayes dans « F1, le film » (2025) ? | Brad Pitt | Damson Idris | Javier Bardem | Tom Cruise | Joaquin Phoenix // Aussi dans « Ocean's Eleven » (2001).
Quel rôle joue Brad Pitt dans « F1, le film » (2025) ? | Sonny Hayes | Joshua Pearce | Ruben Cervantes | Paul Barras | Rooster
Dans quel film Brad Pitt joue-t-il Sonny Hayes ? | F1, le film | World War Z | L'Étrange Histoire de Benjamin Button | Napoléon | Une bataille après l'autre // Sorti en 2025.
Quel film réunit Brad Pitt et Damson Idris ? | F1, le film | Top Gun : Maverick | Napoléon | Une bataille après l'autre | The Batman // Sorti en 2025.
== act,dra 2020 2 F1, le film
Quel acteur joue Joshua Pearce dans « F1, le film » (2025) ? | Damson Idris | Brad Pitt | Javier Bardem | Joaquin Phoenix | Sean Penn
Quel rôle joue Damson Idris dans « F1, le film » (2025) ? | Joshua Pearce | Sonny Hayes | Ruben Cervantes | Bob Ferguson | Paul Barras
Dans quel film Damson Idris joue-t-il Joshua Pearce ? | F1, le film | Top Gun : Maverick | Une bataille après l'autre | Napoléon | En corps // Sorti en 2025.
Quel acteur joue Ruben Cervantes dans « F1, le film » (2025) ? | Javier Bardem | Brad Pitt | Damson Idris | Leonardo DiCaprio | Tom Cruise // Aussi dans « La Petite Sirène » (2023).
Quel rôle joue Javier Bardem dans « F1, le film » (2025) ? | Ruben Cervantes | Sonny Hayes | Joshua Pearce | Bob Ferguson | Rooster
== act,dra 2020 3 F1, le film
Quelle actrice joue Kate McKenna dans « F1, le film » (2025) ? | Kerry Condon | Teyana Taylor | Joey King | Marion Barbeau | Lyna Khoudri
Quel rôle joue Kerry Condon dans « F1, le film » (2025) ? | Kate McKenna | Joséphine | Perfidia | Mollie | Élise
== hor,fan,dra 2020 1 Frankenstein
Quel acteur joue Victor Frankenstein dans « Frankenstein » (2025) ? | Oscar Isaac | Jacob Elordi | Christoph Waltz | Romain Duris | Bill Skarsgård // Aussi dans « Dune » (2021).
Quel film réunit Oscar Isaac et Jacob Elordi ? | Frankenstein | Le Règne animal | Beetlejuice Beetlejuice | Nosferatu | Doctor Strange in the Multiverse of Madness // Sorti en 2025.
== hor,fan,dra 2020 2 Frankenstein
Quel acteur joue la créature dans « Frankenstein » (2025) ? | Jacob Elordi | Oscar Isaac | Christoph Waltz | Romain Duris | Michael Keaton
Quel rôle joue Jacob Elordi dans « Frankenstein » (2025) ? | La créature | Harlander | Thomas Hutter | Fix | Ernest Burkhart
Dans quel film Jacob Elordi joue-t-il la créature ? | Frankenstein | Beetlejuice Beetlejuice | Nosferatu | Le Règne animal | Smile // Sorti en 2025.
Quelle actrice joue Elizabeth dans « Frankenstein » (2025) ? | Mia Goth | Winona Ryder | Lou de Laâge | Teyana Taylor | Bérénice Bejo // Aussi dans « Pearl » (2022).
Quel rôle joue Mia Goth dans « Frankenstein » (2025) ? | Elizabeth | Lydia Deetz | Emerald Haywood | Willa | Rose Cotter
Quel acteur joue Harlander dans « Frankenstein » (2025) ? | Christoph Waltz | Oscar Isaac | Jacob Elordi | Nicholas Hoult | Michael Keaton // Aussi dans « Django Unchained » (2013).
Quel rôle joue Christoph Waltz dans « Frankenstein » (2025) ? | Harlander | La créature | François | Le comte Orlok | Bob Ferguson
== sf,com 2020 1 Free Guy
Quel acteur joue Guy dans « Free Guy » (2021) ? | Ryan Reynolds | Taika Waititi | Joe Keery | Willem Dafoe | Ke Huy Quan // Aussi dans « Deadpool et Wolverine » (2024).
Quel rôle joue Ryan Reynolds dans « Free Guy » (2021) ? | Guy | Antwan | Keys | Jason Orlean | Paradox
Dans quel film Ryan Reynolds joue-t-il Guy ? | Free Guy | Deadpool et Wolverine | Deadpool | Pauvres créatures | Don't Look Up : Déni cosmique // Sorti en 2021.
Quel film réunit Ryan Reynolds et Jodie Comer ? | Free Guy | Everything Everywhere All at Once | Don't Look Up : Déni cosmique | Pauvres créatures | En corps // Sorti en 2021.
== sf,com 2020 2 Free Guy
Quelle actrice joue Molotov Girl dans « Free Guy » (2021) ? | Jodie Comer | Michelle Yeoh | Emma Stone | Jennifer Lawrence | Janelle Monáe
Quel rôle joue Jodie Comer dans « Free Guy » (2021) ? | Molotov Girl | Bella Baxter | Brie Evantee | Joy | Chani
Dans quel film Jodie Comer joue-t-elle Molotov Girl ? | Free Guy | Pauvres créatures | Don't Look Up : Déni cosmique | Deadpool et Wolverine | Everything Everywhere All at Once // Sorti en 2021.
Quel acteur joue Antwan dans « Free Guy » (2021) ? | Taika Waititi | Ryan Reynolds | Joe Keery | Mark Ruffalo | Leonardo DiCaprio
Quel rôle joue Taika Waititi dans « Free Guy » (2021) ? | Antwan | Guy | Keys | Waymond Wang | Duncan Wedderburn
== sf,com 2020 3 Free Guy
Quel acteur joue Keys dans « Free Guy » (2021) ? | Joe Keery | Ryan Reynolds | Taika Waititi | Matthew Macfadyen | Leonardo DiCaprio
Quel rôle joue Joe Keery dans « Free Guy » (2021) ? | Keys | Guy | Antwan | Godwin Baxter | Randall Mindy
== act,ave 2020 1 Gladiator II
Quel acteur joue Lucius dans « Gladiator II » (2024) ? | Paul Mescal | Pedro Pascal | Denzel Washington | Mads Mikkelsen | Vincent Cassel
Quel rôle joue Paul Mescal dans « Gladiator II » (2024) ? | Lucius | Acacius | Macrinus | Feyd-Rautha | Aramis
Dans quel film Paul Mescal joue-t-il Lucius ? | Gladiator II | Indiana Jones et le Cadran de la destinée | Les Trois Mousquetaires : D'Artagnan | Dune, deuxième partie | Uncharted // Sorti en 2024.
Quel film réunit Paul Mescal et Pedro Pascal ? | Gladiator II | Uncharted | Indiana Jones et le Cadran de la destinée | Dune, deuxième partie | Les Trois Mousquetaires : D'Artagnan // Sorti en 2024.
== act,ave 2020 2 Gladiator II
Quel acteur joue Acacius dans « Gladiator II » (2024) ? | Pedro Pascal | Paul Mescal | Denzel Washington | Tom Holland | Timothée Chalamet
Quel rôle joue Pedro Pascal dans « Gladiator II » (2024) ? | Acacius | Lucius | Macrinus | Paul Atréides | Aramis
Dans quel film Pedro Pascal joue-t-il Acacius ? | Gladiator II | Les Trois Mousquetaires : D'Artagnan | Indiana Jones et le Cadran de la destinée | Dune, deuxième partie | Uncharted // Sorti en 2024.
Quel acteur joue Macrinus dans « Gladiator II » (2024) ? | Denzel Washington | Paul Mescal | Pedro Pascal | Harrison Ford | Mark Wahlberg // Aussi dans « American Gangster » (2007).
Quel rôle joue Denzel Washington dans « Gladiator II » (2024) ? | Macrinus | Lucius | Acacius | Jürgen Voller | Paul Atréides
Quelle actrice joue Lucilla dans « Gladiator II » (2024) ? | Connie Nielsen | Eva Green | Léa Seydoux | Zendaya | Teyana Taylor // Aussi dans « Wonder Woman » (2017).
Quel rôle joue Connie Nielsen dans « Gladiator II » (2024) ? | Lucilla | Milady de Winter | Chani | Helena Shaw | Jody Moreno
== pol,com 2020 1 Glass Onion : Une histoire à couteaux tirés
Quel acteur joue Benoit Blanc dans « Glass Onion : Une histoire à couteaux tirés » (2022) ? | Daniel Craig | Edward Norton | Dave Bautista | François Civil | Swann Arlaud // Aussi dans « Tomb Raider » (2001).
Quel rôle joue Daniel Craig dans « Glass Onion : Une histoire à couteaux tirés » (2022) ? | Benoit Blanc | Miles Bron | Duke Cody | Frank Wolff | Yohan
Dans quel film Daniel Craig joue-t-il Benoit Blanc ? | Glass Onion : Une histoire à couteaux tirés | Casino Royale | Tomb Raider | En corps | Un p'tit truc en plus // Sorti en 2022.
Quel acteur joue Miles Bron dans « Glass Onion : Une histoire à couteaux tirés » (2022) ? | Edward Norton | Daniel Craig | Dave Bautista | Ralph Fiennes | Michael Keaton // Aussi dans « Un parfait inconnu » (2024).
Quel rôle joue Edward Norton dans « Glass Onion : Une histoire à couteaux tirés » (2022) ? | Miles Bron | Benoit Blanc | Duke Cody | Raphaël | Clotaire
Dans quel film Edward Norton joue-t-il Miles Bron ? | Glass Onion : Une histoire à couteaux tirés | Un parfait inconnu | Boîte noire | BAC Nord | Un p'tit truc en plus // Sorti en 2022.
Quel film réunit Daniel Craig et Edward Norton ? | Glass Onion : Une histoire à couteaux tirés | Barbie | Le Menu | Jungle Cruise | Adieu les cons // Sorti en 2022.
== pol,com 2020 2 Glass Onion : Une histoire à couteaux tirés
Quelle actrice joue Andi Brand dans « Glass Onion : Une histoire à couteaux tirés » (2022) ? | Janelle Monáe | Kate Hudson | Olivia Colman | Marion Cotillard | Laure Calamy
Quel rôle joue Janelle Monáe dans « Glass Onion : Une histoire à couteaux tirés » (2022) ? | Andi Brand | Birdie Jay | Noémie | Loretta Sage | Suze Trappet
Quel acteur joue Duke Cody dans « Glass Onion : Une histoire à couteaux tirés » (2022) ? | Dave Bautista | Daniel Craig | Edward Norton | Bouli Lanners | Gilles Lellouche // Aussi dans « Les Gardiens de la Galaxie » (2014).
Quel rôle joue Dave Bautista dans « Glass Onion : Une histoire à couteaux tirés » (2022) ? | Duke Cody | Benoit Blanc | Miles Bron | Rémi | Marco
== pol,com 2020 3 Glass Onion : Une histoire à couteaux tirés
Quelle actrice joue Birdie Jay dans « Glass Onion : Une histoire à couteaux tirés » (2022) ? | Kate Hudson | Janelle Monáe | Jenna Ortega | Bérénice Bejo | Joey King
== pol,dra 2020 1 House of Gucci
Quelle actrice joue Patrizia Reggiani dans « House of Gucci » (2021) ? | Lady Gaga | Anaïs Demoustier | Lily Gladstone | Mallory Wanecque | Lou de Laâge // Aussi dans « A Star Is Born » (2018).
Quel rôle joue Lady Gaga dans « House of Gucci » (2021) ? | Patrizia Reggiani | Mollie | Noémie | Inès | Jackie
Dans quel film Lady Gaga joue-t-elle Patrizia Reggiani ? | House of Gucci | A Star Is Born | Anatomie d'une chute | La Nuit du 12 | Killers of the Flower Moon // Sorti en 2021.
Quel acteur joue Maurizio Gucci dans « House of Gucci » (2021) ? | Adam Driver | Al Pacino | Jared Leto | Antoine Reinartz | Malik Frikah // Aussi dans « Star Wars : Le Réveil de la Force » (2015).
Quel film réunit Lady Gaga et Adam Driver ? | House of Gucci | Novembre | Anatomie d'une chute | L'Amour ouf | Killers of the Flower Moon // Sorti en 2021.
== pol,dra 2020 2 House of Gucci
Quel acteur joue Aldo Gucci dans « House of Gucci » (2021) ? | Al Pacino | Adam Driver | Jared Leto | François Civil | Jérémie Renier // Aussi dans « Un après-midi de chien » (1975).
Quel acteur joue Paolo Gucci dans « House of Gucci » (2021) ? | Jared Leto | Adam Driver | Al Pacino | Milo Machado-Graner | Pierre Niney // Aussi dans « Blade Runner 2049 » (2017).
Quel acteur joue Rodolfo Gucci dans « House of Gucci » (2021) ? | Jeremy Irons | Adam Driver | Al Pacino | Jean Dujardin | Pierre Niney // Aussi dans « Une journée en enfer » (1995).
== ave 2020 1 Indiana Jones et le Cadran de la destinée
Quel âge avait Harrison Ford à la sortie du dernier « Indiana Jones », en 2023 ? | Environ 80 ans | Environ 50 ans | Environ 60 ans | Environ 70 ans | Environ 90 ans // Il est né le 13 juillet 1942.
== ave,act 2020 1 Indiana Jones et le Cadran de la destinée
Quel acteur joue Indiana Jones dans « Indiana Jones et le Cadran de la destinée » (2023) ? | Harrison Ford | Mads Mikkelsen | Antonio Banderas | Pio Marmaï | Timothée Chalamet // Aussi dans « Les Aventuriers de l'arche perdue » (1981).
Quel film réunit Harrison Ford et Phoebe Waller-Bridge ? | Indiana Jones et le Cadran de la destinée | Uncharted | Les Trois Mousquetaires : D'Artagnan | Dune, deuxième partie | Gladiator II // Sorti en 2023.
== ave,act 2020 2 Indiana Jones et le Cadran de la destinée
Quelle actrice joue Helena Shaw dans « Indiana Jones et le Cadran de la destinée » (2023) ? | Phoebe Waller-Bridge | Zendaya | Sophia Ali | Connie Nielsen | Eva Green
Quel rôle joue Phoebe Waller-Bridge dans « Indiana Jones et le Cadran de la destinée » (2023) ? | Helena Shaw | Milady de Winter | Chloe Frazer | Lucilla | Chani
Dans quel film Phoebe Waller-Bridge joue-t-elle Helena Shaw ? | Indiana Jones et le Cadran de la destinée | Gladiator II | Dune, deuxième partie | Les Trois Mousquetaires : D'Artagnan | Uncharted // Sorti en 2023.
Quel acteur joue Jürgen Voller dans « Indiana Jones et le Cadran de la destinée » (2023) ? | Mads Mikkelsen | Harrison Ford | Tom Holland | Austin Butler | François Civil // Aussi dans « Casino Royale » (2006).
Quel rôle joue Mads Mikkelsen dans « Indiana Jones et le Cadran de la destinée » (2023) ? | Jürgen Voller | Paul Atréides | Aramis | Nathan Drake | Lucius
== hor,sf 2020 1 Invisible Man
Quelle actrice joue Cecilia Kass dans « Invisible Man » (2020) ? | Elisabeth Moss | Violet McGraw | Keke Palmer | Demi Moore | Zendaya
Quel rôle joue Elisabeth Moss dans « Invisible Man » (2020) ? | Cecilia Kass | Emerald Haywood | Sue | Gemma | Rose Cotter
Dans quel film Elisabeth Moss joue-t-elle Cecilia Kass ? | Invisible Man | Nope | M3GAN | The Substance | Everything Everywhere All at Once // Sorti en 2020.
Quel film réunit Elisabeth Moss et Oliver Jackson-Cohen ? | Invisible Man | The Substance | Nope | M3GAN | Nosferatu // Sorti en 2020.
== hor,sf 2020 2 Invisible Man
Quel acteur joue Adrian Griffin dans « Invisible Man » (2020) ? | Oliver Jackson-Cohen | Daniel Kaluuya | Hugh Jackman | Timothée Chalamet | Michael B. Jordan
Quel rôle joue Oliver Jackson-Cohen dans « Invisible Man » (2020) ? | Adrian Griffin | OJ Haywood | Le chef Slowik | Wolf Jackson | Waymond Wang
Dans quel film Oliver Jackson-Cohen joue-t-il Adrian Griffin ? | Invisible Man | The Substance | M3GAN | Nope | Coupez ! // Sorti en 2020.
== ave,com,fan 2020 1 Jungle Cruise
Quel acteur joue Frank Wolff dans « Jungle Cruise » (2021) ? | Dwayne Johnson | Jack Whitehall | Jesse Plemons | Chris Pine | Channing Tatum // Aussi dans « Jumanji : Bienvenue dans la jungle » (2017).
Quel rôle joue Dwayne Johnson dans « Jungle Cruise » (2021) ? | Frank Wolff | MacGregor Houghton | Le prince Joachim | Forge | Ken
Dans quel film Dwayne Johnson joue-t-il Frank Wolff ? | Jungle Cruise | Jumanji : Bienvenue dans la jungle | Donjons & Dragons : L'Honneur des voleurs | Barbie | Astérix et Obélix : L'Empire du Milieu // Sorti en 2021.
Quelle actrice joue Lily Houghton dans « Jungle Cruise » (2021) ? | Emily Blunt | Michelle Rodriguez | Marion Cotillard | Jenna Ortega | Calah Lane // Aussi dans « Le Diable s'habille en Prada » (2006).
Quel rôle joue Emily Blunt dans « Jungle Cruise » (2021) ? | Lily Houghton | Holga | Gloria | Mme Scrubbit | Phoebe
Dans quel film Emily Blunt joue-t-elle Lily Houghton ? | Jungle Cruise | Oppenheimer | Le Diable s'habille en Prada | Donjons & Dragons : L'Honneur des voleurs | Barbie // Sorti en 2021.
Quel film réunit Dwayne Johnson et Emily Blunt ? | Jungle Cruise | Donjons & Dragons : L'Honneur des voleurs | Barbie | Astérix et Obélix : L'Empire du Milieu | Beetlejuice Beetlejuice // Sorti en 2021.
== ave,com,fan 2020 2 Jungle Cruise
Quel acteur joue MacGregor Houghton dans « Jungle Cruise » (2021) ? | Jack Whitehall | Dwayne Johnson | Jesse Plemons | Chris Pine | Channing Tatum
Quel rôle joue Jack Whitehall dans « Jungle Cruise » (2021) ? | MacGregor Houghton | Frank Wolff | Le prince Joachim | Edgin | Abigail Fairfax
Quel acteur joue le prince Joachim dans « Jungle Cruise » (2021) ? | Jesse Plemons | Dwayne Johnson | Jack Whitehall | Chris Pine | Paul Rudd // Aussi dans « Killers of the Flower Moon » (2023).
Quel rôle joue Jesse Plemons dans « Jungle Cruise » (2021) ? | Le prince Joachim | Frank Wolff | MacGregor Houghton | Edgin | Jules César
== dra 2020 1 Killers of the Flower Moon
Quel acteur joue à la fois dans « Killers of the Flower Moon » et dans « Une bataille après l'autre » ? | Leonardo DiCaprio | Robert De Niro | Benicio del Toro | Pierre Niney | Swann Arlaud
== pol,dra 2020 1 Killers of the Flower Moon
Quel acteur joue Ernest Burkhart dans « Killers of the Flower Moon » (2023) ? | Leonardo DiCaprio | Robert De Niro | Jesse Plemons | Pierre Niney | Adam Driver // Aussi dans « Shutter Island » (2010).
Quel rôle joue Leonardo DiCaprio dans « Killers of the Flower Moon » (2023) ? | Ernest Burkhart | William Hale | Tom White | Clotaire | Mathieu Vasseur
Dans quel film Leonardo DiCaprio joue-t-il Ernest Burkhart ? | Killers of the Flower Moon | Django Unchained | Une bataille après l'autre | La Nuit du 12 | House of Gucci // Sorti en 2023.
Quel film réunit Leonardo DiCaprio et Lily Gladstone ? | Killers of the Flower Moon | La Nuit du 12 | Novembre | L'Amour ouf | House of Gucci // Sorti en 2023.
== pol,dra 2020 2 Killers of the Flower Moon
Quelle actrice joue Mollie dans « Killers of the Flower Moon » (2023) ? | Lily Gladstone | Anaïs Demoustier | Adèle Exarchopoulos | Lady Gaga | Kerry Condon
Quel rôle joue Lily Gladstone dans « Killers of the Flower Moon » (2023) ? | Mollie | Noémie | Patrizia Reggiani | Sandra | Inès
Dans quel film Lily Gladstone joue-t-elle Mollie ? | Killers of the Flower Moon | La Nuit du 12 | Boîte noire | L'Amour ouf | Novembre // Sorti en 2023.
Quel acteur joue William Hale dans « Killers of the Flower Moon » (2023) ? | Robert De Niro | Leonardo DiCaprio | Jesse Plemons | Bastien Bouillon | Swann Arlaud // Aussi dans « Joker » (2019).
Quel rôle joue Robert De Niro dans « Killers of the Flower Moon » (2023) ? | William Hale | Ernest Burkhart | Tom White | Mathieu Vasseur | Maître Vincent Renzi
Quel acteur joue Tom White dans « Killers of the Flower Moon » (2023) ? | Jesse Plemons | Leonardo DiCaprio | Robert De Niro | Malik Frikah | Jean Dujardin // Aussi dans « Jungle Cruise » (2021).
Quel rôle joue Jesse Plemons dans « Killers of the Flower Moon » (2023) ? | Tom White | Ernest Burkhart | William Hale | Maître Vincent Renzi | Philippe Rénier
== dra,pol 2020 1 L'Amour ouf
Quel acteur joue Clotaire dans « L'Amour ouf » (2024) ? | François Civil | Malik Frikah | Benoît Poelvoorde | Al Pacino | Pierre Niney // Aussi dans « Les Trois Mousquetaires : D'Artagnan » (2023).
Quel rôle joue François Civil dans « L'Amour ouf » (2024) ? | Clotaire | Clotaire adolescent | La Brosse | Fred | Maître Vincent Renzi
Dans quel film François Civil joue-t-il Clotaire ? | L'Amour ouf | Les Trois Mousquetaires : D'Artagnan | BAC Nord | Anatomie d'une chute | House of Gucci // Sorti en 2024.
Quelle actrice joue Jackie dans « L'Amour ouf » (2024) ? | Adèle Exarchopoulos | Mallory Wanecque | Lou de Laâge | Anaïs Demoustier | Lady Gaga // Aussi dans « Le Règne animal » (2023).
Quel rôle joue Adèle Exarchopoulos dans « L'Amour ouf » (2024) ? | Jackie | Jackie adolescente | Noémie | Sandra | Mollie
Dans quel film Adèle Exarchopoulos joue-t-elle Jackie ? | L'Amour ouf | Le Règne animal | BAC Nord | La Nuit du 12 | Novembre // Sorti en 2024.
Quel film réunit François Civil et Adèle Exarchopoulos ? | L'Amour ouf | Novembre | La Nuit du 12 | Anatomie d'une chute | Killers of the Flower Moon // Sorti en 2024.
== dra,pol 2020 2 L'Amour ouf
Quelle actrice joue Jackie adolescente dans « L'Amour ouf » (2024) ? | Mallory Wanecque | Adèle Exarchopoulos | Lily Gladstone | Sandra Hüller | Anaïs Demoustier
Quel rôle joue Mallory Wanecque dans « L'Amour ouf » (2024) ? | Jackie adolescente | Jackie | Héloïse | Patrizia Reggiani | Sandra
== dra,pol 2020 3 L'Amour ouf
Quel acteur joue Clotaire adolescent dans « L'Amour ouf » (2024) ? | Malik Frikah | François Civil | Benoît Poelvoorde | Adam Driver | Jérémie Renier
Quel rôle joue Malik Frikah dans « L'Amour ouf » (2024) ? | Clotaire adolescent | Clotaire | La Brosse | L'avocat général | Marceau
Quel acteur joue la Brosse dans « L'Amour ouf » (2024) ? | Benoît Poelvoorde | François Civil | Malik Frikah | Jean Dujardin | Jared Leto
== pol,dra 2020 1 La Nuit du 12
Quel acteur joue Yohan dans « La Nuit du 12 » (2022) ? | Bastien Bouillon | Bouli Lanners | Malik Frikah | Jean Dujardin | Leonardo DiCaprio // Aussi dans « Le Comte de Monte-Cristo » (2024).
Quel rôle joue Bastien Bouillon dans « La Nuit du 12 » (2022) ? | Yohan | Marceau | Daniel | Clotaire | Philippe Rénier
Dans quel film Bastien Bouillon joue-t-il Yohan ? | La Nuit du 12 | Le Comte de Monte-Cristo | Monsieur Aznavour | Novembre | L'Amour ouf // Sorti en 2022.
Quel film réunit Bastien Bouillon et Bouli Lanners ? | La Nuit du 12 | Boîte noire | House of Gucci | L'Amour ouf | Anatomie d'une chute // Sorti en 2022.
== dra 2020 2 La Nuit du 12
Quel acteur joue à la fois dans « La Nuit du 12 » et dans « Monsieur Aznavour » ? | Bastien Bouillon | Bouli Lanners | Tahar Rahim | André Dussollier | Malik Frikah
== pol,dra 2020 2 La Nuit du 12
Quel acteur joue Marceau dans « La Nuit du 12 » (2022) ? | Bouli Lanners | Bastien Bouillon | Adam Driver | André Dussollier | François Civil
Quel rôle joue Bouli Lanners dans « La Nuit du 12 » (2022) ? | Marceau | Yohan | Marco | William Hale | Clotaire adolescent
Dans quel film Bouli Lanners joue-t-il Marceau ? | La Nuit du 12 | Anatomie d'une chute | House of Gucci | Boîte noire | Killers of the Flower Moon // Sorti en 2022.
== fan 2020 1 La Petite Sirène
Quelle actrice joue Ariel dans « La Petite Sirène » (2023) ? | Halle Bailey | Melissa McCarthy | Olivia Colman | Michelle Rodriguez | Ariana Grande
Quel rôle joue Halle Bailey dans « La Petite Sirène » (2023) ? | Ariel | Ursula | Noodle | Lydia Deetz | Elphaba
Dans quel film Halle Bailey joue-t-elle Ariel ? | La Petite Sirène | Beetlejuice Beetlejuice | Donjons & Dragons : L'Honneur des voleurs | Wicked | Barbie // Sorti en 2023.
Quelle actrice joue Ursula dans « La Petite Sirène » (2023) ? | Melissa McCarthy | Halle Bailey | Lily-Rose Depp | Olivia Colman | Mia Goth // Aussi dans « Mes meilleures amies » (2011).
Quel rôle joue Melissa McCarthy dans « La Petite Sirène » (2023) ? | Ursula | Ariel | Lydia Deetz | Elizabeth | Glinda
Dans quel film Melissa McCarthy joue-t-elle Ursula ? | La Petite Sirène | Mes meilleures amies | Jungle Cruise | Donjons & Dragons : L'Honneur des voleurs | Wicked // Sorti en 2023.
Quel film réunit Halle Bailey et Melissa McCarthy ? | La Petite Sirène | Frankenstein | Wonka | Barbie | Nosferatu // Sorti en 2023.
== fan 2020 2 La Petite Sirène
Quel acteur joue le roi Triton dans « La Petite Sirène » (2023) ? | Javier Bardem | Jonah Hauer-King | Benedict Cumberbatch | Jeff Goldblum | Paul Kircher // Aussi dans « No Country for Old Men » (2007).
Quel rôle joue Javier Bardem dans « La Petite Sirène » (2023) ? | Le roi Triton | Le prince Éric | Gary Grooberson | Émile | Thomas Hutter
== fan 2020 3 La Petite Sirène
Quel acteur joue le prince Éric dans « La Petite Sirène » (2023) ? | Jonah Hauer-King | Javier Bardem | Benedict Cumberbatch | Bill Skarsgård | Jeff Goldblum
Quel rôle joue Jonah Hauer-King dans « La Petite Sirène » (2023) ? | Le prince Éric | Le roi Triton | Gary Grooberson | François | Le comte Orlok
== ave 2020 1 Le Comte de Monte-Cristo
{Château}{Diamant}Quel acteur s'évade du château d'If en 2024 ? | Pierre Niney | François Civil | Romain Duris | Vincent Cassel | Jean Dujardin // « Le Comte de Monte-Cristo ».
== ave,dra 2020 1 Le Comte de Monte-Cristo
Quel acteur joue Edmond Dantès dans « Le Comte de Monte-Cristo » (2024) ? | Pierre Niney | Bastien Bouillon | Laurent Lafitte | Paul Mescal | Paul Kircher // Aussi dans « Yves Saint Laurent » (2014).
Quel rôle joue Pierre Niney dans « Le Comte de Monte-Cristo » (2024) ? | Edmond Dantès | Fernand de Morcerf | Gérard de Villefort | Alan | Clotaire
Dans quel film Pierre Niney joue-t-il Edmond Dantès ? | Le Comte de Monte-Cristo | Boîte noire | Yves Saint Laurent | Frankenstein | Dune, deuxième partie // Sorti en 2024.
Quelle actrice joue Mercédès dans « Le Comte de Monte-Cristo » (2024) ? | Anaïs Demoustier | Emily Blunt | Vanessa Kirby | Chase Infiniti | Michelle Rodriguez // Aussi dans « Novembre » (2022).
Quel rôle joue Anaïs Demoustier dans « Le Comte de Monte-Cristo » (2024) ? | Mercédès | Chani | Loretta Sage | Inès | Suze Trappet
Dans quel film Anaïs Demoustier joue-t-elle Mercédès ? | Le Comte de Monte-Cristo | Novembre | Anatomie d'une chute | Gladiator II | Napoléon // Sorti en 2024.
Quel film réunit Pierre Niney et Anaïs Demoustier ? | Le Comte de Monte-Cristo | Monsieur Aznavour | En corps | Frankenstein | Pauvres créatures // Sorti en 2024.
== dra 2020 1 Le Comte de Monte-Cristo
Quel acteur joue à la fois dans « Le Comte de Monte-Cristo » et dans « Boîte noire » ? | Pierre Niney | Laurent Lafitte | Pierfrancesco Favino | Henry Cavill | Tom Cruise
Quelle actrice joue à la fois dans « Le Comte de Monte-Cristo » et dans « Novembre » ? | Anaïs Demoustier | Lyna Khoudri | Sandrine Kiberlain | Adèle Exarchopoulos | Chase Infiniti
== ave,dra 2020 2 Le Comte de Monte-Cristo
Quel acteur joue Fernand de Morcerf dans « Le Comte de Monte-Cristo » (2024) ? | Bastien Bouillon | Pierre Niney | Laurent Lafitte | Hofesh Shechter | Jeremy Irons // Aussi dans « Monsieur Aznavour » (2024).
Quel rôle joue Bastien Bouillon dans « Le Comte de Monte-Cristo » (2024) ? | Fernand de Morcerf | Edmond Dantès | Gérard de Villefort | Sonny Hayes | Jürgen Voller
== dra 2020 2 Le Comte de Monte-Cristo
Quel acteur joue à la fois dans « Le Comte de Monte-Cristo » et dans « La Nuit du 12 » ? | Bastien Bouillon | Laurent Lafitte | Pierfrancesco Favino | Jesse Plemons | Swann Arlaud
== ave,dra 2020 3 Le Comte de Monte-Cristo
Quel acteur joue Gérard de Villefort dans « Le Comte de Monte-Cristo » (2024) ? | Laurent Lafitte | Pierre Niney | Bastien Bouillon | Tom Cruise | Tom Holland
Quel rôle joue Laurent Lafitte dans « Le Comte de Monte-Cristo » (2024) ? | Gérard de Villefort | Edmond Dantès | Fernand de Morcerf | Le colonel Parker | Jürgen Voller
Quel acteur joue l'abbé Faria dans « Le Comte de Monte-Cristo » (2024) ? | Pierfrancesco Favino | Pierre Niney | Bastien Bouillon | Timothée Chalamet | François Civil
== com,hor 2020 1 Le Menu
Quel acteur joue le chef Slowik dans « Le Menu » (2022) ? | Ralph Fiennes | Nicholas Hoult | Michael Keaton | Finnegan Oldfield | Jack Whitehall // Aussi dans « The Grand Budapest Hotel » (2014).
Quel rôle joue Ralph Fiennes dans « Le Menu » (2022) ? | Le chef Slowik | Tyler | Wolf Jackson | Rémi | OJ Haywood
Dans quel film Ralph Fiennes joue-t-il le chef Slowik ? | Le Menu | Harry Potter et la Coupe de feu | Harry Potter et les Reliques de la Mort : 2e partie | Beetlejuice Beetlejuice | Coupez ! // Sorti en 2022.
Quelle actrice joue Margot dans « Le Menu » (2022) ? | Anya Taylor-Joy | Winona Ryder | Jennifer Lawrence | Sosie Bacon | Allison Williams // Aussi dans « Split » (2017).
Quel rôle joue Anya Taylor-Joy dans « Le Menu » (2022) ? | Margot | Suze Trappet | Cléopâtre | Mary | Cady
Dans quel film Anya Taylor-Joy joue-t-elle Margot ? | Le Menu | Split | Coupez ! | Beetlejuice Beetlejuice | Nosferatu // Sorti en 2022.
Quel film réunit Ralph Fiennes et Anya Taylor-Joy ? | Le Menu | Beetlejuice Beetlejuice | Coupez ! | Un p'tit truc en plus | Pearl // Sorti en 2022.
== com,hor 2020 2 Le Menu
Quel acteur joue Tyler dans « Le Menu » (2022) ? | Nicholas Hoult | Ralph Fiennes | Romain Duris | Michael Keaton | Ryan Gosling // Aussi dans « Mad Max : Fury Road » (2015).
Quel rôle joue Nicholas Hoult dans « Le Menu » (2022) ? | Tyler | Le chef Slowik | Henri | Jean-Baptiste Cuchas | Antwan
== fan,dra 2020 1 Le Règne animal
Quel acteur joue François dans « Le Règne animal » (2023) ? | Romain Duris | Paul Kircher | Tom Mercier | Oscar Isaac | Jonathan Bailey // Aussi dans « Coupez ! » (2022).
Quel rôle joue Romain Duris dans « Le Règne animal » (2023) ? | François | Émile | Fix | Harlander | Pierre Roche
Dans quel film Romain Duris joue-t-il François ? | Le Règne animal | Coupez ! | Les Trois Mousquetaires : D'Artagnan | Frankenstein | L'Amour ouf // Sorti en 2023.
Quel film réunit Romain Duris et Paul Kircher ? | Le Règne animal | Frankenstein | Doctor Strange in the Multiverse of Madness | L'Amour ouf | Napoléon // Sorti en 2023.
== dra 2020 2 Le Règne animal
Quelle actrice joue à la fois dans « Le Règne animal » et dans « L'Amour ouf » ? | Adèle Exarchopoulos | Mallory Wanecque | Mia Goth | Cynthia Erivo | Emma Stone
== fan,dra 2020 2 Le Règne animal
Quel acteur joue Émile dans « Le Règne animal » (2023) ? | Paul Kircher | Romain Duris | Tom Mercier | Jacob Elordi | Paul Rudd
Quel rôle joue Paul Kircher dans « Le Règne animal » (2023) ? | Émile | François | Fix | La créature | Clotaire
Dans quel film Paul Kircher joue-t-il Émile ? | Le Règne animal | Frankenstein | Killers of the Flower Moon | Monsieur Aznavour | Anatomie d'une chute // Sorti en 2023.
Quelle actrice joue Julia dans « Le Règne animal » (2023) ? | Adèle Exarchopoulos | Mia Goth | Kerry Condon | Lily Gladstone | Melissa McCarthy // Aussi dans « L'Amour ouf » (2024).
Quel rôle joue Adèle Exarchopoulos dans « Le Règne animal » (2023) ? | Julia | Elizabeth | Lily Houghton | Joséphine | Phoebe
== fan,dra 2020 3 Le Règne animal
Quel acteur joue Fix dans « Le Règne animal » (2023) ? | Tom Mercier | Romain Duris | Paul Kircher | Oscar Isaac | Will Ferrell
Quel rôle joue Tom Mercier dans « Le Règne animal » (2023) ? | Fix | François | Émile | La créature | Fernand de Morcerf
== ave,com 2020 1 Le Secret de la cité perdue
Quelle actrice joue Loretta Sage dans « Le Secret de la cité perdue » (2022) ? | Sandra Bullock | Emily Blunt | Michelle Rodriguez | Florence Pugh | Anya Taylor-Joy // Aussi dans « Demolition Man » (1993).
Quel rôle joue Sandra Bullock dans « Le Secret de la cité perdue » (2022) ? | Loretta Sage | Cléopâtre | Holga | Bella Baxter | Alice
Dans quel film Sandra Bullock joue-t-elle Loretta Sage ? | Le Secret de la cité perdue | Gravity | Demolition Man | Astérix et Obélix : L'Empire du Milieu | Donjons & Dragons : L'Honneur des voleurs // Sorti en 2022.
Quel film réunit Sandra Bullock et Channing Tatum ? | Le Secret de la cité perdue | Donjons & Dragons : L'Honneur des voleurs | Astérix et Obélix : L'Empire du Milieu | Jungle Cruise | Pauvres créatures // Sorti en 2022.
== ave,com 2020 2 Le Secret de la cité perdue
Quel acteur joue Alan dans « Le Secret de la cité perdue » (2022) ? | Channing Tatum | Daniel Radcliffe | Brad Pitt | Dwayne Johnson | Vincent Cassel
Quel rôle joue Channing Tatum dans « Le Secret de la cité perdue » (2022) ? | Alan | Abigail Fairfax | Jack Trainer | Edgin | Graindemaïs
Dans quel film Channing Tatum joue-t-il Alan ? | Le Secret de la cité perdue | Astérix et Obélix : L'Empire du Milieu | Donjons & Dragons : L'Honneur des voleurs | Jungle Cruise | Dune, deuxième partie // Sorti en 2022.
Quel acteur joue Abigail Fairfax dans « Le Secret de la cité perdue » (2022) ? | Daniel Radcliffe | Channing Tatum | Brad Pitt | Jesse Plemons | Guillaume Canet // Aussi dans « Harry Potter à l'école des sorciers » (2001).
Quel rôle joue Daniel Radcliffe dans « Le Secret de la cité perdue » (2022) ? | Abigail Fairfax | Alan | Jack Trainer | Jules César | Edgin
Quel acteur joue Jack Trainer dans « Le Secret de la cité perdue » (2022) ? | Brad Pitt | Channing Tatum | Daniel Radcliffe | Dwayne Johnson | Chris Pine // Aussi dans « L'Étrange Histoire de Benjamin Button » (2008).
Quel rôle joue Brad Pitt dans « Le Secret de la cité perdue » (2022) ? | Jack Trainer | Alan | Abigail Fairfax | Jules César | Edgin
== act 2020 1 Les Trois Mousquetaires : D'Artagnan
Quel acteur joue à la fois dans « Les Trois Mousquetaires : D'Artagnan » et dans « BAC Nord » ? | François Civil | Romain Duris | Karim Leklou | Paul Mescal | Mark Wahlberg
== ave,act 2020 1 Les Trois Mousquetaires : D'Artagnan
Quel acteur joue d'Artagnan dans « Les Trois Mousquetaires : D'Artagnan » (2023) ? | François Civil | Vincent Cassel | Romain Duris | Timothée Chalamet | Mads Mikkelsen // Aussi dans « BAC Nord » (2021).
Quel acteur joue Athos dans « Les Trois Mousquetaires : D'Artagnan » (2023) ? | Vincent Cassel | François Civil | Romain Duris | Austin Butler | Tom Holland // Aussi dans « Black Swan » (2010).
Quel rôle joue Vincent Cassel dans « Les Trois Mousquetaires : D'Artagnan » (2023) ? | Athos | Aramis | Porthos | Nathan Drake | Lucius
Dans quel film Vincent Cassel joue-t-il Athos ? | Les Trois Mousquetaires : D'Artagnan | La Haine | Mesrine : L'Instinct de mort | Dune, deuxième partie | Gladiator II // Sorti en 2023.
Quel film réunit François Civil et Vincent Cassel ? | Les Trois Mousquetaires : D'Artagnan | Dune, deuxième partie | Indiana Jones et le Cadran de la destinée | Gladiator II | Uncharted // Sorti en 2023.
== ave 2020 2 Les Trois Mousquetaires : D'Artagnan
Quel acteur joue à la fois dans « Les Trois Mousquetaires : D'Artagnan » et dans « Astérix et Obélix : L'Empire du Milieu » ? | Vincent Cassel | Pio Marmaï | Louis Garrel | Pedro Pascal | Tom Holland
== ave,act 2020 2 Les Trois Mousquetaires : D'Artagnan
Quel acteur joue Aramis dans « Les Trois Mousquetaires : D'Artagnan » (2023) ? | Romain Duris | François Civil | Vincent Cassel | Denzel Washington | Timothée Chalamet // Aussi dans « L'Auberge espagnole » (2002).
Quel rôle joue Romain Duris dans « Les Trois Mousquetaires : D'Artagnan » (2023) ? | Aramis | Athos | Porthos | Moncada | Lucius
Quel acteur joue Porthos dans « Les Trois Mousquetaires : D'Artagnan » (2023) ? | Pio Marmaï | François Civil | Vincent Cassel | Tom Holland | Timothée Chalamet // Aussi dans « En corps » (2022).
Quel rôle joue Pio Marmaï dans « Les Trois Mousquetaires : D'Artagnan » (2023) ? | Porthos | Athos | Aramis | Acacius | Victor Sullivan
Quelle actrice joue Milady de Winter dans « Les Trois Mousquetaires : D'Artagnan » (2023) ? | Eva Green | Lyna Khoudri | Léa Seydoux | Sophia Ali | Connie Nielsen // Aussi dans « Casino Royale » (2006).
== ave,act 2020 3 Les Trois Mousquetaires : D'Artagnan
Quelle actrice joue Constance Bonacieux dans « Les Trois Mousquetaires : D'Artagnan » (2023) ? | Lyna Khoudri | Eva Green | Léa Seydoux | Phoebe Waller-Bridge | Connie Nielsen // Aussi dans « Novembre » (2022).
== hor,sf 2020 1 M3GAN
Quelle actrice joue Gemma dans « M3GAN » (2022) ? | Allison Williams | Violet McGraw | Elisabeth Moss | Demi Moore | Keke Palmer // Aussi dans « Get Out » (2017).
Quel rôle joue Allison Williams dans « M3GAN » (2022) ? | Gemma | Cady | Elisabeth Sparkle | Emerald Haywood | Cecilia Kass
Dans quel film Allison Williams joue-t-elle Gemma ? | M3GAN | Get Out | Nope | The Substance | Invisible Man // Sorti en 2022.
Quel film réunit Allison Williams et Violet McGraw ? | M3GAN | Invisible Man | Nope | The Substance | Spider-Man : No Way Home // Sorti en 2022.
== hor,sf 2020 2 M3GAN
Quelle actrice joue Cady dans « M3GAN » (2022) ? | Violet McGraw | Allison Williams | Keke Palmer | Elizabeth Debicki | Jamie Lee Curtis
Quel rôle joue Violet McGraw dans « M3GAN » (2022) ? | Cady | Gemma | Cecilia Kass | Emerald Haywood | Sue
Dans quel film Violet McGraw joue-t-elle Cady ? | M3GAN | Nope | The Substance | Invisible Man | Smile // Sorti en 2022.
== act 2020 3 Monkey Man
Quel acteur joue Kid dans « Monkey Man » (2024) ? | Dev Patel | Sharlto Copley | David Corenswet | Javier Bardem | Tom Holland // Aussi dans « Slumdog Millionaire » (2008).
Quel rôle joue Dev Patel dans « Monkey Man » (2024) ? | Kid | Tiger | Colt Seavers | Neil | Paul Atréides
Dans quel film Dev Patel joue-t-il Kid ? | Monkey Man | Slumdog Millionaire | Superman | Les Trois Mousquetaires : D'Artagnan | Indiana Jones et le Cadran de la destinée // Sorti en 2024.
Quel acteur joue Tiger dans « Monkey Man » (2024) ? | Sharlto Copley | Dev Patel | Ryan Gosling | Tom Holland | Ke Huy Quan // Aussi dans « Maléfique » (2014).
Quel rôle joue Sharlto Copley dans « Monkey Man » (2024) ? | Tiger | Kid | Remmick | Paul Barras | Sonny Hayes
Dans quel film Sharlto Copley joue-t-il Tiger ? | Monkey Man | District 9 | Maléfique | Top Gun : Maverick | Gladiator II // Sorti en 2024.
Quel film réunit Dev Patel et Sharlto Copley ? | Monkey Man | Everything Everywhere All at Once | Doctor Strange in the Multiverse of Madness | Tenet | Bullet Train // Sorti en 2024.
== dra 2020 1 Monsieur Aznavour
Quel acteur joue Charles Aznavour dans « Monsieur Aznavour » (2024) ? | Tahar Rahim | Bastien Bouillon | Cillian Murphy | Brendan Fraser | Leonardo DiCaprio // Aussi dans « Napoléon » (2023).
Quel film réunit Tahar Rahim et Marie-Julie Baup ? | Monsieur Aznavour | L'Amour ouf | Adieu les cons | Le Règne animal | Le Comte de Monte-Cristo // Sorti en 2024.
== dra 2020 2 Monsieur Aznavour
Quelle actrice joue Édith Piaf dans « Monsieur Aznavour » (2024) ? | Marie-Julie Baup | Mia Goth | Olivia DeJonge | Anaïs Demoustier | Adèle Exarchopoulos
Quel rôle joue Marie-Julie Baup dans « Monsieur Aznavour » (2024) ? | Édith Piaf | Mollie | Perfidia | Élise | Kate McKenna
Dans quel film Marie-Julie Baup joue-t-elle Édith Piaf ? | Monsieur Aznavour | Top Gun : Maverick | Le Comte de Monte-Cristo | Oppenheimer | Napoléon // Sorti en 2024.
Quel acteur joue Pierre Roche dans « Monsieur Aznavour » (2024) ? | Bastien Bouillon | Tahar Rahim | Swann Arlaud | Mark Ruffalo | Oscar Isaac // Aussi dans « Le Comte de Monte-Cristo » (2024).
Quel rôle joue Bastien Bouillon dans « Monsieur Aznavour » (2024) ? | Pierre Roche | Gérard de Villefort | M. Blin | William Hale | L'avocat général
== pol 2020 1 Mort sur le Nil
Quel acteur joue Hercule Poirot dans « Mort sur le Nil » (2022) ? | Kenneth Branagh | Armie Hammer | Robert Pattinson | Henry Cavill | Jean Dujardin // Aussi dans « Tenet » (2020).
Quel rôle joue Kenneth Branagh dans « Mort sur le Nil » (2022) ? | Hercule Poirot | Simon Doyle | Clotaire | Fred | Duke Cody
Dans quel film Kenneth Branagh joue-t-il Hercule Poirot ? | Mort sur le Nil | Tenet | Boîte noire | Anatomie d'une chute | Novembre // Sorti en 2022.
Quelle actrice joue Linnet Ridgeway dans « Mort sur le Nil » (2022) ? | Gal Gadot | Emma Mackey | Anaïs Demoustier | Zoë Kravitz | Adèle Exarchopoulos // Aussi dans « Wonder Woman » (2017).
Quel rôle joue Gal Gadot dans « Mort sur le Nil » (2022) ? | Linnet Ridgeway | Jacqueline de Bellefort | Patrizia Reggiani | Sandra | Mollie
Dans quel film Gal Gadot joue-t-elle Linnet Ridgeway ? | Mort sur le Nil | Wonder Woman | Glass Onion : Une histoire à couteaux tirés | Novembre | House of Gucci // Sorti en 2022.
Quel film réunit Kenneth Branagh et Gal Gadot ? | Mort sur le Nil | Anatomie d'une chute | L'Amour ouf | Enola Holmes | Glass Onion : Une histoire à couteaux tirés // Sorti en 2022.
== pol 2020 2 Mort sur le Nil
Quelle actrice joue Jacqueline de Bellefort dans « Mort sur le Nil » (2022) ? | Emma Mackey | Gal Gadot | Janelle Monáe | Millie Bobby Brown | Lily Gladstone
Quel rôle joue Emma Mackey dans « Mort sur le Nil » (2022) ? | Jacqueline de Bellefort | Linnet Ridgeway | Jackie | Selina Kyle | Noémie
Quel acteur joue Simon Doyle dans « Mort sur le Nil » (2022) ? | Armie Hammer | Kenneth Branagh | Swann Arlaud | Bouli Lanners | Pierre Niney // Aussi dans « The Social Network » (2010).
Quel rôle joue Armie Hammer dans « Mort sur le Nil » (2022) ? | Simon Doyle | Hercule Poirot | Marco | Yohan | Greg
== act 2020 1 Mourir peut attendre
Quel acteur joue James Bond dans « Mourir peut attendre » (2021) ? | Daniel Craig | Rami Malek | Romain Duris | Mark Wahlberg | Brad Pitt // Aussi dans « Millénium : Les hommes qui n'aimaient pas les femmes » (2012).
Quel rôle joue Daniel Craig dans « Mourir peut attendre » (2021) ? | James Bond | Lyutsifer Safin | Coccinelle | Lex Luthor | Bob Ferguson
Dans quel film Daniel Craig joue-t-il James Bond ? | Mourir peut attendre | À couteaux tirés | Millénium : Les hommes qui n'aimaient pas les femmes | Doctor Strange in the Multiverse of Madness | Bullet Train // Sorti en 2021.
Quel acteur joue Lyutsifer Safin dans « Mourir peut attendre » (2021) ? | Rami Malek | Daniel Craig | Ke Huy Quan | Tom Holland | Alfred Molina // Aussi dans « La Nuit au musée » (2006).
Quel rôle joue Rami Malek dans « Mourir peut attendre » (2021) ? | Lyutsifer Safin | James Bond | Le Sphinx | Antoine | Kid
Dans quel film Rami Malek joue-t-il Lyutsifer Safin ? | Mourir peut attendre | Bohemian Rhapsody | La Nuit au musée | Napoléon | Bullet Train // Sorti en 2021.
Quel film réunit Daniel Craig et Rami Malek ? | Mourir peut attendre | BAC Nord | Everything Everywhere All at Once | The Batman | Monkey Man // Sorti en 2021.
== act 2020 2 Mourir peut attendre
Quelle actrice joue Madeleine Swann dans « Mourir peut attendre » (2021) ? | Léa Seydoux | Ana de Armas | Lashana Lynch | Kerry Condon | Sophia Ali // Aussi dans « Dune, deuxième partie » (2024).
Quel rôle joue Léa Seydoux dans « Mourir peut attendre » (2021) ? | Madeleine Swann | Paloma | Nomi | Nora | Perfidia
Quelle actrice joue Paloma dans « Mourir peut attendre » (2021) ? | Ana de Armas | Léa Seydoux | Lashana Lynch | Rachel Brosnahan | Adèle Exarchopoulos // Aussi dans « Blade Runner 2049 » (2017).
Quel rôle joue Ana de Armas dans « Mourir peut attendre » (2021) ? | Paloma | Madeleine Swann | Nomi | Kate McKenna | Jody Moreno
== act 2020 3 Mourir peut attendre
Quelle actrice joue Nomi dans « Mourir peut attendre » (2021) ? | Lashana Lynch | Léa Seydoux | Ana de Armas | Jennifer Connelly | Teyana Taylor
Quelle actrice joue à la fois dans « Mourir peut attendre » et dans « Dune, deuxième partie » ? | Léa Seydoux | Florence Pugh | Ana de Armas | Phoebe Waller-Bridge | Elizabeth Debicki
== dra,act 2020 1 Napoléon
Quel acteur joue Napoléon Bonaparte dans « Napoléon » (2023) ? | Joaquin Phoenix | Tahar Rahim | Tom Cruise | Leonardo DiCaprio | Brad Pitt // Aussi dans « Joker » (2019).
Quel film réunit Joaquin Phoenix et Vanessa Kirby ? | Napoléon | F1, le film | Une bataille après l'autre | Top Gun : Maverick | House of Gucci // Sorti en 2023.
== dra 2020 2 Napoléon
Quel acteur joue à la fois dans « Napoléon » et dans « Monsieur Aznavour » ? | Tahar Rahim | Joaquin Phoenix | Bastien Bouillon | Tom Cruise | Sean Penn
== dra,act 2020 2 Napoléon
Quelle actrice joue Joséphine dans « Napoléon » (2023) ? | Vanessa Kirby | Kerry Condon | Jennifer Connelly | Connie Nielsen | Anaïs Demoustier
Quel rôle joue Vanessa Kirby dans « Napoléon » (2023) ? | Joséphine | Perfidia | Penny Benjamin | Elizabeth | Jackie adolescente
Dans quel film Vanessa Kirby joue-t-elle Joséphine ? | Napoléon | Une bataille après l'autre | F1, le film | Top Gun : Maverick | Un parfait inconnu // Sorti en 2023.
Quel acteur joue Paul Barras dans « Napoléon » (2023) ? | Tahar Rahim | Joaquin Phoenix | Tom Cruise | Damson Idris | Brendan Fraser // Aussi dans « Monsieur Aznavour » (2024).
Quel rôle joue Tahar Rahim dans « Napoléon » (2023) ? | Paul Barras | Bob Ferguson | Rooster | Sonny Hayes | Charlie
== hor,sf 2020 2 Nope
Quel acteur joue OJ Haywood dans « Nope » (2022) ? | Daniel Kaluuya | Steven Yeun | Brandon Perea | Mark Ruffalo | Jason Momoa // Aussi dans « Get Out » (2017).
Quel rôle joue Daniel Kaluuya dans « Nope » (2022) ? | OJ Haywood | Ricky « Jupe » Park | Angel | Harvey | Adrian Griffin
Dans quel film Daniel Kaluuya joue-t-il OJ Haywood ? | Nope | Get Out | The Substance | Invisible Man | M3GAN // Sorti en 2022.
Quel film réunit Daniel Kaluuya et Keke Palmer ? | Nope | The Substance | M3GAN | Invisible Man | Everything Everywhere All at Once // Sorti en 2022.
== hor,sf 2020 3 Nope
Quelle actrice joue Emerald Haywood dans « Nope » (2022) ? | Keke Palmer | Demi Moore | Violet McGraw | Rachel Brosnahan | Bérénice Bejo
Quel rôle joue Keke Palmer dans « Nope » (2022) ? | Emerald Haywood | Sue | Gemma | Cecilia Kass | Lydia Deetz
Dans quel film Keke Palmer joue-t-elle Emerald Haywood ? | Nope | The Substance | M3GAN | Invisible Man | Dune // Sorti en 2022.
Quel acteur joue Ricky « Jupe » Park dans « Nope » (2022) ? | Steven Yeun | Daniel Kaluuya | Brandon Perea | Dennis Quaid | Oscar Isaac
Quel rôle joue Steven Yeun dans « Nope » (2022) ? | Ricky « Jupe » Park | OJ Haywood | Angel | Adrian Griffin | Harvey
Quel acteur joue Angel dans « Nope » (2022) ? | Brandon Perea | Daniel Kaluuya | Steven Yeun | Oliver Jackson-Cohen | David Corenswet
Quel rôle joue Brandon Perea dans « Nope » (2022) ? | Angel | OJ Haywood | Ricky « Jupe » Park | Adrian Griffin | Lex Luthor
== hor,fan 2020 1 Nosferatu
Quel acteur joue le comte Orlok dans « Nosferatu » (2024) ? | Bill Skarsgård | Nicholas Hoult | Willem Dafoe | Oscar Isaac | Ryan Gosling // Aussi dans « Ça » (2017).
Quel rôle joue Bill Skarsgård dans « Nosferatu » (2024) ? | Le comte Orlok | Thomas Hutter | Von Franz | La créature | Richie Kirsch
Dans quel film Bill Skarsgård joue-t-il le comte Orlok ? | Nosferatu | Ça | Frankenstein | Beetlejuice Beetlejuice | Le Règne animal // Sorti en 2024.
Quel film réunit Bill Skarsgård et Lily-Rose Depp ? | Nosferatu | Beetlejuice Beetlejuice | Frankenstein | Smile | Doctor Strange in the Multiverse of Madness // Sorti en 2024.
== hor 2020 2 Nosferatu
Quel acteur joue à la fois dans « Nosferatu » et dans « Le Menu » ? | Nicholas Hoult | Bill Skarsgård | Willem Dafoe | Christoph Waltz | Michael Keaton
== hor,fan 2020 2 Nosferatu
Quelle actrice joue Ellen Hutter dans « Nosferatu » (2024) ? | Lily-Rose Depp | Mia Goth | Winona Ryder | Sosie Bacon | Hailee Steinfeld
Quel rôle joue Lily-Rose Depp dans « Nosferatu » (2024) ? | Ellen Hutter | Elizabeth | Wanda Maximoff | Ariel | Emerald Haywood
Dans quel film Lily-Rose Depp joue-t-elle Ellen Hutter ? | Nosferatu | Beetlejuice Beetlejuice | Frankenstein | Invisible Man | Le Règne animal // Sorti en 2024.
Quel acteur joue Thomas Hutter dans « Nosferatu » (2024) ? | Nicholas Hoult | Bill Skarsgård | Willem Dafoe | Michael Keaton | Oscar Isaac // Aussi dans « Le Menu » (2022).
Quel rôle joue Nicholas Hoult dans « Nosferatu » (2024) ? | Thomas Hutter | Le comte Orlok | Von Franz | La créature | Le prince Éric
Quel acteur joue Von Franz dans « Nosferatu » (2024) ? | Willem Dafoe | Bill Skarsgård | Nicholas Hoult | Christoph Waltz | Michael Keaton // Aussi dans « The Grand Budapest Hotel » (2014).
Quel rôle joue Willem Dafoe dans « Nosferatu » (2024) ? | Von Franz | Le comte Orlok | Thomas Hutter | La créature | Wolf Jackson
== pol 2020 1 Novembre
Dans quelle ville se passe la traque menée par Jean Dujardin dans « Novembre » ? | Paris | Marseille | Lyon | Lille | Bordeaux
== pol,dra 2020 1 Novembre
Quel acteur joue Fred dans « Novembre » (2022) ? | Jean Dujardin | Jérémie Renier | François Civil | Adam Driver | Swann Arlaud // Aussi dans « Brice de Nice » (2005).
Quel rôle joue Jean Dujardin dans « Novembre » (2022) ? | Fred | Marco | Yohan | Ernest Burkhart | Daniel
Dans quel film Jean Dujardin joue-t-il Fred ? | Novembre | La French | The Artist | Killers of the Flower Moon | Anatomie d'une chute // Sorti en 2022.
Quelle actrice joue Inès dans « Novembre » (2022) ? | Anaïs Demoustier | Sandrine Kiberlain | Lyna Khoudri | Sandra Hüller | Adèle Exarchopoulos // Aussi dans « Le Comte de Monte-Cristo » (2024).
Quel rôle joue Anaïs Demoustier dans « Novembre » (2022) ? | Inès | Héloïse | Samia | Jackie adolescente | Sandra
Dans quel film Anaïs Demoustier joue-t-elle Inès ? | Novembre | Le Comte de Monte-Cristo | Anatomie d'une chute | Boîte noire | L'Amour ouf // Sorti en 2022.
Quel film réunit Jean Dujardin et Anaïs Demoustier ? | Novembre | L'Amour ouf | La Nuit du 12 | Boîte noire | Anatomie d'une chute // Sorti en 2022.
== pol,dra 2020 2 Novembre
Quelle actrice joue Héloïse dans « Novembre » (2022) ? | Sandrine Kiberlain | Anaïs Demoustier | Lyna Khoudri | Adèle Exarchopoulos | Lady Gaga
Quel rôle joue Sandrine Kiberlain dans « Novembre » (2022) ? | Héloïse | Inès | Samia | Jackie adolescente | Sandra
Quelle actrice joue Samia dans « Novembre » (2022) ? | Lyna Khoudri | Anaïs Demoustier | Sandrine Kiberlain | Lady Gaga | Adèle Exarchopoulos // Aussi dans « Les Trois Mousquetaires : D'Artagnan » (2023).
== pol,dra 2020 3 Novembre
Quel acteur joue Marco dans « Novembre » (2022) ? | Jérémie Renier | Jean Dujardin | Robert De Niro | Al Pacino | Swann Arlaud
Quel rôle joue Jérémie Renier dans « Novembre » (2022) ? | Marco | Fred | Clotaire adolescent | Mathieu Vasseur | Yohan
== dra 2020 1 Oppenheimer
Quel acteur joue J. Robert Oppenheimer dans « Oppenheimer » (2023) ? | Cillian Murphy | Robert Downey Jr. | Matt Damon | Jean Dujardin | Joaquin Phoenix // Aussi dans « 28 jours plus tard » (2002).
Quel acteur joue Lewis Strauss dans « Oppenheimer » (2023) ? | Robert Downey Jr. | Cillian Murphy | Matt Damon | Leonardo DiCaprio | Tom Mercier // Aussi dans « Avengers » (2012).
Quel rôle joue Robert Downey Jr. dans « Oppenheimer » (2023) ? | Lewis Strauss | Leslie Groves | Albert Einstein | Charlie | Clotaire
Dans quel film Robert Downey Jr. joue-t-il Lewis Strauss ? | Oppenheimer | Sherlock Holmes | Iron Man | Adieu les cons | Monsieur Aznavour // Sorti en 2023.
Quel film réunit Cillian Murphy et Robert Downey Jr. ? | Oppenheimer | La Nuit du 12 | Une bataille après l'autre | Adieu les cons | F1, le film // Sorti en 2023.
{Bombe}{Chapeau}Quel acteur irlandais a reçu l'Oscar pour ce film de 2023 ? | Cillian Murphy | Colin Farrell | Paul Mescal | Barry Keoghan | Brendan Gleeson // « Oppenheimer ».
== dra 2020 2 Oppenheimer
Quelle actrice joue Kitty dans « Oppenheimer » (2023) ? | Emily Blunt | Florence Pugh | Kerry Condon | Adèle Exarchopoulos | Vanessa Kirby // Aussi dans « Jungle Cruise » (2021).
Quel rôle joue Emily Blunt dans « Oppenheimer » (2023) ? | Kitty | Jean Tatlock | Patrizia Reggiani | Joan Baez | Suze Trappet
Quel acteur joue Leslie Groves dans « Oppenheimer » (2023) ? | Matt Damon | Cillian Murphy | Robert Downey Jr. | Romain Duris | Oscar Isaac // Aussi dans « Will Hunting » (1997).
Quel rôle joue Matt Damon dans « Oppenheimer » (2023) ? | Leslie Groves | Lewis Strauss | Albert Einstein | Henri | Fix
Quelle actrice joue Jean Tatlock dans « Oppenheimer » (2023) ? | Florence Pugh | Emily Blunt | Hong Chau | Adèle Exarchopoulos | Monica Barbaro // Aussi dans « Midsommar » (2019).
== dra 2020 3 Oppenheimer
Quel acteur joue Albert Einstein dans « Oppenheimer » (2023) ? | Tom Conti | Cillian Murphy | Robert Downey Jr. | Albert Dupontel | François Civil
== sf,com,dra 2020 2 Pauvres créatures
Quelle actrice joue Bella Baxter dans « Pauvres créatures » (2023) ? | Emma Stone | Meryl Streep | Michelle Yeoh | Winona Ryder | Lady Gaga // Aussi dans « La La Land » (2017).
Quel rôle joue Emma Stone dans « Pauvres créatures » (2023) ? | Bella Baxter | Evelyn Wang | Molotov Girl | Perfidia | Mercédès
Dans quel film Emma Stone joue-t-elle Bella Baxter ? | Pauvres créatures | Bienvenue à Zombieland | La La Land | Adieu les cons | Everything Everywhere All at Once // Sorti en 2023.
Quel acteur joue Duncan Wedderburn dans « Pauvres créatures » (2023) ? | Mark Ruffalo | Willem Dafoe | Ramy Youssef | Ryan Reynolds | Nicolas Marié // Aussi dans « Insaisissables » (2013).
Quel rôle joue Mark Ruffalo dans « Pauvres créatures » (2023) ? | Duncan Wedderburn | Godwin Baxter | Max McCandles | Jean-Baptiste Cuchas | Guy
Dans quel film Mark Ruffalo joue-t-il Duncan Wedderburn ? | Pauvres créatures | Insaisissables | Shutter Island | Adieu les cons | Don't Look Up : Déni cosmique // Sorti en 2023.
Quel film réunit Emma Stone et Mark Ruffalo ? | Pauvres créatures | Adieu les cons | Free Guy | Don't Look Up : Déni cosmique | Deadpool et Wolverine // Sorti en 2023.
== sf,com,dra 2020 3 Pauvres créatures
Quel acteur joue Godwin Baxter dans « Pauvres créatures » (2023) ? | Willem Dafoe | Mark Ruffalo | Ramy Youssef | Ryan Reynolds | Joe Keery // Aussi dans « Nosferatu » (2024).
Quel rôle joue Willem Dafoe dans « Pauvres créatures » (2023) ? | Godwin Baxter | Duncan Wedderburn | Max McCandles | Jason Orlean | Henri
Quel acteur joue Max McCandles dans « Pauvres créatures » (2023) ? | Ramy Youssef | Mark Ruffalo | Willem Dafoe | Albert Dupontel | Ryan Reynolds
Quel rôle joue Ramy Youssef dans « Pauvres créatures » (2023) ? | Max McCandles | Duncan Wedderburn | Godwin Baxter | Jean-Baptiste Cuchas | Randall Mindy
== hor 2020 3 Pearl
Quelle actrice joue Pearl dans « Pearl » (2022) ? | Mia Goth | Neve Campbell | Lily-Rose Depp | Sosie Bacon | Elisabeth Moss // Aussi dans « Frankenstein » (2025).
Quel acteur joue le projectionniste dans « Pearl » (2022) ? | David Corenswet | Kyle Gallner | Daniel Kaluuya | Michael B. Jordan | Jack Quaid // Aussi dans « Superman » (2025).
Quel rôle joue David Corenswet dans « Pearl » (2022) ? | Le projectionniste | La créature | Rémi | OJ Haywood | Wolf Jackson
Dans quel film David Corenswet joue-t-il le projectionniste ? | Pearl | Superman | Smile | Frankenstein | Sinners // Sorti en 2022.
Quel film réunit Mia Goth et David Corenswet ? | Pearl | The Substance | Le Menu | Sinners | Scream // Sorti en 2022.
Quelle actrice joue à la fois dans « Pearl » et dans « Frankenstein » ? | Mia Goth | Allison Williams | Neve Campbell | Demi Moore | Winona Ryder
== fan,com 2020 1 SOS Fantômes : L'Héritage
Quel acteur joue Gary Grooberson dans « SOS Fantômes : L'Héritage » (2021) ? | Paul Rudd | Finn Wolfhard | Dwayne Johnson | Chris Pine | Hugh Grant
Quel rôle joue Paul Rudd dans « SOS Fantômes : L'Héritage » (2021) ? | Gary Grooberson | Trevor | Edgin | Un Oompa-Loompa | Wolf Jackson
Dans quel film Paul Rudd joue-t-il Gary Grooberson ? | SOS Fantômes : L'Héritage | Wonka | Barbie | Beetlejuice Beetlejuice | Jungle Cruise // Sorti en 2021.
Quel film réunit Paul Rudd et Mckenna Grace ? | SOS Fantômes : L'Héritage | Barbie | Donjons & Dragons : L'Honneur des voleurs | Jungle Cruise | Wonka // Sorti en 2021.
== fan,com 2020 2 SOS Fantômes : L'Héritage
Quelle actrice joue Phoebe dans « SOS Fantômes : L'Héritage » (2021) ? | Mckenna Grace | Carrie Coon | Margot Robbie | Winona Ryder | Emily Blunt
Quel rôle joue Mckenna Grace dans « SOS Fantômes : L'Héritage » (2021) ? | Phoebe | Callie | Noodle | Holga | Wanda Maximoff
Dans quel film Mckenna Grace joue-t-elle Phoebe ? | SOS Fantômes : L'Héritage | Barbie | Jungle Cruise | Donjons & Dragons : L'Honneur des voleurs | Beetlejuice Beetlejuice // Sorti en 2021.
Quel acteur joue Trevor dans « SOS Fantômes : L'Héritage » (2021) ? | Finn Wolfhard | Paul Rudd | Dwayne Johnson | Ryan Gosling | Timothée Chalamet // Aussi dans « Ça » (2017).
Quel rôle joue Finn Wolfhard dans « SOS Fantômes : L'Héritage » (2021) ? | Trevor | Gary Grooberson | Frank Wolff | Le PDG de Mattel | Wolf Jackson
== fan,com 2020 3 SOS Fantômes : L'Héritage
Quelle actrice joue Callie dans « SOS Fantômes : L'Héritage » (2021) ? | Carrie Coon | Mckenna Grace | Winona Ryder | America Ferrera | Jennifer Lawrence
Quel rôle joue Carrie Coon dans « SOS Fantômes : L'Héritage » (2021) ? | Callie | Phoebe | Holga | Mme Scrubbit | Delores
== hor 2020 1 Scream
Quelle actrice joue Sam Carpenter dans « Scream » (2022) ? | Melissa Barrera | Jenna Ortega | Neve Campbell | Mia Goth | Margaret Qualley
Quel rôle joue Melissa Barrera dans « Scream » (2022) ? | Sam Carpenter | Tara Carpenter | Sidney Prescott | Emerald Haywood | Elisabeth Sparkle
Dans quel film Melissa Barrera joue-t-elle Sam Carpenter ? | Scream | Le Menu | Frankenstein | Coupez ! | Nope // Sorti en 2022.
Quelle actrice joue Tara Carpenter dans « Scream » (2022) ? | Jenna Ortega | Melissa Barrera | Neve Campbell | Anya Taylor-Joy | Mia Goth // Aussi dans « Beetlejuice Beetlejuice » (2024).
Quel rôle joue Jenna Ortega dans « Scream » (2022) ? | Tara Carpenter | Sam Carpenter | Sidney Prescott | Elizabeth | Astrid
Dans quel film Jenna Ortega joue-t-elle Tara Carpenter ? | Scream | Beetlejuice Beetlejuice | Smile | The Substance | Nosferatu // Sorti en 2022.
Quel film réunit Melissa Barrera et Jenna Ortega ? | Scream | Le Menu | Sinners | Nope | Nosferatu // Sorti en 2022.
== hor 2020 2 Scream
Quelle actrice joue Sidney Prescott dans « Scream » (2022) ? | Neve Campbell | Melissa Barrera | Jenna Ortega | Lily-Rose Depp | Bérénice Bejo
Quel rôle joue Neve Campbell dans « Scream » (2022) ? | Sidney Prescott | Sam Carpenter | Tara Carpenter | Ellen Hutter | Mary
== hor 2020 3 Scream
Quel acteur joue Richie Kirsch dans « Scream » (2022) ? | Jack Quaid | Kyle Gallner | Michael Keaton | Daniel Kaluuya | David Corenswet
Quel rôle joue Jack Quaid dans « Scream » (2022) ? | Richie Kirsch | Le projectionniste | La créature | Le comte Orlok | Le chef Slowik
== hor,act 2020 1 Sinners
Quel acteur joue Smoke et Stack dans « Sinners » (2025) ? | Michael B. Jordan | Miles Caton | Jack O'Connell | Dennis Quaid | Ryan Gosling // Aussi dans « Black Panther » (2018).
Quel rôle joue Michael B. Jordan dans « Sinners » (2025) ? | Smoke et Stack | Sammie | Remmick | Paul Barras | Lucius
Dans quel film Michael B. Jordan joue-t-il Smoke et Stack ? | Sinners | Black Panther | Uncharted | Superman | M3GAN // Sorti en 2025.
Quel film réunit Michael B. Jordan et Miles Caton ? | Sinners | Invisible Man | Les Trois Mousquetaires : D'Artagnan | Beetlejuice Beetlejuice | The Fall Guy // Sorti en 2025.
== hor,act 2020 2 Sinners
Quel acteur joue Sammie dans « Sinners » (2025) ? | Miles Caton | Michael B. Jordan | Jack O'Connell | Benedict Cumberbatch | David Corenswet
Quel rôle joue Miles Caton dans « Sinners » (2025) ? | Sammie | Smoke et Stack | Remmick | Wolf Jackson | Richie Kirsch
Dans quel film Miles Caton joue-t-il Sammie ? | Sinners | Bullet Train | F1, le film | Invisible Man | Mourir peut attendre // Sorti en 2025.
Quelle actrice joue Mary dans « Sinners » (2025) ? | Hailee Steinfeld | Bérénice Bejo | Kerry Condon | Keke Palmer | Zendaya
Quel rôle joue Hailee Steinfeld dans « Sinners » (2025) ? | Mary | Gemma | Milady de Winter | Emerald Haywood | Ellen Hutter
== hor,act 2020 3 Sinners
Quel acteur joue Remmick dans « Sinners » (2025) ? | Jack O'Connell | Michael B. Jordan | Miles Caton | Brad Pitt | Robert Pattinson
Quel rôle joue Jack O'Connell dans « Sinners » (2025) ? | Remmick | Smoke et Stack | Sammie | Coccinelle | OJ Haywood
== hor 2020 1 Smile
Quelle actrice joue Rose Cotter dans « Smile » (2022) ? | Sosie Bacon | Allison Williams | Demi Moore | Anya Taylor-Joy | Hailee Steinfeld
Quel rôle joue Sosie Bacon dans « Smile » (2022) ? | Rose Cotter | Cecilia Kass | Gemma | Delores | Margot
Dans quel film Sosie Bacon joue-t-elle Rose Cotter ? | Smile | Coupez ! | Pearl | Frankenstein | Le Menu // Sorti en 2022.
Quel film réunit Sosie Bacon et Kyle Gallner ? | Smile | Invisible Man | Le Menu | Frankenstein | Coupez ! // Sorti en 2022.
== hor 2020 2 Smile
Quel acteur joue Joel dans « Smile » (2022) ? | Kyle Gallner | Oliver Jackson-Cohen | David Corenswet | Ralph Fiennes | Jack Quaid
Quel rôle joue Kyle Gallner dans « Smile » (2022) ? | Joel | Harvey | Le projectionniste | Le chef Slowik | Wolf Jackson
Dans quel film Kyle Gallner joue-t-il Joel ? | Smile | Nope | Le Menu | Sinners | M3GAN // Sorti en 2022.
== sf,act 2020 1 Spider-Man : No Way Home
Quel acteur joue Peter Parker dans « Spider-Man : No Way Home » (2021) ? | Tom Holland | Alfred Molina | Willem Dafoe | Timothée Chalamet | Ke Huy Quan // Aussi dans « Uncharted » (2022).
Quel rôle joue Tom Holland dans « Spider-Man : No Way Home » (2021) ? | Peter Parker | Le docteur Octopus | Le Bouffon vert | Waymond Wang | Feyd-Rautha
Dans quel film Tom Holland joue-t-il Peter Parker ? | Spider-Man : No Way Home | Uncharted | Deadpool et Wolverine | Dune, deuxième partie | Tenet // Sorti en 2021.
Quelle actrice joue MJ dans « Spider-Man : No Way Home » (2021) ? | Zendaya | Florence Pugh | Elizabeth Debicki | Michelle Yeoh | Rachel Brosnahan // Aussi dans « Dune, deuxième partie » (2024).
Quel rôle joue Zendaya dans « Spider-Man : No Way Home » (2021) ? | MJ | Loïs Lane | Chani | Evelyn Wang | Kat
Dans quel film Zendaya joue-t-elle MJ ? | Spider-Man : No Way Home | Dune | Dune, deuxième partie | Everything Everywhere All at Once | Superman // Sorti en 2021.
Quel film réunit Tom Holland et Zendaya ? | Spider-Man : No Way Home | Deadpool et Wolverine | Tenet | Everything Everywhere All at Once | Superman // Sorti en 2021.
== sf,act 2020 2 Spider-Man : No Way Home
Quel acteur joue le docteur Octopus dans « Spider-Man : No Way Home » (2021) ? | Alfred Molina | Tom Holland | Willem Dafoe | John David Washington | David Corenswet
Quel rôle joue Alfred Molina dans « Spider-Man : No Way Home » (2021) ? | Le docteur Octopus | Peter Parker | Le Bouffon vert | Neil | Paradox
Quel acteur joue le Bouffon vert dans « Spider-Man : No Way Home » (2021) ? | Willem Dafoe | Tom Holland | Alfred Molina | Timothée Chalamet | Ryan Reynolds // Aussi dans « Beetlejuice Beetlejuice » (2024).
Quel rôle joue Willem Dafoe dans « Spider-Man : No Way Home » (2021) ? | Le Bouffon vert | Peter Parker | Le docteur Octopus | Feyd-Rautha | Andreï Sator
Quel acteur joue Stephen Strange dans « Spider-Man : No Way Home » (2021) ? | Benedict Cumberbatch | Tom Holland | Alfred Molina | Austin Butler | John David Washington // Aussi dans « Doctor Strange in the Multiverse of Madness » (2022).
== sf,act 2020 1 Superman
Quel acteur joue Superman dans « Superman » (2025) ? | David Corenswet | Nicholas Hoult | Austin Butler | Hugh Jackman | Tom Holland // Aussi dans « Pearl » (2022).
Quel film réunit David Corenswet et Rachel Brosnahan ? | Superman | Deadpool et Wolverine | Tenet | Dune, deuxième partie | Spider-Man : No Way Home // Sorti en 2025.
== sf,act 2020 2 Superman
Quelle actrice joue Loïs Lane dans « Superman » (2025) ? | Rachel Brosnahan | Michelle Yeoh | Elizabeth Debicki | Zendaya | Léa Seydoux
Quel rôle joue Rachel Brosnahan dans « Superman » (2025) ? | Loïs Lane | MJ | Deirdre | Chani | Bella Baxter
Dans quel film Rachel Brosnahan joue-t-elle Loïs Lane ? | Superman | Dune, deuxième partie | Spider-Man : No Way Home | Tenet | Everything Everywhere All at Once // Sorti en 2025.
Quel acteur joue Lex Luthor dans « Superman » (2025) ? | Nicholas Hoult | David Corenswet | Robert Pattinson | Alfred Molina | Ke Huy Quan // Aussi dans « Le Menu » (2022).
Quel rôle joue Nicholas Hoult dans « Superman » (2025) ? | Lex Luthor | Neil | Paul Atréides | Peter Parker | Paradox
== sf,act 2020 1 Tenet
Quel acteur joue le Protagoniste dans « Tenet » (2020) ? | John David Washington | Robert Pattinson | Kenneth Branagh | Hugh Jackman | Tom Holland
Quel rôle joue John David Washington dans « Tenet » (2020) ? | Le Protagoniste | Neil | Andreï Sator | Waymond Wang | Stilgar
Dans quel film John David Washington joue-t-il le Protagoniste ? | Tenet | Spider-Man : No Way Home | Superman | Everything Everywhere All at Once | Dune, deuxième partie // Sorti en 2020.
Quel acteur joue Neil dans « Tenet » (2020) ? | Robert Pattinson | John David Washington | Kenneth Branagh | David Corenswet | Timothée Chalamet // Aussi dans « Harry Potter et la Coupe de feu » (2005).
Quel rôle joue Robert Pattinson dans « Tenet » (2020) ? | Neil | Le Protagoniste | Andreï Sator | Lex Luthor | Feyd-Rautha
Dans quel film Robert Pattinson joue-t-il Neil ? | Tenet | Harry Potter et la Coupe de feu | Twilight, chapitre I : Fascination | Deadpool et Wolverine | Superman // Sorti en 2020.
Quel film réunit John David Washington et Robert Pattinson ? | Tenet | Spider-Man : No Way Home | Everything Everywhere All at Once | Dune, deuxième partie | Superman // Sorti en 2020.
== sf,act 2020 2 Tenet
Quelle actrice joue Kat dans « Tenet » (2020) ? | Elizabeth Debicki | Michelle Yeoh | Rachel Brosnahan | Florence Pugh | Chase Infiniti
Quel rôle joue Elizabeth Debicki dans « Tenet » (2020) ? | Kat | Deirdre | Loïs Lane | MJ | Chani
Quel acteur joue Andreï Sator dans « Tenet » (2020) ? | Kenneth Branagh | John David Washington | Robert Pattinson | Timothée Chalamet | Ryan Reynolds // Aussi dans « Le Crime de l'Orient-Express » (2017).
Quel rôle joue Kenneth Branagh dans « Tenet » (2020) ? | Andreï Sator | Le Protagoniste | Neil | Lex Luthor | Stilgar
== act 2020 1 The Batman
Quel acteur joue à la fois dans « The Batman » et dans « Tenet » ? | Robert Pattinson | Jeffrey Wright | John David Washington | Gilles Lellouche | Mads Mikkelsen
Quel acteur révélé par « Twilight » joue Batman en 2022 ? | Robert Pattinson | Taylor Lautner | Kellan Lutz | Ben Affleck | Barry Keoghan
== act,pol 2020 1 The Batman
Quel acteur joue Batman dans « The Batman » (2022) ? | Robert Pattinson | Paul Dano | Colin Farrell | François Civil | Daniel Craig // Aussi dans « Tenet » (2020).
Quel film réunit Robert Pattinson et Zoë Kravitz ? | The Batman | BAC Nord | Dune, deuxième partie | Glass Onion : Une histoire à couteaux tirés | Doctor Strange in the Multiverse of Madness // Sorti en 2022.
== act,pol 2020 2 The Batman
Quelle actrice joue Selina Kyle dans « The Batman » (2022) ? | Zoë Kravitz | Adèle Exarchopoulos | Helena Bonham Carter | Joey King | Emma Mackey
Quel rôle joue Zoë Kravitz dans « The Batman » (2022) ? | Selina Kyle | Inès | Mollie | La princesse Irulan | Jody Moreno
Dans quel film Zoë Kravitz joue-t-elle Selina Kyle ? | The Batman | BAC Nord | Mourir peut attendre | Uncharted | Glass Onion : Une histoire à couteaux tirés // Sorti en 2022.
Quel acteur joue le Sphinx dans « The Batman » (2022) ? | Paul Dano | Robert Pattinson | Colin Farrell | Karim Leklou | Romain Duris // Aussi dans « Prisoners » (2013).
Quel rôle joue Paul Dano dans « The Batman » (2022) ? | Le Sphinx | Le Pingouin | James Gordon | Greg | Kid
Quel acteur joue le Pingouin dans « The Batman » (2022) ? | Colin Farrell | Robert Pattinson | Paul Dano | Karim Leklou | Tom Holland // Aussi dans « Minority Report » (2002).
Quel rôle joue Colin Farrell dans « The Batman » (2022) ? | Le Pingouin | Le Sphinx | James Gordon | Sensei Sergio | Andreï Sator
== act,pol 2020 3 The Batman
Quel acteur joue James Gordon dans « The Batman » (2022) ? | Jeffrey Wright | Robert Pattinson | Paul Dano | Gilles Lellouche | Daniel Craig
== act,com 2020 2 The Fall Guy
Quel acteur joue Colt Seavers dans « The Fall Guy » (2024) ? | Ryan Gosling | Aaron Taylor-Johnson | Brad Pitt | Ke Huy Quan | Hugh Jackman // Aussi dans « Blade Runner 2049 » (2017).
Quel rôle joue Ryan Gosling dans « The Fall Guy » (2024) ? | Colt Seavers | Tom Ryder | Coccinelle | Waymond Wang | Un Oompa-Loompa
Dans quel film Ryan Gosling joue-t-il Colt Seavers ? | The Fall Guy | Blade Runner 2049 | La La Land | Bullet Train | Deadpool et Wolverine // Sorti en 2024.
Quelle actrice joue Jody Moreno dans « The Fall Guy » (2024) ? | Emily Blunt | Michelle Yeoh | Olivia Colman | Elizabeth Debicki | Eva Green // Aussi dans « Edge of Tomorrow » (2014).
Quel rôle joue Emily Blunt dans « The Fall Guy » (2024) ? | Jody Moreno | Evelyn Wang | Le Prince | Éléonore | La présidente Orlean
Dans quel film Emily Blunt joue-t-elle Jody Moreno ? | The Fall Guy | Edge of Tomorrow | Oppenheimer | Bullet Train | Everything Everywhere All at Once // Sorti en 2024.
Quel film réunit Ryan Gosling et Emily Blunt ? | The Fall Guy | Bullet Train | Everything Everywhere All at Once | Deadpool et Wolverine | Napoléon // Sorti en 2024.
== com 2020 2 The Fall Guy
Quelle actrice joue à la fois dans « The Fall Guy » et dans « Jungle Cruise » ? | Emily Blunt | Michelle Yeoh | Joey King | Léa Seydoux | America Ferrera
Quel acteur joue à la fois dans « The Fall Guy » et dans « Barbie » ? | Ryan Gosling | Will Ferrell | Aaron Taylor-Johnson | Ryan Reynolds | Brian Tyree Henry
== act,com 2020 3 The Fall Guy
Quel acteur joue Tom Ryder dans « The Fall Guy » (2024) ? | Aaron Taylor-Johnson | Ryan Gosling | Ryan Reynolds | Brian Tyree Henry | Timothée Chalamet // Aussi dans « Bullet Train » (2022).
Quel rôle joue Aaron Taylor-Johnson dans « The Fall Guy » (2024) ? | Tom Ryder | Colt Seavers | Tangerine | Frank Wolff | Paulo
== hor 2020 1 The Substance
{Miroir}{Étoile}Quelle star de « Ghost » est inoubliable dans ce film de 2024 ? | Demi Moore | Whoopi Goldberg | Sharon Stone | Nicole Kidman | Meg Ryan // « The Substance ».
== hor,sf 2020 1 The Substance
Quelle actrice joue Elisabeth Sparkle dans « The Substance » (2024) ? | Demi Moore | Margaret Qualley | Allison Williams | Zendaya | Meryl Streep // Aussi dans « Ghost » (1990).
Quel rôle joue Demi Moore dans « The Substance » (2024) ? | Elisabeth Sparkle | Sue | Emerald Haywood | Evelyn Wang | Nadia
Dans quel film Demi Moore joue-t-elle Elisabeth Sparkle ? | The Substance | Ghost | M3GAN | Invisible Man | Nope // Sorti en 2024.
Quelle actrice joue Sue dans « The Substance » (2024) ? | Margaret Qualley | Demi Moore | Allison Williams | Keke Palmer | Elisabeth Moss // Aussi dans « Once Upon a Time... in Hollywood » (2019).
Quel rôle joue Margaret Qualley dans « The Substance » (2024) ? | Sue | Elisabeth Sparkle | Gemma | Emerald Haywood | Cecilia Kass
Dans quel film Margaret Qualley joue-t-elle Sue ? | The Substance | Once Upon a Time... in Hollywood | M3GAN | Invisible Man | Nope // Sorti en 2024.
Quel film réunit Demi Moore et Margaret Qualley ? | The Substance | Invisible Man | Nope | M3GAN | Dune // Sorti en 2024.
== hor,sf 2020 2 The Substance
Quel acteur joue Harvey dans « The Substance » (2024) ? | Dennis Quaid | Steven Yeun | Oliver Jackson-Cohen | Jason Momoa | Michael B. Jordan
Quel rôle joue Dennis Quaid dans « The Substance » (2024) ? | Harvey | OJ Haywood | Smoke et Stack | Le chef Slowik | Neil
== dra 2020 1 The Whale
Quel acteur joue Charlie dans « The Whale » (2022) ? | Brendan Fraser | Jean Dujardin | Tom Conti | Bastien Bouillon | Pierre Niney // Aussi dans « La Momie » (1999).
Quel rôle joue Brendan Fraser dans « The Whale » (2022) ? | Charlie | Mathieu Vasseur | Le colonel Parker | Bob Ferguson | Lewis Strauss
Dans quel film Brendan Fraser joue-t-il Charlie ? | The Whale | La Momie | Une bataille après l'autre | Boîte noire | F1, le film // Sorti en 2022.
Quel film réunit Brendan Fraser et Sadie Sink ? | The Whale | L'Amour ouf | Napoléon | Le Règne animal | Novembre // Sorti en 2022.
Quel acteur de « La Momie » a reçu l'Oscar pour « The Whale » ? | Brendan Fraser | Dwayne Johnson | John Hannah | Tom Cruise | Jude Law
== dra 2020 2 The Whale
Quelle actrice joue Ellie dans « The Whale » (2022) ? | Sadie Sink | Hong Chau | Sandrine Kiberlain | Lou de Laâge | Jennifer Connelly
Quel rôle joue Sadie Sink dans « The Whale » (2022) ? | Ellie | Liz | Joan Baez | Kate McKenna | Mollie
Dans quel film Sadie Sink joue-t-elle Ellie ? | The Whale | L'Amour ouf | F1, le film | Oppenheimer | House of Gucci // Sorti en 2022.
Quelle actrice joue Liz dans « The Whale » (2022) ? | Hong Chau | Sadie Sink | Lou de Laâge | Vanessa Kirby | Adèle Exarchopoulos
Quel rôle joue Hong Chau dans « The Whale » (2022) ? | Liz | Ellie | Penny Benjamin | Mercédès | Sylvie Russo
== act 2020 1 Top Gun : Maverick
{Avion}{Moto}Quel acteur reprend son rôle 36 ans plus tard dans ce film de 2022 ? | Tom Cruise | Harrison Ford | Michael Keaton | Sylvester Stallone | Bruce Willis // « Top Gun : Maverick ».
== act,dra 2020 1 Top Gun : Maverick
Quel acteur joue Maverick dans « Top Gun : Maverick » (2022) ? | Tom Cruise | Miles Teller | Glen Powell | Brad Pitt | Benicio del Toro // Aussi dans « Top Gun » (1986).
Quel acteur joue Rooster dans « Top Gun : Maverick » (2022) ? | Miles Teller | Tom Cruise | Glen Powell | Benicio del Toro | Javier Bardem // Aussi dans « Whiplash » (2014).
Quel rôle joue Miles Teller dans « Top Gun : Maverick » (2022) ? | Rooster | Hangman | Iceman | Joshua Pearce | Paul Barras
Dans quel film Miles Teller joue-t-il Rooster ? | Top Gun : Maverick | Whiplash | Une bataille après l'autre | F1, le film | Napoléon // Sorti en 2022.
Quel film réunit Tom Cruise et Miles Teller ? | Top Gun : Maverick | F1, le film | Une bataille après l'autre | Napoléon | Adieu les cons // Sorti en 2022.
== act,dra 2020 2 Top Gun : Maverick
Quelle actrice joue Penny Benjamin dans « Top Gun : Maverick » (2022) ? | Jennifer Connelly | Vanessa Kirby | Teyana Taylor | Hong Chau | Marie-Julie Baup // Aussi dans « Un homme d'exception » (2001).
Quel rôle joue Jennifer Connelly dans « Top Gun : Maverick » (2022) ? | Penny Benjamin | Joséphine | Lucilla | Kat | Milady de Winter
Quel acteur joue Iceman dans « Top Gun : Maverick » (2022) ? | Val Kilmer | Tom Cruise | Miles Teller | Sean Penn | Damson Idris // Aussi dans « Willow » (1988).
== act,dra 2020 3 Top Gun : Maverick
Quel acteur joue Hangman dans « Top Gun : Maverick » (2022) ? | Glen Powell | Tom Cruise | Miles Teller | Joaquin Phoenix | Brad Pitt
Quel rôle joue Glen Powell dans « Top Gun : Maverick » (2022) ? | Hangman | Rooster | Iceman | Sonny Hayes | Bob Ferguson
== com 2020 1 Un p'tit truc en plus
Quel acteur joue Paulo dans « Un p'tit truc en plus » (2024) ? | Artus | Clovis Cornillac | Brad Pitt | Benjamin Lavernhe | Leonardo DiCaprio
Quel rôle joue Artus dans « Un p'tit truc en plus » (2024) ? | Paulo | La Fraise | Ken | Graindemaïs | Jason Orlean
Dans quel film Artus joue-t-il Paulo ? | Un p'tit truc en plus | Deadpool et Wolverine | Free Guy | SOS Fantômes : L'Héritage | Astérix et Obélix : L'Empire du Milieu // Sorti en 2024.
Quel acteur joue la Fraise dans « Un p'tit truc en plus » (2024) ? | Clovis Cornillac | Artus | Gilles Lellouche | Albert Dupontel | Jack Whitehall // Aussi dans « Brice de Nice » (2005).
Quel rôle joue Clovis Cornillac dans « Un p'tit truc en plus » (2024) ? | La Fraise | Paulo | Ken | Raphaël | Edgin
Dans quel film Clovis Cornillac joue-t-il la Fraise ? | Un p'tit truc en plus | Brice de Nice | Free Guy | Wonka | Bullet Train // Sorti en 2024.
Quel film réunit Artus et Clovis Cornillac ? | Un p'tit truc en plus | Barbie | Bullet Train | Coupez ! | Antoinette dans les Cévennes // Sorti en 2024.
Quel humoriste a réalisé et joue « Un p'tit truc en plus » ? | Artus | Jarry | Kev Adams | Malik Bentalha | Franck Gastambide
== dra 2020 1 Un parfait inconnu
Quel acteur joue Bob Dylan dans « Un parfait inconnu » (2024) ? | Timothée Chalamet | Edward Norton | Leonardo DiCaprio | André Dussollier | Adam Driver // Aussi dans « Wonka » (2023).
Quel rôle joue Timothée Chalamet dans « Un parfait inconnu » (2024) ? | Bob Dylan | Pete Seeger | Émile | Fred | Rooster
Dans quel film Timothée Chalamet joue-t-il Bob Dylan ? | Un parfait inconnu | Dune, deuxième partie | Dune | Une bataille après l'autre | Boîte noire // Sorti en 2024.
Quel film réunit Timothée Chalamet et Monica Barbaro ? | Un parfait inconnu | Top Gun : Maverick | F1, le film | Killers of the Flower Moon | Adieu les cons // Sorti en 2024.
== dra 2020 2 Un parfait inconnu
Quelle actrice joue Joan Baez dans « Un parfait inconnu » (2024) ? | Monica Barbaro | Elle Fanning | Jennifer Connelly | Marion Barbeau | Olivia DeJonge
Quel rôle joue Monica Barbaro dans « Un parfait inconnu » (2024) ? | Joan Baez | Sylvie Russo | Ellie | Penny Benjamin | Kate McKenna
Dans quel film Monica Barbaro joue-t-elle Joan Baez ? | Un parfait inconnu | Boîte noire | Le Comte de Monte-Cristo | Napoléon | Pauvres créatures // Sorti en 2024.
Quel acteur joue Pete Seeger dans « Un parfait inconnu » (2024) ? | Edward Norton | Timothée Chalamet | Al Pacino | Tahar Rahim | Leonardo DiCaprio // Aussi dans « Glass Onion : Une histoire à couteaux tirés » (2022).
Quel rôle joue Edward Norton dans « Un parfait inconnu » (2024) ? | Pete Seeger | Bob Dylan | Pierre Roche | Harlander | Lewis Strauss
Quelle actrice joue Sylvie Russo dans « Un parfait inconnu » (2024) ? | Elle Fanning | Monica Barbaro | Vanessa Kirby | Jennifer Connelly | Mia Goth // Aussi dans « Maléfique » (2014).
Quel rôle joue Elle Fanning dans « Un parfait inconnu » (2024) ? | Sylvie Russo | Joan Baez | Julia | Jackie | Perfidia
== act 2020 1 Uncharted
Quel acteur joue à la fois dans « Uncharted » et dans « Spider-Man : No Way Home » ? | Tom Holland | Benedict Cumberbatch | Willem Dafoe | Paul Mescal | Harrison Ford
== ave,act 2020 1 Uncharted
Quel acteur joue Nathan Drake dans « Uncharted » (2022) ? | Tom Holland | Mark Wahlberg | Antonio Banderas | Vincent Cassel | Timothée Chalamet // Aussi dans « Spider-Man : No Way Home » (2021).
Quel rôle joue Tom Holland dans « Uncharted » (2022) ? | Nathan Drake | Victor Sullivan | Moncada | Jürgen Voller | Lucius
Dans quel film Tom Holland joue-t-il Nathan Drake ? | Uncharted | Spider-Man : No Way Home | Les Trois Mousquetaires : D'Artagnan | Dune, deuxième partie | Gladiator II // Sorti en 2022.
Quel acteur joue Victor Sullivan dans « Uncharted » (2022) ? | Mark Wahlberg | Tom Holland | Antonio Banderas | Denzel Washington | Mads Mikkelsen // Aussi dans « Les Infiltrés » (2006).
Quel rôle joue Mark Wahlberg dans « Uncharted » (2022) ? | Victor Sullivan | Nathan Drake | Moncada | Acacius | Athos
Dans quel film Mark Wahlberg joue-t-il Victor Sullivan ? | Uncharted | Les Infiltrés | Les Trois Mousquetaires : D'Artagnan | Indiana Jones et le Cadran de la destinée | Gladiator II // Sorti en 2022.
Quel film réunit Tom Holland et Mark Wahlberg ? | Uncharted | Indiana Jones et le Cadran de la destinée | Dune, deuxième partie | Gladiator II | Les Trois Mousquetaires : D'Artagnan // Sorti en 2022.
== ave,act 2020 2 Uncharted
Quel acteur joue Moncada dans « Uncharted » (2022) ? | Antonio Banderas | Tom Holland | Mark Wahlberg | Harrison Ford | Vincent Cassel // Aussi dans « Le Masque de Zorro » (1998).
Quel rôle joue Antonio Banderas dans « Uncharted » (2022) ? | Moncada | Nathan Drake | Victor Sullivan | Paul Atréides | Acacius
== ave,act 2020 3 Uncharted
Quelle actrice joue Chloe Frazer dans « Uncharted » (2022) ? | Sophia Ali | Zendaya | Phoebe Waller-Bridge | Eva Green | Rachel Brosnahan
Quel rôle joue Sophia Ali dans « Uncharted » (2022) ? | Chloe Frazer | Margot Fenring | Constance Bonacieux | Madeleine Swann | Chani
== act,dra 2020 1 Une bataille après l'autre
Quel acteur joue Bob Ferguson dans « Une bataille après l'autre » (2025) ? | Leonardo DiCaprio | Sean Penn | Benicio del Toro | Tom Cruise | Joaquin Phoenix // Aussi dans « Don't Look Up : Déni cosmique » (2021).
Quel rôle joue Leonardo DiCaprio dans « Une bataille après l'autre » (2025) ? | Bob Ferguson | Le colonel Lockjaw | Sensei Sergio | Ruben Cervantes | Paul Barras
Dans quel film Leonardo DiCaprio joue-t-il Bob Ferguson ? | Une bataille après l'autre | Don't Look Up : Déni cosmique | Once Upon a Time... in Hollywood | Top Gun : Maverick | Napoléon // Sorti en 2025.
Quel film réunit Leonardo DiCaprio et Sean Penn ? | Une bataille après l'autre | Napoléon | Top Gun : Maverick | F1, le film | Frankenstein // Sorti en 2025.
== act,dra 2020 2 Une bataille après l'autre
Quel acteur joue le colonel Lockjaw dans « Une bataille après l'autre » (2025) ? | Sean Penn | Leonardo DiCaprio | Benicio del Toro | Miles Teller | Damson Idris
Quel rôle joue Sean Penn dans « Une bataille après l'autre » (2025) ? | Le colonel Lockjaw | Bob Ferguson | Sensei Sergio | Paul Barras | Sonny Hayes
Dans quel film Sean Penn joue-t-il le colonel Lockjaw ? | Une bataille après l'autre | Top Gun : Maverick | Napoléon | F1, le film | L'Amour ouf // Sorti en 2025.
Quel acteur joue sensei Sergio dans « Une bataille après l'autre » (2025) ? | Benicio del Toro | Leonardo DiCaprio | Sean Penn | Tom Cruise | Joaquin Phoenix // Aussi dans « Usual Suspects » (1995).
Quel rôle joue Benicio del Toro dans « Une bataille après l'autre » (2025) ? | Sensei Sergio | Bob Ferguson | Le colonel Lockjaw | Joshua Pearce | Paul Barras
== act,dra 2020 3 Une bataille après l'autre
Quelle actrice joue Perfidia dans « Une bataille après l'autre » (2025) ? | Teyana Taylor | Chase Infiniti | Jennifer Connelly | Vanessa Kirby | Xochitl Gomez
Quel rôle joue Teyana Taylor dans « Une bataille après l'autre » (2025) ? | Perfidia | Willa | Joséphine | Penny Benjamin | Evelyn Wang
Quelle actrice joue Willa dans « Une bataille après l'autre » (2025) ? | Chase Infiniti | Teyana Taylor | Vanessa Kirby | Kerry Condon | Sadie Sink
== fan 2020 1 Wicked
Quelle actrice joue Elphaba dans « Wicked » (2024) ? | Cynthia Erivo | Ariana Grande | Michelle Yeoh | Winona Ryder | Elizabeth Olsen
Quel rôle joue Cynthia Erivo dans « Wicked » (2024) ? | Elphaba | Glinda | Mme Morrible | Holga | Ariel
Dans quel film Cynthia Erivo joue-t-elle Elphaba ? | Wicked | Jungle Cruise | Doctor Strange in the Multiverse of Madness | Donjons & Dragons : L'Honneur des voleurs | Barbie // Sorti en 2024.
Quel film réunit Cynthia Erivo et Ariana Grande ? | Wicked | La Petite Sirène | Barbie | Nosferatu | Wonka // Sorti en 2024.
{Balai}{Château}Quelle chanteuse joue Glinda dans ce film de 2024 ? | Ariana Grande | Dua Lipa | Lady Gaga | Selena Gomez | Taylor Swift // « Wicked ».
== fan 2020 2 Wicked
Quelle actrice joue Glinda dans « Wicked » (2024) ? | Ariana Grande | Cynthia Erivo | Michelle Yeoh | Winona Ryder | Xochitl Gomez
Quel rôle joue Ariana Grande dans « Wicked » (2024) ? | Glinda | Elphaba | Mme Morrible | Holga | Ariel
Dans quel film Ariana Grande joue-t-elle Glinda ? | Wicked | Nosferatu | Jungle Cruise | Barbie | Wonka // Sorti en 2024.
Quel acteur joue Fiyero dans « Wicked » (2024) ? | Jonathan Bailey | Jeff Goldblum | Benedict Cumberbatch | Hugh Grant | Oscar Isaac
Quel rôle joue Jonathan Bailey dans « Wicked » (2024) ? | Fiyero | Le Magicien d'Oz | Frank Wolff | Le roi Triton | Edgin
Quel acteur joue le Magicien d'Oz dans « Wicked » (2024) ? | Jeff Goldblum | Jonathan Bailey | Chris Pine | Willem Dafoe | Benedict Cumberbatch // Aussi dans « Independence Day » (1996).
Quel rôle joue Jeff Goldblum dans « Wicked » (2024) ? | Le Magicien d'Oz | Fiyero | Émile | Gary Grooberson | Edgin
Quelle actrice joue Mme Morrible dans « Wicked » (2024) ? | Michelle Yeoh | Cynthia Erivo | Ariana Grande | Michelle Rodriguez | Adèle Exarchopoulos // Aussi dans « Everything Everywhere All at Once » (2022).
== fan,com 2020 1 Wonka
Quel acteur joue Willy Wonka dans « Wonka » (2023) ? | Timothée Chalamet | Hugh Grant | Will Ferrell | Regé-Jean Page | Finn Wolfhard // Aussi dans « Dune » (2021).
Quel acteur joue un Oompa-Loompa dans « Wonka » (2023) ? | Hugh Grant | Timothée Chalamet | Jack Whitehall | Ryan Gosling | Chris Pine // Aussi dans « Le Journal de Bridget Jones » (2001).
Quel rôle joue Hugh Grant dans « Wonka » (2023) ? | Un Oompa-Loompa | Xenk | Ken | Wolf Jackson | Frank Wolff
Dans quel film Hugh Grant joue-t-il un Oompa-Loompa ? | Wonka | Coup de foudre à Notting Hill | Le Journal de Bridget Jones | Donjons & Dragons : L'Honneur des voleurs | Barbie // Sorti en 2023.
Quel film réunit Timothée Chalamet et Hugh Grant ? | Wonka | SOS Fantômes : L'Héritage | Barbie | Beetlejuice Beetlejuice | Jungle Cruise // Sorti en 2023.
{Tablette de chocolat}{Haut-de-forme}Quel acteur joue ce chocolatier jeune en 2023 ? | Timothée Chalamet | Tom Holland | Austin Butler | Johnny Depp | Barry Keoghan // « Wonka ».
== fan,com 2020 2 Wonka
Quelle actrice joue Mme Scrubbit dans « Wonka » (2023) ? | Olivia Colman | Calah Lane | Jenna Ortega | Emily Blunt | Mckenna Grace
Quel rôle joue Olivia Colman dans « Wonka » (2023) ? | Mme Scrubbit | Noodle | Callie | Holga | Lydia Deetz
== fan,com 2020 3 Wonka
Quelle actrice joue Noodle dans « Wonka » (2023) ? | Calah Lane | Olivia Colman | Winona Ryder | America Ferrera | Emily Blunt
Quel rôle joue Calah Lane dans « Wonka » (2023) ? | Noodle | Mme Scrubbit | Astrid | Gloria | Phoebe
`;
window.QCM_IMAGES = {"Allemagne": "allemagne", "Araignée": "araignee", "Arc et flèche": "arc-et-fleche", "Australie": "australie", "Autobus": "autobus", "Avion": "avion", "Bague": "bague", "Baguette magique": "baguette-magique", "Balai": "balai", "Ballon gonflable": "ballon-gonflable", "Belgique": "belgique", "Bombe": "bombe", "Boussole": "boussole", "Canada": "canada", "Cassette vidéo": "cassette-video", "Chapeau": "chapeau", "Chat roux": "chat-roux", "Chaussons de danse": "chaussons-de-danse", "Chaussure": "chaussure", "Chaussure de course": "chaussure-de-course", "Chauve-souris": "chauve-souris", "Cheval": "cheval", "Chien": "chien", "Château": "chateau", "Ciseaux": "ciseaux", "Citrouille d'Halloween": "citrouille-d-halloween", "Clown": "clown", "Couronne": "couronne", "Crocodile": "crocodile", "Crâne": "crane", "Cuillère": "cuillere", "Cycliste": "cycliste", "Cygne": "cygne", "Dague": "dague", "Danemark": "danemark", "Dauphin": "dauphin", "Diamant": "diamant", "Dé": "de", "Escrimeur": "escrimeur", "Extraterrestre": "extraterrestre", "Fantôme": "fantome", "Fauteuil roulant": "fauteuil-roulant", "Finlande": "finlande", "Fiole": "fiole", "France": "france", "Fromage": "fromage", "Fusée": "fusee", "Gant de boxe": "gant-de-boxe", "Glaçon": "glacon", "Gorille": "gorille", "Hache": "hache", "Haltérophile": "halterophile", "Hamburger": "hamburger", "Hameçon": "hamecon", "Haut-de-forme": "haut-de-forme", "Hibou": "hibou", "Horloge": "horloge", "Hélicoptère": "helicoptere", "Hôtel": "hotel", "Interdit": "interdit", "Irlande": "irlande", "Islande": "islande", "Italie": "italie", "Joker": "joker", "Lapin": "lapin", "Lettre": "lettre", "Lit": "lit", "Livre": "livre", "Loupe": "loupe", "Lunettes de soleil": "lunettes-de-soleil", "Main": "main", "Marteau": "marteau", "Masque de plongée": "masque-de-plongee", "Miroir": "miroir", "Montre": "montre", "Moto": "moto", "Mouche": "mouche", "Mouton": "mouton", "Nageur": "nageur", "Neige": "neige", "Norvège": "norvege", "Note de musique": "note-de-musique", "Nouvelle-Zélande": "nouvelle-zelande", "Oiseau": "oiseau", "Oreille": "oreille", "Ours brun": "ours-brun", "Papillon": "papillon", "Paquebot": "paquebot", "Pastèque": "pasteque", "Pays-Bas": "pays-bas", "Piano": "piano", "Pizza": "pizza", "Plante en pot": "plante-en-pot", "Pleine lune": "pleine-lune", "Plume": "plume", "Pologne": "pologne", "Pomme": "pomme", "Pomme de terre": "pomme-de-terre", "Poupées": "poupees", "Père Noël": "pere-noel", "Requin": "requin", "Rhinocéros": "rhinoceros", "Robot": "robot", "Rose": "rose", "Royaume-Uni": "royaume-uni", "Russie": "russie", "Seau": "seau", "Serpent": "serpent", "Soleil": "soleil", "Suisse": "suisse", "Surfeur": "surfeur", "Suède": "suede", "Tablette de chocolat": "tablette-de-chocolat", "Tambour": "tambour", "Tasse": "tasse", "Taxi": "taxi", "Tigre": "tigre", "Tyrannosaure": "tyrannosaure", "Téléphone": "telephone", "Vague": "vague", "Valise": "valise", "Vampire": "vampire", "Ver": "ver", "Verre de lait": "verre-de-lait", "Violon": "violon", "Voilier": "voilier", "Voiture": "voiture", "Volcan": "volcan", "Vélo": "velo", "Zombie": "zombie", "Âne": "ane", "Échelle": "echelle", "Écosse": "ecosse", "Épées": "epees", "États-Unis": "etats-unis", "Étoile": "etoile"};

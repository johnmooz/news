/* Quiz Pokémon : la banque de questions (facile à compléter).
   Une ligne = une question :  Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul.
   {Pikachu} = l'image de ce Pokémon, dans la question ou dans les réponses.
   {!Pikachu} = son ombre.   {+Pikachu@40,30} = un détail agrandi, centré à 40 % de la largeur et 30 % de la hauteur.
   == époque niveau : a90 (1996-1999), a00 (2000-2009), a10 (2010-2019) ou a20 (depuis 2020) ; 1 facile, 2 moyen, 3 difficile.
   Les images ne sont pas dans ce dépôt : la page les affiche depuis PokeAPI grâce au numéro de Pokédex (QCM_NOMS, tout en bas). */
window.QCM_TEXTE = `
== a90 1
{Bulbizarre} Quel est ce Pokémon ? | Bulbizarre | Wattouat | Démolosse | Togetic | Salamèche // Pokémon Graine, type Plante et Poison, n° 1 du Pokédex.
{Herbizarre} Quel est ce Pokémon ? | Herbizarre | Insécateur | Tauros | Aligatueur | Triopikeur // Pokémon Graine, type Plante et Poison, n° 2 du Pokédex.
{Florizarre} Quel est ce Pokémon ? | Florizarre | Steelix | Pyroli | Dracolosse | Voltali // Pokémon Graine, type Plante et Poison, n° 3 du Pokédex.
{Salamèche} Quel est ce Pokémon ? | Salamèche | Pichu | Nostenfer | Mew | Léviator // Pokémon Lézard, type Feu, n° 4 du Pokédex.
{Reptincel} Quel est ce Pokémon ? | Reptincel | Ptéra | Entei | Mentali | Scarhino // Pokémon Flamme, type Feu, n° 5 du Pokédex.
{Dracaufeu} Quel est ce Pokémon ? | Dracaufeu | Fouinette | Pichu | Magnéti | Dracolosse // Pokémon Flamme, type Feu et Vol, n° 6 du Pokédex.
{Carapuce} Quel est ce Pokémon ? | Carapuce | Férosinge | Galopa | Embrylex | Roucarnage // Pokémon Minitortue, type Eau, n° 7 du Pokédex.
{Carabaffe} Quel est ce Pokémon ? | Carabaffe | Entei | Ymphect | Raichu | Mackogneur // Pokémon Tortue, type Eau, n° 8 du Pokédex.
{Tortank} Quel est ce Pokémon ? | Tortank | Hoothoot | Porygon | Carapuce | Raikou // Pokémon Carapace, type Eau, n° 9 du Pokédex.
{Chenipan} Quel est ce Pokémon ? | Chenipan | Tauros | Pyroli | Rondoudou | Kicklee // Pokémon Ver, type Insecte, n° 10 du Pokédex.
{Papilusion} Quel est ce Pokémon ? | Papilusion | Mew | Évoli | Herbizarre | Marill // Pokémon Papillon, type Insecte et Vol, n° 12 du Pokédex.
{Roucool} Quel est ce Pokémon ? | Roucool | Grodoudou | Raichu | Abra | Scarhino // Pokémon Minoiseau, type Normal et Vol, n° 16 du Pokédex.
{Roucarnage} Quel est ce Pokémon ? | Roucarnage | Alakazam | Axoloto | Minidraco | Cizayox // Pokémon Oiseau, type Normal et Vol, n° 18 du Pokédex.
{Rattata} Quel est ce Pokémon ? | Rattata | Racaillou | Abo | Léviator | Scarabrute // Pokémon Souris, type Normal, n° 19 du Pokédex.
{Abo} Quel est ce Pokémon ? | Abo | Abra | Poissirène | Simularbre | Ectoplasma // Pokémon Serpent, type Poison, n° 23 du Pokédex.
{Arbok} Quel est ce Pokémon ? | Arbok | Carabaffe | Togetic | Simularbre | Évoli // Pokémon Cobra, type Poison, n° 24 du Pokédex.
{Pikachu} Quel est ce Pokémon ? | Pikachu | Carabaffe | Électhor | Smogo | Tyranocif // Pokémon Souris, type Électrik, n° 25 du Pokédex.
{Raichu} Quel est ce Pokémon ? | Raichu | Férosinge | Magmar | Ho-Oh | Roucool // Pokémon Souris, type Électrik, n° 26 du Pokédex.
{Sabelette} Quel est ce Pokémon ? | Sabelette | Caninos | Germignon | Krabby | Malosse // Pokémon Souris, type Sol, n° 27 du Pokédex.
{Mélofée} Quel est ce Pokémon ? | Mélofée | Reptincel | Leveinard | Leuphorie | Racaillou // Pokémon Fée, type Fée, n° 35 du Pokédex.
{Mélodelfe} Quel est ce Pokémon ? | Mélodelfe | Smogo | Raichu | Scarabrute | Lugia // Pokémon Fée, type Fée, n° 36 du Pokédex.
{Goupix} Quel est ce Pokémon ? | Goupix | Flagadoss | Smogogo | Voltali | Sabelette // Pokémon Renard, type Feu, n° 37 du Pokédex.
{Feunard} Quel est ce Pokémon ? | Feunard | Kicklee | Steelix | Voltorbe | Lokhlass // Pokémon Renard, type Feu, n° 38 du Pokédex.
{Rondoudou} Quel est ce Pokémon ? | Rondoudou | Draco | Métamorph | Noctali | Nosferapti // Pokémon Bouboule, type Normal et Fée, n° 39 du Pokédex.
{Grodoudou} Quel est ce Pokémon ? | Grodoudou | Kaiminus | Magmar | Gravalanch | Tyranocif // Pokémon Bouboule, type Normal et Fée, n° 40 du Pokédex.
{Nosferapti} Quel est ce Pokémon ? | Nosferapti | Donphan | Mentali | Alakazam | Poissirène // Pokémon Chovsouris, type Poison et Vol, n° 41 du Pokédex.
{Taupiqueur} Quel est ce Pokémon ? | Taupiqueur | Leveinard | Cadoizo | Machopeur | Typhlosion // Pokémon Taupe, type Sol, n° 50 du Pokédex.
{Triopikeur} Quel est ce Pokémon ? | Triopikeur | Ronflex | Voltorbe | Roigada | Goupix // Pokémon Taupe, type Sol, n° 51 du Pokédex.
{Miaouss} Quel est ce Pokémon ? | Miaouss | Mélodelfe | Pikachu | Électhor | Kadabra // Pokémon Chadégout, type Normal, n° 52 du Pokédex.
{Persian} Quel est ce Pokémon ? | Persian | Bulbizarre | Queulorior | Taupiqueur | Spectrum // Pokémon Chadeville, type Normal, n° 53 du Pokédex.
{Psykokwak} Quel est ce Pokémon ? | Psykokwak | Grolem | Teddiursa | Cadoizo | Arcanin // Pokémon Canard, type Eau, n° 54 du Pokédex.
{Akwakwak} Quel est ce Pokémon ? | Akwakwak | Canarticho | Magnéti | Voltali | Ramoloss // Pokémon Canard, type Eau, n° 55 du Pokédex.
{Férosinge} Quel est ce Pokémon ? | Férosinge | Germignon | Carapuce | Wattouat | Porygon // Pokémon Porsinge, type Combat, n° 56 du Pokédex.
{Colossinge} Quel est ce Pokémon ? | Colossinge | Qulbutoké | Ponyta | Pichu | Germignon // Pokémon Porsinge, type Combat, n° 57 du Pokédex.
{Caninos} Quel est ce Pokémon ? | Caninos | Roucool | Lokhlass | Aligatueur | Axoloto // Pokémon Chiot, type Feu, n° 58 du Pokédex.
{Arcanin} Quel est ce Pokémon ? | Arcanin | Qulbutoké | Fantominus | Machopeur | Canarticho // Pokémon Légendaire, type Feu, n° 59 du Pokédex.
{Ptitard} Quel est ce Pokémon ? | Ptitard | Nosferapti | Sabelette | Draco | Raikou // Pokémon Têtard, type Eau, n° 60 du Pokédex.
{Têtarte} Quel est ce Pokémon ? | Têtarte | Grodoudou | Machoc | Lippoutou | Pikachu // Pokémon Têtard, type Eau, n° 61 du Pokédex.
{Abra} Quel est ce Pokémon ? | Abra | Kangourex | Aligatueur | Ramoloss | Herbizarre // Pokémon Psy, type Psy, n° 63 du Pokédex.
{Kadabra} Quel est ce Pokémon ? | Kadabra | Dracolosse | Arbok | Hypotrempe | Tygnon // Pokémon Psy, type Psy, n° 64 du Pokédex.
{Alakazam} Quel est ce Pokémon ? | Alakazam | Noctali | Ponyta | Onix | Scarhino // Pokémon Psy, type Psy, n° 65 du Pokédex.
{Machoc} Quel est ce Pokémon ? | Machoc | Dracaufeu | Scarhino | Papilusion | Métamorph // Pokémon Colosse, type Combat, n° 66 du Pokédex.
{Machopeur} Quel est ce Pokémon ? | Machopeur | Lokhlass | Celebi | Aquali | Porygon // Pokémon Colosse, type Combat, n° 67 du Pokédex.
{Mackogneur} Quel est ce Pokémon ? | Mackogneur | Ptéra | Smogo | Togepi | Kadabra // Pokémon Colosse, type Combat, n° 68 du Pokédex.
{Chétiflor} Quel est ce Pokémon ? | Chétiflor | Héricendre | Insécateur | Caninos | Triopikeur // Pokémon Fleur, type Plante et Poison, n° 69 du Pokédex.
{Racaillou} Quel est ce Pokémon ? | Racaillou | Papilusion | Voltorbe | Démolosse | Tygnon // Pokémon Roche, type Roche et Sol, n° 74 du Pokédex.
{Gravalanch} Quel est ce Pokémon ? | Gravalanch | Malosse | Noctali | Scarabrute | Aligatueur // Pokémon Roche, type Roche et Sol, n° 75 du Pokédex.
{Grolem} Quel est ce Pokémon ? | Grolem | Qulbutoké | Smogo | Spectrum | Suicune // Pokémon Titanesque, type Roche et Sol, n° 76 du Pokédex.
{Ponyta} Quel est ce Pokémon ? | Ponyta | Malosse | Arcanin | Kadabra | Hoothoot // Pokémon Cheval Feu, type Feu, n° 77 du Pokédex.
{Galopa} Quel est ce Pokémon ? | Galopa | Papilusion | Sulfura | Draco | Scarhino // Pokémon Cheval Feu, type Feu, n° 78 du Pokédex.
{Ramoloss} Quel est ce Pokémon ? | Ramoloss | Grodoudou | Férosinge | Miaouss | Ossatueur // Pokémon Crétin, type Eau et Psy, n° 79 du Pokédex.
{Flagadoss} Quel est ce Pokémon ? | Flagadoss | Herbizarre | Héricendre | Ectoplasma | Lokhlass // Pokémon Symbiose, type Eau et Psy, n° 80 du Pokédex.
{Magnéti} Quel est ce Pokémon ? | Magnéti | Métamorph | Fantominus | Reptincel | Florizarre // Pokémon Magnétique, type Électrik et Acier, n° 81 du Pokédex.
{Canarticho} Quel est ce Pokémon ? | Canarticho | Smogo | Cizayox | Roucool | Togetic // Pokémon Canard Fou, type Normal et Vol, n° 83 du Pokédex.
{Fantominus} Quel est ce Pokémon ? | Fantominus | Voltorbe | Abra | Onix | Herbizarre // Pokémon Gaz, type Spectre et Poison, n° 92 du Pokédex.
{Spectrum} Quel est ce Pokémon ? | Spectrum | Lokhlass | Canarticho | Métamorph | Léviator // Pokémon Gaz, type Spectre et Poison, n° 93 du Pokédex.
{Ectoplasma} Quel est ce Pokémon ? | Ectoplasma | Magicarpe | Raichu | Racaillou | Akwakwak // Pokémon Ombre, type Spectre et Poison, n° 94 du Pokédex.
{Onix} Quel est ce Pokémon ? | Onix | Aquali | Ponyta | Abra | Hypotrempe // Pokémon Serpenroc, type Roche et Sol, n° 95 du Pokédex.
{Krabby} Quel est ce Pokémon ? | Krabby | Rondoudou | Psykokwak | Togepi | Akwakwak // Pokémon Doux Crabe, type Eau, n° 98 du Pokédex.
{Voltorbe} Quel est ce Pokémon ? | Voltorbe | Électhor | Triopikeur | Roucarnage | Férosinge // Pokémon Balle, type Électrik, n° 100 du Pokédex.
{Osselait} Quel est ce Pokémon ? | Osselait | Grolem | Wattouat | Poissirène | Bulbizarre // Pokémon Solitaire, type Sol, n° 104 du Pokédex.
{Ossatueur} Quel est ce Pokémon ? | Ossatueur | Germignon | Taupiqueur | Écrémeuh | Tygnon // Pokémon Gard'Os, type Sol, n° 105 du Pokédex.
{Kicklee} Quel est ce Pokémon ? | Kicklee | Leuphorie | Nosferapti | Tygnon | Galopa // Pokémon Latteur, type Combat, n° 106 du Pokédex.
{Tygnon} Quel est ce Pokémon ? | Tygnon | Donphan | Kangourex | Onix | Simularbre // Pokémon Puncheur, type Combat, n° 107 du Pokédex.
{Smogo} Quel est ce Pokémon ? | Smogo | Ho-Oh | Raikou | Pikachu | Nostenfer // Pokémon Gaz Mortel, type Poison, n° 109 du Pokédex.
{Smogogo} Quel est ce Pokémon ? | Smogogo | Abra | Hoothoot | Caninos | Élektek // Pokémon Gaz Mortel, type Poison, n° 110 du Pokédex.
{Leveinard} Quel est ce Pokémon ? | Leveinard | Insécateur | Celebi | Malosse | Togepi // Pokémon Œuf, type Normal, n° 113 du Pokédex.
{Kangourex} Quel est ce Pokémon ? | Kangourex | Carabaffe | Noctali | Férosinge | Canarticho // Pokémon Maternel, type Normal, n° 115 du Pokédex.
{Hypotrempe} Quel est ce Pokémon ? | Hypotrempe | Flagadoss | Ossatueur | Mackogneur | M. Mime // Pokémon Dragon, type Eau, n° 116 du Pokédex.
{Poissirène} Quel est ce Pokémon ? | Poissirène | Togepi | Artikodin | Galopa | Pikachu // Pokémon Poisson, type Eau, n° 118 du Pokédex.
{Stari} Quel est ce Pokémon ? | Stari | Reptincel | Draco | Celebi | Léviator // Pokémon Étoile, type Eau, n° 120 du Pokédex.
{Staross} Quel est ce Pokémon ? | Staross | Tyranocif | Poissirène | Alakazam | Germignon // Pokémon Mystérieux, type Eau et Psy, n° 121 du Pokédex.
{M. Mime} Quel est ce Pokémon ? | M. Mime | Ronflex | Arbok | Feunard | Alakazam // Pokémon Bloqueur, type Psy et Fée, n° 122 du Pokédex.
{Insécateur} Quel est ce Pokémon ? | Insécateur | Mackogneur | Rondoudou | Entei | Spectrum // Pokémon Mante, type Insecte et Vol, n° 123 du Pokédex.
{Lippoutou} Quel est ce Pokémon ? | Lippoutou | Mewtwo | Cadoizo | Roucarnage | Axoloto // Pokémon Humanoïde, type Glace et Psy, n° 124 du Pokédex.
{Élektek} Quel est ce Pokémon ? | Élektek | Germignon | Poissirène | Tauros | Teddiursa // Pokémon Électrique, type Électrik, n° 125 du Pokédex.
{Magmar} Quel est ce Pokémon ? | Magmar | Dracolosse | Ronflex | Draco | Mélofée // Pokémon Crache-Feu, type Feu, n° 126 du Pokédex.
{Scarabrute} Quel est ce Pokémon ? | Scarabrute | Machoc | Leuphorie | Ho-Oh | Léviator // Pokémon Scarabée, type Insecte, n° 127 du Pokédex.
{Tauros} Quel est ce Pokémon ? | Tauros | Lippoutou | Celebi | Ymphect | Sabelette // Pokémon Buffle, type Normal, n° 128 du Pokédex.
{Magicarpe} Quel est ce Pokémon ? | Magicarpe | Ptitard | Machoc | Héricendre | Leuphorie // Pokémon Poisson, type Eau, n° 129 du Pokédex.
{Léviator} Quel est ce Pokémon ? | Léviator | Flagadoss | Abo | Celebi | Bulbizarre // Pokémon Terrifiant, type Eau et Vol, n° 130 du Pokédex.
{Lokhlass} Quel est ce Pokémon ? | Lokhlass | Kadabra | Krabby | Smogogo | Persian // Pokémon Transport, type Eau et Glace, n° 131 du Pokédex.
{Métamorph} Quel est ce Pokémon ? | Métamorph | Qulbutoké | Malosse | Machoc | Scarabrute // Pokémon Morphing, type Normal, n° 132 du Pokédex.
{Évoli} Quel est ce Pokémon ? | Évoli | Staross | Fantominus | Ymphect | Smogogo // Pokémon Évolutif, type Normal, n° 133 du Pokédex.
{Aquali} Quel est ce Pokémon ? | Aquali | Staross | Fouinette | Stari | Férosinge // Pokémon Bulleur, type Eau, n° 134 du Pokédex.
{Voltali} Quel est ce Pokémon ? | Voltali | Stari | Staross | Mentali | Draco // Pokémon Orage, type Électrik, n° 135 du Pokédex.
{Pyroli} Quel est ce Pokémon ? | Pyroli | Staross | Férosinge | Hypotrempe | Salamèche // Pokémon Flamme, type Feu, n° 136 du Pokédex.
{Porygon} Quel est ce Pokémon ? | Porygon | Insécateur | Krabby | Voltali | Démolosse // Pokémon Virtuel, type Normal, n° 137 du Pokédex.
{Ptéra} Quel est ce Pokémon ? | Ptéra | Voltali | Scarhino | Reptincel | Roigada // Pokémon Fossile, type Roche et Vol, n° 142 du Pokédex.
{Ronflex} Quel est ce Pokémon ? | Ronflex | Rattata | Donphan | Goupix | Chenipan // Pokémon Pionceur, type Normal, n° 143 du Pokédex.
{Artikodin} Quel est ce Pokémon ? | Artikodin | Leveinard | Carabaffe | Évoli | Ramoloss // Pokémon Glaciaire, type Glace et Vol, n° 144 du Pokédex.
{Électhor} Quel est ce Pokémon ? | Électhor | Tauros | Démolosse | Smogogo | Lippoutou // Pokémon Électrique, type Électrik et Vol, n° 145 du Pokédex.
{Sulfura} Quel est ce Pokémon ? | Sulfura | Galopa | Typhlosion | Ramoloss | Kicklee // Pokémon Flamme, type Feu et Vol, n° 146 du Pokédex.
{Minidraco} Quel est ce Pokémon ? | Minidraco | Mélofée | Élektek | Ptitard | Qulbutoké // Pokémon Dragon, type Dragon, n° 147 du Pokédex.
{Draco} Quel est ce Pokémon ? | Draco | Aquali | Axoloto | Écrémeuh | Férosinge // Pokémon Dragon, type Dragon, n° 148 du Pokédex.
{Dracolosse} Quel est ce Pokémon ? | Dracolosse | Typhlosion | Raichu | Roigada | Kicklee // Pokémon Dragon, type Dragon et Vol, n° 149 du Pokédex.
{Mewtwo} Quel est ce Pokémon ? | Mewtwo | Sabelette | Papilusion | Staross | Racaillou // Pokémon Génétique, type Psy, n° 150 du Pokédex.
{Mew} Quel est ce Pokémon ? | Mew | Aligatueur | Feunard | Krabby | Roucool // Pokémon Nouveau, type Psy, n° 151 du Pokédex.
{Germignon} Quel est ce Pokémon ? | Germignon | Staross | Élektek | Cizayox | Gravalanch // Pokémon Feuille, type Plante, n° 152 du Pokédex.
{Méganium} Quel est ce Pokémon ? | Méganium | Lugia | Ronflex | Smogo | Hoothoot // Pokémon Herbe, type Plante, n° 154 du Pokédex.
{Héricendre} Quel est ce Pokémon ? | Héricendre | Nosferapti | Flagadoss | Fantominus | Évoli // Pokémon Souris Feu, type Feu, n° 155 du Pokédex.
{Typhlosion} Quel est ce Pokémon ? | Typhlosion | Alakazam | Magmar | Reptincel | Léviator // Pokémon Volcan, type Feu, n° 157 du Pokédex.
{Kaiminus} Quel est ce Pokémon ? | Kaiminus | Magnéti | Canarticho | Flagadoss | Machopeur // Pokémon Mâchoire, type Eau, n° 158 du Pokédex.
{Aligatueur} Quel est ce Pokémon ? | Aligatueur | Abra | Embrylex | Canarticho | Scarabrute // Pokémon Mâchoire, type Eau, n° 160 du Pokédex.
{Fouinette} Quel est ce Pokémon ? | Fouinette | Leuphorie | Kaiminus | Kadabra | Magmar // Pokémon Espion, type Normal, n° 161 du Pokédex.
{Hoothoot} Quel est ce Pokémon ? | Hoothoot | Dracolosse | Herbizarre | Tygnon | Fouinette // Pokémon Hibou, type Normal et Vol, n° 163 du Pokédex.
{Nostenfer} Quel est ce Pokémon ? | Nostenfer | Smogogo | Reptincel | Mélofée | Écrémeuh // Pokémon Chovsouris, type Poison et Vol, n° 169 du Pokédex.
{Pichu} Quel est ce Pokémon ? | Pichu | Minidraco | Ponyta | Typhlosion | Germignon // Pokémon Minisouris, type Électrik, n° 172 du Pokédex.
{Togepi} Quel est ce Pokémon ? | Togepi | M. Mime | Aligatueur | Nostenfer | Leveinard // Pokémon Balle Pic, type Fée, n° 175 du Pokédex.
{Togetic} Quel est ce Pokémon ? | Togetic | Héricendre | Racaillou | Abo | Cadoizo // Pokémon Bonheur, type Fée et Vol, n° 176 du Pokédex.
{Wattouat} Quel est ce Pokémon ? | Wattouat | Chétiflor | Fouinette | Canarticho | Têtarte // Pokémon Laine, type Électrik, n° 179 du Pokédex.
{Marill} Quel est ce Pokémon ? | Marill | Celebi | Persian | Qulbutoké | Magnéti // Pokémon Aquasouris, type Eau et Fée, n° 183 du Pokédex.
{Simularbre} Quel est ce Pokémon ? | Simularbre | Têtarte | Tygnon | Grodoudou | Électhor // Pokémon Imitation, type Roche, n° 185 du Pokédex.
{Axoloto} Quel est ce Pokémon ? | Axoloto | Leveinard | Osselait | Mewtwo | Scarabrute // Pokémon Poisson, type Eau et Sol, n° 194 du Pokédex.
{Mentali} Quel est ce Pokémon ? | Mentali | Ronflex | Machoc | Tyranocif | Noctali // Pokémon Soleil, type Psy, n° 196 du Pokédex.
{Noctali} Quel est ce Pokémon ? | Noctali | Arbok | Wattouat | Entei | Ronflex // Pokémon Lune, type Ténèbres, n° 197 du Pokédex.
{Roigada} Quel est ce Pokémon ? | Roigada | Noctali | Ectoplasma | Machoc | Galopa // Pokémon Royal, type Eau et Psy, n° 199 du Pokédex.
{Qulbutoké} Quel est ce Pokémon ? | Qulbutoké | Minidraco | Salamèche | Kadabra | Germignon // Pokémon Patient, type Psy, n° 202 du Pokédex.
{Steelix} Quel est ce Pokémon ? | Steelix | Psykokwak | Voltali | Celebi | Smogo // Pokémon Serpenfer, type Acier et Sol, n° 208 du Pokédex.
{Cizayox} Quel est ce Pokémon ? | Cizayox | Togepi | Abo | Kangourex | Têtarte // Pokémon Pince, type Insecte et Acier, n° 212 du Pokédex.
{Scarhino} Quel est ce Pokémon ? | Scarhino | Leuphorie | Pikachu | Onix | Dracolosse // Pokémon Unicorne, type Insecte et Combat, n° 214 du Pokédex.
{Teddiursa} Quel est ce Pokémon ? | Teddiursa | Grolem | Magicarpe | Tyranocif | Kangourex // Pokémon Mini Ours, type Normal, n° 216 du Pokédex.
{Cadoizo} Quel est ce Pokémon ? | Cadoizo | Wattouat | Qulbutoké | Kicklee | Herbizarre // Pokémon Livraison, type Glace et Vol, n° 225 du Pokédex.
{Malosse} Quel est ce Pokémon ? | Malosse | Ectoplasma | Taupiqueur | Osselait | Chétiflor // Pokémon Sombre, type Ténèbres et Feu, n° 228 du Pokédex.
{Démolosse} Quel est ce Pokémon ? | Démolosse | Galopa | Tyranocif | Raikou | Smogogo // Pokémon Sombre, type Ténèbres et Feu, n° 229 du Pokédex.
{Donphan} Quel est ce Pokémon ? | Donphan | Têtarte | Papilusion | Scarhino | Fouinette // Pokémon Armure, type Sol, n° 232 du Pokédex.
{Queulorior} Quel est ce Pokémon ? | Queulorior | Reptincel | Arbok | Démolosse | Magicarpe // Pokémon Peintre, type Normal, n° 235 du Pokédex.
{Écrémeuh} Quel est ce Pokémon ? | Écrémeuh | Élektek | Rattata | Osselait | Poissirène // Pokémon Vachalait, type Normal, n° 241 du Pokédex.
{Leuphorie} Quel est ce Pokémon ? | Leuphorie | Qulbutoké | Nosferapti | Tauros | Métamorph // Pokémon Bonheur, type Normal, n° 242 du Pokédex.
{Raikou} Quel est ce Pokémon ? | Raikou | Magmar | Scarhino | Carabaffe | Reptincel // Pokémon Foudre, type Électrik, n° 243 du Pokédex.
{Entei} Quel est ce Pokémon ? | Entei | Rattata | Pikachu | Staross | Marill // Pokémon Volcan, type Feu, n° 244 du Pokédex.
{Suicune} Quel est ce Pokémon ? | Suicune | Krabby | Fouinette | Héricendre | Machopeur // Pokémon Aurore, type Eau, n° 245 du Pokédex.
{Embrylex} Quel est ce Pokémon ? | Embrylex | Tauros | Steelix | Smogo | Machopeur // Pokémon Peaupierre, type Roche et Sol, n° 246 du Pokédex.
{Ymphect} Quel est ce Pokémon ? | Ymphect | Roucool | Poissirène | Mackogneur | Ptitard // Pokémon Carapadure, type Roche et Sol, n° 247 du Pokédex.
{Tyranocif} Quel est ce Pokémon ? | Tyranocif | Osselait | Nosferapti | Togetic | Salamèche // Pokémon Armure, type Roche et Ténèbres, n° 248 du Pokédex.
{Lugia} Quel est ce Pokémon ? | Lugia | Grodoudou | Rattata | Sabelette | Psykokwak // Pokémon Plongeon, type Psy et Vol, n° 249 du Pokédex.
{Ho-Oh} Quel est ce Pokémon ? | Ho-Oh | Abo | Tortank | Têtarte | Tauros // Pokémon Arcenciel, type Feu et Vol, n° 250 du Pokédex.
{Celebi} Quel est ce Pokémon ? | Celebi | Kaiminus | Embrylex | Minidraco | Simularbre // Pokémon Temporel, type Psy et Plante, n° 251 du Pokédex.
Lequel est Ectoplasma ? | {Ectoplasma} | {Smogo} | {Magnéti} | {Draco} | {Dracaufeu} // Pokémon Ombre, type Spectre et Poison, n° 94 du Pokédex.
Lequel est Ronflex ? | {Ronflex} | {Mewtwo} | {Grodoudou} | {Persian} | {Démolosse} // Pokémon Pionceur, type Normal, n° 143 du Pokédex.
Lequel est Méganium ? | {Méganium} | {Férosinge} | {Fouinette} | {Typhlosion} | {Électhor} // Pokémon Herbe, type Plante, n° 154 du Pokédex.
Lequel est Flagadoss ? | {Flagadoss} | {M. Mime} | {Raichu} | {Triopikeur} | {Machopeur} // Pokémon Symbiose, type Eau et Psy, n° 80 du Pokédex.
Lequel est Têtarte ? | {Têtarte} | {Triopikeur} | {Kaiminus} | {Qulbutoké} | {Arbok} // Pokémon Têtard, type Eau, n° 61 du Pokédex.
Lequel est Dracaufeu ? | {Dracaufeu} | {Aligatueur} | {Fantominus} | {Léviator} | {Pichu} // Pokémon Flamme, type Feu et Vol, n° 6 du Pokédex.
Lequel est Kadabra ? | {Kadabra} | {Kaiminus} | {Qulbutoké} | {Kangourex} | {Miaouss} // Pokémon Psy, type Psy, n° 64 du Pokédex.
Lequel est Rattata ? | {Rattata} | {Carabaffe} | {Kadabra} | {Queulorior} | {Porygon} // Pokémon Souris, type Normal, n° 19 du Pokédex.
Lequel est Machoc ? | {Machoc} | {Férosinge} | {Tygnon} | {Taupiqueur} | {Grodoudou} // Pokémon Colosse, type Combat, n° 66 du Pokédex.
Lequel est Chétiflor ? | {Chétiflor} | {Raichu} | {Wattouat} | {Ectoplasma} | {Florizarre} // Pokémon Fleur, type Plante et Poison, n° 69 du Pokédex.
Lequel est Kangourex ? | {Kangourex} | {Osselait} | {Arcanin} | {Rattata} | {Ptéra} // Pokémon Maternel, type Normal, n° 115 du Pokédex.
Lequel est Staross ? | {Staross} | {Nosferapti} | {Électhor} | {Steelix} | {Pichu} // Pokémon Mystérieux, type Eau et Psy, n° 121 du Pokédex.
Lequel est Florizarre ? | {Florizarre} | {Caninos} | {Rondoudou} | {Triopikeur} | {Ectoplasma} // Pokémon Graine, type Plante et Poison, n° 3 du Pokédex.
Lequel est Pichu ? | {Pichu} | {Ponyta} | {Magmar} | {Feunard} | {Fouinette} // Pokémon Minisouris, type Électrik, n° 172 du Pokédex.
Lequel est Chenipan ? | {Chenipan} | {Malosse} | {Kangourex} | {Sabelette} | {Mentali} // Pokémon Ver, type Insecte, n° 10 du Pokédex.
Lequel est Tyranocif ? | {Tyranocif} | {Hoothoot} | {Ptitard} | {Carabaffe} | {Écrémeuh} // Pokémon Armure, type Roche et Ténèbres, n° 248 du Pokédex.
Lequel est Porygon ? | {Porygon} | {Tauros} | {Teddiursa} | {Gravalanch} | {Rattata} // Pokémon Virtuel, type Normal, n° 137 du Pokédex.
Lequel est Reptincel ? | {Reptincel} | {Artikodin} | {Wattouat} | {Stari} | {Ectoplasma} // Pokémon Flamme, type Feu, n° 5 du Pokédex.
Lequel est Aligatueur ? | {Aligatueur} | {Canarticho} | {Machopeur} | {Rattata} | {Caninos} // Pokémon Mâchoire, type Eau, n° 160 du Pokédex.
Lequel est Carabaffe ? | {Carabaffe} | {Ramoloss} | {Écrémeuh} | {Akwakwak} | {Onix} // Pokémon Tortue, type Eau, n° 8 du Pokédex.
Lequel est Tauros ? | {Tauros} | {Typhlosion} | {Roucarnage} | {Kadabra} | {Florizarre} // Pokémon Buffle, type Normal, n° 128 du Pokédex.
Lequel est Héricendre ? | {Héricendre} | {Lugia} | {Grodoudou} | {Embrylex} | {Persian} // Pokémon Souris Feu, type Feu, n° 155 du Pokédex.
Lequel est Gravalanch ? | {Gravalanch} | {Ossatueur} | {Teddiursa} | {Nostenfer} | {Taupiqueur} // Pokémon Roche, type Roche et Sol, n° 75 du Pokédex.
Lequel est Magnéti ? | {Magnéti} | {M. Mime} | {Steelix} | {Alakazam} | {Staross} // Pokémon Magnétique, type Électrik et Acier, n° 81 du Pokédex.
Lequel est Colossinge ? | {Colossinge} | {Fouinette} | {Électhor} | {Queulorior} | {Wattouat} // Pokémon Porsinge, type Combat, n° 57 du Pokédex.
Lequel est Scarhino ? | {Scarhino} | {Abo} | {Smogo} | {Aligatueur} | {Magnéti} // Pokémon Unicorne, type Insecte et Combat, n° 214 du Pokédex.
Lequel est Noctali ? | {Noctali} | {Simularbre} | {Sulfura} | {Scarabrute} | {Kadabra} // Pokémon Lune, type Ténèbres, n° 197 du Pokédex.
Lequel est Machopeur ? | {Machopeur} | {Ectoplasma} | {Marill} | {Smogogo} | {Carapuce} // Pokémon Colosse, type Combat, n° 67 du Pokédex.
Lequel est Arcanin ? | {Arcanin} | {Mélodelfe} | {Persian} | {Racaillou} | {Voltorbe} // Pokémon Légendaire, type Feu, n° 59 du Pokédex.
Lequel est Hypotrempe ? | {Hypotrempe} | {Minidraco} | {Miaouss} | {Osselait} | {Psykokwak} // Pokémon Dragon, type Eau, n° 116 du Pokédex.
Lequel est Papilusion ? | {Papilusion} | {Wattouat} | {Teddiursa} | {Florizarre} | {Fantominus} // Pokémon Papillon, type Insecte et Vol, n° 12 du Pokédex.
Lequel est Miaouss ? | {Miaouss} | {Métamorph} | {Magmar} | {Mentali} | {Noctali} // Pokémon Chadégout, type Normal, n° 52 du Pokédex.
Lequel est Typhlosion ? | {Typhlosion} | {Voltorbe} | {Ponyta} | {Colossinge} | {Raichu} // Pokémon Volcan, type Feu, n° 157 du Pokédex.
Lequel est Bulbizarre ? | {Bulbizarre} | {Minidraco} | {Lugia} | {Fouinette} | {Donphan} // Pokémon Graine, type Plante et Poison, n° 1 du Pokédex.
Lequel est Insécateur ? | {Insécateur} | {Ymphect} | {Rattata} | {Typhlosion} | {Onix} // Pokémon Mante, type Insecte et Vol, n° 123 du Pokédex.
Lequel est Kicklee ? | {Kicklee} | {Papilusion} | {Leveinard} | {Pyroli} | {Machoc} // Pokémon Latteur, type Combat, n° 106 du Pokédex.
Lequel est Poissirène ? | {Poissirène} | {Hypotrempe} | {Scarhino} | {Colossinge} | {Stari} // Pokémon Poisson, type Eau, n° 118 du Pokédex.
Lequel est Écrémeuh ? | {Écrémeuh} | {Machoc} | {Mewtwo} | {Colossinge} | {Kaiminus} // Pokémon Vachalait, type Normal, n° 241 du Pokédex.
Lequel est Fouinette ? | {Fouinette} | {Carapuce} | {Dracolosse} | {Ptéra} | {Chenipan} // Pokémon Espion, type Normal, n° 161 du Pokédex.
Lequel est Lokhlass ? | {Lokhlass} | {Magmar} | {Germignon} | {Grodoudou} | {M. Mime} // Pokémon Transport, type Eau et Glace, n° 131 du Pokédex.
Lequel est Rondoudou ? | {Rondoudou} | {Feunard} | {Leveinard} | {Nosferapti} | {Racaillou} // Pokémon Bouboule, type Normal et Fée, n° 39 du Pokédex.
Lequel est Voltorbe ? | {Voltorbe} | {Salamèche} | {Pichu} | {Héricendre} | {Spectrum} // Pokémon Balle, type Électrik, n° 100 du Pokédex.
Lequel est Wattouat ? | {Wattouat} | {Marill} | {Germignon} | {Celebi} | {Magicarpe} // Pokémon Laine, type Électrik, n° 179 du Pokédex.
Lequel est Stari ? | {Stari} | {Magmar} | {Teddiursa} | {Roigada} | {Machoc} // Pokémon Étoile, type Eau, n° 120 du Pokédex.
Lequel est Magicarpe ? | {Magicarpe} | {Méganium} | {Marill} | {Électhor} | {Nostenfer} // Pokémon Poisson, type Eau, n° 129 du Pokédex.
Lequel est Roucarnage ? | {Roucarnage} | {Artikodin} | {Machopeur} | {Draco} | {Mackogneur} // Pokémon Oiseau, type Normal et Vol, n° 18 du Pokédex.
{Mew} De quel type est Mew ? | Psy | Normal | Ténèbres | Combat | Glace // Mew : Pokémon Nouveau, type Psy, n° 151 du Pokédex.
{Voltali} De quel type est Voltali ? | Électrik | Psy | Vol | Poison | Glace // Voltali : Pokémon Orage, type Électrik, n° 135 du Pokédex.
{Aquali} De quel type est Aquali ? | Eau | Sol | Plante | Psy | Insecte // Aquali : Pokémon Bulleur, type Eau, n° 134 du Pokédex.
{Magmar} De quel type est Magmar ? | Feu | Sol | Spectre | Fée | Eau // Magmar : Pokémon Crache-Feu, type Feu, n° 126 du Pokédex.
{Tygnon} De quel type est Tygnon ? | Combat | Fée | Normal | Psy | Insecte // Tygnon : Pokémon Puncheur, type Combat, n° 107 du Pokédex.
{Écrémeuh} De quel type est Écrémeuh ? | Normal | Combat | Dragon | Fée | Plante // Écrémeuh : Pokémon Vachalait, type Normal, n° 241 du Pokédex.
{Pikachu} De quel type est Pikachu ? | Électrik | Normal | Roche | Plante | Combat // Pikachu : Pokémon Souris, type Électrik, n° 25 du Pokédex.
{Colossinge} De quel type est Colossinge ? | Combat | Insecte | Vol | Glace | Fée // Colossinge : Pokémon Porsinge, type Combat, n° 57 du Pokédex.
{Mewtwo} De quel type est Mewtwo ? | Psy | Plante | Acier | Vol | Roche // Mewtwo : Pokémon Génétique, type Psy, n° 150 du Pokédex.
{Smogo} De quel type est Smogo ? | Poison | Vol | Eau | Glace | Ténèbres // Smogo : Pokémon Gaz Mortel, type Poison, n° 109 du Pokédex.
{Qulbutoké} De quel type est Qulbutoké ? | Psy | Électrik | Poison | Plante | Sol // Qulbutoké : Pokémon Patient, type Psy, n° 202 du Pokédex.
{Taupiqueur} De quel type est Taupiqueur ? | Sol | Dragon | Glace | Eau | Roche // Taupiqueur : Pokémon Taupe, type Sol, n° 50 du Pokédex.
{Suicune} De quel type est Suicune ? | Eau | Spectre | Feu | Ténèbres | Roche // Suicune : Pokémon Aurore, type Eau, n° 245 du Pokédex.
{Persian} De quel type est Persian ? | Normal | Roche | Ténèbres | Combat | Dragon // Persian : Pokémon Chadeville, type Normal, n° 53 du Pokédex.
{Fouinette} De quel type est Fouinette ? | Normal | Plante | Fée | Vol | Insecte // Fouinette : Pokémon Espion, type Normal, n° 161 du Pokédex.
{Feunard} De quel type est Feunard ? | Feu | Ténèbres | Fée | Spectre | Combat // Feunard : Pokémon Renard, type Feu, n° 38 du Pokédex.
== a90 2
{Chrysacier} Quel est ce Pokémon ? | Chrysacier | Kapoera | Cadoizo | Donphan | Azumarill // Pokémon Cocon, type Insecte, n° 11 du Pokédex.
{Aspicot} Quel est ce Pokémon ? | Aspicot | Leuphorie | Nidoran♂ | Sabelette | Galopa // Pokémon Insectopic, type Insecte et Poison, n° 13 du Pokédex.
{Coconfort} Quel est ce Pokémon ? | Coconfort | Steelix | Magnéton | Électrode | Nidoran♂ // Pokémon Cocon, type Insecte et Poison, n° 14 du Pokédex.
{Dardargnan} Quel est ce Pokémon ? | Dardargnan | Roigada | Maraiste | Kabutops | Tarpaud // Pokémon Guêpoison, type Insecte et Poison, n° 15 du Pokédex.
{Roucoups} Quel est ce Pokémon ? | Roucoups | Miaouss | Kicklee | Kangourex | Évoli // Pokémon Oiseau, type Normal et Vol, n° 17 du Pokédex.
{Rattatac} Quel est ce Pokémon ? | Rattatac | Joliflor | Doduo | Granbull | Osselait // Pokémon Souris, type Normal, n° 20 du Pokédex.
{Piafabec} Quel est ce Pokémon ? | Piafabec | Arcanin | Évoli | Loupio | Typhlosion // Pokémon Minoiseau, type Normal et Vol, n° 21 du Pokédex.
{Rapasdepic} Quel est ce Pokémon ? | Rapasdepic | Abra | Limagma | Démanta | Dardargnan // Pokémon Bec-Oiseau, type Normal et Vol, n° 22 du Pokédex.
{Sablaireau} Quel est ce Pokémon ? | Sablaireau | Aligatueur | Fantominus | Mentali | Azumarill // Pokémon Souris, type Sol, n° 28 du Pokédex.
{Nidoran♀} Quel est ce Pokémon ? | Nidoran♀ | Machoc | Donphan | Suicune | Tadmorv // Pokémon Vénépic, type Poison, n° 29 du Pokédex.
{Nidorina} Quel est ce Pokémon ? | Nidorina | Embrylex | Tournegrin | Saquedeneu | M. Mime // Pokémon Vénépic, type Poison, n° 30 du Pokédex.
{Nidoqueen} Quel est ce Pokémon ? | Nidoqueen | Tournegrin | Mackogneur | Kaiminus | Scarhino // Pokémon Perceur, type Poison et Sol, n° 31 du Pokédex.
{Nidoran♂} Quel est ce Pokémon ? | Nidoran♂ | Togepi | Démanta | Mackogneur | Nidorino // Pokémon Vénépic, type Poison, n° 32 du Pokédex.
{Nidorino} Quel est ce Pokémon ? | Nidorino | Électhor | Qulbutoké | Tauros | Raichu // Pokémon Vénépic, type Poison, n° 33 du Pokédex.
{Nidoking} Quel est ce Pokémon ? | Nidoking | Élekid | Ortide | Reptincel | Démanta // Pokémon Perceur, type Poison et Sol, n° 34 du Pokédex.
{Nosferalto} Quel est ce Pokémon ? | Nosferalto | Roucoups | Poissoroy | Carabaffe | Racaillou // Pokémon Chovsouris, type Poison et Vol, n° 42 du Pokédex.
{Mystherbe} Quel est ce Pokémon ? | Mystherbe | Mackogneur | Lainergie | Roigada | Loupio // Pokémon Racine, type Plante et Poison, n° 43 du Pokédex.
{Ortide} Quel est ce Pokémon ? | Ortide | Roucoups | Férosinge | Reptincel | Rafflesia // Pokémon Racine, type Plante et Poison, n° 44 du Pokédex.
{Rafflesia} Quel est ce Pokémon ? | Rafflesia | Bulbizarre | Aquali | Fantominus | Élektek // Pokémon Fleur, type Plante et Poison, n° 45 du Pokédex.
{Paras} Quel est ce Pokémon ? | Paras | Corayon | Ptéra | Électhor | Miaouss // Pokémon Champignon, type Insecte et Plante, n° 46 du Pokédex.
{Parasect} Quel est ce Pokémon ? | Parasect | Roucoups | Cerfrousse | Nidoran♀ | Canarticho // Pokémon Champignon, type Insecte et Plante, n° 47 du Pokédex.
{Mimitoss} Quel est ce Pokémon ? | Mimitoss | Tentacruel | Démolosse | Foretress | Électhor // Pokémon Vermine, type Insecte et Poison, n° 48 du Pokédex.
{Aéromite} Quel est ce Pokémon ? | Aéromite | Sulfura | Florizarre | Nidoran♂ | Amonita // Pokémon Papipoison, type Insecte et Poison, n° 49 du Pokédex.
{Tartard} Quel est ce Pokémon ? | Tartard | Foretress | Chenipan | Nidoran♂ | Togepi // Pokémon Têtard, type Eau et Combat, n° 62 du Pokédex.
{Boustiflor} Quel est ce Pokémon ? | Boustiflor | Colossinge | Sabelette | Girafarig | Poissoroy // Pokémon Carnivore, type Plante et Poison, n° 70 du Pokédex.
{Empiflor} Quel est ce Pokémon ? | Empiflor | Loupio | Démolosse | Rattatac | Arcanin // Pokémon Carnivore, type Plante et Poison, n° 71 du Pokédex.
{Tentacool} Quel est ce Pokémon ? | Tentacool | Raichu | Coconfort | Cochignon | Octillery // Pokémon Mollusque, type Eau et Poison, n° 72 du Pokédex.
{Tentacruel} Quel est ce Pokémon ? | Tentacruel | Kabuto | Floravol | Hyporoi | Kadabra // Pokémon Mollusque, type Eau et Poison, n° 73 du Pokédex.
{Magnéton} Quel est ce Pokémon ? | Magnéton | Taupiqueur | Fouinette | Xatu | Aligatueur // Pokémon Magnétique, type Électrik et Acier, n° 82 du Pokédex.
{Doduo} Quel est ce Pokémon ? | Doduo | Scorplane | Paras | Noctali | Corayon // Pokémon Duoiseau, type Normal et Vol, n° 84 du Pokédex.
{Dodrio} Quel est ce Pokémon ? | Dodrio | Démanta | Pikachu | Cornèbre | Lippoutou // Pokémon Trioiseau, type Normal et Vol, n° 85 du Pokédex.
{Otaria} Quel est ce Pokémon ? | Otaria | Tartard | Raichu | Crustabri | Airmure // Pokémon Otarie, type Eau, n° 86 du Pokédex.
{Lamantine} Quel est ce Pokémon ? | Lamantine | Spectrum | Mélofée | Galopa | Draco // Pokémon Otarie, type Eau et Glace, n° 87 du Pokédex.
{Tadmorv} Quel est ce Pokémon ? | Tadmorv | Persian | Gravalanch | Nidoking | M. Mime // Pokémon Dégueu, type Poison, n° 88 du Pokédex.
{Grotadmorv} Quel est ce Pokémon ? | Grotadmorv | Chenipan | Mélofée | Loupio | Roucool // Pokémon Dégueu, type Poison, n° 89 du Pokédex.
{Kokiyas} Quel est ce Pokémon ? | Kokiyas | Arbok | Dardargnan | Floravol | Flagadoss // Pokémon Bivalve, type Eau, n° 90 du Pokédex.
{Crustabri} Quel est ce Pokémon ? | Crustabri | Sabelette | Tentacool | Cerfrousse | Reptincel // Pokémon Bivalve, type Eau et Glace, n° 91 du Pokédex.
{Soporifik} Quel est ce Pokémon ? | Soporifik | Marcacrin | Dracaufeu | Spectrum | Mimitoss // Pokémon Hypnose, type Psy, n° 96 du Pokédex.
{Hypnomade} Quel est ce Pokémon ? | Hypnomade | Ymphect | Smogo | Mew | Dracolosse // Pokémon Hypnose, type Psy, n° 97 du Pokédex.
{Krabboss} Quel est ce Pokémon ? | Krabboss | Nosferapti | Roigada | Roucarnage | Nidorino // Pokémon Pince, type Eau, n° 99 du Pokédex.
{Électrode} Quel est ce Pokémon ? | Électrode | Têtarte | Teddiursa | Chétiflor | Debugant // Pokémon Balle, type Électrik, n° 101 du Pokédex.
{Noeunoeuf} Quel est ce Pokémon ? | Noeunoeuf | Sabelette | Tarpaud | Kicklee | Noctali // Pokémon Œuf, type Plante et Psy, n° 102 du Pokédex.
{Noadkoko} Quel est ce Pokémon ? | Noadkoko | Méganium | Sulfura | Kangourex | Donphan // Pokémon Fruitpalme, type Plante et Psy, n° 103 du Pokédex.
{Excelangue} Quel est ce Pokémon ? | Excelangue | Kabuto | Doduo | Mélo | Smogogo // Pokémon Lécheur, type Normal, n° 108 du Pokédex.
{Rhinocorne} Quel est ce Pokémon ? | Rhinocorne | Tyranocif | Magnéton | Mackogneur | Cadoizo // Pokémon Piquant, type Sol et Roche, n° 111 du Pokédex.
{Rhinoféros} Quel est ce Pokémon ? | Rhinoféros | Osselait | Hypnomade | Excelangue | Nosferalto // Pokémon Perceur, type Sol et Roche, n° 112 du Pokédex.
{Saquedeneu} Quel est ce Pokémon ? | Saquedeneu | Togepi | Dardargnan | Colossinge | Maraiste // Pokémon Vigne, type Plante, n° 114 du Pokédex.
{Hypocéan} Quel est ce Pokémon ? | Hypocéan | Crocrodil | Mackogneur | Artikodin | Raikou // Pokémon Dragon, type Eau, n° 117 du Pokédex.
{Poissoroy} Quel est ce Pokémon ? | Poissoroy | Ponyta | Tentacruel | Cotovol | Ortide // Pokémon Poisson, type Eau, n° 119 du Pokédex.
{Amonita} Quel est ce Pokémon ? | Amonita | Snubbull | Migalos | Saquedeneu | Tyranocif // Pokémon Spirale, type Roche et Eau, n° 138 du Pokédex.
{Amonistar} Quel est ce Pokémon ? | Amonistar | Reptincel | Tortank | Entei | Roucool // Pokémon Spirale, type Roche et Eau, n° 139 du Pokédex.
{Kabuto} Quel est ce Pokémon ? | Kabuto | Ramoloss | Simularbre | Rafflesia | Marill // Pokémon Carapace, type Roche et Eau, n° 140 du Pokédex.
{Kabutops} Quel est ce Pokémon ? | Kabutops | Axoloto | Doduo | Tournegrin | Feunard // Pokémon Carapace, type Roche et Eau, n° 141 du Pokédex.
{Macronium} Quel est ce Pokémon ? | Macronium | Porygon | Colossinge | Roucarnage | Lippoutou // Pokémon Feuille, type Plante, n° 153 du Pokédex.
{Feurisson} Quel est ce Pokémon ? | Feurisson | Granbull | Chétiflor | Dracolosse | Têtarte // Pokémon Volcan, type Feu, n° 156 du Pokédex.
{Crocrodil} Quel est ce Pokémon ? | Crocrodil | Sablaireau | Volcaropod | Entei | Cadoizo // Pokémon Mâchoire, type Eau, n° 159 du Pokédex.
{Fouinar} Quel est ce Pokémon ? | Fouinar | Aquali | Foretress | Tournegrin | Psykokwak // Pokémon Allongé, type Normal, n° 162 du Pokédex.
{Noarfang} Quel est ce Pokémon ? | Noarfang | Soporifik | Teddiursa | Girafarig | Aéromite // Pokémon Hibou, type Normal et Vol, n° 164 du Pokédex.
{Coxy} Quel est ce Pokémon ? | Coxy | Lugia | Porygon | Cadoizo | Goupix // Pokémon 5 Étoiles, type Insecte et Vol, n° 165 du Pokédex.
{Coxyclaque} Quel est ce Pokémon ? | Coxyclaque | Carapuce | Lanturn | Typhlosion | Ramoloss // Pokémon 5 Étoiles, type Insecte et Vol, n° 166 du Pokédex.
{Mimigal} Quel est ce Pokémon ? | Mimigal | Papilusion | Cochignon | Magby | Tentacool // Pokémon Crache Fil, type Insecte et Poison, n° 167 du Pokédex.
{Migalos} Quel est ce Pokémon ? | Migalos | Hypocéan | Corayon | Kapoera | Minidraco // Pokémon Long-Patte, type Insecte et Poison, n° 168 du Pokédex.
{Loupio} Quel est ce Pokémon ? | Loupio | Spectrum | Snubbull | Tyranocif | Magicarpe // Pokémon Poisson, type Eau et Électrik, n° 170 du Pokédex.
{Lanturn} Quel est ce Pokémon ? | Lanturn | Krabby | Soporifik | Leuphorie | Osselait // Pokémon Lumière, type Eau et Électrik, n° 171 du Pokédex.
{Mélo} Quel est ce Pokémon ? | Mélo | Amonita | Mélodelfe | Roucarnage | Coxyclaque // Pokémon Étoile, type Fée, n° 173 du Pokédex.
{Toudoudou} Quel est ce Pokémon ? | Toudoudou | Persian | Airmure | Crustabri | Métamorph // Pokémon Bouboule, type Normal et Fée, n° 174 du Pokédex.
{Natu} Quel est ce Pokémon ? | Natu | Hypotrempe | Tygnon | Caratroc | Otaria // Pokémon Minoiseau, type Psy et Vol, n° 177 du Pokédex.
{Xatu} Quel est ce Pokémon ? | Xatu | Simularbre | Pomdepik | Abo | Férosinge // Pokémon Mystique, type Psy et Vol, n° 178 du Pokédex.
{Lainergie} Quel est ce Pokémon ? | Lainergie | Mimitoss | Sablaireau | Kicklee | Rattatac // Pokémon Laine, type Électrik, n° 180 du Pokédex.
{Pharamp} Quel est ce Pokémon ? | Pharamp | Malosse | Nosferapti | Embrylex | Mewtwo // Pokémon Lumière, type Électrik, n° 181 du Pokédex.
{Joliflor} Quel est ce Pokémon ? | Joliflor | Carapuce | Kabutops | Héliatronc | Lippouti // Pokémon Fleur, type Plante, n° 182 du Pokédex.
{Azumarill} Quel est ce Pokémon ? | Azumarill | Sabelette | Férosinge | Lanturn | Typhlosion // Pokémon Aqualapin, type Eau et Fée, n° 184 du Pokédex.
{Tarpaud} Quel est ce Pokémon ? | Tarpaud | Mew | Capumain | Magmar | Feuforêve // Pokémon Grenouille, type Eau, n° 186 du Pokédex.
{Granivol} Quel est ce Pokémon ? | Granivol | Yanma | Nidoran♂ | Leuphorie | Pomdepik // Pokémon Pissenlit, type Plante et Vol, n° 187 du Pokédex.
{Floravol} Quel est ce Pokémon ? | Floravol | Léviator | Mystherbe | Abo | Nidoking // Pokémon Pissenlit, type Plante et Vol, n° 188 du Pokédex.
{Cotovol} Quel est ce Pokémon ? | Cotovol | Crocrodil | Porygon | Piafabec | Tentacool // Pokémon Pissenlit, type Plante et Vol, n° 189 du Pokédex.
{Capumain} Quel est ce Pokémon ? | Capumain | Dodrio | Reptincel | Teddiursa | Têtarte // Pokémon Longqueue, type Normal, n° 190 du Pokédex.
{Tournegrin} Quel est ce Pokémon ? | Tournegrin | Foretress | Nidorino | Maraiste | Kokiyas // Pokémon Graine, type Plante, n° 191 du Pokédex.
{Héliatronc} Quel est ce Pokémon ? | Héliatronc | Marill | Ectoplasma | Fantominus | Farfuret // Pokémon Soleil, type Plante, n° 192 du Pokédex.
{Yanma} Quel est ce Pokémon ? | Yanma | Qwilfish | Roucool | Malosse | Élektek // Pokémon Translaile, type Insecte et Vol, n° 193 du Pokédex.
{Maraiste} Quel est ce Pokémon ? | Maraiste | Joliflor | Méganium | Ptéra | Mackogneur // Pokémon Poisson, type Eau et Sol, n° 195 du Pokédex.
{Cornèbre} Quel est ce Pokémon ? | Cornèbre | Tyranocif | Farfuret | Crustabri | Aspicot // Pokémon Obscurité, type Ténèbres et Vol, n° 198 du Pokédex.
{Feuforêve} Quel est ce Pokémon ? | Feuforêve | Canarticho | Snubbull | Grodoudou | Krabboss // Pokémon Strident, type Spectre, n° 200 du Pokédex.
{Zarbi} Quel est ce Pokémon ? | Zarbi | Fantominus | Coxyclaque | Togepi | Stari // Pokémon Symbolique, type Psy, n° 201 du Pokédex.
{Girafarig} Quel est ce Pokémon ? | Girafarig | Rhinocorne | Qulbutoké | Têtarte | Parasect // Pokémon Long-Cou, type Normal et Psy, n° 203 du Pokédex.
{Pomdepik} Quel est ce Pokémon ? | Pomdepik | Poissoroy | Amonistar | Ronflex | Spectrum // Pokémon Ver Caché, type Insecte, n° 204 du Pokédex.
{Foretress} Quel est ce Pokémon ? | Foretress | Leuphorie | Kokiyas | Nosferapti | Porygon2 // Pokémon Ver Caché, type Insecte et Acier, n° 205 du Pokédex.
{Insolourdo} Quel est ce Pokémon ? | Insolourdo | Nidoqueen | Noeunoeuf | Rémoraid | Smogogo // Pokémon Serpent, type Normal, n° 206 du Pokédex.
{Scorplane} Quel est ce Pokémon ? | Scorplane | Machopeur | Férosinge | Coconfort | Aligatueur // Pokémon Scorpivol, type Sol et Vol, n° 207 du Pokédex.
{Snubbull} Quel est ce Pokémon ? | Snubbull | Ossatueur | Flagadoss | Grolem | Rémoraid // Pokémon Fée, type Fée, n° 209 du Pokédex.
{Granbull} Quel est ce Pokémon ? | Granbull | Nidoking | Snubbull | Insolourdo | Roucool // Pokémon Fée, type Fée, n° 210 du Pokédex.
{Qwilfish} Quel est ce Pokémon ? | Qwilfish | Typhlosion | Girafarig | Kokiyas | Aéromite // Pokémon Bouboule, type Eau et Poison, n° 211 du Pokédex.
{Caratroc} Quel est ce Pokémon ? | Caratroc | Abra | Magby | Migalos | Lokhlass // Pokémon Pourri, type Insecte et Roche, n° 213 du Pokédex.
{Farfuret} Quel est ce Pokémon ? | Farfuret | Steelix | Togepi | Porygon2 | Mélo // Pokémon Grifacérée, type Ténèbres et Glace, n° 215 du Pokédex.
{Ursaring} Quel est ce Pokémon ? | Ursaring | Yanma | Noarfang | Snubbull | Amonita // Pokémon Hibernant, type Normal, n° 217 du Pokédex.
{Limagma} Quel est ce Pokémon ? | Limagma | Rhinocorne | Girafarig | Triopikeur | Axoloto // Pokémon Lave, type Feu, n° 218 du Pokédex.
{Volcaropod} Quel est ce Pokémon ? | Volcaropod | Kabutops | Chrysacier | Rhinocorne | Octillery // Pokémon Lave, type Feu et Roche, n° 219 du Pokédex.
{Marcacrin} Quel est ce Pokémon ? | Marcacrin | Sulfura | Dracaufeu | Canarticho | Nidorina // Pokémon Cochon, type Glace et Sol, n° 220 du Pokédex.
{Cochignon} Quel est ce Pokémon ? | Cochignon | Chenipan | Cotovol | Natu | Ptitard // Pokémon Porc, type Glace et Sol, n° 221 du Pokédex.
{Corayon} Quel est ce Pokémon ? | Corayon | Nostenfer | Aéromite | Ymphect | Aquali // Pokémon Corail, type Eau et Roche, n° 222 du Pokédex.
{Rémoraid} Quel est ce Pokémon ? | Rémoraid | Noeunoeuf | Azumarill | Colossinge | Noctali // Pokémon Jet, type Eau, n° 223 du Pokédex.
{Octillery} Quel est ce Pokémon ? | Octillery | Lippoutou | Flagadoss | Ronflex | Nidorino // Pokémon Jet, type Eau, n° 224 du Pokédex.
{Démanta} Quel est ce Pokémon ? | Démanta | Flagadoss | Mystherbe | Foretress | Boustiflor // Pokémon Cervolant, type Eau et Vol, n° 226 du Pokédex.
{Airmure} Quel est ce Pokémon ? | Airmure | Corayon | Léviator | Rattata | Tortank // Pokémon Armoiseau, type Acier et Vol, n° 227 du Pokédex.
{Hyporoi} Quel est ce Pokémon ? | Hyporoi | Hypocéan | Cochignon | Axoloto | Krabboss // Pokémon Dragon, type Eau et Dragon, n° 230 du Pokédex.
{Phanpy} Quel est ce Pokémon ? | Phanpy | Entei | Foretress | Rattatac | Rattata // Pokémon Long-Nez, type Sol, n° 231 du Pokédex.
{Porygon2} Quel est ce Pokémon ? | Porygon2 | Empiflor | Évoli | Roucarnage | Farfuret // Pokémon Virtuel, type Normal, n° 233 du Pokédex.
{Cerfrousse} Quel est ce Pokémon ? | Cerfrousse | Voltorbe | Nosferapti | Aéromite | Machoc // Pokémon Maxi Corne, type Normal, n° 234 du Pokédex.
{Debugant} Quel est ce Pokémon ? | Debugant | Kapoera | Mewtwo | Queulorior | Caninos // Pokémon Bagarreur, type Combat, n° 236 du Pokédex.
{Kapoera} Quel est ce Pokémon ? | Kapoera | Tortank | Mimigal | Dracaufeu | Krabby // Pokémon Poirier, type Combat, n° 237 du Pokédex.
{Lippouti} Quel est ce Pokémon ? | Lippouti | Hypocéan | Corayon | Limagma | Lippoutou // Pokémon Bisou, type Glace et Psy, n° 238 du Pokédex.
{Élekid} Quel est ce Pokémon ? | Élekid | Férosinge | Embrylex | Taupiqueur | Miaouss // Pokémon Électrique, type Électrik, n° 239 du Pokédex.
{Magby} Quel est ce Pokémon ? | Magby | Natu | Doduo | Paras | Mewtwo // Pokémon Charbon, type Feu, n° 240 du Pokédex.
{!Psykokwak} À qui est cette ombre ? | Psykokwak | Onix | Roigada | Feunard | Lugia // Pokémon Canard, type Eau, n° 54 du Pokédex.
{!Ptitard} À qui est cette ombre ? | Ptitard | Ponyta | Kicklee | Germignon | Mewtwo // Pokémon Têtard, type Eau, n° 60 du Pokédex.
{!Voltali} À qui est cette ombre ? | Voltali | Draco | Électhor | Carabaffe | Abra // Pokémon Orage, type Électrik, n° 135 du Pokédex.
{!Scarhino} À qui est cette ombre ? | Scarhino | Goupix | Celebi | Canarticho | Mélofée // Pokémon Unicorne, type Insecte et Combat, n° 214 du Pokédex.
{!Caninos} À qui est cette ombre ? | Caninos | Triopikeur | Teddiursa | Cadoizo | Roigada // Pokémon Chiot, type Feu, n° 58 du Pokédex.
{!Magmar} À qui est cette ombre ? | Magmar | Tortank | Suicune | Héricendre | Togetic // Pokémon Crache-Feu, type Feu, n° 126 du Pokédex.
{!Florizarre} À qui est cette ombre ? | Florizarre | Lugia | Galopa | Méganium | Mélofée // Pokémon Graine, type Plante et Poison, n° 3 du Pokédex.
{!Racaillou} À qui est cette ombre ? | Racaillou | Donphan | Carapuce | Pikachu | Marill // Pokémon Roche, type Roche et Sol, n° 74 du Pokédex.
{!Machopeur} À qui est cette ombre ? | Machopeur | Mewtwo | Raichu | Lugia | Lippoutou // Pokémon Colosse, type Combat, n° 67 du Pokédex.
{!Herbizarre} À qui est cette ombre ? | Herbizarre | Bulbizarre | Malosse | Mélodelfe | Écrémeuh // Pokémon Graine, type Plante et Poison, n° 2 du Pokédex.
{!Mew} À qui est cette ombre ? | Mew | Raikou | Teddiursa | Chétiflor | Hoothoot // Pokémon Nouveau, type Psy, n° 151 du Pokédex.
{!Draco} À qui est cette ombre ? | Draco | Mélodelfe | Machoc | Smogo | Carapuce // Pokémon Dragon, type Dragon, n° 148 du Pokédex.
{!Axoloto} À qui est cette ombre ? | Axoloto | Germignon | Osselait | Staross | Pyroli // Pokémon Poisson, type Eau et Sol, n° 194 du Pokédex.
{!Aligatueur} À qui est cette ombre ? | Aligatueur | Raikou | Chétiflor | Axoloto | Florizarre // Pokémon Mâchoire, type Eau, n° 160 du Pokédex.
{!Raichu} À qui est cette ombre ? | Raichu | Akwakwak | Togepi | Dracolosse | Ptéra // Pokémon Souris, type Électrik, n° 26 du Pokédex.
{!Têtarte} À qui est cette ombre ? | Têtarte | Scarhino | Férosinge | Draco | Togetic // Pokémon Têtard, type Eau, n° 61 du Pokédex.
{!Nosferapti} À qui est cette ombre ? | Nosferapti | Tygnon | Simularbre | Héricendre | Nostenfer // Pokémon Chovsouris, type Poison et Vol, n° 41 du Pokédex.
{!Wattouat} À qui est cette ombre ? | Wattouat | Malosse | Abo | Racaillou | Marill // Pokémon Laine, type Électrik, n° 179 du Pokédex.
{!Tauros} À qui est cette ombre ? | Tauros | Machoc | Kicklee | Mew | Évoli // Pokémon Buffle, type Normal, n° 128 du Pokédex.
{!Nostenfer} À qui est cette ombre ? | Nostenfer | Togepi | Écrémeuh | Porygon | Reptincel // Pokémon Chovsouris, type Poison et Vol, n° 169 du Pokédex.
{!Raikou} À qui est cette ombre ? | Raikou | Tygnon | Caninos | Marill | Sulfura // Pokémon Foudre, type Électrik, n° 243 du Pokédex.
{!Triopikeur} À qui est cette ombre ? | Triopikeur | Alakazam | Spectrum | Psykokwak | Staross // Pokémon Taupe, type Sol, n° 51 du Pokédex.
{!Entei} À qui est cette ombre ? | Entei | Florizarre | Sulfura | Raikou | Qulbutoké // Pokémon Volcan, type Feu, n° 244 du Pokédex.
{!Métamorph} À qui est cette ombre ? | Métamorph | Mélodelfe | Embrylex | Fouinette | Fantominus // Pokémon Morphing, type Normal, n° 132 du Pokédex.
{!Smogo} À qui est cette ombre ? | Smogo | Simularbre | Roucool | Racaillou | Reptincel // Pokémon Gaz Mortel, type Poison, n° 109 du Pokédex.
{!Goupix} À qui est cette ombre ? | Goupix | Kadabra | Férosinge | Tygnon | Héricendre // Pokémon Renard, type Feu, n° 37 du Pokédex.
{!Carapuce} À qui est cette ombre ? | Carapuce | Ho-Oh | Pyroli | Germignon | Abra // Pokémon Minitortue, type Eau, n° 7 du Pokédex.
{!Steelix} À qui est cette ombre ? | Steelix | Herbizarre | Ramoloss | Typhlosion | Smogo // Pokémon Serpenfer, type Acier et Sol, n° 208 du Pokédex.
{!Kicklee} À qui est cette ombre ? | Kicklee | Kadabra | Cizayox | Stari | Tortank // Pokémon Latteur, type Combat, n° 106 du Pokédex.
{!Hypotrempe} À qui est cette ombre ? | Hypotrempe | Roigada | Florizarre | Dracaufeu | Grodoudou // Pokémon Dragon, type Eau, n° 116 du Pokédex.
{!Canarticho} À qui est cette ombre ? | Canarticho | Ectoplasma | Têtarte | Minidraco | Lugia // Pokémon Canard Fou, type Normal et Vol, n° 83 du Pokédex.
{!Sulfura} À qui est cette ombre ? | Sulfura | Magicarpe | Miaouss | Grodoudou | Rondoudou // Pokémon Flamme, type Feu et Vol, n° 146 du Pokédex.
{!Malosse} À qui est cette ombre ? | Malosse | Fouinette | Chenipan | Kicklee | Scarabrute // Pokémon Sombre, type Ténèbres et Feu, n° 228 du Pokédex.
{!Togetic} À qui est cette ombre ? | Togetic | Draco | Aligatueur | Marill | Akwakwak // Pokémon Bonheur, type Fée et Vol, n° 176 du Pokédex.
{!Stari} À qui est cette ombre ? | Stari | Machoc | Ronflex | Méganium | Ramoloss // Pokémon Étoile, type Eau, n° 120 du Pokédex.
{!Cadoizo} À qui est cette ombre ? | Cadoizo | Ho-Oh | Typhlosion | Axoloto | Férosinge // Pokémon Livraison, type Glace et Vol, n° 225 du Pokédex.
{!Suicune} À qui est cette ombre ? | Suicune | Voltali | Papilusion | Roigada | Lugia // Pokémon Aurore, type Eau, n° 245 du Pokédex.
{!Kaiminus} À qui est cette ombre ? | Kaiminus | Krabby | Grodoudou | Artikodin | Voltorbe // Pokémon Mâchoire, type Eau, n° 158 du Pokédex.
{!Évoli} À qui est cette ombre ? | Évoli | Raikou | Noctali | Taupiqueur | Leuphorie // Pokémon Évolutif, type Normal, n° 133 du Pokédex.
{!Magicarpe} À qui est cette ombre ? | Magicarpe | Têtarte | Mélodelfe | Wattouat | Rattata // Pokémon Poisson, type Eau, n° 129 du Pokédex.
{!Persian} À qui est cette ombre ? | Persian | Qulbutoké | Queulorior | Évoli | Dracaufeu // Pokémon Chadeville, type Normal, n° 53 du Pokédex.
{!Ramoloss} À qui est cette ombre ? | Ramoloss | Gravalanch | Mentali | Typhlosion | Krabby // Pokémon Crétin, type Eau et Psy, n° 79 du Pokédex.
{!Insécateur} À qui est cette ombre ? | Insécateur | Miaouss | Alakazam | Kicklee | Papilusion // Pokémon Mante, type Insecte et Vol, n° 123 du Pokédex.
{!Fantominus} À qui est cette ombre ? | Fantominus | Persian | Mewtwo | Donphan | Hypotrempe // Pokémon Gaz, type Spectre et Poison, n° 92 du Pokédex.
{!Pyroli} À qui est cette ombre ? | Pyroli | Machoc | Ponyta | Togetic | Hypotrempe // Pokémon Flamme, type Feu, n° 136 du Pokédex.
{!Mentali} À qui est cette ombre ? | Mentali | Machopeur | Élektek | Électhor | Ramoloss // Pokémon Soleil, type Psy, n° 196 du Pokédex.
{!Lokhlass} À qui est cette ombre ? | Lokhlass | Carabaffe | Scarhino | Axoloto | Méganium // Pokémon Transport, type Eau et Glace, n° 131 du Pokédex.
{!Chétiflor} À qui est cette ombre ? | Chétiflor | Herbizarre | Osselait | Draco | Ramoloss // Pokémon Fleur, type Plante et Poison, n° 69 du Pokédex.
{!Gravalanch} À qui est cette ombre ? | Gravalanch | Feunard | Magicarpe | Ectoplasma | Embrylex // Pokémon Roche, type Roche et Sol, n° 75 du Pokédex.
{!Roigada} À qui est cette ombre ? | Roigada | Méganium | Kangourex | Poissirène | Machopeur // Pokémon Royal, type Eau et Psy, n° 199 du Pokédex.
{!Donphan} À qui est cette ombre ? | Donphan | Hoothoot | Psykokwak | Porygon | Lugia // Pokémon Armure, type Sol, n° 232 du Pokédex.
{!Staross} À qui est cette ombre ? | Staross | Fouinette | Abra | Stari | Cadoizo // Pokémon Mystérieux, type Eau et Psy, n° 121 du Pokédex.
{!Roucarnage} À qui est cette ombre ? | Roucarnage | Caninos | Roucool | Alakazam | Osselait // Pokémon Oiseau, type Normal et Vol, n° 18 du Pokédex.
{!Roucool} À qui est cette ombre ? | Roucool | Insécateur | Écrémeuh | Noctali | Persian // Pokémon Minoiseau, type Normal et Vol, n° 16 du Pokédex.
{!Qulbutoké} À qui est cette ombre ? | Qulbutoké | Sabelette | Steelix | Pichu | Abra // Pokémon Patient, type Psy, n° 202 du Pokédex.
{!Arbok} À qui est cette ombre ? | Arbok | Bulbizarre | Arcanin | Kangourex | Ronflex // Pokémon Cobra, type Poison, n° 24 du Pokédex.
{!Machoc} À qui est cette ombre ? | Machoc | Suicune | Qulbutoké | Ptéra | Aquali // Pokémon Colosse, type Combat, n° 66 du Pokédex.
{!Grolem} À qui est cette ombre ? | Grolem | Rondoudou | Chenipan | Rattata | Caninos // Pokémon Titanesque, type Roche et Sol, n° 76 du Pokédex.
{!Démolosse} À qui est cette ombre ? | Démolosse | Spectrum | Ponyta | Miaouss | Mélofée // Pokémon Sombre, type Ténèbres et Feu, n° 229 du Pokédex.
{!Voltorbe} À qui est cette ombre ? | Voltorbe | Osselait | Aligatueur | Nostenfer | Férosinge // Pokémon Balle, type Électrik, n° 100 du Pokédex.
{!Mélofée} À qui est cette ombre ? | Mélofée | Chétiflor | Pyroli | Scarabrute | Léviator // Pokémon Fée, type Fée, n° 35 du Pokédex.
{!Spectrum} À qui est cette ombre ? | Spectrum | Canarticho | Embrylex | Leuphorie | Togepi // Pokémon Gaz, type Spectre et Poison, n° 93 du Pokédex.
{!Reptincel} À qui est cette ombre ? | Reptincel | Leveinard | Germignon | Nosferapti | Fouinette // Pokémon Flamme, type Feu, n° 5 du Pokédex.
{!Minidraco} À qui est cette ombre ? | Minidraco | Goupix | Steelix | Salamèche | Électhor // Pokémon Dragon, type Dragon, n° 147 du Pokédex.
{!Sabelette} À qui est cette ombre ? | Sabelette | Tauros | Sulfura | Porygon | Magmar // Pokémon Souris, type Sol, n° 27 du Pokédex.
{!Artikodin} À qui est cette ombre ? | Artikodin | Démolosse | Arcanin | Onix | Persian // Pokémon Glaciaire, type Glace et Vol, n° 144 du Pokédex.
{!Grodoudou} À qui est cette ombre ? | Grodoudou | Mewtwo | Électhor | Alakazam | Salamèche // Pokémon Bouboule, type Normal et Fée, n° 40 du Pokédex.
{!Chenipan} À qui est cette ombre ? | Chenipan | Insécateur | Psykokwak | Scarabrute | Aquali // Pokémon Ver, type Insecte, n° 10 du Pokédex.
{!Taupiqueur} À qui est cette ombre ? | Taupiqueur | Caninos | Gravalanch | Poissirène | Héricendre // Pokémon Taupe, type Sol, n° 50 du Pokédex.
Lequel est Feurisson ? | {Feurisson} | {Tauros} | {Xatu} | {Scarhino} | {Lippouti} // Pokémon Volcan, type Feu, n° 156 du Pokédex.
Lequel est Sablaireau ? | {Sablaireau} | {Cadoizo} | {Smogo} | {Évoli} | {Soporifik} // Pokémon Souris, type Sol, n° 28 du Pokédex.
Lequel est Fouinar ? | {Fouinar} | {Insécateur} | {Osselait} | {Steelix} | {Grodoudou} // Pokémon Allongé, type Normal, n° 162 du Pokédex.
Lequel est Nidoking ? | {Nidoking} | {Fouinette} | {Roigada} | {Magnéti} | {Floravol} // Pokémon Perceur, type Poison et Sol, n° 34 du Pokédex.
Lequel est Noadkoko ? | {Noadkoko} | {Crocrodil} | {Ptéra} | {Qwilfish} | {Ronflex} // Pokémon Fruitpalme, type Plante et Psy, n° 103 du Pokédex.
Lequel est Kokiyas ? | {Kokiyas} | {Pyroli} | {Simularbre} | {Racaillou} | {Lainergie} // Pokémon Bivalve, type Eau, n° 90 du Pokédex.
Lequel est Cerfrousse ? | {Cerfrousse} | {Spectrum} | {Mew} | {Roucool} | {Paras} // Pokémon Maxi Corne, type Normal, n° 234 du Pokédex.
Lequel est Dodrio ? | {Dodrio} | {Ramoloss} | {Aéromite} | {Dracaufeu} | {Toudoudou} // Pokémon Trioiseau, type Normal et Vol, n° 85 du Pokédex.
Lequel est Macronium ? | {Macronium} | {Otaria} | {Kicklee} | {Hypnomade} | {Coxy} // Pokémon Feuille, type Plante, n° 153 du Pokédex.
Lequel est Hypnomade ? | {Hypnomade} | {Mélofée} | {Porygon2} | {Kabutops} | {Debugant} // Pokémon Hypnose, type Psy, n° 97 du Pokédex.
Lequel est Caratroc ? | {Caratroc} | {Toudoudou} | {Dardargnan} | {Loupio} | {Carabaffe} // Pokémon Pourri, type Insecte et Roche, n° 213 du Pokédex.
Lequel est Volcaropod ? | {Volcaropod} | {Minidraco} | {Corayon} | {Rondoudou} | {Malosse} // Pokémon Lave, type Feu et Roche, n° 219 du Pokédex.
Lequel est Limagma ? | {Limagma} | {Hypnomade} | {Sulfura} | {Abra} | {Électhor} // Pokémon Lave, type Feu, n° 218 du Pokédex.
Lequel est Paras ? | {Paras} | {Sabelette} | {Feuforêve} | {Caratroc} | {Élektek} // Pokémon Champignon, type Insecte et Plante, n° 46 du Pokédex.
Lequel est Otaria ? | {Otaria} | {Leveinard} | {Pharamp} | {Sulfura} | {Pomdepik} // Pokémon Otarie, type Eau, n° 86 du Pokédex.
Lequel est Roucoups ? | {Roucoups} | {Germignon} | {Tyranocif} | {Pyroli} | {Otaria} // Pokémon Oiseau, type Normal et Vol, n° 17 du Pokédex.
Lequel est Nidorina ? | {Nidorina} | {Pyroli} | {Triopikeur} | {Férosinge} | {Nosferapti} // Pokémon Vénépic, type Poison, n° 30 du Pokédex.
Lequel est Marcacrin ? | {Marcacrin} | {Sulfura} | {Magmar} | {Papilusion} | {Lainergie} // Pokémon Cochon, type Glace et Sol, n° 220 du Pokédex.
Lequel est Amonistar ? | {Amonistar} | {Smogo} | {Pichu} | {Dodrio} | {Onix} // Pokémon Spirale, type Roche et Eau, n° 139 du Pokédex.
Lequel est Rémoraid ? | {Rémoraid} | {Loupio} | {Feunard} | {Élekid} | {Raichu} // Pokémon Jet, type Eau, n° 223 du Pokédex.
Lequel est Kabuto ? | {Kabuto} | {Feunard} | {Papilusion} | {Lanturn} | {Airmure} // Pokémon Carapace, type Roche et Eau, n° 140 du Pokédex.
Lequel est Octillery ? | {Octillery} | {Kapoera} | {Lanturn} | {Floravol} | {Spectrum} // Pokémon Jet, type Eau, n° 224 du Pokédex.
Lequel est Granbull ? | {Granbull} | {Saquedeneu} | {Macronium} | {Férosinge} | {Électrode} // Pokémon Fée, type Fée, n° 210 du Pokédex.
Lequel est Tarpaud ? | {Tarpaud} | {Saquedeneu} | {Rhinocorne} | {Triopikeur} | {Carabaffe} // Pokémon Grenouille, type Eau, n° 186 du Pokédex.
Lequel est Tartard ? | {Tartard} | {Qwilfish} | {Excelangue} | {Feunard} | {Magby} // Pokémon Têtard, type Eau et Combat, n° 62 du Pokédex.
Lequel est Hyporoi ? | {Hyporoi} | {Métamorph} | {Maraiste} | {Salamèche} | {Grolem} // Pokémon Dragon, type Eau et Dragon, n° 230 du Pokédex.
Lequel est Tentacool ? | {Tentacool} | {Sulfura} | {Roucoups} | {Dardargnan} | {Rapasdepic} // Pokémon Mollusque, type Eau et Poison, n° 72 du Pokédex.
Lequel est Électrode ? | {Électrode} | {Parasect} | {Hypocéan} | {Tournegrin} | {Lamantine} // Pokémon Balle, type Électrik, n° 101 du Pokédex.
{Héricendre} En quoi évolue Héricendre ? | Feurisson | Lugia | Zarbi | Arcanin | Hyporoi // Pokémon Volcan, type Feu, n° 156 du Pokédex.
{Coxy} En quoi évolue Coxy ? | Coxyclaque | Reptincel | Roucool | Qwilfish | Mewtwo // Pokémon 5 Étoiles, type Insecte et Vol, n° 166 du Pokédex.
{Coconfort} En quoi évolue Coconfort ? | Dardargnan | Tournegrin | Fantominus | Qulbutoké | Nidorina // Pokémon Guêpoison, type Insecte et Poison, n° 15 du Pokédex.
{Kabuto} En quoi évolue Kabuto ? | Kabutops | Pichu | Élekid | Doduo | Natu // Pokémon Carapace, type Roche et Eau, n° 141 du Pokédex.
{Malosse} En quoi évolue Malosse ? | Démolosse | Kapoera | Fouinette | Lanturn | Arbok // Pokémon Sombre, type Ténèbres et Feu, n° 229 du Pokédex.
{Noeunoeuf} En quoi évolue Noeunoeuf ? | Noadkoko | Coxyclaque | Hypotrempe | Simularbre | Cadoizo // Pokémon Fruitpalme, type Plante et Psy, n° 103 du Pokédex.
{Racaillou} En quoi évolue Racaillou ? | Gravalanch | Aspicot | Mélofée | Caratroc | Scorplane // Pokémon Roche, type Roche et Sol, n° 75 du Pokédex.
{Phanpy} En quoi évolue Phanpy ? | Donphan | Empiflor | Triopikeur | Abra | Joliflor // Pokémon Armure, type Sol, n° 232 du Pokédex.
{Carabaffe} En quoi évolue Carabaffe ? | Tortank | Soporifik | Krabboss | Scorplane | Qwilfish // Pokémon Carapace, type Eau, n° 9 du Pokédex.
{Mimigal} En quoi évolue Mimigal ? | Migalos | Smogogo | Cadoizo | Tournegrin | Ursaring // Pokémon Long-Patte, type Insecte et Poison, n° 168 du Pokédex.
{Machoc} En quoi évolue Machoc ? | Machopeur | Aligatueur | Électrode | Cotovol | Tyranocif // Pokémon Colosse, type Combat, n° 67 du Pokédex.
{Spectrum} En quoi évolue Spectrum ? | Ectoplasma | Cadoizo | Roucoups | Alakazam | Colossinge // Pokémon Ombre, type Spectre et Poison, n° 94 du Pokédex.
{Sabelette} En quoi évolue Sabelette ? | Sablaireau | Mimitoss | Staross | Mélodelfe | Grodoudou // Pokémon Souris, type Sol, n° 28 du Pokédex.
{Wattouat} En quoi évolue Wattouat ? | Lainergie | Suicune | Élektek | Abo | Lippoutou // Pokémon Laine, type Électrik, n° 180 du Pokédex.
{Limagma} En quoi évolue Limagma ? | Volcaropod | Tentacool | Corayon | Empiflor | Aligatueur // Pokémon Lave, type Feu et Roche, n° 219 du Pokédex.
{Teddiursa} En quoi évolue Teddiursa ? | Ursaring | Poissirène | Lugia | Dracaufeu | Lainergie // Pokémon Hibernant, type Normal, n° 217 du Pokédex.
{Bulbizarre} En quoi évolue Bulbizarre ? | Herbizarre | Typhlosion | Phanpy | Ursaring | Maraiste // Pokémon Graine, type Plante et Poison, n° 2 du Pokédex.
{Chenipan} En quoi évolue Chenipan ? | Chrysacier | Reptincel | Azumarill | Alakazam | Miaouss // Pokémon Cocon, type Insecte, n° 11 du Pokédex.
{Paras} En quoi évolue Paras ? | Parasect | Pikachu | Mélofée | Zarbi | Hoothoot // Pokémon Champignon, type Insecte et Plante, n° 47 du Pokédex.
{Amonita} En quoi évolue Amonita ? | Amonistar | Natu | Ponyta | Abo | Suicune // Pokémon Spirale, type Roche et Eau, n° 139 du Pokédex.
{Rondoudou} En quoi évolue Rondoudou ? | Grodoudou | Aspicot | Alakazam | Tygnon | Airmure // Pokémon Bouboule, type Normal et Fée, n° 40 du Pokédex.
{Magnéti} En quoi évolue Magnéti ? | Magnéton | Nidoking | Machopeur | Arcanin | Fouinette // Pokémon Magnétique, type Électrik et Acier, n° 82 du Pokédex.
{Floravol} En quoi évolue Floravol ? | Cotovol | Insolourdo | Artikodin | Aquali | Goupix // Pokémon Pissenlit, type Plante et Vol, n° 189 du Pokédex.
{Fantominus} En quoi évolue Fantominus ? | Spectrum | Steelix | Ortide | Floravol | Colossinge // Pokémon Gaz, type Spectre et Poison, n° 93 du Pokédex.
{Rattata} En quoi évolue Rattata ? | Rattatac | Smogo | Parasect | Alakazam | Pikachu // Pokémon Souris, type Normal, n° 20 du Pokédex.
{Psykokwak} En quoi évolue Psykokwak ? | Akwakwak | Xatu | Pichu | Kadabra | Togepi // Pokémon Canard, type Eau, n° 55 du Pokédex.
{Nidoran♂} En quoi évolue Nidoran♂ ? | Nidorino | Coxyclaque | Ponyta | Noctali | Mélodelfe // Pokémon Vénépic, type Poison, n° 33 du Pokédex.
{Kaiminus} En quoi évolue Kaiminus ? | Crocrodil | Carabaffe | Cotovol | Mimigal | Alakazam // Pokémon Mâchoire, type Eau, n° 159 du Pokédex.
{Stari} En quoi évolue Stari ? | Staross | Dracolosse | Ponyta | Ronflex | Lugia // Pokémon Mystérieux, type Eau et Psy, n° 121 du Pokédex.
{Crocrodil} En quoi évolue Crocrodil ? | Aligatueur | Coxy | Grodoudou | Togepi | Fouinette // Pokémon Mâchoire, type Eau, n° 160 du Pokédex.
== a90 3
{!Chrysacier} À qui est cette ombre ? | Chrysacier | Papilusion | Mimitoss | Aéromite | Aspicot // Pokémon Cocon, type Insecte, n° 11 du Pokédex.
{!Aspicot} À qui est cette ombre ? | Aspicot | Coconfort | Abo | Cizayox | Qwilfish // Pokémon Insectopic, type Insecte et Poison, n° 13 du Pokédex.
{!Coconfort} À qui est cette ombre ? | Coconfort | Aspicot | Papilusion | Migalos | Nidoran♂ // Pokémon Cocon, type Insecte et Poison, n° 14 du Pokédex.
{!Dardargnan} À qui est cette ombre ? | Dardargnan | Aspicot | Coxyclaque | Mimigal | Tentacruel // Pokémon Guêpoison, type Insecte et Poison, n° 15 du Pokédex.
{!Roucoups} À qui est cette ombre ? | Roucoups | Roucool | Toudoudou | Scorplane | Porygon // Pokémon Oiseau, type Normal et Vol, n° 17 du Pokédex.
{!Rattatac} À qui est cette ombre ? | Rattatac | Rattata | Métamorph | Hoothoot | Insolourdo // Pokémon Souris, type Normal, n° 20 du Pokédex.
{!Piafabec} À qui est cette ombre ? | Piafabec | Rapasdepic | Roucoups | Coxy | Artikodin // Pokémon Minoiseau, type Normal et Vol, n° 21 du Pokédex.
{!Rapasdepic} À qui est cette ombre ? | Rapasdepic | Piafabec | Cotovol | Teddiursa | Lugia // Pokémon Bec-Oiseau, type Normal et Vol, n° 22 du Pokédex.
{!Sablaireau} À qui est cette ombre ? | Sablaireau | Sabelette | Embrylex | Gravalanch | Marcacrin // Pokémon Souris, type Sol, n° 28 du Pokédex.
{!Nidoran♀} À qui est cette ombre ? | Nidoran♀ | Nidorina | Florizarre | Herbizarre | Nidorino // Pokémon Vénépic, type Poison, n° 29 du Pokédex.
{!Nidorina} À qui est cette ombre ? | Nidorina | Nidoqueen | Nidoking | Abo | Tentacool // Pokémon Vénépic, type Poison, n° 30 du Pokédex.
{!Nidoqueen} À qui est cette ombre ? | Nidoqueen | Nidoran♀ | Rhinoféros | Florizarre | Marcacrin // Pokémon Perceur, type Poison et Sol, n° 31 du Pokédex.
{!Nidoran♂} À qui est cette ombre ? | Nidoran♂ | Nidorino | Spectrum | Tentacruel | Ortide // Pokémon Vénépic, type Poison, n° 32 du Pokédex.
{!Nidorino} À qui est cette ombre ? | Nidorino | Nidoking | Nostenfer | Nidoqueen | Mimitoss // Pokémon Vénépic, type Poison, n° 33 du Pokédex.
{!Nidoking} À qui est cette ombre ? | Nidoking | Nidorino | Sablaireau | Grotadmorv | Aéromite // Pokémon Perceur, type Poison et Sol, n° 34 du Pokédex.
{!Nosferalto} À qui est cette ombre ? | Nosferalto | Nosferapti | Floravol | Abo | Airmure // Pokémon Chovsouris, type Poison et Vol, n° 42 du Pokédex.
{!Mystherbe} À qui est cette ombre ? | Mystherbe | Joliflor | Aéromite | Migalos | Nidoqueen // Pokémon Racine, type Plante et Poison, n° 43 du Pokédex.
{!Ortide} À qui est cette ombre ? | Ortide | Rafflesia | Chétiflor | Noeunoeuf | Boustiflor // Pokémon Racine, type Plante et Poison, n° 44 du Pokédex.
{!Rafflesia} À qui est cette ombre ? | Rafflesia | Mystherbe | Nidoking | Tournegrin | Nosferapti // Pokémon Fleur, type Plante et Poison, n° 45 du Pokédex.
{!Paras} À qui est cette ombre ? | Paras | Parasect | Cizayox | Florizarre | Rafflesia // Pokémon Champignon, type Insecte et Plante, n° 46 du Pokédex.
{!Parasect} À qui est cette ombre ? | Parasect | Paras | Chrysacier | Aspicot | Chétiflor // Pokémon Champignon, type Insecte et Plante, n° 47 du Pokédex.
{!Mimitoss} À qui est cette ombre ? | Mimitoss | Aéromite | Paras | Bulbizarre | Qwilfish // Pokémon Vermine, type Insecte et Poison, n° 48 du Pokédex.
{!Aéromite} À qui est cette ombre ? | Aéromite | Mimitoss | Nosferalto | Coconfort | Scarabrute // Pokémon Papipoison, type Insecte et Poison, n° 49 du Pokédex.
{!Tartard} À qui est cette ombre ? | Tartard | Ptitard | Poissirène | Colossinge | Crocrodil // Pokémon Têtard, type Eau et Combat, n° 62 du Pokédex.
{!Boustiflor} À qui est cette ombre ? | Boustiflor | Chétiflor | Fantominus | Florizarre | Coconfort // Pokémon Carnivore, type Plante et Poison, n° 70 du Pokédex.
{!Empiflor} À qui est cette ombre ? | Empiflor | Chétiflor | Joliflor | Héliatronc | Migalos // Pokémon Carnivore, type Plante et Poison, n° 71 du Pokédex.
{!Tentacool} À qui est cette ombre ? | Tentacool | Tentacruel | Magicarpe | Hyporoi | Tadmorv // Pokémon Mollusque, type Eau et Poison, n° 72 du Pokédex.
{!Tentacruel} À qui est cette ombre ? | Tentacruel | Tentacool | Mimitoss | Ramoloss | Ectoplasma // Pokémon Mollusque, type Eau et Poison, n° 73 du Pokédex.
{!Magnéton} À qui est cette ombre ? | Magnéton | Magnéti | Pikachu | Pichu | Lainergie // Pokémon Magnétique, type Électrik et Acier, n° 82 du Pokédex.
{!Doduo} À qui est cette ombre ? | Doduo | Dodrio | Scorplane | Électhor | Fouinar // Pokémon Duoiseau, type Normal et Vol, n° 84 du Pokédex.
{!Dodrio} À qui est cette ombre ? | Dodrio | Doduo | Évoli | Insécateur | Nostenfer // Pokémon Trioiseau, type Normal et Vol, n° 85 du Pokédex.
{!Otaria} À qui est cette ombre ? | Otaria | Lamantine | Poissoroy | Qwilfish | Stari // Pokémon Otarie, type Eau, n° 86 du Pokédex.
{!Lamantine} À qui est cette ombre ? | Lamantine | Otaria | Stari | Amonistar | Hyporoi // Pokémon Otarie, type Eau et Glace, n° 87 du Pokédex.
{!Tadmorv} À qui est cette ombre ? | Tadmorv | Grotadmorv | Arbok | Nidoking | Bulbizarre // Pokémon Dégueu, type Poison, n° 88 du Pokédex.
{!Grotadmorv} À qui est cette ombre ? | Grotadmorv | Tadmorv | Empiflor | Nidorina | Ortide // Pokémon Dégueu, type Poison, n° 89 du Pokédex.
{!Kokiyas} À qui est cette ombre ? | Kokiyas | Crustabri | Stari | Poissoroy | Tentacruel // Pokémon Bivalve, type Eau, n° 90 du Pokédex.
{!Crustabri} À qui est cette ombre ? | Crustabri | Kokiyas | Otaria | Cadoizo | Kabutops // Pokémon Bivalve, type Eau et Glace, n° 91 du Pokédex.
{!Soporifik} À qui est cette ombre ? | Soporifik | Hypnomade | Lippoutou | Mentali | Staross // Pokémon Hypnose, type Psy, n° 96 du Pokédex.
{!Hypnomade} À qui est cette ombre ? | Hypnomade | Soporifik | Abra | Lugia | Xatu // Pokémon Hypnose, type Psy, n° 97 du Pokédex.
{!Krabboss} À qui est cette ombre ? | Krabboss | Krabby | Staross | Loupio | Flagadoss // Pokémon Pince, type Eau, n° 99 du Pokédex.
{!Électrode} À qui est cette ombre ? | Électrode | Voltorbe | Loupio | Lainergie | Pharamp // Pokémon Balle, type Électrik, n° 101 du Pokédex.
{!Noeunoeuf} À qui est cette ombre ? | Noeunoeuf | Noadkoko | Méganium | Paras | Mew // Pokémon Œuf, type Plante et Psy, n° 102 du Pokédex.
{!Noadkoko} À qui est cette ombre ? | Noadkoko | Noeunoeuf | Héliatronc | Qulbutoké | Abra // Pokémon Fruitpalme, type Plante et Psy, n° 103 du Pokédex.
{!Excelangue} À qui est cette ombre ? | Excelangue | Rattatac | Hoothoot | Porygon | Fouinette // Pokémon Lécheur, type Normal, n° 108 du Pokédex.
{!Rhinocorne} À qui est cette ombre ? | Rhinocorne | Rhinoféros | Caratroc | Ymphect | Nidoking // Pokémon Piquant, type Sol et Roche, n° 111 du Pokédex.
{!Rhinoféros} À qui est cette ombre ? | Rhinoféros | Rhinocorne | Donphan | Amonita | Onix // Pokémon Perceur, type Sol et Roche, n° 112 du Pokédex.
{!Saquedeneu} À qui est cette ombre ? | Saquedeneu | Cotovol | Ortide | Celebi | Noadkoko // Pokémon Vigne, type Plante, n° 114 du Pokédex.
{!Hypocéan} À qui est cette ombre ? | Hypocéan | Hypotrempe | Magicarpe | Kaiminus | Stari // Pokémon Dragon, type Eau, n° 117 du Pokédex.
{!Poissoroy} À qui est cette ombre ? | Poissoroy | Poissirène | Hypocéan | Loupio | Démanta // Pokémon Poisson, type Eau, n° 119 du Pokédex.
{!Amonita} À qui est cette ombre ? | Amonita | Amonistar | Kabutops | Ramoloss | Caratroc // Pokémon Spirale, type Roche et Eau, n° 138 du Pokédex.
{!Amonistar} À qui est cette ombre ? | Amonistar | Amonita | Tartard | Têtarte | Embrylex // Pokémon Spirale, type Roche et Eau, n° 139 du Pokédex.
{!Kabuto} À qui est cette ombre ? | Kabuto | Kabutops | Flagadoss | Rhinocorne | Otaria // Pokémon Carapace, type Roche et Eau, n° 140 du Pokédex.
{!Kabutops} À qui est cette ombre ? | Kabutops | Kabuto | Embrylex | Carabaffe | Lokhlass // Pokémon Carapace, type Roche et Eau, n° 141 du Pokédex.
{!Macronium} À qui est cette ombre ? | Macronium | Méganium | Granivol | Paras | Cotovol // Pokémon Feuille, type Plante, n° 153 du Pokédex.
{!Feurisson} À qui est cette ombre ? | Feurisson | Typhlosion | Démolosse | Caninos | Volcaropod // Pokémon Volcan, type Feu, n° 156 du Pokédex.
{!Crocrodil} À qui est cette ombre ? | Crocrodil | Kaiminus | Psykokwak | Léviator | Suicune // Pokémon Mâchoire, type Eau, n° 159 du Pokédex.
{!Fouinar} À qui est cette ombre ? | Fouinar | Fouinette | Ursaring | Hoothoot | Leuphorie // Pokémon Allongé, type Normal, n° 162 du Pokédex.
{!Noarfang} À qui est cette ombre ? | Noarfang | Hoothoot | Démanta | Rattatac | Girafarig // Pokémon Hibou, type Normal et Vol, n° 164 du Pokédex.
{!Coxy} À qui est cette ombre ? | Coxy | Coxyclaque | Granivol | Floravol | Aéromite // Pokémon 5 Étoiles, type Insecte et Vol, n° 165 du Pokédex.
{!Coxyclaque} À qui est cette ombre ? | Coxyclaque | Coxy | Cadoizo | Ptéra | Scarabrute // Pokémon 5 Étoiles, type Insecte et Vol, n° 166 du Pokédex.
{!Mimigal} À qui est cette ombre ? | Mimigal | Migalos | Tadmorv | Spectrum | Tentacruel // Pokémon Crache Fil, type Insecte et Poison, n° 167 du Pokédex.
{!Migalos} À qui est cette ombre ? | Migalos | Mimigal | Nidoran♀ | Insécateur | Caratroc // Pokémon Long-Patte, type Insecte et Poison, n° 168 du Pokédex.
{!Loupio} À qui est cette ombre ? | Loupio | Lanturn | Kokiyas | Ramoloss | Aligatueur // Pokémon Poisson, type Eau et Électrik, n° 170 du Pokédex.
{!Lanturn} À qui est cette ombre ? | Lanturn | Loupio | Amonistar | Aquali | Aligatueur // Pokémon Lumière, type Eau et Électrik, n° 171 du Pokédex.
{!Mélo} À qui est cette ombre ? | Mélo | Mélofée | Granbull | Togepi | Azumarill // Pokémon Étoile, type Fée, n° 173 du Pokédex.
{!Toudoudou} À qui est cette ombre ? | Toudoudou | Grodoudou | Porygon2 | Écrémeuh | Girafarig // Pokémon Bouboule, type Normal et Fée, n° 174 du Pokédex.
{!Natu} À qui est cette ombre ? | Natu | Xatu | Dracolosse | Lippouti | M. Mime // Pokémon Minoiseau, type Psy et Vol, n° 177 du Pokédex.
{!Xatu} À qui est cette ombre ? | Xatu | Natu | Flagadoss | Mew | Noeunoeuf // Pokémon Mystique, type Psy et Vol, n° 178 du Pokédex.
{!Lainergie} À qui est cette ombre ? | Lainergie | Wattouat | Raikou | Élektek | Voltali // Pokémon Laine, type Électrik, n° 180 du Pokédex.
{!Pharamp} À qui est cette ombre ? | Pharamp | Lainergie | Élekid | Loupio | Élektek // Pokémon Lumière, type Électrik, n° 181 du Pokédex.
{!Joliflor} À qui est cette ombre ? | Joliflor | Rafflesia | Héliatronc | Chétiflor | Noeunoeuf // Pokémon Fleur, type Plante, n° 182 du Pokédex.
{!Azumarill} À qui est cette ombre ? | Azumarill | Marill | Akwakwak | Axoloto | Carapuce // Pokémon Aqualapin, type Eau et Fée, n° 184 du Pokédex.
{!Tarpaud} À qui est cette ombre ? | Tarpaud | Têtarte | Octillery | Kabuto | Qwilfish // Pokémon Grenouille, type Eau, n° 186 du Pokédex.
{!Granivol} À qui est cette ombre ? | Granivol | Cotovol | Héliatronc | Joliflor | Lugia // Pokémon Pissenlit, type Plante et Vol, n° 187 du Pokédex.
{!Floravol} À qui est cette ombre ? | Floravol | Cotovol | Ortide | Nosferapti | Bulbizarre // Pokémon Pissenlit, type Plante et Vol, n° 188 du Pokédex.
{!Cotovol} À qui est cette ombre ? | Cotovol | Floravol | Ho-Oh | Saquedeneu | Hoothoot // Pokémon Pissenlit, type Plante et Vol, n° 189 du Pokédex.
{!Capumain} À qui est cette ombre ? | Capumain | Noarfang | Évoli | Doduo | Tauros // Pokémon Longqueue, type Normal, n° 190 du Pokédex.
{!Tournegrin} À qui est cette ombre ? | Tournegrin | Héliatronc | Chétiflor | Celebi | Cotovol // Pokémon Graine, type Plante, n° 191 du Pokédex.
{!Héliatronc} À qui est cette ombre ? | Héliatronc | Tournegrin | Germignon | Cotovol | Chétiflor // Pokémon Soleil, type Plante, n° 192 du Pokédex.
{!Yanma} À qui est cette ombre ? | Yanma | Foretress | Doduo | Nostenfer | Sulfura // Pokémon Translaile, type Insecte et Vol, n° 193 du Pokédex.
{!Maraiste} À qui est cette ombre ? | Maraiste | Axoloto | Ossatueur | Marcacrin | Staross // Pokémon Poisson, type Eau et Sol, n° 195 du Pokédex.
{!Cornèbre} À qui est cette ombre ? | Cornèbre | Artikodin | Coxyclaque | Granivol | Farfuret // Pokémon Obscurité, type Ténèbres et Vol, n° 198 du Pokédex.
{!Feuforêve} À qui est cette ombre ? | Feuforêve | Spectrum | Fantominus | Ectoplasma | Lokhlass // Pokémon Strident, type Spectre, n° 200 du Pokédex.
{!Zarbi} À qui est cette ombre ? | Zarbi | Noeunoeuf | Lugia | Soporifik | Kadabra // Pokémon Symbolique, type Psy, n° 201 du Pokédex.
{!Girafarig} À qui est cette ombre ? | Girafarig | Hoothoot | Porygon2 | Excelangue | Ursaring // Pokémon Long-Cou, type Normal et Psy, n° 203 du Pokédex.
{!Pomdepik} À qui est cette ombre ? | Pomdepik | Foretress | Mimitoss | Coconfort | Caratroc // Pokémon Ver Caché, type Insecte, n° 204 du Pokédex.
{!Foretress} À qui est cette ombre ? | Foretress | Pomdepik | Airmure | Mimigal | Aéromite // Pokémon Ver Caché, type Insecte et Acier, n° 205 du Pokédex.
{!Insolourdo} À qui est cette ombre ? | Insolourdo | Doduo | Ronflex | Rapasdepic | Teddiursa // Pokémon Serpent, type Normal, n° 206 du Pokédex.
{!Scorplane} À qui est cette ombre ? | Scorplane | Lugia | Axoloto | Dracolosse | Nostenfer // Pokémon Scorpivol, type Sol et Vol, n° 207 du Pokédex.
{!Snubbull} À qui est cette ombre ? | Snubbull | Granbull | Toudoudou | Azumarill | Marill // Pokémon Fée, type Fée, n° 209 du Pokédex.
{!Granbull} À qui est cette ombre ? | Granbull | Snubbull | Mélodelfe | Marill | Rondoudou // Pokémon Fée, type Fée, n° 210 du Pokédex.
{!Qwilfish} À qui est cette ombre ? | Qwilfish | Lamantine | Crocrodil | Migalos | Nidoran♀ // Pokémon Bouboule, type Eau et Poison, n° 211 du Pokédex.
{!Caratroc} À qui est cette ombre ? | Caratroc | Insécateur | Embrylex | Migalos | Chenipan // Pokémon Pourri, type Insecte et Roche, n° 213 du Pokédex.
{!Farfuret} À qui est cette ombre ? | Farfuret | Lokhlass | Crustabri | Démolosse | Artikodin // Pokémon Grifacérée, type Ténèbres et Glace, n° 215 du Pokédex.
{!Ursaring} À qui est cette ombre ? | Ursaring | Teddiursa | Leuphorie | Tauros | Écrémeuh // Pokémon Hibernant, type Normal, n° 217 du Pokédex.
{!Limagma} À qui est cette ombre ? | Limagma | Volcaropod | Ho-Oh | Dracaufeu | Sulfura // Pokémon Lave, type Feu, n° 218 du Pokédex.
{!Volcaropod} À qui est cette ombre ? | Volcaropod | Limagma | Kabuto | Sulfura | Malosse // Pokémon Lave, type Feu et Roche, n° 219 du Pokédex.
{!Marcacrin} À qui est cette ombre ? | Marcacrin | Cochignon | Osselait | Donphan | Grolem // Pokémon Cochon, type Glace et Sol, n° 220 du Pokédex.
{!Cochignon} À qui est cette ombre ? | Cochignon | Marcacrin | Ymphect | Rhinocorne | Crustabri // Pokémon Porc, type Glace et Sol, n° 221 du Pokédex.
{!Corayon} À qui est cette ombre ? | Corayon | Ymphect | Maraiste | Otaria | Crocrodil // Pokémon Corail, type Eau et Roche, n° 222 du Pokédex.
{!Rémoraid} À qui est cette ombre ? | Rémoraid | Octillery | Axoloto | Kabutops | Lokhlass // Pokémon Jet, type Eau, n° 223 du Pokédex.
{!Octillery} À qui est cette ombre ? | Octillery | Rémoraid | Tartard | Ramoloss | Tentacruel // Pokémon Jet, type Eau, n° 224 du Pokédex.
{!Démanta} À qui est cette ombre ? | Démanta | Têtarte | Piafabec | Xatu | Aligatueur // Pokémon Cervolant, type Eau et Vol, n° 226 du Pokédex.
{!Airmure} À qui est cette ombre ? | Airmure | Électhor | Yanma | Rapasdepic | Roucool // Pokémon Armoiseau, type Acier et Vol, n° 227 du Pokédex.
{!Hyporoi} À qui est cette ombre ? | Hyporoi | Hypocéan | Psykokwak | Suicune | Ptitard // Pokémon Dragon, type Eau et Dragon, n° 230 du Pokédex.
{!Phanpy} À qui est cette ombre ? | Phanpy | Donphan | Marcacrin | Nidoking | Rhinocorne // Pokémon Long-Nez, type Sol, n° 231 du Pokédex.
{!Porygon2} À qui est cette ombre ? | Porygon2 | Porygon | Ursaring | Excelangue | Capumain // Pokémon Virtuel, type Normal, n° 233 du Pokédex.
{!Cerfrousse} À qui est cette ombre ? | Cerfrousse | Rattatac | Noarfang | Roucarnage | Girafarig // Pokémon Maxi Corne, type Normal, n° 234 du Pokédex.
{!Debugant} À qui est cette ombre ? | Debugant | Kicklee | Machopeur | Mackogneur | Kapoera // Pokémon Bagarreur, type Combat, n° 236 du Pokédex.
{!Kapoera} À qui est cette ombre ? | Kapoera | Debugant | Tartard | Scarhino | Colossinge // Pokémon Poirier, type Combat, n° 237 du Pokédex.
{!Lippouti} À qui est cette ombre ? | Lippouti | Lippoutou | Noadkoko | Celebi | Qulbutoké // Pokémon Bisou, type Glace et Psy, n° 238 du Pokédex.
{!Élekid} À qui est cette ombre ? | Élekid | Élektek | Pikachu | Loupio | Pichu // Pokémon Électrique, type Électrik, n° 239 du Pokédex.
{!Magby} À qui est cette ombre ? | Magby | Magmar | Galopa | Feurisson | Feunard // Pokémon Charbon, type Feu, n° 240 du Pokédex.
{+Mentali@44,78} À qui est ce détail ? | Mentali | Évoli | Noeunoeuf | Zarbi | Abra // Pokémon Soleil, type Psy, n° 196 du Pokédex.
{+Chrysacier@26,45} À qui est ce détail ? | Chrysacier | Chenipan | Pomdepik | Aspicot | Foretress // Pokémon Cocon, type Insecte, n° 11 du Pokédex.
{+Ortide@46,47} À qui est ce détail ? | Ortide | Joliflor | Mimigal | Herbizarre | Nidoking // Pokémon Racine, type Plante et Poison, n° 44 du Pokédex.
{+Maraiste@42,76} À qui est ce détail ? | Maraiste | Axoloto | Ramoloss | Tentacruel | Magicarpe // Pokémon Poisson, type Eau et Sol, n° 195 du Pokédex.
{+Colossinge@36,47} À qui est ce détail ? | Colossinge | Férosinge | Mackogneur | Scarhino | Kapoera // Pokémon Porsinge, type Combat, n° 57 du Pokédex.
{+Leuphorie@26,35} À qui est ce détail ? | Leuphorie | Leveinard | Roucoups | Fouinette | Doduo // Pokémon Bonheur, type Normal, n° 242 du Pokédex.
{+Joliflor@36,27} À qui est ce détail ? | Joliflor | Rafflesia | Saquedeneu | Héliatronc | Germignon // Pokémon Fleur, type Plante, n° 182 du Pokédex.
{+Psykokwak@43,32} À qui est ce détail ? | Psykokwak | Akwakwak | Crustabri | Hypotrempe | Démanta // Pokémon Canard, type Eau, n° 54 du Pokédex.
{+Coxy@66,52} À qui est ce détail ? | Coxy | Coxyclaque | Roucarnage | Insécateur | Mimitoss // Pokémon 5 Étoiles, type Insecte et Vol, n° 165 du Pokédex.
{+Marcacrin@58,37} À qui est ce détail ? | Marcacrin | Cochignon | Axoloto | Nidoqueen | Phanpy // Pokémon Cochon, type Glace et Sol, n° 220 du Pokédex.
{+Tadmorv@58,58} À qui est ce détail ? | Tadmorv | Grotadmorv | Mimitoss | Mystherbe | Nidorina // Pokémon Dégueu, type Poison, n° 88 du Pokédex.
{+Boustiflor@44,52} À qui est ce détail ? | Boustiflor | Empiflor | Grotadmorv | Aéromite | Mimitoss // Pokémon Carnivore, type Plante et Poison, n° 70 du Pokédex.
{+Magicarpe@28,56} À qui est ce détail ? | Magicarpe | Léviator | Axoloto | Maraiste | Corayon // Pokémon Poisson, type Eau, n° 129 du Pokédex.
{+Machoc@60,26} À qui est ce détail ? | Machoc | Mackogneur | Colossinge | Kapoera | Scarhino // Pokémon Colosse, type Combat, n° 66 du Pokédex.
{+Tentacool@48,48} À qui est ce détail ? | Tentacool | Tentacruel | Mystherbe | Krabboss | Empiflor // Pokémon Mollusque, type Eau et Poison, n° 72 du Pokédex.
{+Smogo@56,58} À qui est ce détail ? | Smogo | Smogogo | Grotadmorv | Mimitoss | Nidoran♀ // Pokémon Gaz Mortel, type Poison, n° 109 du Pokédex.
{+Kapoera@40,70} À qui est ce détail ? | Kapoera | Tygnon | Scarhino | Mackogneur | Tartard // Pokémon Poirier, type Combat, n° 237 du Pokédex.
{+Noarfang@40,44} À qui est ce détail ? | Noarfang | Hoothoot | Ho-Oh | Ursaring | Démanta // Pokémon Hibou, type Normal et Vol, n° 164 du Pokédex.
{+Amonistar@39,66} À qui est ce détail ? | Amonistar | Amonita | Lamantine | Simularbre | Hyporoi // Pokémon Spirale, type Roche et Eau, n° 139 du Pokédex.
{+Roucool@28,25} À qui est ce détail ? | Roucool | Roucoups | Girafarig | Hoothoot | Sulfura // Pokémon Minoiseau, type Normal et Vol, n° 16 du Pokédex.
{+Abo@60,64} À qui est ce détail ? | Abo | Arbok | Migalos | Qwilfish | Smogogo // Pokémon Serpent, type Poison, n° 23 du Pokédex.
{+Taupiqueur@72,76} À qui est ce détail ? | Taupiqueur | Triopikeur | Maraiste | Marcacrin | Nidoqueen // Pokémon Taupe, type Sol, n° 50 du Pokédex.
{+Sabelette@50,45} À qui est ce détail ? | Sabelette | Sablaireau | Donphan | Grolem | Scorplane // Pokémon Souris, type Sol, n° 27 du Pokédex.
{+Électrode@41,80} À qui est ce détail ? | Électrode | Voltorbe | Voltali | Wattouat | Loupio // Pokémon Balle, type Électrik, n° 101 du Pokédex.
{+Onix@23,48} À qui est ce détail ? | Onix | Steelix | Nidoqueen | Phanpy | Kabutops // Pokémon Serpenroc, type Roche et Sol, n° 95 du Pokédex.
{+Aéromite@43,60} À qui est ce détail ? | Aéromite | Mimitoss | Nidorino | Abo | Fantominus // Pokémon Papipoison, type Insecte et Poison, n° 49 du Pokédex.
{+Minidraco@70,34} À qui est ce détail ? | Minidraco | Dracolosse | Hyporoi | Draco | Tarpaud // Pokémon Dragon, type Dragon, n° 147 du Pokédex.
{+Évoli@36,64} À qui est ce détail ? | Évoli | Mentali | Leveinard | Rapasdepic | Doduo // Pokémon Évolutif, type Normal, n° 133 du Pokédex.
{+Noctali@59,65} À qui est ce détail ? | Noctali | Voltali | Démolosse | Cornèbre | Malosse // Pokémon Lune, type Ténèbres, n° 197 du Pokédex.
{+Noeunoeuf@68,38} À qui est ce détail ? | Noeunoeuf | Noadkoko | Abra | Macronium | Parasect // Pokémon Œuf, type Plante et Psy, n° 102 du Pokédex.
{+Ursaring@59,49} À qui est ce détail ? | Ursaring | Teddiursa | Persian | Métamorph | Excelangue // Pokémon Hibernant, type Normal, n° 217 du Pokédex.
{+Marill@71,42} À qui est ce détail ? | Marill | Azumarill | Tortank | Lokhlass | Démanta // Pokémon Aquasouris, type Eau et Fée, n° 183 du Pokédex.
{+Lippouti@46,50} À qui est ce détail ? | Lippouti | Lippoutou | Mentali | Marcacrin | Artikodin // Pokémon Bisou, type Glace et Psy, n° 238 du Pokédex.
{+Nosferalto@34,60} À qui est ce détail ? | Nosferalto | Nosferapti | Coxyclaque | Sulfura | Smogo // Pokémon Chovsouris, type Poison et Vol, n° 42 du Pokédex.
{+Donphan@44,52} À qui est ce détail ? | Donphan | Phanpy | Onix | Grolem | Embrylex // Pokémon Armure, type Sol, n° 232 du Pokédex.
{+Porygon2@60,22} À qui est ce détail ? | Porygon2 | Porygon | Queulorior | Évoli | Écrémeuh // Pokémon Virtuel, type Normal, n° 233 du Pokédex.
{+Élektek@42,46} À qui est ce détail ? | Élektek | Élekid | Magnéti | Pikachu | Pichu // Pokémon Électrique, type Électrik, n° 125 du Pokédex.
{+Tartard@48,38} À qui est ce détail ? | Tartard | Têtarte | Colossinge | Tortank | Flagadoss // Pokémon Têtard, type Eau et Combat, n° 62 du Pokédex.
{+Feuforêve@72,40} À qui est ce détail ? | Feuforêve | Fantominus | Ectoplasma | Spectrum | Osselait // Pokémon Strident, type Spectre, n° 200 du Pokédex.
{+Herbizarre@41,46} À qui est ce détail ? | Herbizarre | Florizarre | Macronium | Héliatronc | Chétiflor // Pokémon Graine, type Plante et Poison, n° 2 du Pokédex.
{+Empiflor@40,42} À qui est ce détail ? | Empiflor | Boustiflor | Nosferalto | Fantominus | Nidoking // Pokémon Carnivore, type Plante et Poison, n° 71 du Pokédex.
{+Teddiursa@38,34} À qui est ce détail ? | Teddiursa | Ursaring | Roucoups | Miaouss | Porygon // Pokémon Mini Ours, type Normal, n° 216 du Pokédex.
{+Rhinocorne@27,72} À qui est ce détail ? | Rhinocorne | Rhinoféros | Ymphect | Maraiste | Tyranocif // Pokémon Piquant, type Sol et Roche, n° 111 du Pokédex.
{+Wattouat@56,28} À qui est ce détail ? | Wattouat | Pharamp | Voltorbe | Électrode | Pichu // Pokémon Laine, type Électrik, n° 179 du Pokédex.
{+Grotadmorv@49,46} À qui est ce détail ? | Grotadmorv | Tadmorv | Tentacruel | Aéromite | Empiflor // Pokémon Dégueu, type Poison, n° 89 du Pokédex.
{+Écrémeuh@40,26} À qui est ce détail ? | Écrémeuh | Dodrio | Toudoudou | Teddiursa | Fouinette // Pokémon Vachalait, type Normal, n° 241 du Pokédex.
{+Persian@62,50} À qui est ce détail ? | Persian | Miaouss | Porygon | Rapasdepic | Leuphorie // Pokémon Chadeville, type Normal, n° 53 du Pokédex.
{+Léviator@32,38} À qui est ce détail ? | Léviator | Magicarpe | Artikodin | Togetic | Démanta // Pokémon Terrifiant, type Eau et Vol, n° 130 du Pokédex.
{+Lainergie@38,20} À qui est ce détail ? | Lainergie | Pharamp | Raichu | Pikachu | Électhor // Pokémon Laine, type Électrik, n° 180 du Pokédex.
{+Phanpy@24,22} À qui est ce détail ? | Phanpy | Donphan | Ossatueur | Grolem | Embrylex // Pokémon Long-Nez, type Sol, n° 231 du Pokédex.
{+Cotovol@40,78} À qui est ce détail ? | Cotovol | Floravol | Germignon | Ortide | Méganium // Pokémon Pissenlit, type Plante et Vol, n° 189 du Pokédex.
{+Hypocéan@62,39} À qui est ce détail ? | Hypocéan | Hyporoi | Ptitard | Tartard | Axoloto // Pokémon Dragon, type Eau, n° 117 du Pokédex.
{+Typhlosion@47,24} À qui est ce détail ? | Typhlosion | Héricendre | Ho-Oh | Caninos | Malosse // Pokémon Volcan, type Feu, n° 157 du Pokédex.
{+Otaria@40,73} À qui est ce détail ? | Otaria | Lamantine | Lokhlass | Suicune | Léviator // Pokémon Otarie, type Eau, n° 86 du Pokédex.
{+Lippoutou@44,45} À qui est ce détail ? | Lippoutou | Lippouti | Natu | Marcacrin | Soporifik // Pokémon Humanoïde, type Glace et Psy, n° 124 du Pokédex.
{+Démanta@48,52} À qui est ce détail ? | Démanta | Natu | Axoloto | Lamantine | Cotovol // Pokémon Cervolant, type Eau et Vol, n° 226 du Pokédex.
{+Feurisson@53,66} À qui est ce détail ? | Feurisson | Héricendre | Sulfura | Arcanin | Goupix // Pokémon Volcan, type Feu, n° 156 du Pokédex.
{+Mimigal@30,46} À qui est ce détail ? | Mimigal | Migalos | Chenipan | Cizayox | Chrysacier // Pokémon Crache Fil, type Insecte et Poison, n° 167 du Pokédex.
{+Mélo@70,42} À qui est ce détail ? | Mélo | Mélodelfe | Togepi | Azumarill | Marill // Pokémon Étoile, type Fée, n° 173 du Pokédex.
{+Kabutops@58,42} À qui est ce détail ? | Kabutops | Kabuto | Lanturn | Maraiste | Octillery // Pokémon Carapace, type Roche et Eau, n° 141 du Pokédex.
{+Ponyta@57,58} À qui est ce détail ? | Ponyta | Galopa | Salamèche | Entei | Limagma // Pokémon Cheval Feu, type Feu, n° 77 du Pokédex.
{+Grolem@61,36} À qui est ce détail ? | Grolem | Racaillou | Triopikeur | Amonistar | Ymphect // Pokémon Titanesque, type Roche et Sol, n° 76 du Pokédex.
{+Férosinge@46,41} À qui est ce détail ? | Férosinge | Colossinge | Machoc | Tartard | Scarhino // Pokémon Porsinge, type Combat, n° 56 du Pokédex.
{+Parasect@40,56} À qui est ce détail ? | Parasect | Paras | Aspicot | Héliatronc | Saquedeneu // Pokémon Champignon, type Insecte et Plante, n° 47 du Pokédex.
{+Tauros@26,54} À qui est ce détail ? | Tauros | Rondoudou | Canarticho | Leveinard | Girafarig // Pokémon Buffle, type Normal, n° 128 du Pokédex.
{+Ronflex@48,30} À qui est ce détail ? | Ronflex | Hoothoot | Évoli | Insolourdo | Piafabec // Pokémon Pionceur, type Normal, n° 143 du Pokédex.
{+Staross@45,49} À qui est ce détail ? | Staross | Stari | Aligatueur | Poissirène | Lokhlass // Pokémon Mystérieux, type Eau et Psy, n° 121 du Pokédex.
{+Malosse@54,73} À qui est ce détail ? | Malosse | Démolosse | Arcanin | Ho-Oh | Limagma // Pokémon Sombre, type Ténèbres et Feu, n° 228 du Pokédex.
{+Volcaropod@62,42} À qui est ce détail ? | Volcaropod | Limagma | Reptincel | Tyranocif | Amonita // Pokémon Lave, type Feu et Roche, n° 219 du Pokédex.
{+Pichu@40,60} À qui est ce détail ? | Pichu | Raichu | Voltorbe | Voltali | Électrode // Pokémon Minisouris, type Électrik, n° 172 du Pokédex.
{+Nidoran♀@28,28} À qui est ce détail ? | Nidoran♀ | Nidoqueen | Smogo | Nidorino | Tentacruel // Pokémon Vénépic, type Poison, n° 29 du Pokédex.
{+Pyroli@38,44} À qui est ce détail ? | Pyroli | Voltali | Arcanin | Malosse | Sulfura // Pokémon Flamme, type Feu, n° 136 du Pokédex.
{+Têtarte@36,46} À qui est ce détail ? | Têtarte | Ptitard | Ramoloss | Aquali | Hyporoi // Pokémon Têtard, type Eau, n° 61 du Pokédex.
{+Embrylex@41,72} À qui est ce détail ? | Embrylex | Ymphect | Maraiste | Donphan | Kabuto // Pokémon Peaupierre, type Roche et Sol, n° 246 du Pokédex.
{+Ptitard@36,47} À qui est ce détail ? | Ptitard | Tarpaud | Tortank | Hyporoi | Hypotrempe // Pokémon Têtard, type Eau, n° 60 du Pokédex.
{+Caninos@46,77} À qui est ce détail ? | Caninos | Arcanin | Magmar | Salamèche | Volcaropod // Pokémon Chiot, type Feu, n° 58 du Pokédex.
{+Rondoudou@66,52} À qui est ce détail ? | Rondoudou | Toudoudou | Excelangue | Persian | Piafabec // Pokémon Bouboule, type Normal et Fée, n° 39 du Pokédex.
{+Stari@40,48} À qui est ce détail ? | Stari | Staross | Tarpaud | Akwakwak | Rémoraid // Pokémon Étoile, type Eau, n° 120 du Pokédex.
{+Salamèche@32,32} À qui est ce détail ? | Salamèche | Reptincel | Magmar | Volcaropod | Entei // Pokémon Lézard, type Feu, n° 4 du Pokédex.
{+Mélofée@50,34} À qui est ce détail ? | Mélofée | Mélo | Toudoudou | Azumarill | Granbull // Pokémon Fée, type Fée, n° 35 du Pokédex.
{+Nidorino@51,45} À qui est ce détail ? | Nidorino | Nidoking | Nosferapti | Ortide | Rafflesia // Pokémon Vénépic, type Poison, n° 33 du Pokédex.
{+Dardargnan@58,44} À qui est ce détail ? | Dardargnan | Aspicot | Bulbizarre | Insécateur | Coconfort // Pokémon Guêpoison, type Insecte et Poison, n° 15 du Pokédex.
{+Coxyclaque@54,61} À qui est ce détail ? | Coxyclaque | Coxy | Granivol | Doduo | Pomdepik // Pokémon 5 Étoiles, type Insecte et Vol, n° 166 du Pokédex.
{+Mimitoss@58,42} À qui est ce détail ? | Mimitoss | Aéromite | Mystherbe | Papilusion | Florizarre // Pokémon Vermine, type Insecte et Poison, n° 48 du Pokédex.
{+Triopikeur@67,62} À qui est ce détail ? | Triopikeur | Taupiqueur | Grolem | Onix | Sablaireau // Pokémon Taupe, type Sol, n° 51 du Pokédex.
{+Héliatronc@46,28} À qui est ce détail ? | Héliatronc | Tournegrin | Floravol | Ortide | Bulbizarre // Pokémon Soleil, type Plante, n° 192 du Pokédex.
{+Migalos@68,54} À qui est ce détail ? | Migalos | Mimigal | Boustiflor | Grotadmorv | Tentacruel // Pokémon Long-Patte, type Insecte et Poison, n° 168 du Pokédex.
{+Airmure@41,53} À qui est ce détail ? | Airmure | Nostenfer | Scorplane | Insécateur | Ptéra // Pokémon Armoiseau, type Acier et Vol, n° 227 du Pokédex.
{+Roucoups@42,38} À qui est ce détail ? | Roucoups | Roucarnage | Rapasdepic | Évoli | Lugia // Pokémon Oiseau, type Normal et Vol, n° 17 du Pokédex.
{+Flagadoss@35,24} À qui est ce détail ? | Flagadoss | Roigada | Kabuto | Kokiyas | Ptitard // Pokémon Symbiose, type Eau et Psy, n° 80 du Pokédex.
{+Celebi@46,67} À qui est ce détail ? | Celebi | Lippouti | Tournegrin | Herbizarre | Kadabra // Pokémon Temporel, type Psy et Plante, n° 251 du Pokédex.
{+Magnéti@48,58} À qui est ce détail ? | Magnéti | Magnéton | Wattouat | Électhor | Voltali // Pokémon Magnétique, type Électrik et Acier, n° 81 du Pokédex.
{+Pharamp@57,60} À qui est ce détail ? | Pharamp | Lainergie | Élekid | Magnéti | Voltali // Pokémon Lumière, type Électrik, n° 181 du Pokédex.
{+Krabby@44,60} À qui est ce détail ? | Krabby | Krabboss | Flagadoss | Loupio | Maraiste // Pokémon Doux Crabe, type Eau, n° 98 du Pokédex.
{+Rattata@50,62} À qui est ce détail ? | Rattata | Rattatac | Rapasdepic | Toudoudou | Doduo // Pokémon Souris, type Normal, n° 19 du Pokédex.
{+Steelix@24,34} À qui est ce détail ? | Steelix | Onix | Nidoking | Rhinoféros | Sabelette // Pokémon Serpenfer, type Acier et Sol, n° 208 du Pokédex.
{+Soporifik@42,24} À qui est ce détail ? | Soporifik | Hypnomade | Xatu | Noeunoeuf | Flagadoss // Pokémon Hypnose, type Psy, n° 96 du Pokédex.
{+Sablaireau@62,34} À qui est ce détail ? | Sablaireau | Sabelette | Grolem | Scorplane | Ymphect // Pokémon Souris, type Sol, n° 28 du Pokédex.
{+Galopa@55,34} À qui est ce détail ? | Galopa | Ponyta | Ho-Oh | Démolosse | Volcaropod // Pokémon Cheval Feu, type Feu, n° 78 du Pokédex.
{+Queulorior@43,38} À qui est ce détail ? | Queulorior | Métamorph | Teddiursa | Kangourex | Miaouss // Pokémon Peintre, type Normal, n° 235 du Pokédex.
{+Ymphect@70,33} À qui est ce détail ? | Ymphect | Tyranocif | Nidoking | Volcaropod | Amonita // Pokémon Carapadure, type Roche et Sol, n° 247 du Pokédex.
{+Tarpaud@52,67} À qui est ce détail ? | Tarpaud | Têtarte | Lokhlass | Hypocéan | Lanturn // Pokémon Grenouille, type Eau, n° 186 du Pokédex.
{+Zarbi@34,20} À qui est ce détail ? | Zarbi | Mewtwo | Qulbutoké | Noeunoeuf | Natu // Pokémon Symbolique, type Psy, n° 201 du Pokédex.
{+Smogogo@39,62} À qui est ce détail ? | Smogogo | Smogo | Tadmorv | Dardargnan | Nidoran♂ // Pokémon Gaz Mortel, type Poison, n° 110 du Pokédex.
{+Électhor@46,46} À qui est ce détail ? | Électhor | Granivol | Artikodin | Cotovol | Natu // Pokémon Électrique, type Électrik et Vol, n° 145 du Pokédex.
{+Pikachu@27,44} À qui est ce détail ? | Pikachu | Raichu | Voltali | Pharamp | Magnéti // Pokémon Souris, type Électrik, n° 25 du Pokédex.
{+Roigada@44,46} À qui est ce détail ? | Roigada | Ramoloss | Kabuto | Aligatueur | Rémoraid // Pokémon Royal, type Eau et Psy, n° 199 du Pokédex.
{+Scorplane@49,52} À qui est ce détail ? | Scorplane | Axoloto | Cadoizo | Démanta | Hoothoot // Pokémon Scorpivol, type Sol et Vol, n° 207 du Pokédex.
{+Machopeur@30,44} À qui est ce détail ? | Machopeur | Mackogneur | Tygnon | Kapoera | Scarhino // Pokémon Colosse, type Combat, n° 67 du Pokédex.
{+Nidorina@47,70} À qui est ce détail ? | Nidorina | Nidoqueen | Florizarre | Abo | Nidoking // Pokémon Vénépic, type Poison, n° 30 du Pokédex.
{+Piafabec@62,48} À qui est ce détail ? | Piafabec | Rapasdepic | Toudoudou | Ptéra | Fouinette // Pokémon Minoiseau, type Normal et Vol, n° 21 du Pokédex.
{+Rhinoféros@36,47} À qui est ce détail ? | Rhinoféros | Rhinocorne | Scorplane | Ymphect | Axoloto // Pokémon Perceur, type Sol et Roche, n° 112 du Pokédex.
{+Pomdepik@48,36} À qui est ce détail ? | Pomdepik | Foretress | Scarabrute | Scarhino | Aéromite // Pokémon Ver Caché, type Insecte, n° 204 du Pokédex.
{+Méganium@52,68} À qui est ce détail ? | Méganium | Germignon | Rafflesia | Herbizarre | Saquedeneu // Pokémon Herbe, type Plante, n° 154 du Pokédex.
{+Excelangue@45,68} À qui est ce détail ? | Excelangue | Roucoups | Métamorph | Porygon2 | Insolourdo // Pokémon Lécheur, type Normal, n° 108 du Pokédex.
{+Porygon@42,36} À qui est ce détail ? | Porygon | Porygon2 | Roucoups | Toudoudou | Fouinar // Pokémon Virtuel, type Normal, n° 137 du Pokédex.
{+Voltorbe@65,59} À qui est ce détail ? | Voltorbe | Électrode | Voltali | Loupio | Élekid // Pokémon Balle, type Électrik, n° 100 du Pokédex.
{+Gravalanch@44,46} À qui est ce détail ? | Gravalanch | Grolem | Amonistar | Triopikeur | Axoloto // Pokémon Roche, type Roche et Sol, n° 75 du Pokédex.
{+Osselait@54,40} À qui est ce détail ? | Osselait | Ossatueur | Steelix | Axoloto | Cochignon // Pokémon Solitaire, type Sol, n° 104 du Pokédex.
{+Raikou@58,44} À qui est ce détail ? | Raikou | Voltali | Wattouat | Électhor | Loupio // Pokémon Foudre, type Électrik, n° 243 du Pokédex.
{+Girafarig@52,59} À qui est ce détail ? | Girafarig | Doduo | Mewtwo | Rapasdepic | Lugia // Pokémon Long-Cou, type Normal et Psy, n° 203 du Pokédex.
{+Paras@46,46} À qui est ce détail ? | Paras | Parasect | Mimigal | Noeunoeuf | Granivol // Pokémon Champignon, type Insecte et Plante, n° 46 du Pokédex.
{+Aquali@47,35} À qui est ce détail ? | Aquali | Évoli | Amonita | Hypotrempe | Krabby // Pokémon Bulleur, type Eau, n° 134 du Pokédex.
{+Kabuto@26,66} À qui est ce détail ? | Kabuto | Kabutops | Rhinoféros | Marill | Têtarte // Pokémon Carapace, type Roche et Eau, n° 140 du Pokédex.
{Coxyclaque} De quel type est Coxyclaque ? | Insecte et Vol | Normal et Fée | Normal et Vol | Eau et Poison | Insecte et Roche // Coxyclaque : Pokémon 5 Étoiles, type Insecte et Vol, n° 166 du Pokédex.
{Kapoera} De quel type est Kapoera ? | Combat | Spectre et Poison | Psy | Plante et Psy | Électrik et Acier // Kapoera : Pokémon Poirier, type Combat, n° 237 du Pokédex.
{Amonistar} De quel type est Amonistar ? | Roche et Eau | Électrik et Vol | Ténèbres et Feu | Psy et Fée | Acier et Sol // Amonistar : Pokémon Spirale, type Roche et Eau, n° 139 du Pokédex.
{Poissoroy} De quel type est Poissoroy ? | Eau | Électrik | Feu | Psy et Vol | Sol et Vol // Poissoroy : Pokémon Poisson, type Eau, n° 119 du Pokédex.
{Rhinocorne} De quel type est Rhinocorne ? | Sol et Roche | Plante et Psy | Roche et Eau | Plante et Vol | Roche et Ténèbres // Rhinocorne : Pokémon Piquant, type Sol et Roche, n° 111 du Pokédex.
{Boustiflor} De quel type est Boustiflor ? | Plante et Poison | Ténèbres et Vol | Sol | Psy et Vol | Sol et Roche // Boustiflor : Pokémon Carnivore, type Plante et Poison, n° 70 du Pokédex.
{Rattatac} De quel type est Rattatac ? | Normal | Eau et Glace | Poison | Glace et Psy | Glace et Vol // Rattatac : Pokémon Souris, type Normal, n° 20 du Pokédex.
{Octillery} De quel type est Octillery ? | Eau | Roche et Eau | Eau et Sol | Glace et Vol | Insecte et Combat // Octillery : Pokémon Jet, type Eau, n° 224 du Pokédex.
{Empiflor} De quel type est Empiflor ? | Plante et Poison | Poison | Ténèbres et Feu | Électrik et Vol | Dragon // Empiflor : Pokémon Carnivore, type Plante et Poison, n° 71 du Pokédex.
{Loupio} De quel type est Loupio ? | Eau et Électrik | Normal | Combat | Plante | Ténèbres et Glace // Loupio : Pokémon Poisson, type Eau et Électrik, n° 170 du Pokédex.
{Yanma} De quel type est Yanma ? | Insecte et Vol | Acier et Vol | Électrik et Vol | Glace et Vol | Sol et Roche // Yanma : Pokémon Translaile, type Insecte et Vol, n° 193 du Pokédex.
{Parasect} De quel type est Parasect ? | Insecte et Plante | Dragon et Vol | Eau et Psy | Eau et Vol | Acier et Vol // Parasect : Pokémon Champignon, type Insecte et Plante, n° 47 du Pokédex.
{Capumain} De quel type est Capumain ? | Normal | Combat | Dragon et Vol | Poison et Vol | Insecte et Acier // Capumain : Pokémon Longqueue, type Normal, n° 190 du Pokédex.
{Tentacool} De quel type est Tentacool ? | Eau et Poison | Insecte et Plante | Plante | Eau et Vol | Normal // Tentacool : Pokémon Mollusque, type Eau et Poison, n° 72 du Pokédex.
{Amonita} De quel type est Amonita ? | Roche et Eau | Eau et Électrik | Eau et Glace | Plante et Psy | Poison et Vol // Amonita : Pokémon Spirale, type Roche et Eau, n° 138 du Pokédex.
{Caratroc} De quel type est Caratroc ? | Insecte et Roche | Feu et Vol | Eau et Dragon | Fée | Insecte et Poison // Caratroc : Pokémon Pourri, type Insecte et Roche, n° 213 du Pokédex.
{Doduo} De quel type est Doduo ? | Normal et Vol | Sol | Psy et Vol | Glace et Sol | Eau et Vol // Doduo : Pokémon Duoiseau, type Normal et Vol, n° 84 du Pokédex.
{Coxy} De quel type est Coxy ? | Insecte et Vol | Plante et Psy | Roche et Ténèbres | Sol et Vol | Fée et Vol // Coxy : Pokémon 5 Étoiles, type Insecte et Vol, n° 165 du Pokédex.
{Girafarig} De quel type est Girafarig ? | Normal et Psy | Psy et Vol | Sol | Eau et Dragon | Insecte et Plante // Girafarig : Pokémon Long-Cou, type Normal et Psy, n° 203 du Pokédex.
{Kokiyas} De quel type est Kokiyas ? | Eau | Roche et Vol | Spectre et Poison | Spectre | Sol et Vol // Kokiyas : Pokémon Bivalve, type Eau, n° 90 du Pokédex.
{Piafabec} De quel type est Piafabec ? | Normal et Vol | Acier et Sol | Ténèbres et Vol | Dragon | Insecte et Poison // Piafabec : Pokémon Minoiseau, type Normal et Vol, n° 21 du Pokédex.
{Zarbi} De quel type est Zarbi ? | Psy | Eau et Poison | Insecte et Poison | Dragon et Vol | Poison et Vol // Zarbi : Pokémon Symbolique, type Psy, n° 201 du Pokédex.
{Chrysacier} De quel type est Chrysacier ? | Insecte | Glace et Vol | Eau et Dragon | Plante | Eau et Électrik // Chrysacier : Pokémon Cocon, type Insecte, n° 11 du Pokédex.
{Magnéton} De quel type est Magnéton ? | Électrik et Acier | Insecte et Plante | Ténèbres | Roche et Ténèbres | Psy et Plante // Magnéton : Pokémon Magnétique, type Électrik et Acier, n° 82 du Pokédex.
{Hypnomade} De quel type est Hypnomade ? | Psy | Eau | Glace et Psy | Plante et Vol | Fée et Vol // Hypnomade : Pokémon Hypnose, type Psy, n° 97 du Pokédex.
{Migalos} De quel type est Migalos ? | Insecte et Poison | Sol | Normal et Psy | Combat | Plante et Psy // Migalos : Pokémon Long-Patte, type Insecte et Poison, n° 168 du Pokédex.
{Rafflesia} De quel type est Rafflesia ? | Plante et Poison | Sol et Roche | Insecte et Vol | Eau et Sol | Roche // Rafflesia : Pokémon Fleur, type Plante et Poison, n° 45 du Pokédex.
{Aéromite} De quel type est Aéromite ? | Insecte et Poison | Normal | Ténèbres et Vol | Eau et Poison | Spectre // Aéromite : Pokémon Papipoison, type Insecte et Poison, n° 49 du Pokédex.
{Tarpaud} De quel type est Tarpaud ? | Eau | Psy et Vol | Sol et Vol | Eau et Dragon | Eau et Combat // Tarpaud : Pokémon Grenouille, type Eau, n° 186 du Pokédex.
{Airmure} De quel type est Airmure ? | Acier et Vol | Psy et Fée | Feu et Vol | Eau et Sol | Sol et Vol // Airmure : Pokémon Armoiseau, type Acier et Vol, n° 227 du Pokédex.
{Nosferalto} De quel type est Nosferalto ? | Poison et Vol | Acier et Sol | Roche | Glace et Psy | Eau // Nosferalto : Pokémon Chovsouris, type Poison et Vol, n° 42 du Pokédex.
{Scorplane} De quel type est Scorplane ? | Sol et Vol | Eau et Combat | Glace et Vol | Insecte et Plante | Plante // Scorplane : Pokémon Scorpivol, type Sol et Vol, n° 207 du Pokédex.
{Mimigal} De quel type est Mimigal ? | Insecte et Poison | Poison et Sol | Eau et Vol | Roche et Sol | Eau et Fée // Mimigal : Pokémon Crache Fil, type Insecte et Poison, n° 167 du Pokédex.
{Nidorino} De quel type est Nidorino ? | Poison | Électrik et Acier | Eau et Fée | Électrik | Ténèbres et Vol // Nidorino : Pokémon Vénépic, type Poison, n° 33 du Pokédex.
{Phanpy} De quel type est Phanpy ? | Sol | Eau et Vol | Ténèbres et Glace | Sol et Vol | Psy et Vol // Phanpy : Pokémon Long-Nez, type Sol, n° 231 du Pokédex.
== a00 1
{Arcko} Quel est ce Pokémon ? | Arcko | Jungko | Chaffreux | Arceus | Chimpenfeu // Pokémon Bois Gecko, type Plante, n° 252 du Pokédex.
{Massko} Quel est ce Pokémon ? | Massko | Roserade | Pijako | Heatran | Poussifeu // Pokémon Bois Gecko, type Plante, n° 253 du Pokédex.
{Jungko} Quel est ce Pokémon ? | Jungko | Élekable | Goélise | Regigigas | Mangriff // Pokémon Forêt, type Plante, n° 254 du Pokédex.
{Poussifeu} Quel est ce Pokémon ? | Poussifeu | Créfadet | Chimpenfeu | Momartik | Lixy // Pokémon Poussin, type Feu, n° 255 du Pokédex.
{Galifeu} Quel est ce Pokémon ? | Galifeu | Ludicolo | Momartik | Drattak | Magnézone // Pokémon Poulet, type Feu et Combat, n° 256 du Pokédex.
{Braségali} Quel est ce Pokémon ? | Braségali | Groudon | Galifeu | Chartor | Oniglali // Pokémon Ardent, type Feu et Combat, n° 257 du Pokédex.
{Gobou} Quel est ce Pokémon ? | Gobou | Laporeille | Vortente | Tiplouf | Regirock // Pokémon Poissonboue, type Eau, n° 258 du Pokédex.
{Flobio} Quel est ce Pokémon ? | Flobio | Posipi | Sancoki | Chapignon | Palkia // Pokémon Poissonboue, type Eau et Sol, n° 259 du Pokédex.
{Laggron} Quel est ce Pokémon ? | Laggron | Palkia | Créfadet | Altaria | Tiplouf // Pokémon Poissonboue, type Eau et Sol, n° 260 du Pokédex.
{Medhyèna} Quel est ce Pokémon ? | Medhyèna | Blizzaroi | Baudrive | Apireine | Chartor // Pokémon Morsure, type Ténèbres, n° 261 du Pokédex.
{Zigzaton} Quel est ce Pokémon ? | Zigzaton | Rhinastoc | Posipi | Magnézone | Laporeille // Pokémon Petit Raton, type Normal, n° 263 du Pokédex.
{Nénupiot} Quel est ce Pokémon ? | Nénupiot | Chimpenfeu | Luxray | Giratina | Sancoki // Pokémon Aquaplante, type Eau et Plante, n° 270 du Pokédex.
{Ludicolo} Quel est ce Pokémon ? | Ludicolo | Charmina | Medhyèna | Giratina | Hippodocus // Pokémon Insouciant, type Eau et Plante, n° 272 du Pokédex.
{Nirondelle} Quel est ce Pokémon ? | Nirondelle | Noctunoir | Regice | Givrali | Kyogre // Pokémon Minirondel, type Normal et Vol, n° 276 du Pokédex.
{Goélise} Quel est ce Pokémon ? | Goélise | Pachirisu | Mangriff | Noctunoir | Étourmi // Pokémon Mouette, type Eau et Vol, n° 278 du Pokédex.
{Tarsal} Quel est ce Pokémon ? | Tarsal | Mustébouée | Chuchmur | Branette | Cradopaud // Pokémon Sentiment, type Psy et Fée, n° 280 du Pokédex.
{Kirlia} Quel est ce Pokémon ? | Kirlia | Boskara | Arceus | Séléroc | Chapignon // Pokémon Émotion, type Psy et Fée, n° 281 du Pokédex.
{Gardevoir} Quel est ce Pokémon ? | Gardevoir | Écrapince | Giratina | Phyllali | Riolu // Pokémon Étreinte, type Psy et Fée, n° 282 du Pokédex.
{Chapignon} Quel est ce Pokémon ? | Chapignon | Barpau | Braségali | Carchacrok | Phione // Pokémon Champignon, type Plante et Combat, n° 286 du Pokédex.
{Ninjask} Quel est ce Pokémon ? | Ninjask | Givrali | Nénupiot | Négapi | Palkia // Pokémon Ninja, type Insecte et Vol, n° 291 du Pokédex.
{Munja} Quel est ce Pokémon ? | Munja | Braségali | Ouisticram | Lockpin | Rayquaza // Pokémon Exuvie, type Insecte et Spectre, n° 292 du Pokédex.
{Chuchmur} Quel est ce Pokémon ? | Chuchmur | Créfadet | Manzaï | Noctunoir | Rayquaza // Pokémon Chuchoteur, type Normal, n° 293 du Pokédex.
{Brouhabam} Quel est ce Pokémon ? | Brouhabam | Goélise | Latios | Nirondelle | Motisma // Pokémon Bruit Sourd, type Normal, n° 295 du Pokédex.
{Skitty} Quel est ce Pokémon ? | Skitty | Terhal | Palkia | Lixy | Gobou // Pokémon Chaton, type Normal, n° 300 du Pokédex.
{Ténéfix} Quel est ce Pokémon ? | Ténéfix | Griknot | Altaria | Shaymin | Gallame // Pokémon Obscurité, type Ténèbres et Spectre, n° 302 du Pokédex.
{Mysdibule} Quel est ce Pokémon ? | Mysdibule | Hippodocus | Spiritomb | Manaphy | Latias // Pokémon Trompeur, type Acier et Fée, n° 303 du Pokédex.
{Galekid} Quel est ce Pokémon ? | Galekid | Regigigas | Corboss | Rosélia | Torterra // Pokémon Armurfer, type Acier et Roche, n° 304 du Pokédex.
{Galeking} Quel est ce Pokémon ? | Galeking | Écrapince | Tropius | Togekiss | Ceribou // Pokémon Armurfer, type Acier et Roche, n° 306 du Pokédex.
{Charmina} Quel est ce Pokémon ? | Charmina | Noctunoir | Charkos | Altaria | Scorvol // Pokémon Méditation, type Combat et Psy, n° 308 du Pokédex.
{Posipi} Quel est ce Pokémon ? | Posipi | Séléroc | Keunotor | Massko | Boskara // Pokémon Acclameur, type Électrik, n° 311 du Pokédex.
{Négapi} Quel est ce Pokémon ? | Négapi | Braségali | Baudrive | Chuchmur | Pijako // Pokémon Acclameur, type Électrik, n° 312 du Pokédex.
{Rosélia} Quel est ce Pokémon ? | Rosélia | Branette | Baudrive | Kaorine | Solaroc // Pokémon Épine, type Plante et Poison, n° 315 du Pokédex.
{Carvanha} Quel est ce Pokémon ? | Carvanha | Altaria | Hippodocus | Arceus | Noctunoir // Pokémon Féroce, type Eau et Ténèbres, n° 318 du Pokédex.
{Sharpedo} Quel est ce Pokémon ? | Sharpedo | Registeel | Kyogre | Pachirisu | Ninjask // Pokémon Brutal, type Eau et Ténèbres, n° 319 du Pokédex.
{Wailmer} Quel est ce Pokémon ? | Wailmer | Kyogre | Latias | Manzaï | Tortipouss // Pokémon Baleinboule, type Eau, n° 320 du Pokédex.
{Wailord} Quel est ce Pokémon ? | Wailord | Mysdibule | Roserade | Blizzaroi | Morphéo // Pokémon Cachabouée, type Eau, n° 321 du Pokédex.
{Chartor} Quel est ce Pokémon ? | Chartor | Kecleon | Skitty | Noctunoir | Spiritomb // Pokémon Charbon, type Feu, n° 324 du Pokédex.
{Spinda} Quel est ce Pokémon ? | Spinda | Phione | Noctunoir | Mangriff | Chimpenfeu // Pokémon Panda Tache, type Normal, n° 327 du Pokédex.
{Libégon} Quel est ce Pokémon ? | Libégon | Élekable | Sancoki | Lockpin | Pachirisu // Pokémon Mystique, type Sol et Dragon, n° 330 du Pokédex.
{Altaria} Quel est ce Pokémon ? | Altaria | Lucario | Lockpin | Simiabraz | Nénupiot // Pokémon Virevolteur, type Dragon et Vol, n° 334 du Pokédex.
{Mangriff} Quel est ce Pokémon ? | Mangriff | Branette | Morphéo | Dimoret | Goélise // Pokémon Chat Furet, type Normal, n° 335 du Pokédex.
{Séviper} Quel est ce Pokémon ? | Séviper | Okéoké | Registeel | Regigigas | Darkrai // Pokémon Serpacroc, type Poison, n° 336 du Pokédex.
{Séléroc} Quel est ce Pokémon ? | Séléroc | Cresselia | Medhyèna | Charmina | Séviper // Pokémon Météorite, type Roche et Psy, n° 337 du Pokédex.
{Solaroc} Quel est ce Pokémon ? | Solaroc | Regirock | Kecleon | Galifeu | Gallame // Pokémon Météorite, type Roche et Psy, n° 338 du Pokédex.
{Écrapince} Quel est ce Pokémon ? | Écrapince | Arceus | Arcko | Okéoké | Braségali // Pokémon Brute, type Eau, n° 341 du Pokédex.
{Kaorine} Quel est ce Pokémon ? | Kaorine | Munja | Spiritomb | Lixy | Absol // Pokémon Poupargile, type Sol et Psy, n° 344 du Pokédex.
{Barpau} Quel est ce Pokémon ? | Barpau | Jungko | Ténéfix | Ouisticram | Groudon // Pokémon Poisson, type Eau, n° 349 du Pokédex.
{Milobellus} Quel est ce Pokémon ? | Milobellus | Branette | Flobio | Libégon | Nirondelle // Pokémon Tendre, type Eau, n° 350 du Pokédex.
{Morphéo} Quel est ce Pokémon ? | Morphéo | Phione | Laporeille | Dimoret | Sancoki // Pokémon Climat, type Normal, n° 351 du Pokédex.
{Kecleon} Quel est ce Pokémon ? | Kecleon | Galekid | Galeking | Porygon-Z | Étourmi // Pokémon Multicolor, type Normal, n° 352 du Pokédex.
{Branette} Quel est ce Pokémon ? | Branette | Galekid | Zigzaton | Charmina | Oniglali // Pokémon Marionnette, type Spectre, n° 354 du Pokédex.
{Tropius} Quel est ce Pokémon ? | Tropius | Palkia | Heatran | Apireine | Dimoret // Pokémon Fruit, type Plante et Vol, n° 357 du Pokédex.
{Absol} Quel est ce Pokémon ? | Absol | Regice | Ouisticram | Porygon-Z | Motisma // Pokémon Désastre, type Ténèbres, n° 359 du Pokédex.
{Okéoké} Quel est ce Pokémon ? | Okéoké | Gobou | Baudrive | Prinplouf | Manzaï // Pokémon Ravi, type Psy, n° 360 du Pokédex.
{Oniglali} Quel est ce Pokémon ? | Oniglali | Nirondelle | Galekid | Heatran | Galifeu // Pokémon Face, type Glace, n° 362 du Pokédex.
{Kaimorse} Quel est ce Pokémon ? | Kaimorse | Lucario | Milobellus | Griknot | Barpau // Pokémon Brise Glace, type Glace et Eau, n° 365 du Pokédex.
{Draby} Quel est ce Pokémon ? | Draby | Drattak | Groudon | Écrapince | Corboss // Pokémon Tête de Roc, type Dragon, n° 371 du Pokédex.
{Drackhaus} Quel est ce Pokémon ? | Drackhaus | Darkrai | Hippodocus | Ténéfix | Heatran // Pokémon Endurant, type Dragon, n° 372 du Pokédex.
{Drattak} Quel est ce Pokémon ? | Drattak | Branette | Créhelf | Spinda | Carvanha // Pokémon Dragon, type Dragon et Vol, n° 373 du Pokédex.
{Terhal} Quel est ce Pokémon ? | Terhal | Tiplouf | Togekiss | Medhyèna | Givrali // Pokémon Boulefer, type Acier et Psy, n° 374 du Pokédex.
{Métalosse} Quel est ce Pokémon ? | Métalosse | Dialga | Wailord | Libégon | Ninjask // Pokémon Pattefer, type Acier et Psy, n° 376 du Pokédex.
{Regirock} Quel est ce Pokémon ? | Regirock | Galekid | Deoxys | Milobellus | Kyogre // Pokémon Pic Rocheux, type Roche, n° 377 du Pokédex.
{Regice} Quel est ce Pokémon ? | Regice | Munja | Chaffreux | Boskara | Posipi // Pokémon Iceberg, type Glace, n° 378 du Pokédex.
{Registeel} Quel est ce Pokémon ? | Registeel | Tiplouf | Okéoké | Branette | Négapi // Pokémon Fer, type Acier, n° 379 du Pokédex.
{Latias} Quel est ce Pokémon ? | Latias | Ninjask | Ptiravi | Étourmi | Élekable // Pokémon Éon, type Dragon et Psy, n° 380 du Pokédex.
{Latios} Quel est ce Pokémon ? | Latios | Spinda | Rhinastoc | Brouhabam | Zigzaton // Pokémon Éon, type Dragon et Psy, n° 381 du Pokédex.
{Kyogre} Quel est ce Pokémon ? | Kyogre | Carchacrok | Noctunoir | Tiplouf | Altaria // Pokémon Bassinmarin, type Eau, n° 382 du Pokédex.
{Groudon} Quel est ce Pokémon ? | Groudon | Ténéfix | Dimoret | Spiritomb | Galeking // Pokémon Continent, type Sol, n° 383 du Pokédex.
{Rayquaza} Quel est ce Pokémon ? | Rayquaza | Baudrive | Momartik | Deoxys | Torterra // Pokémon Cieux, type Dragon et Vol, n° 384 du Pokédex.
{Jirachi} Quel est ce Pokémon ? | Jirachi | Rhinastoc | Milobellus | Galeking | Noctunoir // Pokémon Souhait, type Acier et Psy, n° 385 du Pokédex.
{Deoxys} Quel est ce Pokémon ? | Deoxys | Massko | Spiritomb | Maganon | Chaffreux // Pokémon ADN, type Psy, n° 386 du Pokédex.
{Tortipouss} Quel est ce Pokémon ? | Tortipouss | Arceus | Chimpenfeu | Momartik | Tarsal // Pokémon Minifeuille, type Plante, n° 387 du Pokédex.
{Boskara} Quel est ce Pokémon ? | Boskara | Lucario | Groudon | Absol | Motisma // Pokémon Bosquet, type Plante, n° 388 du Pokédex.
{Torterra} Quel est ce Pokémon ? | Torterra | Créhelf | Groudon | Altaria | Latias // Pokémon Continent, type Plante et Sol, n° 389 du Pokédex.
{Ouisticram} Quel est ce Pokémon ? | Ouisticram | Heatran | Gallame | Barpau | Noctunoir // Pokémon Chimpanzé, type Feu, n° 390 du Pokédex.
{Chimpenfeu} Quel est ce Pokémon ? | Chimpenfeu | Lixy | Sharpedo | Négapi | Terhal // Pokémon Garnement, type Feu et Combat, n° 391 du Pokédex.
{Simiabraz} Quel est ce Pokémon ? | Simiabraz | Scorvol | Chartor | Magnézone | Lixy // Pokémon Flamme, type Feu et Combat, n° 392 du Pokédex.
{Tiplouf} Quel est ce Pokémon ? | Tiplouf | Étouraptor | Baudrive | Branette | Dialga // Pokémon Pingouin, type Eau, n° 393 du Pokédex.
{Prinplouf} Quel est ce Pokémon ? | Prinplouf | Massko | Ténéfix | Posipi | Apitrini // Pokémon Pingouin, type Eau, n° 394 du Pokédex.
{Pingoléon} Quel est ce Pokémon ? | Pingoléon | Chartor | Regigigas | Vortente | Dialga // Pokémon Empereur, type Eau et Acier, n° 395 du Pokédex.
{Étourmi} Quel est ce Pokémon ? | Étourmi | Ludicolo | Keunotor | Riolu | Dialga // Pokémon Étourneau, type Normal et Vol, n° 396 du Pokédex.
{Étouraptor} Quel est ce Pokémon ? | Étouraptor | Créhelf | Chaffreux | Négapi | Giratina // Pokémon Rapace, type Normal et Vol, n° 398 du Pokédex.
{Keunotor} Quel est ce Pokémon ? | Keunotor | Corboss | Bastiodon | Porygon-Z | Kaimorse // Pokémon Souridodue, type Normal, n° 399 du Pokédex.
{Lixy} Quel est ce Pokémon ? | Lixy | Ptiravi | Roserade | Deoxys | Gardevoir // Pokémon Flash, type Électrik, n° 403 du Pokédex.
{Luxray} Quel est ce Pokémon ? | Luxray | Simiabraz | Dimoret | Tortipouss | Lixy // Pokémon Brillœil, type Électrik, n° 405 du Pokédex.
{Roserade} Quel est ce Pokémon ? | Roserade | Tarsal | Créfadet | Deoxys | Baudrive // Pokémon Bouquet, type Plante et Poison, n° 407 du Pokédex.
{Charkos} Quel est ce Pokémon ? | Charkos | Baudrive | Barpau | Rosélia | Cresselia // Pokémon Coud'Boule, type Roche, n° 409 du Pokédex.
{Bastiodon} Quel est ce Pokémon ? | Bastiodon | Créfadet | Griknot | Écrapince | Séviper // Pokémon Bouclier, type Roche et Acier, n° 411 du Pokédex.
{Apitrini} Quel est ce Pokémon ? | Apitrini | Séviper | Chapignon | Chimpenfeu | Dimoret // Pokémon Miniabeille, type Insecte et Vol, n° 415 du Pokédex.
{Apireine} Quel est ce Pokémon ? | Apireine | Kaorine | Barpau | Togekiss | Maganon // Pokémon Ruche, type Insecte et Vol, n° 416 du Pokédex.
{Pachirisu} Quel est ce Pokémon ? | Pachirisu | Kecleon | Blizzi | Phione | Goinfrex // Pokémon Écurélec, type Électrik, n° 417 du Pokédex.
{Mustébouée} Quel est ce Pokémon ? | Mustébouée | Cradopaud | Ninjask | Métalosse | Shaymin // Pokémon Aquabelette, type Eau, n° 418 du Pokédex.
{Ceribou} Quel est ce Pokémon ? | Ceribou | Altaria | Wailord | Arcko | Ludicolo // Pokémon Cerise, type Plante, n° 420 du Pokédex.
{Sancoki} Quel est ce Pokémon ? | Sancoki | Chartor | Laporeille | Bastiodon | Métalosse // Pokémon Aqualimace, type Eau, n° 422 du Pokédex.
{Baudrive} Quel est ce Pokémon ? | Baudrive | Giratina | Wailmer | Négapi | Luxray // Pokémon Bouboule, type Spectre et Vol, n° 425 du Pokédex.
{Laporeille} Quel est ce Pokémon ? | Laporeille | Lucario | Luxray | Togekiss | Motisma // Pokémon Lapin, type Normal, n° 427 du Pokédex.
{Lockpin} Quel est ce Pokémon ? | Lockpin | Carvanha | Chapignon | Gallame | Ceribou // Pokémon Lapin, type Normal, n° 428 du Pokédex.
{Corboss} Quel est ce Pokémon ? | Corboss | Absol | Brouhabam | Heatran | Ouisticram // Pokémon Big Boss, type Ténèbres et Vol, n° 430 du Pokédex.
{Chaffreux} Quel est ce Pokémon ? | Chaffreux | Pingoléon | Lixy | Riolu | Arcko // Pokémon Chatigre, type Normal, n° 432 du Pokédex.
{Manzaï} Quel est ce Pokémon ? | Manzaï | Cresselia | Munja | Zigzaton | Gardevoir // Pokémon Bonsaï, type Roche, n° 438 du Pokédex.
{Mime Jr.} Quel est ce Pokémon ? | Mime Jr. | Laporeille | Carvanha | Sharpedo | Étourmi // Pokémon Mime, type Psy et Fée, n° 439 du Pokédex.
{Ptiravi} Quel est ce Pokémon ? | Ptiravi | Branette | Nénupiot | Munja | Galeking // Pokémon Maisonjouet, type Normal, n° 440 du Pokédex.
{Pijako} Quel est ce Pokémon ? | Pijako | Gardevoir | Drattak | Latias | Chartor // Pokémon Note Musique, type Normal et Vol, n° 441 du Pokédex.
{Spiritomb} Quel est ce Pokémon ? | Spiritomb | Rayquaza | Brouhabam | Nirondelle | Lockpin // Pokémon Interdit, type Spectre et Ténèbres, n° 442 du Pokédex.
{Griknot} Quel est ce Pokémon ? | Griknot | Corboss | Kyogre | Keunotor | Élekable // Pokémon Terrequin, type Dragon et Sol, n° 443 du Pokédex.
{Carchacrok} Quel est ce Pokémon ? | Carchacrok | Givrali | Kirlia | Laporeille | Mime Jr. // Pokémon Supersonic, type Dragon et Sol, n° 445 du Pokédex.
{Goinfrex} Quel est ce Pokémon ? | Goinfrex | Libégon | Motisma | Tropius | Ceribou // Pokémon Goinfre, type Normal, n° 446 du Pokédex.
{Riolu} Quel est ce Pokémon ? | Riolu | Apitrini | Simiabraz | Skitty | Mustébouée // Pokémon Émanation, type Combat, n° 447 du Pokédex.
{Lucario} Quel est ce Pokémon ? | Lucario | Kyogre | Wailord | Bastiodon | Laporeille // Pokémon Aura, type Combat et Acier, n° 448 du Pokédex.
{Hippodocus} Quel est ce Pokémon ? | Hippodocus | Griknot | Kaorine | Oniglali | Regirock // Pokémon Poids Lourd, type Sol, n° 450 du Pokédex.
{Cradopaud} Quel est ce Pokémon ? | Cradopaud | Scorvol | Regirock | Dimoret | Okéoké // Pokémon Toxique, type Poison et Combat, n° 453 du Pokédex.
{Vortente} Quel est ce Pokémon ? | Vortente | Griknot | Tropius | Okéoké | Riolu // Pokémon Chopinsecte, type Plante, n° 455 du Pokédex.
{Blizzi} Quel est ce Pokémon ? | Blizzi | Poussifeu | Gobou | Massko | Drattak // Pokémon Arbregelé, type Plante et Glace, n° 459 du Pokédex.
{Blizzaroi} Quel est ce Pokémon ? | Blizzaroi | Morphéo | Dialga | Galifeu | Gallame // Pokémon Arbregelé, type Plante et Glace, n° 460 du Pokédex.
{Dimoret} Quel est ce Pokémon ? | Dimoret | Créfadet | Noctunoir | Skitty | Créhelf // Pokémon Grifacérée, type Ténèbres et Glace, n° 461 du Pokédex.
{Magnézone} Quel est ce Pokémon ? | Magnézone | Apireine | Mime Jr. | Chapignon | Kyogre // Pokémon Aimant, type Électrik et Acier, n° 462 du Pokédex.
{Rhinastoc} Quel est ce Pokémon ? | Rhinastoc | Jirachi | Chimpenfeu | Darkrai | Wailord // Pokémon Perceur, type Sol et Roche, n° 464 du Pokédex.
{Élekable} Quel est ce Pokémon ? | Élekable | Griknot | Spinda | Chuchmur | Zigzaton // Pokémon Foudrélec, type Électrik, n° 466 du Pokédex.
{Maganon} Quel est ce Pokémon ? | Maganon | Giratina | Chimpenfeu | Roserade | Prinplouf // Pokémon Explosion, type Feu, n° 467 du Pokédex.
{Togekiss} Quel est ce Pokémon ? | Togekiss | Cresselia | Poussifeu | Simiabraz | Mangriff // Pokémon Célébration, type Fée et Vol, n° 468 du Pokédex.
{Phyllali} Quel est ce Pokémon ? | Phyllali | Bastiodon | Cresselia | Solaroc | Oniglali // Pokémon Verdoyant, type Plante, n° 470 du Pokédex.
{Givrali} Quel est ce Pokémon ? | Givrali | Ceribou | Mustébouée | Créhelf | Brouhabam // Pokémon Poudreuse, type Glace, n° 471 du Pokédex.
{Scorvol} Quel est ce Pokémon ? | Scorvol | Rosélia | Élekable | Manaphy | Mime Jr. // Pokémon Scorpicroc, type Sol et Vol, n° 472 du Pokédex.
{Porygon-Z} Quel est ce Pokémon ? | Porygon-Z | Sharpedo | Braségali | Kaimorse | Goélise // Pokémon Virtuel, type Normal, n° 474 du Pokédex.
{Gallame} Quel est ce Pokémon ? | Gallame | Noctunoir | Rayquaza | Manzaï | Givrali // Pokémon Lame, type Psy et Combat, n° 475 du Pokédex.
{Noctunoir} Quel est ce Pokémon ? | Noctunoir | Ludicolo | Griknot | Mustébouée | Massko // Pokémon Mainpince, type Spectre, n° 477 du Pokédex.
{Momartik} Quel est ce Pokémon ? | Momartik | Skitty | Torterra | Luxray | Rayquaza // Pokémon Enneigement, type Glace et Spectre, n° 478 du Pokédex.
{Motisma} Quel est ce Pokémon ? | Motisma | Givrali | Chartor | Posipi | Solaroc // Pokémon Plasma, type Électrik et Spectre, n° 479 du Pokédex.
{Créhelf} Quel est ce Pokémon ? | Créhelf | Nénupiot | Brouhabam | Jungko | Cresselia // Pokémon Savoir, type Psy, n° 480 du Pokédex.
{Créfollet} Quel est ce Pokémon ? | Créfollet | Ténéfix | Simiabraz | Jirachi | Élekable // Pokémon Émotion, type Psy, n° 481 du Pokédex.
{Créfadet} Quel est ce Pokémon ? | Créfadet | Mime Jr. | Regigigas | Charmina | Altaria // Pokémon Volonté, type Psy, n° 482 du Pokédex.
{Dialga} Quel est ce Pokémon ? | Dialga | Tropius | Riolu | Skitty | Goélise // Pokémon Temps, type Acier et Dragon, n° 483 du Pokédex.
{Palkia} Quel est ce Pokémon ? | Palkia | Barpau | Pingoléon | Luxray | Skitty // Pokémon Espace, type Eau et Dragon, n° 484 du Pokédex.
{Heatran} Quel est ce Pokémon ? | Heatran | Shaymin | Négapi | Sharpedo | Tropius // Pokémon Caldeira, type Feu et Acier, n° 485 du Pokédex.
{Regigigas} Quel est ce Pokémon ? | Regigigas | Pijako | Groudon | Tortipouss | Charmina // Pokémon Prodigieux, type Normal, n° 486 du Pokédex.
{Giratina} Quel est ce Pokémon ? | Giratina | Pingoléon | Altaria | Scorvol | Solaroc // Pokémon Renégat, type Spectre et Dragon, n° 487 du Pokédex.
{Cresselia} Quel est ce Pokémon ? | Cresselia | Flobio | Posipi | Simiabraz | Étouraptor // Pokémon Lunaire, type Psy, n° 488 du Pokédex.
{Phione} Quel est ce Pokémon ? | Phione | Drackhaus | Cresselia | Nirondelle | Ptiravi // Pokémon Dérivenmer, type Eau, n° 489 du Pokédex.
{Manaphy} Quel est ce Pokémon ? | Manaphy | Tropius | Okéoké | Créhelf | Élekable // Pokémon Voyagenmer, type Eau, n° 490 du Pokédex.
{Darkrai} Quel est ce Pokémon ? | Darkrai | Draby | Goinfrex | Milobellus | Hippodocus // Pokémon Noirtotal, type Ténèbres, n° 491 du Pokédex.
{Shaymin} Quel est ce Pokémon ? | Shaymin | Libégon | Cradopaud | Noctunoir | Branette // Pokémon Gratitude, type Plante, n° 492 du Pokédex.
{Arceus} Quel est ce Pokémon ? | Arceus | Vortente | Nirondelle | Lucario | Prinplouf // Pokémon Alpha, type Normal, n° 493 du Pokédex.
Lequel est Créfadet ? | {Créfadet} | {Motisma} | {Spiritomb} | {Lixy} | {Chartor} // Pokémon Volonté, type Psy, n° 482 du Pokédex.
Lequel est Mustébouée ? | {Mustébouée} | {Corboss} | {Goélise} | {Luxray} | {Draby} // Pokémon Aquabelette, type Eau, n° 418 du Pokédex.
Lequel est Chaffreux ? | {Chaffreux} | {Boskara} | {Cradopaud} | {Latias} | {Manzaï} // Pokémon Chatigre, type Normal, n° 432 du Pokédex.
Lequel est Ouisticram ? | {Ouisticram} | {Créfadet} | {Barpau} | {Munja} | {Tortipouss} // Pokémon Chimpanzé, type Feu, n° 390 du Pokédex.
Lequel est Phione ? | {Phione} | {Posipi} | {Chimpenfeu} | {Magnézone} | {Chapignon} // Pokémon Dérivenmer, type Eau, n° 489 du Pokédex.
Lequel est Carchacrok ? | {Carchacrok} | {Galeking} | {Kecleon} | {Palkia} | {Keunotor} // Pokémon Supersonic, type Dragon et Sol, n° 445 du Pokédex.
Lequel est Lucario ? | {Lucario} | {Luxray} | {Boskara} | {Goinfrex} | {Laporeille} // Pokémon Aura, type Combat et Acier, n° 448 du Pokédex.
Lequel est Rayquaza ? | {Rayquaza} | {Poussifeu} | {Latios} | {Chuchmur} | {Phyllali} // Pokémon Cieux, type Dragon et Vol, n° 384 du Pokédex.
Lequel est Simiabraz ? | {Simiabraz} | {Prinplouf} | {Séviper} | {Mustébouée} | {Magnézone} // Pokémon Flamme, type Feu et Combat, n° 392 du Pokédex.
Lequel est Absol ? | {Absol} | {Boskara} | {Milobellus} | {Zigzaton} | {Simiabraz} // Pokémon Désastre, type Ténèbres, n° 359 du Pokédex.
Lequel est Givrali ? | {Givrali} | {Medhyèna} | {Blizzaroi} | {Regirock} | {Métalosse} // Pokémon Poudreuse, type Glace, n° 471 du Pokédex.
Lequel est Drackhaus ? | {Drackhaus} | {Roserade} | {Kecleon} | {Giratina} | {Galekid} // Pokémon Endurant, type Dragon, n° 372 du Pokédex.
Lequel est Kaorine ? | {Kaorine} | {Ninjask} | {Kecleon} | {Regice} | {Spinda} // Pokémon Poupargile, type Sol et Psy, n° 344 du Pokédex.
Lequel est Brouhabam ? | {Brouhabam} | {Jungko} | {Boskara} | {Tortipouss} | {Charmina} // Pokémon Bruit Sourd, type Normal, n° 295 du Pokédex.
Lequel est Vortente ? | {Vortente} | {Groudon} | {Ludicolo} | {Baudrive} | {Massko} // Pokémon Chopinsecte, type Plante, n° 455 du Pokédex.
Lequel est Groudon ? | {Groudon} | {Wailmer} | {Tortipouss} | {Jirachi} | {Latios} // Pokémon Continent, type Sol, n° 383 du Pokédex.
Lequel est Griknot ? | {Griknot} | {Écrapince} | {Nénupiot} | {Munja} | {Roserade} // Pokémon Terrequin, type Dragon et Sol, n° 443 du Pokédex.
Lequel est Maganon ? | {Maganon} | {Ténéfix} | {Lucario} | {Élekable} | {Regirock} // Pokémon Explosion, type Feu, n° 467 du Pokédex.
Lequel est Nirondelle ? | {Nirondelle} | {Laporeille} | {Simiabraz} | {Ouisticram} | {Riolu} // Pokémon Minirondel, type Normal et Vol, n° 276 du Pokédex.
Lequel est Lixy ? | {Lixy} | {Givrali} | {Jungko} | {Mysdibule} | {Lockpin} // Pokémon Flash, type Électrik, n° 403 du Pokédex.
Lequel est Apitrini ? | {Apitrini} | {Giratina} | {Galifeu} | {Blizzi} | {Roserade} // Pokémon Miniabeille, type Insecte et Vol, n° 415 du Pokédex.
Lequel est Riolu ? | {Riolu} | {Étouraptor} | {Mysdibule} | {Shaymin} | {Medhyèna} // Pokémon Émanation, type Combat, n° 447 du Pokédex.
Lequel est Shaymin ? | {Shaymin} | {Phyllali} | {Pingoléon} | {Jirachi} | {Chaffreux} // Pokémon Gratitude, type Plante, n° 492 du Pokédex.
Lequel est Jirachi ? | {Jirachi} | {Kaorine} | {Roserade} | {Latias} | {Tropius} // Pokémon Souhait, type Acier et Psy, n° 385 du Pokédex.
Lequel est Tiplouf ? | {Tiplouf} | {Regigigas} | {Rayquaza} | {Jungko} | {Sharpedo} // Pokémon Pingouin, type Eau, n° 393 du Pokédex.
Lequel est Créfollet ? | {Créfollet} | {Tortipouss} | {Regirock} | {Scorvol} | {Darkrai} // Pokémon Émotion, type Psy, n° 481 du Pokédex.
Lequel est Étouraptor ? | {Étouraptor} | {Groudon} | {Massko} | {Motisma} | {Lockpin} // Pokémon Rapace, type Normal et Vol, n° 398 du Pokédex.
Lequel est Oniglali ? | {Oniglali} | {Latias} | {Ludicolo} | {Milobellus} | {Chapignon} // Pokémon Face, type Glace, n° 362 du Pokédex.
Lequel est Prinplouf ? | {Prinplouf} | {Massko} | {Nénupiot} | {Goinfrex} | {Terhal} // Pokémon Pingouin, type Eau, n° 394 du Pokédex.
Lequel est Cresselia ? | {Cresselia} | {Tiplouf} | {Cradopaud} | {Simiabraz} | {Flobio} // Pokémon Lunaire, type Psy, n° 488 du Pokédex.
Lequel est Registeel ? | {Registeel} | {Tortipouss} | {Solaroc} | {Chapignon} | {Créfollet} // Pokémon Fer, type Acier, n° 379 du Pokédex.
Lequel est Noctunoir ? | {Noctunoir} | {Groudon} | {Séviper} | {Cresselia} | {Dimoret} // Pokémon Mainpince, type Spectre, n° 477 du Pokédex.
Lequel est Motisma ? | {Motisma} | {Kirlia} | {Galifeu} | {Apireine} | {Milobellus} // Pokémon Plasma, type Électrik et Spectre, n° 479 du Pokédex.
Lequel est Goélise ? | {Goélise} | {Lixy} | {Barpau} | {Oniglali} | {Kecleon} // Pokémon Mouette, type Eau et Vol, n° 278 du Pokédex.
Lequel est Latios ? | {Latios} | {Ninjask} | {Gallame} | {Galeking} | {Spinda} // Pokémon Éon, type Dragon et Psy, n° 381 du Pokédex.
Lequel est Ninjask ? | {Ninjask} | {Altaria} | {Ptiravi} | {Gobou} | {Goélise} // Pokémon Ninja, type Insecte et Vol, n° 291 du Pokédex.
Lequel est Tropius ? | {Tropius} | {Latios} | {Jungko} | {Registeel} | {Posipi} // Pokémon Fruit, type Plante et Vol, n° 357 du Pokédex.
Lequel est Branette ? | {Branette} | {Brouhabam} | {Jirachi} | {Baudrive} | {Tiplouf} // Pokémon Marionnette, type Spectre, n° 354 du Pokédex.
Lequel est Élekable ? | {Élekable} | {Bastiodon} | {Barpau} | {Solaroc} | {Prinplouf} // Pokémon Foudrélec, type Électrik, n° 466 du Pokédex.
Lequel est Corboss ? | {Corboss} | {Roserade} | {Pijako} | {Ceribou} | {Goélise} // Pokémon Big Boss, type Ténèbres et Vol, n° 430 du Pokédex.
Lequel est Kyogre ? | {Kyogre} | {Lixy} | {Regirock} | {Heatran} | {Terhal} // Pokémon Bassinmarin, type Eau, n° 382 du Pokédex.
Lequel est Jungko ? | {Jungko} | {Maganon} | {Métalosse} | {Négapi} | {Togekiss} // Pokémon Forêt, type Plante, n° 254 du Pokédex.
Lequel est Gobou ? | {Gobou} | {Barpau} | {Cresselia} | {Ténéfix} | {Baudrive} // Pokémon Poissonboue, type Eau, n° 258 du Pokédex.
Lequel est Keunotor ? | {Keunotor} | {Bastiodon} | {Kecleon} | {Mangriff} | {Séléroc} // Pokémon Souridodue, type Normal, n° 399 du Pokédex.
Lequel est Arcko ? | {Arcko} | {Regigigas} | {Blizzi} | {Laporeille} | {Sancoki} // Pokémon Bois Gecko, type Plante, n° 252 du Pokédex.
Lequel est Chartor ? | {Chartor} | {Spinda} | {Darkrai} | {Magnézone} | {Drackhaus} // Pokémon Charbon, type Feu, n° 324 du Pokédex.
Lequel est Pingoléon ? | {Pingoléon} | {Charkos} | {Manaphy} | {Sancoki} | {Métalosse} // Pokémon Empereur, type Eau et Acier, n° 395 du Pokédex.
{Laporeille} De quel type est Laporeille ? | Normal | Psy | Ténèbres | Acier | Glace // Laporeille : Pokémon Lapin, type Normal, n° 427 du Pokédex.
{Arcko} De quel type est Arcko ? | Plante | Roche | Combat | Vol | Insecte // Arcko : Pokémon Bois Gecko, type Plante, n° 252 du Pokédex.
{Barpau} De quel type est Barpau ? | Eau | Normal | Électrik | Glace | Ténèbres // Barpau : Pokémon Poisson, type Eau, n° 349 du Pokédex.
{Manaphy} De quel type est Manaphy ? | Eau | Plante | Vol | Spectre | Ténèbres // Manaphy : Pokémon Voyagenmer, type Eau, n° 490 du Pokédex.
{Manzaï} De quel type est Manzaï ? | Roche | Fée | Poison | Feu | Spectre // Manzaï : Pokémon Bonsaï, type Roche, n° 438 du Pokédex.
{Charkos} De quel type est Charkos ? | Roche | Ténèbres | Plante | Normal | Spectre // Charkos : Pokémon Coud'Boule, type Roche, n° 409 du Pokédex.
{Kecleon} De quel type est Kecleon ? | Normal | Glace | Spectre | Combat | Plante // Kecleon : Pokémon Multicolor, type Normal, n° 352 du Pokédex.
{Écrapince} De quel type est Écrapince ? | Eau | Psy | Combat | Glace | Acier // Écrapince : Pokémon Brute, type Eau, n° 341 du Pokédex.
{Massko} De quel type est Massko ? | Plante | Normal | Insecte | Acier | Dragon // Massko : Pokémon Bois Gecko, type Plante, n° 253 du Pokédex.
{Regice} De quel type est Regice ? | Glace | Dragon | Plante | Spectre | Fée // Regice : Pokémon Iceberg, type Glace, n° 378 du Pokédex.
{Groudon} De quel type est Groudon ? | Sol | Glace | Électrik | Acier | Spectre // Groudon : Pokémon Continent, type Sol, n° 383 du Pokédex.
{Jungko} De quel type est Jungko ? | Plante | Combat | Sol | Ténèbres | Acier // Jungko : Pokémon Forêt, type Plante, n° 254 du Pokédex.
{Kyogre} De quel type est Kyogre ? | Eau | Combat | Psy | Dragon | Ténèbres // Kyogre : Pokémon Bassinmarin, type Eau, n° 382 du Pokédex.
{Luxray} De quel type est Luxray ? | Électrik | Glace | Plante | Poison | Spectre // Luxray : Pokémon Brillœil, type Électrik, n° 405 du Pokédex.
{Ceribou} De quel type est Ceribou ? | Plante | Insecte | Acier | Sol | Combat // Ceribou : Pokémon Cerise, type Plante, n° 420 du Pokédex.
{Riolu} De quel type est Riolu ? | Combat | Acier | Sol | Psy | Électrik // Riolu : Pokémon Émanation, type Combat, n° 447 du Pokédex.
== a00 2
{Grahyèna} Quel est ce Pokémon ? | Grahyèna | Parecool | Regice | Ramboum | Skelénox // Pokémon Morsure, type Ténèbres, n° 262 du Pokédex.
{Linéon} Quel est ce Pokémon ? | Linéon | Sharpedo | Maganon | Apitrini | Coatox // Pokémon Fonceur, type Normal, n° 264 du Pokédex.
{Chenipotte} Quel est ce Pokémon ? | Chenipotte | Heatran | Barbicha | Chimpenfeu | Mélokrik // Pokémon Ver, type Insecte, n° 265 du Pokédex.
{Armulys} Quel est ce Pokémon ? | Armulys | Dynavolt | Riolu | Braségali | Goélise // Pokémon Cocon, type Insecte, n° 266 du Pokédex.
{Charmillon} Quel est ce Pokémon ? | Charmillon | Lilia | Vortente | Arceus | Magirêve // Pokémon Papillon, type Insecte et Vol, n° 267 du Pokédex.
{Blindalys} Quel est ce Pokémon ? | Blindalys | Magirêve | Barpau | Cradopaud | Mustéflott // Pokémon Cocon, type Insecte, n° 268 du Pokédex.
{Papinox} Quel est ce Pokémon ? | Papinox | Boskara | Korillon | Corboss | Morphéo // Pokémon Papipoison, type Insecte et Poison, n° 269 du Pokédex.
{Lombre} Quel est ce Pokémon ? | Lombre | Muciole | Grodrive | Darkrai | Sancoki // Pokémon Jovial, type Eau et Plante, n° 271 du Pokédex.
{Grainipiot} Quel est ce Pokémon ? | Grainipiot | Dinoclier | Muciole | Jungko | Gloupti // Pokémon Gland, type Plante, n° 273 du Pokédex.
{Pifeuil} Quel est ce Pokémon ? | Pifeuil | Groret | Tarinor | Jirachi | Galekid // Pokémon Malin, type Plante et Ténèbres, n° 274 du Pokédex.
{Tengalice} Quel est ce Pokémon ? | Tengalice | Regirock | Lilia | Serpang | Archéodong // Pokémon Malveillant, type Plante et Ténèbres, n° 275 du Pokédex.
{Hélédelle} Quel est ce Pokémon ? | Hélédelle | Mysdibule | Prinplouf | Ceribou | Noctunoir // Pokémon Hirondelle, type Normal et Vol, n° 277 du Pokédex.
{Bekipan} Quel est ce Pokémon ? | Bekipan | Mustéflott | Parecool | Sharpedo | Ludicolo // Pokémon Oiseaudo, type Eau et Vol, n° 279 du Pokédex.
{Arakdo} Quel est ce Pokémon ? | Arakdo | Barpau | Corboss | Brouhabam | Étourvol // Pokémon Maresurfeur, type Insecte et Eau, n° 283 du Pokédex.
{Maskadra} Quel est ce Pokémon ? | Maskadra | Ceribou | Galegon | Capidextre | Latias // Pokémon Boule Œil, type Insecte et Vol, n° 284 du Pokédex.
{Balignon} Quel est ce Pokémon ? | Balignon | Élecsprint | Jungko | Kaimorse | Créfollet // Pokémon Champignon, type Plante, n° 285 du Pokédex.
{Parecool} Quel est ce Pokémon ? | Parecool | Drascore | Maganon | Coatox | Lilia // Pokémon Flâneur, type Normal, n° 287 du Pokédex.
{Vigoroth} Quel est ce Pokémon ? | Vigoroth | Gardevoir | Blizzaroi | Grahyèna | Togekiss // Pokémon Turbusinge, type Normal, n° 288 du Pokédex.
{Monaflèmit} Quel est ce Pokémon ? | Monaflèmit | Bastiodon | Linéon | Créhelf | Magnézone // Pokémon Fainéant, type Normal, n° 289 du Pokédex.
{Ningale} Quel est ce Pokémon ? | Ningale | Métang | Élecsprint | Spiritomb | Serpang // Pokémon Apprenti, type Insecte et Sol, n° 290 du Pokédex.
{Ramboum} Quel est ce Pokémon ? | Ramboum | Skitty | Lixy | Écrapince | Vortente // Pokémon Grosse Voix, type Normal, n° 294 du Pokédex.
{Makuhita} Quel est ce Pokémon ? | Makuhita | Lilia | Skitty | Giratina | Balignon // Pokémon Tenace, type Combat, n° 296 du Pokédex.
{Hariyama} Quel est ce Pokémon ? | Hariyama | Armaldo | Chartor | Regigigas | Dinoclier // Pokémon Cogneur, type Combat, n° 297 du Pokédex.
{Azurill} Quel est ce Pokémon ? | Azurill | Galeking | Skelénox | Lilia | Métang // Pokémon Point Polka, type Normal et Fée, n° 298 du Pokédex.
{Tarinor} Quel est ce Pokémon ? | Tarinor | Galegon | Métalosse | Balbuto | Laporeille // Pokémon Boussole, type Roche, n° 299 du Pokédex.
{Delcatty} Quel est ce Pokémon ? | Delcatty | Cheniselle | Morphéo | Luminéon | Mammochon // Pokémon Guindé, type Normal, n° 301 du Pokédex.
{Galegon} Quel est ce Pokémon ? | Galegon | Draby | Papilord | Arcko | Tropius // Pokémon Armurfer, type Acier et Roche, n° 305 du Pokédex.
{Méditikka} Quel est ce Pokémon ? | Méditikka | Regirock | Poussifeu | Absol | Coquiperl // Pokémon Méditation, type Combat et Psy, n° 307 du Pokédex.
{Dynavolt} Quel est ce Pokémon ? | Dynavolt | Cradopaud | Chamallot | Rozbouton | Tengalice // Pokémon Orage, type Électrik, n° 309 du Pokédex.
{Élecsprint} Quel est ce Pokémon ? | Élecsprint | Sancoki | Arceus | Phyllali | Métalosse // Pokémon Décharge, type Électrik, n° 310 du Pokédex.
{Muciole} Quel est ce Pokémon ? | Muciole | Mysdibule | Lockpin | Galegon | Gallame // Pokémon Luciole, type Insecte, n° 313 du Pokédex.
{Lumivole} Quel est ce Pokémon ? | Lumivole | Scorvol | Arakdo | Gloupti | Blizzaroi // Pokémon Luciole, type Insecte, n° 314 du Pokédex.
{Gloupti} Quel est ce Pokémon ? | Gloupti | Coatox | Momartik | Branette | Rosélia // Pokémon Estomac, type Poison, n° 316 du Pokédex.
{Avaltout} Quel est ce Pokémon ? | Avaltout | Riolu | Posipi | Arceus | Shaymin // Pokémon Sac Poison, type Poison, n° 317 du Pokédex.
{Chamallot} Quel est ce Pokémon ? | Chamallot | Élekable | Étourmi | Magirêve | Vortente // Pokémon Engourdi, type Feu et Sol, n° 322 du Pokédex.
{Camérupt} Quel est ce Pokémon ? | Camérupt | Pachirisu | Lombre | Flobio | Grodrive // Pokémon Éruption, type Feu et Sol, n° 323 du Pokédex.
{Spoink} Quel est ce Pokémon ? | Spoink | Phogleur | Laporeille | Séléroc | Avaltout // Pokémon Rebond, type Psy, n° 325 du Pokédex.
{Groret} Quel est ce Pokémon ? | Groret | Momartik | Tarinor | Gardevoir | Simiabraz // Pokémon Magouilleur, type Psy, n° 326 du Pokédex.
{Kraknoix} Quel est ce Pokémon ? | Kraknoix | Apitrini | Arceus | Blizzi | Parecool // Pokémon Piégeur, type Sol, n° 328 du Pokédex.
{Vibraninf} Quel est ce Pokémon ? | Vibraninf | Téraclope | Mangriff | Palkia | Chartor // Pokémon Vibration, type Sol et Dragon, n° 329 du Pokédex.
{Cacnea} Quel est ce Pokémon ? | Cacnea | Serpang | Métang | Altaria | Skelénox // Pokémon Cactus, type Plante, n° 331 du Pokédex.
{Cacturne} Quel est ce Pokémon ? | Cacturne | Absol | Oniglali | Ramboum | Étourvol // Pokémon Épouvantail, type Plante et Ténèbres, n° 332 du Pokédex.
{Tylton} Quel est ce Pokémon ? | Tylton | Massko | Latios | Rozbouton | Nénupiot // Pokémon Oiseaucoton, type Normal et Vol, n° 333 du Pokédex.
{Barloche} Quel est ce Pokémon ? | Barloche | Kecleon | Rosélia | Lilia | Nirondelle // Pokémon Barbillon, type Eau et Sol, n° 339 du Pokédex.
{Barbicha} Quel est ce Pokémon ? | Barbicha | Okéoké | Vibraninf | Séviper | Laporeille // Pokémon Barbillon, type Eau et Sol, n° 340 du Pokédex.
{Colhomard} Quel est ce Pokémon ? | Colhomard | Carchacrok | Mammochon | Lumivole | Coatox // Pokémon Crapule, type Eau et Ténèbres, n° 342 du Pokédex.
{Balbuto} Quel est ce Pokémon ? | Balbuto | Wailord | Nénupiot | Torterra | Registeel // Pokémon Poupargile, type Sol et Psy, n° 343 du Pokédex.
{Lilia} Quel est ce Pokémon ? | Lilia | Darkrai | Mammochon | Vortente | Étouraptor // Pokémon Lis d'Eau, type Roche et Plante, n° 345 du Pokédex.
{Vacilys} Quel est ce Pokémon ? | Vacilys | Étourmi | Grainipiot | Nénupiot | Kranidos // Pokémon Bernacle, type Roche et Plante, n° 346 du Pokédex.
{Anorith} Quel est ce Pokémon ? | Anorith | Giratina | Castorno | Makuhita | Poussifeu // Pokémon Crustage, type Roche et Insecte, n° 347 du Pokédex.
{Armaldo} Quel est ce Pokémon ? | Armaldo | Obalie | Tengalice | Latios | Mustéflott // Pokémon Blindage, type Roche et Insecte, n° 348 du Pokédex.
{Polichombr} Quel est ce Pokémon ? | Polichombr | Écayon | Mélokrik | Anorith | Medhyèna // Pokémon Poupée, type Spectre, n° 353 du Pokédex.
{Skelénox} Quel est ce Pokémon ? | Skelénox | Yanmega | Vigoroth | Téraclope | Massko // Pokémon Requiem, type Spectre, n° 355 du Pokédex.
{Téraclope} Quel est ce Pokémon ? | Téraclope | Prinplouf | Keunotor | Vacilys | Tortipouss // Pokémon Appel, type Spectre, n° 356 du Pokédex.
{Éoko} Quel est ce Pokémon ? | Éoko | Kecleon | Terhal | Blizzaroi | Dynavolt // Pokémon Carillon, type Psy, n° 358 du Pokédex.
{Stalgamin} Quel est ce Pokémon ? | Stalgamin | Écayon | Crikzik | Moufflair | Gobou // Pokémon Capuche, type Glace, n° 361 du Pokédex.
{Obalie} Quel est ce Pokémon ? | Obalie | Carvanha | Apireine | Mime Jr. | Spinda // Pokémon Clap Clap, type Glace et Eau, n° 363 du Pokédex.
{Phogleur} Quel est ce Pokémon ? | Phogleur | Ninjask | Kranidos | Balbuto | Stalgamin // Pokémon Roule Boule, type Glace et Eau, n° 364 du Pokédex.
{Coquiperl} Quel est ce Pokémon ? | Coquiperl | Chapignon | Stalgamin | Bekipan | Tarsal // Pokémon Bivalve, type Eau, n° 366 du Pokédex.
{Serpang} Quel est ce Pokémon ? | Serpang | Charmina | Polichombr | Hippopotas | Chamallot // Pokémon Abysse, type Eau, n° 367 du Pokédex.
{Rosabyss} Quel est ce Pokémon ? | Rosabyss | Dynavolt | Armaldo | Bekipan | Mustéflott // Pokémon Mer du Sud, type Eau, n° 368 du Pokédex.
{Relicanth} Quel est ce Pokémon ? | Relicanth | Skitty | Chimpenfeu | Chenipotte | Carchacrok // Pokémon Longévité, type Eau et Roche, n° 369 du Pokédex.
{Lovdisc} Quel est ce Pokémon ? | Lovdisc | Chenipotte | Avaltout | Phogleur | Papinox // Pokémon Rendezvous, type Eau, n° 370 du Pokédex.
{Métang} Quel est ce Pokémon ? | Métang | Archéomire | Hariyama | Latias | Créfadet // Pokémon Pincefer, type Acier et Psy, n° 375 du Pokédex.
{Étourvol} Quel est ce Pokémon ? | Étourvol | Tropius | Posipi | Lockpin | Momartik // Pokémon Étourneau, type Normal et Vol, n° 397 du Pokédex.
{Castorno} Quel est ce Pokémon ? | Castorno | Gloupti | Kaorine | Créfadet | Ceriflor // Pokémon Castor, type Normal et Eau, n° 400 du Pokédex.
{Crikzik} Quel est ce Pokémon ? | Crikzik | Delcatty | Métang | Chartor | Bouldeneu // Pokémon Criquet, type Insecte, n° 401 du Pokédex.
{Mélokrik} Quel est ce Pokémon ? | Mélokrik | Chaffreux | Regice | Métalosse | Korillon // Pokémon Criquet, type Insecte, n° 402 du Pokédex.
{Luxio} Quel est ce Pokémon ? | Luxio | Tropius | Goélise | Rapion | Moufouette // Pokémon Étincelle, type Électrik, n° 404 du Pokédex.
{Rozbouton} Quel est ce Pokémon ? | Rozbouton | Hippopotas | Méditikka | Branette | Keunotor // Pokémon Bourgeon, type Plante et Poison, n° 406 du Pokédex.
{Kranidos} Quel est ce Pokémon ? | Kranidos | Lockpin | Vacilys | Vibraninf | Rozbouton // Pokémon Coud'Boule, type Roche, n° 408 du Pokédex.
{Dinoclier} Quel est ce Pokémon ? | Dinoclier | Avaltout | Momartik | Ramboum | Papinox // Pokémon Bouclier, type Roche et Acier, n° 410 du Pokédex.
{Cheniti} Quel est ce Pokémon ? | Cheniti | Kranidos | Giratina | Wailmer | Maskadra // Pokémon Ver Caché, type Insecte, n° 412 du Pokédex.
{Cheniselle} Quel est ce Pokémon ? | Cheniselle | Munja | Kyogre | Phogleur | Ceriflor // Pokémon Ver Caché, type Insecte et Plante, n° 413 du Pokédex.
{Papilord} Quel est ce Pokémon ? | Papilord | Créfadet | Drattak | Braségali | Rhinastoc // Pokémon Phalène, type Insecte et Vol, n° 414 du Pokédex.
{Mustéflott} Quel est ce Pokémon ? | Mustéflott | Hippopotas | Séléroc | Bouldeneu | Okéoké // Pokémon Aquabelette, type Eau, n° 419 du Pokédex.
{Ceriflor} Quel est ce Pokémon ? | Ceriflor | Oniglali | Luminéon | Séléroc | Prinplouf // Pokémon Floraison, type Plante, n° 421 du Pokédex.
{Tritosor} Quel est ce Pokémon ? | Tritosor | Yanmega | Charkos | Linéon | Gardevoir // Pokémon Aqualimace, type Eau et Sol, n° 423 du Pokédex.
{Capidextre} Quel est ce Pokémon ? | Capidextre | Ceribou | Luminéon | Goinfrex | Griknot // Pokémon Longqueue, type Normal, n° 424 du Pokédex.
{Grodrive} Quel est ce Pokémon ? | Grodrive | Lockpin | Séléroc | Chamallot | Jirachi // Pokémon Ballon, type Spectre et Vol, n° 426 du Pokédex.
{Magirêve} Quel est ce Pokémon ? | Magirêve | Cheniti | Chuchmur | Pifeuil | Armulys // Pokémon Magique, type Spectre, n° 429 du Pokédex.
{Chaglam} Quel est ce Pokémon ? | Chaglam | Camérupt | Spinda | Manzaï | Corboss // Pokémon Chafouin, type Normal, n° 431 du Pokédex.
{Korillon} Quel est ce Pokémon ? | Korillon | Rapion | Ramboum | Capidextre | Serpang // Pokémon Clochette, type Psy, n° 433 du Pokédex.
{Moufouette} Quel est ce Pokémon ? | Moufouette | Altaria | Porygon-Z | Tritosor | Tiplouf // Pokémon Moufette, type Poison et Ténèbres, n° 434 du Pokédex.
{Moufflair} Quel est ce Pokémon ? | Moufflair | Wailord | Tiplouf | Manaphy | Regice // Pokémon Moufette, type Poison et Ténèbres, n° 435 du Pokédex.
{Archéomire} Quel est ce Pokémon ? | Archéomire | Séviper | Papilord | Baudrive | Capidextre // Pokémon Bronze, type Acier et Psy, n° 436 du Pokédex.
{Archéodong} Quel est ce Pokémon ? | Archéodong | Obalie | Sancoki | Colhomard | Rapion // Pokémon Clochebronze, type Acier et Psy, n° 437 du Pokédex.
{Carmache} Quel est ce Pokémon ? | Carmache | Lilia | Shaymin | Kaorine | Corboss // Pokémon Caverne, type Dragon et Sol, n° 444 du Pokédex.
{Hippopotas} Quel est ce Pokémon ? | Hippopotas | Téraclope | Mustéflott | Muciole | Métang // Pokémon Hippo, type Sol, n° 449 du Pokédex.
{Rapion} Quel est ce Pokémon ? | Rapion | Kraknoix | Chapignon | Goélise | Moufouette // Pokémon Scorpion, type Poison et Insecte, n° 451 du Pokédex.
{Drascore} Quel est ce Pokémon ? | Drascore | Éoko | Groret | Mangriff | Chapignon // Pokémon Scorpogre, type Poison et Ténèbres, n° 452 du Pokédex.
{Coatox} Quel est ce Pokémon ? | Coatox | Kaimorse | Korillon | Branette | Chenipotte // Pokémon Toxique, type Poison et Combat, n° 454 du Pokédex.
{Écayon} Quel est ce Pokémon ? | Écayon | Vigoroth | Hélédelle | Lixy | Vibraninf // Pokémon Poisson Ailé, type Eau, n° 456 du Pokédex.
{Luminéon} Quel est ce Pokémon ? | Luminéon | Regigigas | Téraclope | Cheniselle | Colhomard // Pokémon Néon, type Eau, n° 457 du Pokédex.
{Babimanta} Quel est ce Pokémon ? | Babimanta | Torterra | Cresselia | Luxray | Mustébouée // Pokémon Cervolant, type Eau et Vol, n° 458 du Pokédex.
{Coudlangue} Quel est ce Pokémon ? | Coudlangue | Korillon | Okéoké | Stalgamin | Goélise // Pokémon Lécheur, type Normal, n° 463 du Pokédex.
{Bouldeneu} Quel est ce Pokémon ? | Bouldeneu | Arcko | Pachirisu | Pifeuil | Heatran // Pokémon Vigne, type Plante, n° 465 du Pokédex.
{Yanmega} Quel est ce Pokémon ? | Yanmega | Registeel | Riolu | Ptiravi | Serpang // Pokémon Libellogre, type Insecte et Vol, n° 469 du Pokédex.
{Mammochon} Quel est ce Pokémon ? | Mammochon | Corboss | Monaflèmit | Prinplouf | Coatox // Pokémon Deudéfenses, type Glace et Sol, n° 473 du Pokédex.
{Tarinorme} Quel est ce Pokémon ? | Tarinorme | Gallame | Carvanha | Éoko | Archéomire // Pokémon Boussole, type Roche et Acier, n° 476 du Pokédex.
{!Métalosse} À qui est cette ombre ? | Métalosse | Négapi | Registeel | Drackhaus | Maganon // Pokémon Pattefer, type Acier et Psy, n° 376 du Pokédex.
{!Brouhabam} À qui est cette ombre ? | Brouhabam | Absol | Tiplouf | Chuchmur | Laggron // Pokémon Bruit Sourd, type Normal, n° 295 du Pokédex.
{!Roserade} À qui est cette ombre ? | Roserade | Mustébouée | Dialga | Chaffreux | Kaorine // Pokémon Bouquet, type Plante et Poison, n° 407 du Pokédex.
{!Gardevoir} À qui est cette ombre ? | Gardevoir | Galifeu | Motisma | Munja | Okéoké // Pokémon Étreinte, type Psy et Fée, n° 282 du Pokédex.
{!Keunotor} À qui est cette ombre ? | Keunotor | Hippodocus | Sharpedo | Branette | Okéoké // Pokémon Souridodue, type Normal, n° 399 du Pokédex.
{!Drackhaus} À qui est cette ombre ? | Drackhaus | Séviper | Medhyèna | Porygon-Z | Écrapince // Pokémon Endurant, type Dragon, n° 372 du Pokédex.
{!Blizzaroi} À qui est cette ombre ? | Blizzaroi | Kirlia | Pingoléon | Griknot | Registeel // Pokémon Arbregelé, type Plante et Glace, n° 460 du Pokédex.
{!Latias} À qui est cette ombre ? | Latias | Givrali | Ludicolo | Carchacrok | Gobou // Pokémon Éon, type Dragon et Psy, n° 380 du Pokédex.
{!Regigigas} À qui est cette ombre ? | Regigigas | Posipi | Boskara | Pijako | Regirock // Pokémon Prodigieux, type Normal, n° 486 du Pokédex.
{!Rosélia} À qui est cette ombre ? | Rosélia | Nénupiot | Deoxys | Galeking | Apireine // Pokémon Épine, type Plante et Poison, n° 315 du Pokédex.
{!Rayquaza} À qui est cette ombre ? | Rayquaza | Galekid | Sancoki | Flobio | Carchacrok // Pokémon Cieux, type Dragon et Vol, n° 384 du Pokédex.
{!Regice} À qui est cette ombre ? | Regice | Zigzaton | Drattak | Séviper | Phione // Pokémon Iceberg, type Glace, n° 378 du Pokédex.
{!Kyogre} À qui est cette ombre ? | Kyogre | Medhyèna | Créfollet | Motisma | Tortipouss // Pokémon Bassinmarin, type Eau, n° 382 du Pokédex.
{!Draby} À qui est cette ombre ? | Draby | Gallame | Braségali | Phyllali | Momartik // Pokémon Tête de Roc, type Dragon, n° 371 du Pokédex.
{!Kaorine} À qui est cette ombre ? | Kaorine | Massko | Absol | Branette | Wailord // Pokémon Poupargile, type Sol et Psy, n° 344 du Pokédex.
{!Wailmer} À qui est cette ombre ? | Wailmer | Chapignon | Chimpenfeu | Créhelf | Milobellus // Pokémon Baleinboule, type Eau, n° 320 du Pokédex.
{!Boskara} À qui est cette ombre ? | Boskara | Kaorine | Draby | Magnézone | Pachirisu // Pokémon Bosquet, type Plante, n° 388 du Pokédex.
{!Tortipouss} À qui est cette ombre ? | Tortipouss | Corboss | Laggron | Manaphy | Rhinastoc // Pokémon Minifeuille, type Plante, n° 387 du Pokédex.
{!Chuchmur} À qui est cette ombre ? | Chuchmur | Chartor | Sharpedo | Carchacrok | Motisma // Pokémon Chuchoteur, type Normal, n° 293 du Pokédex.
{!Laporeille} À qui est cette ombre ? | Laporeille | Spiritomb | Darkrai | Dialga | Flobio // Pokémon Lapin, type Normal, n° 427 du Pokédex.
{!Barpau} À qui est cette ombre ? | Barpau | Wailord | Noctunoir | Tarsal | Arcko // Pokémon Poisson, type Eau, n° 349 du Pokédex.
{!Mustébouée} À qui est cette ombre ? | Mustébouée | Palkia | Sharpedo | Goélise | Okéoké // Pokémon Aquabelette, type Eau, n° 418 du Pokédex.
{!Tropius} À qui est cette ombre ? | Tropius | Kaorine | Dialga | Ceribou | Lixy // Pokémon Fruit, type Plante et Vol, n° 357 du Pokédex.
{!Étourmi} À qui est cette ombre ? | Étourmi | Spiritomb | Latias | Phyllali | Momartik // Pokémon Étourneau, type Normal et Vol, n° 396 du Pokédex.
{!Kaimorse} À qui est cette ombre ? | Kaimorse | Pingoléon | Regice | Zigzaton | Phione // Pokémon Brise Glace, type Glace et Eau, n° 365 du Pokédex.
{!Carvanha} À qui est cette ombre ? | Carvanha | Manaphy | Registeel | Ténéfix | Blizzaroi // Pokémon Féroce, type Eau et Ténèbres, n° 318 du Pokédex.
{!Libégon} À qui est cette ombre ? | Libégon | Tarsal | Keunotor | Drackhaus | Momartik // Pokémon Mystique, type Sol et Dragon, n° 330 du Pokédex.
{!Regirock} À qui est cette ombre ? | Regirock | Phione | Palkia | Spinda | Chuchmur // Pokémon Pic Rocheux, type Roche, n° 377 du Pokédex.
{!Prinplouf} À qui est cette ombre ? | Prinplouf | Mustébouée | Medhyèna | Keunotor | Regirock // Pokémon Pingouin, type Eau, n° 394 du Pokédex.
{!Groudon} À qui est cette ombre ? | Groudon | Torterra | Porygon-Z | Ludicolo | Riolu // Pokémon Continent, type Sol, n° 383 du Pokédex.
{!Apitrini} À qui est cette ombre ? | Apitrini | Oniglali | Wailmer | Blizzi | Tropius // Pokémon Miniabeille, type Insecte et Vol, n° 415 du Pokédex.
{!Terhal} À qui est cette ombre ? | Terhal | Poussifeu | Goinfrex | Posipi | Regigigas // Pokémon Boulefer, type Acier et Psy, n° 374 du Pokédex.
{!Luxray} À qui est cette ombre ? | Luxray | Dimoret | Carvanha | Ouisticram | Ptiravi // Pokémon Brillœil, type Électrik, n° 405 du Pokédex.
{!Okéoké} À qui est cette ombre ? | Okéoké | Scorvol | Tiplouf | Galeking | Roserade // Pokémon Ravi, type Psy, n° 360 du Pokédex.
{!Skitty} À qui est cette ombre ? | Skitty | Porygon-Z | Cresselia | Séviper | Roserade // Pokémon Chaton, type Normal, n° 300 du Pokédex.
{!Lockpin} À qui est cette ombre ? | Lockpin | Cradopaud | Riolu | Manaphy | Goinfrex // Pokémon Lapin, type Normal, n° 428 du Pokédex.
{!Goinfrex} À qui est cette ombre ? | Goinfrex | Jungko | Pachirisu | Séléroc | Vortente // Pokémon Goinfre, type Normal, n° 446 du Pokédex.
{!Manaphy} À qui est cette ombre ? | Manaphy | Chimpenfeu | Drackhaus | Scorvol | Hippodocus // Pokémon Voyagenmer, type Eau, n° 490 du Pokédex.
{!Flobio} À qui est cette ombre ? | Flobio | Okéoké | Cresselia | Chimpenfeu | Nénupiot // Pokémon Poissonboue, type Eau et Sol, n° 259 du Pokédex.
{!Riolu} À qui est cette ombre ? | Riolu | Morphéo | Blizzaroi | Motisma | Bastiodon // Pokémon Émanation, type Combat, n° 447 du Pokédex.
{!Branette} À qui est cette ombre ? | Branette | Ptiravi | Lixy | Okéoké | Momartik // Pokémon Marionnette, type Spectre, n° 354 du Pokédex.
{!Bastiodon} À qui est cette ombre ? | Bastiodon | Rosélia | Boskara | Braségali | Momartik // Pokémon Bouclier, type Roche et Acier, n° 411 du Pokédex.
{!Apireine} À qui est cette ombre ? | Apireine | Élekable | Corboss | Kaimorse | Gallame // Pokémon Ruche, type Insecte et Vol, n° 416 du Pokédex.
{!Hippodocus} À qui est cette ombre ? | Hippodocus | Palkia | Munja | Apireine | Séviper // Pokémon Poids Lourd, type Sol, n° 450 du Pokédex.
{!Altaria} À qui est cette ombre ? | Altaria | Shaymin | Branette | Porygon-Z | Chapignon // Pokémon Virevolteur, type Dragon et Vol, n° 334 du Pokédex.
{!Sharpedo} À qui est cette ombre ? | Sharpedo | Tortipouss | Jirachi | Regice | Lockpin // Pokémon Brutal, type Eau et Ténèbres, n° 319 du Pokédex.
{!Kirlia} À qui est cette ombre ? | Kirlia | Jungko | Spiritomb | Séviper | Manzaï // Pokémon Émotion, type Psy et Fée, n° 281 du Pokédex.
{!Magnézone} À qui est cette ombre ? | Magnézone | Brouhabam | Chimpenfeu | Ceribou | Laggron // Pokémon Aimant, type Électrik et Acier, n° 462 du Pokédex.
{!Medhyèna} À qui est cette ombre ? | Medhyèna | Luxray | Mustébouée | Draby | Créfadet // Pokémon Morsure, type Ténèbres, n° 261 du Pokédex.
{!Mysdibule} À qui est cette ombre ? | Mysdibule | Massko | Boskara | Nénupiot | Wailmer // Pokémon Trompeur, type Acier et Fée, n° 303 du Pokédex.
{!Jungko} À qui est cette ombre ? | Jungko | Riolu | Charkos | Branette | Rayquaza // Pokémon Forêt, type Plante, n° 254 du Pokédex.
{!Drattak} À qui est cette ombre ? | Drattak | Tortipouss | Arceus | Torterra | Shaymin // Pokémon Dragon, type Dragon et Vol, n° 373 du Pokédex.
{!Lucario} À qui est cette ombre ? | Lucario | Latios | Wailmer | Arceus | Mime Jr. // Pokémon Aura, type Combat et Acier, n° 448 du Pokédex.
{!Blizzi} À qui est cette ombre ? | Blizzi | Chimpenfeu | Sancoki | Ludicolo | Tortipouss // Pokémon Arbregelé, type Plante et Glace, n° 459 du Pokédex.
{!Cresselia} À qui est cette ombre ? | Cresselia | Manaphy | Riolu | Noctunoir | Carchacrok // Pokémon Lunaire, type Psy, n° 488 du Pokédex.
{!Griknot} À qui est cette ombre ? | Griknot | Wailord | Corboss | Blizzaroi | Drattak // Pokémon Terrequin, type Dragon et Sol, n° 443 du Pokédex.
{!Pachirisu} À qui est cette ombre ? | Pachirisu | Séviper | Rayquaza | Carchacrok | Munja // Pokémon Écurélec, type Électrik, n° 417 du Pokédex.
{!Oniglali} À qui est cette ombre ? | Oniglali | Kaimorse | Braségali | Chaffreux | Riolu // Pokémon Face, type Glace, n° 362 du Pokédex.
{!Écrapince} À qui est cette ombre ? | Écrapince | Roserade | Nirondelle | Pijako | Noctunoir // Pokémon Brute, type Eau, n° 341 du Pokédex.
{!Pijako} À qui est cette ombre ? | Pijako | Carchacrok | Draby | Scorvol | Skitty // Pokémon Note Musique, type Normal et Vol, n° 441 du Pokédex.
{!Sancoki} À qui est cette ombre ? | Sancoki | Corboss | Milobellus | Gobou | Goinfrex // Pokémon Aqualimace, type Eau, n° 422 du Pokédex.
{!Absol} À qui est cette ombre ? | Absol | Arceus | Rosélia | Kirlia | Okéoké // Pokémon Désastre, type Ténèbres, n° 359 du Pokédex.
{!Élekable} À qui est cette ombre ? | Élekable | Braségali | Shaymin | Noctunoir | Pijako // Pokémon Foudrélec, type Électrik, n° 466 du Pokédex.
{!Simiabraz} À qui est cette ombre ? | Simiabraz | Carchacrok | Kaimorse | Créfadet | Mustébouée // Pokémon Flamme, type Feu et Combat, n° 392 du Pokédex.
{!Créfollet} À qui est cette ombre ? | Créfollet | Registeel | Blizzaroi | Phione | Carvanha // Pokémon Émotion, type Psy, n° 481 du Pokédex.
{!Négapi} À qui est cette ombre ? | Négapi | Lixy | Corboss | Galekid | Branette // Pokémon Acclameur, type Électrik, n° 312 du Pokédex.
{!Latios} À qui est cette ombre ? | Latios | Arcko | Deoxys | Okéoké | Momartik // Pokémon Éon, type Dragon et Psy, n° 381 du Pokédex.
{!Galifeu} À qui est cette ombre ? | Galifeu | Skitty | Rayquaza | Libégon | Ténéfix // Pokémon Poulet, type Feu et Combat, n° 256 du Pokédex.
{!Arcko} À qui est cette ombre ? | Arcko | Négapi | Sharpedo | Mime Jr. | Corboss // Pokémon Bois Gecko, type Plante, n° 252 du Pokédex.
{!Solaroc} À qui est cette ombre ? | Solaroc | Groudon | Tropius | Étouraptor | Givrali // Pokémon Météorite, type Roche et Psy, n° 338 du Pokédex.
{!Torterra} À qui est cette ombre ? | Torterra | Laporeille | Roserade | Créfollet | Wailord // Pokémon Continent, type Plante et Sol, n° 389 du Pokédex.
Lequel est Lombre ? | {Lombre} | {Lixy} | {Absol} | {Sancoki} | {Gallame} // Pokémon Jovial, type Eau et Plante, n° 271 du Pokédex.
Lequel est Arakdo ? | {Arakdo} | {Gardevoir} | {Libégon} | {Obalie} | {Torterra} // Pokémon Maresurfeur, type Insecte et Eau, n° 283 du Pokédex.
Lequel est Azurill ? | {Azurill} | {Ouisticram} | {Regice} | {Poussifeu} | {Tarsal} // Pokémon Point Polka, type Normal et Fée, n° 298 du Pokédex.
Lequel est Lumivole ? | {Lumivole} | {Grodrive} | {Bastiodon} | {Mammochon} | {Mangriff} // Pokémon Luciole, type Insecte, n° 314 du Pokédex.
Lequel est Vigoroth ? | {Vigoroth} | {Boskara} | {Phogleur} | {Capidextre} | {Dimoret} // Pokémon Turbusinge, type Normal, n° 288 du Pokédex.
Lequel est Téraclope ? | {Téraclope} | {Bekipan} | {Armulys} | {Kaorine} | {Apitrini} // Pokémon Appel, type Spectre, n° 356 du Pokédex.
Lequel est Papilord ? | {Papilord} | {Barloche} | {Milobellus} | {Étouraptor} | {Cheniti} // Pokémon Phalène, type Insecte et Vol, n° 414 du Pokédex.
Lequel est Kraknoix ? | {Kraknoix} | {Pifeuil} | {Négapi} | {Blizzi} | {Charmina} // Pokémon Piégeur, type Sol, n° 328 du Pokédex.
Lequel est Crikzik ? | {Crikzik} | {Relicanth} | {Maganon} | {Vortente} | {Tarinorme} // Pokémon Criquet, type Insecte, n° 401 du Pokédex.
Lequel est Carmache ? | {Carmache} | {Wailord} | {Roserade} | {Gobou} | {Laporeille} // Pokémon Caverne, type Dragon et Sol, n° 444 du Pokédex.
Lequel est Vibraninf ? | {Vibraninf} | {Registeel} | {Obalie} | {Arcko} | {Lucario} // Pokémon Vibration, type Sol et Dragon, n° 329 du Pokédex.
Lequel est Coudlangue ? | {Coudlangue} | {Luxray} | {Groudon} | {Polichombr} | {Archéodong} // Pokémon Lécheur, type Normal, n° 463 du Pokédex.
Lequel est Pifeuil ? | {Pifeuil} | {Pijako} | {Castorno} | {Laporeille} | {Phogleur} // Pokémon Malin, type Plante et Ténèbres, n° 274 du Pokédex.
Lequel est Dynavolt ? | {Dynavolt} | {Cheniselle} | {Chartor} | {Papilord} | {Mustéflott} // Pokémon Orage, type Électrik, n° 309 du Pokédex.
Lequel est Capidextre ? | {Capidextre} | {Darkrai} | {Avaltout} | {Polichombr} | {Shaymin} // Pokémon Longqueue, type Normal, n° 424 du Pokédex.
Lequel est Ceriflor ? | {Ceriflor} | {Delcatty} | {Hippodocus} | {Posipi} | {Groret} // Pokémon Floraison, type Plante, n° 421 du Pokédex.
Lequel est Parecool ? | {Parecool} | {Medhyèna} | {Korillon} | {Serpang} | {Séléroc} // Pokémon Flâneur, type Normal, n° 287 du Pokédex.
Lequel est Moufflair ? | {Moufflair} | {Drackhaus} | {Papilord} | {Arcko} | {Dimoret} // Pokémon Moufette, type Poison et Ténèbres, n° 435 du Pokédex.
Lequel est Drascore ? | {Drascore} | {Skitty} | {Lombre} | {Cacnea} | {Téraclope} // Pokémon Scorpogre, type Poison et Ténèbres, n° 452 du Pokédex.
Lequel est Mélokrik ? | {Mélokrik} | {Hélédelle} | {Noctunoir} | {Barloche} | {Lilia} // Pokémon Criquet, type Insecte, n° 402 du Pokédex.
Lequel est Coatox ? | {Coatox} | {Latios} | {Sancoki} | {Okéoké} | {Tropius} // Pokémon Toxique, type Poison et Combat, n° 454 du Pokédex.
Lequel est Monaflèmit ? | {Monaflèmit} | {Ludicolo} | {Regirock} | {Latias} | {Nénupiot} // Pokémon Fainéant, type Normal, n° 289 du Pokédex.
Lequel est Armaldo ? | {Armaldo} | {Groret} | {Blizzaroi} | {Oniglali} | {Massko} // Pokémon Blindage, type Roche et Insecte, n° 348 du Pokédex.
Lequel est Grainipiot ? | {Grainipiot} | {Lixy} | {Absol} | {Yanmega} | {Latios} // Pokémon Gland, type Plante, n° 273 du Pokédex.
Lequel est Lovdisc ? | {Lovdisc} | {Barbicha} | {Barloche} | {Blizzaroi} | {Torterra} // Pokémon Rendezvous, type Eau, n° 370 du Pokédex.
{Makuhita} En quoi évolue Makuhita ? | Hariyama | Chimpenfeu | Pingoléon | Giratina | Mammochon // Pokémon Cogneur, type Combat, n° 297 du Pokédex.
{Étourmi} En quoi évolue Étourmi ? | Étourvol | Hélédelle | Pifeuil | Cheniti | Keunotor // Pokémon Étourneau, type Normal et Vol, n° 397 du Pokédex.
{Rapion} En quoi évolue Rapion ? | Drascore | Anorith | Scorvol | Galeking | Tarinor // Pokémon Scorpogre, type Poison et Ténèbres, n° 452 du Pokédex.
{Spoink} En quoi évolue Spoink ? | Groret | Anorith | Castorno | Kranidos | Élekable // Pokémon Magouilleur, type Psy, n° 326 du Pokédex.
{Barpau} En quoi évolue Barpau ? | Milobellus | Ptiravi | Coudlangue | Griknot | Maskadra // Pokémon Tendre, type Eau, n° 350 du Pokédex.
{Goélise} En quoi évolue Goélise ? | Bekipan | Séviper | Corboss | Hippodocus | Vortente // Pokémon Oiseaudo, type Eau et Vol, n° 279 du Pokédex.
{Lixy} En quoi évolue Lixy ? | Luxio | Maskadra | Roserade | Absol | Galegon // Pokémon Étincelle, type Électrik, n° 404 du Pokédex.
{Massko} En quoi évolue Massko ? | Jungko | Rayquaza | Flobio | Kraknoix | Gardevoir // Pokémon Forêt, type Plante, n° 254 du Pokédex.
{Grainipiot} En quoi évolue Grainipiot ? | Pifeuil | Mammochon | Brouhabam | Kaorine | Skelénox // Pokémon Malin, type Plante et Ténèbres, n° 274 du Pokédex.
{Skelénox} En quoi évolue Skelénox ? | Téraclope | Drattak | Archéomire | Tritosor | Draby // Pokémon Appel, type Spectre, n° 356 du Pokédex.
{Galifeu} En quoi évolue Galifeu ? | Braségali | Cheniselle | Tarsal | Draby | Galekid // Pokémon Ardent, type Feu et Combat, n° 257 du Pokédex.
{Prinplouf} En quoi évolue Prinplouf ? | Pingoléon | Chuchmur | Momartik | Bastiodon | Lilia // Pokémon Empereur, type Eau et Acier, n° 395 du Pokédex.
{Dynavolt} En quoi évolue Dynavolt ? | Élecsprint | Libégon | Munja | Kirlia | Darkrai // Pokémon Décharge, type Électrik, n° 310 du Pokédex.
{Draby} En quoi évolue Draby ? | Drackhaus | Medhyèna | Riolu | Gardevoir | Méditikka // Pokémon Endurant, type Dragon, n° 372 du Pokédex.
{Ouisticram} En quoi évolue Ouisticram ? | Chimpenfeu | Coquiperl | Tortipouss | Cresselia | Brouhabam // Pokémon Garnement, type Feu et Combat, n° 391 du Pokédex.
{Zigzaton} En quoi évolue Zigzaton ? | Linéon | Cresselia | Cacnea | Arakdo | Barpau // Pokémon Fonceur, type Normal, n° 264 du Pokédex.
{Blindalys} En quoi évolue Blindalys ? | Papinox | Braségali | Carmache | Lombre | Blizzi // Pokémon Papipoison, type Insecte et Poison, n° 269 du Pokédex.
{Laporeille} En quoi évolue Laporeille ? | Lockpin | Ningale | Groudon | Mysdibule | Lilia // Pokémon Lapin, type Normal, n° 428 du Pokédex.
{Blizzi} En quoi évolue Blizzi ? | Blizzaroi | Castorno | Sancoki | Linéon | Rosabyss // Pokémon Arbregelé, type Plante et Glace, n° 460 du Pokédex.
{Chimpenfeu} En quoi évolue Chimpenfeu ? | Simiabraz | Castorno | Cheniselle | Sharpedo | Laporeille // Pokémon Flamme, type Feu et Combat, n° 392 du Pokédex.
{Drackhaus} En quoi évolue Drackhaus ? | Drattak | Luxio | Pachirisu | Griknot | Polichombr // Pokémon Dragon, type Dragon et Vol, n° 373 du Pokédex.
{Pifeuil} En quoi évolue Pifeuil ? | Tengalice | Lixy | Drattak | Draby | Mammochon // Pokémon Malveillant, type Plante et Ténèbres, n° 275 du Pokédex.
{Tarinor} En quoi évolue Tarinor ? | Tarinorme | Charmina | Braségali | Étourmi | Relicanth // Pokémon Boussole, type Roche et Acier, n° 476 du Pokédex.
{Terhal} En quoi évolue Terhal ? | Métang | Hippodocus | Tarsal | Magnézone | Givrali // Pokémon Pincefer, type Acier et Psy, n° 375 du Pokédex.
{Griknot} En quoi évolue Griknot ? | Carmache | Carvanha | Cradopaud | Nénupiot | Groret // Pokémon Caverne, type Dragon et Sol, n° 444 du Pokédex.
{Balbuto} En quoi évolue Balbuto ? | Kaorine | Galegon | Vortente | Armaldo | Négapi // Pokémon Poupargile, type Sol et Psy, n° 344 du Pokédex.
{Tortipouss} En quoi évolue Tortipouss ? | Boskara | Jirachi | Cheniselle | Vigoroth | Okéoké // Pokémon Bosquet, type Plante, n° 388 du Pokédex.
{Phogleur} En quoi évolue Phogleur ? | Kaimorse | Porygon-Z | Rosabyss | Cresselia | Arcko // Pokémon Brise Glace, type Glace et Eau, n° 365 du Pokédex.
{Rosélia} En quoi évolue Rosélia ? | Roserade | Zigzaton | Baudrive | Négapi | Tortipouss // Pokémon Bouquet, type Plante et Poison, n° 407 du Pokédex.
{Crikzik} En quoi évolue Crikzik ? | Mélokrik | Tropius | Noctunoir | Skitty | Monaflèmit // Pokémon Criquet, type Insecte, n° 402 du Pokédex.
== a00 3
{!Grahyèna} À qui est cette ombre ? | Grahyèna | Medhyèna | Spiritomb | Corboss | Carvanha // Pokémon Morsure, type Ténèbres, n° 262 du Pokédex.
{!Linéon} À qui est cette ombre ? | Linéon | Zigzaton | Goinfrex | Brouhabam | Vigoroth // Pokémon Fonceur, type Normal, n° 264 du Pokédex.
{!Chenipotte} À qui est cette ombre ? | Chenipotte | Charmillon | Crikzik | Anorith | Ninjask // Pokémon Ver, type Insecte, n° 265 du Pokédex.
{!Armulys} À qui est cette ombre ? | Armulys | Charmillon | Apitrini | Apireine | Ninjask // Pokémon Cocon, type Insecte, n° 266 du Pokédex.
{!Charmillon} À qui est cette ombre ? | Charmillon | Armulys | Cheniselle | Étourvol | Ningale // Pokémon Papillon, type Insecte et Vol, n° 267 du Pokédex.
{!Blindalys} À qui est cette ombre ? | Blindalys | Papinox | Yanmega | Arakdo | Anorith // Pokémon Cocon, type Insecte, n° 268 du Pokédex.
{!Papinox} À qui est cette ombre ? | Papinox | Chenipotte | Munja | Rapion | Arakdo // Pokémon Papipoison, type Insecte et Poison, n° 269 du Pokédex.
{!Lombre} À qui est cette ombre ? | Lombre | Nénupiot | Manaphy | Sharpedo | Milobellus // Pokémon Jovial, type Eau et Plante, n° 271 du Pokédex.
{!Grainipiot} À qui est cette ombre ? | Grainipiot | Pifeuil | Vacilys | Ceriflor | Shaymin // Pokémon Gland, type Plante, n° 273 du Pokédex.
{!Pifeuil} À qui est cette ombre ? | Pifeuil | Grainipiot | Grahyèna | Chapignon | Moufflair // Pokémon Malin, type Plante et Ténèbres, n° 274 du Pokédex.
{!Tengalice} À qui est cette ombre ? | Tengalice | Grainipiot | Massko | Rosélia | Moufflair // Pokémon Malveillant, type Plante et Ténèbres, n° 275 du Pokédex.
{!Hélédelle} À qui est cette ombre ? | Hélédelle | Nirondelle | Pijako | Chuchmur | Togekiss // Pokémon Hirondelle, type Normal et Vol, n° 277 du Pokédex.
{!Bekipan} À qui est cette ombre ? | Bekipan | Goélise | Apitrini | Barloche | Prinplouf // Pokémon Oiseaudo, type Eau et Vol, n° 279 du Pokédex.
{!Arakdo} À qui est cette ombre ? | Arakdo | Maskadra | Manaphy | Charmillon | Palkia // Pokémon Maresurfeur, type Insecte et Eau, n° 283 du Pokédex.
{!Maskadra} À qui est cette ombre ? | Maskadra | Arakdo | Charmillon | Bekipan | Corboss // Pokémon Boule Œil, type Insecte et Vol, n° 284 du Pokédex.
{!Balignon} À qui est cette ombre ? | Balignon | Chapignon | Pifeuil | Cacturne | Rosélia // Pokémon Champignon, type Plante, n° 285 du Pokédex.
{!Parecool} À qui est cette ombre ? | Parecool | Vigoroth | Hélédelle | Nirondelle | Castorno // Pokémon Flâneur, type Normal, n° 287 du Pokédex.
{!Vigoroth} À qui est cette ombre ? | Vigoroth | Parecool | Hélédelle | Lockpin | Spinda // Pokémon Turbusinge, type Normal, n° 288 du Pokédex.
{!Monaflèmit} À qui est cette ombre ? | Monaflèmit | Parecool | Tylton | Nirondelle | Étouraptor // Pokémon Fainéant, type Normal, n° 289 du Pokédex.
{!Ningale} À qui est cette ombre ? | Ningale | Ninjask | Mélokrik | Hippopotas | Balbuto // Pokémon Apprenti, type Insecte et Sol, n° 290 du Pokédex.
{!Ramboum} À qui est cette ombre ? | Ramboum | Chuchmur | Étourmi | Azurill | Ptiravi // Pokémon Grosse Voix, type Normal, n° 294 du Pokédex.
{!Makuhita} À qui est cette ombre ? | Makuhita | Hariyama | Méditikka | Chimpenfeu | Riolu // Pokémon Tenace, type Combat, n° 296 du Pokédex.
{!Hariyama} À qui est cette ombre ? | Hariyama | Makuhita | Charmina | Chimpenfeu | Méditikka // Pokémon Cogneur, type Combat, n° 297 du Pokédex.
{!Azurill} À qui est cette ombre ? | Azurill | Delcatty | Chuchmur | Nirondelle | Kecleon // Pokémon Point Polka, type Normal et Fée, n° 298 du Pokédex.
{!Tarinor} À qui est cette ombre ? | Tarinor | Tarinorme | Vacilys | Lilia | Kranidos // Pokémon Boussole, type Roche, n° 299 du Pokédex.
{!Delcatty} À qui est cette ombre ? | Delcatty | Skitty | Chaffreux | Kecleon | Keunotor // Pokémon Guindé, type Normal, n° 301 du Pokédex.
{!Galegon} À qui est cette ombre ? | Galegon | Galekid | Mysdibule | Registeel | Relicanth // Pokémon Armurfer, type Acier et Roche, n° 305 du Pokédex.
{!Méditikka} À qui est cette ombre ? | Méditikka | Charmina | Makuhita | Cradopaud | Créfadet // Pokémon Méditation, type Combat et Psy, n° 307 du Pokédex.
{!Dynavolt} À qui est cette ombre ? | Dynavolt | Élecsprint | Luxio | Élekable | Luxray // Pokémon Orage, type Électrik, n° 309 du Pokédex.
{!Élecsprint} À qui est cette ombre ? | Élecsprint | Dynavolt | Élekable | Luxray | Négapi // Pokémon Décharge, type Électrik, n° 310 du Pokédex.
{!Muciole} À qui est cette ombre ? | Muciole | Ningale | Papinox | Cheniselle | Arakdo // Pokémon Luciole, type Insecte, n° 313 du Pokédex.
{!Lumivole} À qui est cette ombre ? | Lumivole | Armaldo | Papilord | Chenipotte | Papinox // Pokémon Luciole, type Insecte, n° 314 du Pokédex.
{!Gloupti} À qui est cette ombre ? | Gloupti | Avaltout | Rosélia | Rapion | Drascore // Pokémon Estomac, type Poison, n° 316 du Pokédex.
{!Avaltout} À qui est cette ombre ? | Avaltout | Gloupti | Moufouette | Rosélia | Moufflair // Pokémon Sac Poison, type Poison, n° 317 du Pokédex.
{!Chamallot} À qui est cette ombre ? | Chamallot | Camérupt | Torterra | Carchacrok | Rhinastoc // Pokémon Engourdi, type Feu et Sol, n° 322 du Pokédex.
{!Camérupt} À qui est cette ombre ? | Camérupt | Chamallot | Carmache | Barbicha | Chimpenfeu // Pokémon Éruption, type Feu et Sol, n° 323 du Pokédex.
{!Spoink} À qui est cette ombre ? | Spoink | Groret | Créfadet | Métang | Créhelf // Pokémon Rebond, type Psy, n° 325 du Pokédex.
{!Groret} À qui est cette ombre ? | Groret | Spoink | Jirachi | Charmina | Solaroc // Pokémon Magouilleur, type Psy, n° 326 du Pokédex.
{!Kraknoix} À qui est cette ombre ? | Kraknoix | Libégon | Chamallot | Torterra | Balbuto // Pokémon Piégeur, type Sol, n° 328 du Pokédex.
{!Vibraninf} À qui est cette ombre ? | Vibraninf | Kraknoix | Carmache | Griknot | Ningale // Pokémon Vibration, type Sol et Dragon, n° 329 du Pokédex.
{!Cacnea} À qui est cette ombre ? | Cacnea | Cacturne | Chapignon | Shaymin | Phyllali // Pokémon Cactus, type Plante, n° 331 du Pokédex.
{!Cacturne} À qui est cette ombre ? | Cacturne | Cacnea | Lilia | Medhyèna | Roserade // Pokémon Épouvantail, type Plante et Ténèbres, n° 332 du Pokédex.
{!Tylton} À qui est cette ombre ? | Tylton | Altaria | Brouhabam | Corboss | Drattak // Pokémon Oiseaucoton, type Normal et Vol, n° 333 du Pokédex.
{!Barloche} À qui est cette ombre ? | Barloche | Barbicha | Milobellus | Lombre | Mustébouée // Pokémon Barbillon, type Eau et Sol, n° 339 du Pokédex.
{!Barbicha} À qui est cette ombre ? | Barbicha | Barloche | Balbuto | Mustébouée | Obalie // Pokémon Barbillon, type Eau et Sol, n° 340 du Pokédex.
{!Colhomard} À qui est cette ombre ? | Colhomard | Écrapince | Corboss | Ténéfix | Coquiperl // Pokémon Crapule, type Eau et Ténèbres, n° 342 du Pokédex.
{!Balbuto} À qui est cette ombre ? | Balbuto | Kaorine | Griknot | Tritosor | Vibraninf // Pokémon Poupargile, type Sol et Psy, n° 343 du Pokédex.
{!Lilia} À qui est cette ombre ? | Lilia | Vacilys | Vortente | Ceribou | Armaldo // Pokémon Lis d'Eau, type Roche et Plante, n° 345 du Pokédex.
{!Vacilys} À qui est cette ombre ? | Vacilys | Lilia | Kranidos | Ludicolo | Blizzi // Pokémon Bernacle, type Roche et Plante, n° 346 du Pokédex.
{!Anorith} À qui est cette ombre ? | Anorith | Armaldo | Apireine | Charkos | Galeking // Pokémon Crustage, type Roche et Insecte, n° 347 du Pokédex.
{!Armaldo} À qui est cette ombre ? | Armaldo | Anorith | Vacilys | Tarinorme | Rhinastoc // Pokémon Blindage, type Roche et Insecte, n° 348 du Pokédex.
{!Polichombr} À qui est cette ombre ? | Polichombr | Branette | Spiritomb | Magirêve | Ténéfix // Pokémon Poupée, type Spectre, n° 353 du Pokédex.
{!Skelénox} À qui est cette ombre ? | Skelénox | Téraclope | Munja | Giratina | Magirêve // Pokémon Requiem, type Spectre, n° 355 du Pokédex.
{!Téraclope} À qui est cette ombre ? | Téraclope | Noctunoir | Momartik | Grodrive | Baudrive // Pokémon Appel, type Spectre, n° 356 du Pokédex.
{!Éoko} À qui est cette ombre ? | Éoko | Korillon | Archéodong | Séléroc | Charmina // Pokémon Carillon, type Psy, n° 358 du Pokédex.
{!Stalgamin} À qui est cette ombre ? | Stalgamin | Momartik | Kaimorse | Dimoret | Regice // Pokémon Capuche, type Glace, n° 361 du Pokédex.
{!Obalie} À qui est cette ombre ? | Obalie | Phogleur | Pingoléon | Laggron | Kyogre // Pokémon Clap Clap, type Glace et Eau, n° 363 du Pokédex.
{!Phogleur} À qui est cette ombre ? | Phogleur | Obalie | Arakdo | Castorno | Serpang // Pokémon Roule Boule, type Glace et Eau, n° 364 du Pokédex.
{!Coquiperl} À qui est cette ombre ? | Coquiperl | Rosabyss | Prinplouf | Kyogre | Carvanha // Pokémon Bivalve, type Eau, n° 366 du Pokédex.
{!Serpang} À qui est cette ombre ? | Serpang | Coquiperl | Obalie | Tiplouf | Castorno // Pokémon Abysse, type Eau, n° 367 du Pokédex.
{!Rosabyss} À qui est cette ombre ? | Rosabyss | Coquiperl | Kaimorse | Colhomard | Sancoki // Pokémon Mer du Sud, type Eau, n° 368 du Pokédex.
{!Relicanth} À qui est cette ombre ? | Relicanth | Flobio | Goélise | Séléroc | Mustébouée // Pokémon Longévité, type Eau et Roche, n° 369 du Pokédex.
{!Lovdisc} À qui est cette ombre ? | Lovdisc | Sharpedo | Wailord | Babimanta | Wailmer // Pokémon Rendezvous, type Eau, n° 370 du Pokédex.
{!Métang} À qui est cette ombre ? | Métang | Métalosse | Archéodong | Bastiodon | Mysdibule // Pokémon Pincefer, type Acier et Psy, n° 375 du Pokédex.
{!Étourvol} À qui est cette ombre ? | Étourvol | Étouraptor | Mangriff | Bekipan | Porygon-Z // Pokémon Étourneau, type Normal et Vol, n° 397 du Pokédex.
{!Castorno} À qui est cette ombre ? | Castorno | Keunotor | Mustébouée | Lombre | Ramboum // Pokémon Castor, type Normal et Eau, n° 400 du Pokédex.
{!Crikzik} À qui est cette ombre ? | Crikzik | Mélokrik | Rapion | Blindalys | Ninjask // Pokémon Criquet, type Insecte, n° 401 du Pokédex.
{!Mélokrik} À qui est cette ombre ? | Mélokrik | Crikzik | Maskadra | Ninjask | Anorith // Pokémon Criquet, type Insecte, n° 402 du Pokédex.
{!Luxio} À qui est cette ombre ? | Luxio | Lixy | Élekable | Posipi | Magnézone // Pokémon Étincelle, type Électrik, n° 404 du Pokédex.
{!Rozbouton} À qui est cette ombre ? | Rozbouton | Rosélia | Blizzaroi | Ceribou | Pifeuil // Pokémon Bourgeon, type Plante et Poison, n° 406 du Pokédex.
{!Kranidos} À qui est cette ombre ? | Kranidos | Charkos | Solaroc | Relicanth | Manzaï // Pokémon Coud'Boule, type Roche, n° 408 du Pokédex.
{!Dinoclier} À qui est cette ombre ? | Dinoclier | Bastiodon | Terhal | Tarinor | Pingoléon // Pokémon Bouclier, type Roche et Acier, n° 410 du Pokédex.
{!Cheniti} À qui est cette ombre ? | Cheniti | Papilord | Muciole | Rapion | Yanmega // Pokémon Ver Caché, type Insecte, n° 412 du Pokédex.
{!Cheniselle} À qui est cette ombre ? | Cheniselle | Papilord | Ningale | Bouldeneu | Rosélia // Pokémon Ver Caché, type Insecte et Plante, n° 413 du Pokédex.
{!Papilord} À qui est cette ombre ? | Papilord | Cheniselle | Corboss | Étouraptor | Blindalys // Pokémon Phalène, type Insecte et Vol, n° 414 du Pokédex.
{!Mustéflott} À qui est cette ombre ? | Mustéflott | Mustébouée | Sharpedo | Ludicolo | Tiplouf // Pokémon Aquabelette, type Eau, n° 419 du Pokédex.
{!Ceriflor} À qui est cette ombre ? | Ceriflor | Ceribou | Pifeuil | Jungko | Phyllali // Pokémon Floraison, type Plante, n° 421 du Pokédex.
{!Tritosor} À qui est cette ombre ? | Tritosor | Sancoki | Kaimorse | Castorno | Luminéon // Pokémon Aqualimace, type Eau et Sol, n° 423 du Pokédex.
{!Capidextre} À qui est cette ombre ? | Capidextre | Ramboum | Spinda | Étouraptor | Kecleon // Pokémon Longqueue, type Normal, n° 424 du Pokédex.
{!Grodrive} À qui est cette ombre ? | Grodrive | Baudrive | Rayquaza | Hélédelle | Papilord // Pokémon Ballon, type Spectre et Vol, n° 426 du Pokédex.
{!Magirêve} À qui est cette ombre ? | Magirêve | Giratina | Téraclope | Grodrive | Polichombr // Pokémon Magique, type Spectre, n° 429 du Pokédex.
{!Chaglam} À qui est cette ombre ? | Chaglam | Chaffreux | Goinfrex | Spinda | Monaflèmit // Pokémon Chafouin, type Normal, n° 431 du Pokédex.
{!Korillon} À qui est cette ombre ? | Korillon | Éoko | Métalosse | Solaroc | Créhelf // Pokémon Clochette, type Psy, n° 433 du Pokédex.
{!Moufouette} À qui est cette ombre ? | Moufouette | Moufflair | Séviper | Coatox | Rapion // Pokémon Moufette, type Poison et Ténèbres, n° 434 du Pokédex.
{!Moufflair} À qui est cette ombre ? | Moufflair | Moufouette | Rozbouton | Absol | Colhomard // Pokémon Moufette, type Poison et Ténèbres, n° 435 du Pokédex.
{!Archéomire} À qui est cette ombre ? | Archéomire | Archéodong | Spoink | Mysdibule | Solaroc // Pokémon Bronze, type Acier et Psy, n° 436 du Pokédex.
{!Archéodong} À qui est cette ombre ? | Archéodong | Archéomire | Pingoléon | Dinoclier | Bastiodon // Pokémon Clochebronze, type Acier et Psy, n° 437 du Pokédex.
{!Carmache} À qui est cette ombre ? | Carmache | Griknot | Mammochon | Latios | Ningale // Pokémon Caverne, type Dragon et Sol, n° 444 du Pokédex.
{!Hippopotas} À qui est cette ombre ? | Hippopotas | Hippodocus | Barloche | Rhinastoc | Vibraninf // Pokémon Hippo, type Sol, n° 449 du Pokédex.
{!Rapion} À qui est cette ombre ? | Rapion | Drascore | Apitrini | Ninjask | Cheniti // Pokémon Scorpion, type Poison et Insecte, n° 451 du Pokédex.
{!Drascore} À qui est cette ombre ? | Drascore | Rapion | Ténéfix | Colhomard | Sharpedo // Pokémon Scorpogre, type Poison et Ténèbres, n° 452 du Pokédex.
{!Coatox} À qui est cette ombre ? | Coatox | Cradopaud | Moufouette | Rozbouton | Rosélia // Pokémon Toxique, type Poison et Combat, n° 454 du Pokédex.
{!Écayon} À qui est cette ombre ? | Écayon | Luminéon | Écrapince | Goélise | Arakdo // Pokémon Poisson Ailé, type Eau, n° 456 du Pokédex.
{!Luminéon} À qui est cette ombre ? | Luminéon | Écayon | Laggron | Phogleur | Tritosor // Pokémon Néon, type Eau, n° 457 du Pokédex.
{!Babimanta} À qui est cette ombre ? | Babimanta | Écayon | Grodrive | Apitrini | Colhomard // Pokémon Cervolant, type Eau et Vol, n° 458 du Pokédex.
{!Coudlangue} À qui est cette ombre ? | Coudlangue | Chuchmur | Linéon | Castorno | Parecool // Pokémon Lécheur, type Normal, n° 463 du Pokédex.
{!Bouldeneu} À qui est cette ombre ? | Bouldeneu | Blizzi | Ceribou | Vacilys | Tengalice // Pokémon Vigne, type Plante, n° 465 du Pokédex.
{!Yanmega} À qui est cette ombre ? | Yanmega | Tylton | Nirondelle | Altaria | Munja // Pokémon Libellogre, type Insecte et Vol, n° 469 du Pokédex.
{!Mammochon} À qui est cette ombre ? | Mammochon | Dimoret | Groudon | Balbuto | Blizzi // Pokémon Deudéfenses, type Glace et Sol, n° 473 du Pokédex.
{!Tarinorme} À qui est cette ombre ? | Tarinorme | Tarinor | Galekid | Mysdibule | Jirachi // Pokémon Boussole, type Roche et Acier, n° 476 du Pokédex.
{+Blizzaroi@50,28} À qui est ce détail ? | Blizzaroi | Blizzi | Vacilys | Boskara | Jungko // Pokémon Arbregelé, type Plante et Glace, n° 460 du Pokédex.
{+Prinplouf@46,34} À qui est ce détail ? | Prinplouf | Tiplouf | Flobio | Babimanta | Tritosor // Pokémon Pingouin, type Eau, n° 394 du Pokédex.
{+Téraclope@39,62} À qui est ce détail ? | Téraclope | Noctunoir | Motisma | Spiritomb | Grodrive // Pokémon Appel, type Spectre, n° 356 du Pokédex.
{+Colhomard@48,73} À qui est ce détail ? | Colhomard | Écrapince | Luminéon | Barpau | Prinplouf // Pokémon Crapule, type Eau et Ténèbres, n° 342 du Pokédex.
{+Terhal@61,50} À qui est ce détail ? | Terhal | Métang | Créfadet | Lucario | Jirachi // Pokémon Boulefer, type Acier et Psy, n° 374 du Pokédex.
{+Méditikka@44,56} À qui est ce détail ? | Méditikka | Charmina | Lucario | Créfollet | Simiabraz // Pokémon Méditation, type Combat et Psy, n° 307 du Pokédex.
{+Ouisticram@41,46} À qui est ce détail ? | Ouisticram | Simiabraz | Chamallot | Heatran | Braségali // Pokémon Chimpanzé, type Feu, n° 390 du Pokédex.
{+Cheniselle@44,54} À qui est ce détail ? | Cheniselle | Papilord | Rosélia | Charmillon | Anorith // Pokémon Ver Caché, type Insecte et Plante, n° 413 du Pokédex.
{+Tarinor@47,49} À qui est ce détail ? | Tarinor | Tarinorme | Vacilys | Kranidos | Séléroc // Pokémon Boussole, type Roche, n° 299 du Pokédex.
{+Relicanth@60,50} À qui est ce détail ? | Relicanth | Charkos | Arakdo | Tarinor | Wailmer // Pokémon Longévité, type Eau et Roche, n° 369 du Pokédex.
{+Giratina@44,38} À qui est ce détail ? | Giratina | Baudrive | Altaria | Carchacrok | Ténéfix // Pokémon Renégat, type Spectre et Dragon, n° 487 du Pokédex.
{+Arceus@49,62} À qui est ce détail ? | Arceus | Azurill | Regigigas | Coudlangue | Brouhabam // Pokémon Alpha, type Normal, n° 493 du Pokédex.
{+Altaria@36,46} À qui est ce détail ? | Altaria | Tylton | Latios | Étourmi | Goélise // Pokémon Virevolteur, type Dragon et Vol, n° 334 du Pokédex.
{+Spinda@42,44} À qui est ce détail ? | Spinda | Regigigas | Castorno | Zigzaton | Chaglam // Pokémon Panda Tache, type Normal, n° 327 du Pokédex.
{+Rhinastoc@43,38} À qui est ce détail ? | Rhinastoc | Vibraninf | Solaroc | Camérupt | Tarinorme // Pokémon Perceur, type Sol et Roche, n° 464 du Pokédex.
{+Phione@24,60} À qui est ce détail ? | Phione | Manaphy | Colhomard | Palkia | Carvanha // Pokémon Dérivenmer, type Eau, n° 489 du Pokédex.
{+Galeking@36,24} À qui est ce détail ? | Galeking | Galekid | Solaroc | Charkos | Anorith // Pokémon Armurfer, type Acier et Roche, n° 306 du Pokédex.
{+Armaldo@34,27} À qui est ce détail ? | Armaldo | Anorith | Solaroc | Cheniselle | Ningale // Pokémon Blindage, type Roche et Insecte, n° 348 du Pokédex.
{+Carchacrok@45,52} À qui est ce détail ? | Carchacrok | Griknot | Barloche | Laggron | Barbicha // Pokémon Supersonic, type Dragon et Sol, n° 445 du Pokédex.
{+Heatran@41,43} À qui est ce détail ? | Heatran | Archéomire | Braségali | Galifeu | Galegon // Pokémon Caldeira, type Feu et Acier, n° 485 du Pokédex.
{+Jirachi@50,62} À qui est ce détail ? | Jirachi | Tarinorme | Solaroc | Métang | Korillon // Pokémon Souhait, type Acier et Psy, n° 385 du Pokédex.
{+Écrapince@64,72} À qui est ce détail ? | Écrapince | Colhomard | Kaimorse | Phogleur | Mustébouée // Pokémon Brute, type Eau, n° 341 du Pokédex.
{+Avaltout@48,48} À qui est ce détail ? | Avaltout | Gloupti | Rosélia | Moufouette | Coatox // Pokémon Sac Poison, type Poison, n° 317 du Pokédex.
{+Apitrini@46,50} À qui est ce détail ? | Apitrini | Apireine | Mélokrik | Chenipotte | Baudrive // Pokémon Miniabeille, type Insecte et Vol, n° 415 du Pokédex.
{+Groudon@50,49} À qui est ce détail ? | Groudon | Laggron | Torterra | Camérupt | Hippopotas // Pokémon Continent, type Sol, n° 383 du Pokédex.
{+Vigoroth@36,56} À qui est ce détail ? | Vigoroth | Monaflèmit | Mangriff | Ramboum | Nirondelle // Pokémon Turbusinge, type Normal, n° 288 du Pokédex.
{+Carmache@62,60} À qui est ce détail ? | Carmache | Griknot | Tritosor | Palkia | Latias // Pokémon Caverne, type Dragon et Sol, n° 444 du Pokédex.
{+Okéoké@45,52} À qui est ce détail ? | Okéoké | Mime Jr. | Archéodong | Gallame | Métang // Pokémon Ravi, type Psy, n° 360 du Pokédex.
{+Rozbouton@46,77} À qui est ce détail ? | Rozbouton | Roserade | Avaltout | Torterra | Jungko // Pokémon Bourgeon, type Plante et Poison, n° 406 du Pokédex.
{+Noctunoir@52,37} À qui est ce détail ? | Noctunoir | Téraclope | Ténéfix | Munja | Spiritomb // Pokémon Mainpince, type Spectre, n° 477 du Pokédex.
{+Ludicolo@45,44} À qui est ce détail ? | Ludicolo | Lombre | Kaimorse | Luminéon | Blizzi // Pokémon Insouciant, type Eau et Plante, n° 272 du Pokédex.
{+Coquiperl@28,76} À qui est ce détail ? | Coquiperl | Serpang | Laggron | Pingoléon | Castorno // Pokémon Bivalve, type Eau, n° 366 du Pokédex.
{+Pachirisu@34,60} À qui est ce détail ? | Pachirisu | Élecsprint | Négapi | Dynavolt | Posipi // Pokémon Écurélec, type Électrik, n° 417 du Pokédex.
{+Boskara@26,61} À qui est ce détail ? | Boskara | Tortipouss | Lombre | Cacturne | Nénupiot // Pokémon Bosquet, type Plante, n° 388 du Pokédex.
{+Cacnea@44,46} À qui est ce détail ? | Cacnea | Cacturne | Tortipouss | Lombre | Pifeuil // Pokémon Cactus, type Plante, n° 331 du Pokédex.
{+Lilia@52,48} À qui est ce détail ? | Lilia | Vacilys | Boskara | Relicanth | Nénupiot // Pokémon Lis d'Eau, type Roche et Plante, n° 345 du Pokédex.
{+Korillon@20,69} À qui est ce détail ? | Korillon | Éoko | Archéodong | Deoxys | Latias // Pokémon Clochette, type Psy, n° 433 du Pokédex.
{+Coatox@46,44} À qui est ce détail ? | Coatox | Cradopaud | Braségali | Riolu | Gallame // Pokémon Toxique, type Poison et Combat, n° 454 du Pokédex.
{+Chaffreux@68,50} À qui est ce détail ? | Chaffreux | Chaglam | Monaflèmit | Tylton | Coudlangue // Pokémon Chatigre, type Normal, n° 432 du Pokédex.
{+Luxray@20,38} À qui est ce détail ? | Luxray | Luxio | Négapi | Motisma | Pachirisu // Pokémon Brillœil, type Électrik, n° 405 du Pokédex.
{+Étourvol@42,46} À qui est ce détail ? | Étourvol | Étourmi | Chaglam | Togekiss | Keunotor // Pokémon Étourneau, type Normal et Vol, n° 397 du Pokédex.
{+Ptiravi@36,62} À qui est ce détail ? | Ptiravi | Étourvol | Hélédelle | Goinfrex | Linéon // Pokémon Maisonjouet, type Normal, n° 440 du Pokédex.
{+Archéomire@42,50} À qui est ce détail ? | Archéomire | Archéodong | Korillon | Terhal | Dinoclier // Pokémon Bronze, type Acier et Psy, n° 436 du Pokédex.
{+Étouraptor@30,34} À qui est ce détail ? | Étouraptor | Étourvol | Azurill | Goélise | Rayquaza // Pokémon Rapace, type Normal et Vol, n° 398 du Pokédex.
{+Métang@76,44} À qui est ce détail ? | Métang | Métalosse | Galekid | Mysdibule | Créhelf // Pokémon Pincefer, type Acier et Psy, n° 375 du Pokédex.
{+Élekable@38,43} À qui est ce détail ? | Élekable | Posipi | Motisma | Luxio | Luxray // Pokémon Foudrélec, type Électrik, n° 466 du Pokédex.
{+Kaimorse@23,25} À qui est ce détail ? | Kaimorse | Phogleur | Carvanha | Givrali | Barbicha // Pokémon Brise Glace, type Glace et Eau, n° 365 du Pokédex.
{+Arcko@38,33} À qui est ce détail ? | Arcko | Jungko | Grainipiot | Lilia | Vacilys // Pokémon Bois Gecko, type Plante, n° 252 du Pokédex.
{+Regirock@45,28} À qui est ce détail ? | Regirock | Galeking | Manzaï | Lilia | Solaroc // Pokémon Pic Rocheux, type Roche, n° 377 du Pokédex.
{+Corboss@44,40} À qui est ce détail ? | Corboss | Rayquaza | Drascore | Togekiss | Grodrive // Pokémon Big Boss, type Ténèbres et Vol, n° 430 du Pokédex.
{+Babimanta@36,56} À qui est ce détail ? | Babimanta | Étourmi | Barloche | Ludicolo | Manaphy // Pokémon Cervolant, type Eau et Vol, n° 458 du Pokédex.
{+Kecleon@34,31} À qui est ce détail ? | Kecleon | Mangriff | Monaflèmit | Nirondelle | Chaglam // Pokémon Multicolor, type Normal, n° 352 du Pokédex.
{+Maganon@32,41} À qui est ce détail ? | Maganon | Camérupt | Braségali | Chamallot | Galifeu // Pokémon Explosion, type Feu, n° 467 du Pokédex.
{+Mustéflott@39,39} À qui est ce détail ? | Mustéflott | Mustébouée | Tiplouf | Laggron | Barpau // Pokémon Aquabelette, type Eau, n° 419 du Pokédex.
{+Hélédelle@22,34} À qui est ce détail ? | Hélédelle | Nirondelle | Scorvol | Étourmi | Étouraptor // Pokémon Hirondelle, type Normal et Vol, n° 277 du Pokédex.
{+Mustébouée@52,52} À qui est ce détail ? | Mustébouée | Mustéflott | Luminéon | Pingoléon | Sancoki // Pokémon Aquabelette, type Eau, n° 418 du Pokédex.
{+Absol@60,34} À qui est ce détail ? | Absol | Corboss | Spiritomb | Carvanha | Darkrai // Pokémon Désastre, type Ténèbres, n° 359 du Pokédex.
{+Sharpedo@34,54} À qui est ce détail ? | Sharpedo | Carvanha | Bekipan | Écayon | Serpang // Pokémon Brutal, type Eau et Ténèbres, n° 319 du Pokédex.
{+Registeel@45,34} À qui est ce détail ? | Registeel | Lucario | Tarinorme | Archéomire | Jirachi // Pokémon Fer, type Acier, n° 379 du Pokédex.
{+Vortente@47,40} À qui est ce détail ? | Vortente | Ceribou | Lilia | Massko | Rozbouton // Pokémon Chopinsecte, type Plante, n° 455 du Pokédex.
{+Jungko@48,58} À qui est ce détail ? | Jungko | Massko | Chapignon | Cheniselle | Blizzaroi // Pokémon Forêt, type Plante, n° 254 du Pokédex.
{+Élecsprint@42,52} À qui est ce détail ? | Élecsprint | Dynavolt | Posipi | Pachirisu | Magnézone // Pokémon Décharge, type Électrik, n° 310 du Pokédex.
{+Tropius@62,40} À qui est ce détail ? | Tropius | Nirondelle | Cheniselle | Vacilys | Togekiss // Pokémon Fruit, type Plante et Vol, n° 357 du Pokédex.
{+Archéodong@49,52} À qui est ce détail ? | Archéodong | Archéomire | Heatran | Métang | Cresselia // Pokémon Clochebronze, type Acier et Psy, n° 437 du Pokédex.
{+Ningale@58,46} À qui est ce détail ? | Ningale | Ninjask | Cheniti | Tritosor | Laggron // Pokémon Apprenti, type Insecte et Sol, n° 290 du Pokédex.
{+Crikzik@40,64} À qui est ce détail ? | Crikzik | Mélokrik | Lumivole | Yanmega | Charmillon // Pokémon Criquet, type Insecte, n° 401 du Pokédex.
{+Drackhaus@26,58} À qui est ce détail ? | Drackhaus | Drattak | Dialga | Palkia | Griknot // Pokémon Endurant, type Dragon, n° 372 du Pokédex.
{+Simiabraz@40,38} À qui est ce détail ? | Simiabraz | Ouisticram | Cradopaud | Camérupt | Hariyama // Pokémon Flamme, type Feu et Combat, n° 392 du Pokédex.
{+Chenipotte@42,77} À qui est ce détail ? | Chenipotte | Blindalys | Ningale | Armaldo | Apitrini // Pokémon Ver, type Insecte, n° 265 du Pokédex.
{+Grahyèna@29,38} À qui est ce détail ? | Grahyèna | Medhyèna | Tengalice | Pifeuil | Colhomard // Pokémon Morsure, type Ténèbres, n° 262 du Pokédex.
{+Mime Jr.@42,61} À qui est ce détail ? | Mime Jr. | Créfadet | Azurill | Gallame | Méditikka // Pokémon Mime, type Psy et Fée, n° 439 du Pokédex.
{+Zigzaton@53,46} À qui est ce détail ? | Zigzaton | Linéon | Brouhabam | Coudlangue | Chaglam // Pokémon Petit Raton, type Normal, n° 263 du Pokédex.
{+Phyllali@29,34} À qui est ce détail ? | Phyllali | Givrali | Bouldeneu | Torterra | Balignon // Pokémon Verdoyant, type Plante, n° 470 du Pokédex.
{+Morphéo@38,54} À qui est ce détail ? | Morphéo | Vigoroth | Pijako | Keunotor | Goinfrex // Pokémon Climat, type Normal, n° 351 du Pokédex.
{+Barbicha@26,59} À qui est ce détail ? | Barbicha | Barloche | Phione | Bekipan | Carvanha // Pokémon Barbillon, type Eau et Sol, n° 340 du Pokédex.
{+Coudlangue@36,70} À qui est ce détail ? | Coudlangue | Morphéo | Castorno | Mangriff | Linéon // Pokémon Lécheur, type Normal, n° 463 du Pokédex.
{+Castorno@62,31} À qui est ce détail ? | Castorno | Keunotor | Pingoléon | Laggron | Manaphy // Pokémon Castor, type Normal et Eau, n° 400 du Pokédex.
{+Bastiodon@54,58} À qui est ce détail ? | Bastiodon | Dinoclier | Galeking | Manzaï | Tarinor // Pokémon Bouclier, type Roche et Acier, n° 411 du Pokédex.
{+Barpau@58,58} À qui est ce détail ? | Barpau | Milobellus | Coquiperl | Luminéon | Mustéflott // Pokémon Poisson, type Eau, n° 349 du Pokédex.
{+Négapi@36,70} À qui est ce détail ? | Négapi | Élecsprint | Magnézone | Pachirisu | Motisma // Pokémon Acclameur, type Électrik, n° 312 du Pokédex.
{+Mysdibule@51,57} À qui est ce détail ? | Mysdibule | Métalosse | Métang | Dialga | Tarinorme // Pokémon Trompeur, type Acier et Fée, n° 303 du Pokédex.
{+Roserade@44,44} À qui est ce détail ? | Roserade | Rozbouton | Rapion | Ceriflor | Moufouette // Pokémon Bouquet, type Plante et Poison, n° 407 du Pokédex.
{+Flobio@56,46} À qui est ce détail ? | Flobio | Gobou | Colhomard | Manaphy | Luminéon // Pokémon Poissonboue, type Eau et Sol, n° 259 du Pokédex.
{+Laggron@38,38} À qui est ce détail ? | Laggron | Gobou | Hippodocus | Chamallot | Barpau // Pokémon Poissonboue, type Eau et Sol, n° 260 du Pokédex.
{+Rapion@42,67} À qui est ce détail ? | Rapion | Drascore | Apireine | Ninjask | Cradopaud // Pokémon Scorpion, type Poison et Insecte, n° 451 du Pokédex.
{+Charkos@66,34} À qui est ce détail ? | Charkos | Kranidos | Anorith | Galekid | Manzaï // Pokémon Coud'Boule, type Roche, n° 409 du Pokédex.
{+Mangriff@40,46} À qui est ce détail ? | Mangriff | Skitty | Coudlangue | Azurill | Pijako // Pokémon Chat Furet, type Normal, n° 335 du Pokédex.
{+Latias@38,58} À qui est ce détail ? | Latias | Rayquaza | Kaorine | Créfadet | Méditikka // Pokémon Éon, type Dragon et Psy, n° 380 du Pokédex.
{+Solaroc@42,55} À qui est ce détail ? | Solaroc | Latios | Kaorine | Lilia | Regirock // Pokémon Météorite, type Roche et Psy, n° 338 du Pokédex.
{+Mammochon@53,38} À qui est ce détail ? | Mammochon | Hippodocus | Obalie | Carchacrok | Torterra // Pokémon Deudéfenses, type Glace et Sol, n° 473 du Pokédex.
{+Manaphy@35,53} À qui est ce détail ? | Manaphy | Phione | Lombre | Kyogre | Tritosor // Pokémon Voyagenmer, type Eau, n° 490 du Pokédex.
{+Spiritomb@48,56} À qui est ce détail ? | Spiritomb | Sharpedo | Munja | Cacturne | Absol // Pokémon Interdit, type Spectre et Ténèbres, n° 442 du Pokédex.
{+Monaflèmit@68,44} À qui est ce détail ? | Monaflèmit | Vigoroth | Chuchmur | Linéon | Ptiravi // Pokémon Fainéant, type Normal, n° 289 du Pokédex.
{+Branette@42,50} À qui est ce détail ? | Branette | Polichombr | Magirêve | Téraclope | Momartik // Pokémon Marionnette, type Spectre, n° 354 du Pokédex.
{+Porygon-Z@56,41} À qui est ce détail ? | Porygon-Z | Azurill | Brouhabam | Keunotor | Pijako // Pokémon Virtuel, type Normal, n° 474 du Pokédex.
{+Dialga@56,55} À qui est ce détail ? | Dialga | Archéomire | Bastiodon | Registeel | Pingoléon // Pokémon Temps, type Acier et Dragon, n° 483 du Pokédex.
{+Camérupt@72,47} À qui est ce détail ? | Camérupt | Chamallot | Griknot | Simiabraz | Flobio // Pokémon Éruption, type Feu et Sol, n° 323 du Pokédex.
{+Regigigas@48,36} À qui est ce détail ? | Regigigas | Delcatty | Castorno | Mangriff | Nirondelle // Pokémon Prodigieux, type Normal, n° 486 du Pokédex.
{+Chamallot@32,21} À qui est ce détail ? | Chamallot | Camérupt | Ningale | Chartor | Balbuto // Pokémon Engourdi, type Feu et Sol, n° 322 du Pokédex.
{+Muciole@40,44} À qui est ce détail ? | Muciole | Chenipotte | Maskadra | Ningale | Cheniselle // Pokémon Luciole, type Insecte, n° 313 du Pokédex.
{+Brouhabam@34,64} À qui est ce détail ? | Brouhabam | Ramboum | Chaglam | Étourvol | Ptiravi // Pokémon Bruit Sourd, type Normal, n° 295 du Pokédex.
{+Gloupti@34,49} À qui est ce détail ? | Gloupti | Avaltout | Moufflair | Papinox | Drascore // Pokémon Estomac, type Poison, n° 316 du Pokédex.
{+Grodrive@42,49} À qui est ce détail ? | Grodrive | Baudrive | Yanmega | Magirêve | Togekiss // Pokémon Ballon, type Spectre et Vol, n° 426 du Pokédex.
{+Rosélia@50,39} À qui est ce détail ? | Rosélia | Roserade | Vortente | Massko | Balignon // Pokémon Épine, type Plante et Poison, n° 315 du Pokédex.
{+Kirlia@45,41} À qui est ce détail ? | Kirlia | Gallame | Jirachi | Méditikka | Mysdibule // Pokémon Émotion, type Psy et Fée, n° 281 du Pokédex.
{+Serpang@22,66} À qui est ce détail ? | Serpang | Rosabyss | Bekipan | Relicanth | Wailord // Pokémon Abysse, type Eau, n° 367 du Pokédex.
{+Poussifeu@39,58} À qui est ce détail ? | Poussifeu | Galifeu | Chimpenfeu | Camérupt | Braségali // Pokémon Poussin, type Feu, n° 255 du Pokédex.
{+Medhyèna@32,30} À qui est ce détail ? | Medhyèna | Grahyèna | Ténéfix | Corboss | Moufouette // Pokémon Morsure, type Ténèbres, n° 261 du Pokédex.
{+Phogleur@66,32} À qui est ce détail ? | Phogleur | Obalie | Regice | Mustébouée | Kyogre // Pokémon Roule Boule, type Glace et Eau, n° 364 du Pokédex.
{+Lockpin@48,32} À qui est ce détail ? | Lockpin | Laporeille | Morphéo | Castorno | Spinda // Pokémon Lapin, type Normal, n° 428 du Pokédex.
{+Darkrai@48,52} À qui est ce détail ? | Darkrai | Carvanha | Dimoret | Cacturne | Absol // Pokémon Noirtotal, type Ténèbres, n° 491 du Pokédex.
{+Drattak@43,62} À qui est ce détail ? | Drattak | Drackhaus | Apitrini | Latias | Libégon // Pokémon Dragon, type Dragon et Vol, n° 373 du Pokédex.
{+Scorvol@50,36} À qui est ce détail ? | Scorvol | Babimanta | Charmillon | Rhinastoc | Rayquaza // Pokémon Scorpicroc, type Sol et Vol, n° 472 du Pokédex.
{+Dimoret@45,38} À qui est ce détail ? | Dimoret | Stalgamin | Oniglali | Obalie | Kaimorse // Pokémon Grifacérée, type Ténèbres et Glace, n° 461 du Pokédex.
{+Chapignon@36,58} À qui est ce détail ? | Chapignon | Balignon | Vortente | Vacilys | Makuhita // Pokémon Champignon, type Plante et Combat, n° 286 du Pokédex.
{+Posipi@40,62} À qui est ce détail ? | Posipi | Négapi | Lixy | Luxio | Dynavolt // Pokémon Acclameur, type Électrik, n° 311 du Pokédex.
{+Cheniti@48,54} À qui est ce détail ? | Cheniti | Papilord | Arakdo | Armaldo | Armulys // Pokémon Ver Caché, type Insecte, n° 412 du Pokédex.
{+Cresselia@52,68} À qui est ce détail ? | Cresselia | Métang | Kirlia | Korillon | Créhelf // Pokémon Lunaire, type Psy, n° 488 du Pokédex.
{+Bouldeneu@48,52} À qui est ce détail ? | Bouldeneu | Massko | Tropius | Ceribou | Cacturne // Pokémon Vigne, type Plante, n° 465 du Pokédex.
{+Apireine@50,72} À qui est ce détail ? | Apireine | Apitrini | Ninjask | Charmillon | Étourmi // Pokémon Ruche, type Insecte et Vol, n° 416 du Pokédex.
{+Balignon@68,62} À qui est ce détail ? | Balignon | Chapignon | Jungko | Blizzi | Arcko // Pokémon Champignon, type Plante, n° 285 du Pokédex.
{+Parecool@35,56} À qui est ce détail ? | Parecool | Monaflèmit | Linéon | Spinda | Étourmi // Pokémon Flâneur, type Normal, n° 287 du Pokédex.
{+Goinfrex@54,46} À qui est ce détail ? | Goinfrex | Keunotor | Regigigas | Parecool | Brouhabam // Pokémon Goinfre, type Normal, n° 446 du Pokédex.
{+Yanmega@43,56} À qui est ce détail ? | Yanmega | Ningale | Mélokrik | Rapion | Charmillon // Pokémon Libellogre, type Insecte et Vol, n° 469 du Pokédex.
{+Drascore@63,54} À qui est ce détail ? | Drascore | Rapion | Dimoret | Gloupti | Carvanha // Pokémon Scorpogre, type Poison et Ténèbres, n° 452 du Pokédex.
{+Galekid@40,48} À qui est ce détail ? | Galekid | Galeking | Mysdibule | Armaldo | Manzaï // Pokémon Armurfer, type Acier et Roche, n° 304 du Pokédex.
{Crikzik} De quel type est Crikzik ? | Insecte | Roche et Acier | Sol et Roche | Roche et Plante | Glace // Crikzik : Pokémon Criquet, type Insecte, n° 401 du Pokédex.
{Anorith} De quel type est Anorith ? | Roche et Insecte | Glace et Spectre | Spectre | Plante et Vol | Acier et Fée // Anorith : Pokémon Crustage, type Roche et Insecte, n° 347 du Pokédex.
{Méditikka} De quel type est Méditikka ? | Combat et Psy | Acier et Roche | Roche et Insecte | Sol et Vol | Acier et Dragon // Méditikka : Pokémon Méditation, type Combat et Psy, n° 307 du Pokédex.
{Chenipotte} De quel type est Chenipotte ? | Insecte | Électrik et Acier | Roche et Plante | Acier | Eau et Sol // Chenipotte : Pokémon Ver, type Insecte, n° 265 du Pokédex.
{Stalgamin} De quel type est Stalgamin ? | Glace | Eau et Plante | Feu | Insecte et Sol | Normal // Stalgamin : Pokémon Capuche, type Glace, n° 361 du Pokédex.
{Serpang} De quel type est Serpang ? | Eau | Ténèbres et Vol | Spectre et Dragon | Normal et Vol | Acier et Psy // Serpang : Pokémon Abysse, type Eau, n° 367 du Pokédex.
{Élecsprint} De quel type est Élecsprint ? | Électrik | Dragon | Poison et Insecte | Sol et Vol | Poison // Élecsprint : Pokémon Décharge, type Électrik, n° 310 du Pokédex.
{Lumivole} De quel type est Lumivole ? | Insecte | Dragon et Vol | Glace | Feu et Sol | Eau et Roche // Lumivole : Pokémon Luciole, type Insecte, n° 314 du Pokédex.
{Obalie} De quel type est Obalie ? | Glace et Eau | Spectre et Vol | Plante et Poison | Plante et Ténèbres | Eau // Obalie : Pokémon Clap Clap, type Glace et Eau, n° 363 du Pokédex.
{Groret} De quel type est Groret ? | Psy | Combat et Acier | Feu et Acier | Poison et Ténèbres | Spectre et Vol // Groret : Pokémon Magouilleur, type Psy, n° 326 du Pokédex.
{Azurill} De quel type est Azurill ? | Normal et Fée | Spectre | Acier | Insecte et Eau | Électrik et Acier // Azurill : Pokémon Point Polka, type Normal et Fée, n° 298 du Pokédex.
{Bekipan} De quel type est Bekipan ? | Eau et Vol | Eau | Psy et Combat | Sol et Psy | Sol // Bekipan : Pokémon Oiseaudo, type Eau et Vol, n° 279 du Pokédex.
{Coquiperl} De quel type est Coquiperl ? | Eau | Plante et Glace | Eau et Dragon | Poison | Acier et Dragon // Coquiperl : Pokémon Bivalve, type Eau, n° 366 du Pokédex.
{Tarinor} De quel type est Tarinor ? | Roche | Roche et Insecte | Eau et Acier | Eau et Vol | Feu // Tarinor : Pokémon Boussole, type Roche, n° 299 du Pokédex.
{Charmillon} De quel type est Charmillon ? | Insecte et Vol | Combat et Acier | Feu et Sol | Acier et Roche | Insecte et Eau // Charmillon : Pokémon Papillon, type Insecte et Vol, n° 267 du Pokédex.
{Téraclope} De quel type est Téraclope ? | Spectre | Plante | Sol et Vol | Plante et Ténèbres | Roche et Insecte // Téraclope : Pokémon Appel, type Spectre, n° 356 du Pokédex.
{Carmache} De quel type est Carmache ? | Dragon et Sol | Électrik | Insecte et Eau | Psy | Eau et Ténèbres // Carmache : Pokémon Caverne, type Dragon et Sol, n° 444 du Pokédex.
{Ramboum} De quel type est Ramboum ? | Normal | Eau et Roche | Glace et Sol | Combat | Sol et Roche // Ramboum : Pokémon Grosse Voix, type Normal, n° 294 du Pokédex.
{Lombre} De quel type est Lombre ? | Eau et Plante | Électrik et Spectre | Insecte et Poison | Acier et Dragon | Eau et Sol // Lombre : Pokémon Jovial, type Eau et Plante, n° 271 du Pokédex.
{Barbicha} De quel type est Barbicha ? | Eau et Sol | Acier et Fée | Combat et Psy | Glace et Spectre | Glace et Eau // Barbicha : Pokémon Barbillon, type Eau et Sol, n° 340 du Pokédex.
{Grainipiot} De quel type est Grainipiot ? | Plante | Eau et Ténèbres | Insecte et Plante | Insecte et Poison | Roche et Insecte // Grainipiot : Pokémon Gland, type Plante, n° 273 du Pokédex.
{Armulys} De quel type est Armulys ? | Insecte | Dragon et Sol | Combat et Psy | Plante et Poison | Spectre et Vol // Armulys : Pokémon Cocon, type Insecte, n° 266 du Pokédex.
{Rapion} De quel type est Rapion ? | Poison et Insecte | Roche et Plante | Combat | Eau | Sol // Rapion : Pokémon Scorpion, type Poison et Insecte, n° 451 du Pokédex.
{Monaflèmit} De quel type est Monaflèmit ? | Normal | Combat et Acier | Acier | Sol et Vol | Ténèbres et Vol // Monaflèmit : Pokémon Fainéant, type Normal, n° 289 du Pokédex.
{Rozbouton} De quel type est Rozbouton ? | Plante et Poison | Roche et Plante | Ténèbres et Spectre | Poison | Glace // Rozbouton : Pokémon Bourgeon, type Plante et Poison, n° 406 du Pokédex.
{Colhomard} De quel type est Colhomard ? | Eau et Ténèbres | Glace et Eau | Poison et Insecte | Insecte | Psy et Combat // Colhomard : Pokémon Crapule, type Eau et Ténèbres, n° 342 du Pokédex.
{Capidextre} De quel type est Capidextre ? | Normal | Fée et Vol | Ténèbres | Acier et Dragon | Normal et Eau // Capidextre : Pokémon Longqueue, type Normal, n° 424 du Pokédex.
{Tarinorme} De quel type est Tarinorme ? | Roche et Acier | Ténèbres et Glace | Acier | Dragon et Psy | Eau // Tarinorme : Pokémon Boussole, type Roche et Acier, n° 476 du Pokédex.
{Chaglam} De quel type est Chaglam ? | Normal | Eau et Acier | Insecte et Sol | Ténèbres et Glace | Psy et Fée // Chaglam : Pokémon Chafouin, type Normal, n° 431 du Pokédex.
{Chamallot} De quel type est Chamallot ? | Feu et Sol | Ténèbres et Spectre | Roche | Dragon et Vol | Insecte et Eau // Chamallot : Pokémon Engourdi, type Feu et Sol, n° 322 du Pokédex.
{Papilord} De quel type est Papilord ? | Insecte et Vol | Eau et Acier | Acier et Fée | Roche et Psy | Ténèbres et Glace // Papilord : Pokémon Phalène, type Insecte et Vol, n° 414 du Pokédex.
{Mustéflott} De quel type est Mustéflott ? | Eau | Électrik | Insecte et Sol | Dragon et Psy | Plante // Mustéflott : Pokémon Aquabelette, type Eau, n° 419 du Pokédex.
{Parecool} De quel type est Parecool ? | Normal | Plante et Poison | Normal et Fée | Roche | Glace et Sol // Parecool : Pokémon Flâneur, type Normal, n° 287 du Pokédex.
{Lilia} De quel type est Lilia ? | Roche et Plante | Roche | Eau et Ténèbres | Combat et Psy | Eau et Vol // Lilia : Pokémon Lis d'Eau, type Roche et Plante, n° 345 du Pokédex.
{Papinox} De quel type est Papinox ? | Insecte et Poison | Spectre | Roche et Psy | Acier et Roche | Dragon et Vol // Papinox : Pokémon Papipoison, type Insecte et Poison, n° 269 du Pokédex.
== a10 1
{Victini} Quel est ce Pokémon ? | Victini | Zygarde | Meltan | Félinferno | Rubombelle // Pokémon Victoire, type Psy et Feu, n° 494 du Pokédex.
{Vipélierre} Quel est ce Pokémon ? | Vipélierre | Trioxhydre | Majaspic | Météno | Morpeko // Pokémon Serpenterbe, type Plante, n° 495 du Pokédex.
{Lianaja} Quel est ce Pokémon ? | Lianaja | Tritonde | Fulgudog | Magearna | Gouroutan // Pokémon Serpenterbe, type Plante, n° 496 du Pokédex.
{Majaspic} Quel est ce Pokémon ? | Majaspic | Chovsourir | Necrozma | Galvaran | Morpeko // Pokémon Majestueux, type Plante, n° 497 du Pokédex.
{Gruikui} Quel est ce Pokémon ? | Gruikui | Magearna | Grindur | Pyrobut | Brutalibré // Pokémon Cochon Feu, type Feu, n° 498 du Pokédex.
{Grotichon} Quel est ce Pokémon ? | Grotichon | Théffroi | Croquine | Amagara | Guérilande // Pokémon Cochon Feu, type Feu et Combat, n° 499 du Pokédex.
{Roitiflam} Quel est ce Pokémon ? | Roitiflam | Brutalibré | Magearna | Toxizap | Strassie // Pokémon Grochon Feu, type Feu et Combat, n° 500 du Pokédex.
{Moustillon} Quel est ce Pokémon ? | Moustillon | Venalgue | Gouroutan | Golemastoc | Hexadron // Pokémon Loutre, type Eau, n° 501 du Pokédex.
{Mateloutre} Quel est ce Pokémon ? | Mateloutre | Ponchiot | Cliticlic | Ouistempo | Archéduc // Pokémon Entraînement, type Eau, n° 502 du Pokédex.
{Clamiral} Quel est ce Pokémon ? | Clamiral | Roitiflam | Goupelin | Mélancolux | Némélios // Pokémon Dignitaire, type Eau, n° 503 du Pokédex.
{Ratentif} Quel est ce Pokémon ? | Ratentif | Boréas | Grotichon | Efflèche | Lézargus // Pokémon Espion, type Normal, n° 504 du Pokédex.
{Ponchiot} Quel est ce Pokémon ? | Ponchiot | Badabouin | Boguérisse | Desséliande | Fantyrm // Pokémon Chiot, type Normal, n° 506 du Pokédex.
{Mastouffe} Quel est ce Pokémon ? | Mastouffe | Strassie | Yveltal | Lapyro | Brutapode // Pokémon Magnanime, type Normal, n° 508 du Pokédex.
{Chacripan} Quel est ce Pokémon ? | Chacripan | Charmilly | Fulguris | Psystigri | Diancie // Pokémon Scélérat, type Ténèbres, n° 509 du Pokédex.
{Feuillajou} Quel est ce Pokémon ? | Feuillajou | Charibari | Yveltal | Magearna | Fulgudog // Pokémon Singe Herbe, type Plante, n° 511 du Pokédex.
{Flamajou} Quel est ce Pokémon ? | Flamajou | Boguérisse | Mygavolt | Silvallié | Hexadron // Pokémon Brûlant, type Feu, n° 513 du Pokédex.
{Flotajou} Quel est ce Pokémon ? | Flotajou | Ixon | Gorythmic | Venalgue | Gruikui // Pokémon Jet d'Eau, type Eau, n° 515 du Pokédex.
{Poichigeon} Quel est ce Pokémon ? | Poichigeon | Mucuscule | Badabouin | Togedemaru | Zygarde // Pokémon Tipigeon, type Normal et Vol, n° 519 du Pokédex.
{Déflaisan} Quel est ce Pokémon ? | Déflaisan | Desséliande | Tritonde | Chacripan | Pandespiègle // Pokémon Fier, type Normal et Vol, n° 521 du Pokédex.
{Zéblitz} Quel est ce Pokémon ? | Zéblitz | Duralugon | Fluvetin | Couaneton | Gorythmic // Pokémon Foudrélec, type Électrik, n° 523 du Pokédex.
{Chovsourir} Quel est ce Pokémon ? | Chovsourir | Golemastoc | Florges | Pyrobut | Crabagarre // Pokémon Chovsouris, type Psy et Vol, n° 527 du Pokédex.
{Rototaupe} Quel est ce Pokémon ? | Rototaupe | Kyurem | Pomdrapi | Galvaran | Trioxhydre // Pokémon Taupe, type Sol, n° 529 du Pokédex.
{Minotaupe} Quel est ce Pokémon ? | Minotaupe | Symbios | Boréas | Hexagel | Feunnec // Pokémon Souterrain, type Sol et Acier, n° 530 du Pokédex.
{Nanméouïe} Quel est ce Pokémon ? | Nanméouïe | Hexadron | Goupelin | Sapereau | Mélancolux // Pokémon Audition, type Normal, n° 531 du Pokédex.
{Tritonde} Quel est ce Pokémon ? | Tritonde | Pyronille | Golemastoc | Sucreine | Flamajou // Pokémon Têtard, type Eau, n° 535 du Pokédex.
{Larveyette} Quel est ce Pokémon ? | Larveyette | Sidérella | Cobaltium | Florges | Hexagel // Pokémon Couture, type Insecte et Plante, n° 540 du Pokédex.
{Manternel} Quel est ce Pokémon ? | Manternel | Limonde | Otarlette | Flabébé | Manglouton // Pokémon Précepteur, type Insecte et Plante, n° 542 du Pokédex.
{Brutapode} Quel est ce Pokémon ? | Brutapode | Félinferno | Grelaçon | Golemastoc | Funécire // Pokémon Mégaplopode, type Insecte et Poison, n° 545 du Pokédex.
{Doudouvet} Quel est ce Pokémon ? | Doudouvet | Ékaïser | Draïeul | Nucléos | Noacier // Pokémon Boule Coton, type Plante et Fée, n° 546 du Pokédex.
{Farfaduvet} Quel est ce Pokémon ? | Farfaduvet | Pitrouille | Golemastoc | Pomdrapi | Cliticlic // Pokémon Vole Vent, type Plante et Fée, n° 547 du Pokédex.
{Fragilady} Quel est ce Pokémon ? | Fragilady | Larméléon | Tutafeh | Sepiatop | Bargantua // Pokémon Chef-Fleur, type Plante, n° 549 du Pokédex.
{Bargantua} Quel est ce Pokémon ? | Bargantua | Mucuscule | Crabagarre | Lunala | Bacabouh // Pokémon Violent, type Eau, n° 550 du Pokédex.
{Mascaïman} Quel est ce Pokémon ? | Mascaïman | Trousselin | Efflèche | Rocabot | Fulgudog // Pokémon Croco Sable, type Sol et Ténèbres, n° 551 du Pokédex.
{Crocorible} Quel est ce Pokémon ? | Crocorible | Pomdrapi | Carapagos | Sepiatroce | Chovsourir // Pokémon Intimidation, type Sol et Ténèbres, n° 553 du Pokédex.
{Darumarond} Quel est ce Pokémon ? | Darumarond | Mimiqui | Plumeline | Palarticho | Nymphali // Pokémon Daruma, type Feu, n° 554 du Pokédex.
{Darumacho} Quel est ce Pokémon ? | Darumacho | Zekrom | Sidérella | Tokorico | Météno // Pokémon Enflammé, type Feu, n° 555 du Pokédex.
{Baggiguane} Quel est ce Pokémon ? | Baggiguane | Necrozma | Crèmy | Nigosier | Marisson // Pokémon Mue, type Ténèbres et Combat, n° 559 du Pokédex.
{Baggaïd} Quel est ce Pokémon ? | Baggaïd | Baggiguane | Goupelin | Lugulabre | Mastouffe // Pokémon Gang, type Ténèbres et Combat, n° 560 du Pokédex.
{Tutafeh} Quel est ce Pokémon ? | Tutafeh | Monorpale | Solochi | Chinchidou | Roitiflam // Pokémon Âme, type Spectre, n° 562 du Pokédex.
{Tutankafer} Quel est ce Pokémon ? | Tutankafer | Sepiatroce | Gorythmic | Brocélôme | Volcanion // Pokémon Cercueil, type Spectre, n° 563 du Pokédex.
{Carapagos} Quel est ce Pokémon ? | Carapagos | Baggiguane | Moustillon | Bacabouh | Nucléos // Pokémon Tortantique, type Eau et Roche, n° 564 du Pokédex.
{Arkéapti} Quel est ce Pokémon ? | Arkéapti | Golemastoc | Ouistempo | Strassie | Manglouton // Pokémon Oisancien, type Roche et Vol, n° 566 du Pokédex.
{Aéroptéryx} Quel est ce Pokémon ? | Aéroptéryx | Rongourmand | Solochi | Togedemaru | Coléodôme // Pokémon Oisancien, type Roche et Vol, n° 567 du Pokédex.
{Miamiasme} Quel est ce Pokémon ? | Miamiasme | Pyrax | Mateloutre | Wimessir | Roussil // Pokémon Sac Poubelle, type Poison, n° 568 du Pokédex.
{Zorua} Quel est ce Pokémon ? | Zorua | Cliticlic | Nigosier | Trioxhydre | Zacian // Pokémon Sombrenard, type Ténèbres, n° 570 du Pokédex.
{Zoroark} Quel est ce Pokémon ? | Zoroark | Flamiaou | Tritox | Furaiglon | Grillepattes // Pokémon Polymorfox, type Ténèbres, n° 571 du Pokédex.
{Chinchidou} Quel est ce Pokémon ? | Chinchidou | Emolga | Lapyro | Mastouffe | Kyurem // Pokémon Chinchilla, type Normal, n° 572 du Pokédex.
{Scrutella} Quel est ce Pokémon ? | Scrutella | Tokorico | Vaututrice | Pyronille | Zoroark // Pokémon Dévisageur, type Psy, n° 574 du Pokédex.
{Sidérella} Quel est ce Pokémon ? | Sidérella | Doudouvet | Nymphali | Coléodôme | Majaspic // Pokémon Cosmique, type Psy, n° 576 du Pokédex.
{Nucléos} Quel est ce Pokémon ? | Nucléos | Pyronille | Mucuscule | Pandarbare | Brocélôme // Pokémon Cellule, type Psy, n° 577 du Pokédex.
{Symbios} Quel est ce Pokémon ? | Symbios | Palarticho | Golemastoc | Pyrax | Strassie // Pokémon Multiplié, type Psy, n° 579 du Pokédex.
{Couaneton} Quel est ce Pokémon ? | Couaneton | Silvallié | Lunala | Viridium | Bargantua // Pokémon Oiseaudo, type Eau et Vol, n° 580 du Pokédex.
{Sorbébé} Quel est ce Pokémon ? | Sorbébé | Éthernatos | Fulgudog | Yveltal | Manternel // Pokémon Poudreuse, type Glace, n° 582 du Pokédex.
{Sorbouboul} Quel est ce Pokémon ? | Sorbouboul | Roitiflam | Solgaleo | Sucroquin | Grotichon // Pokémon Congère, type Glace, n° 584 du Pokédex.
{Vivaldaim} Quel est ce Pokémon ? | Vivaldaim | Polarhume | Zorua | Boréas | Mamanbo // Pokémon Saison, type Normal et Plante, n° 585 du Pokédex.
{Emolga} Quel est ce Pokémon ? | Emolga | Roitiflam | Manglouton | Lugulabre | Reshiram // Pokémon Pteromys, type Électrik et Vol, n° 587 du Pokédex.
{Carabing} Quel est ce Pokémon ? | Carabing | Pyrobut | Duralugon | Diancie | Sinistrail // Pokémon Carabe, type Insecte, n° 588 du Pokédex.
{Lançargot} Quel est ce Pokémon ? | Lançargot | Dedenne | Zéblitz | Sucreine | Yveltal // Pokémon Chevalier, type Insecte et Acier, n° 589 du Pokédex.
{Trompignon} Quel est ce Pokémon ? | Trompignon | Brutalibré | Archéduc | Psystigri | Boguérisse // Pokémon Champignon, type Plante et Poison, n° 590 du Pokédex.
{Gaulet} Quel est ce Pokémon ? | Gaulet | Verpom | Bargantua | Sepiatop | Larvibule // Pokémon Champignon, type Plante et Poison, n° 591 du Pokédex.
{Viskuse} Quel est ce Pokémon ? | Viskuse | Crabagarre | Boguérisse | Zekrom | Vaututrice // Pokémon Flottaison, type Eau et Spectre, n° 592 du Pokédex.
{Mamanbo} Quel est ce Pokémon ? | Mamanbo | Desséliande | Meltan | Badabouin | Farfaduvet // Pokémon Soigneur, type Eau, n° 594 du Pokédex.
{Statitik} Quel est ce Pokémon ? | Statitik | Dodoala | Bekaglaçon | Hexagel | Quartermac // Pokémon Crampon, type Insecte et Électrik, n° 595 du Pokédex.
{Mygavolt} Quel est ce Pokémon ? | Mygavolt | Vaututrice | Lucanon | Croquine | Desséliande // Pokémon Araclectrik, type Insecte et Électrik, n° 596 du Pokédex.
{Grindur} Quel est ce Pokémon ? | Grindur | Gruikui | Polarhume | Lanssorien | Rototaupe // Pokémon Graine Épine, type Plante et Acier, n° 597 du Pokédex.
{Noacier} Quel est ce Pokémon ? | Noacier | Ouistempo | Aéroptéryx | Gorythmic | Gaulet // Pokémon Boule Épine, type Plante et Acier, n° 598 du Pokédex.
{Tic} Quel est ce Pokémon ? | Tic | Météno | Zorua | Dedenne | Monorpale // Pokémon Engrenage, type Acier, n° 599 du Pokédex.
{Cliticlic} Quel est ce Pokémon ? | Cliticlic | Moustillon | Terrakium | Crabagarre | Crèmy // Pokémon Engrenage, type Acier, n° 601 du Pokédex.
{Funécire} Quel est ce Pokémon ? | Funécire | Grindur | Nounourson | Zeraora | Verpom // Pokémon Chandelle, type Spectre et Feu, n° 607 du Pokédex.
{Mélancolux} Quel est ce Pokémon ? | Mélancolux | Golemastoc | Gaulet | Polarhume | Mygavolt // Pokémon Lampe, type Spectre et Feu, n° 608 du Pokédex.
{Lugulabre} Quel est ce Pokémon ? | Lugulabre | Pomdrapi | Vivaldaim | Efflèche | Baggiguane // Pokémon Invitation, type Spectre et Feu, n° 609 du Pokédex.
{Coupenotte} Quel est ce Pokémon ? | Coupenotte | Rototaupe | Araqua | Grelaçon | Darumarond // Pokémon Crocs, type Dragon, n° 610 du Pokédex.
{Tranchodon} Quel est ce Pokémon ? | Tranchodon | Fragilady | Cliticlic | Viskuse | Némélios // Pokémon Hachomenton, type Dragon, n° 612 du Pokédex.
{Polarhume} Quel est ce Pokémon ? | Polarhume | Corvaillus | Crabagarre | Flambino | Limonde // Pokémon Gelé, type Glace, n° 613 du Pokédex.
{Polagriffe} Quel est ce Pokémon ? | Polagriffe | Feuillajou | Coléodôme | Roussil | Rongourmand // Pokémon Congelé, type Glace, n° 614 du Pokédex.
{Hexagel} Quel est ce Pokémon ? | Hexagel | Trousselin | Araqua | Tokorico | Sucreine // Pokémon Cristal, type Glace, n° 615 du Pokédex.
{Escargaume} Quel est ce Pokémon ? | Escargaume | Polarhume | Scrutella | Boguérisse | Lugulabre // Pokémon Escargot, type Insecte, n° 616 du Pokédex.
{Limonde} Quel est ce Pokémon ? | Limonde | Lougaroc | Bacabouh | Gueriaigle | Sinistrail // Pokémon Piège, type Sol et Électrik, n° 618 du Pokédex.
{Drakkarmin} Quel est ce Pokémon ? | Drakkarmin | Badabouin | Flamiaou | Denticrisse | Victini // Pokémon Caverne, type Dragon, n° 621 du Pokédex.
{Gringolem} Quel est ce Pokémon ? | Gringolem | Dunaja | Moustillon | Gorythmic | Sorbouboul // Pokémon Golem Ancien, type Sol et Spectre, n° 622 du Pokédex.
{Golemastoc} Quel est ce Pokémon ? | Golemastoc | Poulpaf | Mélancolux | Larveyette | Crèmy // Pokémon Golem Ancien, type Sol et Spectre, n° 623 du Pokédex.
{Furaiglon} Quel est ce Pokémon ? | Furaiglon | Charmilly | Fantyrm | Sorbébé | Pandespiègle // Pokémon Aiglon, type Normal et Vol, n° 627 du Pokédex.
{Gueriaigle} Quel est ce Pokémon ? | Gueriaigle | Escargaume | Amphinobi | Monorpale | Mucuscule // Pokémon Vaillant, type Normal et Vol, n° 628 du Pokédex.
{Vostourno} Quel est ce Pokémon ? | Vostourno | Flamiaou | Déflaisan | Rubombelle | Mimiqui // Pokémon Couche, type Ténèbres et Vol, n° 629 du Pokédex.
{Vaututrice} Quel est ce Pokémon ? | Vaututrice | Minotaupe | Marisson | Flamiaou | Pitrouille // Pokémon Vostour, type Ténèbres et Vol, n° 630 du Pokédex.
{Solochi} Quel est ce Pokémon ? | Solochi | Sucreine | Grelaçon | Genesect | Nymphali // Pokémon Rude, type Ténèbres et Dragon, n° 633 du Pokédex.
{Trioxhydre} Quel est ce Pokémon ? | Trioxhydre | Chinchidou | Strassie | Grenousse | Lançargot // Pokémon Brutal, type Ténèbres et Dragon, n° 635 du Pokédex.
{Pyronille} Quel est ce Pokémon ? | Pyronille | Meloetta | Chelours | Mamanbo | Goupelin // Pokémon Torche, type Insecte et Feu, n° 636 du Pokédex.
{Pyrax} Quel est ce Pokémon ? | Pyrax | Pyrobut | Mucuscule | Crabagarre | Pandarbare // Pokémon Soleil, type Insecte et Feu, n° 637 du Pokédex.
{Cobaltium} Quel est ce Pokémon ? | Cobaltium | Larméléon | Otaquin | Tritox | Mascaïman // Pokémon Cœur de Fer, type Acier et Combat, n° 638 du Pokédex.
{Terrakium} Quel est ce Pokémon ? | Terrakium | Polthégeist | Necrozma | Carapagos | Sorbouboul // Pokémon Grotte, type Roche et Combat, n° 639 du Pokédex.
{Viridium} Quel est ce Pokémon ? | Viridium | Flamajou | Gringolem | Lunala | Baggiguane // Pokémon Plaine Verte, type Plante et Combat, n° 640 du Pokédex.
{Boréas} Quel est ce Pokémon ? | Boréas | Zeraora | Déflaisan | Baggaïd | Exagide // Pokémon Tornade, type Vol, n° 641 du Pokédex.
{Fulguris} Quel est ce Pokémon ? | Fulguris | Dunaja | Salarsen | Vaututrice | Oratoria // Pokémon Foudroyeur, type Électrik et Vol, n° 642 du Pokédex.
{Reshiram} Quel est ce Pokémon ? | Reshiram | Sidérella | Vaututrice | Baggaïd | Ouistempo // Pokémon Blanc Réel, type Dragon et Feu, n° 643 du Pokédex.
{Zekrom} Quel est ce Pokémon ? | Zekrom | Torgamord | Zéblitz | Magearna | Flotajou // Pokémon Noir Idéal, type Dragon et Électrik, n° 644 du Pokédex.
{Démétéros} Quel est ce Pokémon ? | Démétéros | Amphinobi | Zygarde | Nucléos | Nanméouïe // Pokémon Fertilité, type Sol et Vol, n° 645 du Pokédex.
{Kyurem} Quel est ce Pokémon ? | Kyurem | Melmetal | Éthernatos | Marisson | Lézargus // Pokémon Frontière, type Dragon et Glace, n° 646 du Pokédex.
{Keldeo} Quel est ce Pokémon ? | Keldeo | Félinferno | Toxizap | Xerneas | Boumata // Pokémon Poulain, type Eau et Combat, n° 647 du Pokédex.
{Meloetta} Quel est ce Pokémon ? | Meloetta | Froussardine | Amagara | Concombaffe | Clamiral // Pokémon Mélodie, type Normal et Psy, n° 648 du Pokédex.
{Genesect} Quel est ce Pokémon ? | Genesect | Rongourmand | Concombaffe | Couafarel | Brutapode // Pokémon Paléozoïque, type Insecte et Acier, n° 649 du Pokédex.
{Marisson} Quel est ce Pokémon ? | Marisson | Dunaja | Duralugon | Ptyranidur | Limonde // Pokémon Bogue, type Plante, n° 650 du Pokédex.
{Boguérisse} Quel est ce Pokémon ? | Boguérisse | Grelaçon | Flambusard | Hélionceau | Passerouge // Pokémon Épinarmure, type Plante, n° 651 du Pokédex.
{Blindépique} Quel est ce Pokémon ? | Blindépique | Pomdrapi | Larveyette | Zorua | Flamajou // Pokémon Épinarmure, type Plante et Combat, n° 652 du Pokédex.
{Feunnec} Quel est ce Pokémon ? | Feunnec | Rubombelle | Ouistempo | Vorastérie | Goupilou // Pokémon Renard, type Feu, n° 653 du Pokédex.
{Roussil} Quel est ce Pokémon ? | Roussil | Lianaja | Ponchiot | Tritonde | Draïeul // Pokémon Renard, type Feu, n° 654 du Pokédex.
{Goupelin} Quel est ce Pokémon ? | Goupelin | Vipélierre | Angoliath | Solochi | Feunnec // Pokémon Renard, type Feu et Psy, n° 655 du Pokédex.
{Grenousse} Quel est ce Pokémon ? | Grenousse | Flamiaou | Charibari | Noacier | Brindibou // Pokémon Crapobulle, type Eau, n° 656 du Pokédex.
{Croâporal} Quel est ce Pokémon ? | Croâporal | Torgamord | Venalgue | Froussardine | Boguérisse // Pokémon Crapobulle, type Eau, n° 657 du Pokédex.
{Amphinobi} Quel est ce Pokémon ? | Amphinobi | Bekaglaçon | Goupilou | Yveltal | Mascaïman // Pokémon Ninja, type Eau et Ténèbres, n° 658 du Pokédex.
{Sapereau} Quel est ce Pokémon ? | Sapereau | Sinistrail | Viskuse | Flamajou | Tritox // Pokémon Fouisseur, type Normal, n° 659 du Pokédex.
{Passerouge} Quel est ce Pokémon ? | Passerouge | Voltoutou | Zacian | Sucreine | Escargaume // Pokémon Rougegorge, type Normal et Vol, n° 661 du Pokédex.
{Flambusard} Quel est ce Pokémon ? | Flambusard | Zéblitz | Exagide | Lanssorien | Bacabouh // Pokémon Fournaise, type Feu et Vol, n° 663 du Pokédex.
{Hélionceau} Quel est ce Pokémon ? | Hélionceau | Polarhume | Coléodôme | Badabouin | Vorastérie // Pokémon Lionceau, type Feu et Normal, n° 667 du Pokédex.
{Némélios} Quel est ce Pokémon ? | Némélios | Tic | Voltoutou | Vivaldaim | Grotichon // Pokémon Royal, type Feu et Normal, n° 668 du Pokédex.
{Flabébé} Quel est ce Pokémon ? | Flabébé | Passerouge | Diancie | Plumeline | Couafarel // Pokémon Uniflore, type Fée, n° 669 du Pokédex.
{Florges} Quel est ce Pokémon ? | Florges | Otarlette | Keldeo | Larméléon | Fluvetin // Pokémon Jardin, type Fée, n° 671 du Pokédex.
{Pandespiègle} Quel est ce Pokémon ? | Pandespiègle | Solochi | Froussardine | Croquine | Pyrobut // Pokémon Garnement, type Combat, n° 674 du Pokédex.
{Pandarbare} Quel est ce Pokémon ? | Pandarbare | Strassie | Ponchiot | Marisson | Pandespiègle // Pokémon Patibulaire, type Combat et Ténèbres, n° 675 du Pokédex.
{Couafarel} Quel est ce Pokémon ? | Couafarel | Sepiatroce | Denticrisse | Arkéapti | Lianaja // Pokémon Caniche, type Normal, n° 676 du Pokédex.
{Psystigri} Quel est ce Pokémon ? | Psystigri | Desséliande | Archéduc | Keldeo | Statitik // Pokémon Retenue, type Psy, n° 677 du Pokédex.
{Monorpale} Quel est ce Pokémon ? | Monorpale | Dodoala | Sepiatroce | Picassaut | Chovsourir // Pokémon Glaive, type Acier et Spectre, n° 679 du Pokédex.
{Exagide} Quel est ce Pokémon ? | Exagide | Boumata | Chapotus | Torgamord | Rongourmand // Pokémon Noble Lame, type Acier et Spectre, n° 681 du Pokédex.
{Fluvetin} Quel est ce Pokémon ? | Fluvetin | Gorythmic | Clamiral | Lanssorien | Bruyverne // Pokémon Fragrance, type Fée, n° 682 du Pokédex.
{Sucroquin} Quel est ce Pokémon ? | Sucroquin | Zorua | Nucléos | Viridium | Bazoucan // Pokémon Confiserie, type Fée, n° 684 du Pokédex.
{Sepiatop} Quel est ce Pokémon ? | Sepiatop | Majaspic | Némélios | Blindépique | Clamiral // Pokémon Rotation, type Ténèbres et Psy, n° 686 du Pokédex.
{Sepiatroce} Quel est ce Pokémon ? | Sepiatroce | Oratoria | Minisange | Rubombelle | Flambusard // Pokémon Révolution, type Ténèbres et Psy, n° 687 du Pokédex.
{Venalgue} Quel est ce Pokémon ? | Venalgue | Mimiqui | Boréas | Desséliande | Golemastoc // Pokémon Simulalgue, type Poison et Eau, n° 690 du Pokédex.
{Galvaran} Quel est ce Pokémon ? | Galvaran | Ponchiot | Amagara | Minotaupe | Pyrobut // Pokémon Générateur, type Électrik et Normal, n° 694 du Pokédex.
{Ptyranidur} Quel est ce Pokémon ? | Ptyranidur | Mygavolt | Fragilady | Picassaut | Diancie // Pokémon Prince, type Roche et Dragon, n° 696 du Pokédex.
{Amagara} Quel est ce Pokémon ? | Amagara | Archéduc | Lianaja | Mascaïman | Noacier // Pokémon Toundra, type Roche et Glace, n° 698 du Pokédex.
{Nymphali} Quel est ce Pokémon ? | Nymphali | Desséliande | Majaspic | Lézargus | Roussil // Pokémon Attachant, type Fée, n° 700 du Pokédex.
{Brutalibré} Quel est ce Pokémon ? | Brutalibré | Mygavolt | Carapagos | Manglouton | Sidérella // Pokémon Catcheur, type Combat et Vol, n° 701 du Pokédex.
{Dedenne} Quel est ce Pokémon ? | Dedenne | Diancie | Passerouge | Matoufeu | Flambino // Pokémon Antenne, type Électrik et Fée, n° 702 du Pokédex.
{Strassie} Quel est ce Pokémon ? | Strassie | Météno | Araqua | Cobaltium | Tritox // Pokémon Joyau, type Roche et Fée, n° 703 du Pokédex.
{Mucuscule} Quel est ce Pokémon ? | Mucuscule | Tiboudet | Statitik | Limonde | Magearna // Pokémon Mollusque, type Dragon, n° 704 du Pokédex.
{Muplodocus} Quel est ce Pokémon ? | Muplodocus | Polagriffe | Dodoala | Torgamord | Nucléos // Pokémon Dragon, type Dragon, n° 706 du Pokédex.
{Trousselin} Quel est ce Pokémon ? | Trousselin | Hoopa | Yveltal | Ponchiot | Malamandre // Pokémon Trousseau, type Acier et Fée, n° 707 du Pokédex.
{Brocélôme} Quel est ce Pokémon ? | Brocélôme | Crèmy | Malamandre | Meloetta | Coupenotte // Pokémon Souche, type Spectre et Plante, n° 708 du Pokédex.
{Desséliande} Quel est ce Pokémon ? | Desséliande | Cliticlic | Pandespiègle | Carapagos | Grotichon // Pokémon Vieillarbre, type Spectre et Plante, n° 709 du Pokédex.
{Pitrouille} Quel est ce Pokémon ? | Pitrouille | Diancie | Lézargus | Gorythmic | Solgaleo // Pokémon Citrouille, type Spectre et Plante, n° 710 du Pokédex.
{Grelaçon} Quel est ce Pokémon ? | Grelaçon | Bruyverne | Polthégeist | Carabing | Couaneton // Pokémon Glaçon, type Glace, n° 712 du Pokédex.
{Sonistrelle} Quel est ce Pokémon ? | Sonistrelle | Symbios | Diancie | Majaspic | Silvallié // Pokémon Ondes, type Vol et Dragon, n° 714 du Pokédex.
{Bruyverne} Quel est ce Pokémon ? | Bruyverne | Polthégeist | Bargantua | Golemastoc | Viskuse // Pokémon Ondes, type Vol et Dragon, n° 715 du Pokédex.
{Xerneas} Quel est ce Pokémon ? | Xerneas | Sucroquin | Larveyette | Mimiqui | Chelours // Pokémon Existence, type Fée, n° 716 du Pokédex.
{Yveltal} Quel est ce Pokémon ? | Yveltal | Couafarel | Mastouffe | Feuillajou | Grelaçon // Pokémon Annihilation, type Ténèbres et Vol, n° 717 du Pokédex.
{Zygarde} Quel est ce Pokémon ? | Zygarde | Matoufeu | Trompignon | Magearna | Crèmy // Pokémon Équilibre, type Dragon et Sol, n° 718 du Pokédex.
{Diancie} Quel est ce Pokémon ? | Diancie | Lucanon | Boguérisse | Passerouge | Limonde // Pokémon Joyau, type Roche et Fée, n° 719 du Pokédex.
{Hoopa} Quel est ce Pokémon ? | Hoopa | Golemastoc | Hexagel | Crèmy | Solgaleo // Pokémon Chenapan, type Psy et Spectre, n° 720 du Pokédex.
{Volcanion} Quel est ce Pokémon ? | Volcanion | Rocabot | Cliticlic | Minotaupe | Goupelin // Pokémon Vapeur, type Feu et Eau, n° 721 du Pokédex.
{Brindibou} Quel est ce Pokémon ? | Brindibou | Froussardine | Mimiqui | Berserkatt | Démétéros // Pokémon Plumefeuille, type Plante et Vol, n° 722 du Pokédex.
{Efflèche} Quel est ce Pokémon ? | Efflèche | Moustillon | Emolga | Pandarbare | Coléodôme // Pokémon Plum'acérée, type Plante et Vol, n° 723 du Pokédex.
{Archéduc} Quel est ce Pokémon ? | Archéduc | Chovsourir | Diancie | Aéroptéryx | Funécire // Pokémon Plumeflèche, type Plante et Spectre, n° 724 du Pokédex.
{Flamiaou} Quel est ce Pokémon ? | Flamiaou | Arkéapti | Boumata | Monorpale | Tutafeh // Pokémon Chat Feu, type Feu, n° 725 du Pokédex.
{Matoufeu} Quel est ce Pokémon ? | Matoufeu | Dunaja | Carabing | Lézargus | Duralugon // Pokémon Chat Feu, type Feu, n° 726 du Pokédex.
{Félinferno} Quel est ce Pokémon ? | Félinferno | Vaututrice | Palarticho | Mimiqui | Arkéapti // Pokémon Vil Catcheur, type Feu et Ténèbres, n° 727 du Pokédex.
{Otaquin} Quel est ce Pokémon ? | Otaquin | Ponchiot | Sepiatroce | Baggaïd | Manglouton // Pokémon Otarie, type Eau, n° 728 du Pokédex.
{Otarlette} Quel est ce Pokémon ? | Otarlette | Sorbébé | Darumarond | Gouroutan | Carapagos // Pokémon Starlette, type Eau, n° 729 du Pokédex.
{Oratoria} Quel est ce Pokémon ? | Oratoria | Nymphali | Corvaillus | Cliticlic | Necrozma // Pokémon Soliste, type Eau et Fée, n° 730 du Pokédex.
{Picassaut} Quel est ce Pokémon ? | Picassaut | Ouistempo | Baggaïd | Symbios | Diancie // Pokémon Pivert, type Normal et Vol, n° 731 du Pokédex.
{Bazoucan} Quel est ce Pokémon ? | Bazoucan | Tutafeh | Pomdrapi | Drakkarmin | Otaquin // Pokémon Canon, type Normal et Vol, n° 733 du Pokédex.
{Manglouton} Quel est ce Pokémon ? | Manglouton | Tranchodon | Minisange | Nigosier | Kyurem // Pokémon Patrouille, type Normal, n° 734 du Pokédex.
{Larvibule} Quel est ce Pokémon ? | Larvibule | Vaututrice | Silvallié | Grindur | Picassaut // Pokémon Larve, type Insecte, n° 736 du Pokédex.
{Lucanon} Quel est ce Pokémon ? | Lucanon | Larvibule | Mamanbo | Marisson | Sinistrail // Pokémon Scarabée, type Insecte et Électrik, n° 738 du Pokédex.
{Crabagarre} Quel est ce Pokémon ? | Crabagarre | Larméléon | Viridium | Lanssorien | Amagara // Pokémon Boxeur, type Combat, n° 739 du Pokédex.
{Plumeline} Quel est ce Pokémon ? | Plumeline | Grenousse | Ékaïser | Angoliath | Terrakium // Pokémon Danse, type Feu et Vol, n° 741 du Pokédex.
{Rubombelle} Quel est ce Pokémon ? | Rubombelle | Crabagarre | Mascaïman | Lapyro | Chovsourir // Pokémon Bombyle, type Insecte et Fée, n° 743 du Pokédex.
{Rocabot} Quel est ce Pokémon ? | Rocabot | Type:0 | Matoufeu | Larvibule | Gueriaigle // Pokémon Chiot, type Roche, n° 744 du Pokédex.
{Lougaroc} Quel est ce Pokémon ? | Lougaroc | Farfaduvet | Tutétékri | Théffroi | Tritonde // Pokémon Loup, type Roche, n° 745 du Pokédex.
{Froussardine} Quel est ce Pokémon ? | Froussardine | Feuillajou | Trompignon | Carapagos | Marisson // Pokémon Minipoisson, type Eau, n° 746 du Pokédex.
{Vorastérie} Quel est ce Pokémon ? | Vorastérie | Goupilou | Mateloutre | Desséliande | Gouroutan // Pokémon Cruel, type Poison et Eau, n° 747 du Pokédex.
{Tiboudet} Quel est ce Pokémon ? | Tiboudet | Nigosier | Fragilady | Badabouin | Hoopa // Pokémon Âne, type Sol, n° 749 du Pokédex.
{Araqua} Quel est ce Pokémon ? | Araqua | Efflèche | Symbios | Tic | Météno // Pokémon Aquabulle, type Eau et Insecte, n° 751 du Pokédex.
{Tritox} Quel est ce Pokémon ? | Tritox | Amphinobi | Grelaçon | Darumarond | Meloetta // Pokémon Toxilézard, type Poison et Feu, n° 757 du Pokédex.
{Malamandre} Quel est ce Pokémon ? | Malamandre | Tutafeh | Gringolem | Desséliande | Flambusard // Pokémon Toxilézard, type Poison et Feu, n° 758 du Pokédex.
{Nounourson} Quel est ce Pokémon ? | Nounourson | Denticrisse | Gringolem | Grotichon | Félinferno // Pokémon Gigoteur, type Normal et Combat, n° 759 du Pokédex.
{Chelours} Quel est ce Pokémon ? | Chelours | Amagara | Tokorico | Grenousse | Zorua // Pokémon Biscoteaux, type Normal et Combat, n° 760 du Pokédex.
{Croquine} Quel est ce Pokémon ? | Croquine | Doudouvet | Plumeline | Météno | Poichigeon // Pokémon Fruit, type Plante, n° 761 du Pokédex.
{Sucreine} Quel est ce Pokémon ? | Sucreine | Pandespiègle | Tiboudet | Solgaleo | Meloetta // Pokémon Fruit, type Plante, n° 763 du Pokédex.
{Guérilande} Quel est ce Pokémon ? | Guérilande | Roitiflam | Théffroi | Lougaroc | Grillepattes // Pokémon Tressefleur, type Fée, n° 764 du Pokédex.
{Gouroutan} Quel est ce Pokémon ? | Gouroutan | Cobaltium | Carapagos | Vipélierre | Crabagarre // Pokémon Grand Sage, type Normal et Psy, n° 765 du Pokédex.
{Quartermac} Quel est ce Pokémon ? | Quartermac | Lougaroc | Baggaïd | Croquine | Brindibou // Pokémon Coopération, type Combat, n° 766 du Pokédex.
{Bacabouh} Quel est ce Pokémon ? | Bacabouh | Cobaltium | Vaututrice | Flambino | Fulgudog // Pokémon Pâtéd'Sable, type Spectre et Sol, n° 769 du Pokédex.
{Concombaffe} Quel est ce Pokémon ? | Concombaffe | Bargantua | Mastouffe | Draïeul | Zekrom // Pokémon Holothurie, type Eau, n° 771 du Pokédex.
{Type:0} Quel est ce Pokémon ? | Type:0 | Mascaïman | Manternel | Nounourson | Darumarond // Pokémon Multigénome, type Normal, n° 772 du Pokédex.
{Silvallié} Quel est ce Pokémon ? | Silvallié | Brocélôme | Blindépique | Crocorible | Bacabouh // Pokémon Multigénome, type Normal, n° 773 du Pokédex.
{Météno} Quel est ce Pokémon ? | Météno | Denticrisse | Mastouffe | Minotaupe | Gorythmic // Pokémon Météore, type Roche et Vol, n° 774 du Pokédex.
{Dodoala} Quel est ce Pokémon ? | Dodoala | Fulguris | Desséliande | Arrozard | Amphinobi // Pokémon Rêveur, type Normal, n° 775 du Pokédex.
{Boumata} Quel est ce Pokémon ? | Boumata | Chapotus | Concombaffe | Grenousse | Goupilou // Pokémon Tortue Boum, type Feu et Dragon, n° 776 du Pokédex.
{Togedemaru} Quel est ce Pokémon ? | Togedemaru | Lucanon | Plumeline | Grillepattes | Bekaglaçon // Pokémon Roulenboule, type Électrik et Acier, n° 777 du Pokédex.
{Mimiqui} Quel est ce Pokémon ? | Mimiqui | Zéblitz | Dodoala | Amagara | Furaiglon // Pokémon Fantômasque, type Spectre et Fée, n° 778 du Pokédex.
{Denticrisse} Quel est ce Pokémon ? | Denticrisse | Keldeo | Sucroquin | Vostourno | Palarticho // Pokémon Grincedent, type Eau et Psy, n° 779 du Pokédex.
{Draïeul} Quel est ce Pokémon ? | Draïeul | Solgaleo | Némélios | Exagide | Dunaja // Pokémon Nonchalant, type Normal et Dragon, n° 780 du Pokédex.
{Sinistrail} Quel est ce Pokémon ? | Sinistrail | Archéduc | Baggiguane | Symbios | Diancie // Pokémon Varech, type Spectre et Plante, n° 781 du Pokédex.
{Ékaïser} Quel est ce Pokémon ? | Ékaïser | Zekrom | Exagide | Archéduc | Mamanbo // Pokémon Écailles, type Dragon et Combat, n° 784 du Pokédex.
{Tokorico} Quel est ce Pokémon ? | Tokorico | Lanssorien | Ixon | Chapotus | Boréas // Pokémon Tutélaire, type Électrik et Fée, n° 785 du Pokédex.
{Solgaleo} Quel est ce Pokémon ? | Solgaleo | Vipélierre | Mygavolt | Palarticho | Desséliande // Pokémon Halo Solaire, type Psy et Acier, n° 791 du Pokédex.
{Lunala} Quel est ce Pokémon ? | Lunala | Kyurem | Flotajou | Strassie | Nounourson // Pokémon Halo Lunaire, type Psy et Spectre, n° 792 du Pokédex.
{Necrozma} Quel est ce Pokémon ? | Necrozma | Carapagos | Ixon | Miamiasme | Rototaupe // Pokémon Prisme, type Psy, n° 800 du Pokédex.
{Magearna} Quel est ce Pokémon ? | Magearna | Mimiqui | Boumata | Bacabouh | Vostourno // Pokémon Artificiel, type Acier et Fée, n° 801 du Pokédex.
{Marshadow} Quel est ce Pokémon ? | Marshadow | Théffroi | Darumarond | Flamiaou | Kyurem // Pokémon Ombrefuge, type Combat et Spectre, n° 802 du Pokédex.
{Zeraora} Quel est ce Pokémon ? | Zeraora | Vivaldaim | Chelours | Couafarel | Sorbébé // Pokémon Vif Éclair, type Électrik, n° 807 du Pokédex.
{Meltan} Quel est ce Pokémon ? | Meltan | Diancie | Bazoucan | Pandespiègle | Couafarel // Pokémon Écrou, type Acier, n° 808 du Pokédex.
{Melmetal} Quel est ce Pokémon ? | Melmetal | Nounourson | Sapereau | Mamanbo | Vipélierre // Pokémon Écrou, type Acier, n° 809 du Pokédex.
{Ouistempo} Quel est ce Pokémon ? | Ouistempo | Tiboudet | Symbios | Mascaïman | Zéblitz // Pokémon Chimpanzé, type Plante, n° 810 du Pokédex.
{Badabouin} Quel est ce Pokémon ? | Badabouin | Tritonde | Manglouton | Boguérisse | Rongourmand // Pokémon Percussions, type Plante, n° 811 du Pokédex.
{Gorythmic} Quel est ce Pokémon ? | Gorythmic | Mastouffe | Quartermac | Charmilly | Larveyette // Pokémon Batteur, type Plante, n° 812 du Pokédex.
{Flambino} Quel est ce Pokémon ? | Flambino | Escargaume | Clamiral | Baggaïd | Moumouton // Pokémon Lapin, type Feu, n° 813 du Pokédex.
{Lapyro} Quel est ce Pokémon ? | Lapyro | Flambusard | Crèmy | Strassie | Psystigri // Pokémon Lapin, type Feu, n° 814 du Pokédex.
{Pyrobut} Quel est ce Pokémon ? | Pyrobut | Darumacho | Matoufeu | Fantyrm | Pomdrapi // Pokémon Buteur, type Feu, n° 815 du Pokédex.
{Larméléon} Quel est ce Pokémon ? | Larméléon | Sucroquin | Fulgudog | Funécire | Ixon // Pokémon Lézard'Eau, type Eau, n° 816 du Pokédex.
{Arrozard} Quel est ce Pokémon ? | Arrozard | Chinchidou | Chovsourir | Tutankafer | Lougaroc // Pokémon Lézard'Eau, type Eau, n° 817 du Pokédex.
{Lézargus} Quel est ce Pokémon ? | Lézargus | Archéduc | Berserkatt | Solgaleo | Quartermac // Pokémon Agent Secret, type Eau, n° 818 du Pokédex.
{Rongourmand} Quel est ce Pokémon ? | Rongourmand | Tutafeh | Marisson | Majaspic | Mateloutre // Pokémon Joufflu, type Normal, n° 819 du Pokédex.
{Minisange} Quel est ce Pokémon ? | Minisange | Ptyranidur | Démétéros | Ponchiot | Miamiasme // Pokémon Minoiseau, type Vol, n° 821 du Pokédex.
{Corvaillus} Quel est ce Pokémon ? | Corvaillus | Hoopa | Amphinobi | Chovsourir | Lézargus // Pokémon Corbeau, type Vol et Acier, n° 823 du Pokédex.
{Coléodôme} Quel est ce Pokémon ? | Coléodôme | Blindépique | Ixon | Voltoutou | Mastouffe // Pokémon Radôme, type Insecte et Psy, n° 825 du Pokédex.
{Goupilou} Quel est ce Pokémon ? | Goupilou | Amphinobi | Ékaïser | Fragilady | Lianaja // Pokémon Renard, type Ténèbres, n° 827 du Pokédex.
{Moumouton} Quel est ce Pokémon ? | Moumouton | Yveltal | Goupilou | Noacier | Minotaupe // Pokémon Mouton, type Normal, n° 831 du Pokédex.
{Torgamord} Quel est ce Pokémon ? | Torgamord | Florges | Type:0 | Fulgudog | Mygavolt // Pokémon Morsure, type Eau et Roche, n° 834 du Pokédex.
{Voltoutou} Quel est ce Pokémon ? | Voltoutou | Lucanon | Scrutella | Mastouffe | Efflèche // Pokémon Chiot, type Électrik, n° 835 du Pokédex.
{Fulgudog} Quel est ce Pokémon ? | Fulgudog | Tiboudet | Sinistrail | Mateloutre | Carapagos // Pokémon Chien, type Électrik, n° 836 du Pokédex.
{Verpom} Quel est ce Pokémon ? | Verpom | Otaquin | Fluvetin | Statitik | Feuillajou // Pokémon Nid Pomme, type Plante et Dragon, n° 840 du Pokédex.
{Pomdrapi} Quel est ce Pokémon ? | Pomdrapi | Palarticho | Reshiram | Toxizap | Fulgudog // Pokémon Ailes Pomme, type Plante et Dragon, n° 841 du Pokédex.
{Dratatin} Quel est ce Pokémon ? | Dratatin | Grelaçon | Desséliande | Tutankafer | Venalgue // Pokémon Jus Pomme, type Plante et Dragon, n° 842 du Pokédex.
{Dunaja} Quel est ce Pokémon ? | Dunaja | Vorastérie | Emolga | Larméléon | Xerneas // Pokémon Serpensable, type Sol, n° 843 du Pokédex.
{Nigosier} Quel est ce Pokémon ? | Nigosier | Polagriffe | Flotajou | Denticrisse | Zekrom // Pokémon Avaltouron, type Vol et Eau, n° 845 du Pokédex.
{Toxizap} Quel est ce Pokémon ? | Toxizap | Galvaran | Bacabouh | Darumarond | Chacripan // Pokémon Poupon, type Électrik et Poison, n° 848 du Pokédex.
{Salarsen} Quel est ce Pokémon ? | Salarsen | Gueriaigle | Flamajou | Sucroquin | Trousselin // Pokémon Punk, type Électrik et Poison, n° 849 du Pokédex.
{Grillepattes} Quel est ce Pokémon ? | Grillepattes | Théffroi | Vaututrice | Majaspic | Larveyette // Pokémon Calorifère, type Feu et Insecte, n° 850 du Pokédex.
{Poulpaf} Quel est ce Pokémon ? | Poulpaf | Nanméouïe | Nigosier | Pitrouille | Solochi // Pokémon Caprice, type Combat, n° 852 du Pokédex.
{Théffroi} Quel est ce Pokémon ? | Théffroi | Lucanon | Brocélôme | Muplodocus | Miamiasme // Pokémon Thé Noir, type Spectre, n° 854 du Pokédex.
{Polthégeist} Quel est ce Pokémon ? | Polthégeist | Chelours | Venalgue | Limonde | Victini // Pokémon Thé Noir, type Spectre, n° 855 du Pokédex.
{Chapotus} Quel est ce Pokémon ? | Chapotus | Draïeul | Trousselin | Boumata | Hoopa // Pokémon Serein, type Psy, n° 857 du Pokédex.
{Angoliath} Quel est ce Pokémon ? | Angoliath | Symbios | Chinchidou | Flabébé | Dodoala // Pokémon Gonflette, type Ténèbres et Fée, n° 861 du Pokédex.
{Ixon} Quel est ce Pokémon ? | Ixon | Lanssorien | Flambino | Desséliande | Fluvetin // Pokémon Barrage, type Ténèbres et Normal, n° 862 du Pokédex.
{Berserkatt} Quel est ce Pokémon ? | Berserkatt | Sapereau | Pitrouille | Fluvetin | Sorbébé // Pokémon Viking, type Acier, n° 863 du Pokédex.
{Palarticho} Quel est ce Pokémon ? | Palarticho | Nounourson | Flambusard | Flamiaou | Zacian // Pokémon Canard Fou, type Combat, n° 865 du Pokédex.
{Tutétékri} Quel est ce Pokémon ? | Tutétékri | Bruyverne | Marshadow | Viskuse | Mascaïman // Pokémon Rancune, type Sol et Spectre, n° 867 du Pokédex.
{Crèmy} Quel est ce Pokémon ? | Crèmy | Sepiatop | Salarsen | Météno | Mucuscule // Pokémon Crème, type Fée, n° 868 du Pokédex.
{Charmilly} Quel est ce Pokémon ? | Charmilly | Hexagel | Zéblitz | Angoliath | Fulgudog // Pokémon Crème, type Fée, n° 869 du Pokédex.
{Hexadron} Quel est ce Pokémon ? | Hexadron | Hexagel | Angoliath | Lapyro | Fulguris // Pokémon Escadron, type Combat, n° 870 du Pokédex.
{Frissonille} Quel est ce Pokémon ? | Frissonille | Zeraora | Roitiflam | Sonistrelle | Hexagel // Pokémon Ver, type Glace et Insecte, n° 872 du Pokédex.
{Bekaglaçon} Quel est ce Pokémon ? | Bekaglaçon | Tiboudet | Roitiflam | Strassie | Baggiguane // Pokémon Pingouin, type Glace, n° 875 du Pokédex.
{Wimessir} Quel est ce Pokémon ? | Wimessir | Monorpale | Tokorico | Strassie | Nymphali // Pokémon Émotion, type Psy et Normal, n° 876 du Pokédex.
{Morpeko} Quel est ce Pokémon ? | Morpeko | Arrozard | Mamanbo | Guérilande | Efflèche // Pokémon Volt Face, type Électrik et Ténèbres, n° 877 du Pokédex.
{Charibari} Quel est ce Pokémon ? | Charibari | Carapagos | Arkéapti | Florges | Noacier // Pokémon Pachycuivre, type Acier, n° 878 du Pokédex.
{Duralugon} Quel est ce Pokémon ? | Duralugon | Amagara | Melmetal | Moustillon | Viridium // Pokémon Alliage, type Acier et Dragon, n° 884 du Pokédex.
{Fantyrm} Quel est ce Pokémon ? | Fantyrm | Trousselin | Némélios | Moumouton | Darumarond // Pokémon Âme Errante, type Dragon et Spectre, n° 885 du Pokédex.
{Lanssorien} Quel est ce Pokémon ? | Lanssorien | Tranchodon | Bazoucan | Xerneas | Gaulet // Pokémon Furtif, type Dragon et Spectre, n° 887 du Pokédex.
{Zacian} Quel est ce Pokémon ? | Zacian | Volcanion | Verpom | Flamiaou | Sucroquin // Pokémon Valeureux, type Fée, n° 888 du Pokédex.
{Zamazenta} Quel est ce Pokémon ? | Zamazenta | Plumeline | Furaiglon | Pandarbare | Roitiflam // Pokémon Valeureux, type Combat, n° 889 du Pokédex.
{Éthernatos} Quel est ce Pokémon ? | Éthernatos | Ponchiot | Polarhume | Doudouvet | Couafarel // Pokémon Giga, type Poison et Dragon, n° 890 du Pokédex.
Lequel est Météno ? | {Météno} | {Berserkatt} | {Mélancolux} | {Viridium} | {Florges} // Pokémon Météore, type Roche et Vol, n° 774 du Pokédex.
Lequel est Couafarel ? | {Couafarel} | {Tritonde} | {Hexagel} | {Cliticlic} | {Sorbouboul} // Pokémon Caniche, type Normal, n° 676 du Pokédex.
Lequel est Croâporal ? | {Croâporal} | {Reshiram} | {Sidérella} | {Togedemaru} | {Pandarbare} // Pokémon Crapobulle, type Eau, n° 657 du Pokédex.
Lequel est Voltoutou ? | {Voltoutou} | {Froussardine} | {Vipélierre} | {Reshiram} | {Diancie} // Pokémon Chiot, type Électrik, n° 835 du Pokédex.
Lequel est Mucuscule ? | {Mucuscule} | {Monorpale} | {Golemastoc} | {Ptyranidur} | {Type:0} // Pokémon Mollusque, type Dragon, n° 704 du Pokédex.
Lequel est Exagide ? | {Exagide} | {Amagara} | {Fulguris} | {Vorastérie} | {Meloetta} // Pokémon Noble Lame, type Acier et Spectre, n° 681 du Pokédex.
Lequel est Feunnec ? | {Feunnec} | {Brindibou} | {Torgamord} | {Mucuscule} | {Denticrisse} // Pokémon Renard, type Feu, n° 653 du Pokédex.
Lequel est Lugulabre ? | {Lugulabre} | {Pyrobut} | {Charmilly} | {Moumouton} | {Gorythmic} // Pokémon Invitation, type Spectre et Feu, n° 609 du Pokédex.
Lequel est Vaututrice ? | {Vaututrice} | {Rubombelle} | {Otaquin} | {Minotaupe} | {Badabouin} // Pokémon Vostour, type Ténèbres et Vol, n° 630 du Pokédex.
Lequel est Dodoala ? | {Dodoala} | {Fragilady} | {Kyurem} | {Lapyro} | {Bargantua} // Pokémon Rêveur, type Normal, n° 775 du Pokédex.
Lequel est Grindur ? | {Grindur} | {Manternel} | {Blindépique} | {Larméléon} | {Chinchidou} // Pokémon Graine Épine, type Plante et Acier, n° 597 du Pokédex.
Lequel est Froussardine ? | {Froussardine} | {Dunaja} | {Arrozard} | {Mascaïman} | {Denticrisse} // Pokémon Minipoisson, type Eau, n° 746 du Pokédex.
Lequel est Viridium ? | {Viridium} | {Fulgudog} | {Boumata} | {Xerneas} | {Draïeul} // Pokémon Plaine Verte, type Plante et Combat, n° 640 du Pokédex.
Lequel est Chinchidou ? | {Chinchidou} | {Dodoala} | {Reshiram} | {Sepiatop} | {Chovsourir} // Pokémon Chinchilla, type Normal, n° 572 du Pokédex.
Lequel est Gruikui ? | {Gruikui} | {Clamiral} | {Croâporal} | {Mimiqui} | {Torgamord} // Pokémon Cochon Feu, type Feu, n° 498 du Pokédex.
Lequel est Blindépique ? | {Blindépique} | {Gaulet} | {Fulguris} | {Mygavolt} | {Larveyette} // Pokémon Épinarmure, type Plante et Combat, n° 652 du Pokédex.
Lequel est Vipélierre ? | {Vipélierre} | {Voltoutou} | {Manglouton} | {Venalgue} | {Meltan} // Pokémon Serpenterbe, type Plante, n° 495 du Pokédex.
Lequel est Boguérisse ? | {Boguérisse} | {Magearna} | {Pomdrapi} | {Chinchidou} | {Tutafeh} // Pokémon Épinarmure, type Plante, n° 651 du Pokédex.
Lequel est Rocabot ? | {Rocabot} | {Ékaïser} | {Vipélierre} | {Hélionceau} | {Lougaroc} // Pokémon Chiot, type Roche, n° 744 du Pokédex.
Lequel est Grelaçon ? | {Grelaçon} | {Sorbébé} | {Grotichon} | {Rongourmand} | {Moumouton} // Pokémon Glaçon, type Glace, n° 712 du Pokédex.
Lequel est Toxizap ? | {Toxizap} | {Charmilly} | {Rongourmand} | {Minotaupe} | {Boumata} // Pokémon Poupon, type Électrik et Poison, n° 848 du Pokédex.
Lequel est Déflaisan ? | {Déflaisan} | {Otaquin} | {Symbios} | {Picassaut} | {Escargaume} // Pokémon Fier, type Normal et Vol, n° 521 du Pokédex.
Lequel est Noacier ? | {Noacier} | {Némélios} | {Melmetal} | {Félinferno} | {Salarsen} // Pokémon Boule Épine, type Plante et Acier, n° 598 du Pokédex.
Lequel est Malamandre ? | {Malamandre} | {Zeraora} | {Furaiglon} | {Pandarbare} | {Doudouvet} // Pokémon Toxilézard, type Poison et Feu, n° 758 du Pokédex.
Lequel est Silvallié ? | {Silvallié} | {Nucléos} | {Ponchiot} | {Toxizap} | {Gouroutan} // Pokémon Multigénome, type Normal, n° 773 du Pokédex.
Lequel est Poulpaf ? | {Poulpaf} | {Bekaglaçon} | {Fantyrm} | {Carabing} | {Salarsen} // Pokémon Caprice, type Combat, n° 852 du Pokédex.
Lequel est Crabagarre ? | {Crabagarre} | {Clamiral} | {Scrutella} | {Concombaffe} | {Vipélierre} // Pokémon Boxeur, type Combat, n° 739 du Pokédex.
Lequel est Symbios ? | {Symbios} | {Rongourmand} | {Minisange} | {Brutalibré} | {Escargaume} // Pokémon Multiplié, type Psy, n° 579 du Pokédex.
Lequel est Bazoucan ? | {Bazoucan} | {Drakkarmin} | {Solochi} | {Passerouge} | {Flambino} // Pokémon Canon, type Normal et Vol, n° 733 du Pokédex.
Lequel est Carabing ? | {Carabing} | {Corvaillus} | {Croquine} | {Zeraora} | {Boumata} // Pokémon Carabe, type Insecte, n° 588 du Pokédex.
Lequel est Croquine ? | {Croquine} | {Togedemaru} | {Mucuscule} | {Sucreine} | {Baggiguane} // Pokémon Fruit, type Plante, n° 761 du Pokédex.
Lequel est Sepiatroce ? | {Sepiatroce} | {Pandespiègle} | {Hoopa} | {Lianaja} | {Zekrom} // Pokémon Révolution, type Ténèbres et Psy, n° 687 du Pokédex.
Lequel est Éthernatos ? | {Éthernatos} | {Badabouin} | {Wimessir} | {Bacabouh} | {Grotichon} // Pokémon Giga, type Poison et Dragon, n° 890 du Pokédex.
Lequel est Lapyro ? | {Lapyro} | {Voltoutou} | {Sinistrail} | {Coléodôme} | {Viridium} // Pokémon Lapin, type Feu, n° 814 du Pokédex.
Lequel est Fulguris ? | {Fulguris} | {Minotaupe} | {Melmetal} | {Mélancolux} | {Draïeul} // Pokémon Foudroyeur, type Électrik et Vol, n° 642 du Pokédex.
Lequel est Draïeul ? | {Draïeul} | {Zamazenta} | {Flamajou} | {Mélancolux} | {Météno} // Pokémon Nonchalant, type Normal et Dragon, n° 780 du Pokédex.
Lequel est Clamiral ? | {Clamiral} | {Larvibule} | {Sepiatop} | {Viskuse} | {Roussil} // Pokémon Dignitaire, type Eau, n° 503 du Pokédex.
Lequel est Roussil ? | {Roussil} | {Muplodocus} | {Polagriffe} | {Gaulet} | {Fragilady} // Pokémon Renard, type Feu, n° 654 du Pokédex.
Lequel est Muplodocus ? | {Muplodocus} | {Larméléon} | {Emolga} | {Funécire} | {Toxizap} // Pokémon Dragon, type Dragon, n° 706 du Pokédex.
Lequel est Sucreine ? | {Sucreine} | {Grotichon} | {Hexagel} | {Fulguris} | {Flabébé} // Pokémon Fruit, type Plante, n° 763 du Pokédex.
Lequel est Baggaïd ? | {Baggaïd} | {Plumeline} | {Chinchidou} | {Fulgudog} | {Couaneton} // Pokémon Gang, type Ténèbres et Combat, n° 560 du Pokédex.
Lequel est Zekrom ? | {Zekrom} | {Lianaja} | {Vipélierre} | {Venalgue} | {Rubombelle} // Pokémon Noir Idéal, type Dragon et Électrik, n° 644 du Pokédex.
Lequel est Darumarond ? | {Darumarond} | {Trompignon} | {Florges} | {Viskuse} | {Crabagarre} // Pokémon Daruma, type Feu, n° 554 du Pokédex.
Lequel est Tranchodon ? | {Tranchodon} | {Chovsourir} | {Gaulet} | {Torgamord} | {Nanméouïe} // Pokémon Hachomenton, type Dragon, n° 612 du Pokédex.
Lequel est Moustillon ? | {Moustillon} | {Tranchodon} | {Otarlette} | {Tokorico} | {Gaulet} // Pokémon Loutre, type Eau, n° 501 du Pokédex.
Lequel est Lézargus ? | {Lézargus} | {Mucuscule} | {Vivaldaim} | {Gueriaigle} | {Dedenne} // Pokémon Agent Secret, type Eau, n° 818 du Pokédex.
Lequel est Brocélôme ? | {Brocélôme} | {Coupenotte} | {Quartermac} | {Fantyrm} | {Gueriaigle} // Pokémon Souche, type Spectre et Plante, n° 708 du Pokédex.
Lequel est Grillepattes ? | {Grillepattes} | {Archéduc} | {Manglouton} | {Zamazenta} | {Carapagos} // Pokémon Calorifère, type Feu et Insecte, n° 850 du Pokédex.
Lequel est Tutétékri ? | {Tutétékri} | {Emolga} | {Picassaut} | {Silvallié} | {Dunaja} // Pokémon Rancune, type Sol et Spectre, n° 867 du Pokédex.
Lequel est Limonde ? | {Limonde} | {Zeraora} | {Gorythmic} | {Pandarbare} | {Nounourson} // Pokémon Piège, type Sol et Électrik, n° 618 du Pokédex.
Lequel est Chacripan ? | {Chacripan} | {Farfaduvet} | {Grelaçon} | {Coupenotte} | {Arrozard} // Pokémon Scélérat, type Ténèbres, n° 509 du Pokédex.
Lequel est Tic ? | {Tic} | {Pandarbare} | {Dratatin} | {Charibari} | {Type:0} // Pokémon Engrenage, type Acier, n° 599 du Pokédex.
Lequel est Psystigri ? | {Psystigri} | {Brutalibré} | {Hexagel} | {Éthernatos} | {Croâporal} // Pokémon Retenue, type Psy, n° 677 du Pokédex.
Lequel est Bruyverne ? | {Bruyverne} | {Magearna} | {Tranchodon} | {Tokorico} | {Diancie} // Pokémon Ondes, type Vol et Dragon, n° 715 du Pokédex.
Lequel est Hélionceau ? | {Hélionceau} | {Bargantua} | {Pyrax} | {Cliticlic} | {Grelaçon} // Pokémon Lionceau, type Feu et Normal, n° 667 du Pokédex.
Lequel est Necrozma ? | {Necrozma} | {Symbios} | {Manternel} | {Kyurem} | {Passerouge} // Pokémon Prisme, type Psy, n° 800 du Pokédex.
Lequel est Pandespiègle ? | {Pandespiègle} | {Moumouton} | {Bargantua} | {Couaneton} | {Amphinobi} // Pokémon Garnement, type Combat, n° 674 du Pokédex.
Lequel est Coupenotte ? | {Coupenotte} | {Picassaut} | {Nymphali} | {Félinferno} | {Passerouge} // Pokémon Crocs, type Dragon, n° 610 du Pokédex.
Lequel est Fantyrm ? | {Fantyrm} | {Flambusard} | {Symbios} | {Corvaillus} | {Venalgue} // Pokémon Âme Errante, type Dragon et Spectre, n° 885 du Pokédex.
Lequel est Denticrisse ? | {Denticrisse} | {Nounourson} | {Zekrom} | {Nigosier} | {Coléodôme} // Pokémon Grincedent, type Eau et Psy, n° 779 du Pokédex.
Lequel est Vorastérie ? | {Vorastérie} | {Magearna} | {Vostourno} | {Plumeline} | {Brutalibré} // Pokémon Cruel, type Poison et Eau, n° 747 du Pokédex.
Lequel est Genesect ? | {Genesect} | {Zéblitz} | {Sorbouboul} | {Lugulabre} | {Trioxhydre} // Pokémon Paléozoïque, type Insecte et Acier, n° 649 du Pokédex.
Lequel est Solgaleo ? | {Solgaleo} | {Viskuse} | {Sucreine} | {Gueriaigle} | {Toxizap} // Pokémon Halo Solaire, type Psy et Acier, n° 791 du Pokédex.
Lequel est Pyronille ? | {Pyronille} | {Torgamord} | {Ratentif} | {Plumeline} | {Grotichon} // Pokémon Torche, type Insecte et Feu, n° 636 du Pokédex.
Lequel est Guérilande ? | {Guérilande} | {Limonde} | {Ouistempo} | {Majaspic} | {Grillepattes} // Pokémon Tressefleur, type Fée, n° 764 du Pokédex.
Lequel est Efflèche ? | {Efflèche} | {Farfaduvet} | {Polarhume} | {Trioxhydre} | {Némélios} // Pokémon Plum'acérée, type Plante et Vol, n° 723 du Pokédex.
Lequel est Feuillajou ? | {Feuillajou} | {Goupilou} | {Tutafeh} | {Pandespiègle} | {Trompignon} // Pokémon Singe Herbe, type Plante, n° 511 du Pokédex.
Lequel est Concombaffe ? | {Concombaffe} | {Ponchiot} | {Pyronille} | {Polarhume} | {Guérilande} // Pokémon Holothurie, type Eau, n° 771 du Pokédex.
Lequel est Sepiatop ? | {Sepiatop} | {Darumarond} | {Furaiglon} | {Florges} | {Ouistempo} // Pokémon Rotation, type Ténèbres et Psy, n° 686 du Pokédex.
Lequel est Dratatin ? | {Dratatin} | {Charmilly} | {Coléodôme} | {Dodoala} | {Amagara} // Pokémon Jus Pomme, type Plante et Dragon, n° 842 du Pokédex.
Lequel est Mygavolt ? | {Mygavolt} | {Lugulabre} | {Boréas} | {Matoufeu} | {Grelaçon} // Pokémon Araclectrik, type Insecte et Électrik, n° 596 du Pokédex.
Lequel est Majaspic ? | {Majaspic} | {Zoroark} | {Hélionceau} | {Flamajou} | {Marisson} // Pokémon Majestueux, type Plante, n° 497 du Pokédex.
Lequel est Démétéros ? | {Démétéros} | {Berserkatt} | {Statitik} | {Feuillajou} | {Diancie} // Pokémon Fertilité, type Sol et Vol, n° 645 du Pokédex.
Lequel est Roitiflam ? | {Roitiflam} | {Scrutella} | {Coléodôme} | {Dodoala} | {Lanssorien} // Pokémon Grochon Feu, type Feu et Combat, n° 500 du Pokédex.
Lequel est Pomdrapi ? | {Pomdrapi} | {Crèmy} | {Chovsourir} | {Lézargus} | {Fantyrm} // Pokémon Ailes Pomme, type Plante et Dragon, n° 841 du Pokédex.
Lequel est Fluvetin ? | {Fluvetin} | {Araqua} | {Doudouvet} | {Amagara} | {Lunala} // Pokémon Fragrance, type Fée, n° 682 du Pokédex.
Lequel est Florges ? | {Florges} | {Rubombelle} | {Blindépique} | {Togedemaru} | {Éthernatos} // Pokémon Jardin, type Fée, n° 671 du Pokédex.
Lequel est Matoufeu ? | {Matoufeu} | {Denticrisse} | {Amphinobi} | {Volcanion} | {Gringolem} // Pokémon Chat Feu, type Feu, n° 726 du Pokédex.
Lequel est Larveyette ? | {Larveyette} | {Larvibule} | {Palarticho} | {Tranchodon} | {Exagide} // Pokémon Couture, type Insecte et Plante, n° 540 du Pokédex.
Lequel est Tritonde ? | {Tritonde} | {Sepiatroce} | {Escargaume} | {Mimiqui} | {Lianaja} // Pokémon Têtard, type Eau, n° 535 du Pokédex.
Lequel est Brindibou ? | {Brindibou} | {Démétéros} | {Torgamord} | {Gruikui} | {Berserkatt} // Pokémon Plumefeuille, type Plante et Vol, n° 722 du Pokédex.
Lequel est Gouroutan ? | {Gouroutan} | {Flabébé} | {Zacian} | {Polagriffe} | {Magearna} // Pokémon Grand Sage, type Normal et Psy, n° 765 du Pokédex.
Lequel est Otarlette ? | {Otarlette} | {Goupelin} | {Némélios} | {Farfaduvet} | {Zacian} // Pokémon Starlette, type Eau, n° 729 du Pokédex.
Lequel est Berserkatt ? | {Berserkatt} | {Carapagos} | {Verpom} | {Goupilou} | {Crabagarre} // Pokémon Viking, type Acier, n° 863 du Pokédex.
{Dodoala} De quel type est Dodoala ? | Normal | Dragon | Ténèbres | Spectre | Glace // Dodoala : Pokémon Rêveur, type Normal, n° 775 du Pokédex.
{Feunnec} De quel type est Feunnec ? | Feu | Roche | Combat | Eau | Normal // Feunnec : Pokémon Renard, type Feu, n° 653 du Pokédex.
{Gorythmic} De quel type est Gorythmic ? | Plante | Psy | Combat | Électrik | Fée // Gorythmic : Pokémon Batteur, type Plante, n° 812 du Pokédex.
{Flambino} De quel type est Flambino ? | Feu | Normal | Fée | Spectre | Vol // Flambino : Pokémon Lapin, type Feu, n° 813 du Pokédex.
{Muplodocus} De quel type est Muplodocus ? | Dragon | Acier | Sol | Roche | Ténèbres // Muplodocus : Pokémon Dragon, type Dragon, n° 706 du Pokédex.
{Cliticlic} De quel type est Cliticlic ? | Acier | Combat | Vol | Feu | Insecte // Cliticlic : Pokémon Engrenage, type Acier, n° 601 du Pokédex.
{Grenousse} De quel type est Grenousse ? | Eau | Spectre | Psy | Sol | Plante // Grenousse : Pokémon Crapobulle, type Eau, n° 656 du Pokédex.
{Ratentif} De quel type est Ratentif ? | Normal | Roche | Psy | Vol | Sol // Ratentif : Pokémon Espion, type Normal, n° 504 du Pokédex.
{Type:0} De quel type est Type:0 ? | Normal | Fée | Dragon | Spectre | Électrik // Type:0 : Pokémon Multigénome, type Normal, n° 772 du Pokédex.
{Chinchidou} De quel type est Chinchidou ? | Normal | Spectre | Combat | Acier | Vol // Chinchidou : Pokémon Chinchilla, type Normal, n° 572 du Pokédex.
{Roussil} De quel type est Roussil ? | Feu | Électrik | Eau | Glace | Insecte // Roussil : Pokémon Renard, type Feu, n° 654 du Pokédex.
{Flamiaou} De quel type est Flamiaou ? | Feu | Fée | Insecte | Poison | Acier // Flamiaou : Pokémon Chat Feu, type Feu, n° 725 du Pokédex.
{Silvallié} De quel type est Silvallié ? | Normal | Feu | Insecte | Ténèbres | Plante // Silvallié : Pokémon Multigénome, type Normal, n° 773 du Pokédex.
{Meltan} De quel type est Meltan ? | Acier | Normal | Vol | Psy | Électrik // Meltan : Pokémon Écrou, type Acier, n° 808 du Pokédex.
{Sidérella} De quel type est Sidérella ? | Psy | Roche | Glace | Poison | Sol // Sidérella : Pokémon Cosmique, type Psy, n° 576 du Pokédex.
{Escargaume} De quel type est Escargaume ? | Insecte | Spectre | Ténèbres | Feu | Acier // Escargaume : Pokémon Escargot, type Insecte, n° 616 du Pokédex.
== a10 2
{Miradar} Quel est ce Pokémon ? | Miradar | Mistigrix | Goupilou | Sinistrail | Volcanion // Pokémon Vigilant, type Normal, n° 505 du Pokédex.
{Ponchien} Quel est ce Pokémon ? | Ponchien | Majaspic | Grotichon | Otaquin | Dedenne // Pokémon Chien Fidèle, type Normal, n° 507 du Pokédex.
{Léopardus} Quel est ce Pokémon ? | Léopardus | Tritox | Wattapik | Éthernatos | Miasmax // Pokémon Implacable, type Ténèbres, n° 510 du Pokédex.
{Feuiloutan} Quel est ce Pokémon ? | Feuiloutan | Dedenne | Tritonde | Silvallié | Sovkipou // Pokémon Singépine, type Plante, n° 512 du Pokédex.
{Flamoutan} Quel est ce Pokémon ? | Flamoutan | Bleuseille | Gouroutan | Bargantua | Monorpale // Pokémon Braise, type Feu, n° 514 du Pokédex.
{Flotoutan} Quel est ce Pokémon ? | Flotoutan | Banshitrouye | Marshadow | Gamblast | Mastouffe // Pokémon Drainage, type Eau, n° 516 du Pokédex.
{Munna} Quel est ce Pokémon ? | Munna | Strassie | Pyrax | Moumouflon | Ékaïser // Pokémon Mangerêve, type Psy, n° 517 du Pokédex.
{Mushana} Quel est ce Pokémon ? | Mushana | Cancrelove | Voltoutou | Lakmécygne | Necrozma // Pokémon Rêveur, type Psy, n° 518 du Pokédex.
{Colombeau} Quel est ce Pokémon ? | Colombeau | Mimiqui | Feunnec | Bacabouh | Florges // Pokémon Sauvapigeon, type Normal et Vol, n° 520 du Pokédex.
{Zébibron} Quel est ce Pokémon ? | Zébibron | Dimoclès | Lunala | Lanssorien | Tranchodon // Pokémon Étincélec, type Électrik, n° 522 du Pokédex.
{Nodulithe} Quel est ce Pokémon ? | Nodulithe | Zeraora | Charbi | Zekrom | Brocélôme // Pokémon Manteau, type Roche, n° 524 du Pokédex.
{Géolithe} Quel est ce Pokémon ? | Géolithe | Mégapagos | Sidérella | Charmilly | Floramantis // Pokémon Minerai, type Roche, n° 525 du Pokédex.
{Gigalithe} Quel est ce Pokémon ? | Gigalithe | Nanméouïe | Rubombelle | Nodulithe | Iguolta // Pokémon Surpression, type Roche, n° 526 du Pokédex.
{Rhinolove} Quel est ce Pokémon ? | Rhinolove | Vivaldaim | Darumacho | Charibari | Incisache // Pokémon Cupidon, type Psy et Vol, n° 528 du Pokédex.
{Charpenti} Quel est ce Pokémon ? | Charpenti | Tournicoton | Flamoutan | Froussardine | Furaiglon // Pokémon Costaud, type Combat, n° 532 du Pokédex.
{Ouvrifier} Quel est ce Pokémon ? | Ouvrifier | Pashmilla | Sapereau | Corayôme | Nymphali // Pokémon Costaud, type Combat, n° 533 du Pokédex.
{Bétochef} Quel est ce Pokémon ? | Bétochef | Nigosier | Pierroteknik | Zébibron | Mushana // Pokémon Costaud, type Combat, n° 534 du Pokédex.
{Batracné} Quel est ce Pokémon ? | Batracné | Chacripan | Froussardine | Dedenne | Tritonde // Pokémon Vibration, type Eau et Sol, n° 536 du Pokédex.
{Crapustule} Quel est ce Pokémon ? | Crapustule | Tiboudet | Togedemaru | Munna | Flambusard // Pokémon Vibration, type Eau et Sol, n° 537 du Pokédex.
{Judokrak} Quel est ce Pokémon ? | Judokrak | Spododo | Chrysapile | Ama-Ama | Guérilande // Pokémon Judo, type Combat, n° 538 du Pokédex.
{Karaclée} Quel est ce Pokémon ? | Karaclée | Pyrobut | Drakkarmin | Astronelle | Pandespiègle // Pokémon Karaté, type Combat, n° 539 du Pokédex.
{Couverdure} Quel est ce Pokémon ? | Couverdure | Berserkatt | Mouscoto | Mucuscule | Crabaraque // Pokémon Capefeuille, type Insecte et Plante, n° 541 du Pokédex.
{Venipatte} Quel est ce Pokémon ? | Venipatte | Golemastoc | Farfaduvet | Kungfouine | Mélancolux // Pokémon Chilopode, type Insecte et Poison, n° 543 du Pokédex.
{Scobolide} Quel est ce Pokémon ? | Scobolide | Rexillius | Croâporal | Fulgudog | Tokotoro // Pokémon Coconplopode, type Insecte et Poison, n° 544 du Pokédex.
{Chlorobule} Quel est ce Pokémon ? | Chlorobule | Clic | Venalgue | Scalproie | Scrutella // Pokémon Racine, type Plante, n° 548 du Pokédex.
{Escroco} Quel est ce Pokémon ? | Escroco | Arrozard | Lézargus | Arkéapti | Roussil // Pokémon Croco Sable, type Sol et Ténèbres, n° 552 du Pokédex.
{Maracachi} Quel est ce Pokémon ? | Maracachi | Gaulet | Nanméouïe | Bamboiselle | Araqua // Pokémon Cactus, type Plante, n° 556 du Pokédex.
{Crabicoque} Quel est ce Pokémon ? | Crabicoque | Emolga | Tokorico | Larveyette | Ixon // Pokémon Lithicole, type Insecte et Roche, n° 557 du Pokédex.
{Crabaraque} Quel est ce Pokémon ? | Crabaraque | Otarlette | Pierroteknik | Pitrouille | Concombaffe // Pokémon Lapidicole, type Insecte et Roche, n° 558 du Pokédex.
{Cryptéro} Quel est ce Pokémon ? | Cryptéro | Chapotus | Dunaja | Scrutella | Floramantis // Pokémon Similoiseau, type Psy et Vol, n° 561 du Pokédex.
{Mégapagos} Quel est ce Pokémon ? | Mégapagos | Éthernatos | Ponchien | Tutétékri | Larvadar // Pokémon Tortantique, type Eau et Roche, n° 565 du Pokédex.
{Miasmax} Quel est ce Pokémon ? | Miasmax | Météno | Tritonde | Lianaja | Angoliath // Pokémon Dépotoir, type Poison, n° 569 du Pokédex.
{Pashmilla} Quel est ce Pokémon ? | Pashmilla | Desséliande | Duralugon | Mascaïman | Zamazenta // Pokémon Écharpe, type Normal, n° 573 du Pokédex.
{Mesmérella} Quel est ce Pokémon ? | Mesmérella | Piclairon | Sarmuraï | Grillepattes | Crabicoque // Pokémon Magouilleur, type Psy, n° 575 du Pokédex.
{Méios} Quel est ce Pokémon ? | Méios | Zekrom | Zoroark | Rexillius | Lucanon // Pokémon Divisé, type Psy, n° 578 du Pokédex.
{Lakmécygne} Quel est ce Pokémon ? | Lakmécygne | Cupcanaille | Scalpion | Matoufeu | Chovsourir // Pokémon Cygne, type Eau et Vol, n° 581 du Pokédex.
{Sorboul} Quel est ce Pokémon ? | Sorboul | Amphinobi | Froussardine | Khélocrok | Golgopathe // Pokémon Grêle, type Glace, n° 583 du Pokédex.
{Haydaim} Quel est ce Pokémon ? | Haydaim | Opermine | Minisange | Pérégrain | Plumeline // Pokémon Saison, type Normal et Plante, n° 586 du Pokédex.
{Moyade} Quel est ce Pokémon ? | Moyade | Symbios | Brutalibré | Croquine | Marisson // Pokémon Flottaison, type Eau et Spectre, n° 593 du Pokédex.
{Clic} Quel est ce Pokémon ? | Clic | Draïeul | Câblifère | Torgamord | Corayôme // Pokémon Engrenage, type Acier, n° 600 du Pokédex.
{Anchwatt} Quel est ce Pokémon ? | Anchwatt | Rexillius | Braisillon | Krakos | Goupilou // Pokémon Électrophore, type Électrik, n° 602 du Pokédex.
{Lampéroie} Quel est ce Pokémon ? | Lampéroie | Batracné | Rongrigou | Manternel | Karaclée // Pokémon Électrophore, type Électrik, n° 603 du Pokédex.
{Ohmassacre} Quel est ce Pokémon ? | Ohmassacre | Chrysapile | Moyade | Croâporal | Scalproie // Pokémon Électrophore, type Électrik, n° 604 du Pokédex.
{Lewsor} Quel est ce Pokémon ? | Lewsor | Zacian | Sovkipou | Mushana | Rexillius // Pokémon Cerveau, type Psy, n° 605 du Pokédex.
{Neitram} Quel est ce Pokémon ? | Neitram | Mateloutre | Lézargus | Lianaja | Chapotus // Pokémon Cerveau, type Psy, n° 606 du Pokédex.
{Incisache} Quel est ce Pokémon ? | Incisache | Brutapode | Golemastoc | Tournicoton | Miamiasme // Pokémon Hachomenton, type Dragon, n° 611 du Pokédex.
{Limaspeed} Quel est ce Pokémon ? | Limaspeed | Boumata | Crèmy | Fermite | Feuiloutan // Pokémon Exuviateur, type Insecte, n° 617 du Pokédex.
{Kungfouine} Quel est ce Pokémon ? | Kungfouine | Volcanion | Ouistempo | Théffroi | Charmilly // Pokémon Art Martial, type Combat, n° 619 du Pokédex.
{Shaofouine} Quel est ce Pokémon ? | Shaofouine | Marisson | Nymphali | Baggaïd | Câblifère // Pokémon Art Martial, type Combat, n° 620 du Pokédex.
{Scalpion} Quel est ce Pokémon ? | Scalpion | Marisson | Psystigri | Pyronille | Zoroark // Pokémon Coupant, type Ténèbres et Acier, n° 624 du Pokédex.
{Scalproie} Quel est ce Pokémon ? | Scalproie | Necrozma | Vipélierre | Escroco | Tranchodon // Pokémon Tranchant, type Ténèbres et Acier, n° 625 du Pokédex.
{Frison} Quel est ce Pokémon ? | Frison | Léopardus | Minisange | Gamblast | Sorbébé // Pokémon Coup d'Bœuf, type Normal, n° 626 du Pokédex.
{Aflamanoir} Quel est ce Pokémon ? | Aflamanoir | Cobaltium | Melmetal | Hoopa | Dimoclès // Pokémon Tamanoir, type Feu, n° 631 du Pokédex.
{Fermite} Quel est ce Pokémon ? | Fermite | Lucanon | Rexillius | Psystigri | Solgaleo // Pokémon Fourmi Dure, type Insecte et Acier, n° 632 du Pokédex.
{Diamat} Quel est ce Pokémon ? | Diamat | Victini | Gruikui | Rototaupe | Chinchidou // Pokémon Violent, type Ténèbres et Dragon, n° 634 du Pokédex.
{Excavarenne} Quel est ce Pokémon ? | Excavarenne | Chlorobule | Exagide | Shaofouine | Croâporal // Pokémon Fouisseur, type Normal et Sol, n° 660 du Pokédex.
{Braisillon} Quel est ce Pokémon ? | Braisillon | Judokrak | Sorcilence | Incisache | Grelaçon // Pokémon Braise, type Feu et Vol, n° 662 du Pokédex.
{Lépidonille} Quel est ce Pokémon ? | Lépidonille | Funécire | Tokotoro | M. Glaquette | Sorbouboul // Pokémon Exhalécaille, type Insecte, n° 664 du Pokédex.
{Pérégrain} Quel est ce Pokémon ? | Pérégrain | Dolman | Zeraora | Arrozard | Hoopa // Pokémon Exhalécaille, type Insecte, n° 665 du Pokédex.
{Prismillon} Quel est ce Pokémon ? | Prismillon | Bruyverne | Magearna | Larvibule | Meltan // Pokémon Lépidécaille, type Insecte et Vol, n° 666 du Pokédex.
{Floette} Quel est ce Pokémon ? | Floette | Fermite | Lépidonille | Majaspic | Zeraora // Pokémon Uniflore, type Fée, n° 670 du Pokédex.
{Cabriolaine} Quel est ce Pokémon ? | Cabriolaine | Polarhume | Ixon | Couaneton | Wimessir // Pokémon Monture, type Plante, n° 672 du Pokédex.
{Chevroum} Quel est ce Pokémon ? | Chevroum | Croâporal | Gringolem | Mushana | Trioxhydre // Pokémon Monture, type Plante, n° 673 du Pokédex.
{Mistigrix} Quel est ce Pokémon ? | Mistigrix | Chacripan | Chrysapile | Victini | Moumouflon // Pokémon SelfContrôle, type Psy, n° 678 du Pokédex.
{Dimoclès} Quel est ce Pokémon ? | Dimoclès | Rexillius | Câblifère | Monthracite | Cosmog // Pokémon Glaive, type Acier et Spectre, n° 680 du Pokédex.
{Cocotine} Quel est ce Pokémon ? | Cocotine | Yveltal | Volcanion | Shaofouine | Sarmuraï // Pokémon Parfum, type Fée, n° 683 du Pokédex.
{Cupcanaille} Quel est ce Pokémon ? | Cupcanaille | Lampignon | Wagomine | Coupenotte | Noacier // Pokémon Mousseline, type Fée, n° 685 du Pokédex.
{Opermine} Quel est ce Pokémon ? | Opermine | Galvagon | Gouroutan | Charibari | Shaofouine // Pokémon Bimane, type Roche et Eau, n° 688 du Pokédex.
{Golgopathe} Quel est ce Pokémon ? | Golgopathe | Miradar | Bamboiselle | Type:0 | Carapagos // Pokémon Assemblage, type Roche et Eau, n° 689 du Pokédex.
{Kravarech} Quel est ce Pokémon ? | Kravarech | Lucanon | Géolithe | Rhinolove | Torgamord // Pokémon Simulalgue, type Poison et Dragon, n° 691 du Pokédex.
{Flingouste} Quel est ce Pokémon ? | Flingouste | Hydragla | Mateloutre | Pandespiègle | Lanssorien // Pokémon Lance à Eau, type Eau, n° 692 du Pokédex.
{Gamblast} Quel est ce Pokémon ? | Gamblast | Munna | Cancrelove | Amphinobi | Flamoutan // Pokémon Blaster, type Eau, n° 693 du Pokédex.
{Iguolta} Quel est ce Pokémon ? | Iguolta | Couaneton | Fluvetin | Larvibule | Clic // Pokémon Générateur, type Électrik et Normal, n° 695 du Pokédex.
{Rexillius} Quel est ce Pokémon ? | Rexillius | Katagami | Boguérisse | Tic | Charbi // Pokémon Tyran, type Roche et Dragon, n° 697 du Pokédex.
{Dragmara} Quel est ce Pokémon ? | Dragmara | Ptyranidur | Dispareptil | Éthernatos | Vostourno // Pokémon Toundra, type Roche et Glace, n° 699 du Pokédex.
{Colimucus} Quel est ce Pokémon ? | Colimucus | Neitram | Fantyrm | Incisache | Opermine // Pokémon Mollusque, type Dragon, n° 705 du Pokédex.
{Banshitrouye} Quel est ce Pokémon ? | Banshitrouye | Couaneton | Limonde | Polthégeist | Fourbelin // Pokémon Citrouille, type Spectre et Plante, n° 711 du Pokédex.
{Séracrawl} Quel est ce Pokémon ? | Séracrawl | Plumeline | Dunaconda | Argouste | Clic // Pokémon Iceberg, type Glace, n° 713 du Pokédex.
{Piclairon} Quel est ce Pokémon ? | Piclairon | Baggaïd | Charmilly | Scolocendre | Monthracite // Pokémon Bec Clairon, type Normal et Vol, n° 732 du Pokédex.
{Argouste} Quel est ce Pokémon ? | Argouste | Feunnec | Froussardine | Diancie | Chapotus // Pokémon Filature, type Normal, n° 735 du Pokédex.
{Chrysapile} Quel est ce Pokémon ? | Chrysapile | Poulpaf | Grimalin | Tournicoton | Zéroïd // Pokémon Batterie, type Insecte et Électrik, n° 737 du Pokédex.
{Crabominable} Quel est ce Pokémon ? | Crabominable | Roussil | Minotaupe | Solochi | Guérilande // Pokémon Crabe Velu, type Combat et Glace, n° 740 du Pokédex.
{Bombydou} Quel est ce Pokémon ? | Bombydou | Tritonde | Zorua | Solochi | Badabouin // Pokémon Bombyle, type Insecte et Fée, n° 742 du Pokédex.
{Prédastérie} Quel est ce Pokémon ? | Prédastérie | Doudouvet | Brutapode | Croquine | Zekrom // Pokémon Cruel, type Poison et Eau, n° 748 du Pokédex.
{Bourrinos} Quel est ce Pokémon ? | Bourrinos | Dolman | Cobaltium | Ponchien | Kyurem // Pokémon Cheval Trait, type Sol, n° 750 du Pokédex.
{Tarenbulle} Quel est ce Pokémon ? | Tarenbulle | Géolithe | Desséliande | Clic | Ponchien // Pokémon Aquabulle, type Eau et Insecte, n° 752 du Pokédex.
{Mimantis} Quel est ce Pokémon ? | Mimantis | Arrozard | Cupcanaille | Grillepattes | Guérilande // Pokémon Fauch'Herbe, type Plante, n° 753 du Pokédex.
{Floramantis} Quel est ce Pokémon ? | Floramantis | Feunnec | Maracachi | Flotoutan | Rongrigou // Pokémon Fauch'Fleur, type Plante, n° 754 du Pokédex.
{Spododo} Quel est ce Pokémon ? | Spododo | Prismillon | Mateloutre | Goupelin | Tritonde // Pokémon Luminescent, type Plante et Fée, n° 755 du Pokédex.
{Lampignon} Quel est ce Pokémon ? | Lampignon | Manternel | Wimessir | Viridium | Sorbébé // Pokémon Luminescent, type Plante et Fée, n° 756 du Pokédex.
{Candine} Quel est ce Pokémon ? | Candine | Blancoton | Scolocendre | Hydragon | Tutafeh // Pokémon Fruit, type Plante, n° 762 du Pokédex.
{Sovkipou} Quel est ce Pokémon ? | Sovkipou | Pyronille | Cosmog | Nodulithe | Feuillajou // Pokémon Cavaleur, type Insecte et Eau, n° 767 du Pokédex.
{Sarmuraï} Quel est ce Pokémon ? | Sarmuraï | Tokotoro | Mastouffe | Boréas | Cosmovum // Pokémon Blindé, type Insecte et Eau, n° 768 du Pokédex.
{Trépassable} Quel est ce Pokémon ? | Trépassable | Florges | Karaclée | Brutalibré | Mucuscule // Pokémon Châtod'Sable, type Spectre et Sol, n° 770 du Pokédex.
{Bébécaille} Quel est ce Pokémon ? | Bébécaille | Mushana | Grelaçon | Bazoucan | Magearna // Pokémon Écailles, type Dragon, n° 782 du Pokédex.
{Écaïd} Quel est ce Pokémon ? | Écaïd | Flamiaou | Lampéroie | Rototaupe | Trousselin // Pokémon Écailles, type Dragon et Combat, n° 783 du Pokédex.
{Tokopiyon} Quel est ce Pokémon ? | Tokopiyon | Charmilly | Angoliath | Sidérella | Drakkarmin // Pokémon Tutélaire, type Psy et Fée, n° 786 du Pokédex.
{Tokotoro} Quel est ce Pokémon ? | Tokotoro | Clic | Corvaillus | Brocélôme | Draïeul // Pokémon Tutélaire, type Plante et Fée, n° 787 du Pokédex.
{Tokopisco} Quel est ce Pokémon ? | Tokopisco | Flamajou | Croâporal | Tritox | Flingouste // Pokémon Tutélaire, type Eau et Fée, n° 788 du Pokédex.
{Cosmog} Quel est ce Pokémon ? | Cosmog | Sepiatop | Tutafeh | Gaulet | Chinchidou // Pokémon Nébuleuse, type Psy, n° 789 du Pokédex.
{Cosmovum} Quel est ce Pokémon ? | Cosmovum | Pyrax | Doudouvet | Otaquin | Mimantis // Pokémon Proto-Étoile, type Psy, n° 790 du Pokédex.
{Zéroïd} Quel est ce Pokémon ? | Zéroïd | Grenousse | Sepiatop | Doudouvet | Ama-Ama // Pokémon Parasite, type Roche et Poison, n° 793 du Pokédex.
{Mouscoto} Quel est ce Pokémon ? | Mouscoto | Charpenti | Bétochef | Bourrinos | Amagara // Pokémon Enflé, type Insecte et Combat, n° 794 du Pokédex.
{Cancrelove} Quel est ce Pokémon ? | Cancrelove | Fulgudog | Gueriaigle | Krakos | Vostourno // Pokémon Gracile, type Insecte et Combat, n° 795 du Pokédex.
{Câblifère} Quel est ce Pokémon ? | Câblifère | Araqua | Arrozard | Exagide | Rocabot // Pokémon Luminaire, type Électrik, n° 796 du Pokédex.
{Bamboiselle} Quel est ce Pokémon ? | Bamboiselle | Pierroteknik | Sorboul | Zéroïd | Passerouge // Pokémon Décollage, type Acier et Vol, n° 797 du Pokédex.
{Katagami} Quel est ce Pokémon ? | Katagami | Haydaim | Fragilady | Grillepattes | Emolga // Pokémon Battô, type Plante et Acier, n° 798 du Pokédex.
{Engloutyran} Quel est ce Pokémon ? | Engloutyran | Mucuscule | Sucreine | Xerneas | Mégapagos // Pokémon Bizarrovore, type Ténèbres et Dragon, n° 799 du Pokédex.
{Vémini} Quel est ce Pokémon ? | Vémini | Arrozard | Funécire | Lewsor | Flamiaou // Pokémon Vénépic, type Poison, n° 803 du Pokédex.
{Mandrillon} Quel est ce Pokémon ? | Mandrillon | Couafarel | Roussil | Wimessir | Tokotoro // Pokémon Vénépic, type Poison et Dragon, n° 804 du Pokédex.
{Ama-Ama} Quel est ce Pokémon ? | Ama-Ama | Gueriaigle | Katagami | Escroco | Dedenne // Pokémon Muraille, type Roche et Acier, n° 805 du Pokédex.
{Pierroteknik} Quel est ce Pokémon ? | Pierroteknik | Flabébé | Météno | Mucuscule | Brutalibré // Pokémon Artificier, type Feu et Spectre, n° 806 du Pokédex.
{Rongrigou} Quel est ce Pokémon ? | Rongrigou | Wagomine | Mélancolux | Léopardus | Roublenard // Pokémon Goulu, type Normal, n° 820 du Pokédex.
{Bleuseille} Quel est ce Pokémon ? | Bleuseille | Trioxhydre | Poulpaf | Hexagel | Mamanbo // Pokémon Corbeau, type Vol, n° 822 du Pokédex.
{Larvadar} Quel est ce Pokémon ? | Larvadar | Moumouton | Exagide | Florges | Géolithe // Pokémon Larve, type Insecte, n° 824 du Pokédex.
{Astronelle} Quel est ce Pokémon ? | Astronelle | Lépidonille | M. Glaquette | Marshadow | Golgopathe // Pokémon Sept Points, type Insecte et Psy, n° 826 du Pokédex.
{Roublenard} Quel est ce Pokémon ? | Roublenard | Flotajou | Lougaroc | Rongourmand | Sarmuraï // Pokémon Renard, type Ténèbres, n° 828 du Pokédex.
{Tournicoton} Quel est ce Pokémon ? | Tournicoton | Couverdure | Dratatin | Fluvetin | Moumouton // Pokémon Chef-Fleur, type Plante, n° 829 du Pokédex.
{Blancoton} Quel est ce Pokémon ? | Blancoton | Mimantis | Rongrigou | Araqua | Chinchidou // Pokémon Chef-Coton, type Plante, n° 830 du Pokédex.
{Moumouflon} Quel est ce Pokémon ? | Moumouflon | Tarenbulle | Solgaleo | Batracné | Dispareptil // Pokémon Mouton, type Normal, n° 832 du Pokédex.
{Khélocrok} Quel est ce Pokémon ? | Khélocrok | Flabébé | Mélancolux | Lianaja | Sinistrail // Pokémon Mordillage, type Eau, n° 833 du Pokédex.
{Charbi} Quel est ce Pokémon ? | Charbi | Funécire | Terrakium | Escroco | Silvallié // Pokémon Charbon, type Roche, n° 837 du Pokédex.
{Wagomine} Quel est ce Pokémon ? | Wagomine | Météno | Dimoclès | Tiboudet | Couverdure // Pokémon Charbon, type Roche et Feu, n° 838 du Pokédex.
{Monthracite} Quel est ce Pokémon ? | Monthracite | Poichigeon | Baggiguane | Flambusard | Nigosier // Pokémon Charbon, type Roche et Feu, n° 839 du Pokédex.
{Dunaconda} Quel est ce Pokémon ? | Dunaconda | Arkéapti | Denticrisse | Incisache | Blindépique // Pokémon Serpensable, type Sol, n° 844 du Pokédex.
{Embrochet} Quel est ce Pokémon ? | Embrochet | Coléodôme | Crapustule | Argouste | Zoroark // Pokémon Fonceur, type Eau, n° 846 du Pokédex.
{Hastacuda} Quel est ce Pokémon ? | Hastacuda | Méios | Grotichon | Lanssorien | Galvagon // Pokémon Transperceur, type Eau, n° 847 du Pokédex.
{Scolocendre} Quel est ce Pokémon ? | Scolocendre | Rexillius | Necrozma | Démétéros | Kyurem // Pokémon Calorifère, type Feu et Insecte, n° 851 du Pokédex.
{Krakos} Quel est ce Pokémon ? | Krakos | Brutapode | Polarhume | Mélancolux | Marisson // Pokémon Jujitsu, type Combat, n° 853 du Pokédex.
{Bibichut} Quel est ce Pokémon ? | Bibichut | Pyrax | Solgaleo | Iguolta | Brindibou // Pokémon Calme, type Psy, n° 856 du Pokédex.
{Sorcilence} Quel est ce Pokémon ? | Sorcilence | Candine | Couafarel | Floette | Chacripan // Pokémon Silencieux, type Psy et Fée, n° 858 du Pokédex.
{Grimalin} Quel est ce Pokémon ? | Grimalin | Goupelin | Chacripan | Charbi | Floette // Pokémon Malin, type Ténèbres et Fée, n° 859 du Pokédex.
{Fourbelin} Quel est ce Pokémon ? | Fourbelin | Katagami | Minisange | Déflaisan | Xerneas // Pokémon Scélérat, type Ténèbres et Fée, n° 860 du Pokédex.
{Corayôme} Quel est ce Pokémon ? | Corayôme | Cobaltium | Noacier | Escroco | Bazoucan // Pokémon Corail, type Spectre, n° 864 du Pokédex.
{M. Glaquette} Quel est ce Pokémon ? | M. Glaquette | Zacian | Opermine | Flamoutan | Tritox // Pokémon Comédien, type Glace et Psy, n° 866 du Pokédex.
{Wattapik} Quel est ce Pokémon ? | Wattapik | Tokorico | Bleuseille | Symbios | Magearna // Pokémon Oursin, type Électrik, n° 871 du Pokédex.
{Beldeneige} Quel est ce Pokémon ? | Beldeneige | Duralugon | Flambusard | Chelours | Hélionceau // Pokémon Mite Givre, type Glace et Insecte, n° 873 du Pokédex.
{Dolman} Quel est ce Pokémon ? | Dolman | Théffroi | Scalproie | Brutalibré | Scrutella // Pokémon Mégalithe, type Roche, n° 874 du Pokédex.
{Pachyradjah} Quel est ce Pokémon ? | Pachyradjah | Frissonille | Darumarond | Trépassable | Golgopathe // Pokémon Pachycuivre, type Acier, n° 879 du Pokédex.
{Galvagon} Quel est ce Pokémon ? | Galvagon | Zéroïd | Angoliath | Meltan | Cupcanaille // Pokémon Fossile, type Électrik et Dragon, n° 880 du Pokédex.
{Galvagla} Quel est ce Pokémon ? | Galvagla | Floramantis | Ama-Ama | Melmetal | Géolithe // Pokémon Fossile, type Électrik et Glace, n° 881 du Pokédex.
{Hydragon} Quel est ce Pokémon ? | Hydragon | Morpeko | Dispareptil | Ratentif | Toxizap // Pokémon Fossile, type Eau et Dragon, n° 882 du Pokédex.
{Hydragla} Quel est ce Pokémon ? | Hydragla | Cancrelove | Chacripan | Anchwatt | Grillepattes // Pokémon Fossile, type Eau et Glace, n° 883 du Pokédex.
{Dispareptil} Quel est ce Pokémon ? | Dispareptil | Beldeneige | Meloetta | Miasmax | Viskuse // Pokémon Baby-sitter, type Dragon et Spectre, n° 886 du Pokédex.
{!Goupilou} À qui est cette ombre ? | Goupilou | Monorpale | Pomdrapi | Dunaja | Sidérella // Pokémon Renard, type Ténèbres, n° 827 du Pokédex.
{!Blindépique} À qui est cette ombre ? | Blindépique | Grenousse | Nigosier | Victini | Dunaja // Pokémon Épinarmure, type Plante et Combat, n° 652 du Pokédex.
{!Exagide} À qui est cette ombre ? | Exagide | Vivaldaim | Rototaupe | Funécire | Coléodôme // Pokémon Noble Lame, type Acier et Spectre, n° 681 du Pokédex.
{!Éthernatos} À qui est cette ombre ? | Éthernatos | Lunala | Berserkatt | Otaquin | Fantyrm // Pokémon Giga, type Poison et Dragon, n° 890 du Pokédex.
{!Dratatin} À qui est cette ombre ? | Dratatin | Necrozma | Tranchodon | Chelours | Némélios // Pokémon Jus Pomme, type Plante et Dragon, n° 842 du Pokédex.
{!Chelours} À qui est cette ombre ? | Chelours | Sapereau | Picassaut | Nymphali | Flamiaou // Pokémon Biscoteaux, type Normal et Combat, n° 760 du Pokédex.
{!Poulpaf} À qui est cette ombre ? | Poulpaf | Dedenne | Palarticho | Crocorible | Wimessir // Pokémon Caprice, type Combat, n° 852 du Pokédex.
{!Sapereau} À qui est cette ombre ? | Sapereau | Tokorico | Mucuscule | Brutapode | Muplodocus // Pokémon Fouisseur, type Normal, n° 659 du Pokédex.
{!Guérilande} À qui est cette ombre ? | Guérilande | Dedenne | Chacripan | Funécire | Couaneton // Pokémon Tressefleur, type Fée, n° 764 du Pokédex.
{!Crabagarre} À qui est cette ombre ? | Crabagarre | Dunaja | Dedenne | Tutankafer | Xerneas // Pokémon Boxeur, type Combat, n° 739 du Pokédex.
{!Zacian} À qui est cette ombre ? | Zacian | Lapyro | Boguérisse | Brindibou | Trioxhydre // Pokémon Valeureux, type Fée, n° 888 du Pokédex.
{!Muplodocus} À qui est cette ombre ? | Muplodocus | Tritox | Tutafeh | Polagriffe | Flamiaou // Pokémon Dragon, type Dragon, n° 706 du Pokédex.
{!Trioxhydre} À qui est cette ombre ? | Trioxhydre | Kyurem | Roussil | Amagara | Mateloutre // Pokémon Brutal, type Ténèbres et Dragon, n° 635 du Pokédex.
{!Corvaillus} À qui est cette ombre ? | Corvaillus | Manternel | Strassie | Hexadron | Mucuscule // Pokémon Corbeau, type Vol et Acier, n° 823 du Pokédex.
{!Sorbouboul} À qui est cette ombre ? | Sorbouboul | Darumacho | Roussil | Ixon | Feunnec // Pokémon Congère, type Glace, n° 584 du Pokédex.
{!Sepiatroce} À qui est cette ombre ? | Sepiatroce | Crocorible | Pyrobut | Diancie | Xerneas // Pokémon Révolution, type Ténèbres et Psy, n° 687 du Pokédex.
{!Bekaglaçon} À qui est cette ombre ? | Bekaglaçon | Ponchiot | Poulpaf | Berserkatt | Morpeko // Pokémon Pingouin, type Glace, n° 875 du Pokédex.
{!Marisson} À qui est cette ombre ? | Marisson | Chovsourir | Ponchiot | Desséliande | Dodoala // Pokémon Bogue, type Plante, n° 650 du Pokédex.
{!Amagara} À qui est cette ombre ? | Amagara | Flamiaou | Ixon | Vaututrice | Lapyro // Pokémon Toundra, type Roche et Glace, n° 698 du Pokédex.
{!Tritox} À qui est cette ombre ? | Tritox | Viridium | Zoroark | Exagide | Denticrisse // Pokémon Toxilézard, type Poison et Feu, n° 757 du Pokédex.
{!Venalgue} À qui est cette ombre ? | Venalgue | Zorua | Diancie | Polarhume | Lunala // Pokémon Simulalgue, type Poison et Eau, n° 690 du Pokédex.
{!Reshiram} À qui est cette ombre ? | Reshiram | Amagara | Gaulet | Oratoria | Clamiral // Pokémon Blanc Réel, type Dragon et Feu, n° 643 du Pokédex.
{!Doudouvet} À qui est cette ombre ? | Doudouvet | Cobaltium | Bekaglaçon | Desséliande | Larvibule // Pokémon Boule Coton, type Plante et Fée, n° 546 du Pokédex.
{!Malamandre} À qui est cette ombre ? | Malamandre | Lucanon | Quartermac | Grillepattes | Marshadow // Pokémon Toxilézard, type Poison et Feu, n° 758 du Pokédex.
{!Brocélôme} À qui est cette ombre ? | Brocélôme | Brutalibré | Coupenotte | Brindibou | Reshiram // Pokémon Souche, type Spectre et Plante, n° 708 du Pokédex.
{!Genesect} À qui est cette ombre ? | Genesect | Moustillon | Pyrobut | Poulpaf | Couaneton // Pokémon Paléozoïque, type Insecte et Acier, n° 649 du Pokédex.
{!Nigosier} À qui est cette ombre ? | Nigosier | Nucléos | Amagara | Nounourson | Funécire // Pokémon Avaltouron, type Vol et Eau, n° 845 du Pokédex.
{!Necrozma} À qui est cette ombre ? | Necrozma | Wimessir | Vipélierre | Hoopa | Gouroutan // Pokémon Prisme, type Psy, n° 800 du Pokédex.
{!Kyurem} À qui est cette ombre ? | Kyurem | Lanssorien | Rongourmand | Verpom | Trousselin // Pokémon Frontière, type Dragon et Glace, n° 646 du Pokédex.
{!Gruikui} À qui est cette ombre ? | Gruikui | Zekrom | Majaspic | Efflèche | Nucléos // Pokémon Cochon Feu, type Feu, n° 498 du Pokédex.
{!Scrutella} À qui est cette ombre ? | Scrutella | Moustillon | Zoroark | Solgaleo | Feuillajou // Pokémon Dévisageur, type Psy, n° 574 du Pokédex.
{!Galvaran} À qui est cette ombre ? | Galvaran | Limonde | Nucléos | Ékaïser | Tritonde // Pokémon Générateur, type Électrik et Normal, n° 694 du Pokédex.
{!Flotajou} À qui est cette ombre ? | Flotajou | Ptyranidur | Ponchiot | Voltoutou | Larvibule // Pokémon Jet d'Eau, type Eau, n° 515 du Pokédex.
{!Brutapode} À qui est cette ombre ? | Brutapode | Polarhume | Vivaldaim | Tutankafer | Larveyette // Pokémon Mégaplopode, type Insecte et Poison, n° 545 du Pokédex.
{!Majaspic} À qui est cette ombre ? | Majaspic | Plumeline | Dunaja | Araqua | Dodoala // Pokémon Majestueux, type Plante, n° 497 du Pokédex.
{!Crèmy} À qui est cette ombre ? | Crèmy | Crabagarre | Denticrisse | Chovsourir | Sinistrail // Pokémon Crème, type Fée, n° 868 du Pokédex.
{!Fantyrm} À qui est cette ombre ? | Fantyrm | Sinistrail | Majaspic | Draïeul | Ouistempo // Pokémon Âme Errante, type Dragon et Spectre, n° 885 du Pokédex.
{!Feunnec} À qui est cette ombre ? | Feunnec | Psystigri | Lunala | Sidérella | Efflèche // Pokémon Renard, type Feu, n° 653 du Pokédex.
{!Plumeline} À qui est cette ombre ? | Plumeline | Mimiqui | Tranchodon | Grelaçon | Scrutella // Pokémon Danse, type Feu et Vol, n° 741 du Pokédex.
{!Mimiqui} À qui est cette ombre ? | Mimiqui | Gaulet | Yveltal | Arkéapti | Némélios // Pokémon Fantômasque, type Spectre et Fée, n° 778 du Pokédex.
{!Togedemaru} À qui est cette ombre ? | Togedemaru | Otarlette | Flamiaou | Kyurem | Froussardine // Pokémon Roulenboule, type Électrik et Acier, n° 777 du Pokédex.
{!Larveyette} À qui est cette ombre ? | Larveyette | Félinferno | Déflaisan | Lançargot | Angoliath // Pokémon Couture, type Insecte et Plante, n° 540 du Pokédex.
{!Passerouge} À qui est cette ombre ? | Passerouge | Coléodôme | Hexagel | Monorpale | Oratoria // Pokémon Rougegorge, type Normal et Vol, n° 661 du Pokédex.
{!Grindur} À qui est cette ombre ? | Grindur | Hexagel | Grenousse | Vaututrice | Pitrouille // Pokémon Graine Épine, type Plante et Acier, n° 597 du Pokédex.
{!Zamazenta} À qui est cette ombre ? | Zamazenta | Manternel | Brindibou | Félinferno | Genesect // Pokémon Valeureux, type Combat, n° 889 du Pokédex.
{!Flambino} À qui est cette ombre ? | Flambino | Torgamord | Minisange | Salarsen | Pyronille // Pokémon Lapin, type Feu, n° 813 du Pokédex.
{!Rocabot} À qui est cette ombre ? | Rocabot | Psystigri | Darumarond | Rongourmand | Denticrisse // Pokémon Chiot, type Roche, n° 744 du Pokédex.
{!Bruyverne} À qui est cette ombre ? | Bruyverne | Tutankafer | Nounourson | Fluvetin | Marshadow // Pokémon Ondes, type Vol et Dragon, n° 715 du Pokédex.
{!Rongourmand} À qui est cette ombre ? | Rongourmand | Feuillajou | Badabouin | Strassie | Lanssorien // Pokémon Joufflu, type Normal, n° 819 du Pokédex.
{!Coupenotte} À qui est cette ombre ? | Coupenotte | Venalgue | Coléodôme | Flambino | Lanssorien // Pokémon Crocs, type Dragon, n° 610 du Pokédex.
{!Otaquin} À qui est cette ombre ? | Otaquin | Charmilly | Venalgue | Théffroi | Boréas // Pokémon Otarie, type Eau, n° 728 du Pokédex.
{!Manternel} À qui est cette ombre ? | Manternel | Polagriffe | Gorythmic | Florges | Flamajou // Pokémon Précepteur, type Insecte et Plante, n° 542 du Pokédex.
{!Sinistrail} À qui est cette ombre ? | Sinistrail | Nigosier | Chovsourir | Sonistrelle | Ékaïser // Pokémon Varech, type Spectre et Plante, n° 781 du Pokédex.
{!Viridium} À qui est cette ombre ? | Viridium | Xerneas | Ponchiot | Crocorible | Sonistrelle // Pokémon Plaine Verte, type Plante et Combat, n° 640 du Pokédex.
{!Gringolem} À qui est cette ombre ? | Gringolem | Reshiram | Aéroptéryx | Viridium | Denticrisse // Pokémon Golem Ancien, type Sol et Spectre, n° 622 du Pokédex.
{!Mélancolux} À qui est cette ombre ? | Mélancolux | Strassie | Ponchiot | Miamiasme | Vaututrice // Pokémon Lampe, type Spectre et Feu, n° 608 du Pokédex.
{!Morpeko} À qui est cette ombre ? | Morpeko | Grillepattes | Archéduc | Duralugon | Lunala // Pokémon Volt Face, type Électrik et Ténèbres, n° 877 du Pokédex.
{!Lézargus} À qui est cette ombre ? | Lézargus | Lapyro | Miamiasme | Bekaglaçon | Lougaroc // Pokémon Agent Secret, type Eau, n° 818 du Pokédex.
{!Météno} À qui est cette ombre ? | Météno | Tritox | Chovsourir | Manglouton | Sapereau // Pokémon Météore, type Roche et Vol, n° 774 du Pokédex.
{!Statitik} À qui est cette ombre ? | Statitik | Zorua | Lunala | Terrakium | Grenousse // Pokémon Crampon, type Insecte et Électrik, n° 595 du Pokédex.
{!Tutankafer} À qui est cette ombre ? | Tutankafer | Arkéapti | Florges | Nounourson | Dedenne // Pokémon Cercueil, type Spectre, n° 563 du Pokédex.
{!Larméléon} À qui est cette ombre ? | Larméléon | Miamiasme | Emolga | Hexadron | Furaiglon // Pokémon Lézard'Eau, type Eau, n° 816 du Pokédex.
{!Voltoutou} À qui est cette ombre ? | Voltoutou | Zygarde | Sucroquin | Malamandre | Diancie // Pokémon Chiot, type Électrik, n° 835 du Pokédex.
{!Pandespiègle} À qui est cette ombre ? | Pandespiègle | Malamandre | Matoufeu | Amphinobi | Galvaran // Pokémon Garnement, type Combat, n° 674 du Pokédex.
{!Gorythmic} À qui est cette ombre ? | Gorythmic | Minotaupe | Carabing | Crèmy | Sapereau // Pokémon Batteur, type Plante, n° 812 du Pokédex.
{!Berserkatt} À qui est cette ombre ? | Berserkatt | Sepiatroce | Vaututrice | Plumeline | Efflèche // Pokémon Viking, type Acier, n° 863 du Pokédex.
{!Arkéapti} À qui est cette ombre ? | Arkéapti | Tic | Ponchiot | Rototaupe | Feunnec // Pokémon Oisancien, type Roche et Vol, n° 566 du Pokédex.
{!Bazoucan} À qui est cette ombre ? | Bazoucan | Melmetal | Araqua | Venalgue | Cliticlic // Pokémon Canon, type Normal et Vol, n° 733 du Pokédex.
{!Crocorible} À qui est cette ombre ? | Crocorible | Grelaçon | Gouroutan | Chovsourir | Frissonille // Pokémon Intimidation, type Sol et Ténèbres, n° 553 du Pokédex.
{!Manglouton} À qui est cette ombre ? | Manglouton | Tutankafer | Genesect | Mimiqui | Volcanion // Pokémon Patrouille, type Normal, n° 734 du Pokédex.
{!Tutétékri} À qui est cette ombre ? | Tutétékri | Magearna | Rocabot | Verpom | Zygarde // Pokémon Rancune, type Sol et Spectre, n° 867 du Pokédex.
{!Silvallié} À qui est cette ombre ? | Silvallié | Pitrouille | Bargantua | Ouistempo | Flambusard // Pokémon Multigénome, type Normal, n° 773 du Pokédex.
{!Tritonde} À qui est cette ombre ? | Tritonde | Poulpaf | Statitik | Poichigeon | Bacabouh // Pokémon Têtard, type Eau, n° 535 du Pokédex.
{!Monorpale} À qui est cette ombre ? | Monorpale | Éthernatos | Mimiqui | Nounourson | Larveyette // Pokémon Glaive, type Acier et Spectre, n° 679 du Pokédex.
{!Toxizap} À qui est cette ombre ? | Toxizap | Solochi | Pitrouille | Mélancolux | Kyurem // Pokémon Poupon, type Électrik et Poison, n° 848 du Pokédex.
{!Grotichon} À qui est cette ombre ? | Grotichon | Nounourson | Grindur | Flambusard | Rototaupe // Pokémon Cochon Feu, type Feu et Combat, n° 499 du Pokédex.
{!Tutafeh} À qui est cette ombre ? | Tutafeh | Morpeko | Guérilande | Sepiatop | Lançargot // Pokémon Âme, type Spectre, n° 562 du Pokédex.
{!Théffroi} À qui est cette ombre ? | Théffroi | Pandespiègle | Brutapode | Flambusard | Fluvetin // Pokémon Thé Noir, type Spectre, n° 854 du Pokédex.
{!Chapotus} À qui est cette ombre ? | Chapotus | Éthernatos | Melmetal | Nymphali | Araqua // Pokémon Serein, type Psy, n° 857 du Pokédex.
{!Tokorico} À qui est cette ombre ? | Tokorico | Doudouvet | Melmetal | Tiboudet | Minotaupe // Pokémon Tutélaire, type Électrik et Fée, n° 785 du Pokédex.
{!Flamiaou} À qui est cette ombre ? | Flamiaou | Baggaïd | Lugulabre | Necrozma | Zacian // Pokémon Chat Feu, type Feu, n° 725 du Pokédex.
{!Démétéros} À qui est cette ombre ? | Démétéros | Crèmy | Sorbouboul | Flambusard | Couaneton // Pokémon Fertilité, type Sol et Vol, n° 645 du Pokédex.
{!Rototaupe} À qui est cette ombre ? | Rototaupe | Gringolem | Drakkarmin | Trioxhydre | Crabagarre // Pokémon Taupe, type Sol, n° 529 du Pokédex.
{!Bargantua} À qui est cette ombre ? | Bargantua | Charmilly | Zoroark | Vivaldaim | Efflèche // Pokémon Violent, type Eau, n° 550 du Pokédex.
{!Polagriffe} À qui est cette ombre ? | Polagriffe | Morpeko | Zéblitz | Pomdrapi | Venalgue // Pokémon Congelé, type Glace, n° 614 du Pokédex.
{!Carapagos} À qui est cette ombre ? | Carapagos | Zéblitz | Pitrouille | Trioxhydre | Gruikui // Pokémon Tortantique, type Eau et Roche, n° 564 du Pokédex.
{!Duralugon} À qui est cette ombre ? | Duralugon | Aéroptéryx | Gruikui | Chacripan | Larveyette // Pokémon Alliage, type Acier et Dragon, n° 884 du Pokédex.
{!Lugulabre} À qui est cette ombre ? | Lugulabre | Boumata | Ptyranidur | Polagriffe | Tiboudet // Pokémon Invitation, type Spectre et Feu, n° 609 du Pokédex.
{!Fluvetin} À qui est cette ombre ? | Fluvetin | Duralugon | Tic | Pyrobut | Pandespiègle // Pokémon Fragrance, type Fée, n° 682 du Pokédex.
{!Ponchiot} À qui est cette ombre ? | Ponchiot | Baggiguane | Sucreine | Scrutella | Hexagel // Pokémon Chiot, type Normal, n° 506 du Pokédex.
{!Boréas} À qui est cette ombre ? | Boréas | Fulguris | Tutafeh | Poulpaf | Grelaçon // Pokémon Tornade, type Vol, n° 641 du Pokédex.
{!Strassie} À qui est cette ombre ? | Strassie | Pomdrapi | Zamazenta | Silvallié | Funécire // Pokémon Joyau, type Roche et Fée, n° 703 du Pokédex.
{!Cobaltium} À qui est cette ombre ? | Cobaltium | Couafarel | Couaneton | Miamiasme | Manternel // Pokémon Cœur de Fer, type Acier et Combat, n° 638 du Pokédex.
{!Hexadron} À qui est cette ombre ? | Hexadron | Sapereau | Symbios | Angoliath | Fantyrm // Pokémon Escadron, type Combat, n° 870 du Pokédex.
{!Vostourno} À qui est cette ombre ? | Vostourno | Flambusard | Dunaja | Bargantua | Zéblitz // Pokémon Couche, type Ténèbres et Vol, n° 629 du Pokédex.
{!Polthégeist} À qui est cette ombre ? | Polthégeist | Nucléos | Lunala | Ouistempo | Sepiatroce // Pokémon Thé Noir, type Spectre, n° 855 du Pokédex.
{!Ixon} À qui est cette ombre ? | Ixon | Gringolem | Malamandre | Brindibou | Rototaupe // Pokémon Barrage, type Ténèbres et Normal, n° 862 du Pokédex.
{!Matoufeu} À qui est cette ombre ? | Matoufeu | Grenousse | Funécire | Sucroquin | Archéduc // Pokémon Chat Feu, type Feu, n° 726 du Pokédex.
{!Moumouton} À qui est cette ombre ? | Moumouton | Pyronille | Darumarond | Ixon | Carapagos // Pokémon Mouton, type Normal, n° 831 du Pokédex.
{!Lançargot} À qui est cette ombre ? | Lançargot | Grillepattes | Necrozma | Venalgue | Cobaltium // Pokémon Chevalier, type Insecte et Acier, n° 589 du Pokédex.
{!Palarticho} À qui est cette ombre ? | Palarticho | Escargaume | Lianaja | Boguérisse | Rongourmand // Pokémon Canard Fou, type Combat, n° 865 du Pokédex.
{!Draïeul} À qui est cette ombre ? | Draïeul | Mascaïman | Golemastoc | Lougaroc | Zamazenta // Pokémon Nonchalant, type Normal et Dragon, n° 780 du Pokédex.
{!Hexagel} À qui est cette ombre ? | Hexagel | Psystigri | Chovsourir | Bazoucan | Tutafeh // Pokémon Cristal, type Glace, n° 615 du Pokédex.
{!Ékaïser} À qui est cette ombre ? | Ékaïser | Frissonille | Lézargus | Pomdrapi | Pyrax // Pokémon Écailles, type Dragon et Combat, n° 784 du Pokédex.
{!Mygavolt} À qui est cette ombre ? | Mygavolt | Frissonille | Funécire | Lianaja | Boumata // Pokémon Araclectrik, type Insecte et Électrik, n° 596 du Pokédex.
{!Roitiflam} À qui est cette ombre ? | Roitiflam | Couafarel | Cobaltium | Grotichon | Lézargus // Pokémon Grochon Feu, type Feu et Combat, n° 500 du Pokédex.
{!Couafarel} À qui est cette ombre ? | Couafarel | Nigosier | Blindépique | Rocabot | Manternel // Pokémon Caniche, type Normal, n° 676 du Pokédex.
{!Ratentif} À qui est cette ombre ? | Ratentif | Vivaldaim | Limonde | Amphinobi | Nanméouïe // Pokémon Espion, type Normal, n° 504 du Pokédex.
{!Zekrom} À qui est cette ombre ? | Zekrom | Vaututrice | Brutapode | Lapyro | Salarsen // Pokémon Noir Idéal, type Dragon et Électrik, n° 644 du Pokédex.
{!Nymphali} À qui est cette ombre ? | Nymphali | Croâporal | Venalgue | Fulguris | Coléodôme // Pokémon Attachant, type Fée, n° 700 du Pokédex.
{!Baggiguane} À qui est cette ombre ? | Baggiguane | Limonde | Cliticlic | Larméléon | Boréas // Pokémon Mue, type Ténèbres et Combat, n° 559 du Pokédex.
{!Meltan} À qui est cette ombre ? | Meltan | Arkéapti | Baggaïd | Flotajou | Scrutella // Pokémon Écrou, type Acier, n° 808 du Pokédex.
{!Némélios} À qui est cette ombre ? | Némélios | Denticrisse | Pyrobut | Xerneas | Vivaldaim // Pokémon Royal, type Feu et Normal, n° 668 du Pokédex.
{!Boguérisse} À qui est cette ombre ? | Boguérisse | Boréas | Lézargus | Miamiasme | Roussil // Pokémon Épinarmure, type Plante, n° 651 du Pokédex.
{!Gouroutan} À qui est cette ombre ? | Gouroutan | Coupenotte | Rocabot | Zéblitz | Bruyverne // Pokémon Grand Sage, type Normal et Psy, n° 765 du Pokédex.
{!Ptyranidur} À qui est cette ombre ? | Ptyranidur | Clamiral | Croquine | Lapyro | Polarhume // Pokémon Prince, type Roche et Dragon, n° 696 du Pokédex.
{!Victini} À qui est cette ombre ? | Victini | Sucroquin | Brutalibré | Malamandre | Otarlette // Pokémon Victoire, type Psy et Feu, n° 494 du Pokédex.
{!Sonistrelle} À qui est cette ombre ? | Sonistrelle | Fluvetin | Couafarel | Darumarond | Trompignon // Pokémon Ondes, type Vol et Dragon, n° 714 du Pokédex.
{!Fulgudog} À qui est cette ombre ? | Fulgudog | Lançargot | Coupenotte | Zekrom | Hélionceau // Pokémon Chien, type Électrik, n° 836 du Pokédex.
{!Nanméouïe} À qui est cette ombre ? | Nanméouïe | Lapyro | Passerouge | Majaspic | Yveltal // Pokémon Audition, type Normal, n° 531 du Pokédex.
{!Tic} À qui est cette ombre ? | Tic | Melmetal | Solochi | Poichigeon | Éthernatos // Pokémon Engrenage, type Acier, n° 599 du Pokédex.
{!Pyrobut} À qui est cette ombre ? | Pyrobut | Sorbébé | Solgaleo | Némélios | Verpom // Pokémon Buteur, type Feu, n° 815 du Pokédex.
{!Baggaïd} À qui est cette ombre ? | Baggaïd | Zekrom | Fantyrm | Lapyro | Brutalibré // Pokémon Gang, type Ténèbres et Combat, n° 560 du Pokédex.
{!Amphinobi} À qui est cette ombre ? | Amphinobi | Tokorico | Monorpale | Trousselin | Crèmy // Pokémon Ninja, type Eau et Ténèbres, n° 658 du Pokédex.
{!Lapyro} À qui est cette ombre ? | Lapyro | Efflèche | Strassie | Bacabouh | Pandespiègle // Pokémon Lapin, type Feu, n° 814 du Pokédex.
{!Flamajou} À qui est cette ombre ? | Flamajou | Chacripan | Fulgudog | Xerneas | Venalgue // Pokémon Brûlant, type Feu, n° 513 du Pokédex.
Lequel est Monthracite ? | {Monthracite} | {Colimucus} | {Sonistrelle} | {Kungfouine} | {Nigosier} // Pokémon Charbon, type Roche et Feu, n° 839 du Pokédex.
Lequel est Hydragon ? | {Hydragon} | {Galvaran} | {Séracrawl} | {Farfaduvet} | {Rhinolove} // Pokémon Fossile, type Eau et Dragon, n° 882 du Pokédex.
Lequel est Colimucus ? | {Colimucus} | {Mamanbo} | {Lewsor} | {Magearna} | {Ékaïser} // Pokémon Mollusque, type Dragon, n° 705 du Pokédex.
Lequel est Cupcanaille ? | {Cupcanaille} | {Solgaleo} | {Bourrinos} | {Mascaïman} | {Cobaltium} // Pokémon Mousseline, type Fée, n° 685 du Pokédex.
Lequel est Lépidonille ? | {Lépidonille} | {Sucreine} | {Hexagel} | {Diancie} | {Drakkarmin} // Pokémon Exhalécaille, type Insecte, n° 664 du Pokédex.
Lequel est Ponchien ? | {Ponchien} | {Bargantua} | {Keldeo} | {Hélionceau} | {Morpeko} // Pokémon Chien Fidèle, type Normal, n° 507 du Pokédex.
Lequel est Bibichut ? | {Bibichut} | {Farfaduvet} | {Goupilou} | {Mascaïman} | {Mamanbo} // Pokémon Calme, type Psy, n° 856 du Pokédex.
Lequel est Lakmécygne ? | {Lakmécygne} | {Gorythmic} | {Fulgudog} | {Piclairon} | {Strassie} // Pokémon Cygne, type Eau et Vol, n° 581 du Pokédex.
Lequel est Argouste ? | {Argouste} | {Nodulithe} | {Badabouin} | {Yveltal} | {Scrutella} // Pokémon Filature, type Normal, n° 735 du Pokédex.
Lequel est Roublenard ? | {Roublenard} | {Passerouge} | {Statitik} | {Crabagarre} | {Beldeneige} // Pokémon Renard, type Ténèbres, n° 828 du Pokédex.
Lequel est Séracrawl ? | {Séracrawl} | {Lépidonille} | {Feuillajou} | {Sapereau} | {Passerouge} // Pokémon Iceberg, type Glace, n° 713 du Pokédex.
Lequel est Dragmara ? | {Dragmara} | {Magearna} | {Exagide} | {Polarhume} | {Torgamord} // Pokémon Toundra, type Roche et Glace, n° 699 du Pokédex.
Lequel est Aflamanoir ? | {Aflamanoir} | {Salarsen} | {Moyade} | {Incisache} | {Poichigeon} // Pokémon Tamanoir, type Feu, n° 631 du Pokédex.
Lequel est Larvadar ? | {Larvadar} | {Feuiloutan} | {Moustillon} | {Tokopisco} | {Cupcanaille} // Pokémon Larve, type Insecte, n° 824 du Pokédex.
Lequel est Maracachi ? | {Maracachi} | {Gigalithe} | {Gueriaigle} | {Mygavolt} | {Dunaconda} // Pokémon Cactus, type Plante, n° 556 du Pokédex.
Lequel est Trépassable ? | {Trépassable} | {Flotoutan} | {Vémini} | {Xerneas} | {Argouste} // Pokémon Châtod'Sable, type Spectre et Sol, n° 770 du Pokédex.
Lequel est Excavarenne ? | {Excavarenne} | {Furaiglon} | {Tritox} | {Dunaja} | {Candine} // Pokémon Fouisseur, type Normal et Sol, n° 660 du Pokédex.
Lequel est Wattapik ? | {Wattapik} | {Bazoucan} | {Lanssorien} | {Clamiral} | {Draïeul} // Pokémon Oursin, type Électrik, n° 871 du Pokédex.
Lequel est Mushana ? | {Mushana} | {Arrozard} | {Floramantis} | {Kravarech} | {Polthégeist} // Pokémon Rêveur, type Psy, n° 518 du Pokédex.
Lequel est Miasmax ? | {Miasmax} | {Polarhume} | {Dragmara} | {Oratoria} | {Trépassable} // Pokémon Dépotoir, type Poison, n° 569 du Pokédex.
Lequel est Tokopiyon ? | {Tokopiyon} | {Moumouflon} | {Pierroteknik} | {Boguérisse} | {Lakmécygne} // Pokémon Tutélaire, type Psy et Fée, n° 786 du Pokédex.
Lequel est Colombeau ? | {Colombeau} | {Nanméouïe} | {Volcanion} | {Couverdure} | {Katagami} // Pokémon Sauvapigeon, type Normal et Vol, n° 520 du Pokédex.
Lequel est Zébibron ? | {Zébibron} | {Bibichut} | {Feuiloutan} | {Opermine} | {Nanméouïe} // Pokémon Étincélec, type Électrik, n° 522 du Pokédex.
Lequel est Tokopisco ? | {Tokopisco} | {Bibichut} | {Wagomine} | {Judokrak} | {Roussil} // Pokémon Tutélaire, type Eau et Fée, n° 788 du Pokédex.
Lequel est Hastacuda ? | {Hastacuda} | {Ama-Ama} | {Flotoutan} | {Diancie} | {Chacripan} // Pokémon Transperceur, type Eau, n° 847 du Pokédex.
Lequel est Sorcilence ? | {Sorcilence} | {Judokrak} | {Victini} | {Déflaisan} | {Ptyranidur} // Pokémon Silencieux, type Psy et Fée, n° 858 du Pokédex.
Lequel est Câblifère ? | {Câblifère} | {Lougaroc} | {Sovkipou} | {Pomdrapi} | {Nounourson} // Pokémon Luminaire, type Électrik, n° 796 du Pokédex.
Lequel est Fourbelin ? | {Fourbelin} | {Galvaran} | {Mandrillon} | {Bekaglaçon} | {Blancoton} // Pokémon Scélérat, type Ténèbres et Fée, n° 860 du Pokédex.
Lequel est Opermine ? | {Opermine} | {Batracné} | {Roublenard} | {Tutétékri} | {M. Glaquette} // Pokémon Bimane, type Roche et Eau, n° 688 du Pokédex.
Lequel est Scolocendre ? | {Scolocendre} | {Colombeau} | {Opermine} | {Corvaillus} | {Picassaut} // Pokémon Calorifère, type Feu et Insecte, n° 851 du Pokédex.
Lequel est Sarmuraï ? | {Sarmuraï} | {Charpenti} | {Ohmassacre} | {Pyronille} | {Couverdure} // Pokémon Blindé, type Insecte et Eau, n° 768 du Pokédex.
Lequel est Spododo ? | {Spododo} | {Croquine} | {Tutafeh} | {Coléodôme} | {Fourbelin} // Pokémon Luminescent, type Plante et Fée, n° 755 du Pokédex.
Lequel est Scobolide ? | {Scobolide} | {Aflamanoir} | {Crabaraque} | {Lakmécygne} | {Ohmassacre} // Pokémon Coconplopode, type Insecte et Poison, n° 544 du Pokédex.
Lequel est Banshitrouye ? | {Banshitrouye} | {Astronelle} | {Lakmécygne} | {Frissonille} | {Baggiguane} // Pokémon Citrouille, type Spectre et Plante, n° 711 du Pokédex.
Lequel est Géolithe ? | {Géolithe} | {Chinchidou} | {Tokopisco} | {Ohmassacre} | {Tarenbulle} // Pokémon Minerai, type Roche, n° 525 du Pokédex.
Lequel est Bourrinos ? | {Bourrinos} | {Bombydou} | {Judokrak} | {Miasmax} | {Karaclée} // Pokémon Cheval Trait, type Sol, n° 750 du Pokédex.
{Brindibou} En quoi évolue Brindibou ? | Efflèche | Aéroptéryx | Incisache | Géolithe | Moumouton // Pokémon Plum'acérée, type Plante et Vol, n° 723 du Pokédex.
{Tritonde} En quoi évolue Tritonde ? | Batracné | Vipélierre | Ponchien | Argouste | Viskuse // Pokémon Vibration, type Eau et Sol, n° 536 du Pokédex.
{Mesmérella} En quoi évolue Mesmérella ? | Sidérella | Brutapode | Bruyverne | Polarhume | Pitrouille // Pokémon Cosmique, type Psy, n° 576 du Pokédex.
{Mélancolux} En quoi évolue Mélancolux ? | Lugulabre | Necrozma | Vipélierre | Bétochef | Chapotus // Pokémon Invitation, type Spectre et Feu, n° 609 du Pokédex.
{Munna} En quoi évolue Munna ? | Mushana | Fulgudog | Morpeko | Passerouge | Lançargot // Pokémon Rêveur, type Psy, n° 518 du Pokédex.
{Coléodôme} En quoi évolue Coléodôme ? | Astronelle | Démétéros | Anchwatt | Lianaja | Gringolem // Pokémon Sept Points, type Insecte et Psy, n° 826 du Pokédex.
{Colimucus} En quoi évolue Colimucus ? | Muplodocus | Mouscoto | Venalgue | Oratoria | Carapagos // Pokémon Dragon, type Dragon, n° 706 du Pokédex.
{Efflèche} En quoi évolue Efflèche ? | Archéduc | Iguolta | Théffroi | Tokorico | Lampignon // Pokémon Plumeflèche, type Plante et Spectre, n° 724 du Pokédex.
{Gruikui} En quoi évolue Gruikui ? | Grotichon | Scalproie | Maracachi | Venalgue | Flamoutan // Pokémon Cochon Feu, type Feu et Combat, n° 499 du Pokédex.
{Pandespiègle} En quoi évolue Pandespiègle ? | Pandarbare | Neitram | Sorboul | Venalgue | Zygarde // Pokémon Patibulaire, type Combat et Ténèbres, n° 675 du Pokédex.
{Diamat} En quoi évolue Diamat ? | Trioxhydre | Spododo | Necrozma | Pomdrapi | Lugulabre // Pokémon Brutal, type Ténèbres et Dragon, n° 635 du Pokédex.
{Nounourson} En quoi évolue Nounourson ? | Chelours | Sapereau | Tokotoro | Fragilady | Ama-Ama // Pokémon Biscoteaux, type Normal et Combat, n° 760 du Pokédex.
{Lewsor} En quoi évolue Lewsor ? | Neitram | Tritonde | Feuillajou | Colombeau | Chrysapile // Pokémon Cerveau, type Psy, n° 606 du Pokédex.
{Khélocrok} En quoi évolue Khélocrok ? | Torgamord | Théffroi | Araqua | Viridium | Lépidonille // Pokémon Morsure, type Eau et Roche, n° 834 du Pokédex.
{Frissonille} En quoi évolue Frissonille ? | Beldeneige | Couaneton | Mastouffe | Mélancolux | Iguolta // Pokémon Mite Givre, type Glace et Insecte, n° 873 du Pokédex.
{Charpenti} En quoi évolue Charpenti ? | Ouvrifier | Tranchodon | Mimantis | Scolocendre | Rototaupe // Pokémon Costaud, type Combat, n° 533 du Pokédex.
{Pitrouille} En quoi évolue Pitrouille ? | Banshitrouye | Chinchidou | Clamiral | Mimantis | Colombeau // Pokémon Citrouille, type Spectre et Plante, n° 711 du Pokédex.
{Roussil} En quoi évolue Roussil ? | Goupelin | Voltoutou | Sorboul | Méios | Déflaisan // Pokémon Renard, type Feu et Psy, n° 655 du Pokédex.
{Larméléon} En quoi évolue Larméléon ? | Arrozard | Dolman | Engloutyran | Tokorico | Escargaume // Pokémon Lézard'Eau, type Eau, n° 817 du Pokédex.
{Tic} En quoi évolue Tic ? | Clic | Flotoutan | Anchwatt | Cocotine | Pitrouille // Pokémon Engrenage, type Acier, n° 600 du Pokédex.
{Bibichut} En quoi évolue Bibichut ? | Chapotus | Picassaut | Victini | Chrysapile | Gigalithe // Pokémon Serein, type Psy, n° 857 du Pokédex.
{Miamiasme} En quoi évolue Miamiasme ? | Miasmax | Mélancolux | Piclairon | Brindibou | Tic // Pokémon Dépotoir, type Poison, n° 569 du Pokédex.
{Lampéroie} En quoi évolue Lampéroie ? | Ohmassacre | Nigosier | Manternel | Cancrelove | Vipélierre // Pokémon Électrophore, type Électrik, n° 604 du Pokédex.
{Crabicoque} En quoi évolue Crabicoque ? | Crabaraque | Iguolta | Voltoutou | Gringolem | Cancrelove // Pokémon Lapidicole, type Insecte et Roche, n° 558 du Pokédex.
{Kungfouine} En quoi évolue Kungfouine ? | Shaofouine | Fluvetin | Zygarde | Ékaïser | Nigosier // Pokémon Art Martial, type Combat, n° 620 du Pokédex.
{Grindur} En quoi évolue Grindur ? | Noacier | Mucuscule | Necrozma | Monthracite | Khélocrok // Pokémon Boule Épine, type Plante et Acier, n° 598 du Pokédex.
{Colombeau} En quoi évolue Colombeau ? | Déflaisan | Fluvetin | Scalproie | Ékaïser | Pandespiègle // Pokémon Fier, type Normal et Vol, n° 521 du Pokédex.
{Croquine} En quoi évolue Croquine ? | Candine | Feunnec | Araqua | Strassie | Rexillius // Pokémon Fruit, type Plante, n° 762 du Pokédex.
{Larvadar} En quoi évolue Larvadar ? | Coléodôme | Lapyro | Crocorible | Floette | Roitiflam // Pokémon Radôme, type Insecte et Psy, n° 825 du Pokédex.
{Escargaume} En quoi évolue Escargaume ? | Limaspeed | Mistigrix | Mastouffe | Frison | Fermite // Pokémon Exuviateur, type Insecte, n° 617 du Pokédex.
== a10 3
{!Miradar} À qui est cette ombre ? | Miradar | Ratentif | Draïeul | Iguolta | Wimessir // Pokémon Vigilant, type Normal, n° 505 du Pokédex.
{!Ponchien} À qui est cette ombre ? | Ponchien | Ponchiot | Excavarenne | Silvallié | Némélios // Pokémon Chien Fidèle, type Normal, n° 507 du Pokédex.
{!Léopardus} À qui est cette ombre ? | Léopardus | Chacripan | Vostourno | Pandarbare | Sepiatop // Pokémon Implacable, type Ténèbres, n° 510 du Pokédex.
{!Feuiloutan} À qui est cette ombre ? | Feuiloutan | Feuillajou | Verpom | Mimantis | Larveyette // Pokémon Singépine, type Plante, n° 512 du Pokédex.
{!Flamoutan} À qui est cette ombre ? | Flamoutan | Flamajou | Lugulabre | Pyrobut | Roitiflam // Pokémon Braise, type Feu, n° 514 du Pokédex.
{!Flotoutan} À qui est cette ombre ? | Flotoutan | Flotajou | Khélocrok | Moustillon | Mateloutre // Pokémon Drainage, type Eau, n° 516 du Pokédex.
{!Munna} À qui est cette ombre ? | Munna | Mushana | Tokopiyon | Cosmog | Sidérella // Pokémon Mangerêve, type Psy, n° 517 du Pokédex.
{!Mushana} À qui est cette ombre ? | Mushana | Munna | Wimessir | Rhinolove | Bibichut // Pokémon Rêveur, type Psy, n° 518 du Pokédex.
{!Colombeau} À qui est cette ombre ? | Colombeau | Poichigeon | Nigosier | Brindibou | Couaneton // Pokémon Sauvapigeon, type Normal et Vol, n° 520 du Pokédex.
{!Zébibron} À qui est cette ombre ? | Zébibron | Zéblitz | Galvagon | Iguolta | Fulgudog // Pokémon Étincélec, type Électrik, n° 522 du Pokédex.
{!Nodulithe} À qui est cette ombre ? | Nodulithe | Gigalithe | Terrakium | Strassie | Diancie // Pokémon Manteau, type Roche, n° 524 du Pokédex.
{!Géolithe} À qui est cette ombre ? | Géolithe | Nodulithe | Torgamord | Aéroptéryx | Ptyranidur // Pokémon Minerai, type Roche, n° 525 du Pokédex.
{!Gigalithe} À qui est cette ombre ? | Gigalithe | Géolithe | Strassie | Terrakium | Aéroptéryx // Pokémon Surpression, type Roche, n° 526 du Pokédex.
{!Rhinolove} À qui est cette ombre ? | Rhinolove | Chovsourir | Cosmog | Picassaut | Astronelle // Pokémon Cupidon, type Psy et Vol, n° 528 du Pokédex.
{!Charpenti} À qui est cette ombre ? | Charpenti | Bétochef | Cobaltium | Kungfouine | Judokrak // Pokémon Costaud, type Combat, n° 532 du Pokédex.
{!Ouvrifier} À qui est cette ombre ? | Ouvrifier | Charpenti | Crabominable | Judokrak | Shaofouine // Pokémon Costaud, type Combat, n° 533 du Pokédex.
{!Bétochef} À qui est cette ombre ? | Bétochef | Charpenti | Baggiguane | Nounourson | Crabominable // Pokémon Costaud, type Combat, n° 534 du Pokédex.
{!Batracné} À qui est cette ombre ? | Batracné | Tritonde | Larméléon | Bargantua | Golemastoc // Pokémon Vibration, type Eau et Sol, n° 536 du Pokédex.
{!Crapustule} À qui est cette ombre ? | Crapustule | Tritonde | Nigosier | Venalgue | Keldeo // Pokémon Vibration, type Eau et Sol, n° 537 du Pokédex.
{!Judokrak} À qui est cette ombre ? | Judokrak | Ékaïser | Brutalibré | Roitiflam | Kungfouine // Pokémon Judo, type Combat, n° 538 du Pokédex.
{!Karaclée} À qui est cette ombre ? | Karaclée | Zamazenta | Crabominable | Poulpaf | Pandarbare // Pokémon Karaté, type Combat, n° 539 du Pokédex.
{!Couverdure} À qui est cette ombre ? | Couverdure | Manternel | Blindépique | Lépidonille | Spododo // Pokémon Capefeuille, type Insecte et Plante, n° 541 du Pokédex.
{!Venipatte} À qui est cette ombre ? | Venipatte | Brutapode | Tritox | Larveyette | Cancrelove // Pokémon Chilopode, type Insecte et Poison, n° 543 du Pokédex.
{!Scobolide} À qui est cette ombre ? | Scobolide | Brutapode | Éthernatos | Miamiasme | Mouscoto // Pokémon Coconplopode, type Insecte et Poison, n° 544 du Pokédex.
{!Chlorobule} À qui est cette ombre ? | Chlorobule | Fragilady | Brocélôme | Viridium | Marisson // Pokémon Racine, type Plante, n° 548 du Pokédex.
{!Escroco} À qui est cette ombre ? | Escroco | Mascaïman | Félinferno | Gringolem | Goupilou // Pokémon Croco Sable, type Sol et Ténèbres, n° 552 du Pokédex.
{!Maracachi} À qui est cette ombre ? | Maracachi | Manternel | Tournicoton | Pomdrapi | Vivaldaim // Pokémon Cactus, type Plante, n° 556 du Pokédex.
{!Crabicoque} À qui est cette ombre ? | Crabicoque | Crabaraque | Lançargot | Nodulithe | Pyronille // Pokémon Lithicole, type Insecte et Roche, n° 557 du Pokédex.
{!Crabaraque} À qui est cette ombre ? | Crabaraque | Crabicoque | Prismillon | Golgopathe | Aéroptéryx // Pokémon Lapidicole, type Insecte et Roche, n° 558 du Pokédex.
{!Cryptéro} À qui est cette ombre ? | Cryptéro | Neitram | Scrutella | Corvaillus | Colombeau // Pokémon Similoiseau, type Psy et Vol, n° 561 du Pokédex.
{!Mégapagos} À qui est cette ombre ? | Mégapagos | Carapagos | Golgopathe | Gamblast | Tokopisco // Pokémon Tortantique, type Eau et Roche, n° 565 du Pokédex.
{!Miasmax} À qui est cette ombre ? | Miasmax | Miamiasme | Tritox | Venalgue | Kravarech // Pokémon Dépotoir, type Poison, n° 569 du Pokédex.
{!Pashmilla} À qui est cette ombre ? | Pashmilla | Chinchidou | Meloetta | Ixon | Moumouflon // Pokémon Écharpe, type Normal, n° 573 du Pokédex.
{!Mesmérella} À qui est cette ombre ? | Mesmérella | Scrutella | Tokopiyon | Chapotus | Cryptéro // Pokémon Magouilleur, type Psy, n° 575 du Pokédex.
{!Méios} À qui est cette ombre ? | Méios | Symbios | Goupelin | Mushana | Sorcilence // Pokémon Divisé, type Psy, n° 578 du Pokédex.
{!Lakmécygne} À qui est cette ombre ? | Lakmécygne | Couaneton | Météno | Bazoucan | Sarmuraï // Pokémon Cygne, type Eau et Vol, n° 581 du Pokédex.
{!Sorboul} À qui est cette ombre ? | Sorboul | Sorbouboul | Galvagla | Beldeneige | Frissonille // Pokémon Grêle, type Glace, n° 583 du Pokédex.
{!Haydaim} À qui est cette ombre ? | Haydaim | Vivaldaim | Dratatin | Tokotoro | Chelours // Pokémon Saison, type Normal et Plante, n° 586 du Pokédex.
{!Moyade} À qui est cette ombre ? | Moyade | Viskuse | Moustillon | Bargantua | Marshadow // Pokémon Flottaison, type Eau et Spectre, n° 593 du Pokédex.
{!Clic} À qui est cette ombre ? | Clic | Tic | Ama-Ama | Duralugon | Scalpion // Pokémon Engrenage, type Acier, n° 600 du Pokédex.
{!Anchwatt} À qui est cette ombre ? | Anchwatt | Ohmassacre | Emolga | Iguolta | Galvagon // Pokémon Électrophore, type Électrik, n° 602 du Pokédex.
{!Lampéroie} À qui est cette ombre ? | Lampéroie | Ohmassacre | Galvagon | Zéblitz | Anchwatt // Pokémon Électrophore, type Électrik, n° 603 du Pokédex.
{!Ohmassacre} À qui est cette ombre ? | Ohmassacre | Lampéroie | Limonde | Galvagon | Wattapik // Pokémon Électrophore, type Électrik, n° 604 du Pokédex.
{!Lewsor} À qui est cette ombre ? | Lewsor | Neitram | Scrutella | Goupelin | Méios // Pokémon Cerveau, type Psy, n° 605 du Pokédex.
{!Neitram} À qui est cette ombre ? | Neitram | Lewsor | Necrozma | Denticrisse | Psystigri // Pokémon Cerveau, type Psy, n° 606 du Pokédex.
{!Incisache} À qui est cette ombre ? | Incisache | Coupenotte | Mucuscule | Colimucus | Solochi // Pokémon Hachomenton, type Dragon, n° 611 du Pokédex.
{!Limaspeed} À qui est cette ombre ? | Limaspeed | Escargaume | Coléodôme | Tarenbulle | Bombydou // Pokémon Exuviateur, type Insecte, n° 617 du Pokédex.
{!Kungfouine} À qui est cette ombre ? | Kungfouine | Shaofouine | Krakos | Nounourson | Chelours // Pokémon Art Martial, type Combat, n° 619 du Pokédex.
{!Shaofouine} À qui est cette ombre ? | Shaofouine | Kungfouine | Bétochef | Zamazenta | Pandarbare // Pokémon Art Martial, type Combat, n° 620 du Pokédex.
{!Scalpion} À qui est cette ombre ? | Scalpion | Scalproie | Baggaïd | Vostourno | Fourbelin // Pokémon Coupant, type Ténèbres et Acier, n° 624 du Pokédex.
{!Scalproie} À qui est cette ombre ? | Scalproie | Scalpion | Goupilou | Duralugon | Solochi // Pokémon Tranchant, type Ténèbres et Acier, n° 625 du Pokédex.
{!Frison} À qui est cette ombre ? | Frison | Hélionceau | Piclairon | Bazoucan | Ponchiot // Pokémon Coup d'Bœuf, type Normal, n° 626 du Pokédex.
{!Aflamanoir} À qui est cette ombre ? | Aflamanoir | Pierroteknik | Tritox | Némélios | Grillepattes // Pokémon Tamanoir, type Feu, n° 631 du Pokédex.
{!Fermite} À qui est cette ombre ? | Fermite | Exagide | Astronelle | Dimoclès | Magearna // Pokémon Fourmi Dure, type Insecte et Acier, n° 632 du Pokédex.
{!Diamat} À qui est cette ombre ? | Diamat | Solochi | Pomdrapi | Verpom | Tranchodon // Pokémon Violent, type Ténèbres et Dragon, n° 634 du Pokédex.
{!Excavarenne} À qui est cette ombre ? | Excavarenne | Sapereau | Poichigeon | Passerouge | Manglouton // Pokémon Fouisseur, type Normal et Sol, n° 660 du Pokédex.
{!Braisillon} À qui est cette ombre ? | Braisillon | Passerouge | Flamiaou | Aflamanoir | Roitiflam // Pokémon Braise, type Feu et Vol, n° 662 du Pokédex.
{!Lépidonille} À qui est cette ombre ? | Lépidonille | Prismillon | Astronelle | Beldeneige | Crabicoque // Pokémon Exhalécaille, type Insecte, n° 664 du Pokédex.
{!Pérégrain} À qui est cette ombre ? | Pérégrain | Lépidonille | Sarmuraï | Statitik | Venipatte // Pokémon Exhalécaille, type Insecte, n° 665 du Pokédex.
{!Prismillon} À qui est cette ombre ? | Prismillon | Lépidonille | Météno | Piclairon | Rhinolove // Pokémon Lépidécaille, type Insecte et Vol, n° 666 du Pokédex.
{!Floette} À qui est cette ombre ? | Floette | Florges | Strassie | Dedenne | Grimalin // Pokémon Uniflore, type Fée, n° 670 du Pokédex.
{!Cabriolaine} À qui est cette ombre ? | Cabriolaine | Chevroum | Banshitrouye | Fragilady | Floramantis // Pokémon Monture, type Plante, n° 672 du Pokédex.
{!Chevroum} À qui est cette ombre ? | Chevroum | Cabriolaine | Lianaja | Chlorobule | Brocélôme // Pokémon Monture, type Plante, n° 673 du Pokédex.
{!Mistigrix} À qui est cette ombre ? | Mistigrix | Psystigri | Chovsourir | Goupelin | Victini // Pokémon SelfContrôle, type Psy, n° 678 du Pokédex.
{!Dimoclès} À qui est cette ombre ? | Dimoclès | Monorpale | Meltan | Tutétékri | Pachyradjah // Pokémon Glaive, type Acier et Spectre, n° 680 du Pokédex.
{!Cocotine} À qui est cette ombre ? | Cocotine | Fluvetin | Tokopiyon | Bombydou | Angoliath // Pokémon Parfum, type Fée, n° 683 du Pokédex.
{!Cupcanaille} À qui est cette ombre ? | Cupcanaille | Sucroquin | Magearna | Floette | Tokotoro // Pokémon Mousseline, type Fée, n° 685 du Pokédex.
{!Opermine} À qui est cette ombre ? | Opermine | Golgopathe | Nodulithe | Arrozard | Flotajou // Pokémon Bimane, type Roche et Eau, n° 688 du Pokédex.
{!Golgopathe} À qui est cette ombre ? | Golgopathe | Opermine | Diancie | Moyade | Bargantua // Pokémon Assemblage, type Roche et Eau, n° 689 du Pokédex.
{!Kravarech} À qui est cette ombre ? | Kravarech | Venalgue | Prédastérie | Trompignon | Hydragon // Pokémon Simulalgue, type Poison et Dragon, n° 691 du Pokédex.
{!Flingouste} À qui est cette ombre ? | Flingouste | Gamblast | Volcanion | Croâporal | Flotoutan // Pokémon Lance à Eau, type Eau, n° 692 du Pokédex.
{!Gamblast} À qui est cette ombre ? | Gamblast | Flingouste | Mamanbo | Nigosier | Hydragla // Pokémon Blaster, type Eau, n° 693 du Pokédex.
{!Iguolta} À qui est cette ombre ? | Iguolta | Galvaran | Ixon | Fulgudog | Mastouffe // Pokémon Générateur, type Électrik et Normal, n° 695 du Pokédex.
{!Rexillius} À qui est cette ombre ? | Rexillius | Ptyranidur | Muplodocus | Hydragon | Charbi // Pokémon Tyran, type Roche et Dragon, n° 697 du Pokédex.
{!Dragmara} À qui est cette ombre ? | Dragmara | Amagara | Kyurem | Strassie | Géolithe // Pokémon Toundra, type Roche et Glace, n° 699 du Pokédex.
{!Colimucus} À qui est cette ombre ? | Colimucus | Muplodocus | Pomdrapi | Zygarde | Draïeul // Pokémon Mollusque, type Dragon, n° 705 du Pokédex.
{!Banshitrouye} À qui est cette ombre ? | Banshitrouye | Pitrouille | Gorythmic | Haydaim | Sinistrail // Pokémon Citrouille, type Spectre et Plante, n° 711 du Pokédex.
{!Séracrawl} À qui est cette ombre ? | Séracrawl | Grelaçon | Hydragla | Sorbébé | Hexagel // Pokémon Iceberg, type Glace, n° 713 du Pokédex.
{!Piclairon} À qui est cette ombre ? | Piclairon | Picassaut | Arkéapti | Boréas | Bleuseille // Pokémon Bec Clairon, type Normal et Vol, n° 732 du Pokédex.
{!Argouste} À qui est cette ombre ? | Argouste | Manglouton | Vivaldaim | Colombeau | Ixon // Pokémon Filature, type Normal, n° 735 du Pokédex.
{!Chrysapile} À qui est cette ombre ? | Chrysapile | Lucanon | Morpeko | Prismillon | Manternel // Pokémon Batterie, type Insecte et Électrik, n° 737 du Pokédex.
{!Crabominable} À qui est cette ombre ? | Crabominable | Crabagarre | Sorbouboul | Polagriffe | Polarhume // Pokémon Crabe Velu, type Combat et Glace, n° 740 du Pokédex.
{!Bombydou} À qui est cette ombre ? | Bombydou | Rubombelle | Sarmuraï | Frissonille | Trousselin // Pokémon Bombyle, type Insecte et Fée, n° 742 du Pokédex.
{!Prédastérie} À qui est cette ombre ? | Prédastérie | Vorastérie | Batracné | Venalgue | Flingouste // Pokémon Cruel, type Poison et Eau, n° 748 du Pokédex.
{!Bourrinos} À qui est cette ombre ? | Bourrinos | Tiboudet | Bacabouh | Crapustule | Dunaja // Pokémon Cheval Trait, type Sol, n° 750 du Pokédex.
{!Tarenbulle} À qui est cette ombre ? | Tarenbulle | Araqua | Flingouste | Croâporal | Lançargot // Pokémon Aquabulle, type Eau et Insecte, n° 752 du Pokédex.
{!Mimantis} À qui est cette ombre ? | Mimantis | Floramantis | Feuiloutan | Tournicoton | Blancoton // Pokémon Fauch'Herbe, type Plante, n° 753 du Pokédex.
{!Floramantis} À qui est cette ombre ? | Floramantis | Mimantis | Spododo | Tournicoton | Cabriolaine // Pokémon Fauch'Fleur, type Plante, n° 754 du Pokédex.
{!Spododo} À qui est cette ombre ? | Spododo | Lampignon | Mimantis | Dedenne | Blancoton // Pokémon Luminescent, type Plante et Fée, n° 755 du Pokédex.
{!Lampignon} À qui est cette ombre ? | Lampignon | Spododo | Mimiqui | Dratatin | Verpom // Pokémon Luminescent, type Plante et Fée, n° 756 du Pokédex.
{!Candine} À qui est cette ombre ? | Candine | Sucreine | Pomdrapi | Archéduc | Brindibou // Pokémon Fruit, type Plante, n° 762 du Pokédex.
{!Sovkipou} À qui est cette ombre ? | Sovkipou | Sarmuraï | Beldeneige | Lakmécygne | Carapagos // Pokémon Cavaleur, type Insecte et Eau, n° 767 du Pokédex.
{!Sarmuraï} À qui est cette ombre ? | Sarmuraï | Sovkipou | Scobolide | Larveyette | Otarlette // Pokémon Blindé, type Insecte et Eau, n° 768 du Pokédex.
{!Trépassable} À qui est cette ombre ? | Trépassable | Bacabouh | Tutétékri | Lunala | Dunaja // Pokémon Châtod'Sable, type Spectre et Sol, n° 770 du Pokédex.
{!Bébécaille} À qui est cette ombre ? | Bébécaille | Ékaïser | Sonistrelle | Zygarde | Draïeul // Pokémon Écailles, type Dragon, n° 782 du Pokédex.
{!Écaïd} À qui est cette ombre ? | Écaïd | Ékaïser | Crabagarre | Grotichon | Tranchodon // Pokémon Écailles, type Dragon et Combat, n° 783 du Pokédex.
{!Tokopiyon} À qui est cette ombre ? | Tokopiyon | Sepiatop | Sucroquin | Xerneas | Chapotus // Pokémon Tutélaire, type Psy et Fée, n° 786 du Pokédex.
{!Tokotoro} À qui est cette ombre ? | Tokotoro | Dedenne | Katagami | Feuiloutan | Candine // Pokémon Tutélaire, type Plante et Fée, n° 787 du Pokédex.
{!Tokopisco} À qui est cette ombre ? | Tokopisco | Bargantua | Embrochet | Mimiqui | Angoliath // Pokémon Tutélaire, type Eau et Fée, n° 788 du Pokédex.
{!Cosmog} À qui est cette ombre ? | Cosmog | Lunala | Coléodôme | Psystigri | Nucléos // Pokémon Nébuleuse, type Psy, n° 789 du Pokédex.
{!Cosmovum} À qui est cette ombre ? | Cosmovum | Lunala | Sepiatroce | Sepiatop | Astronelle // Pokémon Proto-Étoile, type Psy, n° 790 du Pokédex.
{!Zéroïd} À qui est cette ombre ? | Zéroïd | Tritox | Strassie | Vémini | Gaulet // Pokémon Parasite, type Roche et Poison, n° 793 du Pokédex.
{!Mouscoto} À qui est cette ombre ? | Mouscoto | Crabominable | Frissonille | Bombydou | Grillepattes // Pokémon Enflé, type Insecte et Combat, n° 794 du Pokédex.
{!Cancrelove} À qui est cette ombre ? | Cancrelove | Crabominable | Coléodôme | Rubombelle | Pyrax // Pokémon Gracile, type Insecte et Combat, n° 795 du Pokédex.
{!Câblifère} À qui est cette ombre ? | Câblifère | Tokorico | Lampéroie | Dedenne | Anchwatt // Pokémon Luminaire, type Électrik, n° 796 du Pokédex.
{!Bamboiselle} À qui est cette ombre ? | Bamboiselle | Lakmécygne | Brutalibré | Clic | Yveltal // Pokémon Décollage, type Acier et Vol, n° 797 du Pokédex.
{!Katagami} À qui est cette ombre ? | Katagami | Solgaleo | Dratatin | Togedemaru | Cliticlic // Pokémon Battô, type Plante et Acier, n° 798 du Pokédex.
{!Engloutyran} À qui est cette ombre ? | Engloutyran | Zygarde | Pandarbare | Sepiatroce | Bébécaille // Pokémon Bizarrovore, type Ténèbres et Dragon, n° 799 du Pokédex.
{!Vémini} À qui est cette ombre ? | Vémini | Mandrillon | Kravarech | Salarsen | Brutapode // Pokémon Vénépic, type Poison, n° 803 du Pokédex.
{!Mandrillon} À qui est cette ombre ? | Mandrillon | Vémini | Pomdrapi | Bruyverne | Miasmax // Pokémon Vénépic, type Poison et Dragon, n° 804 du Pokédex.
{!Ama-Ama} À qui est cette ombre ? | Ama-Ama | Crabaraque | Genesect | Météno | Amagara // Pokémon Muraille, type Roche et Acier, n° 805 du Pokédex.
{!Pierroteknik} À qui est cette ombre ? | Pierroteknik | Flamiaou | Dimoclès | Darumarond | Feunnec // Pokémon Artificier, type Feu et Spectre, n° 806 du Pokédex.
{!Rongrigou} À qui est cette ombre ? | Rongrigou | Rongourmand | Excavarenne | Gueriaigle | Chinchidou // Pokémon Goulu, type Normal, n° 820 du Pokédex.
{!Bleuseille} À qui est cette ombre ? | Bleuseille | Corvaillus | Boréas | Piclairon | Rhinolove // Pokémon Corbeau, type Vol, n° 822 du Pokédex.
{!Larvadar} À qui est cette ombre ? | Larvadar | Coléodôme | Scolocendre | Venipatte | Mygavolt // Pokémon Larve, type Insecte, n° 824 du Pokédex.
{!Astronelle} À qui est cette ombre ? | Astronelle | Larvadar | Sovkipou | Fermite | Crabaraque // Pokémon Sept Points, type Insecte et Psy, n° 826 du Pokédex.
{!Roublenard} À qui est cette ombre ? | Roublenard | Goupilou | Zorua | Angoliath | Diamat // Pokémon Renard, type Ténèbres, n° 828 du Pokédex.
{!Tournicoton} À qui est cette ombre ? | Tournicoton | Blancoton | Spododo | Badabouin | Larveyette // Pokémon Chef-Fleur, type Plante, n° 829 du Pokédex.
{!Blancoton} À qui est cette ombre ? | Blancoton | Tournicoton | Chlorobule | Cabriolaine | Manternel // Pokémon Chef-Coton, type Plante, n° 830 du Pokédex.
{!Moumouflon} À qui est cette ombre ? | Moumouflon | Moumouton | Galvaran | Meloetta | Iguolta // Pokémon Mouton, type Normal, n° 832 du Pokédex.
{!Khélocrok} À qui est cette ombre ? | Khélocrok | Torgamord | Tarenbulle | Embrochet | Flingouste // Pokémon Mordillage, type Eau, n° 833 du Pokédex.
{!Charbi} À qui est cette ombre ? | Charbi | Monthracite | Amagara | Rocabot | Torgamord // Pokémon Charbon, type Roche, n° 837 du Pokédex.
{!Wagomine} À qui est cette ombre ? | Wagomine | Charbi | Arkéapti | Volcanion | Grillepattes // Pokémon Charbon, type Roche et Feu, n° 838 du Pokédex.
{!Monthracite} À qui est cette ombre ? | Monthracite | Charbi | Matoufeu | Terrakium | Mégapagos // Pokémon Charbon, type Roche et Feu, n° 839 du Pokédex.
{!Dunaconda} À qui est cette ombre ? | Dunaconda | Dunaja | Bacabouh | Tiboudet | Rototaupe // Pokémon Serpensable, type Sol, n° 844 du Pokédex.
{!Embrochet} À qui est cette ombre ? | Embrochet | Hastacuda | Mamanbo | Gamblast | Golgopathe // Pokémon Fonceur, type Eau, n° 846 du Pokédex.
{!Hastacuda} À qui est cette ombre ? | Hastacuda | Embrochet | Denticrisse | Carapagos | Arrozard // Pokémon Transperceur, type Eau, n° 847 du Pokédex.
{!Scolocendre} À qui est cette ombre ? | Scolocendre | Grillepattes | Tritox | Matoufeu | Volcanion // Pokémon Calorifère, type Feu et Insecte, n° 851 du Pokédex.
{!Krakos} À qui est cette ombre ? | Krakos | Poulpaf | Baggiguane | Quartermac | Baggaïd // Pokémon Jujitsu, type Combat, n° 853 du Pokédex.
{!Bibichut} À qui est cette ombre ? | Bibichut | Chapotus | Coléodôme | M. Glaquette | Symbios // Pokémon Calme, type Psy, n° 856 du Pokédex.
{!Sorcilence} À qui est cette ombre ? | Sorcilence | Chapotus | Gouroutan | Scrutella | Sepiatroce // Pokémon Silencieux, type Psy et Fée, n° 858 du Pokédex.
{!Grimalin} À qui est cette ombre ? | Grimalin | Fourbelin | Cocotine | Sepiatop | Tokotoro // Pokémon Malin, type Ténèbres et Fée, n° 859 du Pokédex.
{!Fourbelin} À qui est cette ombre ? | Fourbelin | Grimalin | Zacian | Crocorible | Doudouvet // Pokémon Scélérat, type Ténèbres et Fée, n° 860 du Pokédex.
{!Corayôme} À qui est cette ombre ? | Corayôme | Pitrouille | Lunala | Monorpale | Bacabouh // Pokémon Corail, type Spectre, n° 864 du Pokédex.
{!M. Glaquette} À qui est cette ombre ? | M. Glaquette | Mesmérella | Cosmovum | Denticrisse | Sepiatop // Pokémon Comédien, type Glace et Psy, n° 866 du Pokédex.
{!Wattapik} À qui est cette ombre ? | Wattapik | Voltoutou | Zeraora | Toxizap | Ohmassacre // Pokémon Oursin, type Électrik, n° 871 du Pokédex.
{!Beldeneige} À qui est cette ombre ? | Beldeneige | Frissonille | Manternel | Pyrax | Amagara // Pokémon Mite Givre, type Glace et Insecte, n° 873 du Pokédex.
{!Dolman} À qui est cette ombre ? | Dolman | Charbi | Golgopathe | Arkéapti | Terrakium // Pokémon Mégalithe, type Roche, n° 874 du Pokédex.
{!Pachyradjah} À qui est cette ombre ? | Pachyradjah | Charibari | Scalpion | Scalproie | Trousselin // Pokémon Pachycuivre, type Acier, n° 879 du Pokédex.
{!Galvagon} À qui est cette ombre ? | Galvagon | Wattapik | Boumata | Dispareptil | Galvaran // Pokémon Fossile, type Électrik et Dragon, n° 880 du Pokédex.
{!Galvagla} À qui est cette ombre ? | Galvagla | Hydragla | Iguolta | Zébibron | Grelaçon // Pokémon Fossile, type Électrik et Glace, n° 881 du Pokédex.
{!Hydragon} À qui est cette ombre ? | Hydragon | Moyade | Vorastérie | Golgopathe | Flotoutan // Pokémon Fossile, type Eau et Dragon, n° 882 du Pokédex.
{!Hydragla} À qui est cette ombre ? | Hydragla | Batracné | Lakmécygne | Vorastérie | Crabominable // Pokémon Fossile, type Eau et Glace, n° 883 du Pokédex.
{!Dispareptil} À qui est cette ombre ? | Dispareptil | Fantyrm | Mandrillon | Marshadow | Boumata // Pokémon Baby-sitter, type Dragon et Spectre, n° 886 du Pokédex.
{+Aéroptéryx@50,50} À qui est ce détail ? | Aéroptéryx | Arkéapti | Démétéros | Chovsourir | Rocabot // Pokémon Oisancien, type Roche et Vol, n° 567 du Pokédex.
{+Vorastérie@50,58} À qui est ce détail ? | Vorastérie | Prédastérie | Moyade | Miamiasme | Croâporal // Pokémon Cruel, type Poison et Eau, n° 747 du Pokédex.
{+Charmilly@50,54} À qui est ce détail ? | Charmilly | Crèmy | Cocotine | Xerneas | Sucroquin // Pokémon Crème, type Fée, n° 869 du Pokédex.
{+Mascaïman@31,56} À qui est ce détail ? | Mascaïman | Crocorible | Limonde | Minotaupe | Goupilou // Pokémon Croco Sable, type Sol et Ténèbres, n° 551 du Pokédex.
{+Moumouflon@66,35} À qui est ce détail ? | Moumouflon | Moumouton | Nanméouïe | Sapereau | Némélios // Pokémon Mouton, type Normal, n° 832 du Pokédex.
{+Scobolide@33,40} À qui est ce détail ? | Scobolide | Venipatte | Trompignon | Beldeneige | Escargaume // Pokémon Coconplopode, type Insecte et Poison, n° 544 du Pokédex.
{+Lugulabre@48,62} À qui est ce détail ? | Lugulabre | Funécire | Bacabouh | Pyronille | Darumacho // Pokémon Invitation, type Spectre et Feu, n° 609 du Pokédex.
{+Pyronille@22,58} À qui est ce détail ? | Pyronille | Pyrax | Boumata | Larveyette | Tritox // Pokémon Torche, type Insecte et Feu, n° 636 du Pokédex.
{+Sinistrail@56,28} À qui est ce détail ? | Sinistrail | Monorpale | Majaspic | Maracachi | Trompignon // Pokémon Varech, type Spectre et Plante, n° 781 du Pokédex.
{+Golgopathe@48,52} À qui est ce détail ? | Golgopathe | Opermine | Ama-Ama | Otarlette | Viskuse // Pokémon Assemblage, type Roche et Eau, n° 689 du Pokédex.
{+Roublenard@54,56} À qui est ce détail ? | Roublenard | Goupilou | Diamat | Pandarbare | Sepiatop // Pokémon Renard, type Ténèbres, n° 828 du Pokédex.
{+Mélancolux@49,41} À qui est ce détail ? | Mélancolux | Lugulabre | Hélionceau | Volcanion | Gruikui // Pokémon Lampe, type Spectre et Feu, n° 608 du Pokédex.
{+Feuillajou@41,54} À qui est ce détail ? | Feuillajou | Feuiloutan | Noacier | Sinistrail | Manternel // Pokémon Singe Herbe, type Plante, n° 511 du Pokédex.
{+Pandarbare@42,35} À qui est ce détail ? | Pandarbare | Pandespiègle | Fourbelin | Mascaïman | Hexadron // Pokémon Patibulaire, type Combat et Ténèbres, n° 675 du Pokédex.
{+Tritonde@50,22} À qui est ce détail ? | Tritonde | Batracné | Embrochet | Oratoria | Araqua // Pokémon Têtard, type Eau, n° 535 du Pokédex.
{+Mastouffe@26,38} À qui est ce détail ? | Mastouffe | Ponchien | Meloetta | Ratentif | Chinchidou // Pokémon Magnanime, type Normal, n° 508 du Pokédex.
{+Nodulithe@38,62} À qui est ce détail ? | Nodulithe | Géolithe | Zéroïd | Lougaroc | Charbi // Pokémon Manteau, type Roche, n° 524 du Pokédex.
{+Efflèche@34,33} À qui est ce détail ? | Efflèche | Brindibou | Boréas | Rhinolove | Prismillon // Pokémon Plum'acérée, type Plante et Vol, n° 723 du Pokédex.
{+Bourrinos@36,52} À qui est ce détail ? | Bourrinos | Tiboudet | Tutétékri | Gringolem | Excavarenne // Pokémon Cheval Trait, type Sol, n° 750 du Pokédex.
{+Hexadron@74,42} À qui est ce détail ? | Hexadron | Viridium | Crabagarre | Terrakium | Ouvrifier // Pokémon Escadron, type Combat, n° 870 du Pokédex.
{+Hoopa@66,64} À qui est ce détail ? | Hoopa | Mistigrix | Tutétékri | Dispareptil | Sepiatop // Pokémon Chenapan, type Psy et Spectre, n° 720 du Pokédex.
{+Mucuscule@49,51} À qui est ce détail ? | Mucuscule | Colimucus | Bébécaille | Sonistrelle | Tranchodon // Pokémon Mollusque, type Dragon, n° 704 du Pokédex.
{+Météno@39,66} À qui est ce détail ? | Météno | Rocabot | Vaututrice | Dolman | Mégapagos // Pokémon Météore, type Roche et Vol, n° 774 du Pokédex.
{+Solochi@34,36} À qui est ce détail ? | Solochi | Trioxhydre | Drakkarmin | Mandrillon | Zygarde // Pokémon Rude, type Ténèbres et Dragon, n° 633 du Pokédex.
{+Blancoton@46,62} À qui est ce détail ? | Blancoton | Tournicoton | Cabriolaine | Maracachi | Pitrouille // Pokémon Chef-Coton, type Plante, n° 830 du Pokédex.
{+Archéduc@57,50} À qui est ce détail ? | Archéduc | Efflèche | Manternel | Floramantis | Grindur // Pokémon Plumeflèche, type Plante et Spectre, n° 724 du Pokédex.
{+Hydragon@60,58} À qui est ce détail ? | Hydragon | Araqua | Colimucus | Solochi | Denticrisse // Pokémon Fossile, type Eau et Dragon, n° 882 du Pokédex.
{+Strassie@44,34} À qui est ce détail ? | Strassie | Cupcanaille | Floette | Dolman | Crabaraque // Pokémon Joyau, type Roche et Fée, n° 703 du Pokédex.
{+Doudouvet@38,43} À qui est ce détail ? | Doudouvet | Farfaduvet | Dedenne | Haydaim | Sucreine // Pokémon Boule Coton, type Plante et Fée, n° 546 du Pokédex.
{+Bargantua@54,38} À qui est ce détail ? | Bargantua | Denticrisse | Arrozard | Froussardine | Viskuse // Pokémon Violent, type Eau, n° 550 du Pokédex.
{+Clamiral@49,46} À qui est ce détail ? | Clamiral | Moustillon | Khélocrok | Arrozard | Hydragon // Pokémon Dignitaire, type Eau, n° 503 du Pokédex.
{+Nigosier@54,58} À qui est ce détail ? | Nigosier | Clamiral | Venalgue | Couaneton | Hastacuda // Pokémon Avaltouron, type Vol et Eau, n° 845 du Pokédex.
{+Gigalithe@48,39} À qui est ce détail ? | Gigalithe | Géolithe | Carapagos | Crabicoque | Terrakium // Pokémon Surpression, type Roche, n° 526 du Pokédex.
{+Voltoutou@62,41} À qui est ce détail ? | Voltoutou | Fulgudog | Dedenne | Statitik | Toxizap // Pokémon Chiot, type Électrik, n° 835 du Pokédex.
{+Judokrak@62,54} À qui est ce détail ? | Judokrak | Krakos | Shaofouine | Bétochef | Pandarbare // Pokémon Judo, type Combat, n° 538 du Pokédex.
{+Pérégrain@23,33} À qui est ce détail ? | Pérégrain | Lépidonille | Sarmuraï | Beldeneige | Lançargot // Pokémon Exhalécaille, type Insecte, n° 665 du Pokédex.
{+Flamajou@37,54} À qui est ce détail ? | Flamajou | Flamoutan | Pyronille | Darumacho | Flambusard // Pokémon Brûlant, type Feu, n° 513 du Pokédex.
{+Oratoria@32,62} À qui est ce détail ? | Oratoria | Otaquin | Dedenne | Nigosier | Hydragon // Pokémon Soliste, type Eau et Fée, n° 730 du Pokédex.
{+Zacian@68,46} À qui est ce détail ? | Zacian | Xerneas | Nymphali | Magearna | Sorcilence // Pokémon Valeureux, type Fée, n° 888 du Pokédex.
{+Zorua@36,47} À qui est ce détail ? | Zorua | Zoroark | Pandarbare | Engloutyran | Baggaïd // Pokémon Sombrenard, type Ténèbres, n° 570 du Pokédex.
{+Fulguris@51,30} À qui est ce détail ? | Fulguris | Voltoutou | Picassaut | Yveltal | Météno // Pokémon Foudroyeur, type Électrik et Vol, n° 642 du Pokédex.
{+Sarmuraï@52,45} À qui est ce détail ? | Sarmuraï | Sovkipou | Bargantua | Crapustule | Escargaume // Pokémon Blindé, type Insecte et Eau, n° 768 du Pokédex.
{+Galvagon@30,46} À qui est ce détail ? | Galvagon | Trioxhydre | Zygarde | Limonde | Coupenotte // Pokémon Fossile, type Électrik et Dragon, n° 880 du Pokédex.
{+Séracrawl@30,62} À qui est ce détail ? | Séracrawl | Grelaçon | Polarhume | Hydragla | Hexagel // Pokémon Iceberg, type Glace, n° 713 du Pokédex.
{+Bamboiselle@50,63} À qui est ce détail ? | Bamboiselle | Chovsourir | Magearna | Flambusard | Scalpion // Pokémon Décollage, type Acier et Vol, n° 797 du Pokédex.
{+Excavarenne@50,46} À qui est ce détail ? | Excavarenne | Sapereau | Meloetta | Passerouge | Gouroutan // Pokémon Fouisseur, type Normal et Sol, n° 660 du Pokédex.
{+Charibari@48,38} À qui est ce détail ? | Charibari | Pachyradjah | Noacier | Monorpale | Grindur // Pokémon Pachycuivre, type Acier, n° 878 du Pokédex.
{+Lançargot@62,45} À qui est ce détail ? | Lançargot | Carabing | Meltan | Duralugon | Cancrelove // Pokémon Chevalier, type Insecte et Acier, n° 589 du Pokédex.
{+Kungfouine@56,29} À qui est ce détail ? | Kungfouine | Shaofouine | Poulpaf | Quartermac | Krakos // Pokémon Art Martial, type Combat, n° 619 du Pokédex.
{+Moustillon@53,52} À qui est ce détail ? | Moustillon | Mateloutre | Flingouste | Sovkipou | Tritonde // Pokémon Loutre, type Eau, n° 501 du Pokédex.
{+Fermite@52,46} À qui est ce détail ? | Fermite | Trousselin | Grillepattes | Couverdure | Cancrelove // Pokémon Fourmi Dure, type Insecte et Acier, n° 632 du Pokédex.
{+Flabébé@46,51} À qui est ce détail ? | Flabébé | Florges | Diancie | Tokopiyon | Nymphali // Pokémon Uniflore, type Fée, n° 669 du Pokédex.
{+Mamanbo@48,32} À qui est ce détail ? | Mamanbo | Lakmécygne | Flingouste | Concombaffe | Bargantua // Pokémon Soigneur, type Eau, n° 594 du Pokédex.
{+Fourbelin@50,35} À qui est ce détail ? | Fourbelin | Angoliath | Sepiatop | Zorua | Escroco // Pokémon Scélérat, type Ténèbres et Fée, n° 860 du Pokédex.
{+Mégapagos@44,32} À qui est ce détail ? | Mégapagos | Carapagos | Amagara | Keldeo | Tritonde // Pokémon Tortantique, type Eau et Roche, n° 565 du Pokédex.
{+Dolman@28,76} À qui est ce détail ? | Dolman | Golgopathe | Crabicoque | Rexillius | Aéroptéryx // Pokémon Mégalithe, type Roche, n° 874 du Pokédex.
{+Bazoucan@52,32} À qui est ce détail ? | Bazoucan | Picassaut | Ponchiot | Sapereau | Ixon // Pokémon Canon, type Normal et Vol, n° 733 du Pokédex.
{+Théffroi@62,42} À qui est ce détail ? | Théffroi | Polthégeist | Gringolem | Tutafeh | Tutétékri // Pokémon Thé Noir, type Spectre, n° 854 du Pokédex.
{+Couafarel@38,40} À qui est ce détail ? | Couafarel | Haydaim | Galvaran | Gueriaigle | Furaiglon // Pokémon Caniche, type Normal, n° 676 du Pokédex.
{+Batracné@34,39} À qui est ce détail ? | Batracné | Tritonde | Mateloutre | Golemastoc | Denticrisse // Pokémon Vibration, type Eau et Sol, n° 536 du Pokédex.
{+Moumouton@62,34} À qui est ce détail ? | Moumouton | Moumouflon | Wimessir | Poichigeon | Gouroutan // Pokémon Mouton, type Normal, n° 831 du Pokédex.
{+Rubombelle@39,54} À qui est ce détail ? | Rubombelle | Bombydou | Larvibule | Tokopiyon | Nymphali // Pokémon Bombyle, type Insecte et Fée, n° 743 du Pokédex.
{+Chinchidou@34,61} À qui est ce détail ? | Chinchidou | Pashmilla | Némélios | Wimessir | Galvaran // Pokémon Chinchilla, type Normal, n° 572 du Pokédex.
{+Wimessir@50,33} À qui est ce détail ? | Wimessir | Dodoala | Mistigrix | Tokopiyon | Rongrigou // Pokémon Émotion, type Psy et Normal, n° 876 du Pokédex.
{+Chrysapile@31,58} À qui est ce détail ? | Chrysapile | Larvibule | Zéblitz | Larvadar | Beldeneige // Pokémon Batterie, type Insecte et Électrik, n° 737 du Pokédex.
{+Meloetta@52,28} À qui est ce détail ? | Meloetta | Colombeau | Piclairon | Rongourmand | Moumouton // Pokémon Mélodie, type Normal et Psy, n° 648 du Pokédex.
{+Sorbouboul@37,52} À qui est ce détail ? | Sorbouboul | Sorbébé | Bekaglaçon | M. Glaquette | Crabominable // Pokémon Congère, type Glace, n° 584 du Pokédex.
{+Munna@74,76} À qui est ce détail ? | Munna | Mushana | Sidérella | Scrutella | Solgaleo // Pokémon Mangerêve, type Psy, n° 517 du Pokédex.
{+Wattapik@44,58} À qui est ce détail ? | Wattapik | Dedenne | Mygavolt | Morpeko | Statitik // Pokémon Oursin, type Électrik, n° 871 du Pokédex.
{+Tiboudet@56,65} À qui est ce détail ? | Tiboudet | Bourrinos | Excavarenne | Gringolem | Dunaconda // Pokémon Âne, type Sol, n° 749 du Pokédex.
{+Pyrax@43,54} À qui est ce détail ? | Pyrax | Pyronille | Astronelle | Manternel | Sovkipou // Pokémon Soleil, type Insecte et Feu, n° 637 du Pokédex.
{+Galvagla@52,73} À qui est ce détail ? | Galvagla | Mygavolt | M. Glaquette | Lampéroie | Zéblitz // Pokémon Fossile, type Électrik et Glace, n° 881 du Pokédex.
{+Grelaçon@38,75} À qui est ce détail ? | Grelaçon | Séracrawl | Sorbouboul | Crabominable | Dragmara // Pokémon Glaçon, type Glace, n° 712 du Pokédex.
{+Angoliath@52,36} À qui est ce détail ? | Angoliath | Fourbelin | Xerneas | Bombydou | Vostourno // Pokémon Gonflette, type Ténèbres et Fée, n° 861 du Pokédex.
{+Dimoclès@44,43} À qui est ce détail ? | Dimoclès | Monorpale | Scalproie | Théffroi | Trousselin // Pokémon Glaive, type Acier et Spectre, n° 680 du Pokédex.
{+Gueriaigle@40,58} À qui est ce détail ? | Gueriaigle | Furaiglon | Bruyverne | Météno | Rongrigou // Pokémon Vaillant, type Normal et Vol, n° 628 du Pokédex.
{+Feunnec@52,66} À qui est ce détail ? | Feunnec | Roussil | Funécire | Hélionceau | Gruikui // Pokémon Renard, type Feu, n° 653 du Pokédex.
{+Opermine@68,30} À qui est ce détail ? | Opermine | Golgopathe | Grenousse | Batracné | Nodulithe // Pokémon Bimane, type Roche et Eau, n° 688 du Pokédex.
{+Duralugon@48,60} À qui est ce détail ? | Duralugon | Grindur | Kravarech | Corvaillus | Scalproie // Pokémon Alliage, type Acier et Dragon, n° 884 du Pokédex.
{+Grimalin@42,44} À qui est ce détail ? | Grimalin | Fourbelin | Rubombelle | Mimiqui | Trousselin // Pokémon Malin, type Ténèbres et Fée, n° 859 du Pokédex.
{+Colombeau@38,36} À qui est ce détail ? | Colombeau | Déflaisan | Brutalibré | Piclairon | Couafarel // Pokémon Sauvapigeon, type Normal et Vol, n° 520 du Pokédex.
{+Flambino@52,52} À qui est ce détail ? | Flambino | Lapyro | Scolocendre | Braisillon | Pyrax // Pokémon Lapin, type Feu, n° 813 du Pokédex.
{+Zygarde@38,74} À qui est ce détail ? | Zygarde | Lanssorien | Dispareptil | Crapustule | Mucuscule // Pokémon Équilibre, type Dragon et Sol, n° 718 du Pokédex.
{+Polarhume@44,60} À qui est ce détail ? | Polarhume | Polagriffe | Galvagla | Sorboul | Beldeneige // Pokémon Gelé, type Glace, n° 613 du Pokédex.
{+Sucroquin@36,32} À qui est ce détail ? | Sucroquin | Cupcanaille | Guérilande | Dedenne | Mimiqui // Pokémon Confiserie, type Fée, n° 684 du Pokédex.
{+Farfaduvet@46,60} À qui est ce détail ? | Farfaduvet | Doudouvet | Haydaim | Brindibou | Blancoton // Pokémon Vole Vent, type Plante et Fée, n° 547 du Pokédex.
{+Gamblast@44,56} À qui est ce détail ? | Gamblast | Flingouste | Grenousse | Prédastérie | Arrozard // Pokémon Blaster, type Eau, n° 693 du Pokédex.
{+Feuiloutan@40,55} À qui est ce détail ? | Feuiloutan | Feuillajou | Sinistrail | Gorythmic | Dratatin // Pokémon Singépine, type Plante, n° 512 du Pokédex.
{+Venalgue@41,36} À qui est ce détail ? | Venalgue | Kravarech | Araqua | Tarenbulle | Denticrisse // Pokémon Simulalgue, type Poison et Eau, n° 690 du Pokédex.
{+Lampéroie@32,42} À qui est ce détail ? | Lampéroie | Ohmassacre | Togedemaru | Tokorico | Zeraora // Pokémon Électrophore, type Électrik, n° 603 du Pokédex.
{+Charbi@46,50} À qui est ce détail ? | Charbi | Wagomine | Terrakium | Crabaraque | Arkéapti // Pokémon Charbon, type Roche, n° 837 du Pokédex.
{+Picassaut@46,48} À qui est ce détail ? | Picassaut | Bazoucan | Météno | Vaututrice | Chinchidou // Pokémon Pivert, type Normal et Vol, n° 731 du Pokédex.
{+Coléodôme@66,62} À qui est ce détail ? | Coléodôme | Astronelle | Meloetta | Chovsourir | Araqua // Pokémon Radôme, type Insecte et Psy, n° 825 du Pokédex.
{+Argouste@70,37} À qui est ce détail ? | Argouste | Manglouton | Piclairon | Poichigeon | Sapereau // Pokémon Filature, type Normal, n° 735 du Pokédex.
{+Nymphali@37,48} À qui est ce détail ? | Nymphali | Tokopisco | Angoliath | Tokotoro | Magearna // Pokémon Attachant, type Fée, n° 700 du Pokédex.
{+Tranchodon@49,52} À qui est ce détail ? | Tranchodon | Coupenotte | Ékaïser | Bruyverne | Muplodocus // Pokémon Hachomenton, type Dragon, n° 612 du Pokédex.
{+Bacabouh@52,55} À qui est ce détail ? | Bacabouh | Trépassable | Crapustule | Fantyrm | Dunaconda // Pokémon Pâtéd'Sable, type Spectre et Sol, n° 769 du Pokédex.
{+Dratatin@46,42} À qui est ce détail ? | Dratatin | Verpom | Gaulet | Feuillajou | Candine // Pokémon Jus Pomme, type Plante et Dragon, n° 842 du Pokédex.
{+Flotoutan@57,42} À qui est ce détail ? | Flotoutan | Flotajou | Sarmuraï | Tritonde | Opermine // Pokémon Drainage, type Eau, n° 516 du Pokédex.
{+Quartermac@36,48} À qui est ce détail ? | Quartermac | Écaïd | Pandarbare | Bétochef | Cancrelove // Pokémon Coopération, type Combat, n° 766 du Pokédex.
{+Larméléon@50,78} À qui est ce détail ? | Larméléon | Lézargus | Amphinobi | Oratoria | Gamblast // Pokémon Lézard'Eau, type Eau, n° 816 du Pokédex.
{+Maracachi@52,52} À qui est ce détail ? | Maracachi | Efflèche | Cabriolaine | Lianaja | Marisson // Pokémon Cactus, type Plante, n° 556 du Pokédex.
{+Pandespiègle@49,55} À qui est ce détail ? | Pandespiègle | Pandarbare | Nounourson | Marshadow | Karaclée // Pokémon Garnement, type Combat, n° 674 du Pokédex.
{+Prédastérie@61,60} À qui est ce détail ? | Prédastérie | Vorastérie | Toxizap | Otarlette | Hydragla // Pokémon Cruel, type Poison et Eau, n° 748 du Pokédex.
{+Géolithe@48,54} À qui est ce détail ? | Géolithe | Nodulithe | Crabicoque | Golgopathe | Carapagos // Pokémon Minerai, type Roche, n° 525 du Pokédex.
{+Lewsor@64,44} À qui est ce détail ? | Lewsor | Neitram | Coléodôme | Necrozma | Tokopiyon // Pokémon Cerveau, type Psy, n° 605 du Pokédex.
{+Draïeul@53,59} À qui est ce détail ? | Draïeul | Ponchien | Nanméouïe | Éthernatos | Picassaut // Pokémon Nonchalant, type Normal et Dragon, n° 780 du Pokédex.
{+Froussardine@31,48} À qui est ce détail ? | Froussardine | Embrochet | Hastacuda | Batracné | Keldeo // Pokémon Minipoisson, type Eau, n° 746 du Pokédex.
{+Muplodocus@52,60} À qui est ce détail ? | Muplodocus | Mucuscule | Boumata | Kravarech | Bruyverne // Pokémon Dragon, type Dragon, n° 706 du Pokédex.
{+Marisson@46,46} À qui est ce détail ? | Marisson | Boguérisse | Grindur | Viridium | Vivaldaim // Pokémon Bogue, type Plante, n° 650 du Pokédex.
{+Passerouge@58,57} À qui est ce détail ? | Passerouge | Flambusard | Minisange | Nounourson | Rongourmand // Pokémon Rougegorge, type Normal et Vol, n° 661 du Pokédex.
{+Viridium@50,52} À qui est ce détail ? | Viridium | Katagami | Charpenti | Vipélierre | Farfaduvet // Pokémon Plaine Verte, type Plante et Combat, n° 640 du Pokédex.
{+Brutalibré@38,37} À qui est ce détail ? | Brutalibré | Pandarbare | Furaiglon | Shaofouine | Charpenti // Pokémon Catcheur, type Combat et Vol, n° 701 du Pokédex.
{+Badabouin@48,30} À qui est ce détail ? | Badabouin | Ouistempo | Sinistrail | Chlorobule | Viridium // Pokémon Percussions, type Plante, n° 811 du Pokédex.
{Banshitrouye} De quel type est Banshitrouye ? | Spectre et Plante | Spectre et Fée | Acier et Dragon | Eau et Glace | Feu et Insecte // Banshitrouye : Pokémon Citrouille, type Spectre et Plante, n° 711 du Pokédex.
{Sorcilence} De quel type est Sorcilence ? | Psy et Fée | Insecte | Vol et Acier | Sol et Acier | Insecte et Feu // Sorcilence : Pokémon Silencieux, type Psy et Fée, n° 858 du Pokédex.
{Rhinolove} De quel type est Rhinolove ? | Psy et Vol | Eau | Roche et Feu | Eau et Insecte | Plante et Combat // Rhinolove : Pokémon Cupidon, type Psy et Vol, n° 528 du Pokédex.
{Câblifère} De quel type est Câblifère ? | Électrik | Insecte | Plante et Vol | Roche et Eau | Plante et Poison // Câblifère : Pokémon Luminaire, type Électrik, n° 796 du Pokédex.
{Haydaim} De quel type est Haydaim ? | Normal et Plante | Eau et Spectre | Eau et Sol | Vol et Dragon | Roche et Feu // Haydaim : Pokémon Saison, type Normal et Plante, n° 586 du Pokédex.
{Cupcanaille} De quel type est Cupcanaille ? | Fée | Normal et Combat | Normal | Poison | Insecte et Électrik // Cupcanaille : Pokémon Mousseline, type Fée, n° 685 du Pokédex.
{Chevroum} De quel type est Chevroum ? | Plante | Feu et Vol | Psy et Feu | Feu et Eau | Ténèbres et Dragon // Chevroum : Pokémon Monture, type Plante, n° 673 du Pokédex.
{Prédastérie} De quel type est Prédastérie ? | Poison et Eau | Insecte et Roche | Poison et Dragon | Ténèbres et Dragon | Combat et Glace // Prédastérie : Pokémon Cruel, type Poison et Eau, n° 748 du Pokédex.
{Mushana} De quel type est Mushana ? | Psy | Insecte et Vol | Insecte et Électrik | Feu et Dragon | Ténèbres et Psy // Mushana : Pokémon Rêveur, type Psy, n° 518 du Pokédex.
{Karaclée} De quel type est Karaclée ? | Combat | Acier et Dragon | Ténèbres et Acier | Feu et Insecte | Insecte et Plante // Karaclée : Pokémon Karaté, type Combat, n° 539 du Pokédex.
{Wattapik} De quel type est Wattapik ? | Électrik | Insecte et Électrik | Ténèbres et Normal | Dragon et Combat | Acier et Spectre // Wattapik : Pokémon Oursin, type Électrik, n° 871 du Pokédex.
{Scalproie} De quel type est Scalproie ? | Ténèbres et Acier | Vol et Eau | Poison | Eau et Sol | Plante et Vol // Scalproie : Pokémon Tranchant, type Ténèbres et Acier, n° 625 du Pokédex.
{Rongrigou} De quel type est Rongrigou ? | Normal | Plante et Fée | Eau | Normal et Sol | Vol et Eau // Rongrigou : Pokémon Goulu, type Normal, n° 820 du Pokédex.
{Piclairon} De quel type est Piclairon ? | Normal et Vol | Roche et Feu | Spectre et Plante | Roche et Poison | Psy et Feu // Piclairon : Pokémon Bec Clairon, type Normal et Vol, n° 732 du Pokédex.
{Bleuseille} De quel type est Bleuseille ? | Vol | Dragon | Insecte et Poison | Insecte et Plante | Électrik // Bleuseille : Pokémon Corbeau, type Vol, n° 822 du Pokédex.
{Pérégrain} De quel type est Pérégrain ? | Insecte | Acier | Normal et Plante | Ténèbres et Normal | Roche et Eau // Pérégrain : Pokémon Exhalécaille, type Insecte, n° 665 du Pokédex.
{Ama-Ama} De quel type est Ama-Ama ? | Roche et Acier | Insecte et Vol | Plante et Fée | Spectre et Sol | Normal et Vol // Ama-Ama : Pokémon Muraille, type Roche et Acier, n° 805 du Pokédex.
{Scalpion} De quel type est Scalpion ? | Ténèbres et Acier | Poison et Dragon | Roche et Dragon | Normal et Sol | Électrik et Poison // Scalpion : Pokémon Coupant, type Ténèbres et Acier, n° 624 du Pokédex.
{Grimalin} De quel type est Grimalin ? | Ténèbres et Fée | Roche et Poison | Roche et Fée | Sol et Vol | Feu et Normal // Grimalin : Pokémon Malin, type Ténèbres et Fée, n° 859 du Pokédex.
{Pashmilla} De quel type est Pashmilla ? | Normal | Feu et Insecte | Insecte et Fée | Sol et Ténèbres | Vol et Acier // Pashmilla : Pokémon Écharpe, type Normal, n° 573 du Pokédex.
{Iguolta} De quel type est Iguolta ? | Électrik et Normal | Normal et Combat | Normal et Sol | Électrik et Vol | Ténèbres et Dragon // Iguolta : Pokémon Générateur, type Électrik et Normal, n° 695 du Pokédex.
{Bébécaille} De quel type est Bébécaille ? | Dragon | Ténèbres | Spectre | Électrik et Vol | Insecte et Plante // Bébécaille : Pokémon Écailles, type Dragon, n° 782 du Pokédex.
{Crabominable} De quel type est Crabominable ? | Combat et Glace | Acier et Fée | Sol et Spectre | Sol et Acier | Feu et Psy // Crabominable : Pokémon Crabe Velu, type Combat et Glace, n° 740 du Pokédex.
{Géolithe} De quel type est Géolithe ? | Roche | Eau et Glace | Dragon et Glace | Sol et Spectre | Ténèbres et Acier // Géolithe : Pokémon Minerai, type Roche, n° 525 du Pokédex.
{Ouvrifier} De quel type est Ouvrifier ? | Combat | Dragon et Sol | Spectre et Feu | Feu et Insecte | Eau et Ténèbres // Ouvrifier : Pokémon Costaud, type Combat, n° 533 du Pokédex.
{Cabriolaine} De quel type est Cabriolaine ? | Plante | Eau et Insecte | Acier et Fée | Normal et Plante | Feu et Insecte // Cabriolaine : Pokémon Monture, type Plante, n° 672 du Pokédex.
{Gamblast} De quel type est Gamblast ? | Eau | Eau et Combat | Ténèbres et Psy | Roche et Vol | Roche et Acier // Gamblast : Pokémon Blaster, type Eau, n° 693 du Pokédex.
{Engloutyran} De quel type est Engloutyran ? | Ténèbres et Dragon | Glace et Psy | Insecte et Plante | Électrik et Dragon | Plante et Spectre // Engloutyran : Pokémon Bizarrovore, type Ténèbres et Dragon, n° 799 du Pokédex.
{Dunaconda} De quel type est Dunaconda ? | Sol | Plante et Combat | Roche et Dragon | Eau et Ténèbres | Eau et Glace // Dunaconda : Pokémon Serpensable, type Sol, n° 844 du Pokédex.
{Sorboul} De quel type est Sorboul ? | Glace | Eau et Vol | Normal et Sol | Roche | Roche et Acier // Sorboul : Pokémon Grêle, type Glace, n° 583 du Pokédex.
{Zébibron} De quel type est Zébibron ? | Électrik | Insecte et Fée | Vol | Combat et Vol | Dragon et Combat // Zébibron : Pokémon Étincélec, type Électrik, n° 522 du Pokédex.
{Couverdure} De quel type est Couverdure ? | Insecte et Plante | Eau et Sol | Feu et Eau | Roche et Poison | Normal et Combat // Couverdure : Pokémon Capefeuille, type Insecte et Plante, n° 541 du Pokédex.
{Vémini} De quel type est Vémini ? | Poison | Feu et Insecte | Eau et Insecte | Plante et Spectre | Insecte et Psy // Vémini : Pokémon Vénépic, type Poison, n° 803 du Pokédex.
{Frison} De quel type est Frison ? | Normal | Eau et Ténèbres | Feu | Vol | Normal et Vol // Frison : Pokémon Coup d'Bœuf, type Normal, n° 626 du Pokédex.
{Blancoton} De quel type est Blancoton ? | Plante | Feu | Insecte et Roche | Vol et Acier | Ténèbres et Combat // Blancoton : Pokémon Chef-Coton, type Plante, n° 830 du Pokédex.
== a20 1
{Wushours} Quel est ce Pokémon ? | Wushours | Coiffeton | Amovénus | Mordudor | Épine-de-Fer // Pokémon Kung-fu, type Combat, n° 891 du Pokédex.
{Shifours} Quel est ce Pokémon ? | Shifours | Fort-Ivoire | Balbalèze | Dofin | Superdofin // Pokémon Kung-fu, type Combat et Ténèbres, n° 892 du Pokédex.
{Zarude} Quel est ce Pokémon ? | Zarude | Terraiste | Hachécateur | Pondralugon | Briochien // Pokémon Vilain Singe, type Ténèbres et Plante, n° 893 du Pokédex.
{Blizzeval} Quel est ce Pokémon ? | Blizzeval | Germéclat | Frigodo | Épine-de-Fer | Gribouraigne // Pokémon Cheval Rétif, type Glace, n° 896 du Pokédex.
{Spectreval} Quel est ce Pokémon ? | Spectreval | Flotte-Mèche | Fortusimia | Glaivodo | Olivini // Pokémon Cheval Vif, type Spectre, n° 897 du Pokédex.
{Sylveroy} Quel est ce Pokémon ? | Sylveroy | Terracool | Koraidon | Miascarade | Scalpereur // Pokémon Roi, type Psy et Plante, n° 898 du Pokédex.
{Cerbyllin} Quel est ce Pokémon ? | Cerbyllin | Amovénus | Ferdeter | Favianos | Frigodo // Pokémon Maxi Corne, type Normal et Psy, n° 899 du Pokédex.
{Hachécateur} Quel est ce Pokémon ? | Hachécateur | Olivini | Pâtachiot | Zapétrel | Têtampoule // Pokémon Hache, type Insecte et Roche, n° 900 du Pokédex.
{Ursaking} Quel est ce Pokémon ? | Ursaking | Forgelina | Olivini | Dofin | Amovénus // Pokémon Tourbe, type Sol et Normal, n° 901 du Pokédex.
{Paragruel} Quel est ce Pokémon ? | Paragruel | Ogerpon | Dofin | Coiffeton | Fort-Ivoire // Pokémon Poissigrand, type Eau et Spectre, n° 902 du Pokédex.
{Farfurex} Quel est ce Pokémon ? | Farfurex | Poussacha | Scalpereur | Frigodo | Forgelina // Pokémon Grimpeur, type Combat et Poison, n° 903 du Pokédex.
{Qwilpik} Quel est ce Pokémon ? | Qwilpik | Vrombi | Forgerette | Carmadura | Pâtachiot // Pokémon Épineux, type Ténèbres et Poison, n° 904 du Pokédex.
{Amovénus} Quel est ce Pokémon ? | Amovénus | Compagnol | Tomberro | Terraiste | Famignol // Pokémon Hainamour, type Fée et Vol, n° 905 du Pokédex.
{Poussacha} Quel est ce Pokémon ? | Poussacha | Paragruel | Pohmarmotte | Tissenboule | Fragroin // Pokémon Chat Plante, type Plante, n° 906 du Pokédex.
{Matourgeon} Quel est ce Pokémon ? | Matourgeon | Sylveroy | Scalpereur | Terapagos | Pondralugon // Pokémon Chat Plante, type Plante, n° 907 du Pokédex.
{Miascarade} Quel est ce Pokémon ? | Miascarade | Favianos | Cléopsytra | Gribouraigne | Charbambin // Pokémon Magicien, type Plante et Ténèbres, n° 908 du Pokédex.
{Chochodile} Quel est ce Pokémon ? | Chochodile | Pohmarmotte | Farigiraf | Forgerette | Germéclat // Pokémon Croco Feu, type Feu, n° 909 du Pokédex.
{Crocogril} Quel est ce Pokémon ? | Crocogril | Miraidon | Ferdeter | Superdofin | Frigodo // Pokémon Croco Feu, type Feu, n° 910 du Pokédex.
{Flâmigator} Quel est ce Pokémon ? | Flâmigator | Paragruel | Balbalèze | Famignol | Sylveroy // Pokémon Chanteur, type Feu et Spectre, n° 911 du Pokédex.
{Coiffeton} Quel est ce Pokémon ? | Coiffeton | Fort-Ivoire | Amovénus | Wushours | Roue-de-Fer // Pokémon Caneton, type Eau, n° 912 du Pokédex.
{Canarbello} Quel est ce Pokémon ? | Canarbello | Fortusimia | Coiffeton | Balbalèze | Blizzeval // Pokémon Leçon, type Eau, n° 913 du Pokédex.
{Palmaval} Quel est ce Pokémon ? | Palmaval | Balbalèze | Spectreval | Courrousinge | Compagnol // Pokémon Danseur, type Eau et Combat, n° 914 du Pokédex.
{Gourmelet} Quel est ce Pokémon ? | Gourmelet | Oyacata | Grondogue | Délestin | Forgelina // Pokémon Pourceau, type Normal, n° 915 du Pokédex.
{Fragroin} Quel est ce Pokémon ? | Fragroin | Sylveroy | Qwilpik | Fortusimia | Balbalèze // Pokémon Pourceau, type Normal, n° 916 du Pokédex.
{Tissenboule} Quel est ce Pokémon ? | Tissenboule | Bérasca | Balbalèze | Zarude | Gromago // Pokémon Boule de Fil, type Insecte, n° 917 du Pokédex.
{Pohm} Quel est ce Pokémon ? | Pohm | Gourmelet | Flamenroule | Canarbello | Miraidon // Pokémon Souris, type Électrik, n° 921 du Pokédex.
{Pohmarmotte} Quel est ce Pokémon ? | Pohmarmotte | Superdofin | Tissenboule | Arboliva | Chochodile // Pokémon Pose Paume, type Électrik et Combat, n° 923 du Pokédex.
{Compagnol} Quel est ce Pokémon ? | Compagnol | Zarude | Canarbello | Wushours | Blizzeval // Pokémon Couple, type Normal, n° 924 du Pokédex.
{Famignol} Quel est ce Pokémon ? | Famignol | Vrombi | Gribouraigne | Cerbyllin | Blizzeval // Pokémon Famille, type Normal, n° 925 du Pokédex.
{Pâtachiot} Quel est ce Pokémon ? | Pâtachiot | Matourgeon | Flâmigator | Malvalame | Forgelina // Pokémon Chiot, type Fée, n° 926 du Pokédex.
{Briochien} Quel est ce Pokémon ? | Briochien | Crocogril | Ogerpon | Malvalame | Olivini // Pokémon Chien, type Fée, n° 927 du Pokédex.
{Olivini} Quel est ce Pokémon ? | Olivini | Délestin | Matourgeon | Carmadura | Courrousinge // Pokémon Olive, type Plante et Normal, n° 928 du Pokédex.
{Arboliva} Quel est ce Pokémon ? | Arboliva | Coiffeton | Pâtachiot | Têtampoule | Nigirigon // Pokémon Olive, type Plante et Normal, n° 930 du Pokédex.
{Tapatoès} Quel est ce Pokémon ? | Tapatoès | Terracool | Balbalèze | Vrombi | Amovénus // Pokémon Perroquet, type Normal et Vol, n° 931 du Pokédex.
{Charbambin} Quel est ce Pokémon ? | Charbambin | Germéclat | Pondralugon | Pohm | Favianos // Pokémon Enfant Feu, type Feu, n° 935 du Pokédex.
{Carmadura} Quel est ce Pokémon ? | Carmadura | Glaivodo | Flâmigator | Balbalèze | Qwilpik // Pokémon Feu Guerrier, type Feu et Psy, n° 936 du Pokédex.
{Malvalame} Quel est ce Pokémon ? | Malvalame | Roue-de-Fer | Farigiraf | Glaivodo | Pohmarmotte // Pokémon Feu Bretteur, type Feu et Spectre, n° 937 du Pokédex.
{Têtampoule} Quel est ce Pokémon ? | Têtampoule | Germéclat | Zarude | Ursaking | Charbambin // Pokémon Électêtard, type Électrik, n° 938 du Pokédex.
{Zapétrel} Quel est ce Pokémon ? | Zapétrel | Bérasca | Qwilpik | Superdofin | Ferdeter // Pokémon Océanite, type Électrik et Vol, n° 940 du Pokédex.
{Grondogue} Quel est ce Pokémon ? | Grondogue | Fortusimia | Pohm | Favianos | Terapagos // Pokémon Jeunot, type Ténèbres, n° 942 du Pokédex.
{Gribouraigne} Quel est ce Pokémon ? | Gribouraigne | Wushours | Têtampoule | Amovénus | Nigirigon // Pokémon Souris Venin, type Poison et Normal, n° 944 du Pokédex.
{Terracool} Quel est ce Pokémon ? | Terracool | Frigodo | Blizzeval | Oyacata | Sylveroy // Pokémon Champiméduse, type Sol et Plante, n° 948 du Pokédex.
{Craparoi} Quel est ce Pokémon ? | Craparoi | Zapétrel | Miraidon | Ogerpon | Délestin // Pokémon Embuscade, type Roche, n° 950 du Pokédex.
{Pimito} Quel est ce Pokémon ? | Pimito | Zapétrel | Favianos | Mordudor | Qwilpik // Pokémon Habanero, type Plante, n° 951 du Pokédex.
{Bérasca} Quel est ce Pokémon ? | Bérasca | Tissenboule | Fortusimia | Amovénus | Favianos // Pokémon Rouleur, type Insecte et Psy, n° 954 du Pokédex.
{Cléopsytra} Quel est ce Pokémon ? | Cléopsytra | Forgerette | Arboliva | Miraidon | Pohmarmotte // Pokémon Autruche, type Psy, n° 956 du Pokédex.
{Forgerette} Quel est ce Pokémon ? | Forgerette | Dofin | Charbambin | Koraidon | Germéclat // Pokémon Forge, type Fée et Acier, n° 957 du Pokédex.
{Forgelina} Quel est ce Pokémon ? | Forgelina | Qwilpik | Glaivodo | Arboliva | Paragruel // Pokémon Marteau, type Fée et Acier, n° 959 du Pokédex.
{Lestombaile} Quel est ce Pokémon ? | Lestombaile | Superdofin | Oyacata | Vrombi | Zapétrel // Pokémon Délesteur, type Vol et Ténèbres, n° 962 du Pokédex.
{Dofin} Quel est ce Pokémon ? | Dofin | Ursaking | Toutombe | Gromago | Oyacata // Pokémon Dauphin, type Eau, n° 963 du Pokédex.
{Superdofin} Quel est ce Pokémon ? | Superdofin | Sylveroy | Gourmelet | Terracool | Fortusimia // Pokémon Dauphin/Super Héros, type Eau, n° 964 du Pokédex.
{Vrombi} Quel est ce Pokémon ? | Vrombi | Terapagos | Farfurex | Wushours | Épine-de-Fer // Pokémon Monocylindre, type Acier et Poison, n° 965 du Pokédex.
{Motorizard} Quel est ce Pokémon ? | Motorizard | Coiffeton | Pohmarmotte | Shifours | Dofin // Pokémon Monture, type Dragon et Normal, n° 967 du Pokédex.
{Ferdeter} Quel est ce Pokémon ? | Ferdeter | Malvalame | Glaivodo | Dofin | Pêchaminus // Pokémon Ver de Terre, type Acier, n° 968 du Pokédex.
{Germéclat} Quel est ce Pokémon ? | Germéclat | Bérasca | Lestombaile | Carmadura | Farfurex // Pokémon Minerai, type Roche et Poison, n° 969 du Pokédex.
{Toutombe} Quel est ce Pokémon ? | Toutombe | Roue-de-Fer | Cléopsytra | Poussacha | Grondogue // Pokémon Fantôchien, type Spectre, n° 971 du Pokédex.
{Tomberro} Quel est ce Pokémon ? | Tomberro | Cléopsytra | Poussacha | Terraiste | Craparoi // Pokémon Fantôchien, type Spectre, n° 972 du Pokédex.
{Flamenroule} Quel est ce Pokémon ? | Flamenroule | Olivini | Germéclat | Pohmarmotte | Flotte-Mèche // Pokémon Synchro, type Vol et Combat, n° 973 du Pokédex.
{Balbalèze} Quel est ce Pokémon ? | Balbalèze | Flâmigator | Mordudor | Blizzeval | Palmaval // Pokémon Baleinapied, type Glace, n° 975 du Pokédex.
{Délestin} Quel est ce Pokémon ? | Délestin | Pondralugon | Famignol | Cerbyllin | Fortusimia // Pokémon Décharné, type Eau et Psy, n° 976 du Pokédex.
{Oyacata} Quel est ce Pokémon ? | Oyacata | Hachécateur | Terapagos | Gourmelet | Têtampoule // Pokémon Grand Silure, type Eau, n° 977 du Pokédex.
{Nigirigon} Quel est ce Pokémon ? | Nigirigon | Têtampoule | Oyacata | Courrousinge | Zapétrel // Pokémon Mimétisme, type Dragon et Eau, n° 978 du Pokédex.
{Courrousinge} Quel est ce Pokémon ? | Courrousinge | Blizzeval | Hachécateur | Mordudor | Forgelina // Pokémon Singe Furax, type Combat et Spectre, n° 979 du Pokédex.
{Terraiste} Quel est ce Pokémon ? | Terraiste | Tissenboule | Fragroin | Pâtachiot | Épine-de-Fer // Pokémon Poissépine, type Poison et Sol, n° 980 du Pokédex.
{Farigiraf} Quel est ce Pokémon ? | Farigiraf | Pondralugon | Palmaval | Pohm | Amovénus // Pokémon Long-Cou, type Normal et Psy, n° 981 du Pokédex.
{Scalpereur} Quel est ce Pokémon ? | Scalpereur | Olivini | Farfurex | Vrombi | Shifours // Pokémon Pourfendant, type Ténèbres et Acier, n° 983 du Pokédex.
{Fort-Ivoire} Quel est ce Pokémon ? | Fort-Ivoire | Coiffeton | Frigodo | Compagnol | Matourgeon // Pokémon Paradoxe, type Sol et Combat, n° 984 du Pokédex.
{Flotte-Mèche} Quel est ce Pokémon ? | Flotte-Mèche | Pimito | Sylveroy | Blizzeval | Gourmelet // Pokémon Paradoxe, type Spectre et Fée, n° 987 du Pokédex.
{Roue-de-Fer} Quel est ce Pokémon ? | Roue-de-Fer | Gribouraigne | Scalpereur | Nigirigon | Germéclat // Pokémon Paradoxe, type Sol et Acier, n° 990 du Pokédex.
{Épine-de-Fer} Quel est ce Pokémon ? | Épine-de-Fer | Favianos | Pondralugon | Wushours | Malvalame // Pokémon Paradoxe, type Roche et Électrik, n° 995 du Pokédex.
{Frigodo} Quel est ce Pokémon ? | Frigodo | Tomberro | Gromago | Arboliva | Pimito // Pokémon Glaçaileron, type Dragon et Glace, n° 996 du Pokédex.
{Glaivodo} Quel est ce Pokémon ? | Glaivodo | Ursaking | Lestombaile | Compagnol | Terapagos // Pokémon Dragon Glace, type Dragon et Glace, n° 998 du Pokédex.
{Mordudor} Quel est ce Pokémon ? | Mordudor | Compagnol | Vrombi | Shifours | Frigodo // Pokémon Coffrotrésor/Chassotrésor, type Spectre, n° 999 du Pokédex.
{Gromago} Quel est ce Pokémon ? | Gromago | Olivini | Motorizard | Ursaking | Gribouraigne // Pokémon Trésor Animé, type Acier et Spectre, n° 1000 du Pokédex.
{Koraidon} Quel est ce Pokémon ? | Koraidon | Blizzeval | Coiffeton | Qwilpik | Famignol // Pokémon Paradoxe, type Combat et Dragon, n° 1007 du Pokédex.
{Miraidon} Quel est ce Pokémon ? | Miraidon | Malvalame | Tissenboule | Sylveroy | Délestin // Pokémon Paradoxe, type Électrik et Dragon, n° 1008 du Pokédex.
{Félicanis} Quel est ce Pokémon ? | Félicanis | Nigirigon | Forgerette | Roue-de-Fer | Blizzeval // Pokémon Serviteur, type Poison et Combat, n° 1014 du Pokédex.
{Fortusimia} Quel est ce Pokémon ? | Fortusimia | Épine-de-Fer | Roue-de-Fer | Miraidon | Malvalame // Pokémon Serviteur, type Poison et Psy, n° 1015 du Pokédex.
{Favianos} Quel est ce Pokémon ? | Favianos | Terraiste | Qwilpik | Coiffeton | Paragruel // Pokémon Serviteur, type Poison et Fée, n° 1016 du Pokédex.
{Ogerpon} Quel est ce Pokémon ? | Ogerpon | Chochodile | Blizzeval | Hachécateur | Scalpereur // Pokémon Masque, type Plante, n° 1017 du Pokédex.
{Pondralugon} Quel est ce Pokémon ? | Pondralugon | Pimito | Bérasca | Cerbyllin | Courrousinge // Pokémon Alliage, type Acier et Dragon, n° 1018 du Pokédex.
{Terapagos} Quel est ce Pokémon ? | Terapagos | Oyacata | Glaivodo | Crocogril | Briochien // Pokémon Téracristal, type Normal, n° 1024 du Pokédex.
{Pêchaminus} Quel est ce Pokémon ? | Pêchaminus | Dofin | Glaivodo | Flamenroule | Sylveroy // Pokémon Emprise, type Poison et Spectre, n° 1025 du Pokédex.
Lequel est Terapagos ? | {Terapagos} | {Grondogue} | {Fortusimia} | {Pondralugon} | {Pâtachiot} // Pokémon Téracristal, type Normal, n° 1024 du Pokédex.
Lequel est Têtampoule ? | {Têtampoule} | {Gourmelet} | {Sylveroy} | {Palmaval} | {Olivini} // Pokémon Électêtard, type Électrik, n° 938 du Pokédex.
Lequel est Farigiraf ? | {Farigiraf} | {Shifours} | {Pâtachiot} | {Dofin} | {Têtampoule} // Pokémon Long-Cou, type Normal et Psy, n° 981 du Pokédex.
Lequel est Terracool ? | {Terracool} | {Olivini} | {Scalpereur} | {Tissenboule} | {Farigiraf} // Pokémon Champiméduse, type Sol et Plante, n° 948 du Pokédex.
Lequel est Craparoi ? | {Craparoi} | {Amovénus} | {Pondralugon} | {Miascarade} | {Matourgeon} // Pokémon Embuscade, type Roche, n° 950 du Pokédex.
Lequel est Pondralugon ? | {Pondralugon} | {Chochodile} | {Zarude} | {Carmadura} | {Arboliva} // Pokémon Alliage, type Acier et Dragon, n° 1018 du Pokédex.
Lequel est Zarude ? | {Zarude} | {Dofin} | {Balbalèze} | {Fragroin} | {Amovénus} // Pokémon Vilain Singe, type Ténèbres et Plante, n° 893 du Pokédex.
Lequel est Spectreval ? | {Spectreval} | {Matourgeon} | {Compagnol} | {Sylveroy} | {Motorizard} // Pokémon Cheval Vif, type Spectre, n° 897 du Pokédex.
Lequel est Roue-de-Fer ? | {Roue-de-Fer} | {Tomberro} | {Dofin} | {Wushours} | {Koraidon} // Pokémon Paradoxe, type Sol et Acier, n° 990 du Pokédex.
Lequel est Tissenboule ? | {Tissenboule} | {Pâtachiot} | {Wushours} | {Matourgeon} | {Cerbyllin} // Pokémon Boule de Fil, type Insecte, n° 917 du Pokédex.
Lequel est Pâtachiot ? | {Pâtachiot} | {Pohmarmotte} | {Roue-de-Fer} | {Gromago} | {Amovénus} // Pokémon Chiot, type Fée, n° 926 du Pokédex.
Lequel est Forgelina ? | {Forgelina} | {Carmadura} | {Miascarade} | {Blizzeval} | {Miraidon} // Pokémon Marteau, type Fée et Acier, n° 959 du Pokédex.
Lequel est Arboliva ? | {Arboliva} | {Gribouraigne} | {Charbambin} | {Malvalame} | {Compagnol} // Pokémon Olive, type Plante et Normal, n° 930 du Pokédex.
Lequel est Vrombi ? | {Vrombi} | {Fort-Ivoire} | {Glaivodo} | {Dofin} | {Délestin} // Pokémon Monocylindre, type Acier et Poison, n° 965 du Pokédex.
Lequel est Favianos ? | {Favianos} | {Courrousinge} | {Tapatoès} | {Frigodo} | {Miascarade} // Pokémon Serviteur, type Poison et Fée, n° 1016 du Pokédex.
Lequel est Blizzeval ? | {Blizzeval} | {Bérasca} | {Ursaking} | {Poussacha} | {Paragruel} // Pokémon Cheval Rétif, type Glace, n° 896 du Pokédex.
Lequel est Frigodo ? | {Frigodo} | {Olivini} | {Amovénus} | {Grondogue} | {Malvalame} // Pokémon Glaçaileron, type Dragon et Glace, n° 996 du Pokédex.
Lequel est Lestombaile ? | {Lestombaile} | {Forgelina} | {Koraidon} | {Craparoi} | {Fort-Ivoire} // Pokémon Délesteur, type Vol et Ténèbres, n° 962 du Pokédex.
Lequel est Oyacata ? | {Oyacata} | {Cléopsytra} | {Arboliva} | {Matourgeon} | {Bérasca} // Pokémon Grand Silure, type Eau, n° 977 du Pokédex.
Lequel est Wushours ? | {Wushours} | {Gribouraigne} | {Zapétrel} | {Tomberro} | {Famignol} // Pokémon Kung-fu, type Combat, n° 891 du Pokédex.
Lequel est Coiffeton ? | {Coiffeton} | {Forgerette} | {Terraiste} | {Arboliva} | {Roue-de-Fer} // Pokémon Caneton, type Eau, n° 912 du Pokédex.
Lequel est Canarbello ? | {Canarbello} | {Pâtachiot} | {Terraiste} | {Miraidon} | {Fortusimia} // Pokémon Leçon, type Eau, n° 913 du Pokédex.
Lequel est Nigirigon ? | {Nigirigon} | {Farigiraf} | {Toutombe} | {Pondralugon} | {Poussacha} // Pokémon Mimétisme, type Dragon et Eau, n° 978 du Pokédex.
Lequel est Gourmelet ? | {Gourmelet} | {Grondogue} | {Flamenroule} | {Bérasca} | {Pimito} // Pokémon Pourceau, type Normal, n° 915 du Pokédex.
Lequel est Fortusimia ? | {Fortusimia} | {Poussacha} | {Mordudor} | {Terraiste} | {Crocogril} // Pokémon Serviteur, type Poison et Psy, n° 1015 du Pokédex.
Lequel est Mordudor ? | {Mordudor} | {Ogerpon} | {Matourgeon} | {Fragroin} | {Coiffeton} // Pokémon Coffrotrésor/Chassotrésor, type Spectre, n° 999 du Pokédex.
Lequel est Pêchaminus ? | {Pêchaminus} | {Zapétrel} | {Canarbello} | {Miascarade} | {Vrombi} // Pokémon Emprise, type Poison et Spectre, n° 1025 du Pokédex.
{Mordudor} De quel type est Mordudor ? | Spectre | Électrik | Poison | Normal | Acier // Mordudor : Pokémon Coffrotrésor/Chassotrésor, type Spectre, n° 999 du Pokédex.
{Famignol} De quel type est Famignol ? | Normal | Poison | Insecte | Glace | Psy // Famignol : Pokémon Famille, type Normal, n° 925 du Pokédex.
{Oyacata} De quel type est Oyacata ? | Eau | Acier | Poison | Combat | Psy // Oyacata : Pokémon Grand Silure, type Eau, n° 977 du Pokédex.
{Matourgeon} De quel type est Matourgeon ? | Plante | Vol | Spectre | Feu | Psy // Matourgeon : Pokémon Chat Plante, type Plante, n° 907 du Pokédex.
{Grondogue} De quel type est Grondogue ? | Ténèbres | Insecte | Poison | Acier | Glace // Grondogue : Pokémon Jeunot, type Ténèbres, n° 942 du Pokédex.
{Pohm} De quel type est Pohm ? | Électrik | Roche | Normal | Eau | Acier // Pohm : Pokémon Souris, type Électrik, n° 921 du Pokédex.
{Fragroin} De quel type est Fragroin ? | Normal | Acier | Psy | Électrik | Roche // Fragroin : Pokémon Pourceau, type Normal, n° 916 du Pokédex.
{Chochodile} De quel type est Chochodile ? | Feu | Normal | Psy | Ténèbres | Eau // Chochodile : Pokémon Croco Feu, type Feu, n° 909 du Pokédex.
{Balbalèze} De quel type est Balbalèze ? | Glace | Électrik | Combat | Fée | Normal // Balbalèze : Pokémon Baleinapied, type Glace, n° 975 du Pokédex.
{Têtampoule} De quel type est Têtampoule ? | Électrik | Combat | Spectre | Dragon | Glace // Têtampoule : Pokémon Électêtard, type Électrik, n° 938 du Pokédex.
{Spectreval} De quel type est Spectreval ? | Spectre | Ténèbres | Feu | Acier | Électrik // Spectreval : Pokémon Cheval Vif, type Spectre, n° 897 du Pokédex.
{Dofin} De quel type est Dofin ? | Eau | Glace | Fée | Ténèbres | Insecte // Dofin : Pokémon Dauphin, type Eau, n° 963 du Pokédex.
{Canarbello} De quel type est Canarbello ? | Eau | Normal | Dragon | Plante | Vol // Canarbello : Pokémon Leçon, type Eau, n° 913 du Pokédex.
{Blizzeval} De quel type est Blizzeval ? | Glace | Fée | Acier | Plante | Électrik // Blizzeval : Pokémon Cheval Rétif, type Glace, n° 896 du Pokédex.
{Toutombe} De quel type est Toutombe ? | Spectre | Électrik | Plante | Insecte | Dragon // Toutombe : Pokémon Fantôchien, type Spectre, n° 971 du Pokédex.
{Compagnol} De quel type est Compagnol ? | Normal | Ténèbres | Feu | Fée | Acier // Compagnol : Pokémon Couple, type Normal, n° 924 du Pokédex.
== a20 2
{Regieleki} Quel est ce Pokémon ? | Regieleki | Germéclat | Zarude | Flotillon | Tissenboule // Pokémon Électron, type Électrik, n° 894 du Pokédex.
{Regidrago} Quel est ce Pokémon ? | Regidrago | Poussacha | Cryodo | Terapagos | Selutin // Pokémon Boule Dragon, type Dragon, n° 895 du Pokédex.
{Filentrappe} Quel est ce Pokémon ? | Filentrappe | Bérasca | Gigansel | Pêchaminus | Amovénus // Pokémon Piège, type Insecte, n° 918 du Pokédex.
{Lilliterelle} Quel est ce Pokémon ? | Lilliterelle | Roc-de-Fer | Fongus-Furie | Mite-de-Fer | Fragroin // Pokémon Sauterelle, type Insecte, n° 919 du Pokédex.
{Gambex} Quel est ce Pokémon ? | Gambex | Superdofin | Hachécateur | Zapétrel | Flamenroule // Pokémon Sauterelle, type Insecte et Ténèbres, n° 920 du Pokédex.
{Pohmotte} Quel est ce Pokémon ? | Pohmotte | Théffroyable | Frigodo | Virevorreur | Regieleki // Pokémon Souris, type Électrik et Combat, n° 922 du Pokédex.
{Olivado} Quel est ce Pokémon ? | Olivado | Courrousinge | Félicanis | Pelage-Sablé | Roc-de-Fer // Pokémon Olive, type Plante et Normal, n° 929 du Pokédex.
{Selutin} Quel est ce Pokémon ? | Selutin | Matourgeon | Triopikeau | Tomberro | Lilliterelle // Pokémon Halite, type Roche, n° 932 du Pokédex.
{Amassel} Quel est ce Pokémon ? | Amassel | Pâtachiot | Farigiraf | Ire-Foudre | Triopikeau // Pokémon Halite, type Roche, n° 933 du Pokédex.
{Gigansel} Quel est ce Pokémon ? | Gigansel | Floréclat | Dinglu | Amassel | Miraidon // Pokémon Halite, type Roche, n° 934 du Pokédex.
{Ampibidou} Quel est ce Pokémon ? | Ampibidou | Farigiraf | Gribouraigne | Rugit-Lune | Fragroin // Pokémon Élecrapaud, type Électrik, n° 939 du Pokédex.
{Fulgulairo} Quel est ce Pokémon ? | Fulgulairo | Germéclat | Fragroin | Baojian | Wushours // Pokémon Frégate, type Électrik et Vol, n° 941 du Pokédex.
{Dogrino} Quel est ce Pokémon ? | Dogrino | Têtes-de-Fer | Poussacha | Zapétrel | Craparoi // Pokémon Parrain, type Ténèbres, n° 943 du Pokédex.
{Tag-Tag} Quel est ce Pokémon ? | Tag-Tag | Regieleki | Chongjian | Zapétrel | Gambex // Pokémon Singe Venin, type Poison et Normal, n° 945 du Pokédex.
{Virovent} Quel est ce Pokémon ? | Virovent | Têtampoule | Épine-de-Fer | Mite-de-Fer | Miascarade // Pokémon Virevoltant, type Plante et Spectre, n° 946 du Pokédex.
{Virevorreur} Quel est ce Pokémon ? | Virevorreur | Forgella | Terracruel | Virovent | Pomdorochi // Pokémon Virevoltant, type Plante et Spectre, n° 947 du Pokédex.
{Terracruel} Quel est ce Pokémon ? | Terracruel | Théffroyable | Amassel | Crocogril | Coiffeton // Pokémon Champiméduse, type Sol et Plante, n° 949 du Pokédex.
{Scovilain} Quel est ce Pokémon ? | Scovilain | Félicanis | Yuyu | Vert-de-Fer | Canarbello // Pokémon Habanero, type Plante et Feu, n° 952 du Pokédex.
{Léboulérou} Quel est ce Pokémon ? | Léboulérou | Pohmotte | Terracruel | Flotillon | Mite-de-Fer // Pokémon Rouleur, type Insecte, n° 953 du Pokédex.
{Flotillon} Quel est ce Pokémon ? | Flotillon | Tomberro | Roue-de-Fer | Théffroyable | Miraidon // Pokémon Froufrou, type Psy, n° 955 du Pokédex.
{Forgella} Quel est ce Pokémon ? | Forgella | Chochodile | Bérasca | Regidrago | Carmadura // Pokémon Marteau, type Fée et Acier, n° 958 du Pokédex.
{Taupikeau} Quel est ce Pokémon ? | Taupikeau | Terapagos | Bérasca | Malvalame | Chongjian // Pokémon Congre, type Eau, n° 960 du Pokédex.
{Triopikeau} Quel est ce Pokémon ? | Triopikeau | Famignol | Lestombaile | Hotte-de-Fer | Pâtachiot // Pokémon Congre, type Eau, n° 961 du Pokédex.
{Vrombotor} Quel est ce Pokémon ? | Vrombotor | Famignol | Lestombaile | Chef-de-Fer | Arboliva // Pokémon Polycylindre, type Acier et Poison, n° 966 du Pokédex.
{Floréclat} Quel est ce Pokémon ? | Floréclat | Pohmotte | Pohm | Qwilpik | Fort-Ivoire // Pokémon Minerai, type Roche et Poison, n° 970 du Pokédex.
{Piétacé} Quel est ce Pokémon ? | Piétacé | Pâtachiot | Crocogril | Délestin | Gambex // Pokémon Baleinapied, type Glace, n° 974 du Pokédex.
{Deusolourdo} Quel est ce Pokémon ? | Deusolourdo | Filentrappe | Germéclat | Tag-Tag | Dinglu // Pokémon Serpent, type Normal, n° 982 du Pokédex.
{Hurle-Queue} Quel est ce Pokémon ? | Hurle-Queue | Farfurex | Favianos | Flamenroule | Pomdorochi // Pokémon Paradoxe, type Fée et Psy, n° 985 du Pokédex.
{Fongus-Furie} Quel est ce Pokémon ? | Fongus-Furie | Pohm | Dofin | Arboliva | Serpente-Eau // Pokémon Paradoxe, type Plante et Ténèbres, n° 986 du Pokédex.
{Rampe-Ailes} Quel est ce Pokémon ? | Rampe-Ailes | Tag-Tag | Superdofin | Scalpereur | Pimito // Pokémon Paradoxe, type Insecte et Combat, n° 988 du Pokédex.
{Pelage-Sablé} Quel est ce Pokémon ? | Pelage-Sablé | Regieleki | Koraidon | Paragruel | Zarude // Pokémon Paradoxe, type Électrik et Sol, n° 989 du Pokédex.
{Hotte-de-Fer} Quel est ce Pokémon ? | Hotte-de-Fer | Poltchageist | Vert-de-Fer | Regieleki | Virevorreur // Pokémon Paradoxe, type Glace et Eau, n° 991 du Pokédex.
{Paume-de-Fer} Quel est ce Pokémon ? | Paume-de-Fer | Dogrino | Gigansel | Lestombaile | Farfurex // Pokémon Paradoxe, type Combat et Électrik, n° 992 du Pokédex.
{Têtes-de-Fer} Quel est ce Pokémon ? | Têtes-de-Fer | Hotte-de-Fer | Grondogue | Flotte-Mèche | Bérasca // Pokémon Paradoxe, type Ténèbres et Vol, n° 993 du Pokédex.
{Mite-de-Fer} Quel est ce Pokémon ? | Mite-de-Fer | Dofin | Koraidon | Tag-Tag | Amovénus // Pokémon Paradoxe, type Feu et Poison, n° 994 du Pokédex.
{Cryodo} Quel est ce Pokémon ? | Cryodo | Lestombaile | Malvalame | Hachécateur | Nigirigon // Pokémon Glaçaileron, type Dragon et Glace, n° 997 du Pokédex.
{Chongjian} Quel est ce Pokémon ? | Chongjian | Piétacé | Félicanis | Farfurex | Amovénus // Pokémon Fléau, type Ténèbres et Plante, n° 1001 du Pokédex.
{Baojian} Quel est ce Pokémon ? | Baojian | Flotillon | Pelage-Sablé | Pohmarmotte | Léboulérou // Pokémon Fléau, type Ténèbres et Glace, n° 1002 du Pokédex.
{Dinglu} Quel est ce Pokémon ? | Dinglu | Grondogue | Miascarade | Gigansel | Qwilpik // Pokémon Fléau, type Ténèbres et Sol, n° 1003 du Pokédex.
{Yuyu} Quel est ce Pokémon ? | Yuyu | Dogrino | Baojian | Têtes-de-Fer | Gromago // Pokémon Fléau, type Ténèbres et Feu, n° 1004 du Pokédex.
{Rugit-Lune} Quel est ce Pokémon ? | Rugit-Lune | Crocogril | Blizzeval | Terapagos | Pondralugon // Pokémon Paradoxe, type Dragon et Ténèbres, n° 1005 du Pokédex.
{Garde-de-Fer} Quel est ce Pokémon ? | Garde-de-Fer | Carmadura | Forgerette | Chongjian | Canarbello // Pokémon Paradoxe, type Fée et Combat, n° 1006 du Pokédex.
{Serpente-Eau} Quel est ce Pokémon ? | Serpente-Eau | Cryodo | Crocogril | Fongus-Furie | Paume-de-Fer // Pokémon Paradoxe, type Eau et Dragon, n° 1009 du Pokédex.
{Vert-de-Fer} Quel est ce Pokémon ? | Vert-de-Fer | Blizzeval | Arboliva | Cerbyllin | Koraidon // Pokémon Paradoxe, type Plante et Psy, n° 1010 du Pokédex.
{Pomdramour} Quel est ce Pokémon ? | Pomdramour | Lilliterelle | Chongjian | Rampe-Ailes | Vrombi // Pokémon Sirop Pomme, type Plante et Dragon, n° 1011 du Pokédex.
{Poltchageist} Quel est ce Pokémon ? | Poltchageist | Fragroin | Motorizard | Blizzeval | Pelage-Sablé // Pokémon Matcha, type Plante et Spectre, n° 1012 du Pokédex.
{Théffroyable} Quel est ce Pokémon ? | Théffroyable | Motorizard | Ursaking | Hurle-Queue | Scalpereur // Pokémon Matcha, type Plante et Spectre, n° 1013 du Pokédex.
{Pomdorochi} Quel est ce Pokémon ? | Pomdorochi | Amassel | Terracruel | Chongjian | Ogerpon // Pokémon Hydre Pomme, type Plante et Dragon, n° 1019 du Pokédex.
{Feu-Perçant} Quel est ce Pokémon ? | Feu-Perçant | Germéclat | Hachécateur | Tapatoès | Tomberro // Pokémon Paradoxe, type Feu et Dragon, n° 1020 du Pokédex.
{Ire-Foudre} Quel est ce Pokémon ? | Ire-Foudre | Pomdramour | Shifours | Dinglu | Mordudor // Pokémon Paradoxe, type Électrik et Dragon, n° 1021 du Pokédex.
{Roc-de-Fer} Quel est ce Pokémon ? | Roc-de-Fer | Courrousinge | Têtampoule | Coiffeton | Gourmelet // Pokémon Paradoxe, type Roche et Psy, n° 1022 du Pokédex.
{Chef-de-Fer} Quel est ce Pokémon ? | Chef-de-Fer | Dinglu | Fongus-Furie | Hotte-de-Fer | Poussacha // Pokémon Paradoxe, type Acier et Psy, n° 1023 du Pokédex.
{!Superdofin} À qui est cette ombre ? | Superdofin | Ogerpon | Oyacata | Blizzeval | Motorizard // Pokémon Dauphin/Super Héros, type Eau, n° 964 du Pokédex.
{!Famignol} À qui est cette ombre ? | Famignol | Mordudor | Favianos | Oyacata | Fort-Ivoire // Pokémon Famille, type Normal, n° 925 du Pokédex.
{!Fortusimia} À qui est cette ombre ? | Fortusimia | Qwilpik | Canarbello | Frigodo | Poussacha // Pokémon Serviteur, type Poison et Psy, n° 1015 du Pokédex.
{!Malvalame} À qui est cette ombre ? | Malvalame | Nigirigon | Gourmelet | Favianos | Canarbello // Pokémon Feu Bretteur, type Feu et Spectre, n° 937 du Pokédex.
{!Favianos} À qui est cette ombre ? | Favianos | Glaivodo | Terapagos | Shifours | Miraidon // Pokémon Serviteur, type Poison et Fée, n° 1016 du Pokédex.
{!Oyacata} À qui est cette ombre ? | Oyacata | Spectreval | Fort-Ivoire | Motorizard | Fragroin // Pokémon Grand Silure, type Eau, n° 977 du Pokédex.
{!Terracool} À qui est cette ombre ? | Terracool | Famignol | Motorizard | Terapagos | Pohm // Pokémon Champiméduse, type Sol et Plante, n° 948 du Pokédex.
{!Arboliva} À qui est cette ombre ? | Arboliva | Félicanis | Tomberro | Zapétrel | Terapagos // Pokémon Olive, type Plante et Normal, n° 930 du Pokédex.
{!Mordudor} À qui est cette ombre ? | Mordudor | Félicanis | Fortusimia | Glaivodo | Gourmelet // Pokémon Coffrotrésor/Chassotrésor, type Spectre, n° 999 du Pokédex.
{!Canarbello} À qui est cette ombre ? | Canarbello | Germéclat | Cerbyllin | Pohm | Carmadura // Pokémon Leçon, type Eau, n° 913 du Pokédex.
{!Roue-de-Fer} À qui est cette ombre ? | Roue-de-Fer | Terraiste | Scalpereur | Délestin | Spectreval // Pokémon Paradoxe, type Sol et Acier, n° 990 du Pokédex.
{!Sylveroy} À qui est cette ombre ? | Sylveroy | Nigirigon | Mordudor | Charbambin | Gourmelet // Pokémon Roi, type Psy et Plante, n° 898 du Pokédex.
{!Farigiraf} À qui est cette ombre ? | Farigiraf | Pohmarmotte | Briochien | Épine-de-Fer | Crocogril // Pokémon Long-Cou, type Normal et Psy, n° 981 du Pokédex.
{!Glaivodo} À qui est cette ombre ? | Glaivodo | Flamenroule | Famignol | Zapétrel | Crocogril // Pokémon Dragon Glace, type Dragon et Glace, n° 998 du Pokédex.
{!Forgelina} À qui est cette ombre ? | Forgelina | Amovénus | Vrombi | Crocogril | Canarbello // Pokémon Marteau, type Fée et Acier, n° 959 du Pokédex.
{!Ursaking} À qui est cette ombre ? | Ursaking | Délestin | Farfurex | Balbalèze | Ogerpon // Pokémon Tourbe, type Sol et Normal, n° 901 du Pokédex.
{!Tissenboule} À qui est cette ombre ? | Tissenboule | Pohm | Terracool | Koraidon | Canarbello // Pokémon Boule de Fil, type Insecte, n° 917 du Pokédex.
{!Zarude} À qui est cette ombre ? | Zarude | Zapétrel | Ursaking | Malvalame | Fort-Ivoire // Pokémon Vilain Singe, type Ténèbres et Plante, n° 893 du Pokédex.
{!Cléopsytra} À qui est cette ombre ? | Cléopsytra | Pondralugon | Balbalèze | Coiffeton | Shifours // Pokémon Autruche, type Psy, n° 956 du Pokédex.
{!Cerbyllin} À qui est cette ombre ? | Cerbyllin | Pohmarmotte | Têtampoule | Spectreval | Félicanis // Pokémon Maxi Corne, type Normal et Psy, n° 899 du Pokédex.
{!Flamenroule} À qui est cette ombre ? | Flamenroule | Poussacha | Gribouraigne | Arboliva | Fragroin // Pokémon Synchro, type Vol et Combat, n° 973 du Pokédex.
{!Lestombaile} À qui est cette ombre ? | Lestombaile | Amovénus | Flâmigator | Famignol | Forgelina // Pokémon Délesteur, type Vol et Ténèbres, n° 962 du Pokédex.
{!Germéclat} À qui est cette ombre ? | Germéclat | Délestin | Glaivodo | Fragroin | Arboliva // Pokémon Minerai, type Roche et Poison, n° 969 du Pokédex.
{!Zapétrel} À qui est cette ombre ? | Zapétrel | Têtampoule | Forgerette | Terapagos | Germéclat // Pokémon Océanite, type Électrik et Vol, n° 940 du Pokédex.
{!Farfurex} À qui est cette ombre ? | Farfurex | Pâtachiot | Compagnol | Cléopsytra | Nigirigon // Pokémon Grimpeur, type Combat et Poison, n° 903 du Pokédex.
{!Paragruel} À qui est cette ombre ? | Paragruel | Lestombaile | Arboliva | Forgelina | Blizzeval // Pokémon Poissigrand, type Eau et Spectre, n° 902 du Pokédex.
{!Carmadura} À qui est cette ombre ? | Carmadura | Favianos | Flâmigator | Vrombi | Matourgeon // Pokémon Feu Guerrier, type Feu et Psy, n° 936 du Pokédex.
{!Olivini} À qui est cette ombre ? | Olivini | Miraidon | Arboliva | Frigodo | Oyacata // Pokémon Olive, type Plante et Normal, n° 928 du Pokédex.
{!Shifours} À qui est cette ombre ? | Shifours | Forgelina | Charbambin | Félicanis | Glaivodo // Pokémon Kung-fu, type Combat et Ténèbres, n° 892 du Pokédex.
{!Forgerette} À qui est cette ombre ? | Forgerette | Farigiraf | Germéclat | Miascarade | Ursaking // Pokémon Forge, type Fée et Acier, n° 957 du Pokédex.
{!Amovénus} À qui est cette ombre ? | Amovénus | Mordudor | Craparoi | Charbambin | Forgerette // Pokémon Hainamour, type Fée et Vol, n° 905 du Pokédex.
{!Frigodo} À qui est cette ombre ? | Frigodo | Crocogril | Gourmelet | Compagnol | Zapétrel // Pokémon Glaçaileron, type Dragon et Glace, n° 996 du Pokédex.
{!Épine-de-Fer} À qui est cette ombre ? | Épine-de-Fer | Chochodile | Têtampoule | Shifours | Courrousinge // Pokémon Paradoxe, type Roche et Électrik, n° 995 du Pokédex.
{!Toutombe} À qui est cette ombre ? | Toutombe | Fortusimia | Favianos | Gribouraigne | Vrombi // Pokémon Fantôchien, type Spectre, n° 971 du Pokédex.
{!Matourgeon} À qui est cette ombre ? | Matourgeon | Pêchaminus | Frigodo | Terraiste | Qwilpik // Pokémon Chat Plante, type Plante, n° 907 du Pokédex.
{!Courrousinge} À qui est cette ombre ? | Courrousinge | Toutombe | Wushours | Carmadura | Lestombaile // Pokémon Singe Furax, type Combat et Spectre, n° 979 du Pokédex.
{!Pohm} À qui est cette ombre ? | Pohm | Blizzeval | Fort-Ivoire | Délestin | Flamenroule // Pokémon Souris, type Électrik, n° 921 du Pokédex.
{!Pêchaminus} À qui est cette ombre ? | Pêchaminus | Oyacata | Miascarade | Hachécateur | Pimito // Pokémon Emprise, type Poison et Spectre, n° 1025 du Pokédex.
{!Grondogue} À qui est cette ombre ? | Grondogue | Farfurex | Gribouraigne | Pâtachiot | Toutombe // Pokémon Jeunot, type Ténèbres, n° 942 du Pokédex.
{!Wushours} À qui est cette ombre ? | Wushours | Miraidon | Famignol | Fort-Ivoire | Poussacha // Pokémon Kung-fu, type Combat, n° 891 du Pokédex.
{!Motorizard} À qui est cette ombre ? | Motorizard | Ursaking | Tapatoès | Terracool | Paragruel // Pokémon Monture, type Dragon et Normal, n° 967 du Pokédex.
{!Crocogril} À qui est cette ombre ? | Crocogril | Fortusimia | Germéclat | Sylveroy | Zarude // Pokémon Croco Feu, type Feu, n° 910 du Pokédex.
{!Gourmelet} À qui est cette ombre ? | Gourmelet | Motorizard | Terracool | Pêchaminus | Matourgeon // Pokémon Pourceau, type Normal, n° 915 du Pokédex.
{!Hachécateur} À qui est cette ombre ? | Hachécateur | Gromago | Flotte-Mèche | Favianos | Motorizard // Pokémon Hache, type Insecte et Roche, n° 900 du Pokédex.
{!Qwilpik} À qui est cette ombre ? | Qwilpik | Arboliva | Wushours | Ferdeter | Blizzeval // Pokémon Épineux, type Ténèbres et Poison, n° 904 du Pokédex.
{!Félicanis} À qui est cette ombre ? | Félicanis | Craparoi | Terracool | Balbalèze | Dofin // Pokémon Serviteur, type Poison et Combat, n° 1014 du Pokédex.
{!Terapagos} À qui est cette ombre ? | Terapagos | Pondralugon | Dofin | Épine-de-Fer | Courrousinge // Pokémon Téracristal, type Normal, n° 1024 du Pokédex.
{!Pimito} À qui est cette ombre ? | Pimito | Malvalame | Wushours | Compagnol | Canarbello // Pokémon Habanero, type Plante, n° 951 du Pokédex.
{!Compagnol} À qui est cette ombre ? | Compagnol | Flâmigator | Cerbyllin | Mordudor | Amovénus // Pokémon Couple, type Normal, n° 924 du Pokédex.
{!Tapatoès} À qui est cette ombre ? | Tapatoès | Canarbello | Cerbyllin | Poussacha | Oyacata // Pokémon Perroquet, type Normal et Vol, n° 931 du Pokédex.
{!Charbambin} À qui est cette ombre ? | Charbambin | Fragroin | Carmadura | Zarude | Coiffeton // Pokémon Enfant Feu, type Feu, n° 935 du Pokédex.
{!Poussacha} À qui est cette ombre ? | Poussacha | Farigiraf | Gromago | Shifours | Bérasca // Pokémon Chat Plante, type Plante, n° 906 du Pokédex.
{!Scalpereur} À qui est cette ombre ? | Scalpereur | Charbambin | Vrombi | Motorizard | Frigodo // Pokémon Pourfendant, type Ténèbres et Acier, n° 983 du Pokédex.
{!Miascarade} À qui est cette ombre ? | Miascarade | Pâtachiot | Tapatoès | Forgelina | Farigiraf // Pokémon Magicien, type Plante et Ténèbres, n° 908 du Pokédex.
{!Spectreval} À qui est cette ombre ? | Spectreval | Courrousinge | Frigodo | Matourgeon | Superdofin // Pokémon Cheval Vif, type Spectre, n° 897 du Pokédex.
{!Balbalèze} À qui est cette ombre ? | Balbalèze | Farigiraf | Poussacha | Zapétrel | Tapatoès // Pokémon Baleinapied, type Glace, n° 975 du Pokédex.
{!Terraiste} À qui est cette ombre ? | Terraiste | Forgerette | Lestombaile | Gourmelet | Fragroin // Pokémon Poissépine, type Poison et Sol, n° 980 du Pokédex.
{!Miraidon} À qui est cette ombre ? | Miraidon | Dofin | Qwilpik | Forgerette | Shifours // Pokémon Paradoxe, type Électrik et Dragon, n° 1008 du Pokédex.
{!Palmaval} À qui est cette ombre ? | Palmaval | Tomberro | Roue-de-Fer | Courrousinge | Spectreval // Pokémon Danseur, type Eau et Combat, n° 914 du Pokédex.
{!Ferdeter} À qui est cette ombre ? | Ferdeter | Nigirigon | Flotte-Mèche | Délestin | Pohm // Pokémon Ver de Terre, type Acier, n° 968 du Pokédex.
{!Flotte-Mèche} À qui est cette ombre ? | Flotte-Mèche | Dofin | Motorizard | Fragroin | Fortusimia // Pokémon Paradoxe, type Spectre et Fée, n° 987 du Pokédex.
{!Gribouraigne} À qui est cette ombre ? | Gribouraigne | Motorizard | Famignol | Glaivodo | Arboliva // Pokémon Souris Venin, type Poison et Normal, n° 944 du Pokédex.
{!Pondralugon} À qui est cette ombre ? | Pondralugon | Amovénus | Courrousinge | Dofin | Forgelina // Pokémon Alliage, type Acier et Dragon, n° 1018 du Pokédex.
{!Délestin} À qui est cette ombre ? | Délestin | Pohm | Balbalèze | Crocogril | Ursaking // Pokémon Décharné, type Eau et Psy, n° 976 du Pokédex.
{!Koraidon} À qui est cette ombre ? | Koraidon | Zapétrel | Palmaval | Gourmelet | Gromago // Pokémon Paradoxe, type Combat et Dragon, n° 1007 du Pokédex.
{!Coiffeton} À qui est cette ombre ? | Coiffeton | Sylveroy | Tapatoès | Germéclat | Gromago // Pokémon Caneton, type Eau, n° 912 du Pokédex.
{!Bérasca} À qui est cette ombre ? | Bérasca | Pâtachiot | Amovénus | Arboliva | Mordudor // Pokémon Rouleur, type Insecte et Psy, n° 954 du Pokédex.
{!Ogerpon} À qui est cette ombre ? | Ogerpon | Chochodile | Canarbello | Tapatoès | Fort-Ivoire // Pokémon Masque, type Plante, n° 1017 du Pokédex.
{!Têtampoule} À qui est cette ombre ? | Têtampoule | Tapatoès | Ogerpon | Charbambin | Gromago // Pokémon Électêtard, type Électrik, n° 938 du Pokédex.
{!Blizzeval} À qui est cette ombre ? | Blizzeval | Olivini | Pohmarmotte | Matourgeon | Craparoi // Pokémon Cheval Rétif, type Glace, n° 896 du Pokédex.
{!Tomberro} À qui est cette ombre ? | Tomberro | Hachécateur | Courrousinge | Ogerpon | Gourmelet // Pokémon Fantôchien, type Spectre, n° 972 du Pokédex.
{!Flâmigator} À qui est cette ombre ? | Flâmigator | Compagnol | Shifours | Canarbello | Gribouraigne // Pokémon Chanteur, type Feu et Spectre, n° 911 du Pokédex.
{!Pohmarmotte} À qui est cette ombre ? | Pohmarmotte | Dofin | Canarbello | Félicanis | Forgerette // Pokémon Pose Paume, type Électrik et Combat, n° 923 du Pokédex.
{!Pâtachiot} À qui est cette ombre ? | Pâtachiot | Matourgeon | Sylveroy | Canarbello | Qwilpik // Pokémon Chiot, type Fée, n° 926 du Pokédex.
{!Vrombi} À qui est cette ombre ? | Vrombi | Courrousinge | Germéclat | Farigiraf | Coiffeton // Pokémon Monocylindre, type Acier et Poison, n° 965 du Pokédex.
{!Dofin} À qui est cette ombre ? | Dofin | Fort-Ivoire | Arboliva | Flotte-Mèche | Poussacha // Pokémon Dauphin, type Eau, n° 963 du Pokédex.
{!Fort-Ivoire} À qui est cette ombre ? | Fort-Ivoire | Coiffeton | Flâmigator | Carmadura | Cléopsytra // Pokémon Paradoxe, type Sol et Combat, n° 984 du Pokédex.
{!Fragroin} À qui est cette ombre ? | Fragroin | Tomberro | Lestombaile | Amovénus | Flotte-Mèche // Pokémon Pourceau, type Normal, n° 916 du Pokédex.
{!Briochien} À qui est cette ombre ? | Briochien | Tomberro | Forgerette | Gribouraigne | Zapétrel // Pokémon Chien, type Fée, n° 927 du Pokédex.
{!Nigirigon} À qui est cette ombre ? | Nigirigon | Forgelina | Cléopsytra | Famignol | Gromago // Pokémon Mimétisme, type Dragon et Eau, n° 978 du Pokédex.
{!Gromago} À qui est cette ombre ? | Gromago | Cerbyllin | Dofin | Zarude | Ursaking // Pokémon Trésor Animé, type Acier et Spectre, n° 1000 du Pokédex.
{!Chochodile} À qui est cette ombre ? | Chochodile | Farigiraf | Félicanis | Courrousinge | Pâtachiot // Pokémon Croco Feu, type Feu, n° 909 du Pokédex.
{!Craparoi} À qui est cette ombre ? | Craparoi | Scalpereur | Félicanis | Ferdeter | Frigodo // Pokémon Embuscade, type Roche, n° 950 du Pokédex.
Lequel est Roc-de-Fer ? | {Roc-de-Fer} | {Chochodile} | {Forgella} | {Blizzeval} | {Amassel} // Pokémon Paradoxe, type Roche et Psy, n° 1022 du Pokédex.
Lequel est Léboulérou ? | {Léboulérou} | {Rugit-Lune} | {Ogerpon} | {Canarbello} | {Poltchageist} // Pokémon Rouleur, type Insecte, n° 953 du Pokédex.
Lequel est Ampibidou ? | {Ampibidou} | {Pondralugon} | {Carmadura} | {Mordudor} | {Regieleki} // Pokémon Élecrapaud, type Électrik, n° 939 du Pokédex.
Lequel est Virovent ? | {Virovent} | {Flâmigator} | {Courrousinge} | {Pomdorochi} | {Cryodo} // Pokémon Virevoltant, type Plante et Spectre, n° 946 du Pokédex.
Lequel est Chef-de-Fer ? | {Chef-de-Fer} | {Roue-de-Fer} | {Miascarade} | {Regieleki} | {Pâtachiot} // Pokémon Paradoxe, type Acier et Psy, n° 1023 du Pokédex.
Lequel est Feu-Perçant ? | {Feu-Perçant} | {Yuyu} | {Dinglu} | {Épine-de-Fer} | {Pêchaminus} // Pokémon Paradoxe, type Feu et Dragon, n° 1020 du Pokédex.
Lequel est Hotte-de-Fer ? | {Hotte-de-Fer} | {Gribouraigne} | {Yuyu} | {Floréclat} | {Terracruel} // Pokémon Paradoxe, type Glace et Eau, n° 991 du Pokédex.
Lequel est Têtes-de-Fer ? | {Têtes-de-Fer} | {Palmaval} | {Deusolourdo} | {Vert-de-Fer} | {Miascarade} // Pokémon Paradoxe, type Ténèbres et Vol, n° 993 du Pokédex.
Lequel est Cryodo ? | {Cryodo} | {Tapatoès} | {Terapagos} | {Spectreval} | {Lilliterelle} // Pokémon Glaçaileron, type Dragon et Glace, n° 997 du Pokédex.
Lequel est Lilliterelle ? | {Lilliterelle} | {Shifours} | {Forgerette} | {Arboliva} | {Amovénus} // Pokémon Sauterelle, type Insecte, n° 919 du Pokédex.
Lequel est Fulgulairo ? | {Fulgulairo} | {Forgelina} | {Pelage-Sablé} | {Tomberro} | {Malvalame} // Pokémon Frégate, type Électrik et Vol, n° 941 du Pokédex.
Lequel est Gambex ? | {Gambex} | {Virovent} | {Pondralugon} | {Terracruel} | {Chochodile} // Pokémon Sauterelle, type Insecte et Ténèbres, n° 920 du Pokédex.
Lequel est Vrombotor ? | {Vrombotor} | {Carmadura} | {Pêchaminus} | {Qwilpik} | {Frigodo} // Pokémon Polycylindre, type Acier et Poison, n° 966 du Pokédex.
{Grondogue} En quoi évolue Grondogue ? | Dogrino | Hotte-de-Fer | Pêchaminus | Filentrappe | Terapagos // Pokémon Parrain, type Ténèbres, n° 943 du Pokédex.
{Germéclat} En quoi évolue Germéclat ? | Floréclat | Pimito | Garde-de-Fer | Toutombe | Wushours // Pokémon Minerai, type Roche et Poison, n° 970 du Pokédex.
{Vrombi} En quoi évolue Vrombi ? | Vrombotor | Farfurex | Terracruel | Dofin | Nigirigon // Pokémon Polycylindre, type Acier et Poison, n° 966 du Pokédex.
{Pomdramour} En quoi évolue Pomdramour ? | Pomdorochi | Compagnol | Terapagos | Miascarade | Serpente-Eau // Pokémon Hydre Pomme, type Plante et Dragon, n° 1019 du Pokédex.
{Tissenboule} En quoi évolue Tissenboule ? | Filentrappe | Rugit-Lune | Terraiste | Qwilpik | Floréclat // Pokémon Piège, type Insecte, n° 918 du Pokédex.
{Terracool} En quoi évolue Terracool ? | Terracruel | Vrombotor | Pondralugon | Pohmarmotte | Fortusimia // Pokémon Champiméduse, type Sol et Plante, n° 949 du Pokédex.
{Têtampoule} En quoi évolue Têtampoule ? | Ampibidou | Vrombi | Toutombe | Crocogril | Rugit-Lune // Pokémon Élecrapaud, type Électrik, n° 939 du Pokédex.
{Mordudor} En quoi évolue Mordudor ? | Gromago | Tomberro | Pohmarmotte | Fragroin | Poussacha // Pokémon Trésor Animé, type Acier et Spectre, n° 1000 du Pokédex.
{Pohm} En quoi évolue Pohm ? | Pohmotte | Yuyu | Gigansel | Forgelina | Favianos // Pokémon Souris, type Électrik et Combat, n° 922 du Pokédex.
{Wushours} En quoi évolue Wushours ? | Shifours | Épine-de-Fer | Pohmotte | Fragroin | Scovilain // Pokémon Kung-fu, type Combat et Ténèbres, n° 892 du Pokédex.
{Poussacha} En quoi évolue Poussacha ? | Matourgeon | Poltchageist | Charbambin | Filentrappe | Arboliva // Pokémon Chat Plante, type Plante, n° 907 du Pokédex.
{Selutin} En quoi évolue Selutin ? | Amassel | Fongus-Furie | Cléopsytra | Gromago | Terraiste // Pokémon Halite, type Roche, n° 933 du Pokédex.
{Olivini} En quoi évolue Olivini ? | Olivado | Zapétrel | Poussacha | Toutombe | Zarude // Pokémon Olive, type Plante et Normal, n° 929 du Pokédex.
{Olivado} En quoi évolue Olivado ? | Arboliva | Terapagos | Gigansel | Gromago | Têtampoule // Pokémon Olive, type Plante et Normal, n° 930 du Pokédex.
{Compagnol} En quoi évolue Compagnol ? | Famignol | Flâmigator | Miascarade | Triopikeau | Pimito // Pokémon Famille, type Normal, n° 925 du Pokédex.
{Cryodo} En quoi évolue Cryodo ? | Glaivodo | Regidrago | Têtampoule | Félicanis | Chochodile // Pokémon Dragon Glace, type Dragon et Glace, n° 998 du Pokédex.
{Pimito} En quoi évolue Pimito ? | Scovilain | Filentrappe | Hotte-de-Fer | Flamenroule | Chochodile // Pokémon Habanero, type Plante et Feu, n° 952 du Pokédex.
{Piétacé} En quoi évolue Piétacé ? | Balbalèze | Tomberro | Olivini | Motorizard | Hachécateur // Pokémon Baleinapied, type Glace, n° 975 du Pokédex.
{Gribouraigne} En quoi évolue Gribouraigne ? | Tag-Tag | Garde-de-Fer | Charbambin | Pelage-Sablé | Chef-de-Fer // Pokémon Singe Venin, type Poison et Normal, n° 945 du Pokédex.
{Forgella} En quoi évolue Forgella ? | Forgelina | Compagnol | Wushours | Triopikeau | Arboliva // Pokémon Marteau, type Fée et Acier, n° 959 du Pokédex.
{Amassel} En quoi évolue Amassel ? | Gigansel | Mite-de-Fer | Garde-de-Fer | Flâmigator | Roue-de-Fer // Pokémon Halite, type Roche, n° 934 du Pokédex.
{Matourgeon} En quoi évolue Matourgeon ? | Miascarade | Tapatoès | Ferdeter | Wushours | Crocogril // Pokémon Magicien, type Plante et Ténèbres, n° 908 du Pokédex.
{Forgerette} En quoi évolue Forgerette ? | Forgella | Flotillon | Germéclat | Olivado | Matourgeon // Pokémon Marteau, type Fée et Acier, n° 958 du Pokédex.
{Lilliterelle} En quoi évolue Lilliterelle ? | Gambex | Famignol | Pomdorochi | Paume-de-Fer | Fragroin // Pokémon Sauterelle, type Insecte et Ténèbres, n° 920 du Pokédex.
{Virovent} En quoi évolue Virovent ? | Virevorreur | Pohmarmotte | Pondralugon | Garde-de-Fer | Cerbyllin // Pokémon Virevoltant, type Plante et Spectre, n° 947 du Pokédex.
{Gourmelet} En quoi évolue Gourmelet ? | Fragroin | Pâtachiot | Regidrago | Forgerette | Têtampoule // Pokémon Pourceau, type Normal, n° 916 du Pokédex.
{Léboulérou} En quoi évolue Léboulérou ? | Bérasca | Famignol | Chef-de-Fer | Mordudor | Courrousinge // Pokémon Rouleur, type Insecte et Psy, n° 954 du Pokédex.
{Crocogril} En quoi évolue Crocogril ? | Flâmigator | Palmaval | Pomdorochi | Nigirigon | Dogrino // Pokémon Chanteur, type Feu et Spectre, n° 911 du Pokédex.
{Canarbello} En quoi évolue Canarbello ? | Palmaval | Épine-de-Fer | Tapatoès | Carmadura | Craparoi // Pokémon Danseur, type Eau et Combat, n° 914 du Pokédex.
{Coiffeton} En quoi évolue Coiffeton ? | Canarbello | Fortusimia | Fort-Ivoire | Koraidon | Vrombi // Pokémon Leçon, type Eau, n° 913 du Pokédex.
== a20 3
{!Regieleki} À qui est cette ombre ? | Regieleki | Ampibidou | Pohmotte | Paume-de-Fer | Pohm // Pokémon Électron, type Électrik, n° 894 du Pokédex.
{!Regidrago} À qui est cette ombre ? | Regidrago | Motorizard | Feu-Perçant | Koraidon | Miraidon // Pokémon Boule Dragon, type Dragon, n° 895 du Pokédex.
{!Filentrappe} À qui est cette ombre ? | Filentrappe | Tissenboule | Léboulérou | Rampe-Ailes | Gambex // Pokémon Piège, type Insecte, n° 918 du Pokédex.
{!Lilliterelle} À qui est cette ombre ? | Lilliterelle | Gambex | Bérasca | Léboulérou | Rampe-Ailes // Pokémon Sauterelle, type Insecte, n° 919 du Pokédex.
{!Gambex} À qui est cette ombre ? | Gambex | Lilliterelle | Scalpereur | Rugit-Lune | Lestombaile // Pokémon Sauterelle, type Insecte et Ténèbres, n° 920 du Pokédex.
{!Pohmotte} À qui est cette ombre ? | Pohmotte | Pohmarmotte | Farfurex | Regieleki | Félicanis // Pokémon Souris, type Électrik et Combat, n° 922 du Pokédex.
{!Olivado} À qui est cette ombre ? | Olivado | Arboliva | Poussacha | Tapatoès | Cerbyllin // Pokémon Olive, type Plante et Normal, n° 929 du Pokédex.
{!Selutin} À qui est cette ombre ? | Selutin | Gigansel | Épine-de-Fer | Roc-de-Fer | Germéclat // Pokémon Halite, type Roche, n° 932 du Pokédex.
{!Amassel} À qui est cette ombre ? | Amassel | Gigansel | Épine-de-Fer | Floréclat | Selutin // Pokémon Halite, type Roche, n° 933 du Pokédex.
{!Gigansel} À qui est cette ombre ? | Gigansel | Amassel | Hachécateur | Floréclat | Selutin // Pokémon Halite, type Roche, n° 934 du Pokédex.
{!Ampibidou} À qui est cette ombre ? | Ampibidou | Têtampoule | Fulgulairo | Ire-Foudre | Paume-de-Fer // Pokémon Élecrapaud, type Électrik, n° 939 du Pokédex.
{!Fulgulairo} À qui est cette ombre ? | Fulgulairo | Zapétrel | Têtampoule | Ampibidou | Pelage-Sablé // Pokémon Frégate, type Électrik et Vol, n° 941 du Pokédex.
{!Dogrino} À qui est cette ombre ? | Dogrino | Grondogue | Gambex | Têtes-de-Fer | Yuyu // Pokémon Parrain, type Ténèbres, n° 943 du Pokédex.
{!Tag-Tag} À qui est cette ombre ? | Tag-Tag | Gribouraigne | Vrombotor | Terraiste | Motorizard // Pokémon Singe Venin, type Poison et Normal, n° 945 du Pokédex.
{!Virovent} À qui est cette ombre ? | Virovent | Virevorreur | Pimito | Olivado | Paragruel // Pokémon Virevoltant, type Plante et Spectre, n° 946 du Pokédex.
{!Virevorreur} À qui est cette ombre ? | Virevorreur | Virovent | Malvalame | Pomdramour | Paragruel // Pokémon Virevoltant, type Plante et Spectre, n° 947 du Pokédex.
{!Terracruel} À qui est cette ombre ? | Terracruel | Terracool | Poussacha | Olivini | Zarude // Pokémon Champiméduse, type Sol et Plante, n° 949 du Pokédex.
{!Scovilain} À qui est cette ombre ? | Scovilain | Pimito | Théffroyable | Poussacha | Charbambin // Pokémon Habanero, type Plante et Feu, n° 952 du Pokédex.
{!Léboulérou} À qui est cette ombre ? | Léboulérou | Bérasca | Rampe-Ailes | Hachécateur | Gambex // Pokémon Rouleur, type Insecte, n° 953 du Pokédex.
{!Flotillon} À qui est cette ombre ? | Flotillon | Cléopsytra | Cerbyllin | Bérasca | Sylveroy // Pokémon Froufrou, type Psy, n° 955 du Pokédex.
{!Forgella} À qui est cette ombre ? | Forgella | Forgerette | Scalpereur | Favianos | Flotte-Mèche // Pokémon Marteau, type Fée et Acier, n° 958 du Pokédex.
{!Taupikeau} À qui est cette ombre ? | Taupikeau | Triopikeau | Paragruel | Dofin | Serpente-Eau // Pokémon Congre, type Eau, n° 960 du Pokédex.
{!Triopikeau} À qui est cette ombre ? | Triopikeau | Taupikeau | Canarbello | Superdofin | Paragruel // Pokémon Congre, type Eau, n° 961 du Pokédex.
{!Vrombotor} À qui est cette ombre ? | Vrombotor | Vrombi | Mite-de-Fer | Terraiste | Farfurex // Pokémon Polycylindre, type Acier et Poison, n° 966 du Pokédex.
{!Floréclat} À qui est cette ombre ? | Floréclat | Germéclat | Vrombotor | Gribouraigne | Amassel // Pokémon Minerai, type Roche et Poison, n° 970 du Pokédex.
{!Piétacé} À qui est cette ombre ? | Piétacé | Balbalèze | Glaivodo | Blizzeval | Hotte-de-Fer // Pokémon Baleinapied, type Glace, n° 974 du Pokédex.
{!Deusolourdo} À qui est cette ombre ? | Deusolourdo | Arboliva | Tag-Tag | Famignol | Cerbyllin // Pokémon Serpent, type Normal, n° 982 du Pokédex.
{!Hurle-Queue} À qui est cette ombre ? | Hurle-Queue | Chef-de-Fer | Favianos | Roc-de-Fer | Vert-de-Fer // Pokémon Paradoxe, type Fée et Psy, n° 985 du Pokédex.
{!Fongus-Furie} À qui est cette ombre ? | Fongus-Furie | Poussacha | Grondogue | Yuyu | Arboliva // Pokémon Paradoxe, type Plante et Ténèbres, n° 986 du Pokédex.
{!Rampe-Ailes} À qui est cette ombre ? | Rampe-Ailes | Courrousinge | Flamenroule | Koraidon | Hachécateur // Pokémon Paradoxe, type Insecte et Combat, n° 988 du Pokédex.
{!Pelage-Sablé} À qui est cette ombre ? | Pelage-Sablé | Paume-de-Fer | Regieleki | Pohmotte | Ursaking // Pokémon Paradoxe, type Électrik et Sol, n° 989 du Pokédex.
{!Hotte-de-Fer} À qui est cette ombre ? | Hotte-de-Fer | Frigodo | Balbalèze | Triopikeau | Blizzeval // Pokémon Paradoxe, type Glace et Eau, n° 991 du Pokédex.
{!Paume-de-Fer} À qui est cette ombre ? | Paume-de-Fer | Fort-Ivoire | Têtampoule | Zapétrel | Courrousinge // Pokémon Paradoxe, type Combat et Électrik, n° 992 du Pokédex.
{!Têtes-de-Fer} À qui est cette ombre ? | Têtes-de-Fer | Fulgulairo | Scalpereur | Zapétrel | Baojian // Pokémon Paradoxe, type Ténèbres et Vol, n° 993 du Pokédex.
{!Mite-de-Fer} À qui est cette ombre ? | Mite-de-Fer | Qwilpik | Fortusimia | Terraiste | Vrombotor // Pokémon Paradoxe, type Feu et Poison, n° 994 du Pokédex.
{!Cryodo} À qui est cette ombre ? | Cryodo | Glaivodo | Rugit-Lune | Regidrago | Miraidon // Pokémon Glaçaileron, type Dragon et Glace, n° 997 du Pokédex.
{!Chongjian} À qui est cette ombre ? | Chongjian | Shifours | Zarude | Scalpereur | Poltchageist // Pokémon Fléau, type Ténèbres et Plante, n° 1001 du Pokédex.
{!Baojian} À qui est cette ombre ? | Baojian | Fongus-Furie | Têtes-de-Fer | Glaivodo | Piétacé // Pokémon Fléau, type Ténèbres et Glace, n° 1002 du Pokédex.
{!Dinglu} À qui est cette ombre ? | Dinglu | Chongjian | Fongus-Furie | Yuyu | Scalpereur // Pokémon Fléau, type Ténèbres et Sol, n° 1003 du Pokédex.
{!Yuyu} À qui est cette ombre ? | Yuyu | Carmadura | Crocogril | Qwilpik | Shifours // Pokémon Fléau, type Ténèbres et Feu, n° 1004 du Pokédex.
{!Rugit-Lune} À qui est cette ombre ? | Rugit-Lune | Cryodo | Pondralugon | Lestombaile | Koraidon // Pokémon Paradoxe, type Dragon et Ténèbres, n° 1005 du Pokédex.
{!Garde-de-Fer} À qui est cette ombre ? | Garde-de-Fer | Palmaval | Paume-de-Fer | Félicanis | Hurle-Queue // Pokémon Paradoxe, type Fée et Combat, n° 1006 du Pokédex.
{!Serpente-Eau} À qui est cette ombre ? | Serpente-Eau | Motorizard | Palmaval | Nigirigon | Frigodo // Pokémon Paradoxe, type Eau et Dragon, n° 1009 du Pokédex.
{!Vert-de-Fer} À qui est cette ombre ? | Vert-de-Fer | Virovent | Délestin | Poltchageist | Zarude // Pokémon Paradoxe, type Plante et Psy, n° 1010 du Pokédex.
{!Pomdramour} À qui est cette ombre ? | Pomdramour | Pomdorochi | Sylveroy | Terracruel | Ire-Foudre // Pokémon Sirop Pomme, type Plante et Dragon, n° 1011 du Pokédex.
{!Poltchageist} À qui est cette ombre ? | Poltchageist | Théffroyable | Ogerpon | Gromago | Virovent // Pokémon Matcha, type Plante et Spectre, n° 1012 du Pokédex.
{!Théffroyable} À qui est cette ombre ? | Théffroyable | Poltchageist | Pomdorochi | Scovilain | Ogerpon // Pokémon Matcha, type Plante et Spectre, n° 1013 du Pokédex.
{!Pomdorochi} À qui est cette ombre ? | Pomdorochi | Pomdramour | Sylveroy | Ogerpon | Serpente-Eau // Pokémon Hydre Pomme, type Plante et Dragon, n° 1019 du Pokédex.
{!Feu-Perçant} À qui est cette ombre ? | Feu-Perçant | Pomdorochi | Motorizard | Charbambin | Carmadura // Pokémon Paradoxe, type Feu et Dragon, n° 1020 du Pokédex.
{!Ire-Foudre} À qui est cette ombre ? | Ire-Foudre | Regieleki | Ampibidou | Feu-Perçant | Miraidon // Pokémon Paradoxe, type Électrik et Dragon, n° 1021 du Pokédex.
{!Roc-de-Fer} À qui est cette ombre ? | Roc-de-Fer | Floréclat | Carmadura | Hachécateur | Délestin // Pokémon Paradoxe, type Roche et Psy, n° 1022 du Pokédex.
{!Chef-de-Fer} À qui est cette ombre ? | Chef-de-Fer | Roue-de-Fer | Farigiraf | Pondralugon | Cléopsytra // Pokémon Paradoxe, type Acier et Psy, n° 1023 du Pokédex.
{+Wushours@48,48} À qui est ce détail ? | Wushours | Shifours | Pohmotte | Palmaval | Courrousinge // Pokémon Kung-fu, type Combat, n° 891 du Pokédex.
{+Shifours@44,46} À qui est ce détail ? | Shifours | Wushours | Zarude | Pohmarmotte | Scalpereur // Pokémon Kung-fu, type Combat et Ténèbres, n° 892 du Pokédex.
{+Zarude@56,50} À qui est ce détail ? | Zarude | Arboliva | Pomdorochi | Théffroyable | Grondogue // Pokémon Vilain Singe, type Ténèbres et Plante, n° 893 du Pokédex.
{+Regidrago@41,64} À qui est ce détail ? | Regidrago | Rugit-Lune | Pomdorochi | Glaivodo | Serpente-Eau // Pokémon Boule Dragon, type Dragon, n° 895 du Pokédex.
{+Blizzeval@46,58} À qui est ce détail ? | Blizzeval | Baojian | Frigodo | Balbalèze | Piétacé // Pokémon Cheval Rétif, type Glace, n° 896 du Pokédex.
{+Spectreval@42,51} À qui est ce détail ? | Spectreval | Mordudor | Toutombe | Poltchageist | Tomberro // Pokémon Cheval Vif, type Spectre, n° 897 du Pokédex.
{+Sylveroy@50,56} À qui est ce détail ? | Sylveroy | Cléopsytra | Scovilain | Olivini | Virevorreur // Pokémon Roi, type Psy et Plante, n° 898 du Pokédex.
{+Cerbyllin@42,69} À qui est ce détail ? | Cerbyllin | Gribouraigne | Terapagos | Famignol | Sylveroy // Pokémon Maxi Corne, type Normal et Psy, n° 899 du Pokédex.
{+Hachécateur@46,50} À qui est ce détail ? | Hachécateur | Roc-de-Fer | Lilliterelle | Rampe-Ailes | Floréclat // Pokémon Hache, type Insecte et Roche, n° 900 du Pokédex.
{+Ursaking@49,56} À qui est ce détail ? | Ursaking | Deusolourdo | Pelage-Sablé | Famignol | Arboliva // Pokémon Tourbe, type Sol et Normal, n° 901 du Pokédex.
{+Paragruel@30,50} À qui est ce détail ? | Paragruel | Palmaval | Théffroyable | Flotte-Mèche | Pêchaminus // Pokémon Poissigrand, type Eau et Spectre, n° 902 du Pokédex.
{+Qwilpik@52,53} À qui est ce détail ? | Qwilpik | Farfurex | Zarude | Floréclat | Mite-de-Fer // Pokémon Épineux, type Ténèbres et Poison, n° 904 du Pokédex.
{+Amovénus@42,70} À qui est ce détail ? | Amovénus | Flamenroule | Pâtachiot | Forgella | Forgelina // Pokémon Hainamour, type Fée et Vol, n° 905 du Pokédex.
{+Poussacha@44,34} À qui est ce détail ? | Poussacha | Miascarade | Scovilain | Vert-de-Fer | Terracruel // Pokémon Chat Plante, type Plante, n° 906 du Pokédex.
{+Matourgeon@50,36} À qui est ce détail ? | Matourgeon | Poussacha | Pomdramour | Ogerpon | Virevorreur // Pokémon Chat Plante, type Plante, n° 907 du Pokédex.
{+Miascarade@36,52} À qui est ce détail ? | Miascarade | Poussacha | Baojian | Pomdorochi | Olivini // Pokémon Magicien, type Plante et Ténèbres, n° 908 du Pokédex.
{+Chochodile@36,74} À qui est ce détail ? | Chochodile | Flâmigator | Yuyu | Malvalame | Scovilain // Pokémon Croco Feu, type Feu, n° 909 du Pokédex.
{+Crocogril@38,53} À qui est ce détail ? | Crocogril | Flâmigator | Charbambin | Malvalame | Scovilain // Pokémon Croco Feu, type Feu, n° 910 du Pokédex.
{+Flâmigator@29,52} À qui est ce détail ? | Flâmigator | Chochodile | Scovilain | Courrousinge | Spectreval // Pokémon Chanteur, type Feu et Spectre, n° 911 du Pokédex.
{+Coiffeton@58,52} À qui est ce détail ? | Coiffeton | Palmaval | Oyacata | Délestin | Serpente-Eau // Pokémon Caneton, type Eau, n° 912 du Pokédex.
{+Canarbello@48,35} À qui est ce détail ? | Canarbello | Palmaval | Paragruel | Hotte-de-Fer | Dofin // Pokémon Leçon, type Eau, n° 913 du Pokédex.
{+Gourmelet@34,56} À qui est ce détail ? | Gourmelet | Fragroin | Tag-Tag | Motorizard | Arboliva // Pokémon Pourceau, type Normal, n° 915 du Pokédex.
{+Fragroin@68,23} À qui est ce détail ? | Fragroin | Gourmelet | Famignol | Olivini | Gribouraigne // Pokémon Pourceau, type Normal, n° 916 du Pokédex.
{+Tissenboule@44,63} À qui est ce détail ? | Tissenboule | Filentrappe | Lilliterelle | Hachécateur | Bérasca // Pokémon Boule de Fil, type Insecte, n° 917 du Pokédex.
{+Filentrappe@30,56} À qui est ce détail ? | Filentrappe | Tissenboule | Hachécateur | Lilliterelle | Léboulérou // Pokémon Piège, type Insecte, n° 918 du Pokédex.
{+Lilliterelle@54,54} À qui est ce détail ? | Lilliterelle | Gambex | Hachécateur | Filentrappe | Bérasca // Pokémon Sauterelle, type Insecte, n° 919 du Pokédex.
{+Gambex@56,38} À qui est ce détail ? | Gambex | Lilliterelle | Filentrappe | Yuyu | Rugit-Lune // Pokémon Sauterelle, type Insecte et Ténèbres, n° 920 du Pokédex.
{+Pohm@72,42} À qui est ce détail ? | Pohm | Pohmotte | Paume-de-Fer | Miraidon | Zapétrel // Pokémon Souris, type Électrik, n° 921 du Pokédex.
{+Pohmotte@36,64} À qui est ce détail ? | Pohmotte | Pohm | Flamenroule | Rampe-Ailes | Garde-de-Fer // Pokémon Souris, type Électrik et Combat, n° 922 du Pokédex.
{+Pohmarmotte@54,44} À qui est ce détail ? | Pohmarmotte | Pohmotte | Félicanis | Épine-de-Fer | Paume-de-Fer // Pokémon Pose Paume, type Électrik et Combat, n° 923 du Pokédex.
{+Compagnol@47,49} À qui est ce détail ? | Compagnol | Famignol | Motorizard | Deusolourdo | Terapagos // Pokémon Couple, type Normal, n° 924 du Pokédex.
{+Famignol@39,56} À qui est ce détail ? | Famignol | Compagnol | Arboliva | Deusolourdo | Fragroin // Pokémon Famille, type Normal, n° 925 du Pokédex.
{+Pâtachiot@32,38} À qui est ce détail ? | Pâtachiot | Briochien | Amovénus | Favianos | Hurle-Queue // Pokémon Chiot, type Fée, n° 926 du Pokédex.
{+Briochien@24,36} À qui est ce détail ? | Briochien | Pâtachiot | Forgella | Garde-de-Fer | Amovénus // Pokémon Chien, type Fée, n° 927 du Pokédex.
{+Olivini@54,42} À qui est ce détail ? | Olivini | Olivado | Virovent | Pomdorochi | Farigiraf // Pokémon Olive, type Plante et Normal, n° 928 du Pokédex.
{+Olivado@52,40} À qui est ce détail ? | Olivado | Olivini | Terapagos | Sylveroy | Matourgeon // Pokémon Olive, type Plante et Normal, n° 929 du Pokédex.
{+Tapatoès@58,67} À qui est ce détail ? | Tapatoès | Fragroin | Zapétrel | Famignol | Arboliva // Pokémon Perroquet, type Normal et Vol, n° 931 du Pokédex.
{+Selutin@32,64} À qui est ce détail ? | Selutin | Amassel | Roc-de-Fer | Floréclat | Craparoi // Pokémon Halite, type Roche, n° 932 du Pokédex.
{+Amassel@71,50} À qui est ce détail ? | Amassel | Selutin | Hachécateur | Roc-de-Fer | Craparoi // Pokémon Halite, type Roche, n° 933 du Pokédex.
{+Gigansel@48,60} À qui est ce détail ? | Gigansel | Amassel | Roc-de-Fer | Hachécateur | Germéclat // Pokémon Halite, type Roche, n° 934 du Pokédex.
{+Charbambin@48,56} À qui est ce détail ? | Charbambin | Carmadura | Flâmigator | Chochodile | Crocogril // Pokémon Enfant Feu, type Feu, n° 935 du Pokédex.
{+Carmadura@60,39} À qui est ce détail ? | Carmadura | Charbambin | Feu-Perçant | Cléopsytra | Crocogril // Pokémon Feu Guerrier, type Feu et Psy, n° 936 du Pokédex.
{+Têtampoule@49,44} À qui est ce détail ? | Têtampoule | Ampibidou | Paume-de-Fer | Regieleki | Miraidon // Pokémon Électêtard, type Électrik, n° 938 du Pokédex.
{+Ampibidou@49,32} À qui est ce détail ? | Ampibidou | Têtampoule | Pohm | Fulgulairo | Épine-de-Fer // Pokémon Élecrapaud, type Électrik, n° 939 du Pokédex.
{+Zapétrel@38,36} À qui est ce détail ? | Zapétrel | Fulgulairo | Miraidon | Pohmarmotte | Ire-Foudre // Pokémon Océanite, type Électrik et Vol, n° 940 du Pokédex.
{+Grondogue@34,48} À qui est ce détail ? | Grondogue | Dogrino | Dinglu | Scalpereur | Fongus-Furie // Pokémon Jeunot, type Ténèbres, n° 942 du Pokédex.
{+Dogrino@33,32} À qui est ce détail ? | Dogrino | Grondogue | Dinglu | Chongjian | Scalpereur // Pokémon Parrain, type Ténèbres, n° 943 du Pokédex.
{+Gribouraigne@62,54} À qui est ce détail ? | Gribouraigne | Tag-Tag | Fortusimia | Qwilpik | Olivini // Pokémon Souris Venin, type Poison et Normal, n° 944 du Pokédex.
{+Tag-Tag@44,50} À qui est ce détail ? | Tag-Tag | Gribouraigne | Motorizard | Félicanis | Fortusimia // Pokémon Singe Venin, type Poison et Normal, n° 945 du Pokédex.
{+Virevorreur@28,52} À qui est ce détail ? | Virevorreur | Virovent | Courrousinge | Pomdramour | Flâmigator // Pokémon Virevoltant, type Plante et Spectre, n° 947 du Pokédex.
{+Terracool@62,36} À qui est ce détail ? | Terracool | Terracruel | Dinglu | Miascarade | Sylveroy // Pokémon Champiméduse, type Sol et Plante, n° 948 du Pokédex.
{+Terracruel@51,34} À qui est ce détail ? | Terracruel | Terracool | Zarude | Terraiste | Pomdramour // Pokémon Champiméduse, type Sol et Plante, n° 949 du Pokédex.
{+Craparoi@47,50} À qui est ce détail ? | Craparoi | Amassel | Gigansel | Hachécateur | Épine-de-Fer // Pokémon Embuscade, type Roche, n° 950 du Pokédex.
{+Pimito@54,56} À qui est ce détail ? | Pimito | Scovilain | Miascarade | Chongjian | Vert-de-Fer // Pokémon Habanero, type Plante, n° 951 du Pokédex.
{+Scovilain@50,58} À qui est ce détail ? | Scovilain | Pimito | Charbambin | Sylveroy | Fongus-Furie // Pokémon Habanero, type Plante et Feu, n° 952 du Pokédex.
{+Léboulérou@62,62} À qui est ce détail ? | Léboulérou | Bérasca | Filentrappe | Gambex | Lilliterelle // Pokémon Rouleur, type Insecte, n° 953 du Pokédex.
{+Bérasca@48,46} À qui est ce détail ? | Bérasca | Léboulérou | Lilliterelle | Cléopsytra | Roc-de-Fer // Pokémon Rouleur, type Insecte et Psy, n° 954 du Pokédex.
{+Flotillon@62,45} À qui est ce détail ? | Flotillon | Cléopsytra | Fortusimia | Cerbyllin | Sylveroy // Pokémon Froufrou, type Psy, n° 955 du Pokédex.
{+Cléopsytra@71,54} À qui est ce détail ? | Cléopsytra | Flotillon | Fortusimia | Vert-de-Fer | Cerbyllin // Pokémon Autruche, type Psy, n° 956 du Pokédex.
{+Forgerette@42,64} À qui est ce détail ? | Forgerette | Forgelina | Amovénus | Ferdeter | Vrombi // Pokémon Forge, type Fée et Acier, n° 957 du Pokédex.
{+Forgella@70,56} À qui est ce détail ? | Forgella | Forgerette | Vrombotor | Vrombi | Favianos // Pokémon Marteau, type Fée et Acier, n° 958 du Pokédex.
{+Forgelina@26,74} À qui est ce détail ? | Forgelina | Forgella | Garde-de-Fer | Favianos | Gromago // Pokémon Marteau, type Fée et Acier, n° 959 du Pokédex.
{+Triopikeau@48,72} À qui est ce détail ? | Triopikeau | Taupikeau | Serpente-Eau | Coiffeton | Nigirigon // Pokémon Congre, type Eau, n° 961 du Pokédex.
{+Lestombaile@38,58} À qui est ce détail ? | Lestombaile | Dogrino | Fongus-Furie | Amovénus | Scalpereur // Pokémon Délesteur, type Vol et Ténèbres, n° 962 du Pokédex.
{+Dofin@35,52} À qui est ce détail ? | Dofin | Superdofin | Canarbello | Palmaval | Oyacata // Pokémon Dauphin, type Eau, n° 963 du Pokédex.
{+Superdofin@35,52} À qui est ce détail ? | Superdofin | Dofin | Oyacata | Canarbello | Taupikeau // Pokémon Dauphin/Super Héros, type Eau, n° 964 du Pokédex.
{+Vrombi@52,52} À qui est ce détail ? | Vrombi | Vrombotor | Forgella | Favianos | Ferdeter // Pokémon Monocylindre, type Acier et Poison, n° 965 du Pokédex.
{+Vrombotor@33,64} À qui est ce détail ? | Vrombotor | Vrombi | Forgelina | Scalpereur | Gribouraigne // Pokémon Polycylindre, type Acier et Poison, n° 966 du Pokédex.
{+Motorizard@51,55} À qui est ce détail ? | Motorizard | Famignol | Tapatoès | Frigodo | Koraidon // Pokémon Monture, type Dragon et Normal, n° 967 du Pokédex.
{+Ferdeter@38,44} À qui est ce détail ? | Ferdeter | Forgelina | Gromago | Scalpereur | Forgella // Pokémon Ver de Terre, type Acier, n° 968 du Pokédex.
{+Floréclat@22,60} À qui est ce détail ? | Floréclat | Germéclat | Hachécateur | Félicanis | Mite-de-Fer // Pokémon Minerai, type Roche et Poison, n° 970 du Pokédex.
{+Toutombe@63,70} À qui est ce détail ? | Toutombe | Tomberro | Flotte-Mèche | Virevorreur | Paragruel // Pokémon Fantôchien, type Spectre, n° 971 du Pokédex.
{+Tomberro@68,64} À qui est ce détail ? | Tomberro | Toutombe | Malvalame | Courrousinge | Mordudor // Pokémon Fantôchien, type Spectre, n° 972 du Pokédex.
{+Piétacé@40,54} À qui est ce détail ? | Piétacé | Balbalèze | Blizzeval | Hotte-de-Fer | Frigodo // Pokémon Baleinapied, type Glace, n° 974 du Pokédex.
{+Balbalèze@40,42} À qui est ce détail ? | Balbalèze | Piétacé | Hotte-de-Fer | Blizzeval | Glaivodo // Pokémon Baleinapied, type Glace, n° 975 du Pokédex.
{+Délestin@42,54} À qui est ce détail ? | Délestin | Bérasca | Carmadura | Sylveroy | Flotillon // Pokémon Décharné, type Eau et Psy, n° 976 du Pokédex.
{+Oyacata@37,56} À qui est ce détail ? | Oyacata | Palmaval | Dofin | Superdofin | Taupikeau // Pokémon Grand Silure, type Eau, n° 977 du Pokédex.
{+Nigirigon@55,62} À qui est ce détail ? | Nigirigon | Serpente-Eau | Cryodo | Regidrago | Rugit-Lune // Pokémon Mimétisme, type Dragon et Eau, n° 978 du Pokédex.
{+Courrousinge@46,61} À qui est ce détail ? | Courrousinge | Malvalame | Tomberro | Toutombe | Fort-Ivoire // Pokémon Singe Furax, type Combat et Spectre, n° 979 du Pokédex.
{+Terraiste@70,52} À qui est ce détail ? | Terraiste | Fortusimia | Ursaking | Roue-de-Fer | Qwilpik // Pokémon Poissépine, type Poison et Sol, n° 980 du Pokédex.
{+Deusolourdo@52,54} À qui est ce détail ? | Deusolourdo | Fragroin | Farigiraf | Ursaking | Olivini // Pokémon Serpent, type Normal, n° 982 du Pokédex.
{+Scalpereur@57,62} À qui est ce détail ? | Scalpereur | Rugit-Lune | Gambex | Yuyu | Pondralugon // Pokémon Pourfendant, type Ténèbres et Acier, n° 983 du Pokédex.
{+Fort-Ivoire@34,52} À qui est ce détail ? | Fort-Ivoire | Ursaking | Paume-de-Fer | Farfurex | Pohmotte // Pokémon Paradoxe, type Sol et Combat, n° 984 du Pokédex.
{+Hurle-Queue@56,54} À qui est ce détail ? | Hurle-Queue | Roc-de-Fer | Forgelina | Garde-de-Fer | Vert-de-Fer // Pokémon Paradoxe, type Fée et Psy, n° 985 du Pokédex.
{+Fongus-Furie@66,64} À qui est ce détail ? | Fongus-Furie | Terracool | Gambex | Pomdorochi | Poltchageist // Pokémon Paradoxe, type Plante et Ténèbres, n° 986 du Pokédex.
{+Flotte-Mèche@30,56} À qui est ce détail ? | Flotte-Mèche | Amovénus | Garde-de-Fer | Hurle-Queue | Théffroyable // Pokémon Paradoxe, type Spectre et Fée, n° 987 du Pokédex.
{+Rampe-Ailes@46,57} À qui est ce détail ? | Rampe-Ailes | Pohmotte | Tissenboule | Lilliterelle | Pohmarmotte // Pokémon Paradoxe, type Insecte et Combat, n° 988 du Pokédex.
{+Pelage-Sablé@50,41} À qui est ce détail ? | Pelage-Sablé | Pohmotte | Terracool | Terraiste | Zapétrel // Pokémon Paradoxe, type Électrik et Sol, n° 989 du Pokédex.
{+Roue-de-Fer@62,66} À qui est ce détail ? | Roue-de-Fer | Scalpereur | Pelage-Sablé | Ursaking | Terraiste // Pokémon Paradoxe, type Sol et Acier, n° 990 du Pokédex.
{+Hotte-de-Fer@52,53} À qui est ce détail ? | Hotte-de-Fer | Taupikeau | Délestin | Serpente-Eau | Glaivodo // Pokémon Paradoxe, type Glace et Eau, n° 991 du Pokédex.
{+Paume-de-Fer@48,48} À qui est ce détail ? | Paume-de-Fer | Miraidon | Koraidon | Regieleki | Zapétrel // Pokémon Paradoxe, type Combat et Électrik, n° 992 du Pokédex.
{+Têtes-de-Fer@53,62} À qui est ce détail ? | Têtes-de-Fer | Miascarade | Lestombaile | Zapétrel | Grondogue // Pokémon Paradoxe, type Ténèbres et Vol, n° 993 du Pokédex.
{+Mite-de-Fer@40,60} À qui est ce détail ? | Mite-de-Fer | Germéclat | Floréclat | Flâmigator | Pêchaminus // Pokémon Paradoxe, type Feu et Poison, n° 994 du Pokédex.
{+Épine-de-Fer@45,36} À qui est ce détail ? | Épine-de-Fer | Pelage-Sablé | Ampibidou | Regieleki | Germéclat // Pokémon Paradoxe, type Roche et Électrik, n° 995 du Pokédex.
{+Frigodo@40,63} À qui est ce détail ? | Frigodo | Glaivodo | Pondralugon | Ire-Foudre | Serpente-Eau // Pokémon Glaçaileron, type Dragon et Glace, n° 996 du Pokédex.
{+Cryodo@45,74} À qui est ce détail ? | Cryodo | Frigodo | Pondralugon | Pomdramour | Rugit-Lune // Pokémon Glaçaileron, type Dragon et Glace, n° 997 du Pokédex.
{+Glaivodo@54,65} À qui est ce détail ? | Glaivodo | Cryodo | Regidrago | Rugit-Lune | Pomdorochi // Pokémon Dragon Glace, type Dragon et Glace, n° 998 du Pokédex.
{+Mordudor@54,55} À qui est ce détail ? | Mordudor | Gromago | Virovent | Théffroyable | Paragruel // Pokémon Coffrotrésor/Chassotrésor, type Spectre, n° 999 du Pokédex.
{+Chongjian@64,56} À qui est ce détail ? | Chongjian | Terracool | Qwilpik | Miascarade | Gambex // Pokémon Fléau, type Ténèbres et Plante, n° 1001 du Pokédex.
{+Baojian@70,54} À qui est ce détail ? | Baojian | Zarude | Dogrino | Rugit-Lune | Grondogue // Pokémon Fléau, type Ténèbres et Glace, n° 1002 du Pokédex.
{+Dinglu@74,36} À qui est ce détail ? | Dinglu | Roue-de-Fer | Pelage-Sablé | Terracool | Têtes-de-Fer // Pokémon Fléau, type Ténèbres et Sol, n° 1003 du Pokédex.
{+Yuyu@30,66} À qui est ce détail ? | Yuyu | Shifours | Feu-Perçant | Rugit-Lune | Crocogril // Pokémon Fléau, type Ténèbres et Feu, n° 1004 du Pokédex.
{+Rugit-Lune@44,68} À qui est ce détail ? | Rugit-Lune | Koraidon | Grondogue | Pomdorochi | Shifours // Pokémon Paradoxe, type Dragon et Ténèbres, n° 1005 du Pokédex.
{+Garde-de-Fer@34,62} À qui est ce détail ? | Garde-de-Fer | Farfurex | Pâtachiot | Briochien | Pohmarmotte // Pokémon Paradoxe, type Fée et Combat, n° 1006 du Pokédex.
{+Koraidon@54,65} À qui est ce détail ? | Koraidon | Wushours | Garde-de-Fer | Serpente-Eau | Fort-Ivoire // Pokémon Paradoxe, type Combat et Dragon, n° 1007 du Pokédex.
{+Serpente-Eau@22,36} À qui est ce détail ? | Serpente-Eau | Coiffeton | Oyacata | Miraidon | Glaivodo // Pokémon Paradoxe, type Eau et Dragon, n° 1009 du Pokédex.
{+Vert-de-Fer@52,52} À qui est ce détail ? | Vert-de-Fer | Olivado | Matourgeon | Flotillon | Arboliva // Pokémon Paradoxe, type Plante et Psy, n° 1010 du Pokédex.
{+Pomdramour@54,64} À qui est ce détail ? | Pomdramour | Pomdorochi | Pondralugon | Théffroyable | Arboliva // Pokémon Sirop Pomme, type Plante et Dragon, n° 1011 du Pokédex.
{+Poltchageist@32,56} À qui est ce détail ? | Poltchageist | Théffroyable | Poussacha | Arboliva | Matourgeon // Pokémon Matcha, type Plante et Spectre, n° 1012 du Pokédex.
{+Théffroyable@40,43} À qui est ce détail ? | Théffroyable | Poltchageist | Mordudor | Pomdramour | Pêchaminus // Pokémon Matcha, type Plante et Spectre, n° 1013 du Pokédex.
{+Félicanis@48,30} À qui est ce détail ? | Félicanis | Wushours | Garde-de-Fer | Shifours | Fortusimia // Pokémon Serviteur, type Poison et Combat, n° 1014 du Pokédex.
{+Fortusimia@50,34} À qui est ce détail ? | Fortusimia | Carmadura | Vert-de-Fer | Tag-Tag | Cerbyllin // Pokémon Serviteur, type Poison et Psy, n° 1015 du Pokédex.
{+Favianos@38,52} À qui est ce détail ? | Favianos | Flotte-Mèche | Félicanis | Pêchaminus | Pâtachiot // Pokémon Serviteur, type Poison et Fée, n° 1016 du Pokédex.
{+Ogerpon@32,30} À qui est ce détail ? | Ogerpon | Zarude | Virovent | Olivini | Sylveroy // Pokémon Masque, type Plante, n° 1017 du Pokédex.
{+Pondralugon@44,54} À qui est ce détail ? | Pondralugon | Forgerette | Vrombi | Ire-Foudre | Serpente-Eau // Pokémon Alliage, type Acier et Dragon, n° 1018 du Pokédex.
{+Pomdorochi@47,72} À qui est ce détail ? | Pomdorochi | Pomdramour | Poltchageist | Théffroyable | Cryodo // Pokémon Hydre Pomme, type Plante et Dragon, n° 1019 du Pokédex.
{+Feu-Perçant@39,46} À qui est ce détail ? | Feu-Perçant | Yuyu | Pomdramour | Regidrago | Malvalame // Pokémon Paradoxe, type Feu et Dragon, n° 1020 du Pokédex.
{+Ire-Foudre@48,69} À qui est ce détail ? | Ire-Foudre | Serpente-Eau | Pohmotte | Têtampoule | Pondralugon // Pokémon Paradoxe, type Électrik et Dragon, n° 1021 du Pokédex.
{+Roc-de-Fer@31,50} À qui est ce détail ? | Roc-de-Fer | Selutin | Cléopsytra | Chef-de-Fer | Vert-de-Fer // Pokémon Paradoxe, type Roche et Psy, n° 1022 du Pokédex.
{+Chef-de-Fer@50,46} À qui est ce détail ? | Chef-de-Fer | Sylveroy | Scalpereur | Roc-de-Fer | Ferdeter // Pokémon Paradoxe, type Acier et Psy, n° 1023 du Pokédex.
{+Terapagos@43,66} À qui est ce détail ? | Terapagos | Compagnol | Olivini | Famignol | Fragroin // Pokémon Téracristal, type Normal, n° 1024 du Pokédex.
{+Pêchaminus@42,58} À qui est ce détail ? | Pêchaminus | Courrousinge | Mordudor | Fortusimia | Mite-de-Fer // Pokémon Emprise, type Poison et Spectre, n° 1025 du Pokédex.
{Gambex} De quel type est Gambex ? | Insecte et Ténèbres | Dragon et Eau | Ténèbres et Plante | Combat et Spectre | Ténèbres et Vol // Gambex : Pokémon Sauterelle, type Insecte et Ténèbres, n° 920 du Pokédex.
{Fongus-Furie} De quel type est Fongus-Furie ? | Plante et Ténèbres | Sol et Normal | Insecte et Psy | Glace | Vol et Combat // Fongus-Furie : Pokémon Paradoxe, type Plante et Ténèbres, n° 986 du Pokédex.
{Vert-de-Fer} De quel type est Vert-de-Fer ? | Plante et Psy | Fée | Plante | Glace et Eau | Acier et Psy // Vert-de-Fer : Pokémon Paradoxe, type Plante et Psy, n° 1010 du Pokédex.
{Chef-de-Fer} De quel type est Chef-de-Fer ? | Acier et Psy | Eau et Psy | Spectre | Combat et Poison | Feu et Psy // Chef-de-Fer : Pokémon Paradoxe, type Acier et Psy, n° 1023 du Pokédex.
{Baojian} De quel type est Baojian ? | Ténèbres et Glace | Insecte | Glace et Eau | Poison et Sol | Fée et Acier // Baojian : Pokémon Fléau, type Ténèbres et Glace, n° 1002 du Pokédex.
{Dogrino} De quel type est Dogrino ? | Ténèbres | Eau et Combat | Dragon et Glace | Ténèbres et Feu | Insecte et Psy // Dogrino : Pokémon Parrain, type Ténèbres, n° 943 du Pokédex.
{Serpente-Eau} De quel type est Serpente-Eau ? | Eau et Dragon | Glace | Eau | Fée | Feu // Serpente-Eau : Pokémon Paradoxe, type Eau et Dragon, n° 1009 du Pokédex.
{Forgella} De quel type est Forgella ? | Fée et Acier | Plante et Spectre | Combat | Normal et Vol | Insecte et Combat // Forgella : Pokémon Marteau, type Fée et Acier, n° 958 du Pokédex.
{Têtes-de-Fer} De quel type est Têtes-de-Fer ? | Ténèbres et Vol | Normal | Plante | Insecte et Roche | Électrik et Vol // Têtes-de-Fer : Pokémon Paradoxe, type Ténèbres et Vol, n° 993 du Pokédex.
{Hurle-Queue} De quel type est Hurle-Queue ? | Fée et Psy | Poison et Normal | Dragon et Eau | Eau et Combat | Dragon et Ténèbres // Hurle-Queue : Pokémon Paradoxe, type Fée et Psy, n° 985 du Pokédex.
{Regieleki} De quel type est Regieleki ? | Électrik | Plante et Spectre | Poison et Combat | Glace | Insecte et Psy // Regieleki : Pokémon Électron, type Électrik, n° 894 du Pokédex.
{Pohmotte} De quel type est Pohmotte ? | Électrik et Combat | Dragon et Eau | Poison et Fée | Électrik et Sol | Roche et Psy // Pohmotte : Pokémon Souris, type Électrik et Combat, n° 922 du Pokédex.
{Floréclat} De quel type est Floréclat ? | Roche et Poison | Roche | Insecte et Combat | Insecte et Roche | Électrik et Sol // Floréclat : Pokémon Minerai, type Roche et Poison, n° 970 du Pokédex.
{Chongjian} De quel type est Chongjian ? | Ténèbres et Plante | Feu et Dragon | Roche | Combat et Électrik | Poison et Combat // Chongjian : Pokémon Fléau, type Ténèbres et Plante, n° 1001 du Pokédex.
{Mite-de-Fer} De quel type est Mite-de-Fer ? | Feu et Poison | Sol et Combat | Roche | Poison et Normal | Feu // Mite-de-Fer : Pokémon Paradoxe, type Feu et Poison, n° 994 du Pokédex.
{Roc-de-Fer} De quel type est Roc-de-Fer ? | Roche et Psy | Acier | Combat | Eau et Psy | Psy // Roc-de-Fer : Pokémon Paradoxe, type Roche et Psy, n° 1022 du Pokédex.
{Terracruel} De quel type est Terracruel ? | Sol et Plante | Acier | Feu et Psy | Roche et Psy | Ténèbres et Acier // Terracruel : Pokémon Champiméduse, type Sol et Plante, n° 949 du Pokédex.
{Théffroyable} De quel type est Théffroyable ? | Plante et Spectre | Psy | Ténèbres | Ténèbres et Glace | Poison et Spectre // Théffroyable : Pokémon Matcha, type Plante et Spectre, n° 1013 du Pokédex.
{Virevorreur} De quel type est Virevorreur ? | Plante et Spectre | Plante et Psy | Feu et Dragon | Fée et Vol | Plante et Dragon // Virevorreur : Pokémon Virevoltant, type Plante et Spectre, n° 947 du Pokédex.
{Paume-de-Fer} De quel type est Paume-de-Fer ? | Combat et Électrik | Combat et Poison | Acier et Psy | Fée et Combat | Eau et Psy // Paume-de-Fer : Pokémon Paradoxe, type Combat et Électrik, n° 992 du Pokédex.
{Taupikeau} De quel type est Taupikeau ? | Eau | Roche et Électrik | Roche | Sol et Normal | Sol et Combat // Taupikeau : Pokémon Congre, type Eau, n° 960 du Pokédex.
{Piétacé} De quel type est Piétacé ? | Glace | Roche | Psy | Plante et Dragon | Électrik et Sol // Piétacé : Pokémon Baleinapied, type Glace, n° 974 du Pokédex.
{Poltchageist} De quel type est Poltchageist ? | Plante et Spectre | Eau et Spectre | Roche | Glace et Eau | Insecte // Poltchageist : Pokémon Matcha, type Plante et Spectre, n° 1012 du Pokédex.
{Gigansel} De quel type est Gigansel ? | Roche | Spectre | Normal et Vol | Électrik et Dragon | Acier // Gigansel : Pokémon Halite, type Roche, n° 934 du Pokédex.
{Garde-de-Fer} De quel type est Garde-de-Fer ? | Fée et Combat | Électrik et Dragon | Acier | Feu et Spectre | Sol et Plante // Garde-de-Fer : Pokémon Paradoxe, type Fée et Combat, n° 1006 du Pokédex.
{Pelage-Sablé} De quel type est Pelage-Sablé ? | Électrik et Sol | Poison et Combat | Poison et Sol | Roche et Psy | Combat et Spectre // Pelage-Sablé : Pokémon Paradoxe, type Électrik et Sol, n° 989 du Pokédex.
{Scovilain} De quel type est Scovilain ? | Plante et Feu | Combat et Ténèbres | Électrik et Combat | Plante et Ténèbres | Feu et Psy // Scovilain : Pokémon Habanero, type Plante et Feu, n° 952 du Pokédex.
{Cryodo} De quel type est Cryodo ? | Dragon et Glace | Ténèbres et Feu | Feu et Poison | Normal et Psy | Poison et Psy // Cryodo : Pokémon Glaçaileron, type Dragon et Glace, n° 997 du Pokédex.
{Amassel} De quel type est Amassel ? | Roche | Feu | Électrik et Sol | Normal et Psy | Combat et Électrik // Amassel : Pokémon Halite, type Roche, n° 933 du Pokédex.
{Virovent} De quel type est Virovent ? | Plante et Spectre | Dragon et Eau | Combat et Dragon | Acier et Dragon | Poison et Spectre // Virovent : Pokémon Virevoltant, type Plante et Spectre, n° 946 du Pokédex.
{Deusolourdo} De quel type est Deusolourdo ? | Normal | Plante et Feu | Insecte et Roche | Ténèbres et Sol | Ténèbres et Plante // Deusolourdo : Pokémon Serpent, type Normal, n° 982 du Pokédex.
{Léboulérou} De quel type est Léboulérou ? | Insecte | Ténèbres et Plante | Poison et Spectre | Fée et Vol | Fée et Acier // Léboulérou : Pokémon Rouleur, type Insecte, n° 953 du Pokédex.
{Ire-Foudre} De quel type est Ire-Foudre ? | Électrik et Dragon | Dragon | Vol et Ténèbres | Feu et Spectre | Poison et Psy // Ire-Foudre : Pokémon Paradoxe, type Électrik et Dragon, n° 1021 du Pokédex.
{Rampe-Ailes} De quel type est Rampe-Ailes ? | Insecte et Combat | Fée et Acier | Dragon et Eau | Plante | Eau et Combat // Rampe-Ailes : Pokémon Paradoxe, type Insecte et Combat, n° 988 du Pokédex.
{Hotte-de-Fer} De quel type est Hotte-de-Fer ? | Glace et Eau | Poison et Spectre | Combat | Plante et Normal | Glace // Hotte-de-Fer : Pokémon Paradoxe, type Glace et Eau, n° 991 du Pokédex.
`;
/* noms français dans l'ordre du Pokédex : le premier est le n° 1 */
window.QCM_NOMS = ["Bulbizarre", "Herbizarre", "Florizarre", "Salamèche", "Reptincel", "Dracaufeu", "Carapuce", "Carabaffe", "Tortank", "Chenipan", "Chrysacier", "Papilusion", "Aspicot", "Coconfort", "Dardargnan", "Roucool", "Roucoups", "Roucarnage", "Rattata", "Rattatac", "Piafabec", "Rapasdepic", "Abo", "Arbok", "Pikachu", "Raichu", "Sabelette", "Sablaireau", "Nidoran♀", "Nidorina", "Nidoqueen", "Nidoran♂", "Nidorino", "Nidoking", "Mélofée", "Mélodelfe", "Goupix", "Feunard", "Rondoudou", "Grodoudou", "Nosferapti", "Nosferalto", "Mystherbe", "Ortide", "Rafflesia", "Paras", "Parasect", "Mimitoss", "Aéromite", "Taupiqueur", "Triopikeur", "Miaouss", "Persian", "Psykokwak", "Akwakwak", "Férosinge", "Colossinge", "Caninos", "Arcanin", "Ptitard", "Têtarte", "Tartard", "Abra", "Kadabra", "Alakazam", "Machoc", "Machopeur", "Mackogneur", "Chétiflor", "Boustiflor", "Empiflor", "Tentacool", "Tentacruel", "Racaillou", "Gravalanch", "Grolem", "Ponyta", "Galopa", "Ramoloss", "Flagadoss", "Magnéti", "Magnéton", "Canarticho", "Doduo", "Dodrio", "Otaria", "Lamantine", "Tadmorv", "Grotadmorv", "Kokiyas", "Crustabri", "Fantominus", "Spectrum", "Ectoplasma", "Onix", "Soporifik", "Hypnomade", "Krabby", "Krabboss", "Voltorbe", "Électrode", "Noeunoeuf", "Noadkoko", "Osselait", "Ossatueur", "Kicklee", "Tygnon", "Excelangue", "Smogo", "Smogogo", "Rhinocorne", "Rhinoféros", "Leveinard", "Saquedeneu", "Kangourex", "Hypotrempe", "Hypocéan", "Poissirène", "Poissoroy", "Stari", "Staross", "M. Mime", "Insécateur", "Lippoutou", "Élektek", "Magmar", "Scarabrute", "Tauros", "Magicarpe", "Léviator", "Lokhlass", "Métamorph", "Évoli", "Aquali", "Voltali", "Pyroli", "Porygon", "Amonita", "Amonistar", "Kabuto", "Kabutops", "Ptéra", "Ronflex", "Artikodin", "Électhor", "Sulfura", "Minidraco", "Draco", "Dracolosse", "Mewtwo", "Mew", "Germignon", "Macronium", "Méganium", "Héricendre", "Feurisson", "Typhlosion", "Kaiminus", "Crocrodil", "Aligatueur", "Fouinette", "Fouinar", "Hoothoot", "Noarfang", "Coxy", "Coxyclaque", "Mimigal", "Migalos", "Nostenfer", "Loupio", "Lanturn", "Pichu", "Mélo", "Toudoudou", "Togepi", "Togetic", "Natu", "Xatu", "Wattouat", "Lainergie", "Pharamp", "Joliflor", "Marill", "Azumarill", "Simularbre", "Tarpaud", "Granivol", "Floravol", "Cotovol", "Capumain", "Tournegrin", "Héliatronc", "Yanma", "Axoloto", "Maraiste", "Mentali", "Noctali", "Cornèbre", "Roigada", "Feuforêve", "Zarbi", "Qulbutoké", "Girafarig", "Pomdepik", "Foretress", "Insolourdo", "Scorplane", "Steelix", "Snubbull", "Granbull", "Qwilfish", "Cizayox", "Caratroc", "Scarhino", "Farfuret", "Teddiursa", "Ursaring", "Limagma", "Volcaropod", "Marcacrin", "Cochignon", "Corayon", "Rémoraid", "Octillery", "Cadoizo", "Démanta", "Airmure", "Malosse", "Démolosse", "Hyporoi", "Phanpy", "Donphan", "Porygon2", "Cerfrousse", "Queulorior", "Debugant", "Kapoera", "Lippouti", "Élekid", "Magby", "Écrémeuh", "Leuphorie", "Raikou", "Entei", "Suicune", "Embrylex", "Ymphect", "Tyranocif", "Lugia", "Ho-Oh", "Celebi", "Arcko", "Massko", "Jungko", "Poussifeu", "Galifeu", "Braségali", "Gobou", "Flobio", "Laggron", "Medhyèna", "Grahyèna", "Zigzaton", "Linéon", "Chenipotte", "Armulys", "Charmillon", "Blindalys", "Papinox", "Nénupiot", "Lombre", "Ludicolo", "Grainipiot", "Pifeuil", "Tengalice", "Nirondelle", "Hélédelle", "Goélise", "Bekipan", "Tarsal", "Kirlia", "Gardevoir", "Arakdo", "Maskadra", "Balignon", "Chapignon", "Parecool", "Vigoroth", "Monaflèmit", "Ningale", "Ninjask", "Munja", "Chuchmur", "Ramboum", "Brouhabam", "Makuhita", "Hariyama", "Azurill", "Tarinor", "Skitty", "Delcatty", "Ténéfix", "Mysdibule", "Galekid", "Galegon", "Galeking", "Méditikka", "Charmina", "Dynavolt", "Élecsprint", "Posipi", "Négapi", "Muciole", "Lumivole", "Rosélia", "Gloupti", "Avaltout", "Carvanha", "Sharpedo", "Wailmer", "Wailord", "Chamallot", "Camérupt", "Chartor", "Spoink", "Groret", "Spinda", "Kraknoix", "Vibraninf", "Libégon", "Cacnea", "Cacturne", "Tylton", "Altaria", "Mangriff", "Séviper", "Séléroc", "Solaroc", "Barloche", "Barbicha", "Écrapince", "Colhomard", "Balbuto", "Kaorine", "Lilia", "Vacilys", "Anorith", "Armaldo", "Barpau", "Milobellus", "Morphéo", "Kecleon", "Polichombr", "Branette", "Skelénox", "Téraclope", "Tropius", "Éoko", "Absol", "Okéoké", "Stalgamin", "Oniglali", "Obalie", "Phogleur", "Kaimorse", "Coquiperl", "Serpang", "Rosabyss", "Relicanth", "Lovdisc", "Draby", "Drackhaus", "Drattak", "Terhal", "Métang", "Métalosse", "Regirock", "Regice", "Registeel", "Latias", "Latios", "Kyogre", "Groudon", "Rayquaza", "Jirachi", "Deoxys", "Tortipouss", "Boskara", "Torterra", "Ouisticram", "Chimpenfeu", "Simiabraz", "Tiplouf", "Prinplouf", "Pingoléon", "Étourmi", "Étourvol", "Étouraptor", "Keunotor", "Castorno", "Crikzik", "Mélokrik", "Lixy", "Luxio", "Luxray", "Rozbouton", "Roserade", "Kranidos", "Charkos", "Dinoclier", "Bastiodon", "Cheniti", "Cheniselle", "Papilord", "Apitrini", "Apireine", "Pachirisu", "Mustébouée", "Mustéflott", "Ceribou", "Ceriflor", "Sancoki", "Tritosor", "Capidextre", "Baudrive", "Grodrive", "Laporeille", "Lockpin", "Magirêve", "Corboss", "Chaglam", "Chaffreux", "Korillon", "Moufouette", "Moufflair", "Archéomire", "Archéodong", "Manzaï", "Mime Jr.", "Ptiravi", "Pijako", "Spiritomb", "Griknot", "Carmache", "Carchacrok", "Goinfrex", "Riolu", "Lucario", "Hippopotas", "Hippodocus", "Rapion", "Drascore", "Cradopaud", "Coatox", "Vortente", "Écayon", "Luminéon", "Babimanta", "Blizzi", "Blizzaroi", "Dimoret", "Magnézone", "Coudlangue", "Rhinastoc", "Bouldeneu", "Élekable", "Maganon", "Togekiss", "Yanmega", "Phyllali", "Givrali", "Scorvol", "Mammochon", "Porygon-Z", "Gallame", "Tarinorme", "Noctunoir", "Momartik", "Motisma", "Créhelf", "Créfollet", "Créfadet", "Dialga", "Palkia", "Heatran", "Regigigas", "Giratina", "Cresselia", "Phione", "Manaphy", "Darkrai", "Shaymin", "Arceus", "Victini", "Vipélierre", "Lianaja", "Majaspic", "Gruikui", "Grotichon", "Roitiflam", "Moustillon", "Mateloutre", "Clamiral", "Ratentif", "Miradar", "Ponchiot", "Ponchien", "Mastouffe", "Chacripan", "Léopardus", "Feuillajou", "Feuiloutan", "Flamajou", "Flamoutan", "Flotajou", "Flotoutan", "Munna", "Mushana", "Poichigeon", "Colombeau", "Déflaisan", "Zébibron", "Zéblitz", "Nodulithe", "Géolithe", "Gigalithe", "Chovsourir", "Rhinolove", "Rototaupe", "Minotaupe", "Nanméouïe", "Charpenti", "Ouvrifier", "Bétochef", "Tritonde", "Batracné", "Crapustule", "Judokrak", "Karaclée", "Larveyette", "Couverdure", "Manternel", "Venipatte", "Scobolide", "Brutapode", "Doudouvet", "Farfaduvet", "Chlorobule", "Fragilady", "Bargantua", "Mascaïman", "Escroco", "Crocorible", "Darumarond", "Darumacho", "Maracachi", "Crabicoque", "Crabaraque", "Baggiguane", "Baggaïd", "Cryptéro", "Tutafeh", "Tutankafer", "Carapagos", "Mégapagos", "Arkéapti", "Aéroptéryx", "Miamiasme", "Miasmax", "Zorua", "Zoroark", "Chinchidou", "Pashmilla", "Scrutella", "Mesmérella", "Sidérella", "Nucléos", "Méios", "Symbios", "Couaneton", "Lakmécygne", "Sorbébé", "Sorboul", "Sorbouboul", "Vivaldaim", "Haydaim", "Emolga", "Carabing", "Lançargot", "Trompignon", "Gaulet", "Viskuse", "Moyade", "Mamanbo", "Statitik", "Mygavolt", "Grindur", "Noacier", "Tic", "Clic", "Cliticlic", "Anchwatt", "Lampéroie", "Ohmassacre", "Lewsor", "Neitram", "Funécire", "Mélancolux", "Lugulabre", "Coupenotte", "Incisache", "Tranchodon", "Polarhume", "Polagriffe", "Hexagel", "Escargaume", "Limaspeed", "Limonde", "Kungfouine", "Shaofouine", "Drakkarmin", "Gringolem", "Golemastoc", "Scalpion", "Scalproie", "Frison", "Furaiglon", "Gueriaigle", "Vostourno", "Vaututrice", "Aflamanoir", "Fermite", "Solochi", "Diamat", "Trioxhydre", "Pyronille", "Pyrax", "Cobaltium", "Terrakium", "Viridium", "Boréas", "Fulguris", "Reshiram", "Zekrom", "Démétéros", "Kyurem", "Keldeo", "Meloetta", "Genesect", "Marisson", "Boguérisse", "Blindépique", "Feunnec", "Roussil", "Goupelin", "Grenousse", "Croâporal", "Amphinobi", "Sapereau", "Excavarenne", "Passerouge", "Braisillon", "Flambusard", "Lépidonille", "Pérégrain", "Prismillon", "Hélionceau", "Némélios", "Flabébé", "Floette", "Florges", "Cabriolaine", "Chevroum", "Pandespiègle", "Pandarbare", "Couafarel", "Psystigri", "Mistigrix", "Monorpale", "Dimoclès", "Exagide", "Fluvetin", "Cocotine", "Sucroquin", "Cupcanaille", "Sepiatop", "Sepiatroce", "Opermine", "Golgopathe", "Venalgue", "Kravarech", "Flingouste", "Gamblast", "Galvaran", "Iguolta", "Ptyranidur", "Rexillius", "Amagara", "Dragmara", "Nymphali", "Brutalibré", "Dedenne", "Strassie", "Mucuscule", "Colimucus", "Muplodocus", "Trousselin", "Brocélôme", "Desséliande", "Pitrouille", "Banshitrouye", "Grelaçon", "Séracrawl", "Sonistrelle", "Bruyverne", "Xerneas", "Yveltal", "Zygarde", "Diancie", "Hoopa", "Volcanion", "Brindibou", "Efflèche", "Archéduc", "Flamiaou", "Matoufeu", "Félinferno", "Otaquin", "Otarlette", "Oratoria", "Picassaut", "Piclairon", "Bazoucan", "Manglouton", "Argouste", "Larvibule", "Chrysapile", "Lucanon", "Crabagarre", "Crabominable", "Plumeline", "Bombydou", "Rubombelle", "Rocabot", "Lougaroc", "Froussardine", "Vorastérie", "Prédastérie", "Tiboudet", "Bourrinos", "Araqua", "Tarenbulle", "Mimantis", "Floramantis", "Spododo", "Lampignon", "Tritox", "Malamandre", "Nounourson", "Chelours", "Croquine", "Candine", "Sucreine", "Guérilande", "Gouroutan", "Quartermac", "Sovkipou", "Sarmuraï", "Bacabouh", "Trépassable", "Concombaffe", "Type:0", "Silvallié", "Météno", "Dodoala", "Boumata", "Togedemaru", "Mimiqui", "Denticrisse", "Draïeul", "Sinistrail", "Bébécaille", "Écaïd", "Ékaïser", "Tokorico", "Tokopiyon", "Tokotoro", "Tokopisco", "Cosmog", "Cosmovum", "Solgaleo", "Lunala", "Zéroïd", "Mouscoto", "Cancrelove", "Câblifère", "Bamboiselle", "Katagami", "Engloutyran", "Necrozma", "Magearna", "Marshadow", "Vémini", "Mandrillon", "Ama-Ama", "Pierroteknik", "Zeraora", "Meltan", "Melmetal", "Ouistempo", "Badabouin", "Gorythmic", "Flambino", "Lapyro", "Pyrobut", "Larméléon", "Arrozard", "Lézargus", "Rongourmand", "Rongrigou", "Minisange", "Bleuseille", "Corvaillus", "Larvadar", "Coléodôme", "Astronelle", "Goupilou", "Roublenard", "Tournicoton", "Blancoton", "Moumouton", "Moumouflon", "Khélocrok", "Torgamord", "Voltoutou", "Fulgudog", "Charbi", "Wagomine", "Monthracite", "Verpom", "Pomdrapi", "Dratatin", "Dunaja", "Dunaconda", "Nigosier", "Embrochet", "Hastacuda", "Toxizap", "Salarsen", "Grillepattes", "Scolocendre", "Poulpaf", "Krakos", "Théffroi", "Polthégeist", "Bibichut", "Chapotus", "Sorcilence", "Grimalin", "Fourbelin", "Angoliath", "Ixon", "Berserkatt", "Corayôme", "Palarticho", "M. Glaquette", "Tutétékri", "Crèmy", "Charmilly", "Hexadron", "Wattapik", "Frissonille", "Beldeneige", "Dolman", "Bekaglaçon", "Wimessir", "Morpeko", "Charibari", "Pachyradjah", "Galvagon", "Galvagla", "Hydragon", "Hydragla", "Duralugon", "Fantyrm", "Dispareptil", "Lanssorien", "Zacian", "Zamazenta", "Éthernatos", "Wushours", "Shifours", "Zarude", "Regieleki", "Regidrago", "Blizzeval", "Spectreval", "Sylveroy", "Cerbyllin", "Hachécateur", "Ursaking", "Paragruel", "Farfurex", "Qwilpik", "Amovénus", "Poussacha", "Matourgeon", "Miascarade", "Chochodile", "Crocogril", "Flâmigator", "Coiffeton", "Canarbello", "Palmaval", "Gourmelet", "Fragroin", "Tissenboule", "Filentrappe", "Lilliterelle", "Gambex", "Pohm", "Pohmotte", "Pohmarmotte", "Compagnol", "Famignol", "Pâtachiot", "Briochien", "Olivini", "Olivado", "Arboliva", "Tapatoès", "Selutin", "Amassel", "Gigansel", "Charbambin", "Carmadura", "Malvalame", "Têtampoule", "Ampibidou", "Zapétrel", "Fulgulairo", "Grondogue", "Dogrino", "Gribouraigne", "Tag-Tag", "Virovent", "Virevorreur", "Terracool", "Terracruel", "Craparoi", "Pimito", "Scovilain", "Léboulérou", "Bérasca", "Flotillon", "Cléopsytra", "Forgerette", "Forgella", "Forgelina", "Taupikeau", "Triopikeau", "Lestombaile", "Dofin", "Superdofin", "Vrombi", "Vrombotor", "Motorizard", "Ferdeter", "Germéclat", "Floréclat", "Toutombe", "Tomberro", "Flamenroule", "Piétacé", "Balbalèze", "Délestin", "Oyacata", "Nigirigon", "Courrousinge", "Terraiste", "Farigiraf", "Deusolourdo", "Scalpereur", "Fort-Ivoire", "Hurle-Queue", "Fongus-Furie", "Flotte-Mèche", "Rampe-Ailes", "Pelage-Sablé", "Roue-de-Fer", "Hotte-de-Fer", "Paume-de-Fer", "Têtes-de-Fer", "Mite-de-Fer", "Épine-de-Fer", "Frigodo", "Cryodo", "Glaivodo", "Mordudor", "Gromago", "Chongjian", "Baojian", "Dinglu", "Yuyu", "Rugit-Lune", "Garde-de-Fer", "Koraidon", "Miraidon", "Serpente-Eau", "Vert-de-Fer", "Pomdramour", "Poltchageist", "Théffroyable", "Félicanis", "Fortusimia", "Favianos", "Ogerpon", "Pondralugon", "Pomdorochi", "Feu-Perçant", "Ire-Foudre", "Roc-de-Fer", "Chef-de-Fer", "Terapagos", "Pêchaminus"];

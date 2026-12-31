/* Quiz Chansons : la banque de chansons et de questions (facile à compléter).

   CHANSONS : une ligne = une chanson, sous le titre de son style principal (== pop, rock, metal, electro, hardcore, rap, soul, variete, monde, classique, jazz, country, kpop, fete, noel, eurovision, film, serie, anime, comedie, jeu).
   Artiste | Titre | année | voix et langue | autres styles | artistes invités
   Voix : H chanteur, F chanteuse, G groupe, I morceau de DJ ou sans chant, C musique classique. Langue : f français, e anglais, x autre.
   Pour le classique, on ajoute les mots à chercher et ceux que le titre trouvé doit contenir.
   Pour film, serie, anime (dessins animés), comedie (comédies musicales) et jeu (jeux vidéo) : Œuvre | Morceau | année de l'œuvre | T c (compositeur), T i (interprète) ou T x (inconnu) | | son nom | mots à chercher | mots que le titre doit contenir (* : n'importe quel interprète).
   L'extrait de 30 secondes est trouvé tout seul sur Deezer, ou sur Apple Music en secours. */
window.CHANSONS = `
== pop
ABBA | Dancing Queen | 1976 | G e | soul
ABBA | Mamma Mia | 1975 | G e
Boney M. | Daddy Cool | 1976 | G e | soul
Elton John | Your Song | 1970 | H e
John Lennon | Imagine | 1971 | H e | rock
Kate Bush | Wuthering Heights | 1978 | F e
Michael Jackson | Billie Jean | 1982 | H e | soul
Michael Jackson | Thriller | 1982 | H e | soul
Madonna | Like a Virgin | 1984 | F e
Madonna | La Isla Bonita | 1986 | F e
a-ha | Take On Me | 1985 | G e
Eurythmics | Sweet Dreams (Are Made of This) | 1983 | G e | electro
Cyndi Lauper | Girls Just Want to Have Fun | 1983 | F e
Whitney Houston | I Wanna Dance with Somebody | 1987 | F e | soul
George Michael | Careless Whisper | 1984 | H e | soul
Wham! | Wake Me Up Before You Go-Go | 1984 | G e
Culture Club | Karma Chameleon | 1983 | G e
Bonnie Tyler | Total Eclipse of the Heart | 1983 | F e | rock
Kim Wilde | Cambodia | 1981 | F e
Rick Astley | Never Gonna Give You Up | 1987 | H e
Kylie Minogue | The Loco-Motion | 1987 | F e
Tears for Fears | Shout | 1984 | G e | rock
Alphaville | Forever Young | 1984 | G e
Modern Talking | You're My Heart, You're My Soul | 1984 | G e
Sandra | Maria Magdalena | 1985 | F e
Spice Girls | Wannabe | 1996 | G e
Backstreet Boys | I Want It That Way | 1999 | G e
Britney Spears | ...Baby One More Time | 1998 | F e
Céline Dion | My Heart Will Go On | 1997 | F e
Ace of Base | All That She Wants | 1992 | G e
The Cardigans | Lovefool | 1996 | G e
Natalie Imbruglia | Torn | 1997 | F e
Robbie Williams | Angels | 1997 | H e
Aqua | Barbie Girl | 1997 | G e | electro
Cher | Believe | 1998 | F e | electro
Take That | Back for Good | 1995 | G e
Sinéad O'Connor | Nothing Compares 2 U | 1990 | F e
Ricky Martin | Livin' la Vida Loca | 1999 | H e | monde
Kylie Minogue | Can't Get You Out of My Head | 2001 | F e | electro
Britney Spears | Toxic | 2003 | F e
Lady Gaga | Poker Face | 2008 | F e | electro
Lady Gaga | Bad Romance | 2009 | F e
Katy Perry | I Kissed a Girl | 2008 | F e
Dido | Thank You | 2000 | F e
James Blunt | You're Beautiful | 2004 | H e
Mika | Relax, Take It Easy | 2006 | H e
Rihanna | Umbrella | 2007 | F e | soul | JAY-Z
Shakira | Whenever, Wherever | 2001 | F e | monde
Shakira | Hips Don't Lie | 2006 | F e | monde | Wyclef Jean
O-Zone | Dragostea din tei | 2003 | G x | electro fete
Las Ketchup | Aserejé | 2002 | G x | monde fete
t.A.T.u. | All the Things She Said | 2002 | G e
Natasha Bedingfield | Unwritten | 2004 | F e
Adele | Rolling in the Deep | 2010 | F e | soul
Adele | Someone Like You | 2011 | F e
Ed Sheeran | Shape of You | 2017 | H e
Taylor Swift | Shake It Off | 2014 | F e
Bruno Mars | Just the Way You Are | 2010 | H e
Carly Rae Jepsen | Call Me Maybe | 2011 | F e
Katy Perry | Roar | 2013 | F e
Pharrell Williams | Happy | 2013 | H e | soul
Sia | Chandelier | 2014 | F e
PSY | Gangnam Style | 2012 | H x | electro kpop
Gotye | Somebody That I Used to Know | 2011 | H e | | Kimbra
One Direction | What Makes You Beautiful | 2011 | G e
Lorde | Royals | 2013 | F e
Billie Eilish | Bad Guy | 2019 | F e | electro
Dua Lipa | New Rules | 2017 | F e
Lana Del Rey | Video Games | 2011 | F e
Justin Bieber | Sorry | 2015 | H e
The Weeknd | Blinding Lights | 2019 | H e | electro
Dua Lipa | Levitating | 2020 | F e | soul
Harry Styles | As It Was | 2022 | H e
Miley Cyrus | Flowers | 2023 | F e
Olivia Rodrigo | drivers license | 2021 | F e
Taylor Swift | Anti-Hero | 2022 | F e
Billie Eilish | Birds of a Feather | 2024 | F e
Sabrina Carpenter | Espresso | 2024 | F e
Rosé | APT. | 2024 | F e | kpop | Bruno Mars
BTS | Dynamite | 2020 | G e | kpop
Lady Gaga | Abracadabra | 2025 | F e | electro
The Beatles | Hey Jude | 1968 | G e | rock
The Beatles | Yellow Submarine | 1966 | G e
The Beatles | Help! | 1965 | G e | rock
The Beatles | Let It Be | 1970 | G e | rock
The Beach Boys | Good Vibrations | 1966 | G e
ABBA | Gimme! Gimme! Gimme! | 1979 | G e | soul
ABBA | The Winner Takes It All | 1980 | G e
Phil Collins | In the Air Tonight | 1981 | H e | rock
Phil Collins | Another Day in Paradise | 1989 | H e
Peter Gabriel | Sledgehammer | 1986 | H e | rock
Kate Bush | Running Up That Hill | 1985 | F e
Madonna | Like a Prayer | 1989 | F e
Madonna | Vogue | 1990 | F e | electro
Madonna | Hung Up | 2005 | F e | electro
Michael Jackson | Beat It | 1982 | H e | rock
Michael Jackson | Smooth Criminal | 1987 | H e
Michael Jackson | Black or White | 1991 | H e | rock
Bananarama | Venus | 1986 | G e
Belinda Carlisle | Heaven Is a Place on Earth | 1987 | F e
Opus | Live Is Life | 1984 | G e | rock
Nena | 99 Luftballons | 1983 | F x
Falco | Rock Me Amadeus | 1985 | H x
Spandau Ballet | True | 1983 | G e
The Buggles | Video Killed the Radio Star | 1979 | G e | electro
Sting | Englishman in New York | 1987 | H e
Suzanne Vega | Tom's Diner | 1987 | F e
Texas | Summer Son | 1999 | G e | rock
The Corrs | Breathless | 2000 | G e
Christina Aguilera | Genie in a Bottle | 1999 | F e
Jennifer Lopez | Let's Get Loud | 1999 | F e | monde
Enrique Iglesias | Bailamos | 1999 | H e | monde
Geri Halliwell | It's Raining Men | 2001 | F e
P!nk | So What | 2008 | F e | rock
P!nk | Get the Party Started | 2001 | F e
Nelly Furtado | I'm Like a Bird | 2000 | F e
Nelly Furtado | Say It Right | 2006 | F e | soul
Leona Lewis | Bleeding Love | 2007 | F e | soul
OneRepublic | Counting Stars | 2013 | G e
Maroon 5 | Moves Like Jagger | 2011 | G e | | Christina Aguilera
Maroon 5 | This Love | 2004 | G e | rock
Owl City | Fireflies | 2009 | G e | electro
Lykke Li | I Follow Rivers | 2011 | F e | electro
Milky Chance | Stolen Dance | 2013 | G e
Passenger | Let Her Go | 2012 | H e
Ariana Grande | Problem | 2014 | F e | | Iggy Azalea
Ariana Grande | thank u, next | 2018 | F e
Shawn Mendes | Stitches | 2015 | H e
Camila Cabello | Havana | 2017 | F e | monde | Young Thug
Rihanna | Diamonds | 2012 | F e
Rihanna | We Found Love | 2011 | F e | electro | Calvin Harris
Ed Sheeran | Perfect | 2017 | H e
Tones and I | Dance Monkey | 2019 | F e
Lewis Capaldi | Someone You Loved | 2018 | H e
Adele | Easy on Me | 2021 | F e
Justin Bieber | Peaches | 2021 | H e | soul
Benson Boone | Beautiful Things | 2024 | H e | rock
Teddy Swims | Lose Control | 2023 | H e | soul
Chappell Roan | Good Luck, Babe! | 2024 | F e
Alex Warren | Ordinary | 2025 | H e
Lola Young | Messy | 2024 | F e
Raye | Escapism. | 2022 | F e | soul | 070 Shake
== rock
The Rolling Stones | (I Can't Get No) Satisfaction | 1965 | G e
Queen | Bohemian Rhapsody | 1975 | G e
Led Zeppelin | Stairway to Heaven | 1971 | G e
Pink Floyd | Another Brick in the Wall, Pt. 2 | 1979 | G e
Eagles | Hotel California | 1976 | G e
Bee Gees | Stayin' Alive | 1977 | G e | soul
Téléphone | Hygiaphone | 1977 | G f
Queen | Another One Bites the Dust | 1980 | G e
The Police | Every Breath You Take | 1983 | G e | pop
U2 | With or Without You | 1987 | G e
Bruce Springsteen | Born in the U.S.A. | 1984 | H e
Dire Straits | Money for Nothing | 1985 | G e
The Cure | Boys Don't Cry | 1979 | G e
The Cure | Just Like Heaven | 1987 | G e
Survivor | Eye of the Tiger | 1982 | G e
Journey | Don't Stop Believin' | 1981 | G e
Joan Jett & the Blackhearts | I Love Rock 'n' Roll | 1981 | G e
Toto | Africa | 1982 | G e | pop
Simple Minds | Don't You (Forget About Me) | 1985 | G e
Téléphone | Cendrillon | 1982 | G f
Téléphone | Un autre monde | 1984 | G f
Indochine | L'Aventurier | 1982 | G f | pop
Noir Désir | Aux sombres héros de l'amer | 1989 | G f
Trust | Antisocial | 1980 | G f | metal
Billy Idol | Rebel Yell | 1983 | H e
Midnight Oil | Beds Are Burning | 1987 | G e
Nirvana | Smells Like Teen Spirit | 1991 | G e
Radiohead | Creep | 1992 | G e
Oasis | Wonderwall | 1995 | G e
The Cranberries | Zombie | 1994 | G e
R.E.M. | Losing My Religion | 1991 | G e
Red Hot Chili Peppers | Under the Bridge | 1991 | G e
Blur | Song 2 | 1997 | G e
Green Day | Basket Case | 1994 | G e
The Offspring | Pretty Fly (for a White Guy) | 1998 | G e
Placebo | Every You Every Me | 1998 | G e
Lenny Kravitz | Are You Gonna Go My Way | 1993 | H e
The Verve | Bitter Sweet Symphony | 1997 | G e
Noir Désir | Tostaky (Le Continent) | 1992 | G f
Louise Attaque | J't'emmène au vent | 1997 | G f
Alanis Morissette | Ironic | 1995 | F e
Coldplay | Clocks | 2002 | G e | pop
Coldplay | Viva la Vida | 2008 | G e | pop
Muse | Supermassive Black Hole | 2006 | G e
Muse | Plug In Baby | 2001 | G e
The White Stripes | Seven Nation Army | 2003 | G e
The Killers | Mr. Brightside | 2003 | G e
Red Hot Chili Peppers | Californication | 1999 | G e
Green Day | Boulevard of Broken Dreams | 2004 | G e
Franz Ferdinand | Take Me Out | 2004 | G e
Arctic Monkeys | I Bet You Look Good on the Dancefloor | 2005 | G e
Kings of Leon | Sex on Fire | 2008 | G e
Avril Lavigne | Complicated | 2002 | F e | pop
Evanescence | Bring Me to Life | 2003 | G e | metal
Indochine | J'ai demandé à la lune | 2002 | G f | pop
Superbus | Butterfly | 2006 | G f | pop
BB Brunes | Dis-moi | 2007 | G f
Arctic Monkeys | Do I Wanna Know? | 2013 | G e
Imagine Dragons | Radioactive | 2012 | G e
Imagine Dragons | Believer | 2017 | G e
Hozier | Take Me to Church | 2013 | H e
The Black Keys | Lonely Boy | 2011 | G e
Shaka Ponk | Wanna Get Free | 2014 | G e
Foster the People | Pumped Up Kicks | 2010 | G e
Måneskin | Zitti e buoni | 2021 | G x | eurovision
Måneskin | I Wanna Be Your Slave | 2021 | G e
The Rolling Stones | Angry | 2023 | G e
Linkin Park | The Emptiness Machine | 2024 | G e | metal
Indochine | Nos célébrations | 2020 | G f
The Doors | Light My Fire | 1967 | G e
The Doors | Riders on the Storm | 1971 | G e
Jimi Hendrix | Purple Haze | 1967 | H e
The Who | Baba O'Riley | 1971 | G e
The Rolling Stones | Paint It, Black | 1966 | G e
David Bowie | Heroes | 1977 | H e
David Bowie | Let's Dance | 1983 | H e | pop
David Bowie | Space Oddity | 1969 | H e
Queen | Don't Stop Me Now | 1978 | G e
Queen | We Will Rock You | 1977 | G e
Queen | I Want to Break Free | 1984 | G e | pop
Pink Floyd | Wish You Were Here | 1975 | G e
Fleetwood Mac | Dreams | 1977 | G e | pop
Blondie | Heart of Glass | 1978 | G e | pop
The Clash | Should I Stay or Should I Go | 1982 | G e
The Clash | London Calling | 1979 | G e
Ramones | Blitzkrieg Bop | 1976 | G e
Sex Pistols | Anarchy in the U.K. | 1976 | G e
Patti Smith | Because the Night | 1978 | F e
Supertramp | The Logical Song | 1979 | G e | pop
Status Quo | In the Army Now | 1986 | G e
INXS | Need You Tonight | 1987 | G e
Genesis | Land of Confusion | 1986 | G e | pop
The Cure | Friday I'm in Love | 1992 | G e
U2 | One | 1991 | G e
U2 | Beautiful Day | 2000 | G e
Nirvana | Come as You Are | 1991 | G e
Pearl Jam | Alive | 1991 | G e
Foo Fighters | Everlong | 1997 | G e
Foo Fighters | The Pretender | 2007 | G e
The Smashing Pumpkins | 1979 | 1995 | G e
Weezer | Buddy Holly | 1994 | G e
Blink-182 | All the Small Things | 1999 | G e
Sum 41 | In Too Deep | 2001 | G e
Simple Plan | Welcome to My Life | 2004 | G e
Good Charlotte | Lifestyles of the Rich & Famous | 2002 | G e
Fall Out Boy | Sugar, We're Goin Down | 2005 | G e
My Chemical Romance | Welcome to the Black Parade | 2006 | G e
Paramore | Misery Business | 2007 | G e
The Strokes | Last Nite | 2001 | G e
MGMT | Kids | 2007 | G e | electro
Matmatah | Lambé An Dro | 1997 | G f
Dolly | Je n'veux pas rester sage | 1997 | G f
Kyo | Le Chemin | 2003 | G f | | Sita
Mickey 3D | Respire | 2003 | G f
Dionysos | Song for Jedi | 2002 | G e
Skip the Use | Ghost | 2012 | G e
Twenty One Pilots | Stressed Out | 2015 | G e
Royal Blood | Figure It Out | 2014 | G e
Imagine Dragons | Thunder | 2017 | G e | pop
Tame Impala | The Less I Know the Better | 2015 | G e
Wet Leg | Chaise Longue | 2021 | G e
Fontaines D.C. | Starburster | 2024 | G e
Sleep Token | Take Me Back to Eden | 2023 | G e | metal
Olivia Rodrigo | good 4 u | 2021 | F e | pop
== metal
Black Sabbath | Paranoid | 1970 | G e | rock
Deep Purple | Smoke on the Water | 1972 | G e | rock
AC/DC | Highway to Hell | 1979 | G e | rock
Motörhead | Ace of Spades | 1980 | G e
AC/DC | Back in Black | 1980 | G e | rock
AC/DC | Thunderstruck | 1990 | G e | rock
Iron Maiden | The Number of the Beast | 1982 | G e
Iron Maiden | Run to the Hills | 1982 | G e
Metallica | Master of Puppets | 1986 | G e
Guns N' Roses | Sweet Child o' Mine | 1987 | G e | rock
Guns N' Roses | Welcome to the Jungle | 1987 | G e | rock
Scorpions | Still Loving You | 1984 | G e | rock
Scorpions | Rock You Like a Hurricane | 1984 | G e | rock
Van Halen | Jump | 1984 | G e | rock
Europe | The Final Countdown | 1986 | G e | rock
Bon Jovi | Livin' on a Prayer | 1986 | G e | rock
Twisted Sister | We're Not Gonna Take It | 1984 | G e
Judas Priest | Breaking the Law | 1980 | G e
Metallica | Enter Sandman | 1991 | G e
Metallica | Nothing Else Matters | 1991 | G e | rock
Scorpions | Wind of Change | 1990 | G e | rock
Rage Against the Machine | Killing in the Name | 1992 | G e | rock
Rammstein | Du hast | 1997 | G x
Marilyn Manson | The Beautiful People | 1996 | G e
Korn | Freak on a Leash | 1998 | G e
Pantera | Walk | 1992 | G e
Sepultura | Roots Bloody Roots | 1996 | G e
Slipknot | Duality | 2004 | G e
System of a Down | Chop Suey! | 2001 | G e | rock
System of a Down | Toxicity | 2001 | G e | rock
Linkin Park | In the End | 2000 | G e | rock
Linkin Park | Numb | 2003 | G e | rock
Rammstein | Sonne | 2001 | G x
Limp Bizkit | Rollin' (Air Raid Vehicle) | 2000 | G e
Nightwish | Nemo | 2004 | G e
Disturbed | Down with the Sickness | 2000 | G e
Gojira | Stranded | 2016 | G e
Ghost | Square Hammer | 2016 | G e
Ghost | Mary on a Cross | 2019 | G e | rock
Rammstein | Deutschland | 2019 | G x
Bring Me the Horizon | Throne | 2015 | G e
Sabaton | Bismarck | 2019 | G e
Metallica | 72 Seasons | 2023 | G e
Slipknot | Unsainted | 2019 | G e
Rammstein | Zeit | 2022 | G x
Megadeth | Symphony of Destruction | 1992 | G e
Slayer | Raining Blood | 1986 | G e
Anthrax | Madhouse | 1985 | G e
Dio | Holy Diver | 1983 | G e
Ozzy Osbourne | Crazy Train | 1980 | H e
Kiss | I Was Made for Lovin' You | 1979 | G e | rock
Alice Cooper | Poison | 1989 | H e | rock
Whitesnake | Here I Go Again | 1987 | G e | rock
Extreme | More Than Words | 1990 | G e | rock
Faith No More | Epic | 1989 | G e
Deftones | Change (In the House of Flies) | 2000 | G e
Papa Roach | Last Resort | 2000 | G e | rock
Avenged Sevenfold | Bat Country | 2005 | G e
Within Temptation | Ice Queen | 2000 | G e
Mass Hysteria | Contraddiction | 1999 | G f
Ultra Vomit | Je collectionne des canards (vivants) | 2008 | G f
Volbeat | Still Counting | 2008 | G e
Five Finger Death Punch | Wrong Side of Heaven | 2013 | G e
Falling in Reverse | Watch the World Burn | 2023 | G e
Spiritbox | Holy Roller | 2020 | G e
Bad Omens | Just Pretend | 2022 | G e
== electro
Donna Summer | I Feel Love | 1977 | F e | soul
Kraftwerk | The Model | 1978 | G e
Jean-Michel Jarre | Oxygène, Pt. 4 | 1976 | I
Cerrone | Supernature | 1977 | H e | soul
Depeche Mode | Just Can't Get Enough | 1981 | G e | pop
Depeche Mode | Never Let Me Down Again | 1987 | G e | pop
New Order | Blue Monday | 1983 | G e
Pet Shop Boys | West End Girls | 1984 | G e | pop
Soft Cell | Tainted Love | 1981 | G e | pop
Technotronic | Pump Up the Jam | 1989 | G e
MARRS | Pump Up the Volume | 1987 | G e
Telex | Moskow Diskow | 1979 | G f
Harold Faltermeyer | Axel F | 1984 | I
Depeche Mode | Enjoy the Silence | 1990 | G e | pop
Snap! | Rhythm Is a Dancer | 1992 | G e
Corona | The Rhythm of the Night | 1993 | G e
Haddaway | What Is Love | 1993 | H e
Eiffel 65 | Blue (Da Ba Dee) | 1998 | G e
2 Unlimited | No Limit | 1993 | G e
Robert Miles | Children | 1995 | I
Daft Punk | Around the World | 1997 | G e
Daft Punk | Da Funk | 1995 | G i
Stardust | Music Sounds Better with You | 1998 | G e
Fatboy Slim | Right Here, Right Now | 1998 | I
The Prodigy | Firestarter | 1996 | G e
The Chemical Brothers | Hey Boy Hey Girl | 1999 | G e
Moby | Porcelain | 1999 | H e
Faithless | Insomnia | 1995 | G e
Darude | Sandstorm | 1999 | I
Gala | Freed from Desire | 1996 | F e | fete
Alice Deejay | Better Off Alone | 1999 | G e
Mr. Oizo | Flat Beat | 1999 | I
Air | Sexy Boy | 1998 | G f
Daft Punk | One More Time | 2000 | G e
Daft Punk | Harder, Better, Faster, Stronger | 2001 | G e
Modjo | Lady (Hear Me Tonight) | 2000 | G e
David Guetta | Love Is Gone | 2007 | H e
Bob Sinclar | Love Generation | 2005 | H e
Justice | D.A.N.C.E. | 2007 | G e
Benny Benassi | Satisfaction | 2002 | I e
Eric Prydz | Call on Me | 2004 | I e
Gorillaz | Feel Good Inc. | 2005 | G e | rock
Yelle | À cause des garçons | 2007 | F f | pop
Martin Solveig | Hello | 2010 | H e | | Dragonette
Avicii | Levels | 2011 | I e
Avicii | Wake Me Up | 2013 | I e | pop | Aloe Blacc
David Guetta | Titanium | 2011 | I e | pop | Sia
Daft Punk | Get Lucky | 2013 | G e | soul | Pharrell Williams
Kavinsky | Nightcall | 2010 | I e
Swedish House Mafia | Don't You Worry Child | 2012 | G e
Calvin Harris | Summer | 2014 | H e
Major Lazer | Lean On | 2015 | G e | | DJ Snake
Martin Garrix | Animals | 2013 | I
Skrillex | Scary Monsters and Nice Sprites | 2010 | I
Clean Bandit | Rather Be | 2014 | G e | pop
Alan Walker | Faded | 2015 | I e
Kungs | This Girl | 2016 | I e
Fred again.. | Delilah (pull me out of this) | 2022 | I e
Joel Corry | Head & Heart | 2020 | I e
Bob Sinclar | World, Hold On | 2006 | H e
David Guetta | I'm Good (Blue) | 2022 | I e | pop | Bebe Rexha
Purple Disco Machine | Hypnotized | 2020 | I e
Kavinsky | Zenith | 2022 | I e
Justice | Neverender | 2024 | G e | | Tame Impala
Peggy Gou | (It Goes Like) Nanana | 2023 | F e
Meduza | Lose Control | 2019 | G e
Acraze | Do It to It | 2021 | I e
Giorgio Moroder | Chase | 1978 | I
Space | Magic Fly | 1977 | I
Yazoo | Don't Go | 1982 | G e | pop
Inner City | Good Life | 1988 | G e
Black Box | Ride on Time | 1989 | G e
Crystal Waters | Gypsy Woman (She's Homeless) | 1991 | F e
La Bouche | Be My Lover | 1995 | G e
Culture Beat | Mr. Vain | 1993 | G e
Snap! | The Power | 1990 | G e
Dr. Alban | It's My Life | 1992 | H e
Captain Hollywood Project | More and More | 1992 | G e
Fatboy Slim | Praise You | 1998 | I e
ATB | 9 PM (Till I Come) | 1998 | I
Zombie Nation | Kernkraft 400 | 1999 | I
Röyksopp | Eple | 2001 | I
Moloko | Sing It Back | 1999 | G e
Mylo | Drop the Pressure | 2004 | I e
Vitalic | Poney Part 1 | 2001 | I
Bob Sinclar | Rock This Party (Everybody Dance Now) | 2006 | H e | fete
Laurent Wolf | No Stress | 2008 | I e
Deadmau5 | Ghosts 'n' Stuff | 2008 | I e
Robyn | Dancing on My Own | 2010 | F e | pop
Stromae | Te quiero | 2010 | H f | rap
Flume | Never Be Like You | 2016 | I e
Disclosure | Latch | 2012 | G e | | Sam Smith
Duke Dumont | I Got U | 2014 | I e
Robin Schulz | Prayer in C | 2014 | I e | | Lilly Wood and the Prick
Lost Frequencies | Are You with Me | 2014 | I e
DJ Snake | Turn Down for What | 2013 | I e | | Lil Jon
DJ Snake | Taki Taki | 2018 | I x | monde | Ozuna, Selena Gomez, Cardi B
Petit Biscuit | Sunset Lover | 2015 | I
M83 | Midnight City | 2011 | G e
The Chainsmokers | Closer | 2016 | G e | pop | Halsey
Marshmello | Alone | 2016 | I e
Fisher | Losing It | 2018 | I e
Gesaffelstein | Pursuit | 2013 | I
Regard | Ride It | 2019 | I e
ATB | Your Love (9PM) | 2021 | I e | | Topic
Tiësto | The Business | 2020 | I e
Eliza Rose | B.O.T.A. (Baddest of Them All) | 2022 | F e
Mau P | Drugs from Amsterdam | 2022 | I e
== hardcore
Black Flag | Rise Above | 1981 | G e
Dead Kennedys | Holiday in Cambodia | 1980 | G e | rock
Minor Threat | Straight Edge | 1981 | G e
Bad Brains | Banned in D.C. | 1982 | G e
Suicidal Tendencies | Institutionalized | 1983 | G e | metal
Agnostic Front | Victim in Pain | 1984 | G e
Gorilla Biscuits | Start Today | 1989 | G e
Rotterdam Termination Source | Poing | 1992 | G i
The Prodigy | Out of Space | 1992 | G e | electro
Scooter | Hyper Hyper | 1994 | G e | electro
Marusha | Somewhere Over the Rainbow | 1994 | F e
Charly Lownoise & Mental Theo | Wonderful Days | 1994 | G e
Paul Elstak | Luv U More | 1995 | I e
Paul Elstak | Rainbow in the Sky | 1995 | I e
Technohead | I Wanna Be a Hippy | 1995 | G e
Dune | Hardcore Vibes | 1995 | G e
Party Animals | Have You Ever Been Mellow | 1996 | G e
Blümchen | Herz an Herz | 1995 | F x | pop
Sick of It All | Step Down | 1994 | G e
Madball | Set It Off | 1994 | G e
Biohazard | Punishment | 1992 | G e | metal
Refused | New Noise | 1998 | G e
Scooter | Maria (I Like It Loud) | 2003 | G e | electro
Showtek | FTS | 2007 | G e
Jeckyll & Hyde | Freefall | 2007 | G e
Mondotek | Alive | 2007 | G e | electro
Evil Activities | Nobody Said It Was Easy | 2003 | I e
Hatebreed | I Will Be Heard | 2002 | G e | metal
Angerfist | Raise Your Fist | 2005 | I e
Dropkick Murphys | I'm Shipping Up to Boston | 2005 | G e | rock
Da Tweekaz | Jägermeister | 2017 | G e
Dr. Peacock | Trip to Ireland | 2014 | I e
Headhunterz | Dragonborn | 2012 | I e
Turnstile | Blackout | 2021 | G e | rock
Knocked Loose | Suffocate | 2024 | G e | metal | Poppy
Turnstile | Never Enough | 2025 | G e | rock
Neophyte | Braincracking | 1998 | G e
Angerfist | Street Fighter | 2016 | I e
The Prodigy | Charly | 1991 | G e | electro
SL2 | On a Ragga Tip | 1992 | G e | electro
Altern-8 | Activ-8 (Come with Me) | 1991 | G e | electro
Scooter | How Much Is the Fish? | 1998 | G e | electro fete
Scooter | Nessaja | 2002 | G e | electro
Bodyrox | Yeah Yeah | 2006 | G e | electro
D-Block & S-te-Fan | Ghost Stories | 2020 | G e
Sefa | Going Under | 2019 | I e
Brennan Heart | Imaginary | 2012 | I e
Wildstylez | Year of Summer | 2012 | I e
Zany | Pillz | 2002 | I e
Pat B | Jumpstyle | 2007 | I e
Black Flag | TV Party | 1981 | G e
Bad Religion | American Jesus | 1993 | G e | rock
Rancid | Time Bomb | 1995 | G e | rock
Pennywise | Bro Hymn | 1991 | G e | rock
Misfits | Last Caress | 1980 | G e
Discharge | Hear Nothing See Nothing Say Nothing | 1982 | G e
Converge | Concubine | 2001 | G e | metal
Rise Against | Savior | 2008 | G e | rock
Parkway Drive | Vice Grip | 2015 | G e | metal
Les $heriff | Pan ! dans la lune ! | 1988 | G f
== rap
The Sugarhill Gang | Rapper's Delight | 1979 | G e
Run-DMC | It's Tricky | 1986 | G e
Public Enemy | Fight the Power | 1989 | G e
N.W.A | Straight Outta Compton | 1988 | G e
Benny B | Vous êtes fous ! | 1990 | G f
MC Solaar | Bouge de là | 1990 | H f
MC Solaar | Caroline | 1991 | H f
IAM | Je danse le Mia | 1993 | G f
IAM | Petit frère | 1997 | G f
Suprême NTM | Laisse pas traîner ton fils | 1998 | G f
Ménélik | Bye Bye | 1997 | H f
Alliance Ethnik | Respect | 1995 | G f
Doc Gynéco | Nirvana | 1996 | H f
2Pac | California Love | 1995 | H e | | Dr. Dre
The Notorious B.I.G. | Juicy | 1994 | H e
Coolio | Gangsta's Paradise | 1995 | H e
Fugees | Ready or Not | 1996 | G e | soul
Will Smith | Gettin' Jiggy wit It | 1997 | H e
Vanilla Ice | Ice Ice Baby | 1990 | H e
MC Hammer | U Can't Touch This | 1990 | H e
Eminem | Lose Yourself | 2002 | H e
Eminem | Without Me | 2002 | H e
50 Cent | In da Club | 2003 | H e
OutKast | Hey Ya! | 2003 | G e | pop
Snoop Dogg | Drop It Like It's Hot | 2004 | H e | | Pharrell Williams
Diam's | La Boulette | 2006 | F f
Diam's | DJ | 2003 | F f
113 | Tonton du bled | 1999 | G f
Booba | Boulbi | 2006 | H f
Kanye West | Stronger | 2007 | H e
Stromae | Alors on danse | 2009 | H f | electro
JAY-Z | Empire State of Mind | 2009 | H e | | Alicia Keys
Drake | Hotline Bling | 2015 | H e
Kendrick Lamar | HUMBLE. | 2017 | H e
Macklemore & Ryan Lewis | Can't Hold Us | 2011 | G e
Orelsan | Basique | 2017 | H f
Orelsan | La Terre est ronde | 2011 | H f
Sexion d'Assaut | Avant qu'elle parte | 2012 | G f
Maître Gims | Sapés comme jamais | 2015 | H f
Soprano | En feu | 2016 | H f
Bigflo & Oli | Dommage | 2017 | G f
Nekfeu | On verra | 2015 | H f
PNL | Au DD | 2019 | G f
Lil Nas X | Old Town Road | 2019 | H e | country
Travis Scott | SICKO MODE | 2018 | H e
13 Organisé | Bande organisée | 2020 | G f | | Jul, SCH, Soso Maness
Orelsan | L'Odeur de l'essence | 2021 | H f
Kendrick Lamar | Not Like Us | 2024 | H e
Jack Harlow | First Class | 2022 | H e
Doja Cat | Paint the Town Red | 2023 | F e
Gazo | DIE | 2022 | H f
Grandmaster Flash & the Furious Five | The Message | 1982 | G e
LL Cool J | Mama Said Knock You Out | 1990 | H e
Beastie Boys | Intergalactic | 1998 | G e
House of Pain | Jump Around | 1992 | G e
Cypress Hill | Insane in the Brain | 1993 | G e
Salt-N-Pepa | Push It | 1987 | G e
Snoop Dogg | What's My Name? | 1993 | H e
Dr. Dre | Still D.R.E. | 1999 | H e | | Snoop Dogg
Eminem | The Real Slim Shady | 2000 | H e
Missy Elliott | Get Ur Freak On | 2001 | F e
Nelly | Hot in Herre | 2002 | H e
M.I.A. | Paper Planes | 2007 | F e
Kanye West | Gold Digger | 2005 | H e | | Jamie Foxx
Lil Wayne | A Milli | 2008 | H e
Nicki Minaj | Super Bass | 2010 | F e | pop
Cardi B | Bodak Yellow | 2017 | F e
Post Malone | rockstar | 2017 | H e | | 21 Savage
Drake | God's Plan | 2018 | H e
Assassin | Shoota Babylone | 1995 | G f
IAM | L'Empire du côté obscur | 1997 | G f
Suprême NTM | Ma Benz | 1998 | G f
Fonky Family | Art de rue | 2001 | G f
Oxmo Puccino | L'enfant seul | 1998 | H f
Rohff | Qui est l'exemple ? | 2001 | H f
Sinik | Autodestruction | 2006 | H f
Kery James | Banlieusards | 2008 | H f
La Fouine | Du ferme | 2009 | H f
Manau | La Tribu de Dana | 1998 | G f
Passi | Je zappe et je mate | 1997 | H f
Black M | Sur ma route | 2014 | H f | pop
Maître Gims | Bella | 2013 | H f | pop
Damso | Macarena | 2017 | H f
Niska | Réseaux | 2017 | H f
Lomepal | Trop beau | 2018 | H f
Vald | Désaccordé | 2018 | H f
Ninho | La vie qu'on mène | 2019 | H f
SCH | Marché noir | 2021 | H f
Tiakola | Meuda | 2022 | H f
Werenoi | Laboratoire | 2023 | H f
== soul
Aretha Franklin | Respect | 1967 | F e
Stevie Wonder | Superstition | 1972 | H e
Bill Withers | Ain't No Sunshine | 1971 | H e
Earth, Wind & Fire | September | 1978 | G e
Gloria Gaynor | I Will Survive | 1978 | F e
Chic | Le Freak | 1978 | G e
Village People | Y.M.C.A. | 1978 | G e | pop fete
Marvin Gaye | Sexual Healing | 1982 | H e
Lionel Richie | All Night Long (All Night) | 1983 | H e
Stevie Wonder | I Just Called to Say I Love You | 1984 | H e | pop
Prince | Purple Rain | 1984 | H e | rock
Prince | Kiss | 1986 | H e | pop
Tina Turner | What's Love Got to Do with It | 1984 | F e | pop
Kool & the Gang | Celebration | 1980 | G e | fete
Diana Ross | Upside Down | 1980 | F e
Imagination | Just an Illusion | 1982 | G e
Whitney Houston | I Will Always Love You | 1992 | F e | pop
TLC | Waterfalls | 1994 | G e
Destiny's Child | Say My Name | 1999 | G e
Jamiroquai | Virtual Insanity | 1996 | G e
Mariah Carey | All I Want for Christmas Is You | 1994 | F e | pop noel
Boyz II Men | End of the Road | 1992 | G e
Lauryn Hill | Doo Wop (That Thing) | 1998 | F e | rap
Beyoncé | Crazy in Love | 2003 | F e | pop | JAY-Z
Beyoncé | Single Ladies (Put a Ring on It) | 2008 | F e | pop
Alicia Keys | Fallin' | 2001 | F e
Amy Winehouse | Rehab | 2006 | F e
Amy Winehouse | Back to Black | 2006 | F e
Usher | Yeah! | 2004 | H e | rap | Lil Jon
Gnarls Barkley | Crazy | 2006 | G e
Black Eyed Peas | I Gotta Feeling | 2009 | G e | pop fete
Duffy | Mercy | 2008 | F e | pop
Mark Ronson | Uptown Funk | 2014 | H e | pop | Bruno Mars
Sam Smith | Stay with Me | 2014 | H e | pop
John Legend | All of Me | 2013 | H e | pop
Aloe Blacc | I Need a Dollar | 2010 | H e
Silk Sonic | Leave the Door Open | 2021 | G e | | Bruno Mars
SZA | Kill Bill | 2022 | F e
Beyoncé | CUFF IT | 2022 | F e | pop
Steve Lacy | Bad Habit | 2022 | H e
James Brown | I Got You (I Feel Good) | 1965 | H e
James Brown | Get Up (I Feel Like Being a) Sex Machine | 1970 | H e
Otis Redding | (Sittin' On) The Dock of the Bay | 1968 | H e
Marvin Gaye | Ain't No Mountain High Enough | 1967 | H e | | Tammi Terrell
The Jackson 5 | I Want You Back | 1969 | G e | pop
The Jackson 5 | ABC | 1970 | G e | pop
The Supremes | You Can't Hurry Love | 1966 | G e | pop
The Temptations | My Girl | 1964 | G e
Ben E. King | Stand by Me | 1961 | H e
Percy Sledge | When a Man Loves a Woman | 1966 | H e
Barry White | You're the First, the Last, My Everything | 1974 | H e
Donna Summer | Hot Stuff | 1979 | F e | rock
Sister Sledge | We Are Family | 1979 | G e
Earth, Wind & Fire | Boogie Wonderland | 1979 | G e
Lipps Inc. | Funkytown | 1980 | G e | electro
The Weather Girls | It's Raining Men | 1982 | G e
Irene Cara | Fame | 1980 | F e | pop
The Pointer Sisters | I'm So Excited | 1982 | G e | pop
Cameo | Word Up! | 1986 | G e
Tina Turner | The Best | 1989 | F e | rock
Janet Jackson | Rhythm Nation | 1989 | F e
Terence Trent D'Arby | Wishing Well | 1987 | H e
Seal | Kiss from a Rose | 1994 | H e | pop
Des'ree | You Gotta Be | 1994 | F e
Jamiroquai | Cosmic Girl | 1996 | G e
Lauryn Hill | Ex-Factor | 1998 | F e
Macy Gray | I Try | 1999 | F e
Alicia Keys | No One | 2007 | F e
Ne-Yo | So Sick | 2005 | H e
Ben l'Oncle Soul | Soulman | 2010 | H f
Tribal Jam | Remise de peine | 2001 | G f
Matt Pokora | Juste un instant | 2008 | H f | pop
Bruno Mars | That's What I Like | 2016 | H e | pop
Childish Gambino | Redbone | 2016 | H e
Khalid | Location | 2016 | H e
Tems | Free Mind | 2020 | F e
Victoria Monét | On My Mama | 2023 | F e
== variete
Claude François | Alexandrie Alexandra | 1977 | H f | soul fete
Michel Sardou | La Maladie d'amour | 1973 | H f
Joe Dassin | Les Champs-Élysées | 1969 | H f
Johnny Hallyday | Que je t'aime | 1969 | H f | rock
France Gall | Il jouait du piano debout | 1980 | F f | pop
France Gall | Ella, elle l'a | 1987 | F f | pop
Jacques Brel | Ne me quitte pas | 1959 | H f
Édith Piaf | Non, je ne regrette rien | 1960 | F f
Charles Aznavour | La Bohème | 1965 | H f
Dalida | Gigi l'amoroso | 1974 | F f
Francis Cabrel | Je l'aime à mourir | 1979 | H f
Serge Gainsbourg | La Javanaise | 1963 | H f
Michel Polnareff | On ira tous au paradis | 1972 | H f
Michel Sardou | Les Lacs du Connemara | 1981 | H f | fete
Jean-Jacques Goldman | Quand la musique est bonne | 1982 | H f | rock
Jean-Jacques Goldman | Envole-moi | 1984 | H f | rock
Daniel Balavoine | L'Aziza | 1985 | H f | pop
Mylène Farmer | Libertine | 1986 | F f | pop
Mylène Farmer | Sans contrefaçon | 1987 | F f | pop
Renaud | Mistral gagnant | 1985 | H f
Desireless | Voyage, voyage | 1986 | F f | pop electro
Images | Les Démons de minuit | 1986 | G f | pop fete
Gold | Capitaine abandonné | 1985 | G f | pop
Partenaire particulier | Partenaire particulier | 1985 | G f | pop fete
Jeanne Mas | En rouge et noir | 1986 | F f | pop
Les Rita Mitsouko | Marcia Baïla | 1984 | G f | pop rock
Début de soirée | Nuit de folie | 1988 | G f | pop fete
Vanessa Paradis | Joe le taxi | 1987 | F f | pop
Alain Bashung | Gaby oh Gaby | 1980 | H f | rock
Patrick Bruel | Casser la voix | 1989 | H f
Lio | Banana Split | 1979 | F f | pop
Johnny Hallyday | Allumer le feu | 1998 | H f | rock
Mylène Farmer | Désenchantée | 1991 | F f | pop
Céline Dion | Pour que tu m'aimes encore | 1995 | F f | pop
Pascal Obispo | Lucie | 1996 | H f | pop
Zazie | Je suis un homme | 2007 | F f | pop
Khaled | Aïcha | 1996 | H f | monde
Florent Pagny | Savoir aimer | 1997 | H f
Lara Fabian | Je t'aime | 1996 | F f
Patricia Kaas | Il me dit que je suis belle | 1993 | F f
Garou, Daniel Lavoie & Patrick Fiori | Belle | 1998 | G f | pop | Garou, Patrick Fiori
Larusso | Tu m'oublieras | 1998 | F f | pop
Ophélie Winter | Dieu m'a donné la foi | 1995 | F f | pop
Alizée | Moi... Lolita | 2000 | F f | pop
Calogero | En apesanteur | 2002 | H f | pop
Bénabar | Le Dîner | 2005 | H f
Raphaël | Caravane | 2005 | H f | rock
Kyo | Dernière danse | 2003 | G f | rock
Tryo | L'Hymne de nos campagnes | 1998 | G f | monde
Christophe Maé | On s'attache | 2007 | H f | pop
Corneille | Parce qu'on vient de loin | 2002 | H f | soul
Olivia Ruiz | La Femme chocolat | 2005 | F f
Nâdiya | Et c'est parti... | 2004 | F f | pop
Leslie | Sobri (notre destin) | 2006 | F f | soul | Amine
Grégoire | Toi + Moi | 2008 | H f | pop
Christine and the Queens | Christine | 2014 | F f | pop
Stromae | Papaoutai | 2013 | H f | electro pop
Stromae | Formidable | 2013 | H f | pop
Zaz | Je veux | 2010 | F f
Indila | Dernière Danse | 2013 | F f | pop
Louane | Avenir | 2014 | F f | pop
Vianney | Je m'en vais | 2016 | H f | pop
Angèle | Balance ton quoi | 2018 | F f | pop
Kendji Girac | Color Gitano | 2014 | H f | monde
Amir | J'ai cherché | 2016 | H f | pop eurovision
Clara Luciani | La Grenade | 2018 | F f | pop
Aya Nakamura | Djadja | 2018 | F f | pop soul
Slimane | Mon amour | 2023 | H f | pop eurovision
Clara Luciani | Le Reste | 2021 | F f | pop
Juliette Armanet | Le Dernier Jour du disco | 2021 | F f | pop
Stromae | L'enfer | 2022 | H f | pop
Barbara Pravi | Voilà | 2020 | F f | eurovision
Santa | Popcorn salé | 2023 | F f | pop
Pierre Garnier | Ceux qu'on était | 2024 | H f | pop
Zaho de Sagazan | La Symphonie des éclairs | 2023 | F f | electro
Angèle | Bruxelles je t'aime | 2021 | F f | pop
Vitaa & Slimane | Ça va ça vient | 2019 | G f | pop
Françoise Hardy | Tous les garçons et les filles | 1962 | F f
Jacques Dutronc | Et moi, et moi, et moi | 1966 | H f | rock
Nino Ferrer | Le Sud | 1975 | H f
Nino Ferrer | Les Cornichons | 1966 | H f
Georges Brassens | Les Copains d'abord | 1964 | H f
Barbara | L'Aigle noir | 1970 | F f
Léo Ferré | Avec le temps | 1971 | H f
Jean Ferrat | La Montagne | 1964 | H f
Joe Dassin | L'Été indien | 1975 | H f
Claude François | Cette année-là | 1976 | H f | soul
Mike Brant | Laisse-moi t'aimer | 1970 | H f
Julien Clerc | Ma préférence | 1978 | H f
Alain Souchon | Allô maman bobo | 1977 | H f
Alain Souchon | Foule sentimentale | 1993 | H f
Véronique Sanson | Amoureuse | 1972 | F f
Nicole Croisille | Une femme avec toi | 1975 | F f
Gérard Lenorman | La Ballade des gens heureux | 1975 | H f
Nicoletta | Mamy Blue | 1971 | F f
Christophe | Aline | 1965 | H f
Eddy Mitchell | Couleur menthe à l'eau | 1980 | H f
Pierre Bachelet | Les Corons | 1982 | H f
Michel Berger | La Groupie du pianiste | 1980 | H f | pop
Michel Berger | Le Paradis blanc | 1990 | H f | pop
Daniel Balavoine | Le Chanteur | 1978 | H f | pop
Étienne Daho | Week-end à Rome | 1984 | H f | pop
Axel Bauer | Cargo de nuit | 1983 | H f | rock
Marc Lavoine | Elle a les yeux revolver | 1985 | H f | pop
Jean-Jacques Goldman | Je te donne | 1985 | H f | rock | Michael Jones
Jean-Jacques Goldman | Il suffira d'un signe | 1981 | H f | rock
Philippe Lafontaine | Cœur de loup | 1989 | H f | pop
Maurane | Sur un prélude de Bach | 1991 | F f
Jacques Higelin | Tombé du ciel | 1988 | H f | rock
Francis Cabrel | Petite Marie | 1977 | H f
Francis Cabrel | La Corrida | 1994 | H f
Liane Foly | Au fur et à mesure | 1990 | F f | jazz
Dany Brillant | Suzette | 1991 | H f | jazz
Roch Voisine | Hélène | 1989 | H f | pop
Teri Moïse | Les Poèmes de Michelle | 1996 | F f | soul
Axelle Red | Sensualité | 1993 | F f | soul
Native | Si la vie demande ça | 1993 | G f | soul
Pow woW | Le Chat | 1992 | G f
Les Innocents | L'Autre Finistère | 1992 | G f | pop
Zebda | Tomber la chemise | 1998 | G f | fete
Les Négresses Vertes | Voilà l'été | 1989 | G f | fete
Lynda Lemay | Le Plus Fort c'est mon père | 1998 | F f
De Palmas | J'en rêve encore | 2000 | H f | rock
Jenifer | Au soleil | 2002 | F f | pop
Nolwenn Leroy | Cassé | 2003 | F f | pop
Nolwenn Leroy | Tri martolod | 2010 | F x | monde
Vincent Delerm | Fanny Ardant et moi | 2002 | H f
Lorie | Près de moi | 2001 | F f | pop
Grand Corps Malade | Saint-Denis | 2006 | H f
Renan Luce | Les Voisines | 2006 | H f
Cœur de pirate | Comme des enfants | 2008 | F f | pop
Camille | Ta douleur | 2005 | F f | pop
Joyce Jonathan | Je ne sais pas | 2010 | F f | pop
Fréro Delavega | Le Chant des sirènes | 2015 | G f | pop
Boulevard des Airs | Emmène-moi | 2015 | G f | pop
Julien Doré | Le Lac | 2016 | H f | pop
Julien Doré | Paris-Seychelles | 2013 | H f | pop
Vianney | Pas là | 2014 | H f | pop
Gauvain Sers | Pourvu | 2017 | H f
Hoshi | Ta marinière | 2017 | F f | pop
Eddy de Pretto | Kid | 2017 | H f
Gaëtan Roussel | Help Myself (Nous ne faisons que passer) | 2010 | H f | pop
Brigitte | Battez-vous | 2011 | G f | pop
Pomme | je sais pas danser | 2020 | F f | pop
Patrick Fiori | Les Gens qu'on aime | 2017 | H f
Tayc | Le Temps | 2020 | H f | soul
Hervé | Si bien du mal | 2020 | H f | electro
Feu! Chatterton | Monde nouveau | 2021 | G f | rock
Aliocha Schneider | Ensemble | 2023 | H f | pop
Helena | Summer Body | 2024 | F f | pop
== monde
Bob Marley & the Wailers | No Woman, No Cry | 1974 | G e
Bob Marley & the Wailers | Could You Be Loved | 1980 | G e
UB40 | Red Red Wine | 1983 | G e | pop
Kassav' | Zouk la sé sèl médikaman nou ni | 1984 | G x
Kaoma | Lambada | 1989 | G x | pop fete
La Compagnie Créole | C'est bon pour le moral | 1983 | G f | variete fete
Gipsy Kings | Bamboléo | 1987 | G x
Alpha Blondy | Brigadier Sabari | 1982 | H x
Johnny Clegg & Savuka | Asimbonanga | 1987 | G x
Los del Río | Macarena | 1993 | G x | pop fete
Manu Chao | Bongo Bong | 1998 | H x
Buena Vista Social Club | Chan Chan | 1997 | G x
Lou Bega | Mambo No. 5 (A Little Bit of...) | 1999 | H e | pop fete
Shaggy | It Wasn't Me | 2000 | H e | pop
Sean Paul | Get Busy | 2002 | H e | rap
Magic System | 1er Gaou | 1999 | G f | fete
Daddy Yankee | Gasolina | 2004 | H x | rap
Amadou & Mariam | Sénégal Fast Food | 2004 | G f | | Manu Chao
Sinsemilia | Tout le bonheur du monde | 2004 | G f | variete
Luis Fonsi | Despacito | 2017 | H x | pop fete | Daddy Yankee
Bad Bunny | Tití me preguntó | 2022 | H x | rap
Magic! | Rude | 2013 | G e | pop
Burna Boy | Last Last | 2022 | H e | rap
Rema | Calm Down | 2022 | H e | pop
ROSALÍA | DESPECHÁ | 2022 | F x | pop
Karol G | Si antes te hubiera conocido | 2024 | F x
Shakira | Waka Waka (This Time for Africa) | 2010 | F e | pop fete
Harry Belafonte | Banana Boat (Day-O) | 1956 | H e
Jimmy Cliff | The Harder They Come | 1972 | H e
Bob Marley & the Wailers | Three Little Birds | 1977 | G e
Bob Marley & the Wailers | Buffalo Soldier | 1983 | G e
Eddy Grant | Electric Avenue | 1982 | H e | pop
Inner Circle | Sweat (A La La La La Long) | 1992 | G e | pop
Ini Kamoze | Here Comes the Hotstepper | 1994 | H e | rap
Big Mountain | Baby, I Love Your Way | 1994 | G e | pop
Pierpoljak | Je sais pas jouer | 1998 | H f
Tonton David | Chacun sa route | 1994 | H f
Mory Kanté | Yéké yéké | 1987 | H x | electro
Youssou N'Dour | 7 Seconds | 1994 | H e | pop | Neneh Cherry
Santana | Smooth | 1999 | G e | rock | Rob Thomas
Santana | Oye Como Va | 1970 | G x | rock
Celia Cruz | La vida es un carnaval | 1998 | F x
Cesária Évora | Sodade | 1992 | F x
Andrea Bocelli | Con te partirò | 1995 | H x
Umberto Tozzi | Ti amo | 1977 | H x | variete
Umberto Tozzi | Gloria | 1979 | H x | variete
Eros Ramazzotti | Una storia importante | 1985 | H x
Ricchi e Poveri | Sarà perché ti amo | 1981 | G x | fete
Al Bano et Romina Power | Felicità | 1982 | G x | fete
Paolo Conte | Via con me | 1981 | H x | jazz
Rachid Taha | Ya Rayah | 1997 | H x
Faudel | Tellement N'brick | 1997 | H f
Khaled | Didi | 1992 | H x
Khaled | C'est la vie | 2012 | H f | fete
Juanes | La camisa negra | 2004 | H x | rock
Sergio Mendes | Mas que nada | 1966 | G x
Damian Marley | Welcome to Jamrock | 2005 | H e
Diana King | Shy Guy | 1995 | F e | soul
Yuri Buenaventura | Ne me quitte pas | 1996 | H f
Enrique Iglesias | Bailando | 2014 | H x | pop
J Balvin | Mi Gente | 2017 | H x | electro | Willy William
Maluma | Hawái | 2020 | H x
Bizarrap | Shakira: Bzrp Music Sessions, Vol. 53 | 2023 | I x | electro | Shakira
Ckay | Love Nwantiti | 2019 | H e
Tyla | Water | 2023 | F e | soul
Wizkid | Essence | 2020 | H e | soul | Tems
Dadju | Reine | 2017 | H f | soul
== classique
Ludwig van Beethoven | la 5e Symphonie | 1808 | C | | | beethoven symphony no 5 allegro con brio | symphon 5
Ludwig van Beethoven | la Lettre à Élise | 1810 | C | | | beethoven fur elise | elise
Ludwig van Beethoven | la Sonate au clair de lune | 1801 | C | | | beethoven moonlight sonata adagio sostenuto | moonlight
Ludwig van Beethoven | l'Ode à la joie (9e Symphonie) | 1824 | C | | | beethoven symphony no 9 ode to joy orchestra | joy 9
Wolfgang Amadeus Mozart | la Petite Musique de nuit | 1787 | C | | | mozart eine kleine nachtmusik allegro | kleine nachtmusik
Wolfgang Amadeus Mozart | la Marche turque | 1784 | C | | | mozart piano sonata no 11 rondo alla turca | turca
Wolfgang Amadeus Mozart | le Lacrimosa du Requiem | 1791 | C | | | mozart requiem lacrimosa | lacrimosa
Wolfgang Amadeus Mozart | la 40e Symphonie | 1788 | C | | | mozart symphony no 40 molto allegro | 40
Antonio Vivaldi | Le Printemps (Les Quatre Saisons) | 1725 | C | | | vivaldi four seasons spring allegro | spring
Antonio Vivaldi | L'Hiver (Les Quatre Saisons) | 1725 | C | | | vivaldi four seasons winter allegro non molto | winter
Jean-Sébastien Bach | la Toccata et fugue en ré mineur | 1708 | C | | | bach toccata and fugue in d minor bwv 565 toccata organ | toccata 565
Jean-Sébastien Bach | le Prélude de la Suite pour violoncelle n° 1 | 1720 | C | | | bach cello suite no 1 prelude | cello suite 1
Piotr Ilitch Tchaïkovski | Le Lac des cygnes | 1877 | C | | | tchaikovsky swan lake scene | swan
Piotr Ilitch Tchaïkovski | la Danse de la fée Dragée (Casse-Noisette) | 1892 | C | | | tchaikovsky nutcracker dance of the sugar plum fairy | sugar
Maurice Ravel | le Boléro | 1928 | C | | | ravel bolero | bolero
Claude Debussy | Clair de lune | 1905 | C | | | debussy clair de lune | clair lune
Georges Bizet | la Habanera (Carmen) | 1875 | C | | | bizet carmen habanera | carmen
Edvard Grieg | Dans l'antre du roi de la montagne | 1875 | C | | | grieg in the hall of the mountain king | mountain
Edvard Grieg | Au matin (Peer Gynt) | 1875 | C | | | grieg peer gynt morning mood | morning
Richard Wagner | La Chevauchée des Walkyries | 1870 | C | | | wagner ride of the valkyries | valkyr
Johann Strauss II | Le Beau Danube bleu | 1867 | C | | | strauss blue danube waltz wiener philharmoniker | danube
Carl Orff | O Fortuna (Carmina Burana) | 1937 | C | | | carl orff carmina burana o fortuna | o_fortuna
Johann Pachelbel | le Canon en ré majeur | 1690 | C | | | pachelbel canon in d | canon
Frédéric Chopin | la Valse minute | 1847 | C | | | chopin waltz op 64 no 1 minute | 64
Frédéric Chopin | le Nocturne n° 2, opus 9 | 1832 | C | | | chopin nocturne op 9 no 2 | nocturne 9 2
Erik Satie | la Gymnopédie n° 1 | 1888 | C | | | satie gymnopedie no 1 | gymnop 1
Giuseppe Verdi | La donna è mobile (Rigoletto) | 1851 | C | | | verdi rigoletto la donna e mobile pavarotti | donna mobile
Gioachino Rossini | l'ouverture de Guillaume Tell | 1829 | C | | | rossini william tell overture | tell
Antonín Dvořák | la Symphonie du Nouveau Monde | 1893 | C | | | dvorak symphony no 9 new world allegro con fuoco | new world
Camille Saint-Saëns | Le Cygne (Le Carnaval des animaux) | 1886 | C | | | saint-saens carnival of the animals the swan | swan
Camille Saint-Saëns | l'Aquarium (Le Carnaval des animaux) | 1886 | C | | | saint-saens carnival of the animals aquarium | aquarium
Johannes Brahms | la Danse hongroise n° 5 | 1869 | C | | | brahms hungarian dance no 5 | hungar 5
Jacques Offenbach | le Cancan (Orphée aux Enfers) | 1858 | C | | | offenbach can can orpheus | can
Georg Friedrich Haendel | l'Alléluia du Messie | 1741 | C | | | handel messiah hallelujah | hallelujah
Aram Khatchatourian | la Danse du sabre | 1942 | C | | | khachaturian sabre dance | sabre
Nikolaï Rimski-Korsakov | Le Vol du bourdon | 1900 | C | | | rimsky-korsakov flight of the bumblebee | bumble
Sergueï Prokofiev | la Danse des chevaliers (Roméo et Juliette) | 1935 | C | | | prokofiev dance of the knights romeo juliet | knights
Richard Strauss | Ainsi parlait Zarathoustra | 1896 | C | | | strauss also sprach zarathustra | zarathustra
Franz Schubert | l'Ave Maria | 1825 | C | | | schubert ave maria | ave
Marc-Antoine Charpentier | le Prélude du Te Deum | 1690 | C | | | charpentier te deum prelude | te deum
== jazz
Louis Armstrong | What a Wonderful World | 1967 | H e
Louis Armstrong | La Vie en rose | 1950 | H e
Ella Fitzgerald | Dream a Little Dream of Me | 1950 | F e | | Louis Armstrong
Ella Fitzgerald | Summertime | 1958 | F e | | Louis Armstrong
Frank Sinatra | Fly Me to the Moon | 1964 | H e
Frank Sinatra | My Way | 1969 | H e | pop
Frank Sinatra | Theme from New York, New York | 1980 | H e
Nina Simone | Feeling Good | 1965 | F e | soul
Nina Simone | My Baby Just Cares for Me | 1959 | F e
Billie Holiday | Blue Moon | 1952 | F e
Miles Davis | So What | 1959 | I
Dave Brubeck | Take Five | 1959 | I
Duke Ellington | Take the "A" Train | 1941 | I
Glenn Miller | In the Mood | 1939 | I
Benny Goodman | Sing, Sing, Sing | 1937 | I
Django Reinhardt | Minor Swing | 1937 | I
John Coltrane | My Favorite Things | 1961 | I
Stan Getz | The Girl from Ipanema | 1964 | G e | monde | Astrud Gilberto
Nat King Cole | L-O-V-E | 1965 | H e
Dean Martin | Sway | 1954 | H e
Dean Martin | That's Amore | 1953 | H e
Tony Bennett | I Left My Heart in San Francisco | 1962 | H e
Peggy Lee | Fever | 1958 | F e
Etta James | At Last | 1960 | F e | soul
Ray Charles | Hit the Road Jack | 1961 | H e | soul
Ray Charles | Georgia on My Mind | 1960 | H e | soul
B.B. King | The Thrill Is Gone | 1969 | H e
John Lee Hooker | Boom Boom | 1962 | H e
Muddy Waters | Mannish Boy | 1955 | H e
Howlin' Wolf | Smokestack Lightnin' | 1956 | H e
Elvis Presley | Jailhouse Rock | 1957 | H e | rock
Elvis Presley | Hound Dog | 1956 | H e | rock
Elvis Presley | Can't Help Falling in Love | 1961 | H e | pop
Chuck Berry | Johnny B. Goode | 1958 | H e | rock
Little Richard | Tutti Frutti | 1955 | H e | rock
Jerry Lee Lewis | Great Balls of Fire | 1957 | H e | rock
Bill Haley & His Comets | Rock Around the Clock | 1954 | G e | rock
Eddie Cochran | Summertime Blues | 1958 | H e | rock
Ritchie Valens | La Bamba | 1958 | H x | rock
Bobby McFerrin | Don't Worry, Be Happy | 1988 | H e | pop
Herbie Hancock | Cantaloupe Island | 1964 | I
Stray Cats | Rock This Town | 1981 | G e | rock
Norah Jones | Don't Know Why | 2002 | F e | pop
Diana Krall | The Look of Love | 2001 | F e
Michael Bublé | Feeling Good | 2005 | H e | pop
Michael Bublé | Haven't Met You Yet | 2009 | H e | pop
Jamie Cullum | What a Difference a Day Made | 2003 | H e
Melody Gardot | Baby I'm a Fool | 2009 | F e
Caravan Palace | Lone Digger | 2015 | G e | electro
Caravan Palace | Jolie Coquine | 2008 | G f | electro
Parov Stelar | Booty Swing | 2012 | I | electro
Gregory Porter | Liquid Spirit | 2013 | H e | soul
Laufey | From the Start | 2023 | F e | pop
Lady Gaga | Bang Bang (My Baby Shot Me Down) | 2014 | F e
Us3 | Cantaloop (Flip Fantasia) | 1993 | G e | rap
== country
Johnny Cash | Ring of Fire | 1963 | H e
Johnny Cash | Hurt | 2002 | H e | rock
Johnny Cash | I Walk the Line | 1956 | H e
Dolly Parton | Jolene | 1973 | F e
Dolly Parton | 9 to 5 | 1980 | F e | pop
John Denver | Take Me Home, Country Roads | 1971 | H e
Kenny Rogers | The Gambler | 1978 | H e
Willie Nelson | On the Road Again | 1980 | H e
Bob Dylan | Blowin' in the Wind | 1963 | H e
Bob Dylan | Like a Rolling Stone | 1965 | H e | rock
Bob Dylan | Knockin' on Heaven's Door | 1973 | H e | rock
Simon & Garfunkel | The Sound of Silence | 1964 | G e | pop
Simon & Garfunkel | Mrs. Robinson | 1968 | G e | pop
Joan Baez | Diamonds & Rust | 1975 | F e
Leonard Cohen | Suzanne | 1967 | H e
Leonard Cohen | Hallelujah | 1984 | H e
Neil Young | Heart of Gold | 1972 | H e | rock
Cat Stevens | Father and Son | 1970 | H e | pop
Cat Stevens | Wild World | 1970 | H e | pop
Hugues Aufray | Santiano | 1961 | H f | variete
Graeme Allwright | Il faut que je m'en aille | 1966 | H f | variete
Nancy Sinatra | These Boots Are Made for Walkin' | 1966 | F e | pop
Shania Twain | Man! I Feel Like a Woman! | 1997 | F e | pop
Shania Twain | That Don't Impress Me Much | 1997 | F e | pop
Billy Ray Cyrus | Achy Breaky Heart | 1992 | H e
Garth Brooks | Friends in Low Places | 1990 | H e
Rednex | Cotton Eye Joe | 1994 | G e | electro fete
Tracy Chapman | Fast Car | 1988 | F e | pop
Tracy Chapman | Talkin' Bout a Revolution | 1988 | F e | pop
The Dubliners | Whiskey in the Jar | 1967 | G e | monde
Lynyrd Skynyrd | Sweet Home Alabama | 1974 | G e | rock
Creedence Clearwater Revival | Have You Ever Seen the Rain | 1970 | G e | rock
Creedence Clearwater Revival | Bad Moon Rising | 1969 | G e | rock
Keith Urban | Somebody Like You | 2002 | H e
Carrie Underwood | Before He Cheats | 2005 | F e
Taylor Swift | Love Story | 2008 | F e | pop
Lady A | Need You Now | 2009 | G e | pop
Mumford & Sons | Little Lion Man | 2009 | G e | rock
Mumford & Sons | I Will Wait | 2012 | G e | rock
The Lumineers | Ho Hey | 2012 | G e | pop
Of Monsters and Men | Little Talks | 2011 | G e | rock
Chris Stapleton | Tennessee Whiskey | 2015 | H e
Luke Combs | Beautiful Crazy | 2017 | H e
Florida Georgia Line | Cruise | 2012 | G e
Kacey Musgraves | Slow Burn | 2018 | F e
Beyoncé | TEXAS HOLD 'EM | 2024 | F e | pop
Shaboozey | A Bar Song (Tipsy) | 2024 | H e | pop
Zach Bryan | Something in the Orange | 2022 | H e
Morgan Wallen | Last Night | 2023 | H e
Post Malone | I Had Some Help | 2024 | H e | pop | Morgan Wallen
Noah Kahan | Stick Season | 2022 | H e | pop
Francis Cabrel | Octobre | 1994 | H f | variete
Maxime Le Forestier | San Francisco | 1972 | H f | variete
== kpop
Kyu Sakamoto | Sukiyaki | 1961 | H x
Pink Lady | UFO | 1977 | G x
Seo Taiji and Boys | I Know | 1992 | G x
Hikaru Utada | First Love | 1999 | F x
Hikaru Utada | Automatic | 1998 | F x
X Japan | Endless Rain | 1989 | G x | rock
Mariya Takeuchi | Plastic Love | 1984 | F x
Miki Matsubara | Mayonaka no Door / Stay with Me | 1979 | F x
Anri | Last Summer Whisper | 1982 | F x
BoA | No. 1 | 2002 | F x
TVXQ | Mirotic | 2008 | G x
Wonder Girls | Nobody | 2008 | G x
Super Junior | Sorry, Sorry | 2009 | G x
Girls' Generation | Gee | 2009 | G x
BIGBANG | Haru Haru | 2008 | G x
2NE1 | I Am the Best | 2011 | G x
BIGBANG | BANG BANG BANG | 2015 | G x
Girls' Generation | I Got a Boy | 2013 | G x
EXO | Growl | 2013 | G x
PSY | Gentleman | 2013 | H x
Babymetal | Gimme Chocolate!! | 2014 | G x | metal
BTS | DNA | 2017 | G x
BTS | Fake Love | 2018 | G x
BTS | Boy with Luv | 2019 | G x | | Halsey
BTS | Butter | 2021 | G e | pop
BLACKPINK | DDU-DU DDU-DU | 2018 | G x
BLACKPINK | Kill This Love | 2019 | G x
BLACKPINK | How You Like That | 2020 | G x
BLACKPINK | Pink Venom | 2022 | G x
TWICE | Cheer Up | 2016 | G x
TWICE | What Is Love? | 2018 | G x
Red Velvet | Psycho | 2019 | G x
MOMOLAND | BBoom BBoom | 2018 | G x
Jennie | SOLO | 2018 | F x
LISA | MONEY | 2021 | F e
JISOO | FLOWER | 2023 | F x
Jung Kook | Seven | 2023 | H e | pop | Latto
Jimin | Who | 2024 | H e | pop
Stray Kids | God's Menu | 2020 | G x
Stray Kids | S-Class | 2023 | G x
aespa | Next Level | 2021 | G x
aespa | Supernova | 2024 | G x
ITZY | DALLA DALLA | 2019 | G x
IVE | LOVE DIVE | 2022 | G x
(G)I-DLE | TOMBOY | 2022 | G x
NewJeans | Hype Boy | 2022 | G x
NewJeans | Super Shy | 2023 | G x
LE SSERAFIM | ANTIFRAGILE | 2022 | G x
ILLIT | Magnetic | 2024 | G x
FIFTY FIFTY | Cupid | 2023 | G x
SEVENTEEN | Super | 2023 | G x
YOASOBI | Idol | 2023 | G x
YOASOBI | Racing into the Night | 2019 | G x
Kenshi Yonezu | Lemon | 2018 | H x
Kyary Pamyu Pamyu | Pon Pon Pon | 2011 | F x
Perfume | Polyrhythm | 2007 | G x | electro
Ado | Usseewa | 2020 | F x
Creepy Nuts | Bling-Bang-Bang-Born | 2024 | G x
Fujii Kaze | Shinunoga E-Wa | 2020 | H x
== fete
La Bande à Basile | La Chenille | 1977 | G f | variete
La Bande à Basile | Les Chansons françaises | 1976 | G f | variete
Carlos | Tirelipimpon | 1980 | H f | variete
Carlos | Rosalie | 1978 | H f | variete
Patrick Sébastien | Les Sardines | 2006 | H f | variete
Patrick Sébastien | Le Petit Bonhomme en mousse | 2000 | H f | variete
Patrick Sébastien | Tourner les serviettes | 2000 | H f | variete
Annie Cordy | Tata Yoyo | 1980 | F f | variete
Annie Cordy | La Bonne du curé | 1974 | F f | variete
Bézu | À la queue leu leu | 1987 | H f | variete
Licence IV | Viens boire un p'tit coup à la maison | 1986 | G f | variete
Émile et Images | Jusqu'au bout de la nuit | 1999 | G f | variete
La Compagnie Créole | Le Bal masqué | 1984 | G f | monde variete
La Compagnie Créole | Ça fait rire les oiseaux | 1986 | G f | monde variete
Zouk Machine | Maldòn | 1989 | G x | monde
Francky Vincent | Fruit de la passion (Vas-y Francky) | 1994 | H f | monde
Collectif Métissé | Laisse tomber tes problèmes | 2009 | G f | monde
Magic System | Zouglou Dance | 2007 | G f | monde
Magic System | Magic in the Air | 2014 | G f | monde | Chawki
Ottawan | D.I.S.C.O. | 1979 | G f | soul
Ottawan | T'es OK, t'es bath, t'es in | 1980 | G f | soul
Peter et Sloane | Besoin de rien, envie de toi | 1984 | G f | variete
Raft | Yaka dansé | 1987 | G f | variete
Philippe Lavil | Il tape sur des bambous | 1982 | H f | variete
Laurent Voulzy | Rockcollection | 1977 | H f | variete
Laurent Voulzy | Le Soleil donne | 1988 | H f | variete
Reel 2 Real | I Like to Move It | 1993 | G e | electro
Vengaboys | Boom, Boom, Boom, Boom!! | 1998 | G e | electro
Vengaboys | We Like to Party! | 1998 | G e | electro
Village People | In the Navy | 1979 | G e | soul
Village People | Macho Man | 1978 | G e | soul
Boney M. | Rasputin | 1978 | G e | soul
Patrick Hernandez | Born to Be Alive | 1979 | H e | soul
Chumbawamba | Tubthumping | 1997 | G e | rock
Los Lobos | La Bamba | 1987 | G x | rock
Crazy Frog | Axel F | 2005 | I | electro
Bellini | Samba de Janeiro | 1997 | G x | monde
Yolanda Be Cool & DCUP | We No Speak Americano | 2010 | I x | electro
LMFAO | Party Rock Anthem | 2011 | G e | electro
LMFAO | Sexy and I Know It | 2011 | G e | electro
Michel Teló | Ai se eu te pego | 2011 | H x | monde
Don Omar | Danza Kuduro | 2010 | H x | monde | Lucenzo
Pitbull | Give Me Everything | 2011 | H e | pop | Ne-Yo
Keen'V | J'aimerais trop | 2011 | H f | rap
Jul | Tchikita | 2016 | H f | rap
DJ Assad | Li Tourner | 2013 | I f | electro | Mohamed Allaoua
Louane | Jour 1 | 2015 | F f | variete
Trois Cafés Gourmands | À nos souvenirs | 2018 | G f | variete
Jain | Makeba | 2015 | F e | pop
Naps | La Kiffance | 2021 | H f | rap
Soolking | Suavemente | 2022 | H f | rap
Helmut Fritz | Ça m'énerve | 2009 | H f | electro
Sheila | L'École est finie | 1963 | F f | variete
Richard Anthony | Les Vendanges de l'amour | 1963 | H f | variete
Marie Laforêt | Viens, viens | 1973 | F f | variete
Billy Crawford | Trackin' | 2001 | H e | pop
Yannick | Ces soirées-là | 2000 | H f | rap
Michaël Youn | Le Frunkp | 2003 | H f | soul
K-Maro | Femme Like U | 2004 | H f | rap
Ilona Mitrecey | Un monde parfait | 2005 | F f | electro
Pinocchio | T'es pas cap Pinocchio | 2005 | I f | electro
== noel
Tino Rossi | Petit papa Noël | 1946 | H f | variete
Bing Crosby | White Christmas | 1942 | H e | jazz
Frank Sinatra | Let It Snow! Let It Snow! Let It Snow! | 1950 | H e | jazz
Dean Martin | Let It Snow! Let It Snow! Let It Snow! | 1959 | H e | jazz
Brenda Lee | Rockin' Around the Christmas Tree | 1958 | F e | jazz
Bobby Helms | Jingle Bell Rock | 1957 | H e | jazz
Nat King Cole | The Christmas Song | 1961 | H e | jazz
Andy Williams | It's the Most Wonderful Time of the Year | 1963 | H e | pop
Elvis Presley | Blue Christmas | 1957 | H e | rock
Eartha Kitt | Santa Baby | 1953 | F e | jazz
Ella Fitzgerald | Jingle Bells | 1960 | F e | jazz
Gene Autry | Rudolph the Red-Nosed Reindeer | 1949 | H e | country
José Feliciano | Feliz Navidad | 1970 | H x | monde
The Ronettes | Sleigh Ride | 1963 | G e | pop
Darlene Love | Christmas (Baby Please Come Home) | 1963 | F e | pop
John Lennon | Happy Xmas (War Is Over) | 1971 | H e | pop
Slade | Merry Xmas Everybody | 1973 | G e | rock
Wizzard | I Wish It Could Be Christmas Everyday | 1973 | G e | rock
Boney M. | Mary's Boy Child / Oh My Lord | 1978 | G e | soul
Paul McCartney | Wonderful Christmastime | 1979 | H e | pop
Wham! | Last Christmas | 1984 | G e | pop
Band Aid | Do They Know It's Christmas? | 1984 | G e | pop
Queen | Thank God It's Christmas | 1984 | G e | rock
Shakin' Stevens | Merry Christmas Everyone | 1985 | H e | pop
Chris Rea | Driving Home for Christmas | 1986 | H e | rock
The Pogues | Fairytale of New York | 1987 | G e | rock | Kirsty MacColl
Run-DMC | Christmas in Hollis | 1987 | G e | rap
Renaud | Le Père Noël noir | 1981 | H f | variete
Les Poppys | Noël 70 | 1970 | G f | variete
Barbara | Joyeux Noël | 1968 | F f | variete
Jacques Dutronc | La Fille du Père Noël | 1966 | H f | variete
East 17 | Stay Another Day | 1994 | G e | pop
Trans-Siberian Orchestra | Christmas Eve / Sarajevo 12/24 | 1996 | I | rock
Céline Dion | Oh Holy Night | 1998 | F e | pop
*NSYNC | Merry Christmas, Happy Holidays | 1998 | G e | pop
Destiny's Child | 8 Days of Christmas | 2001 | G e | soul
Britney Spears | My Only Wish (This Year) | 2000 | F e | pop
The Darkness | Christmas Time (Don't Let the Bells End) | 2003 | G e | rock
Kylie Minogue | Santa Baby | 2000 | F e | pop
Michael Bublé | It's Beginning to Look a Lot Like Christmas | 2011 | H e | jazz
Kelly Clarkson | Underneath the Tree | 2013 | F e | pop
Ariana Grande | Santa Tell Me | 2014 | F e | pop
Justin Bieber | Mistletoe | 2011 | H e | pop
Sia | Snowman | 2017 | F e | pop
Coldplay | Christmas Lights | 2010 | G e | rock
Gwen Stefani | You Make It Feel Like Christmas | 2017 | F e | pop | Blake Shelton
Ed Sheeran | Merry Christmas | 2021 | H e | pop | Elton John
Katy Perry | Cozy Little Christmas | 2018 | F e | pop
Laufey | Christmas Dreaming | 2023 | F e | jazz
Jonas Brothers | Like It's Christmas | 2019 | G e | pop
== eurovision
ABBA | Waterloo | 1974 | G e | pop
France Gall | Poupée de cire, poupée de son | 1965 | F f | variete
Marie Myriam | L'Oiseau et l'Enfant | 1977 | F f | variete
Domenico Modugno | Nel blu, dipinto di blu (Volare) | 1958 | H x | variete
Gigliola Cinquetti | Non ho l'età | 1964 | F x | variete
Sandie Shaw | Puppet on a String | 1967 | F e | pop
Cliff Richard | Congratulations | 1968 | H e | pop
Lulu | Boom Bang-a-Bang | 1969 | F e | pop
Séverine | Un banc, un arbre, une rue | 1971 | F f | variete
Vicky Leandros | Après toi | 1972 | F f | variete
Brotherhood of Man | Save Your Kisses for Me | 1976 | G e | pop
Teach-In | Ding-a-Dong | 1975 | G e | pop
Johnny Logan | What's Another Year | 1980 | H e | pop
Johnny Logan | Hold Me Now | 1987 | H e | pop
Bucks Fizz | Making Your Mind Up | 1981 | G e | pop
Nicole | Ein bißchen Frieden | 1982 | F x | pop
Bobbysocks! | La det swinge | 1985 | G x | pop
Sandra Kim | J'aime la vie | 1986 | F f | variete
Céline Dion | Ne partez pas sans moi | 1988 | F f | variete
Joëlle Ursull | White and Black Blues | 1990 | F f | monde
Toto Cutugno | Insieme: 1992 | 1990 | H x | variete
Carola | Fångad av en stormvind | 1991 | F x | pop
Amina | C'est le dernier qui a parlé qui a raison | 1991 | F f | monde
Secret Garden | Nocturne | 1995 | G x
Gina G | Ooh Aah... Just a Little Bit | 1996 | F e | electro
Katrina & the Waves | Love Shine a Light | 1997 | G e | pop
Dana International | Diva | 1998 | F x | electro
Charlotte Nilsson | Take Me to Your Heaven | 1999 | F e | pop
Olsen Brothers | Fly on the Wings of Love | 2000 | G e | pop
Natasha St-Pier | Je n'ai que mon âme | 2001 | F f | variete
Sertab Erener | Everyway That I Can | 2003 | F e | pop
Ruslana | Wild Dances | 2004 | F e | pop
Helena Paparizou | My Number One | 2005 | F e | pop
Lordi | Hard Rock Hallelujah | 2006 | G e | metal
Marija Šerifović | Molitva | 2007 | F x
Verka Serduchka | Dancing Lasha Tumbai | 2007 | H x | electro
Sébastien Tellier | Divine | 2008 | H e | electro
Alexander Rybak | Fairytale | 2009 | H e | pop
Patricia Kaas | Et s'il fallait le faire | 2009 | F f | variete
Lena | Satellite | 2010 | F e | pop
Jessy Matador | Allez Ola Olé | 2010 | H f | fete
Loreen | Euphoria | 2012 | F e | electro
Emmelie de Forest | Only Teardrops | 2013 | F e | pop
Conchita Wurst | Rise Like a Phoenix | 2014 | F e | pop
Måns Zelmerlöw | Heroes | 2015 | H e | electro
Jamala | 1944 | 2016 | F e | soul
Alma | Requiem | 2017 | F f | variete
Salvador Sobral | Amar pelos dois | 2017 | H x | jazz
Netta | Toy | 2018 | F e | pop
Madame Monsieur | Mercy | 2018 | G f | variete
Bilal Hassani | Roi | 2019 | H f | variete
Duncan Laurence | Arcade | 2019 | H e | pop
Mahmood | Soldi | 2019 | H x | rap
Rosa Linn | Snap | 2022 | F e | pop
Kalush Orchestra | Stefania | 2022 | G x | rap
Loreen | Tattoo | 2023 | F e | pop
La Zarra | Évidemment | 2023 | F f | variete
Käärijä | Cha Cha Cha | 2023 | H x | metal
Nemo | The Code | 2024 | H e | pop
Louane | maman | 2025 | F f | variete
JJ | Wasted Love | 2025 | H e | electro
Go_A | Shum | 2021 | G x | electro
Daði Freyr | Think About Things | 2020 | H e | pop
== film
Star Wars | Main Title | 1977 | T c | | John Williams | john williams star wars main theme | star wars
L'Empire contre-attaque | The Imperial March | 1980 | T c | | John Williams | john williams imperial march | imperial march
Les Dents de la mer | Main Title | 1975 | T c | | John Williams | john williams jaws theme | jaws
Superman (avec Christopher Reeve) | Superman March | 1978 | T c | | John Williams | john williams superman march | *superman march
Les Aventuriers de l'arche perdue | The Raiders March | 1981 | T c | | John Williams | john williams raiders march | raiders march
E.T., l'extra-terrestre | Flying Theme | 1982 | T c | | John Williams | john williams e.t. flying theme | flying
Jurassic Park | Theme from Jurassic Park | 1993 | T c | | John Williams | john williams theme from jurassic park | jurassic park
La Liste de Schindler | Theme from Schindler's List | 1993 | T c | | John Williams | john williams theme from schindler's list | schindlers list
Harry Potter à l'école des sorciers | Hedwig's Theme | 2001 | T c | | John Williams | john williams hedwig's theme | hedwigs theme
Pirates des Caraïbes | He's a Pirate | 2003 | T c | | Klaus Badelt
Gladiator | Now We Are Free | 2000 | T c | | Hans Zimmer | gladiator now we are free hans zimmer | now we are free
Inception | Time | 2010 | T c | | Hans Zimmer
Interstellar | Cornfield Chase | 2014 | T c | | Hans Zimmer
The Dark Knight | Why So Serious? | 2008 | T c | | Hans Zimmer
Da Vinci Code | Chevaliers de Sangreal | 2006 | T c | | Hans Zimmer
Le Seigneur des anneaux | Concerning Hobbits | 2001 | T c | | Howard Shore
Retour vers le futur | Back to the Future | 1985 | T c | | Alan Silvestri | alan silvestri back to the future | back to the future
Forrest Gump | I'm Forrest... Forrest Gump | 1994 | T c | | Alan Silvestri | alan silvestri forrest gump | forrest gump
Avengers | The Avengers | 2012 | T c | | Alan Silvestri
Rocky | Gonna Fly Now | 1976 | T c | | Bill Conti
Le Bon, la Brute et le Truand | The Good, the Bad and the Ugly | 1966 | T c | | Ennio Morricone | ennio morricone the good the bad and the ugly main title | good bad ugly title
Il était une fois dans l'Ouest | L'Homme à l'harmonica | 1968 | T c | | Ennio Morricone | ennio morricone man with a harmonica | harmonica
Mission | Gabriel's Oboe | 1986 | T c | | Ennio Morricone
Le Professionnel | Chi mai | 1981 | T c | | Ennio Morricone
Le Parrain | Love Theme from The Godfather | 1972 | T c | | Nino Rota | nino rota godfather love theme | godfather
La Panthère rose | The Pink Panther Theme | 1963 | T c | | Henry Mancini | henry mancini pink panther theme | pink panther
James Bond contre Dr No | James Bond Theme | 1962 | T c | | John Barry | john barry james bond theme | james bond
Les Chariots de feu | Chariots of Fire | 1981 | T c | | Vangelis
Blade Runner | Blade Runner (End Titles) | 1982 | T c | | Vangelis | vangelis blade runner end titles | blade runner
1492 : Christophe Colomb | Conquest of Paradise | 1992 | T c | | Vangelis
Halloween | Halloween Theme | 1978 | T c | | John Carpenter | john carpenter halloween theme | halloween
L'Exorciste | Tubular Bells | 1973 | T c | | Mike Oldfield | mike oldfield tubular bells | tubular bells
Terminator | The Terminator Theme | 1984 | T c | | Brad Fiedel | brad fiedel terminator theme | terminator
Le Flic de Beverly Hills | Axel F | 1984 | T c | | Harold Faltermeyer
Le Fabuleux Destin d'Amélie Poulain | Comptine d'un autre été, l'après-midi | 2001 | T c | | Yann Tiersen | yann tiersen comptine d'un autre ete | comptine
Le Grand Bleu | The Big Blue Overture | 1988 | T c | | Éric Serra | eric serra the big blue overture | big blue
Le Cinquième Élément | The Diva Dance | 1997 | T c | | Éric Serra | eric serra diva dance | diva dance
Les Choristes | Vois sur ton chemin | 2004 | T c | | Bruno Coulais | bruno coulais vois sur ton chemin | vois sur ton chemin
Intouchables | Una mattina | 2011 | T c | | Ludovico Einaudi
Les Aventures de Rabbi Jacob | Les Aventures de Rabbi Jacob | 1973 | T c | | Vladimir Cosma | vladimir cosma rabbi jacob | rabbi jacob
Le Grand Blond avec une chaussure noire | Sirba | 1972 | T c | | Vladimir Cosma | vladimir cosma sirba | sirba
Un homme et une femme | Un homme et une femme | 1966 | T c | | Francis Lai
Requiem for a Dream | Lux Aeterna | 2000 | T c | | Clint Mansell | clint mansell kronos quartet lux aeterna | lux aeterna
Twilight | Bella's Lullaby | 2008 | T c | | Carter Burwell
Oppenheimer | Can You Hear the Music | 2023 | T c | | Ludwig Göransson
Joker | Bathroom Dance | 2019 | T c | | Hildur Guðnadóttir | hildur gudnadottir bathroom dance | bathroom dance
Matrix | Clubbed to Death | 1999 | T c | | Rob Dougan
Titanic | My Heart Will Go On | 1997 | T i | | Céline Dion
Bodyguard | I Will Always Love You | 1992 | T i | | Whitney Houston
SOS Fantômes | Ghostbusters | 1984 | T i | | Ray Parker Jr. | ray parker jr ghostbusters | ghostbusters
Top Gun | Danger Zone | 1986 | T i | | Kenny Loggins
Top Gun : Maverick | Hold My Hand | 2022 | T i | | Lady Gaga
Footloose | Footloose | 1984 | T i | | Kenny Loggins
Dirty Dancing | (I've Had) The Time of My Life | 1987 | T i | | Bill Medley et Jennifer Warnes | bill medley jennifer warnes time of my life | time of my life
Flashdance | What a Feeling | 1983 | T i | | Irene Cara | irene cara flashdance what a feeling | feeling
Rocky III | Eye of the Tiger | 1982 | T i | | Survivor
Grease | You're the One That I Want | 1978 | T i | | John Travolta et Olivia Newton-John | john travolta olivia newton-john you're the one that i want | youre the one
La Fièvre du samedi soir | Stayin' Alive | 1977 | T i | | Bee Gees
Pretty Woman | Oh, Pretty Woman | 1990 | T i | | Roy Orbison
Ghost | Unchained Melody | 1990 | T i | | The Righteous Brothers
Pulp Fiction | Misirlou | 1994 | T i | | Dick Dale | dick dale misirlou | misirlou
Kill Bill | Bang Bang (My Baby Shot Me Down) | 2003 | T i | | Nancy Sinatra
8 Mile | Lose Yourself | 2002 | T i | | Eminem
Goldfinger | Goldfinger | 1964 | T i | | Shirley Bassey
Skyfall | Skyfall | 2012 | T i | | Adele
La Boum | Reality | 1980 | T i | | Richard Sanderson
Les Bronzés font du ski | Just Because of You | 1979 | T i | | Pierre Bachelet | pierre bachelet just because of you | just because
Bagdad Café | Calling You | 1987 | T i | | Jevetta Steele
Fight Club | Where Is My Mind? | 1999 | T i | | Pixies
Hunger Games : La Révolte | The Hanging Tree | 2014 | T i | | Jennifer Lawrence | james newton howard hanging tree jennifer lawrence | hanging tree
La La Land | City of Stars | 2016 | T i | | Ryan Gosling et Emma Stone | la la land city of stars ryan gosling | city of stars
The Greatest Showman | This Is Me | 2017 | T i | | Keala Settle
A Star Is Born | Shallow | 2018 | T i | | Lady Gaga et Bradley Cooper | lady gaga bradley cooper shallow | shallow
Black Panther | All the Stars | 2018 | T i | | Kendrick Lamar
Les Gardiens de la Galaxie | Hooked on a Feeling | 2014 | T i | | Blue Swede
Fast and Furious 7 | See You Again | 2015 | T i | | Wiz Khalifa
Barbie | Dance the Night | 2023 | T i | | Dua Lipa
Wicked | Defying Gravity | 2024 | T i | | Cynthia Erivo
Saltburn | Murder on the Dancefloor | 2023 | T i | | Sophie Ellis-Bextor
Léon | Shape of My Heart | 1994 | T i | | Sting
Philadelphia | Streets of Philadelphia | 1993 | T i | | Bruce Springsteen
Robin des Bois, prince des voleurs | (Everything I Do) I Do It for You | 1991 | T i | | Bryan Adams
Armageddon | I Don't Want to Miss a Thing | 1998 | T i | | Aerosmith
Men in Black | Men in Black | 1997 | T i | | Will Smith
Esprits rebelles | Gangsta's Paradise | 1995 | T i | | Coolio
Trainspotting | Born Slippy | 1996 | T i | | Underworld | underworld born slippy nuxx | born slippy
Slumdog Millionaire | Jai Ho | 2008 | T i | | A.R. Rahman | a r rahman jai ho | jai ho
O'Brother | I Am a Man of Constant Sorrow | 2000 | T i | | The Soggy Bottom Boys | soggy bottom boys man of constant sorrow | constant sorrow
Drive | Nightcall | 2011 | T i | | Kavinsky
Mary Poppins | Supercalifragilisticexpialidocious | 1964 | T i | | Julie Andrews
Shaft | Theme from Shaft | 1971 | T i | | Isaac Hayes
Sinners | I Lied to You | 2025 | T i | | Miles Caton
F1 | Lose My Mind | 2025 | T i | | Don Toliver
Dune : première partie | Paul's Dream | 2021 | T c | | Hans Zimmer
Mourir peut attendre | No Time to Die | 2021 | T i | | Billie Eilish
== serie
Mission : Impossible | Mission: Impossible Theme | 1966 | T c | | Lalo Schifrin | lalo schifrin mission impossible | mission impossible
Amicalement vôtre | The Persuaders! | 1971 | T c | | John Barry | john barry the persuaders | persuaders
Chapeau melon et bottes de cuir | The Avengers | 1961 | T c | | Laurie Johnson | laurie johnson the avengers theme | avengers
Les Mystères de l'Ouest | The Wild Wild West | 1965 | T c | | Richard Markowitz | wild wild west tv theme | *wild wild west
La Quatrième Dimension | The Twilight Zone | 1959 | T c | | Marius Constant | marius constant twilight zone | *twilight zone
Star Trek | Theme from Star Trek | 1966 | T c | | Alexander Courage | alexander courage star trek theme | star trek
Batman | Batman Theme | 1966 | T c | | Neal Hefti | neal hefti batman theme | batman
Dallas | Dallas | 1978 | T c | | Jerrold Immel | dallas tv theme jerrold immel | *dallas
L'Agence tous risques | The A-Team | 1983 | T c | | Mike Post | the a-team theme mike post | a team
Magnum | Magnum P.I. | 1980 | T c | | Mike Post | mike post magnum p.i. theme | magnum
Capitaine Furillo | Hill Street Blues | 1981 | T c | | Mike Post | mike post hill street blues theme | hill street
K 2000 | Knight Rider | 1982 | T c | | Stu Phillips | stu phillips knight rider theme | *knight rider
Supercopter | Airwolf | 1984 | T c | | Sylvester Levay | airwolf theme | *airwolf
MacGyver | MacGyver Theme | 1985 | T c | | Randy Edelman | macgyver tv theme | *macgyver
Deux flics à Miami | Miami Vice Theme | 1984 | T c | | Jan Hammer | jan hammer miami vice theme | miami vice
Starsky et Hutch | Starsky et Hutch | 1978 | T i | | Lionel Leroy | starsky et hutch generique | *starsky
Happy Days | Happy Days | 1974 | T i | | Pratt & McClain | pratt mcclain happy days | *happy days
Shérif, fais-moi peur | Good Ol' Boys | 1979 | T i | | Waylon Jennings | waylon jennings theme from the dukes of hazzard good ol boys | good ol boys
La Petite Maison dans la prairie | Little House on the Prairie | 1974 | T c | | David Rose | little house on the prairie theme | *little house
Les Feux de l'amour | Nadia's Theme | 1973 | T c | | Barry De Vorzon | nadia's theme the young and the restless | *nadias theme
Twin Peaks | Twin Peaks Theme | 1990 | T c | | Angelo Badalamenti | angelo badalamenti twin peaks theme | twin peaks
X-Files | The X-Files | 1993 | T c | | Mark Snow | mark snow x-files theme | x files
Urgences | Theme from ER | 1994 | T c | | James Newton Howard | james newton howard theme from er | er
Friends | I'll Be There for You | 1994 | T i | | The Rembrandts
Beverly Hills 90210 | Beverly Hills 90210 | 1990 | T c | | John E. Davis | beverly hills 90210 theme | *90210
Alerte à Malibu | I'm Always Here | 1991 | T i | | Jimi Jamison
Le Prince de Bel-Air | The Fresh Prince of Bel-Air | 1990 | T i | | DJ Jazzy Jeff & The Fresh Prince | the fresh prince of bel-air theme | fresh prince
Buffy contre les vampires | Buffy the Vampire Slayer Theme | 1997 | T i | | Nerf Herder | nerf herder buffy the vampire slayer theme | buffy
Les Soprano | Woke Up This Morning | 1999 | T i | | Alabama 3
Dawson | I Don't Want to Wait | 1998 | T i | | Paula Cole
Charmed | How Soon Is Now? | 1998 | T i | | Love Spit Love
Ally McBeal | Searchin' My Soul | 1997 | T i | | Vonda Shepard
Sex and the City | Sex and the City Theme | 1998 | T c | | Douglas J. Cuomo | sex and the city theme | *sex and the city
Hélène et les Garçons | Pour l'amour d'un garçon | 1992 | T i | | Hélène | helene rolles pour l'amour d'un garcon | pour lamour dun garcon
Premiers Baisers | Premiers baisers | 1991 | T i | | Emmanuelle | emmanuelle premiers baisers | premiers baisers
Les Experts | Who Are You | 2000 | T i | | The Who
Les Experts : Miami | Won't Get Fooled Again | 2002 | T i | | The Who
Malcolm | Boss of Me | 2000 | T i | | They Might Be Giants
Newport Beach | California | 2003 | T i | | Phantom Planet
Dr House | Teardrop | 2004 | T i | | Massive Attack
Prison Break | Pas le temps | 2006 | T i | | Faf Larage
Desperate Housewives | Desperate Housewives Theme | 2004 | T c | | Danny Elfman | desperate housewives theme danny elfman | *desperate housewives
Dexter | Dexter Main Title | 2006 | T c | | Rolfe Kent | rolfe kent dexter main title | *dexter
The Big Bang Theory | The History of Everything | 2007 | T i | | Barenaked Ladies | barenaked ladies big bang theory theme | big bang theory
Mad Men | A Beautiful Mine | 2007 | T i | | RJD2
True Blood | Bad Things | 2008 | T i | | Jace Everett
How I Met Your Mother | Hey Beautiful | 2005 | T i | | The Solids
Breaking Bad | Breaking Bad Main Title Theme | 2008 | T c | | Dave Porter | dave porter breaking bad main title theme | breaking bad
Doctor Who | Doctor Who Theme | 1963 | T c | | Ron Grainer | doctor who theme | *doctor who
Game of Thrones | Main Title | 2011 | T c | | Ramin Djawadi | ramin djawadi game of thrones main title | main title
Westworld | Main Title Theme | 2016 | T c | | Ramin Djawadi | ramin djawadi westworld main title theme | westworld
The Walking Dead | Theme from The Walking Dead | 2010 | T c | | Bear McCreary | bear mccreary the walking dead theme | walking dead
Sherlock | Opening Titles | 2010 | T c | | David Arnold | david arnold michael price sherlock opening titles | opening titles
House of Cards | House of Cards Main Title Theme | 2013 | T c | | Jeff Beal | jeff beal house of cards main title theme | house of cards
Stranger Things | Stranger Things | 2016 | T c | | Kyle Dixon & Michael Stein | kyle dixon michael stein stranger things | stranger things
Peaky Blinders | Red Right Hand | 2013 | T i | | Nick Cave & The Bad Seeds
True Detective | Far from Any Road | 2014 | T i | | The Handsome Family
Narcos | Tuyo | 2015 | T i | | Rodrigo Amarante
La Casa de papel | My Life Is Going On | 2017 | T i | | Cecilia Krull
Orange Is the New Black | You've Got Time | 2013 | T i | | Regina Spektor
Suits | Greenback Boogie | 2011 | T i | | Ima Robot
Vikings | If I Had a Heart | 2013 | T i | | Fever Ray
Outlander | The Skye Boat Song | 2014 | T c | | Bear McCreary | bear mccreary outlander skye boat song | skye boat song
Succession | Succession (Main Title Theme) | 2018 | T c | | Nicholas Britell | nicholas britell succession main title theme | succession
The Witcher | Toss a Coin to Your Witcher | 2019 | T i | | Joey Batey | toss a coin to your witcher joey batey | toss a coin
The Mandalorian | The Mandalorian | 2019 | T c | | Ludwig Göransson
Squid Game | Way Back Then | 2021 | T c | | Jung Jaeil | squid game way back then | *way back then
Mercredi | Goo Goo Muck | 2022 | T i | | The Cramps
The Last of Us | The Last of Us | 2023 | T c | | Gustavo Santaolalla
The White Lotus | Aloha! | 2021 | T c | | Cristobal Tapia de Veer | cristobal tapia de veer aloha white lotus | aloha
Severance | Main Titles | 2022 | T c | | Theodore Shapiro | theodore shapiro main titles severance | main titles
Euphoria | All for Us | 2019 | T i | | Labrinth
Ted Lasso | Ted Lasso Theme | 2020 | T i | | Marcus Mumford | marcus mumford tom howe ted lasso theme | ted lasso
Andor | Andor Main Title Theme | 2022 | T c | | Nicholas Britell | nicholas britell andor main title theme | andor
== anime
Goldorak | Goldorak le grand | 1978 | T i | | Noam | noam goldorak | *goldorak
Albator | Albator, le corsaire de l'espace | 1978 | T i | | Éric Charden | eric charden albator | *albator
Candy | Candy | 1978 | T i | | Dominique Poulain | candy generique dessin anime dominique poulain | *candy
Capitaine Flam | Capitaine Flam | 1981 | T i | | Richard Simon | richard simon capitaine flam | *capitaine flam
Ulysse 31 | Ulysse 31 | 1981 | T i | | Lionel Leroy | ulysse 31 lionel leroy | *ulysse
Les Mystérieuses Cités d'or | Les Mystérieuses Cités d'or | 1983 | T c | | Shuki Levy et Haim Saban | les mysterieuses cites d'or generique | *cites dor
Cobra | Cobra | 1985 | T x | |  | cobra generique dessin anime | *cobra
Inspecteur Gadget | Inspecteur Gadget | 1983 | T i | | Jacques Cardona | inspecteur gadget jacques cardona | *inspecteur gadget
Il était une fois la vie | Hymne à la vie | 1987 | T i | | Sandra Kim | il etait une fois la vie hymne a la vie sandra kim | *la vie
Tom Sawyer | Tom Sawyer, c'est l'Amérique | 1982 | T i | | Elfie Astier | tom sawyer elfie astier generique | *tom sawyer
Barbapapa | Barbapapa | 1974 | T i | | Ricet Barrier | barbapapa generique | *barbapapa
Olive et Tom | Olive et Tom | 1988 | T x | |  | olive et tom generique | *olive et tom
Jeanne et Serge | Jeanne et Serge | 1987 | T i | | Valérie Barouille | bernard minet jeanne et serge | *jeanne et serge
Nicky Larson | L'amour et le feu (Nicky Larson) | 1987 | T i | | Jean-Paul Césari | nicky larson jean-paul cesari | *nicky larson
Dragon Ball | Dragon Ball | 1988 | T i | | Ariane | ariane dragon ball generique | *dragon ball
Dragon Ball Z | Cha-La Head-Cha-La | 1989 | T i | | Hironobu Kageyama | cha-la head-cha-la hironobu kageyama | *cha la head
Les Chevaliers du Zodiaque | Les Chevaliers du Zodiaque | 1988 | T i | | Bernard Minet | bernard minet les chevaliers du zodiaque | chevaliers zodiaque
Sailor Moon | Sailor Moon | 1993 | T i | | Bernard Minet | bernard minet sailor moon | sailor moon
Ken le Survivant | Ken le Survivant | 1988 | T i | | Bernard Minet | bernard minet ken le survivant | ken
Les Schtroumpfs | La Chanson des Schtroumpfs | 1981 | T x | | | la chanson des schtroumpfs | *chanson schtroumpfs
Pokémon | Pokémon Theme | 1998 | T i | | Jason Paige | pokemon theme jason paige | *pokemon theme
One Piece | We Are! | 1999 | T i | | Hiroshi Kitadani | hiroshi kitadani we are one piece | *we are
Naruto | Haruka Kanata | 2002 | T i | | Asian Kung-Fu Generation | asian kung-fu generation haruka kanata | *haruka kanata
Naruto Shippuden | Blue Bird | 2008 | T i | | Ikimono-gakari | ikimonogakari blue bird naruto | *blue bird
L'Attaque des Titans | Guren no Yumiya | 2013 | T i | | Linked Horizon | linked horizon guren no yumiya | *guren no yumiya
Death Note | The World | 2006 | T i | | Nightmare | nightmare the world death note | the world
Demon Slayer | Gurenge | 2019 | T i | | LiSA
Neon Genesis Evangelion | A Cruel Angel's Thesis | 1995 | T i | | Yoko Takahashi | yoko takahashi zankoku na tenshi no thesis | *thesis
Cowboy Bebop | Tank! | 1998 | T i | | Seatbelts | seatbelts tank cowboy bebop | tank
Jujutsu Kaisen | Kaikai Kitan | 2020 | T i | | Eve
Chainsaw Man | KICK BACK | 2022 | T i | | Kenshi Yonezu | kenshi yonezu kick back | kick back
Les Simpson | The Simpsons Theme | 1989 | T c | | Danny Elfman | danny elfman the simpsons main title theme | *simpsons
South Park | South Park Theme | 1997 | T i | | Primus | primus south park theme | south park
Futurama | Futurama Theme | 1999 | T c | | Christopher Tyng | futurama theme | *futurama
Scooby-Doo | Scooby-Doo, Where Are You! | 1969 | T c | | David Mook et Ben Raleigh | scooby doo where are you theme | *scooby doo
Les Pierrafeu | Meet the Flintstones | 1960 | T c | | Hoyt Curtin | the flintstones meet the flintstones theme | *flintstones
Bob l'éponge | SpongeBob SquarePants Theme | 1999 | T i | | Patrick Pinney | spongebob squarepants theme | *spongebob
Code Lyoko | Un monde sans danger | 2003 | T i | | Julien Lamassonne | code lyoko un monde sans danger | *monde sans danger
Totally Spies! | Here We Go | 2001 | T i | | Moonbaby | totally spies here we go moonbaby | *here we go
Phinéas et Ferb | Today Is Gonna Be a Great Day | 2007 | T i | | Bowling for Soup | bowling for soup today is gonna be a great day | great day
Miraculous | Ce mur qui nous sépare | 2015 | T i | | Lou et Lenni-Kim | lou lenni-kim ce mur qui nous separe | mur qui nous
Arcane | Enemy | 2021 | T i | | Imagine Dragons
Le Roi lion | Circle of Life (L'Histoire de la vie) | 1994 | T i | | Carmen Twillie et Lebo M. | circle of life carmen twillie lebo m lion king | *circle of life
La Petite Sirène | Under the Sea (Sous l'océan) | 1989 | T i | | Samuel E. Wright | samuel e wright under the sea | under the sea
Aladdin | A Whole New World (Ce rêve bleu) | 1992 | T i | | Brad Kane et Lea Salonga | a whole new world aladdin brad kane lea salonga | *whole new world
La Belle et la Bête | Beauty and the Beast (Histoire éternelle) | 1991 | T i | | Angela Lansbury | angela lansbury beauty and the beast | beauty and the beast
Le Livre de la jungle | Il en faut peu pour être heureux | 1967 | T i | | Jean Stout | il en faut peu pour etre heureux livre de la jungle | *il en faut peu
Les Aristochats | Tout le monde veut devenir un cat | 1970 | T x | |  | tout le monde veut devenir un cat | *devenir un cat
Blanche-Neige et les Sept Nains | Heigh-Ho | 1937 | T c | | Frank Churchill | heigh-ho snow white dwarf chorus | *heigh ho
La Reine des neiges | Libérée, délivrée | 2013 | T i | | Anaïs Delva | anais delva liberee delivree | liberee delivree
Vaiana | Le Bleu lumière | 2016 | T i | | Cerise Calixte | cerise calixte le bleu lumiere | bleu lumiere
Encanto | We Don't Talk About Bruno | 2021 | T i | | Carolina Gaitán | we don't talk about bruno encanto cast | *talk about bruno
Coco | Un Poco Loco | 2017 | T i | | Anthony Gonzalez | un poco loco coco anthony gonzalez | *poco loco
Toy Story | You've Got a Friend in Me | 1995 | T i | | Randy Newman
Là-haut | Married Life | 2009 | T c | | Michael Giacchino
Les Indestructibles | The Incredits | 2004 | T c | | Michael Giacchino
Ratatouille | Le Festin | 2007 | T i | | Camille
Shrek | All Star | 2001 | T i | | Smash Mouth
Shrek 2 | Holding Out for a Hero | 2004 | T i | | Jennifer Saunders
Moi, moche et méchant 2 | Happy | 2013 | T i | | Pharrell Williams | pharrell williams happy despicable me 2 | happy
Le Voyage de Chihiro | One Summer's Day | 2001 | T c | | Joe Hisaishi | joe hisaishi one summer's day | *one summers day
Mon voisin Totoro | My Neighbor Totoro | 1988 | T c | | Joe Hisaishi | joe hisaishi my neighbor totoro | *totoro
Princesse Mononoké | Princess Mononoke | 1997 | T c | | Joe Hisaishi | joe hisaishi princess mononoke | *mononoke
Le Château ambulant | Merry-Go-Round of Life | 2004 | T c | | Joe Hisaishi | joe hisaishi merry-go-round of life | *merry go round
Spirit, l'étalon des plaines | Here I Am | 2002 | T i | | Bryan Adams
Tarzan | You'll Be in My Heart | 1999 | T i | | Phil Collins
Mulan | I'll Make a Man Out of You (Comme un homme) | 1998 | T i | | Donny Osmond | donny osmond i'll make a man out of you | make a man
Hercule | Go the Distance | 1997 | T i | | Michael Bolton
Pocahontas | Colors of the Wind (L'Air du vent) | 1995 | T i | | Judy Kuhn | judy kuhn colors of the wind | colors of the wind
Anastasia | Once Upon a December | 1997 | T i | | Liz Callaway | liz callaway once upon a december | once upon a december
Trolls | Can't Stop the Feeling! | 2016 | T i | | Justin Timberlake
La Grande Aventure Lego | Everything Is Awesome | 2014 | T i | | Tegan and Sara | tegan and sara everything is awesome | everything is awesome
Spider-Man : New Generation | Sunflower | 2018 | T i | | Post Malone et Swae Lee | post malone swae lee sunflower | sunflower
KPop Demon Hunters | Golden | 2025 | T i | | HUNTR/X | huntr/x golden kpop demon hunters | *golden
Madagascar | I Like to Move It | 2005 | T i | | Sacha Baron Cohen | sacha baron cohen i like to move it madagascar | *move it
Dragons | Test Drive | 2010 | T c | | John Powell | john powell test drive how to train your dragon | test drive
== comedie
Starmania | Le Blues du businessman | 1978 | T i | | Claude Dubois | claude dubois le blues du businessman | *blues du businessman
La Légende de Jimmy | La Légende de Jimmy | 1990 | T i | | Diane Tell | diane tell la legende de jimmy | *legende de jimmy
Notre-Dame de Paris | Le Temps des cathédrales | 1998 | T i | | Bruno Pelletier | bruno pelletier le temps des cathedrales | *temps des cathedrales
Les Dix Commandements | L'Envie d'aimer | 2000 | T i | | Daniel Lévi | daniel levi l'envie d'aimer | *lenvie daimer
Roméo et Juliette | Aimer | 2000 | T i | | Damien Sargue et Cécilia Cara | damien sargue cecilia cara aimer | *aimer
Autant en emporte le vent | Tous les hommes | 2003 | T i | | Sophie Delmas | tous les hommes autant en emporte le vent | *tous les hommes
Le Roi Soleil | Être à la hauteur | 2004 | T i | | Emmanuel Moire | emmanuel moire etre a la hauteur | *etre a la hauteur
Mozart, l'opéra rock | Tatoue-moi | 2009 | T i | | Mikelangelo Loconte | mikelangelo loconte tatoue-moi | *tatoue
Cléopâtre | Femme d'aujourd'hui | 2008 | T i | | Sofia Essaïdi | sofia essaidi femme d'aujourd'hui | *femme daujourdhui
Dracula, l'amour plus fort que la mort | 1, 2, 3 | 2011 | T i | | Anaïs Delva | dracula l'amour plus fort que la mort 1 2 3 | *1 2 3
1789 : Les Amants de la Bastille | Ça ira mon amour | 2012 | T i | | Rod Janois | rod janois ca ira mon amour | *ca ira mon amour
Robin des Bois | Un monde à changer | 2013 | T i | | M. Pokora | m pokora robin des bois un monde a changer | *monde a changer
Résiste | Résiste | 2015 | T i | | France Gall | france gall resiste | resiste
Molière, l'opéra urbain | Rêver j'en ai l'habitude | 2023 | T i | | PETiTOM | moliere l'opera urbain rever | *rever
Émilie Jolie | La Chanson du hérisson | 1979 | T i | | Henri Salvador | emilie jolie chanson du herisson | *herisson
Le Soldat rose | Love, love, love | 2006 | T i | | Vanessa Paradis | le soldat rose love love love | *love love love
Les Misérables | I Dreamed a Dream (J'avais rêvé) | 1980 | T i | | Patti LuPone | les miserables i dreamed a dream | *dreamed a dream
Le Fantôme de l'Opéra | The Phantom of the Opera | 1986 | T i | | Sarah Brightman et Michael Crawford | the phantom of the opera sarah brightman | *phantom of the opera
Cats | Memory | 1981 | T i | | Elaine Paige | elaine paige memory cats | *memory
Evita | Don't Cry for Me Argentina | 1978 | T i | | Julie Covington | julie covington don't cry for me argentina | *cry for me argentina
Jésus-Christ Superstar | Superstar | 1970 | T i | | Murray Head | murray head superstar | *superstar
Chess | One Night in Bangkok | 1984 | T i | | Murray Head | murray head one night in bangkok | *one night in bangkok
Hair | Aquarius | 1967 | T i | | The 5th Dimension | 5th dimension aquarius let the sunshine in | *aquarius
La Mélodie du bonheur | Do-Re-Mi | 1965 | T i | | Julie Andrews | julie andrews do-re-mi | *do re mi
West Side Story | America | 1957 | T c | | Leonard Bernstein | west side story america | *america
Chantons sous la pluie | Singin' in the Rain | 1952 | T i | | Gene Kelly | gene kelly singin' in the rain | *in the rain
Le Magicien d'Oz | Over the Rainbow | 1939 | T i | | Judy Garland | judy garland over the rainbow | *over the rainbow
Cabaret | Cabaret | 1972 | T i | | Liza Minnelli | liza minnelli cabaret | *cabaret
Chicago | All That Jazz | 1975 | T i | | Catherine Zeta-Jones | catherine zeta-jones and all that jazz | *all that jazz
My Fair Lady | Wouldn't It Be Loverly | 1956 | T i | | Julie Andrews | julie andrews wouldn't it be loverly | *loverly
Un violon sur le toit | If I Were a Rich Man | 1964 | T i | | Topol | topol if i were a rich man | *rich man
Les Demoiselles de Rochefort | Chanson des jumelles | 1967 | T c | | Michel Legrand | chanson des jumelles michel legrand | *jumelles
Les Parapluies de Cherbourg | Je ne pourrai jamais vivre sans toi | 1964 | T c | | Michel Legrand | michel legrand parapluies de cherbourg | *parapluies de cherbourg
Peau d'âne | Recette pour un cake d'amour | 1970 | T c | | Michel Legrand | recette pour un cake d'amour | *cake damour
The Rocky Horror Picture Show | Time Warp | 1975 | T i | | Richard O'Brien | rocky horror picture show time warp | *time warp
Mamma Mia ! | Mamma Mia | 1999 | T i | | Meryl Streep | meryl streep mamma mia | mamma mia
Rent | Seasons of Love | 1996 | T c | | Jonathan Larson | rent seasons of love | *seasons of love
Hairspray | You Can't Stop the Beat | 2002 | T i | | Nikki Blonsky | nikki blonsky you can't stop the beat | *stop the beat
High School Musical | Breaking Free | 2006 | T i | | Zac Efron et Vanessa Hudgens | breaking free high school musical | *breaking free
Camp Rock | This Is Me | 2008 | T i | | Demi Lovato | demi lovato this is me | *this is me
Hamilton | My Shot | 2015 | T i | | Lin-Manuel Miranda | hamilton my shot lin-manuel miranda | *my shot
Dear Evan Hansen | You Will Be Found | 2016 | T i | | Ben Platt | ben platt you will be found | *you will be found
Moulin Rouge | Come What May | 2001 | T i | | Nicole Kidman et Ewan McGregor | moulin rouge come what may | *come what may
Annie | Tomorrow | 1977 | T i | | Andrea McArdle | annie tomorrow andrea mcardle | *tomorrow
Descendants | Rotten to the Core | 2015 | T i | | Dove Cameron | descendants rotten to the core | *rotten to the core
== jeu
Super Mario Bros. | Ground Theme | 1985 | T c | | Koji Kondo | super mario bros theme | *super mario bros
The Legend of Zelda : Ocarina of Time | Lost Woods (Saria's Song) | 1998 | T c | | Koji Kondo | lost woods zelda ocarina of time | *lost woods
The Legend of Zelda | Main Theme | 1986 | T c | | Koji Kondo | the legend of zelda main theme | *legend zelda theme
Tetris | Korobeiniki (Type A) | 1984 | T x | | | tetris theme korobeiniki | *tetris
Pac-Man | Pac-Man Theme | 1980 | T x | | | pac-man theme | *pac man
Donkey Kong Country | Aquatic Ambiance | 1994 | T c | | David Wise | aquatic ambiance donkey kong country | *aquatic ambia
Sonic the Hedgehog | Green Hill Zone | 1991 | T c | | Masato Nakamura | green hill zone sonic | *green hill
Street Fighter II | Guile's Theme | 1991 | T c | | Yoko Shimomura | guile's theme street fighter ii | *guiles theme
Mortal Kombat | Techno Syndrome | 1992 | T i | | The Immortals | the immortals techno syndrome mortal kombat | *techno syndrome
Mega Man 2 | Dr. Wily's Castle | 1988 | T c | | Takashi Tateishi | mega man 2 wily castle | *wily
Castlevania | Vampire Killer | 1986 | T c | | Kinuyo Yamashita | castlevania vampire killer | *vampire killer
Monkey Island | The Secret of Monkey Island | 1990 | T c | | Michael Land | monkey island theme | *monkey island
Doom | At Doom's Gate | 1993 | T c | | Bobby Prince | at doom's gate e1m1 | *dooms gate
Chrono Trigger | Chrono Trigger Main Theme | 1995 | T c | | Yasunori Mitsuda | chrono trigger main theme | *chrono trigger
Final Fantasy VII | One-Winged Angel | 1997 | T c | | Nobuo Uematsu | one-winged angel final fantasy vii | *one winged angel
Final Fantasy X | To Zanarkand | 2001 | T c | | Nobuo Uematsu | to zanarkand final fantasy x | *zanarkand
Pokémon Rouge et Bleu | Opening | 1996 | T c | | Junichi Masuda | pokemon red blue opening theme | *pokemon red
Tomb Raider | Tomb Raider Theme | 1996 | T c | | Nathan McCree | tomb raider main theme nathan mccree | *tomb raider theme
Metal Gear Solid 2 | Metal Gear Solid Main Theme | 2001 | T c | | Harry Gregson-Williams | metal gear solid main theme | *metal gear solid theme
Silent Hill 2 | Theme of Laura | 2001 | T c | | Akira Yamaoka | akira yamaoka theme of laura | *theme of laura
Halo | Halo Theme | 2001 | T c | | Martin O'Donnell | martin o'donnell halo theme | *halo theme
Kingdom Hearts | Simple and Clean | 2002 | T i | | Hikaru Utada | utada simple and clean | *simple and clean
Les Sims | Les Sims Theme | 2000 | T c | | Jerry Martin | the sims theme | *the sims
Super Mario Galaxy | Gusty Garden Galaxy | 2007 | T c | | Mahito Yokota | gusty garden galaxy | *gusty garden
Wii Sports | Wii Sports Theme | 2006 | T c | | Kazumi Totaka | wii sports theme | *wii sports
Assassin's Creed II | Ezio's Family | 2009 | T c | | Jesper Kyd | jesper kyd ezio's family | *ezios family
God of War | God of War | 2018 | T c | | Bear McCreary | bear mccreary god of war | god of war
World of Warcraft | Legends of Azeroth | 2004 | T c | | Jason Hayes | legends of azeroth world of warcraft | *legends of azeroth
Portal | Still Alive | 2007 | T i | | Ellen McLain | still alive portal ellen mclain | *still alive
Mirror's Edge | Still Alive | 2008 | T i | | Lisa Miskovsky | lisa miskovsky still alive | still alive
Skyrim | Dragonborn | 2011 | T c | | Jeremy Soule | jeremy soule dragonborn skyrim | *dragonborn
Uncharted 2 | Nate's Theme 2.0 | 2009 | T c | | Greg Edmonson | greg edmonson nate's theme uncharted | *nates theme
Civilization IV | Baba Yetu | 2005 | T c | | Christopher Tin | christopher tin baba yetu | *baba yetu
Angry Birds | Angry Birds Main Theme | 2009 | T c | | Ari Pulkkinen | angry birds main theme | *angry birds theme
Minecraft | Sweden | 2011 | T c | | C418
GTA San Andreas | Theme from San Andreas | 2004 | T c | | Michael Hunter | grand theft auto san andreas theme | *san andreas
GTA V | Welcome to Los Santos | 2013 | T c | | Oh No | welcome to los santos grand theft auto v | *los santos
Red Dead Redemption | Far Away | 2010 | T i | | José González | jose gonzalez far away red dead redemption | *far away
Red Dead Redemption 2 | Unshaken | 2018 | T i | | D'Angelo | d'angelo unshaken | unshaken
Undertale | Megalovania | 2015 | T c | | Toby Fox
Life Is Strange | To All of You | 2015 | T i | | Syd Matters
Nier : Automata | Weight of the World | 2017 | T c | | Keiichi Okabe | weight of the world nier automata | *weight of the world
Ori and the Blind Forest | Ori, Lost in the Storm | 2015 | T c | | Gareth Coker | gareth coker ori lost in the storm | *lost in the storm
Journey | Nascence | 2012 | T c | | Austin Wintory
Cuphead | Floral Fury | 2017 | T c | | Kristofer Maddigan
Hollow Knight | Hollow Knight | 2017 | T c | | Christopher Larkin | christopher larkin hollow knight | *hollow knight
Persona 5 | Life Will Change | 2016 | T i | | Lyn | persona 5 life will change lyn | *life will change
League of Legends | Legends Never Die | 2017 | T i | | Against the Current | legends never die league of legends against the current | *legends never die
Zelda : Breath of the Wild | Main Theme | 2017 | T c | | Manaka Kataoka | breath of the wild main theme | *breath of the wild
Cyberpunk 2077 | Never Fade Away | 2020 | T i | | SAMURAI | samurai never fade away cyberpunk | *never fade away
Final Fantasy XVI | Away | 2023 | T c | | Masayoshi Soken | final fantasy xvi away soken | *away
Elden Ring | Elden Ring | 2022 | T c | | Tsukasa Saitoh | elden ring main theme | *elden ring
Among Us | Among Us Theme | 2018 | T x | | | among us main theme | *among us
Clair Obscur : Expedition 33 | Lumière | 2025 | T c | | Lorien Testard | lorien testard lumiere clair obscur | *lumiere
It Takes Two | It Takes Two | 2021 | T c | | Gustaf Grefberg | it takes two soundtrack gustaf grefberg | it takes two
Beyond Good & Evil | Home Sweet Home | 2003 | T c | | Christophe Héral | christophe heral beyond good and evil home sweet home | home sweet home
Rayman Origins | The Lums of the Water | 2011 | T c | | Christophe Héral | christophe heral rayman origins | *lums
`;

/* QUESTIONS : Question | bonne réponse | faux | faux | faux | faux // petite explication (facultative)
   La BONNE réponse est toujours en premier, le jeu mélange tout seul. {Violon} = une image de la liste tout en bas.
   == style décennie (0 : toutes les décennies). == rebus : devinettes en images, le style est celui de la chanson à trouver. */
window.QCM_TEXTE = `
== pop 1970
De quel pays vient le groupe ABBA ? | {Suède} | {Norvège} | {Allemagne} | {Danemark} | {Finlande}
Avec quelle chanson ABBA a-t-il gagné l'Eurovision en 1974 ? | Waterloo | Dancing Queen | Fernando | Mamma Mia | Chiquitita
{Royaume-Uni} De quelle ville viennent les Beatles ? | Liverpool | Londres | Manchester | Birmingham | Glasgow
De quel instrument Elton John joue-t-il sur scène ? | {Piano} | {Guitare} | {Violon} | {Saxophone} | {Trompette}
== pop 1980
Quel pas de danse Michael Jackson a-t-il rendu célèbre pendant « Billie Jean » ? | Le moonwalk | Le twist | Le madison | Le floss | Le tango
Quel est le vrai nom de famille de Madonna ? | Ciccone | Germanotta | Fenty | Knowles | Minogue // Germanotta, c'est Lady Gaga.
Quel duo George Michael formait-il avec Andrew Ridgeley ? | Wham! | Erasure | Soft Cell | Tears for Fears | Pet Shop Boys
De quel pays vient le groupe a-ha ? | {Norvège} | {Suède} | {Islande} | {Pays-Bas} | {Danemark}
De quel pays vient Kylie Minogue ? | {Australie} | {Nouvelle-Zélande} | {Royaume-Uni} | {Canada} | {Irlande}
Quel album de Michael Jackson est le plus vendu de l'histoire ? | Thriller | Bad | Dangerous | Off the Wall | HIStory
== pop 1990
Combien de chanteuses formaient les Spice Girls au départ ? | 5 | 3 | 4 | 6 | 7
{Paquebot} Quel film a fait connaître « My Heart Will Go On » ? | Titanic | Ghost | Armageddon | Pearl Harbor | Bodyguard
De quel groupe Robbie Williams faisait-il partie avant sa carrière solo ? | Take That | Boyzone | East 17 | Westlife | Backstreet Boys
De quel pays vient Céline Dion ? | {Canada} | {France} | {Belgique} | {Suisse} | {États-Unis}
Qui a écrit « Nothing Compares 2 U », chantée par Sinéad O'Connor ? | Prince | Michael Jackson | David Bowie | Stevie Wonder | George Michael
== pop 2000
De quel pays vient Shakira ? | {Colombie} | {Mexique} | {Espagne} | {Argentine} | {Brésil}
De quelle île vient Rihanna ? | La Barbade | La Jamaïque | Cuba | Trinité-et-Tobago | Les Bahamas
{Couronne} Qui surnomme-t-on « la reine de la pop » ? | Madonna | Britney Spears | Lady Gaga | Kylie Minogue | Cher
De quel pays viennent les membres d'O-Zone (« Dragostea din tei ») ? | Moldavie | Bulgarie | Ukraine | Italie | Slovénie // Ils chantent en roumain.
== pop 2010
En quoi était la robe de Lady Gaga aux MTV Awards 2010 ? | En viande | En papier | En chocolat | En ballons | En plumes
Que représentent 19, 21, 25 et 30, les titres d'albums d'Adele ? | Son âge | Le nombre de chansons | Des numéros de rue | Des dates de naissance | Le nombre de concerts
De quel pays vient PSY, le chanteur de « Gangnam Style » ? | {Corée du Sud} | {Japon} | {Chine} | {Thaïlande} | {Viêt Nam}
De quel pays vient Lorde ? | {Nouvelle-Zélande} | {Australie} | {Royaume-Uni} | {Canada} | {Irlande}
Avec qui Billie Eilish écrit-elle ses chansons ? | Son frère Finneas | Sa mère | Pharrell Williams | Ed Sheeran | Son père
Quelle chanteuse cache souvent son visage sous une perruque ? | Sia | Adele | Dua Lipa | Lorde | Katy Perry
== pop 2020
Comment s'appelle la tournée géante de Taylor Swift lancée en 2023 ? | The Eras Tour | The Renaissance Tour | The Mayhem Ball | The Red Show | The Folklore Tour
De quel ancien groupe vient Harry Styles ? | One Direction | The Wanted | Take That | Westlife | Jonas Brothers
Combien de membres compte le groupe BTS ? | 7 | 5 | 6 | 8 | 9
== rock 1970
Qui était le chanteur de Queen ? | Freddie Mercury | Mick Jagger | Robert Plant | David Bowie | Roger Daltrey
Qui est le chanteur des Rolling Stones ? | Mick Jagger | Keith Richards | Roger Waters | Ozzy Osbourne | Sting
{Bouche} Quel groupe a une bouche qui tire la langue comme logo ? | The Rolling Stones | Queen | The Who | Aerosmith | Kiss
Quel groupe a sorti l'album « The Dark Side of the Moon » ? | Pink Floyd | Led Zeppelin | Genesis | The Doors | Deep Purple
{Éclair} Quel chanteur porte un éclair rouge et bleu sur le visage sur « Aladdin Sane » ? | David Bowie | Lou Reed | Elton John | Iggy Pop | Marc Bolan
{Guitare} Quel guitariste a joué l'hymne américain à Woodstock en 1969 ? | Jimi Hendrix | Eric Clapton | Carlos Santana | Jimmy Page | Keith Richards
== rock 1980
De quel pays vient le groupe U2 ? | {Irlande} | {Royaume-Uni} | {États-Unis} | {Australie} | {Canada}
Qui était le chanteur du groupe Téléphone ? | Jean-Louis Aubert | Nicola Sirkis | Bertrand Cantat | Louis Bertignac | Alain Bashung // Louis Bertignac en était le guitariste.
{Gant de boxe} Pour quel film « Eye of the Tiger » a-t-elle été écrite ? | Rocky III | Rambo | Top Gun | Karaté Kid | Terminator
Quel chanteur est surnommé « The Boss » ? | Bruce Springsteen | Bryan Adams | Billy Idol | Sting | Phil Collins
Qui est le chanteur d'Indochine ? | Nicola Sirkis | Jean-Louis Aubert | Étienne Daho | Daniel Darc | Axel Bauer
Quel instrument Sting jouait-il dans The Police ? | La basse | La batterie | Le clavier | Le violon | La trompette
== rock 1990
Qui était le chanteur de Nirvana ? | Kurt Cobain | Dave Grohl | Eddie Vedder | Chris Cornell | Billy Corgan
De quelle ville américaine vient le grunge ? | Seattle | Los Angeles | New York | Détroit | Chicago
Quels frères menaient le groupe Oasis ? | Les Gallagher | Les Young | Les Davies | Les Van Halen | Les Followill
Quel batteur de Nirvana a fondé les Foo Fighters ? | Dave Grohl | Lars Ulrich | Travis Barker | Taylor Hawkins | Larry Mullen
De quel pays vient le groupe The Cranberries ? | {Irlande} | {Écosse} | {États-Unis} | {Australie} | {Canada}
{Violon} Quel groupe français mêle rock et violon dans « Léa » ? | Louise Attaque | Noir Désir | Téléphone | Indochine | Mickey 3D
== rock 2000
Combien de musiciens y avait-il dans The White Stripes ? | 2 | 3 | 4 | 5 | 6
Qui est le chanteur de Coldplay ? | Chris Martin | Matthew Bellamy | Thom Yorke | Brandon Flowers | Bono
Qui est le chanteur de Muse ? | Matthew Bellamy | Chris Martin | Thom Yorke | Alex Turner | Brian Molko
Quel est le nom du groupe virtuel de Damon Albarn, le chanteur de Blur ? | Gorillaz | Archies | Dethklok | Hatsune | Daft Punk
== rock 2020
Quel groupe a gagné l'Eurovision 2021 avec « Zitti e buoni » ? | Måneskin | Go_A | Blind Channel | The Roop | Lordi
De quel pays vient Måneskin ? | {Italie} | {Danemark} | {Espagne} | {Grèce} | {Finlande} // Le nom du groupe est danois et veut dire « clair de lune ».
== metal 1970
De quelle ville anglaise vient Black Sabbath ? | Birmingham | Londres | Liverpool | Leeds | Bristol
Qui fut le premier chanteur de Black Sabbath ? | Ozzy Osbourne | Bruce Dickinson | Ian Gillan | Rob Halford | Lemmy
{Chauve-souris} Quel chanteur a croqué une chauve-souris sur scène en 1982 ? | Ozzy Osbourne | Alice Cooper | Marilyn Manson | Bon Scott | Gene Simmons
De quel pays vient le groupe AC/DC ? | {Australie} | {Royaume-Uni} | {États-Unis} | {Canada} | {Irlande}
== metal 1980
Comment s'appelle la mascotte d'Iron Maiden ? | Eddie | Vic | Murray | Snaggletooth | Jack
Quel guitariste d'AC/DC joue en uniforme d'écolier ? | Angus Young | Malcolm Young | Slash | Eddie Van Halen | Kirk Hammett
{Haut-de-forme} Quel guitariste de Guns N' Roses porte un haut-de-forme ? | Slash | Izzy Stradlin | Angus Young | Zakk Wylde | Dave Mustaine
De quel pays vient le groupe Scorpions ? | {Allemagne} | {Autriche} | {Suède} | {Royaume-Uni} | {Pays-Bas}
De quel pays vient le groupe Europe ? | {Suède} | {Allemagne} | {Norvège} | {Finlande} | {Danemark}
== metal 1990
Qui est le chanteur de Metallica ? | James Hetfield | Lars Ulrich | Dave Mustaine | Phil Anselmo | Corey Taylor
De quel pays vient Rammstein ? | {Allemagne} | {Autriche} | {Suisse} | {Danemark} | {Pays-Bas}
De quel pays vient Sepultura ? | {Brésil} | {Portugal} | {Argentine} | {Espagne} | {Mexique}
Quel événement « Wind of Change » accompagne-t-elle dans les mémoires ? | La fin de la guerre froide | Le premier pas sur la Lune | La Coupe du monde 1998 | Le passage à l'an 2000 | Woodstock
== metal 2000
Combien de membres comptait Slipknot sur ses premiers albums ? | 9 | 4 | 5 | 6 | 7
De quel pays vient le groupe Nightwish ? | {Finlande} | {Suède} | {Norvège} | {Islande} | {Estonie}
Qui était le chanteur de Linkin Park sur « In the End » et « Numb » ? | Chester Bennington | Jonathan Davis | Fred Durst | Serj Tankian | Jacoby Shaddix
== metal 2020
{Tour Eiffel} Quel groupe de metal français a joué à l'ouverture des JO de Paris 2024 ? | Gojira | Mass Hysteria | Trust | Dagoba | Alcest
Dans quelle ville française a lieu le festival Hellfest ? | Clisson | Belfort | Carhaix | Arras | Nîmes
== electro 1970
{Robot} De quel pays vient Kraftwerk, pionnier de la musique électronique ? | {Allemagne} | {Royaume-Uni} | {Suède} | {Pays-Bas} | {Autriche}
De qui Jean-Michel Jarre est-il le fils ? | Du compositeur Maurice Jarre | De Charles Trenet | De Michel Legrand | De Vladimir Cosma | De Francis Lai
== electro 1980
Dans quelle ville est née la house music ? | Chicago | Berlin | Ibiza | Paris | Londres
Dans quelle ville est née la techno ? | Détroit | Berlin | Amsterdam | Londres | New York
De quel film vient l'instrumental « Axel F » ? | Le Flic de Beverly Hills | Top Gun | SOS Fantômes | Retour vers le futur | Miami Vice
== electro 1990
{Casque audio} Combien de membres comptait Daft Punk ? | 2 | 1 | 3 | 4 | 5
Quelle marionnette jaune apparaît dans le clip de « Flat Beat » ? | Flat Eric | Elmo | Titi | Casimir | Bibo
De quel pays vient Eiffel 65, malgré son nom ? | {Italie} | {France} | {Belgique} | {Allemagne} | {Espagne}
Comment appelle-t-on le style de Daft Punk, Cassius et Stardust ? | La French touch | La Britpop | Le gabber | L'acid jazz | Le trip-hop
== electro 2000
Quel duo français a une grande croix lumineuse sur scène ? | Justice | Daft Punk | Air | Modjo | Cassius
Quel film d'animation raconte l'album « Discovery » de Daft Punk ? | Interstella 5555 | Tron | Albator | Akira | Metropolis
== electro 2010
De quel pays venait le DJ Avicii ? | {Suède} | {Pays-Bas} | {Norvège} | {Allemagne} | {France}
De quel pays vient Martin Garrix ? | {Pays-Bas} | {Belgique} | {Suède} | {Allemagne} | {Royaume-Uni}
Dans quel pays a lieu le festival Tomorrowland, l'été ? | {Belgique} | {Pays-Bas} | {Espagne} | {Allemagne} | {Croatie}
En quelle année Daft Punk a-t-il annoncé sa séparation ? | 2021 | 2013 | 2016 | 2018 | 2023
== hardcore 1980
De quelle musique le punk hardcore est-il une version plus rapide et plus dure ? | Le punk rock | Le blues | La house | Le reggae | La new wave
De quelle ville viennent Minor Threat et Bad Brains ? | Washington | New York | Los Angeles | Boston | Chicago
Quelle chanson a donné son nom à un mode de vie sans alcool ni drogue ? | Straight Edge | Rise Above | Start Today | Victim in Pain | Institutionalized
== hardcore 1990
Dans quelle ville le gabber est-il né ? | Rotterdam | Berlin | Anvers | Londres | Lille
De quel pays vient le gabber ? | {Pays-Bas} | {Belgique} | {Allemagne} | {Royaume-Uni} | {Italie}
Autour de quel tempo tourne en général la techno hardcore ? | 160 à 200 battements par minute | 60 à 80 battements par minute | 90 à 100 battements par minute | 110 à 120 battements par minute | Moins de 50 battements par minute
Comment s'appelle la danse rapide des fans de gabber ? | Le hakken | Le voguing | Le pogo | Le madison | Le popping
Quel grand rassemblement hardcore néerlandais existe depuis 1992 ? | Thunderdome | Tomorrowland | Love Parade | Glastonbury | Sziget
Qui est la voix du groupe Scooter ? | H.P. Baxxter | Keith Flint | Paul Elstak | DJ BoBo | Bass Sultan
== hardcore 2000
{Chaussure} Quelle danse sautée venue de Belgique a eu son heure de gloire vers 2007 ? | Le jumpstyle | La tecktonik | Le krump | La lambada | Le charleston
Que porte Angerfist sur scène ? | Un masque de hockey | Un casque de moto | Une perruque rose | Un chapeau de cow-boy | Une cagoule de ski
De quel pays vient le hardstyle ? | {Pays-Bas} | {France} | {Espagne} | {Suède} | {Royaume-Uni} // Il y a grandi à la fin des années 90, avec une forte influence italienne.
== hardcore 2010
Quel festival de musiques dures a lieu chaque été à Biddinghuizen ? | Defqon.1 | Hellfest | Ultra | Coachella | Tomorrowland
Comment appelle-t-on le style de hardcore rapide popularisé par Dr. Peacock ? | Le frenchcore | Le breakbeat | Le dubstep | La trance | Le happy hardcore
== rap 1980
Dans quel quartier de New York le hip-hop est-il né ? | Le Bronx | Manhattan | Queens | Staten Island | Harlem
{Chaussure} Quelle marque Run-DMC a-t-il chantée dans une chanson ? | Adidas | Nike | Puma | Reebok | Converse
== rap 1990
De quelle ville vient le groupe IAM ? | Marseille | Paris | Lyon | Toulouse | Strasbourg
De quel département vient NTM ? | La Seine-Saint-Denis | Les Hauts-de-Seine | Le Val-de-Marne | Les Bouches-du-Rhône | Le Nord
Quels rappeurs forment Suprême NTM ? | JoeyStarr et Kool Shen | Akhenaton et Shurik'n | Rohff et Kery James | Booba et Ali | Passi et Stomy Bugsy
Dans quel pays MC Solaar est-il né ? | {Sénégal} | {Mali} | {Cameroun} | {France} | {Algérie}
Quel est le vrai prénom du rappeur 2Pac ? | Tupac | Marshall | Christopher | Curtis | Calvin
== rap 2000
Quel est le vrai nom d'Eminem ? | Marshall Mathers | Curtis Jackson | Shawn Carter | Calvin Broadus | Andre Young
De quel film vient « Lose Yourself » ? | 8 Mile | Get Rich or Die Tryin' | Hustle & Flow | Fast and Furious | Step Up
Quel producteur a lancé Eminem ? | Dr. Dre | Timbaland | Pharrell Williams | Puff Daddy | Kanye West
De quel pays vient Stromae ? | {Belgique} | {France} | {Suisse} | {Canada} | {Luxembourg}
== rap 2010
Que veut dire Stromae, en verlan ? | Maestro | Mastero | Soleil | Tomate | Métro
Quels frères forment PNL ? | Ademo et N.O.S | Bigflo et Oli | Orelsan et Gringe | Nekfeu et Alpha Wann | Rim'K et AP
{Tour Eiffel} Où PNL a-t-il tourné le clip d'« Au DD » ? | Sur la tour Eiffel | Au Stade de France | Au château de Versailles | Sur l'Arc de triomphe | À Notre-Dame
De quelle ville viennent Bigflo & Oli ? | Toulouse | Marseille | Bordeaux | Lyon | Montpellier
Dans quelle ville Orelsan a-t-il grandi ? | Caen, après Alençon | Lille, après Lens | Nantes, après Angers | Nice, après Cannes | Metz, après Nancy
Quel rappeur a reçu le prix Pulitzer de musique en 2018 ? | Kendrick Lamar | Drake | Kanye West | JAY-Z | Travis Scott
== rap 2020
À quel artiste s'adresse « Not Like Us » de Kendrick Lamar ? | Drake | Kanye West | J. Cole | Travis Scott | Eminem
De quelle ville vient le collectif 13 Organisé ? | Marseille | Paris | Lyon | Nice | Lille
== soul 1960
Qui a écrit et chanté « Respect » avant Aretha Franklin ? | Otis Redding | Ray Charles | James Brown | Sam Cooke | Marvin Gaye
Quel label de Détroit a lancé Stevie Wonder et les Jackson 5 ? | Motown | Stax | Atlantic | Def Jam | Island
{Couronne} Qui surnomme-t-on « la reine de la soul » ? | Aretha Franklin | Diana Ross | Tina Turner | Whitney Houston | Nina Simone
== soul 1970
De quel groupe Diana Ross était-elle la chanteuse ? | The Supremes | The Ronettes | Sister Sledge | The Pointer Sisters | The Three Degrees
Quel musicien aveugle a composé « Superstition » ? | Stevie Wonder | Ray Charles | Gilbert Montagné | Bill Withers | Marvin Gaye
== soul 1980
Quelle couleur est associée à Prince ? | Le violet | Le rouge | Le vert | Le doré | Le bleu
Quel est le vrai nom de Tina Turner ? | Anna Mae Bullock | Diana Earle | Eunice Waymon | Robyn Fenty | Dana Owens
== soul 1990
Dans quel film Whitney Houston chante-t-elle « I Will Always Love You » ? | Bodyguard | Titanic | Pretty Woman | Ghost | Dirty Dancing
Qui a écrit « I Will Always Love You » ? | Dolly Parton | Whitney Houston | Mariah Carey | Diane Warren | Carole King
Dans quel groupe Beyoncé chantait-elle avant sa carrière solo ? | Destiny's Child | TLC | En Vogue | The Pussycat Dolls | Fugees
== soul 2000
De quel pays venait Amy Winehouse ? | {Royaume-Uni} | {États-Unis} | {Irlande} | {Australie} | {Canada}
== soul 2010
Quel duo Bruno Mars forme-t-il avec Anderson .Paak ? | Silk Sonic | Gnarls Barkley | OutKast | The Carters | Rhye
== variete 1960
Quelle chanteuse était surnommée « la Môme » ? | Édith Piaf | Dalida | Barbara | Juliette Gréco | Mireille Mathieu
De quel pays venait Jacques Brel ? | {Belgique} | {France} | {Suisse} | {Luxembourg} | {Canada}
{Accordéon} Dans quelle ville se trouvait « La Bohème » d'Aznavour ? | Paris, à Montmartre | Marseille | Prague | Venise | Lyon
Avec quelle chanson France Gall a-t-elle gagné l'Eurovision en 1965 ? | Poupée de cire, poupée de son | Sacré Charlemagne | Les Sucettes | Résiste | Évidemment
== variete 1970
Quel chanteur dansait entouré des Claudettes ? | Claude François | Johnny Hallyday | Joe Dassin | Michel Sardou | Mike Brant
Dans quel pays Dalida est-elle née ? | {Égypte} | {Italie} | {Liban} | {Grèce} | {Maroc}
{Lunettes de soleil} Quel chanteur est connu pour ses grandes lunettes blanches et ses cheveux bouclés ? | Michel Polnareff | Julien Clerc | Gilbert Montagné | Michel Berger | Christophe
Quelle chanson de Claude François est devenue « My Way » ? | Comme d'habitude | Cette année-là | Le Lundi au soleil | Magnolias for Ever | Belles ! Belles ! Belles !
{Guitare} Dans quel village du Lot-et-Garonne Francis Cabrel a-t-il grandi ? | Astaffort | Moissac | Nérac | Sarlat | Marmande
== variete 1980
Où se trouvent les lacs du Connemara ? | {Irlande} | {Écosse} | {Canada} | {Islande} | {Norvège}
Quel auteur-compositeur a écrit de nombreuses chansons pour France Gall, sa femme ? | Michel Berger | Jean-Jacques Goldman | Serge Gainsbourg | Luc Plamondon | Didier Barbelivien
À qui « Ella, elle l'a » rend-elle hommage ? | Ella Fitzgerald | Ella Baker | La fille de France Gall | Billie Holiday | Édith Piaf
Pendant quelle course Daniel Balavoine est-il mort en 1986 ? | Le Paris-Dakar | Les 24 Heures du Mans | La Route du Rhum | Le Tour de France | Le rallye de Monte-Carlo
Quel humoriste a créé Les Restos du cœur, dont Goldman a écrit la chanson ? | Coluche | Pierre Desproges | Thierry Le Luron | Guy Bedos | Raymond Devos
== variete 1990
Quel est le vrai nom de Johnny Hallyday ? | Jean-Philippe Smet | Claude Moine | Hervé Forneri | Richard Btesh | Daniel Bevilacqua // Claude Moine, c'est Eddy Mitchell.
Qui a écrit l'album « D'eux » de Céline Dion ? | Jean-Jacques Goldman | Pascal Obispo | Luc Plamondon | Michel Berger | Marc Lavoine
{Cloche} De quelle comédie musicale vient la chanson « Belle » ? | Notre-Dame de Paris | Starmania | Les Dix Commandements | Roméo et Juliette | Le Roi Soleil
== variete 2000
Quelle émission a révélé Jenifer et Nolwenn Leroy ? | Star Academy | The Voice | Nouvelle Star | Popstars | Eurovision
Qui a écrit « Moi... Lolita » avec Laurent Boutonnat ? | Mylène Farmer | Alizée | Zazie | Vanessa Paradis | Lio
== variete 2010
Quelle émission a révélé Louane, Kendji Girac et Slimane ? | The Voice | Star Academy | Popstars | Nouvelle Star | Danse avec les stars
De quel pays vient Angèle ? | {Belgique} | {France} | {Suisse} | {Canada} | {Luxembourg}
Quel film a révélé Louane en 2014 ? | La Famille Bélier | Les Choristes | Intouchables | Le Petit Nicolas | Mustang
De quel rappeur Angèle est-elle la sœur ? | Roméo Elvis | Damso | Orelsan | Lomepal | Hamza
== variete 2020
Quelle place Barbara Pravi a-t-elle obtenue à l'Eurovision 2021 avec « Voilà » ? | 2e | 1re | 4e | 7e | 11e
Que chante Céline Dion sur la tour Eiffel à l'ouverture des JO de Paris 2024 ? | L'Hymne à l'amour | La Vie en rose | Imagine | La Marseillaise | My Heart Will Go On
== monde 1970
De quel pays venait Bob Marley ? | {Jamaïque} | {Cuba} | {États-Unis} | {Ghana} | {Éthiopie}
== monde 1980
Quelle chanteuse du Cap-Vert était surnommée « la diva aux pieds nus » ? | Cesária Évora | Miriam Makeba | Celia Cruz | Angélique Kidjo | Oumou Sangaré
De quelles îles vient le zouk de Kassav' ? | Les Antilles françaises | Les Canaries | Hawaï | Les Baléares | Les Açores
À qui Johnny Clegg rend-il hommage dans « Asimbonanga » ? | Nelson Mandela | Martin Luther King | Gandhi | Desmond Tutu | Bob Marley
Dans quelle langue est « Con te partirò » d'Andrea Bocelli ? | L'italien | L'espagnol | Le portugais | Le latin | Le corse
== monde 1990
De quel pays viennent les musiciens du Buena Vista Social Club ? | {Cuba} | {Mexique} | {Espagne} | {Colombie} | {Brésil}
De quel pays vient le duo de « Macarena » ? | {Espagne} | {Mexique} | {Portugal} | {Cuba} | {Argentine}
De quel groupe Manu Chao était-il le chanteur ? | Mano Negra | Négresses Vertes | Zebda | Gipsy Kings | Sergent Garcia
== monde 2000
De quel pays vient Magic System ? | {Côte d'Ivoire} | {Sénégal} | {Mali} | {Cameroun} | {Ghana}
== monde 2010
De quelle île vient Luis Fonsi, le chanteur de « Despacito » ? | Porto Rico | Cuba | La Jamaïque | La Martinique | Les Canaries
== monde 2020
De quel pays viennent Burna Boy et Rema ? | {Nigeria} | {Ghana} | {Afrique du Sud} | {Sénégal} | {Kenya}
== classique 0
Quel compositeur est devenu sourd ? | Ludwig van Beethoven | Mozart | Jean-Sébastien Bach | Frédéric Chopin | Antonio Vivaldi
Dans quelle ville Mozart est-il né ? | Salzbourg | Vienne | Munich | Prague | Leipzig
De quel pays venait Frédéric Chopin ? | {Pologne} | {France} | {Autriche} | {Russie} | {Allemagne}
Combien de symphonies Beethoven a-t-il terminées ? | 9 | 5 | 7 | 12 | 41
{Violon} Combien de cordes a un violon ? | 4 | 3 | 5 | 6 | 8
{Guitare} Combien de cordes a une guitare classique ? | 6 | 4 | 5 | 7 | 8
{Piano} Combien de touches a un piano moderne ? | 88 | 64 | 72 | 76 | 100
Pour quel instrument Chopin a-t-il surtout composé ? | {Piano} | {Violon} | {Trompette} | {Guitare} | {Accordéon}
De quel instrument Paganini était-il le virtuose ? | {Violon} | {Piano} | {Trompette} | {Saxophone} | {Tambour}
Que veut dire « piano » sur une partition ? | Doucement, pas fort | Vite | Très fort | Lentement | En sautillant
Que veut dire « allegro » ? | Vite et gaiement | Très lentement | Tout doucement | De plus en plus fort | Sans s'arrêter
Dans quel pays se trouve l'opéra de la Scala ? | {Italie} | {Autriche} | {Espagne} | {France} | {Allemagne}
Lequel de ces ballets est de Tchaïkovski ? | Casse-Noisette | Giselle | Le Sacre du printemps | Coppélia | Roméo et Juliette // Il a aussi écrit Le Lac des cygnes et La Belle au bois dormant.
Quel instrument Bach jouait-il à l'église ? | L'orgue | La harpe | Le saxophone | Le piano à queue | La clarinette
Qui a composé « Les Quatre Saisons » ? | Antonio Vivaldi | Mozart | Bach | Haendel | Rossini
De quelle voix parle-t-on pour la femme la plus aiguë à l'opéra ? | Soprano | Alto | Ténor | Basse | Baryton
== rebus 1970
{Reine}{Danse} Quelle chanson se cache dans ces images ? | Dancing Queen | Billie Jean | Like a Virgin | Rapper's Delight | Le Freak
{Hôtel}{Soleil} Quelle chanson se cache dans ces images ? | Hotel California | Highway to Hell | Stayin' Alive | September | Daddy Cool
{Fumée}{Vague} Quelle chanson se cache dans ces images ? | Smoke on the Water | Paranoid | Superstition | Imagine | Wuthering Heights
{Brique}{École} Quelle chanson se cache dans ces images ? | Another Brick in the Wall | Stairway to Heaven | Hygiaphone | I Feel Love | Your Song
{Échelle}{Nuage} Quelle chanson se cache dans ces images ? | Stairway to Heaven | Hotel California | Le Freak | Bohemian Rhapsody | Dancing Queen
== rebus 1980
{Œil}{Tigre} Quelle chanson se cache dans ces images ? | Eye of the Tiger | Ace of Spades | Purple Rain | Africa | Run to the Hills
{Cœur violet}{Pluie} Quelle chanson se cache dans ces images ? | Purple Rain | Blue Monday | Red Red Wine | Cambodia | Careless Whisper
{Taxi}{Homme} Quelle chanson se cache dans ces images ? | Joe le taxi | Gaby oh Gaby | L'Aventurier | Libertine | L'Aziza
{Smartphone}{Cœur rouge} Quelle chanson se cache dans ces images ? | I Just Called to Say I Love You | Blue Monday | Jump | Celebration | Upside Down
{Diable}{Horloge} Quelle chanson se cache dans ces images ? | Les Démons de minuit | Nuit de folie | Voyage, voyage | Mistral gagnant | Marcia Baïla
{Banane}{Glace} Quelle chanson se cache dans ces images ? | Banana Split | Joe le taxi | Gigi l'amoroso | Libertine | L'Aziza
{Escarpin}{Citrouille d'Halloween} Quelle chanson se cache dans ces images ? | Cendrillon | L'Aventurier | Thriller | Un autre monde | Sans contrefaçon
{Vent}{Bonbon} Quelle chanson se cache dans ces images ? | Mistral gagnant | Voyage, voyage | Envole-moi | Libertine | Banana Split
== rebus 1990
{Glaçon}{Bébé} Quelle chanson se cache dans ces images ? | Ice Ice Baby | Barbie Girl | Children | Juicy | Porcelain
{Zombie} Quelle chanson se cache dans cette image ? | Zombie | Creep | Torn | Insomnia | Belle
{Femme}{Poupées} Quelle chanson se cache dans ces images ? | Barbie Girl | Wannabe | Lovefool | Caroline | Torn
{Feu}{Bougie} Quelle chanson se cache dans ces images ? | Allumer le feu | Petit frère | Désenchantée | Lucie | Aïcha
== rebus 2000
{Parapluie} Quelle chanson se cache dans cette image ? | Umbrella | Toxic | Complicated | Crazy | Mercy
{Papillon} Quelle chanson de Superbus se cache dans cette image ? | Butterfly | Lola | Radio Song | Apprends-moi | Addictions
{Femme}{Tablette de chocolat} Quelle chanson se cache dans ces images ? | La Femme chocolat | Le Dîner | La Boulette | Caravane | Je suis un homme
{Joker}{Visage} Quelle chanson se cache dans ces images ? | Poker Face | Bad Romance | Crazy in Love | Numb | Duality
{Pleine lune}{Point d'interrogation} Quelle chanson se cache dans ces images ? | J'ai demandé à la lune | Caravane | En apesanteur | Toi + Moi | Dernière danse
{Chameau}{Tente} Quelle chanson de Raphaël se cache dans ces images ? | Caravane | Le Vent de l'hiver | Ne partons pas fâchés | Pacific 231 | Je sais que la Terre est plate
== rebus 2010
{Lion}{Haut-parleur} Quelle chanson se cache dans ces images ? | Roar | Animals | Chandelier | Royals | Happy
{Téléphone}{Point d'interrogation} Quelle chanson se cache dans ces images ? | Call Me Maybe | Faded | Hello | Sorry | Believer
{Planète Terre}{Ballon gonflable} Quelle chanson se cache dans ces images ? | La Terre est ronde | Basique | En feu | On verra | Dommage
{Radioactif} Quelle chanson se cache dans cette image ? | Radioactive | Titanium | Royals | Levels | Animals
{Sourire} Quelle chanson de Pharrell Williams se cache dans cette image ? | Happy | Freedom | Frontin' | Marilyn Monroe | Gust of Wind
{Église} Quelle chanson de Hozier se cache dans cette image ? | Take Me to Church | Cherry Wine | From Eden | Work Song | Movement
== rebus 2020
{Fleur de cerisier}{Rose}{Tournesol} Quelle chanson se cache dans ces images ? | Flowers | Espresso | Levitating | Dynamite | Anti-Hero
{Boisson chaude}{Italie} Quelle chanson se cache dans ces images ? | Espresso | APT. | Flowers | Dynamite | Angry
{Permis}{Voiture} Quelle chanson se cache dans ces images ? | drivers license | Lose Control | As It Was | Bad Habit | Levitating
{Pop-corn}{Sel} Quelle chanson se cache dans ces images ? | Popcorn salé | L'enfer | Le Reste | La Grenade | Mon amour
{Dynamite} Quelle chanson de BTS se cache dans cette image ? | Dynamite | Butter | Fake Love | Permission to Dance | Boy with Luv
{Orage}{Violon} Quelle chanson se cache dans ces images ? | La Symphonie des éclairs | L'enfer | Voilà | Le Reste | Mon amour
== film 1960
Quel compositeur a écrit la musique du film « Le Bon, la Brute et le Truand » ? | Ennio Morricone | Nino Rota | John Williams | Vladimir Cosma | Maurice Jarre
Quel réalisateur a travaillé avec Ennio Morricone sur ses grands westerns ? | Sergio Leone | John Ford | Clint Eastwood | Sergio Corbucci | Sam Peckinpah
{Violon} De quel film vient la célèbre musique de violons stridents sous la douche ? | Psychose | Les Oiseaux | Shining | Halloween | L'Exorciste
== film 1970
Combien de notes font la menace dans « Les Dents de la mer » ? | 2 | 4 | 5 | 7 | 10
Quel orchestre a enregistré la musique du premier « Star Wars » ? | L'Orchestre symphonique de Londres | L'Orchestre philharmonique de Vienne | L'Orchestre de Paris | L'Orchestre philharmonique de Berlin | L'Orchestre philharmonique de New York
== film 1980
Quel personnage de Star Wars accompagne « The Imperial March » ? | Dark Vador | Yoda | Luke Skywalker | Han Solo | Chewbacca
Quel compositeur a écrit la musique d'Indiana Jones ? | John Williams | Hans Zimmer | Alan Silvestri | Danny Elfman | James Horner
{Casque audio} Quelle chanson Sophie Marceau écoute-t-elle au casque dans « La Boum » ? | Reality | Your Eyes | Forever Young | Words | Hello
Dans quel film danse-t-on sur « (I've Had) The Time of My Life » ? | Dirty Dancing | Flashdance | Footloose | Grease | Fame
== film 1990
{Paquebot} Qui a composé la musique du film « Titanic » ? | James Horner | Hans Zimmer | John Williams | Howard Shore | Danny Elfman
Quel réalisateur a mis « Misirlou » au début de « Pulp Fiction » ? | Quentin Tarantino | Martin Scorsese | David Fincher | Luc Besson | Steven Spielberg
De quel réalisateur Danny Elfman est-il le compositeur habituel ? | Tim Burton | Steven Spielberg | Ridley Scott | Christopher Nolan | James Cameron
== film 2000
Quel film a fait connaître la musique de Yann Tiersen dans le monde entier ? | Le Fabuleux Destin d'Amélie Poulain | Les Choristes | Le Pianiste | Brice de Nice | La Môme
Combien de films de la saga Harry Potter John Williams a-t-il mis en musique ? | 3 | 1 | 5 | 7 | 8 // Les trois premiers.
Dans quel pays est né le compositeur Hans Zimmer ? | {Allemagne} | {Autriche} | {États-Unis} | {Royaume-Uni} | {Suisse}
== film 2010
{Horloge} De quel réalisateur Hans Zimmer a-t-il mis « Inception » et « Interstellar » en musique ? | Christopher Nolan | Ridley Scott | Denis Villeneuve | James Cameron | Steven Spielberg
Quelle chanteuse a gagné l'Oscar avec « Skyfall » ? | Adele | Billie Eilish | Shirley Bassey | Madonna | Duffy
Quel instrument Ryan Gosling joue-t-il dans « La La Land » ? | {Piano} | {Trompette} | {Saxophone} | {Guitare} | {Violon}
== film 2020
Qui chante la chanson du James Bond « Mourir peut attendre » ? | Billie Eilish | Adele | Dua Lipa | Lady Gaga | Sam Smith
{Poupées} Qui chante « I'm Just Ken » dans « Barbie » ? | Ryan Gosling | Simu Liu | Will Ferrell | Michael Cera | Harry Styles
== serie 1970
Quel thème de série annonce un message qui « s'autodétruira dans cinq secondes » ? | Mission : Impossible | Mannix | Columbo | Kojak | Amicalement vôtre
== serie 1980
{Voiture} Comment s'appelle la voiture qui parle dans « K 2000 » ? | KITT | KARR | Herbie | General Lee | Christine // KARR est sa version méchante.
Combien d'anciens soldats forment « L'Agence tous risques » ? | 4 | 3 | 5 | 6 | 7
== serie 1990
De quelle série « I'll Be There for You » est-elle le générique ? | Friends | Seinfeld | Beverly Hills 90210 | Dawson | Une nounou d'enfer
Autour de quoi les héros de « Friends » dansent-ils dans le générique ? | Une fontaine | Un feu de camp | Une piscine | Un sapin | Un taxi
Qui rappe le générique du « Prince de Bel-Air » ? | Will Smith | Alfonso Ribeiro | Snoop Dogg | MC Hammer | Coolio
Quelle chaîne française diffusait « Hélène et les Garçons » ? | TF1 | France 2 | M6 | France 3 | Canal+
== serie 2000
Quel groupe signe les génériques des séries « Les Experts » ? | The Who | The Rolling Stones | Queen | Led Zeppelin | The Doors
Quel rappeur chante « Pas le temps », le générique français de « Prison Break » ? | Faf Larage | Soprano | Rohff | Booba | Sinik
De quelle série « Teardrop » de Massive Attack est-il le générique ? | Dr House | Grey's Anatomy | Lost | Urgences | Dexter
== serie 2010
Quel instrument porte la mélodie du générique de « Game of Thrones » ? | Le violoncelle | La trompette | Le piano | La guitare électrique | La flûte
Quelle chanson italienne « La Casa de papel » a-t-elle remise à la mode ? | Bella ciao | Volare | Felicità | Azzurro | Ti amo
Quel instrument donne son son rétro au générique de « Stranger Things » ? | Le synthétiseur | L'accordéon | La harpe | Le saxophone | Le banjo
== serie 2020
Sur quelle chanson des Cramps Mercredi danse-t-elle au bal ? | Goo Goo Muck | Human Fly | Bloody Mary | Garbageman | I Was a Teenage Werewolf // « Bloody Mary » vient des vidéos de fans, pas de la série.
{Smartphone} Quelle chanson de Kate Bush est revenue en tête grâce à « Stranger Things » ? | Running Up That Hill | Wuthering Heights | Babooshka | Cloudbusting | Hounds of Love
== anime 1960
Quel ours chante « Il en faut peu pour être heureux » ? | Baloo | Winnie | Petit Jean | Koda | Yogi
== anime 1970
De quel pays vient « Goldorak » ? | {Japon} | {Corée du Sud} | {France} | {États-Unis} | {Chine}
Quel pirate de l'espace a un bandeau sur l'œil et une cicatrice ? | Albator | Cobra | Capitaine Flam | Goldorak | Ulysse
== anime 1980
Quel chanteur interprète les génériques des « Chevaliers du Zodiaque » et de « Ken le Survivant » ? | Bernard Minet | Jacques Cardona | Jean-Paul Césari | Lionel Leroy | Noam
Quelle animatrice présentait le Club Dorothée et chantait des génériques ? | Dorothée | Chantal Goya | Ariane | Karen Cheryl | Annie Cordy
{Vague} Quel crabe chante « Sous l'océan » dans « La Petite Sirène » ? | Sébastien | Polochon | Eurêka | Ursula | Krabs
== anime 1990
{Lion} Quel chanteur a composé les chansons du « Roi lion » ? | Elton John | Phil Collins | Sting | Bryan Adams | Billy Joel
Que veut dire « Hakuna matata » ? | Pas de souci | Bonne chance | Au revoir | J'ai faim | Longue vie au roi
Quel chanteur batteur a écrit les chansons de « Tarzan » ? | Phil Collins | Elton John | Sting | Don Henley | Ringo Starr
Qui a composé le générique des « Simpson » ? | Danny Elfman | Hans Zimmer | Alan Menken | Randy Newman | Mike Post
== anime 2000
Quel compositeur accompagne les films du studio Ghibli de Hayao Miyazaki ? | Joe Hisaishi | Ryuichi Sakamoto | Yoko Kanno | Koji Kondo | Kenji Kawai
Quel groupe chante « All Star » au début de « Shrek » ? | Smash Mouth | Blink-182 | The Offspring | Sum 41 | Sugar Ray
== anime 2010
{Glaçon} Qui chante « Libérée, délivrée » dans la version française ? | Anaïs Delva | Cerise Calixte | Louane | Jenifer | Lorie
{Guitare} De quel film « Ne m'oublie pas » (« Remember Me ») est-elle la chanson ? | Coco | Encanto | Vaiana | Rio | Luca
{Vague} Dans quel film entend-on « Le Bleu lumière » ? | Vaiana | La Petite Sirène | Le Monde de Nemo | Luca | Lilo et Stitch
== anime 2020
Quel groupe chante « Enemy », le générique d'« Arcane » ? | Imagine Dragons | Linkin Park | Twenty One Pilots | OneRepublic | Coldplay
De qui ne faut-il pas parler dans « Encanto » ? | Bruno | Diego | Miguel | Pedro | Carlos
== jazz 1960
{Trompette} De quel instrument Louis Armstrong jouait-il ? | {Trompette} | {Saxophone} | {Piano} | {Violon} | {Accordéon}
{Saxophone} De quel instrument John Coltrane jouait-il ? | {Saxophone} | {Trompette} | {Piano} | {Guitare} | {Violon}
Dans quelle ville américaine le jazz est-il né ? | La Nouvelle-Orléans | New York | Chicago | Memphis | Nashville
Quel chanteur est surnommé « The King » ? | Elvis Presley | Chuck Berry | Frank Sinatra | Little Richard | Jerry Lee Lewis
Quel était le surnom de Frank Sinatra ? | The Voice | The King | The Duke | Satchmo | The Boss // The Duke, c'est Duke Ellington, et Satchmo, Louis Armstrong.
{Guitare} Quel guitariste a créé le jazz manouche ? | Django Reinhardt | B.B. King | Biréli Lagrène | Chuck Berry | Sacha Distel
Comment B.B. King appelait-il sa guitare ? | Lucille | Betty | Marilyn | Rosie | Georgia
Comment s'appelait la maison d'Elvis Presley à Memphis ? | Graceland | Neverland | Paisley Park | Dollywood | Sun House
Comment appelle-t-on l'improvisation chantée avec des syllabes, chère à Ella Fitzgerald ? | Le scat | Le slam | Le yodel | Le falsetto | Le gospel
== jazz 2000
De quel musicien indien Norah Jones est-elle la fille ? | Ravi Shankar | A.R. Rahman | Zakir Hussain | Ravi Coltrane | Trilok Gurtu
== country 1970
Quelle ville est la capitale de la country ? | Nashville | Memphis | Austin | Dallas | Atlanta
Quelle chanteuse a son propre parc d'attractions, Dollywood ? | Dolly Parton | Shania Twain | Joan Baez | Loretta Lynn | Emmylou Harris
Quel chanteur était surnommé « l'homme en noir » ? | Johnny Cash | Willie Nelson | Kenny Rogers | Bob Dylan | Roy Orbison
Quel chanteur folk a reçu le prix Nobel de littérature en 2016 ? | Bob Dylan | Leonard Cohen | Neil Young | Cat Stevens | Paul Simon
De quel pays venait Leonard Cohen ? | {Canada} | {États-Unis} | {Royaume-Uni} | {Irlande} | {Australie}
== country 1990
De quel pays vient le groupe Rednex (« Cotton Eye Joe ») ? | {Suède} | {États-Unis} | {Pays-Bas} | {Allemagne} | {Canada}
== country 2020
Quel album country Beyoncé a-t-elle sorti en 2024 ? | Cowboy Carter | Renaissance | Lemonade | Texas Queen | Homecoming
== kpop 2010
{Corée du Sud} Que veut dire le « K » de K-pop ? | Korean (coréen) | King | Kids | Karaoke | Kyoto
Combien de chanteuses forment BLACKPINK ? | 4 | 3 | 5 | 7 | 9
Comment s'appellent les fans de BTS ? | Les ARMY | Les BLINK | Les Swifties | Les ONCE | Les STAY // BLINK, ce sont les fans de BLACKPINK.
{Danse} Quel animal imite la danse de « Gangnam Style » ? | Le cheval | Le poulet | Le kangourou | Le singe | Le crabe
Que désigne Gangnam ? | Un quartier de Séoul | Un plat coréen | Une danse traditionnelle | Une marque de voiture | Un dieu coréen
== kpop 2020
De quel pays vient LISA, de BLACKPINK ? | {Thaïlande} | {Corée du Sud} | {Japon} | {Viêt Nam} | {Chine}
De quel dessin animé « Idol » de YOASOBI est-elle le générique ? | Oshi no Ko | Demon Slayer | One Piece | Spy x Family | Chainsaw Man
Comment s'appelle un appel de fans rythmé pendant un concert de K-pop ? | Un fanchant | Un light stick | Un comeback | Un bias | Un maknae
== fete 1970
Quelle danse fait-on en file, les mains sur les épaules, avec La Bande à Basile ? | La chenille | Le madison | La macarena | Le twist | Le tango
Quelles lettres forme-t-on avec les bras sur le tube des Village People ? | Y, M, C et A | D, I, S et C | F, B, I | U, S et A | A, B, B et A
== fete 1990
{Danse} Quel tube de l'été 1996 a une chorégraphie avec les mains et les hanches ? | Macarena | Lambada | Samba de Janeiro | Ketchup Song | Tubthumping
De quel pays venait le duo Los del Río ? | {Espagne} | {Mexique} | {Portugal} | {Cuba} | {Colombie}
Quel tube de Gala est devenu un chant de supporters de foot ? | Freed from Desire | Come into My Life | Let a Boy Cry | Suddenly | Everyone Has Inside
== fete 2000
Qu'est-ce qui est « serré au fond de la boîte » chez Patrick Sébastien ? | Les sardines | Les anchois | Les serviettes | Les petits pois | Les danseurs
== noel 1960
Quel chanteur interprète « Petit papa Noël » depuis 1946 ? | Tino Rossi | Charles Trenet | Bing Crosby | Luis Mariano | Georges Guétary
{Glaçon} Quel chanteur a rendu « White Christmas » célèbre ? | Bing Crosby | Frank Sinatra | Dean Martin | Elvis Presley | Nat King Cole
Dans quelle langue sont les couplets de « Feliz Navidad » ? | En espagnol et en anglais | En portugais et en italien | En latin | En français et en espagnol | En catalan
De quelle couleur est le nez du renne Rudolph ? | Rouge | Bleu | Noir | Vert | Doré
== noel 1980
Pour quel pays Band Aid a-t-il chanté en 1984 ? | {Éthiopie} | {Kenya} | {Mali} | {Ghana} | {Nigeria}
Quel musicien a réuni Band Aid ? | Bob Geldof | Bono | Sting | George Michael | Phil Collins
== noel 1990
{Cloche} Quelle chanteuse est surnommée « la reine de Noël » ? | Mariah Carey | Céline Dion | Whitney Houston | Kylie Minogue | Kelly Clarkson
== noel 2010
Quel chanteur canadien a sorti l'album « Christmas » en 2011 ? | Michael Bublé | Justin Bieber | Bryan Adams | Drake | Garou
== eurovision 1970
Quelle chanteuse a offert à la France sa victoire de 1977 ? | Marie Myriam | Séverine | France Gall | Frida Boccara | Isabelle Aubret
Pour quel pays France Gall a-t-elle gagné en 1965 ? | {Luxembourg} | {France} | {Belgique} | {Suisse} | {Italie}
== eurovision 1980
Pour quel pays Céline Dion a-t-elle gagné en 1988 ? | {Suisse} | {Canada} | {France} | {Belgique} | {Luxembourg}
Quel âge avait Sandra Kim quand elle a gagné pour la Belgique en 1986 ? | 13 ans | 15 ans | 16 ans | 18 ans | 20 ans
Quel chanteur a gagné deux fois l'Eurovision comme interprète, en 1980 et 1987 ? | Johnny Logan | Cliff Richard | Toto Cutugno | Alexander Rybak | Domenico Modugno
== eurovision 1990
Quel pays a gagné trois fois de suite, de 1992 à 1994 ? | {Irlande} | {Suède} | {Royaume-Uni} | {Norvège} | {Italie}
== eurovision 2000
{Violon} Pour quel pays Alexander Rybak a-t-il gagné avec son violon en 2009 ? | {Norvège} | {Suède} | {Islande} | {Finlande} | {Danemark}
{Diable} Quel groupe déguisé en monstres a gagné en 2006 ? | Lordi | Rammstein | Gwar | Kiss | Slipknot
De quel pays vient Lordi ? | {Finlande} | {Suède} | {Norvège} | {Estonie} | {Islande}
== eurovision 2010
Quel pays a gagné avec Conchita Wurst en 2014 ? | {Autriche} | {Allemagne} | {Suisse} | {Pays-Bas} | {Suède}
Quel pays a gagné avec Salvador Sobral en 2017 ? | {Portugal} | {Espagne} | {Brésil} | {Italie} | {Croatie}
== eurovision 2020
Quelle chanteuse a gagné l'Eurovision deux fois, en 2012 et 2023 ? | Loreen | Lena | Netta | Ruslana | Carola
Pour quel pays Nemo a-t-il gagné en 2024 ? | {Suisse} | {Autriche} | {Suède} | {Allemagne} | {Pays-Bas}
Quelle est la note la plus haute donnée par un pays à l'Eurovision ? | 12 points | 10 points | 15 points | 20 points | 100 points
== jeu 1980
Quel compositeur a écrit les musiques de Super Mario et de Zelda ? | Koji Kondo | Nobuo Uematsu | Junichi Masuda | Joe Hisaishi | Yoko Shimomura
{Russie} De quel pays vient l'air traditionnel de Tetris ? | {Russie} | {Pologne} | {Japon} | {Grèce} | {Égypte}
== jeu 1990
Quel compositeur est célèbre pour les Final Fantasy ? | Nobuo Uematsu | Koji Kondo | Hans Zimmer | Akira Yamaoka | Jeremy Soule
De quel instrument Link joue-t-il dans un Zelda de 1998 ? | L'ocarina | La harpe | La guitare | Le tambour | Le violon
Quel thème de Street Fighter II est réputé « aller avec tout » ? | Celui de Guile | Celui de Ryu | Celui de Ken | Celui de Blanka | Celui de Chun-Li
== jeu 2000
Quelle récompense « Baba Yetu », de Civilization IV, a-t-elle été la première musique de jeu à gagner ? | Un Grammy Award | Un Oscar | Une Victoire de la musique | Un Emmy Award | Un Golden Globe
{Guitare} Quel jeu se joue avec une fausse guitare en plastique ? | Guitar Hero | Just Dance | SingStar | Beat Saber | Dance Dance Revolution
== jeu 2010
Quel compositeur a écrit les musiques douces de Minecraft ? | C418 | Toby Fox | Daft Punk | Kevin MacLeod | Jesper Kyd
Qui a créé Undertale et composé « Megalovania » ? | Toby Fox | C418 | Notch | Jonathan Blow | Hideo Kojima
== jeu 2020
Quel studio français a créé « Clair Obscur : Expedition 33 » ? | Sandfall Interactive | Ubisoft | Arkane | Quantic Dream | Dontnod
== comedie 1970
Qui a composé la musique de « Starmania » ? | Michel Berger | Luc Plamondon | Jean-Jacques Goldman | Michel Legrand | Richard Cocciante // Luc Plamondon en a écrit les paroles.
Quel animal est au centre de l'histoire d'« Émilie Jolie », dans la chanson d'Henri Salvador ? | Un hérisson | Un lapin | Un raton laveur | Une autruche | Un chat
== comedie 1980
D'après quel écrivain a-t-on créé « Les Misérables » ? | Victor Hugo | Émile Zola | Alexandre Dumas | Honoré de Balzac | Gaston Leroux
Quelle comédie musicale se passe sous l'opéra Garnier ? | Le Fantôme de l'Opéra | Cats | Notre-Dame de Paris | Chicago | Hair
== comedie 1990
Qui jouait Quasimodo dans « Notre-Dame de Paris » en 1998 ? | Garou | Bruno Pelletier | Patrick Fiori | Daniel Lavoie | Luck Mervil
Qui jouait Esmeralda dans « Notre-Dame de Paris » en 1998 ? | Hélène Ségara | Julie Zenatti | Lara Fabian | Natasha St-Pier | Hélène Rollès
== comedie 2000
Qui jouait Louis XIV dans « Le Roi Soleil » ? | Emmanuel Moire | Christophe Maé | Merwan Rim | Damien Sargue | Florent Mothe
== comedie 2010
Quel personnage historique raconte la comédie musicale « Hamilton » ? | Un père fondateur des États-Unis | Un pilote de Formule 1 | Un roi d'Angleterre | Un président français | Un explorateur
== rebus 1960
{Bague}{Feu} Quelle chanson se cache dans ces images ? | Ring of Fire | Jolene | Suzanne | Wild World | Santiano
`;

/* Numéros Deezer vérifiés (facultatif : sans numéro, le jeu cherche la chanson par son nom). */
window.CHANSONS_ID = {};

window.QCM_IMAGES = {"Accordéon": "accordeon", "Afrique du Sud": "afrique-du-sud", "Algérie": "algerie", "Allemagne": "allemagne", "Argentine": "argentine", "Australie": "australie", "Autriche": "autriche", "Ballon gonflable": "ballon-gonflable", "Banane": "banane", "Belgique": "belgique", "Boisson chaude": "boisson-chaude", "Bonbon": "bonbon", "Bouche": "bouche", "Bougie": "bougie", "Brique": "brique", "Brésil": "bresil", "Bébé": "bebe", "Cameroun": "cameroun", "Canada": "canada", "Casque audio": "casque-audio", "Chameau": "chameau", "Chaussure": "chaussure", "Chauve-souris": "chauve-souris", "Chine": "chine", "Citrouille d'Halloween": "citrouille-d-halloween", "Cloche": "cloche", "Colombie": "colombie", "Corée du Sud": "coree-du-sud", "Couronne": "couronne", "Croatie": "croatie", "Cuba": "cuba", "Côte d'Ivoire": "cote-d-ivoire", "Cœur rouge": "coeur-rouge", "Cœur violet": "coeur-violet", "Danemark": "danemark", "Danse": "danse", "Diable": "diable", "Dynamite": "dynamite", "Escarpin": "escarpin", "Espagne": "espagne", "Estonie": "estonie", "Femme": "femme", "Feu": "feu", "Finlande": "finlande", "Fleur de cerisier": "fleur-de-cerisier", "France": "france", "Fumée": "fumee", "Gant de boxe": "gant-de-boxe", "Ghana": "ghana", "Glace": "glace", "Glaçon": "glacon", "Grèce": "grece", "Guitare": "guitare", "Haut-de-forme": "haut-de-forme", "Haut-parleur": "haut-parleur", "Homme": "homme", "Horloge": "horloge", "Hôtel": "hotel", "Irlande": "irlande", "Islande": "islande", "Italie": "italie", "Jamaïque": "jamaique", "Japon": "japon", "Joker": "joker", "Kenya": "kenya", "Liban": "liban", "Lion": "lion", "Lunettes de soleil": "lunettes-de-soleil", "Luxembourg": "luxembourg", "Mali": "mali", "Maroc": "maroc", "Mexique": "mexique", "Nigeria": "nigeria", "Norvège": "norvege", "Note de musique": "note-de-musique", "Nouvelle-Zélande": "nouvelle-zelande", "Nuage": "nuage", "Orage": "orage", "Papillon": "papillon", "Paquebot": "paquebot", "Parapluie": "parapluie", "Pays-Bas": "pays-bas", "Permis": "permis", "Piano": "piano", "Planète Terre": "planete-terre", "Pleine lune": "pleine-lune", "Pluie": "pluie", "Point d'interrogation": "point-d-interrogation", "Pologne": "pologne", "Pop-corn": "pop-corn", "Portugal": "portugal", "Poupées": "poupees", "Radioactif": "radioactif", "Reine": "reine", "Robot": "robot", "Rose": "rose", "Royaume-Uni": "royaume-uni", "Russie": "russie", "Saxophone": "saxophone", "Sel": "sel", "Smartphone": "smartphone", "Soleil": "soleil", "Sourire": "sourire", "Suisse": "suisse", "Suède": "suede", "Sénégal": "senegal", "Tablette de chocolat": "tablette-de-chocolat", "Tambour": "tambour", "Taxi": "taxi", "Tente": "tente", "Thaïlande": "thailande", "Tigre": "tigre", "Tour Eiffel": "tour-eiffel", "Tournesol": "tournesol", "Trompette": "trompette", "Téléphone": "telephone", "Vague": "vague", "Vent": "vent", "Violon": "violon", "Visage": "visage", "Viêt Nam": "viet-nam", "Voiture": "voiture", "Zombie": "zombie", "Échelle": "echelle", "Éclair": "eclair", "École": "ecole", "Écosse": "ecosse", "Église": "eglise", "Égypte": "egypte", "États-Unis": "etats-unis", "Éthiopie": "ethiopie", "Œil": "oeil", "Bague": "bague"};

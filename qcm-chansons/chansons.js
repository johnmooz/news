/* Quiz Chansons : la banque de chansons et de questions (facile à compléter).

   CHANSONS : une ligne = une chanson, sous le titre de son style principal (== pop, rock, metal, electro, hardcore, rap, soul, variete, monde, classique, film, serie, anime).
   Artiste | Titre | année | voix et langue | autres styles | artistes invités
   Voix : H chanteur, F chanteuse, G groupe, I morceau de DJ ou sans chant, C musique classique. Langue : f français, e anglais, x autre.
   Pour le classique, on ajoute les mots à chercher et ceux que le titre trouvé doit contenir.
   Pour film, serie et anime (dessins animés) : Œuvre | Morceau | année de l'œuvre | T c (compositeur), T i (interprète) ou T x (inconnu) | | son nom | mots à chercher | mots que le titre doit contenir (* : n'importe quel interprète).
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
O-Zone | Dragostea din tei | 2003 | G x | electro
Las Ketchup | Aserejé | 2002 | G x | monde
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
PSY | Gangnam Style | 2012 | H x | electro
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
Rosé | APT. | 2024 | F e | | Bruno Mars
BTS | Dynamite | 2020 | G e
Lady Gaga | Abracadabra | 2025 | F e | electro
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
Måneskin | Zitti e buoni | 2021 | G x
Måneskin | I Wanna Be Your Slave | 2021 | G e
The Rolling Stones | Angry | 2023 | G e
Linkin Park | The Emptiness Machine | 2024 | G e | metal
Indochine | Nos célébrations | 2020 | G f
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
Gala | Freed from Desire | 1996 | F e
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
Lil Nas X | Old Town Road | 2019 | H e
Travis Scott | SICKO MODE | 2018 | H e
13 Organisé | Bande organisée | 2020 | G f | | Jul, SCH, Soso Maness
Orelsan | L'Odeur de l'essence | 2021 | H f
Kendrick Lamar | Not Like Us | 2024 | H e
Jack Harlow | First Class | 2022 | H e
Doja Cat | Paint the Town Red | 2023 | F e
Gazo | DIE | 2022 | H f
== soul
Aretha Franklin | Respect | 1967 | F e
Stevie Wonder | Superstition | 1972 | H e
Bill Withers | Ain't No Sunshine | 1971 | H e
Earth, Wind & Fire | September | 1978 | G e
Gloria Gaynor | I Will Survive | 1978 | F e
Chic | Le Freak | 1978 | G e
Village People | Y.M.C.A. | 1978 | G e | pop
Marvin Gaye | Sexual Healing | 1982 | H e
Lionel Richie | All Night Long (All Night) | 1983 | H e
Stevie Wonder | I Just Called to Say I Love You | 1984 | H e | pop
Prince | Purple Rain | 1984 | H e | rock
Prince | Kiss | 1986 | H e | pop
Tina Turner | What's Love Got to Do with It | 1984 | F e | pop
Kool & the Gang | Celebration | 1980 | G e
Diana Ross | Upside Down | 1980 | F e
Imagination | Just an Illusion | 1982 | G e
Whitney Houston | I Will Always Love You | 1992 | F e | pop
TLC | Waterfalls | 1994 | G e
Destiny's Child | Say My Name | 1999 | G e
Jamiroquai | Virtual Insanity | 1996 | G e
Mariah Carey | All I Want for Christmas Is You | 1994 | F e | pop
Boyz II Men | End of the Road | 1992 | G e
Lauryn Hill | Doo Wop (That Thing) | 1998 | F e | rap
Beyoncé | Crazy in Love | 2003 | F e | pop | JAY-Z
Beyoncé | Single Ladies (Put a Ring on It) | 2008 | F e | pop
Alicia Keys | Fallin' | 2001 | F e
Amy Winehouse | Rehab | 2006 | F e
Amy Winehouse | Back to Black | 2006 | F e
Usher | Yeah! | 2004 | H e | rap | Lil Jon
Gnarls Barkley | Crazy | 2006 | G e
Black Eyed Peas | I Gotta Feeling | 2009 | G e | pop
Duffy | Mercy | 2008 | F e | pop
Mark Ronson | Uptown Funk | 2014 | H e | pop | Bruno Mars
Sam Smith | Stay with Me | 2014 | H e | pop
John Legend | All of Me | 2013 | H e | pop
Aloe Blacc | I Need a Dollar | 2010 | H e
Silk Sonic | Leave the Door Open | 2021 | G e | | Bruno Mars
SZA | Kill Bill | 2022 | F e
Beyoncé | CUFF IT | 2022 | F e | pop
Steve Lacy | Bad Habit | 2022 | H e
== variete
Claude François | Alexandrie Alexandra | 1977 | H f | soul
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
Michel Sardou | Les Lacs du Connemara | 1981 | H f
Jean-Jacques Goldman | Quand la musique est bonne | 1982 | H f | rock
Jean-Jacques Goldman | Envole-moi | 1984 | H f | rock
Daniel Balavoine | L'Aziza | 1985 | H f | pop
Mylène Farmer | Libertine | 1986 | F f | pop
Mylène Farmer | Sans contrefaçon | 1987 | F f | pop
Renaud | Mistral gagnant | 1985 | H f
Desireless | Voyage, voyage | 1986 | F f | pop electro
Images | Les Démons de minuit | 1986 | G f | pop
Gold | Capitaine abandonné | 1985 | G f | pop
Partenaire particulier | Partenaire particulier | 1985 | G f | pop
Jeanne Mas | En rouge et noir | 1986 | F f | pop
Les Rita Mitsouko | Marcia Baïla | 1984 | G f | pop rock
Début de soirée | Nuit de folie | 1988 | G f | pop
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
Amir | J'ai cherché | 2016 | H f | pop
Clara Luciani | La Grenade | 2018 | F f | pop
Aya Nakamura | Djadja | 2018 | F f | pop soul
Slimane | Mon amour | 2023 | H f | pop
Clara Luciani | Le Reste | 2021 | F f | pop
Juliette Armanet | Le Dernier Jour du disco | 2021 | F f | pop
Stromae | L'enfer | 2022 | H f | pop
Barbara Pravi | Voilà | 2020 | F f
Santa | Popcorn salé | 2023 | F f | pop
Pierre Garnier | Ceux qu'on était | 2024 | H f | pop
Zaho de Sagazan | La Symphonie des éclairs | 2023 | F f | electro
Angèle | Bruxelles je t'aime | 2021 | F f | pop
Vitaa & Slimane | Ça va ça vient | 2019 | G f | pop
== monde
Bob Marley & the Wailers | No Woman, No Cry | 1974 | G e
Bob Marley & the Wailers | Could You Be Loved | 1980 | G e
UB40 | Red Red Wine | 1983 | G e | pop
Kassav' | Zouk la sé sèl médikaman nou ni | 1984 | G x
Kaoma | Lambada | 1989 | G x | pop
La Compagnie Créole | C'est bon pour le moral | 1983 | G f | variete
Gipsy Kings | Bamboléo | 1987 | G x
Alpha Blondy | Brigadier Sabari | 1982 | H x
Johnny Clegg & Savuka | Asimbonanga | 1987 | G x
Los del Río | Macarena | 1993 | G x | pop
Manu Chao | Bongo Bong | 1998 | H x
Buena Vista Social Club | Chan Chan | 1997 | G x
Lou Bega | Mambo No. 5 (A Little Bit of...) | 1999 | H e | pop
Shaggy | It Wasn't Me | 2000 | H e | pop
Sean Paul | Get Busy | 2002 | H e | rap
Magic System | 1er Gaou | 1999 | G f
Daddy Yankee | Gasolina | 2004 | H x | rap
Amadou & Mariam | Sénégal Fast Food | 2004 | G f | | Manu Chao
Sinsemilia | Tout le bonheur du monde | 2004 | G f | variete
Luis Fonsi | Despacito | 2017 | H x | pop | Daddy Yankee
Bad Bunny | Tití me preguntó | 2022 | H x | rap
Magic! | Rude | 2013 | G e | pop
Burna Boy | Last Last | 2022 | H e | rap
Rema | Calm Down | 2022 | H e | pop
ROSALÍA | DESPECHÁ | 2022 | F x | pop
Karol G | Si antes te hubiera conocido | 2024 | F x
Shakira | Waka Waka (This Time for Africa) | 2010 | F e | pop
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
== film
Star Wars | Main Title | 1977 | T c | | John Williams | john williams star wars main theme | star wars
L'Empire contre-attaque | The Imperial March | 1980 | T c | | John Williams | john williams imperial march | imperial march
Les Dents de la mer | Main Title | 1975 | T c | | John Williams | john williams jaws theme | jaws
Superman (avec Christopher Reeve) | Superman March | 1978 | T c | | John Williams | john williams superman theme | superman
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
Le Bon, la Brute et le Truand | The Good, the Bad and the Ugly | 1966 | T c | | Ennio Morricone | ennio morricone the good the bad and the ugly | good the bad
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
Le Grand Blond avec une chaussure noire | Le Grand Blond | 1972 | T c | | Vladimir Cosma | vladimir cosma le grand blond avec une chaussure noire | grand blond
Un homme et une femme | Un homme et une femme | 1966 | T c | | Francis Lai
Requiem for a Dream | Lux Aeterna | 2000 | T c | | Clint Mansell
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
MacGyver | MacGyver Theme | 1985 | T c | | Randy Edelman | macgyver theme | *macgyver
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
Le Prince de Bel-Air | The Fresh Prince of Bel-Air | 1990 | T i | | Will Smith | will smith fresh prince of bel-air | fresh prince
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
Plus belle la vie | Plus belle la vie | 2004 | T x | |  | plus belle la vie generique | *plus belle la vie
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
Severance | Severance Main Titles | 2022 | T c | | Theodore Shapiro | theodore shapiro severance main titles | severance
Euphoria | All for Us | 2019 | T i | | Labrinth
Ted Lasso | Ted Lasso Theme | 2020 | T i | | Marcus Mumford | marcus mumford tom howe ted lasso theme | ted lasso
Only Murders in the Building | Main Title Theme | 2021 | T c | | Siddhartha Khosla | siddhartha khosla only murders in the building main title | only murders
Andor | Andor Main Title Theme | 2022 | T c | | Nicholas Britell | nicholas britell andor main title theme | andor
== anime
Goldorak | Goldorak le grand | 1978 | T i | | Noam | noam goldorak | *goldorak
Albator | Albator, le corsaire de l'espace | 1978 | T i | | Éric Charden | eric charden albator | *albator
Candy | Candy | 1978 | T i | | Dominique Poulain | candy generique dessin anime dominique poulain | *candy
Capitaine Flam | Capitaine Flam | 1981 | T i | | Richard Simon | capitaine flam richard simon | *capitaine flam
Ulysse 31 | Ulysse 31 | 1981 | T i | | Lionel Leroy | ulysse 31 lionel leroy | *ulysse
Les Mystérieuses Cités d'or | Les Mystérieuses Cités d'or | 1983 | T c | | Shuki Levy et Haim Saban | les mysterieuses cites d'or generique | *cites dor
Cobra | Cobra | 1985 | T x | |  | cobra generique dessin anime | *cobra
Inspecteur Gadget | Inspecteur Gadget | 1983 | T i | | Jacques Cardona | inspecteur gadget jacques cardona | *inspecteur gadget
Il était une fois la vie | Hymne à la vie | 1987 | T i | | Sandra Kim | il etait une fois la vie hymne a la vie sandra kim | *la vie
Tom Sawyer | Tom Sawyer, c'est l'Amérique | 1982 | T i | | Elfie Astier | tom sawyer elfie astier generique | *tom sawyer
Barbapapa | Barbapapa | 1974 | T i | | Ricet Barrier | barbapapa generique | *barbapapa
Maya l'abeille | Maya l'abeille | 1978 | T x | |  | maya l'abeille generique | *maya
Olive et Tom | Olive et Tom | 1988 | T x | |  | olive et tom generique | *olive et tom
Jeanne et Serge | Jeanne et Serge | 1987 | T i | | Valérie Barouille | jeanne et serge generique | *jeanne et serge
Nicky Larson | L'amour et le feu (Nicky Larson) | 1987 | T i | | Jean-Paul Césari | nicky larson jean-paul cesari | *nicky larson
Dragon Ball | Dragon Ball | 1988 | T i | | Ariane | ariane dragon ball generique | *dragon ball
Dragon Ball Z | Cha-La Head-Cha-La | 1989 | T i | | Hironobu Kageyama | cha-la head-cha-la hironobu kageyama | *cha la head
Les Chevaliers du Zodiaque | Les Chevaliers du Zodiaque | 1988 | T i | | Bernard Minet | bernard minet les chevaliers du zodiaque | chevaliers zodiaque
Sailor Moon | Sailor Moon | 1993 | T i | | Bernard Minet | bernard minet sailor moon | sailor moon
Ken le Survivant | Ken le Survivant | 1988 | T i | | Bernard Minet | bernard minet ken le survivant | ken
Les Schtroumpfs | La Chanson des Schtroumpfs | 1983 | T i | | Dorothée | dorothee schtroumpfs | schtroumpfs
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
Miraculous | Miraculous | 2015 | T i | | Lou et Lenni-Kim | miraculous lou lenni-kim generique | *miraculous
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
Kirikou et la Sorcière | Kirikou | 1998 | T c | | Youssou N'Dour | kirikou youssou n'dour | *kirikou
Dragons | Test Drive | 2010 | T c | | John Powell | john powell test drive how to train your dragon | test drive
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
`;

/* Numéros Deezer vérifiés (facultatif : sans numéro, le jeu cherche la chanson par son nom). */
window.CHANSONS_ID = {};

window.QCM_IMAGES = {"Accordéon": "accordeon", "Afrique du Sud": "afrique-du-sud", "Algérie": "algerie", "Allemagne": "allemagne", "Argentine": "argentine", "Australie": "australie", "Autriche": "autriche", "Ballon gonflable": "ballon-gonflable", "Banane": "banane", "Belgique": "belgique", "Boisson chaude": "boisson-chaude", "Bonbon": "bonbon", "Bouche": "bouche", "Bougie": "bougie", "Brique": "brique", "Brésil": "bresil", "Bébé": "bebe", "Cameroun": "cameroun", "Canada": "canada", "Casque audio": "casque-audio", "Chameau": "chameau", "Chaussure": "chaussure", "Chauve-souris": "chauve-souris", "Chine": "chine", "Citrouille d'Halloween": "citrouille-d-halloween", "Cloche": "cloche", "Colombie": "colombie", "Corée du Sud": "coree-du-sud", "Couronne": "couronne", "Croatie": "croatie", "Cuba": "cuba", "Côte d'Ivoire": "cote-d-ivoire", "Cœur rouge": "coeur-rouge", "Cœur violet": "coeur-violet", "Danemark": "danemark", "Danse": "danse", "Diable": "diable", "Dynamite": "dynamite", "Escarpin": "escarpin", "Espagne": "espagne", "Estonie": "estonie", "Femme": "femme", "Feu": "feu", "Finlande": "finlande", "Fleur de cerisier": "fleur-de-cerisier", "France": "france", "Fumée": "fumee", "Gant de boxe": "gant-de-boxe", "Ghana": "ghana", "Glace": "glace", "Glaçon": "glacon", "Grèce": "grece", "Guitare": "guitare", "Haut-de-forme": "haut-de-forme", "Haut-parleur": "haut-parleur", "Homme": "homme", "Horloge": "horloge", "Hôtel": "hotel", "Irlande": "irlande", "Islande": "islande", "Italie": "italie", "Jamaïque": "jamaique", "Japon": "japon", "Joker": "joker", "Kenya": "kenya", "Liban": "liban", "Lion": "lion", "Lunettes de soleil": "lunettes-de-soleil", "Luxembourg": "luxembourg", "Mali": "mali", "Maroc": "maroc", "Mexique": "mexique", "Nigeria": "nigeria", "Norvège": "norvege", "Note de musique": "note-de-musique", "Nouvelle-Zélande": "nouvelle-zelande", "Nuage": "nuage", "Orage": "orage", "Papillon": "papillon", "Paquebot": "paquebot", "Parapluie": "parapluie", "Pays-Bas": "pays-bas", "Permis": "permis", "Piano": "piano", "Planète Terre": "planete-terre", "Pleine lune": "pleine-lune", "Pluie": "pluie", "Point d'interrogation": "point-d-interrogation", "Pologne": "pologne", "Pop-corn": "pop-corn", "Portugal": "portugal", "Poupées": "poupees", "Radioactif": "radioactif", "Reine": "reine", "Robot": "robot", "Rose": "rose", "Royaume-Uni": "royaume-uni", "Russie": "russie", "Saxophone": "saxophone", "Sel": "sel", "Smartphone": "smartphone", "Soleil": "soleil", "Sourire": "sourire", "Suisse": "suisse", "Suède": "suede", "Sénégal": "senegal", "Tablette de chocolat": "tablette-de-chocolat", "Tambour": "tambour", "Taxi": "taxi", "Tente": "tente", "Thaïlande": "thailande", "Tigre": "tigre", "Tour Eiffel": "tour-eiffel", "Tournesol": "tournesol", "Trompette": "trompette", "Téléphone": "telephone", "Vague": "vague", "Vent": "vent", "Violon": "violon", "Visage": "visage", "Viêt Nam": "viet-nam", "Voiture": "voiture", "Zombie": "zombie", "Échelle": "echelle", "Éclair": "eclair", "École": "ecole", "Écosse": "ecosse", "Église": "eglise", "Égypte": "egypte", "États-Unis": "etats-unis", "Éthiopie": "ethiopie", "Œil": "oeil"};

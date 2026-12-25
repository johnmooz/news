# Réseau de transport : stations IGN, voies aériennes IGN, tronçons souterrains interpolés entre stations
import json
from shapely.geometry import LineString,Point
F=json.load(open('data/ign/mel_troncon_de_voie_ferree.json'))
def seg(nat):
    o=[]
    for f in F:
        p=f['properties']
        if p['nature']==nat and str(p.get('nombre_de_voies'))=='2':
            c=f['geometry']['coordinates'];c=c[0] if isinstance(c[0][0],list) else c;o.append(([(a[0]-704494,a[1]-7059999) for a in c],int(p['position_par_rapport_au_sol'] or 0)))
    return o
L1=[('4 Cantons – Stade Pierre-Mauroy',5361,-3490),('Cité scientifique – Pr Gabillard',5605,-2816),('Triolo',5483,-2200),("Villeneuve-d'Ascq – Hôtel de Ville",4780,-1972),('Pont de Bois',4571,-1404),('Square Flandres',3732,-1285),("Mairie d'Hellemmes",3250,-1083),('Marbrerie',2444,-741),('Fives',1925,-411),('Caulier',1696,-29),('Gare Lille-Flandres',532,23),('Rihour',-25,-122),('République – Beaux-Arts',-126,-534),('Gambetta',-789,-1176),('Wazemmes',-845,-1511),('Porte des Postes',-896,-2029),('CHU – Centre Oscar-Lambret',-1910,-2649),('CHU – Eurasanté',-1738,-3239)]
L2=[('Saint-Philibert',-6312,1692),('Bourg',-5515,974),('Maison des Enfants',-4872,1027),('Mitterie',-3939,1111),('Pont Supérieur',-3520,861),('Lomme – Lambersart',-3199,417),('Canteleu – Euratechnologies',-2763,14),('Bois Blancs',-2334,-295),('Port de Lille',-1985,-774),('Cormontaigne',-1661,-1206),('Montebello',-1260,-1680),('Porte des Postes',-896,-2029),("Porte d'Arras",-73,-2151),('Porte de Douai',596,-2116),('Porte de Valenciennes',1099,-1767),('Lille Grand Palais',892,-971),('Mairie de Lille',524,-443),('Gare Lille-Flandres',532,23),('Gare Lille-Europe',956,211),('Saint-Maurice Pellevoisin',1780,620),('Mons Sarts',2523,579),('Mairie de Mons',3273,601),('Fort de Mons',3971,578),('Les Prés – Edgard-Pisani',4444,1442),('Jean-Jaurès',5067,2414),('Wasquehal – Pavé de Lille',4711,3003),('Wasquehal – Hôtel de Ville',4772,3659),('Croix – Centre',5878,4192),('Mairie de Croix',6542,4708),('Épeule – Montesquieu',7063,5252),('Roubaix – Charles-de-Gaulle',7543,5549),('Eurotéléport',8225,6077),("Roubaix – Grand'Place",7822,6117),('Gare Jean-Lebas',7107,6566),('Alsace',6915,7085),('Mercure',6862,7610),('Carliers',6804,8225),('Tourcoing – Sébastopol',7013,8882),('Tourcoing – Centre',6761,9350),('Colbert',6604,9859),('Phalempins',6654,10657),('Pont de Neuville',7621,11133),('Bourgogne',8208,11450),('CH Dron',8280,11918)]
R=[('Gare Lille-Flandres',532,23),('Gare Lille-Europe',956,211),('Romarin',850,985),('Botanique',1104,1366),('Saint-Maur',1330,1693),('Buisson',1796,2200),('Brossolette',2175,2615),('Clemenceau – Hippodrome',2397,2838),('Croisé-Laroche',2776,3123),('Acacias',3280,3128),('Pont de Wasquehal',3834,3075),('La Terrasse',4428,3023),('Wasquehal – Pavé de Lille',4729,2997),('La Marque',6086,3285),('Villa Cavrois',6413,3580),("Bol d'Air",6576,3967),('Parc Barbieux',6977,4578),('Hôpital Victor-Provo',7383,4940),('Jean-Moulin',7713,5387),('Alfred-Mongy',7920,5701),('Eurotéléport',8165,6041)]
T=[*R[:9],('Foch',2856,3296),('Cerisaie',3348,4444),('Château-Rouge',3597,4759),('Cartelot',3981,5214),('Grand Cottignies',4293,5602),('Triez',4787,6203),('Trois Suisses',5323,6933),('Faidherbe',5609,7442),('Ma Campagne',6354,8161),('Pont hydraulique',6557,8460),('Victoire',6622,9037),('Tourcoing – Centre',6761,9350)]
def dans(c):return any(-1790<x<1790 and -1590<y<1290 for x,y in c)
aer=[[ [round(x,1),round(y,1)] for x,y in LineString(c).simplify(.4).coords] for c,p in seg('Métro') if dans(c) and p==1]
tram=[[ [round(x,1),round(y,1)] for x,y in LineString(c).simplify(.25).coords] for c,p in seg('Tramway') if dans(c)]
rd=lambda l:[[n,x,y] for n,x,y in l]
open('src/reseau.js','w').write('// Généré par carte/reseau.py : stations et voies IGN (BD TOPO)\nexport const LIGNES='+json.dumps({'1':rd(L1),'2':rd(L2),'R':rd(R),'T':rd(T)},ensure_ascii=False)+';\nexport const AERIEN='+json.dumps(aer)+';\nexport const TRAM='+json.dumps(tram)+';\n')
print(len(aer),[len(a) for a in aer],len(tram),[(a[0],a[-1]) for a in tram],[(a[0],a[-1]) for a in aer])

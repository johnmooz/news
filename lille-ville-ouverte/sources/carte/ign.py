import json,numpy as np,shapely
from shapely.geometry import shape,Point,Polygon,LineString,box,MultiPolygon
from shapely import affinity,force_2d
from shapely.ops import unary_union
OX,OY=704494,7059999
def lire(t):
    r=[]
    for f in json.load(open(f'data/ign/{t}.json')):
        g=affinity.translate(shape(f['geometry']),-OX,-OY);r.append((g,f['properties']))
    return r
MNT=np.fromfile('data/ign/mnt.bil','<f4').reshape(604,744)[::-1]  # 5 m, origine (-1860,-1660), y croissant

import json,numpy as np,shapely
from shapely.geometry import shape,Point,Polygon,LineString,box,MultiPolygon
from shapely import affinity,force_2d
from shapely.ops import unary_union
OX,OY=704494,7059999
def lire(t):
    r=[]
    d=json.load(open(f'data/ign8/{t}.json'))
    for f in d['features'] if isinstance(d,dict) else d:
        g=affinity.translate(shape(f['geometry']),-OX,-OY);r.append((g,f['properties']))
    return r
MNT=np.fromfile('data/ign8/mnt.bil','<f4').reshape(1732,1024)[::-1]  # 5 m, origine (-1860,-1660), y croissant

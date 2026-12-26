# Télécharge la BD TOPO et le relief IGN (Licence Ouverte Etalab 2.0) autour de la Grand'Place
import subprocess,json,sys
OX,OY=704494,7059999
b=(OX-3260,OY-2660,OX+1860,OY+6000)
def get(u,f=None):
    r=subprocess.run(['curl','-sS','--fail','-m','180','--retry','3',u]+(['-o',f] if f else []),capture_output=True)
    if r.returncode:raise SystemExit(r.stderr.decode())
    return r.stdout
for t in 'troncon_de_route batiment surface_hydrographique plan_d_eau troncon_hydrographique troncon_de_voie_ferree zone_de_vegetation terrain_de_sport cimetiere construction_surfacique construction_lineaire construction_ponctuelle zone_d_activite_ou_d_interet equipement_de_transport'.split():
    F=[];i=0
    while 1:
        j=json.loads(get(f"https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:{t}&OUTPUTFORMAT=application/json&SRSNAME=EPSG:2154&BBOX={b[0]},{b[1]},{b[2]},{b[3]},urn:ogc:def:crs:EPSG::2154&COUNT=2000&STARTINDEX={i}&SORTBY=cleabs"))
        F+=j['features'];i+=2000
        if len(j['features'])<2000:break
    json.dump(F,open(f'data/ign8/{t}.json','w'));print(t,len(F),flush=True)
w,h=(b[2]-b[0])//5,(b[3]-b[1])//5
get(f"https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&STYLES=&CRS=EPSG:2154&BBOX={b[0]},{b[1]},{b[2]},{b[3]}&WIDTH={w}&HEIGHT={h}&FORMAT=image/x-bil;bits=32",'data/ign8/mnt.bil');print(w,h)

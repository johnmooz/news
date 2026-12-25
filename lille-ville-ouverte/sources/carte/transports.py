# Voies de métro et de tram de toute la métropole (IGN BD TOPO), en mètres dans le repère du jeu
import subprocess,json,os
OX,OY=704494,7059999;os.makedirs('data/ign',exist_ok=True)
def wfs(t,b,f=''):
    F=[];i=0
    while 1:
        u=f"https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:{t}&OUTPUTFORMAT=application/json&SRSNAME=EPSG:2154&BBOX={b[0]},{b[1]},{b[2]},{b[3]},urn:ogc:def:crs:EPSG::2154&COUNT=2000&STARTINDEX={i}&SORTBY=cleabs"
        r=subprocess.run(['curl','-sS','--fail','-m','180','--retry','3',u],capture_output=True)
        if r.returncode:raise SystemExit(r.stderr.decode())
        j=json.loads(r.stdout);F+=j['features'];i+=2000
        if len(j['features'])<2000:return F
if __name__=='__main__':
    B=(697000,7052500,713500,7073500)
    for t in('troncon_de_voie_ferree','equipement_de_transport'):
        F=wfs(t,B);json.dump(F,open(f'data/ign/mel_{t}.json','w'));print(t,len(F))

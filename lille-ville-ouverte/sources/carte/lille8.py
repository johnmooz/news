# Lille d'après la BD TOPO et le RGE ALTI de l'IGN (Licence Ouverte Etalab 2.0). Repère : mètres, origine = colonne de la Déesse
import sys,json,gzip,math,random,struct,collections,re,time
sys.path.insert(0,'carte')
from ign8 import *
import cv2
from shapely.strtree import STRtree
from shapely.ops import substring,polygonize
from shapely.geometry import MultiLineString
from scipy.ndimage import gaussian_filter,distance_transform_edt
from monuments_ign import MON,COMMERCES
import lieux4 as L4
random.seed(59000);rnd=random.random;t0=time.time();dit=lambda *a:print(f'[{time.time()-t0:5.0f}s]',*a,flush=True)
X0,Y0,X1,Y1=-3160,-2560,1760,5880;EXT=box(X0,Y0,X1,Y1);C=200;P=10
U=lambda l:unary_union([g for g in l if not g.is_empty]) if l else Polygon()
geoms=lambda g:list(getattr(g,'geoms',[g])) if not g.is_empty else []
polys=lambda g:[p for p in geoms(g) if p.geom_type=='Polygon']
# ---- eau
eau=U([force_2d(g) for g,p in lire('surface_hydrographique') if g.area>900 and not(g.centroid.distance(Point(-20,-740))<130)]).intersection(EXT.buffer(30)).simplify(.4).buffer(0)
# ---- relief : grille de 10 m
gx=np.arange(X0,X1+1,P);gy=np.arange(Y0,Y1+1,P)
xs=(np.arange(1024)*5-3260+2.5);ys=(np.arange(1732)*5-2660+2.5)
M=MNT.copy();gw=shapely.contains_xy(eau.buffer(4),*np.meshgrid(xs,ys));idx_=distance_transform_edt(gw,return_distances=False,return_indices=True);M=M[tuple(idx_)]
M=gaussian_filter(M,1.6)
from scipy.interpolate import RegularGridInterpolator
HG=RegularGridInterpolator((ys,xs),M,bounds_error=False,fill_value=None)(np.stack(np.meshgrid(gy,gx,indexing='ij'),-1))-20
def h(x,y):
    x=np.asarray(x,float);y=np.asarray(y,float);u=np.clip((x-X0)/P,0,len(gx)-1.0001);v=np.clip((y-Y0)/P,0,len(gy)-1.0001);i=u.astype(int);j=v.astype(int);fx=u-i;fy=v-j
    a=HG[j,i];b=HG[j,i+1];c=HG[j+1,i];d=HG[j+1,i+1];return np.where(fx>=fy,a+(b-a)*fx+(d-b)*fy,a+(c-a)*fy+(d-c)*fx)
# ---- routes
E=[]
for g,p in lire('troncon_de_route'):
    if p['etat_de_l_objet']!='En service' or not g.intersects(EXT) or p['nature']=='Escalier':continue
    co=[tuple(c) for c in g.coords];n=p['nom_voie_ban_gauche'] or p['nom_voie_ban_droite'] or p['cpx_toponyme_route_nommee'] or ''
    if not n and p['cpx_numero']:n={'M651':'Boulevard Périphérique Est','N356':'Voie Rapide Urbaine'}.get(p['cpx_numero'],'')
    lv=int(p['position_par_rapport_au_sol'] or 0);na=p['nature'];w=p['largeur_de_chaussee'] or (p['nombre_de_voies'] or 0)*3
    s=p['sens_de_circulation'];un=s in('Sens direct','Sens inverse')
    if s=='Sens inverse':co=co[::-1]
    z=0
    if na=='Type autoroutier' or p['cpx_numero'] in('M651','N356') and na!='Bretelle':z=1
    elif na=='Bretelle' and (n=='' or 'riph' in n):z=2
    f='u' if un else ''
    if na in('Sentier','Chemin','Route empierrée') or p['acces_vehicule_leger']=='Physiquement impossible':f='q';w=2.4;un=False
    elif p['acces_vehicule_leger']!='Libre' and z==0:f='p' if abs(co[0][0]-50)<650 and -700<co[0][1]<650 else 'x';w=max(w,4.5)
    else:w=max(w,4.2 if un else 5.6)
    if z==1:w=max(w,8)
    if z==2:w=max(w,5)
    E.append(dict(n=n,w=float(w),f=f,z=z,lv=lv,co=co))
dit('troncons',len(E))
# troncons au-dessus d'un tunnel : traités comme ponts
tun=[e for e in E if e['lv']<0];TL=U([LineString([c[:2] for c in e['co']]) for e in tun])
for e in E:
    if e['lv']==0:
        l=LineString([c[:2] for c in e['co']])
        i=l.intersection(TL)
        if not i.is_empty and any(min(l.project(q),l.length-l.project(q))>2 for q in (geoms(i) if i.geom_type!='LineString' else [i.centroid]) if q.geom_type=='Point'):e['lv']=1
# les tunnels deviennent des tranchées à ciel ouvert : on creuse le relief
if tun:
    XX,YY=np.meshgrid(gx,gy)
    for e in tun:
        l=LineString([c[:2] for c in e['co']]);pt=shapely.points(XX,YY);d=shapely.distance(l,pt);m=d<e['w']/2+16
        cz=np.array([c[2] for c in e['co']]);cd=[l.project(Point(c[:2])) for c in e['co']];zz=np.interp(shapely.line_locate_point(l,pt[m]),cd,cz)-20
        k=np.clip((d[m]-e['w']/2-5)/11,0,1);HG[m]=np.minimum(HG[m],zz*(1-k)+HG[m]*k)
        e['lv']=0
cle=lambda c:(round(c[0]*5),round(c[1]*5))
# fusion des tronçons bout à bout de mêmes attributs
def fusion(E):
    enc=collections.defaultdict(list)
    for i,e in enumerate(E):enc[cle(e['co'][0])].append(i);enc[cle(e['co'][-1])].append(i)
    mort=set();par=list(range(len(E)))
    def tr(i):
        while par[i]!=i:i=par[i]
        return i
    for k,l in enc.items():
        if len(l)!=2:continue
        a,b=tr(l[0]),tr(l[1])
        if a==b:continue
        A,B=E[a],E[b]
        if any(A[q]!=B[q] for q in('n','w','f','z','lv')):continue
        ca,cb=A['co'],B['co'];u='u' in A['f']
        if cle(ca[-1])==k and cle(cb[0])==k:co=ca+cb[1:]
        elif cle(ca[0])==k and cle(cb[-1])==k:co=cb+ca[1:]
        elif u:continue
        elif cle(ca[-1])==k:co=ca+cb[::-1][1:]
        else:co=ca[::-1]+cb[1:]
        if cle(co[0])==cle(co[-1]) or LineString([c[:2] for c in co]).length>420:continue
        A['co']=co;par[b]=a;mort.add(b)
    return [e for i,e in enumerate(E) if i not in mort]
E=fusion(E);dit('apres fusion',len(E))
# noeuds
nid={};nodes=[]
def node(c):
    k=cle(c)
    if k not in nid:nid[k]=len(nodes);nodes.append([round(c[0],2),round(c[1],2)])
    return nid[k]
edges=[]
for e in E:
    p=[c[:2] for c in LineString([c[:2] for c in e['co']]).simplify(.15).coords];a,b=node(p[0]),node(p[-1])
    if a==b and LineString(p).length<12:continue
    if a==b:
        m=len(p)//2;c=node(p[m])
        edges+= [dict(e,p=p[:m+1],a=a,b=c),dict(e,p=p[m:],a=c,b=b)];continue
    edges.append(dict(e,p=p,a=a,b=b))
niv0=set()
for e in edges:
    if e['lv']<=0:niv0|={e['a'],e['b']}
# profil en long des ponts, puis dégagement : on creuse sous les ponts trop bas ou on relève le tablier
PTS=[e for e in edges if e['lv']>0];SOLV=[e for e in edges if e['lv']<=0 and not set('pq')&set(e['f'])];bosse=collections.defaultdict(list)
for e in PTS:e['p0']=e['p']
def profils():
    nz=collections.defaultdict(list)
    for e in PTS:
        l=LineString([c[:2] for c in e['co']]);cd=[];cz=[]
        for c in e['co']:
            if c[2]>-100:cd.append(l.project(Point(c[:2])));cz.append(c[2]-20)
        L=LineString(e['p0']);ds=np.linspace(0,L.length,max(2,int(L.length/6)+1));q=[L.interpolate(d) for d in ds]
        e['ds']=ds;hs=h([r.x for r in q],[r.y for r in q])
        if len(cz)<2:zz=hs+np.where(np.minimum(ds,L.length-ds)>4,.6,0)
        else:
            o=np.argsort(cd);zz=np.interp([l.project(r) for r in q],np.array(cd)[o],np.array(cz)[o])
        for x,y,d in bosse[id(e)]:zz=zz+d*np.exp(-np.array([((r.x-x)**2+(r.y-y)**2)/(2*28**2) for r in q]))
        e['zz']=zz;e['q']=[(r.x,r.y) for r in q];nz[e['a']].append(zz[0]);nz[e['b']].append(zz[-1])
    for e in PTS:
        za,zb=[float(h(*nodes[i])) if i in niv0 else float(np.mean(nz[i])) for i in(e['a'],e['b'])];zz=e['zz'];t=e['ds']/e['ds'][-1]
        e['zz']=zz+(za-zz[0])*(1-t)**2+(zb-zz[-1])*t**2;e['p']=e['q']
XX,YY=np.meshgrid(gx,gy)
for tour in range(6):
    profils();n_=0;dig=np.zeros_like(HG)
    for e in PTS:
        if e['f']=='q':continue
        el=LineString(e['p'])
        for f in SOLV+[q for q in PTS if q['lv']<e['lv'] and q['f']!='q']:
            i=el.intersection(LineString(f['p']))
            for q in geoms(i):
                if q.geom_type!='Point' or q.distance(Point(e['p'][0]))<8 or q.distance(Point(e['p'][-1]))<8:continue
                z1=np.interp(el.project(q),e['ds'],e['zz']);bas=f['lv']<=0;z2=float(h(q.x,q.y)) if bas else np.interp(LineString(f['p']).project(q),f['ds'],f['zz']);m=4.3-(z1-z2)
                if m<=.05:continue
                n_+=1
                if tour==5:dit('  pont encore bas',e['n'][:24],round(q.x),round(q.y),round(4.3-m,1))
                if bas and m<3.2:
                    d=np.hypot(XX-q.x,YY-q.y);k=np.clip(1-(d-13)/42,0,1);k=k*k*(3-2*k)
                    for j in(e['a'],e['b']):
                        if j in niv0:k*=np.clip((np.hypot(XX-nodes[j][0],YY-nodes[j][1])-7)/12,0,1)
                    dig=np.maximum(dig,k*m)
                else:bosse[id(e)].append((q.x,q.y,m*.7))
    HG=HG-dig
    dit('  ponts trop bas',n_)
    if not n_:break
profils()
S=[e for e in edges if e['lv']<=0];PT=[e for e in edges if e['lv']>0]
dit('noeuds',len(nodes),'aretes',len(edges),'ponts',len(PT))
VX=[e for e in S if not set('pqx')&set(e['f'])]
buf=lambda e,x:LineString(e['p']).buffer(e['w']/2+x,quad_segs=5)
# ---- monuments ajustés sur les vraies emprises
def rect(x,y,a,w,d):return affinity.translate(affinity.rotate(box(-d/2,-w/2,d/2,w/2),a,origin=(0,0)),x,y)
Bt=[(force_2d(g),p) for g,p in lire('batiment') if g.intersects(EXT)]
BG=[U(polys(g.buffer(0))) for g,p in Bt];TB=STRtree(BG);ote=set();mon=[];MJ=[]
for m in MON:
    i,x,y,a,w,d,nom,fit=m;g=None
    if fit:
        k=[q for q in TB.query(Point(x,y).buffer(12)) if BG[q].area>200]
        if k:
            k=min(k,key=lambda q:(BG[q].distance(Point(x,y)),-BG[q].area));r=BG[k].minimum_rotated_rectangle;c=list(r.exterior.coords)
            e1=math.dist(c[0],c[1]);e2=math.dist(c[1],c[2]);a1=math.degrees(math.atan2(c[1][1]-c[0][1],c[1][0]-c[0][0]))
            best=min([0,90,180,270],key=lambda q:abs((a1+q-a+180)%360-180));na=(a1+best)%360;dd,ww=(e1,e2) if best%180==0 else (e2,e1)
            if fit!='angle':
                sc=.97 if BG[k].area/(e1*e2)>.8 else .9;w,d=round(ww*sc,1),round(dd*sc,1)
            a=na;x,y=r.centroid.x,r.centroid.y
        else:dit('  pas de bâtiment sous',i)
    MJ.append([i,round(x,1),round(y,1),round(a,1),w,d,nom])
    if w>1:
        g=Point(x,y).buffer(w/2) if i=='siecle' else L4.CATHO if i=='catho' else L4.JUSTICE if i=='justice' else rect(x,y,a,w,d);mon.append((i,g))
        if i=='catho':
            for c_ in L4.CATHO_PTS:
                for q in TB.query(Point(c_)):
                    if BG[q].contains(Point(c_)):ote.add(int(q))
        for q in TB.query(g.buffer(1)):
            o=BG[q].intersection(g).area
            if o>.35*BG[q].area or o>.4*g.area or i in('roue','sapin') and o>0:ote.add(int(q))
# les autres églises
for q,(g,p) in enumerate(Bt):
    if p['nature']=='Eglise' and BG[q].area>700 and q not in ote and not any(BG[q].intersects(m[1]) for m in mon):
        r=BG[q].minimum_rotated_rectangle;c=list(r.exterior.coords);e1=math.dist(c[0],c[1]);e2=math.dist(c[1],c[2]);an=math.degrees(math.atan2(c[1][1]-c[0][1],c[1][0]-c[0][0]))
        if e2>e1:an+=90;e1,e2=e2,e1
        MJ.append([f'eglise{q}',round(r.centroid.x,1),round(r.centroid.y,1),round(an,1),round(e2*.86,1),round(e1*.92,1),'Église']);gg=rect(r.centroid.x,r.centroid.y,an,e2*.86,e1*.92);mon.append((f'eglise{q}',gg));ote.add(q)
        for k in TB.query(gg):
            if BG[k].intersection(gg).area>.4*BG[k].area:ote.add(int(k))
monu=U([m[1] for m in mon if m[0] not in('roue','sapin','marche')]);dit('monuments',len(mon),'batiments retirés',len(ote))
# citadelle : anneau des remparts
cx,cy=-1339,448;ANN=Point(cx,cy).buffer(262).difference(Point(cx,cy).buffer(138));gt=math.radians(342);PORTE=LineString([(cx,cy),(cx+math.cos(gt)*300,cy+math.sin(gt)*300)]).buffer(6)
S=[e for e in S if not(LineString(e['p']).intersects(ANN.difference(PORTE)))]
# ---- bâtiments : percer les porches des rues, garder la chaussée libre
AX=[buf(e,.25) for e in VX];TAX=STRtree(AX);axes=U(AX);shapely.prepare(axes)
bats=[]
for q,(g,p) in enumerate(Bt):
    if q in ote:continue
    b=BG[q]
    if b.intersects(ANN):continue
    if monu.intersects(b):b=b.difference(U([m[1].buffer(.2) for m in mon if m[0] not in('roue','sapin','marche') and m[1].intersects(b)]))
    if axes.intersects(b):b=b.difference(U([AX[z] for z in TAX.query(b)]))
    H=p['hauteur'] or 3.2
    for s in polys(b):
        s=Polygon(s.exterior,[r for r in s.interiors if Polygon(r).area>14]).simplify(.35)
        if s.area<14 or s.geom_type!='Polygon' or not s.is_valid or not EXT.contains(s):continue
        # une cour intérieure : on coupe la forme en deux pour garder des contours simples
        L=[s]
        if s.interiors:
            L=[]
            c=s.interiors[0].centroid if False else Point(Polygon(s.interiors[0]).representative_point());bx=box(X0-9,Y0-9,c.x,Y1+9)
            todo=[s]
            while todo:
                t=todo.pop()
                if not t.interiors:L.append(t);continue
                c=Polygon(t.interiors[0]).representative_point()
                for half in(box(-9e3,-9e3,c.x,9e3),box(c.x,-9e3,9e3,9e3)):todo+=[z for z in polys(t.intersection(half)) if z.area>6]
        for t in L:bats.append([shapely.geometry.polygon.orient(t,1.),H,p])
bu=U([b[0] for b in bats]+[monu]);shapely.prepare(bu);dit('batiments',len(bats))
# ---- surfaces au sol
nat=U([force_2d(g) for g,p in lire('zone_de_vegetation') if p['nature']!='Haie']).buffer(0)
haie=[force_2d(g) for g,p in lire('zone_de_vegetation') if p['nature']=='Haie']
Z=[(force_2d(g),p['toponyme'] or '') for g,p in lire('zone_d_activite_ou_d_interet')]
parcs=U([g for g,n in Z if g.area>400 and re.match(r'(Parc|Jardin|les Jardins|le Jardin|Square)\b',n) and 'expo' not in n and 'Pont Royal' not in n]+[force_2d(g) for g,p in lire('terrain_de_sport')])
places=[(n,g) for g,n in Z if re.match(r'(Place|Parvis)\b',n) and g.area>300]
sw=lambda e:4 if e['w']>=9 else 3.2 if e['w']>=6 else 2.6
nd=np.array(nodes)
# places de stationnement le long des rues
gare=[];baies=[];deg=collections.Counter()
for e in VX:deg[e['a']]+=1;deg[e['b']]+=1
eb=eau.buffer(3);shapely.prepare(eb);PG=[buf(e,0) for e in VX];TPG=STRtree(PG)
br=bu.buffer(1.5);shapely.prepare(br)
for e in VX:
    l=LineString(e['p']);L=l.length
    if e['z'] or L<34:continue
    d=13
    while d<L-15:
        a=l.interpolate(d);b=l.interpolate(d+4.8);n=a.distance(b) or 1;ux,uy=(b.x-a.x)/n,(b.y-a.y)/n;ang=math.atan2(uy,ux)
        for s in((1,-1) if e['w']<13 else (1,)):
            if rnd()<.55:
                oo=e['w']/2+1.05;x,y=(a.x+b.x)/2+uy*oo*s,(a.y+b.y)/2-ux*oo*s;r=rect(x,y,math.degrees(ang),2.1,5.9)
                if br.intersects(r) or eb.intersects(r) or U([PG[z] for z in TPG.query(r)]).intersection(r).area>1.6:continue
                baies.append(rect(x,y,math.degrees(ang),2.3,6.3))
                if rnd()<.72:gare.append([round(x,1),round(y,1),round(ang+(0 if s>0 or 'u' in e['f'] else math.pi),2)])
        d+=6.3
arr=lambda g,r:g.buffer(r,quad_segs=4).buffer(-r,quad_segs=4)
vieux=lambda e:abs(e['p'][0][0]-60)<560 and 40<e['p'][0][1]<900 or Point(e['p'][0]).distance(Point(0,0))<170
rte=arr(U([buf(e,1.2 if e['z'] else 0) for e in S if not set('pq')&set(e['f']) and not vieux(e)]+baies),3).difference(bu)
pav=arr(U([buf(e,0) for e in S if not set('pq')&set(e['f']) and vieux(e)]),3).difference(bu).difference(rte)
route=rte.union(pav);piet=U([buf(e,1.5) for e in S if 'p' in e['f']]).difference(route).difference(bu)
voies=[];RL=[]
for g,p in lire('troncon_de_voie_ferree'):
    if p['nature'] in('Voie ferrée principale','Voie de service') and g.intersects(EXT):RL.append(([tuple(c) for c in g.coords],int(p['position_par_rapport_au_sol'] or 0)))
rail=arr(U([LineString([c[:2] for c in r]).buffer(2.6,cap_style=2) for r,l in RL if l<=0]),3).difference(U([route,piet,bu,eau]))
trott=U([buf(e,sw(e)) for e in S if not set('pq')&set(e['f']) and not e['z']]).buffer(1.5).buffer(-1.5).difference(U([route,piet,bu,rail]))
pl=U([g.buffer(3) for n,g in places]).difference(U([route,bu,rail,eau]))
dalle=U([pl,piet.difference(eau),U([m[1].buffer(6) for m in mon]+[L4.ESPLANADE]).difference(U([route,bu,rail,eau,trott]))]).buffer(0);trott=trott.difference(dalle)
occupe=U([route,trott,dalle,rail,eau]).union(bu)
sent=U([buf(e,0) for e in S if 'q' in e['f']]+[L4.SENT]).difference(occupe);occupe=occupe.union(sent)
citad=Polygon([(-1760,-260),(-1000,-30),(-800,120),(-770,420),(-900,700),(-1010,1340),(-1300,1500),(-1760,1440)])
autor=U([buf(e,28) for e in S+PT if e['z']])
herbe=U([nat,parcs,citad,autor]).intersection(EXT).difference(occupe).buffer(0);occupe=occupe.union(herbe)
cour=EXT.difference(occupe).buffer(0)
# lisérés entre deux chaussées : trottoir
pt_=[p for p in polys(cour) if p.area<90 or p.buffer(-1.6).is_empty];cour=U([p for p in polys(cour) if not(p.area<90 or p.buffer(-1.6).is_empty)]);trott=trott.union(U(pt_))
# le trottoir va jusqu'aux façades
ext=cour.intersection(U([buf(e,8) for e in S if not set('q')&set(e['f']) and not e['z']])).intersection(bu.buffer(7.5)).buffer(-.3).buffer(.3).intersection(cour)
cour=U(polys(cour.difference(ext)));petit=[p for p in polys(cour) if p.area<25];cour=U([p for p in polys(cour) if p.area>=25]);trott=trott.union(U(polys(ext)+petit)).buffer(0)
pontbas=U([route,trott,dalle]).intersection(eau);dit('surfaces')
# ---- ponts
NIV={1:[e for e in PT if e['lv']==1],2:[e for e in PT if e['lv']>=2]}
for r,l in RL:
    if l>0:
        L=LineString([c[:2] for c in r]);ds=np.linspace(0,L.length,max(2,int(L.length/8)+1));q=[L.interpolate(d) for d in ds];cd=[L.project(Point(c[:2])) for c in r if c[2]>-100];cz=[c[2]-20 for c in r if c[2]>-100]
        if len(cz)<2:continue
        hs=h([a.x for a in q],[a.y for a in q]);zz=np.interp(ds,cd,cz);voies.append(([(a.x,a.y) for a in q],zz.tolist()));NIV[1].append(dict(p=[(a.x,a.y) for a in q],zz=zz,w=4.6,f='R',z=0,a=-1,b=-1,lv=1,ds=ds,n=''))
    else:voies.append(([c for c in LineString([c[:2] for c in r]).simplify(.2).coords],None))
tab=[];tabl=[];TOP={1:np.zeros((Y1-Y0,X1-X0),np.uint16),2:np.zeros((Y1-Y0,X1-X0),np.uint16)}
def zpont(es,x,y):
    pt=shapely.points(x,y);best=np.full(len(pt),1e9);z=np.zeros(len(pt))
    for e in es:
        l=LineString(e['p']);d=shapely.distance(l,pt)-e['w']/2;m=d<best;z[m]=np.interp(shapely.line_locate_point(l,pt[m]),e['ds'],e['zz']);best[m]=d[m]
    return z
def triang(g):
    out=[]
    for p in polys(g):
        if p.area<.02:continue
        for q in shapely.constrained_delaunay_triangles(p).geoms:
            if q.area<1e-4:continue
            c=shapely.geometry.polygon.orient(q,1.).exterior.coords;out+=[c[0],c[1],c[2]]
    return out
libre_bout=[]
for k,es in NIV.items():
    if not es:continue
    grp=[]
    for rl in(0,1):
        eb_=[e for e in es if (e['f']=='R')==bool(rl)]
        if not eb_:continue
        G=U([LineString(e['p']).buffer(e['w']/2+(.9 if not rl else .2),cap_style=2 if True else 1) for e in eb_]+[Point(nodes[i]).buffer(e['w']/2) for e in eb_ if e['a']>=0 for i in(e['a'],e['b']) if i not in niv0]).buffer(.3).buffer(-.3).intersection(EXT)
        T=[]
        cs=8
        for p in polys(G):
            bx=p.bounds
            for u in range(int(bx[0]//cs),int(bx[2]//cs)+1):
                for v in range(int(bx[1]//cs),int(bx[3]//cs)+1):
                    c=p.intersection(box(u*cs,v*cs,(u+1)*cs,(v+1)*cs))
                    if not c.is_empty:T+=triang(c)
        T=np.array(T);z=zpont(eb_,T[:,0],T[:,1]);tab.append([rl,np.round(np.c_[T,z],2).ravel().tolist()])
        bouts=U([Point(nodes[i]).buffer(e['w']/2+2.2) for e in eb_ if e['a']>=0 for i in(e['a'],e['b']) if i in niv0]+([] if not rl else []))
        B_=G.boundary.difference(EXT.buffer(-1).boundary.buffer(2)).difference(bouts)
        ls=[l for l in geoms(shapely.line_merge(B_) if B_.geom_type=='MultiLineString' else B_) if l.geom_type=='LineString' and l.length>.5]
        for l in ls:
            l=l.segmentize(8).simplify(.02) if False else l.segmentize(8);c=np.array(l.coords);z=zpont(eb_,c[:,0],c[:,1]);tabl.append([rl,np.round(np.c_[c,z],2).tolist()])
        # grille
        im=np.zeros((Y1-Y0,X1-X0),np.uint8)
        for p in polys(G):cv2.fillPoly(im,[np.round((np.array(r.coords)-[X0,Y0]-.5)*16).astype(np.int32) for r in [p.exterior]+list(p.interiors)],1,shift=4)
        yy,xx=np.nonzero(im);TOP[k][yy,xx]=np.clip(np.round((zpont(eb_,xx+X0+.5,yy+Y0+.5)+30)*100),1,65535)
        libre_bout.append(G)
yy,xx=np.nonzero(shapely.contains_xy(pontbas.buffer(.4),*np.meshgrid(np.arange(X0,X1)+.5,np.arange(Y0,Y1)+.5)) if False else np.zeros((1,1)))
im=np.zeros((Y1-Y0,X1-X0),np.uint8)
def rast(img,g,v):
    for p in polys(g):cv2.fillPoly(img,[np.round((np.array(r.coords)-[X0,Y0]-.5)*16).astype(np.int32) for r in [p.exterior]+list(p.interiors)],v,shift=4)
rast(im,pontbas,1);yy,xx=np.nonzero(im&(TOP[1]==0));TOP[1][yy,xx]=np.round((h(xx+X0+.5,yy+Y0+.5)+30)*100)
dit('ponts posés')
# ---- toits et façades
comm=U([LineString(e['p']) for e in S if e['n'] in COMMERCES]).buffer(16);shapely.prepare(comm)
rueb=U([route,trott,dalle]).buffer(.5);shapely.prepare(rueb)
def zone(x,y):
    if y>1340 or x<-1760 or y<-1560:return 'banlieue'
    if x<-900 and y>-150:return 'cita'
    if x>560 and -330<y<700 and x<1330:return 'eura'
    if x>430 and -1000<y<-160 and x<1330:return 'sauveur'
    if abs(x-30)<560 and 130<y<960:return 'vieux'
    if abs(x-20)<520 and -760<y<=130:return 'centre'
    if x>1100:return 'fives'
    if y>850:return 'nord'
    if y<-900 and x<900:return 'wazem'
    return 'vauban'
def style(z,an,H,A,p):
    u=p['usage_1'];ch=random.choice
    if H>30 or z=='eura' and H>14 and (an is None or an>1980):return ch([6,7,6,5]) if H>24 else ch([7,6])
    if an is None:an=ch([1890,1905,1925,1880]) if z in('vieux','centre','wazem','vauban','nord') and A<420 else ch([1965,1995,1930])
    if A>900 and u in('Industriel','Commercial et services'):return ch([7,5,3]) if an>1945 else ch([1,3])
    if an>1995:return ch([7,7,3,4])
    if an>1945:return ch([5,5,3,8]) if H>9 else ch([3,1,4])
    if an>1915:return ch([1,8,3,1,8])
    if z=='vieux':return ch([0,0,0,4,3]) if an<1880 else ch([0,2,4,3])
    if z=='banlieue':return ch([1,1,1,8,3,4,1])
    if z=='centre':return ch([2,2,0,3,4])
    if z=='vauban':return ch([1,2,2,3,0,1])
    return ch([1,1,1,3,4])
FH=[3,2.9,3.4,3,3,2.9,3.6,3.1,3.1]
G=[b[0] for b in bats];T_=STRtree(G);P_=[];K=[]
for i,b in enumerate(bats):
    c=list(b[0].exterior.coords)[:-1];b.append(c)
    for k in range(len(c)):
        a,e=c[k],c[(k+1)%len(c)];d=math.dist(a,e) or 1;P_.append(Point((a[0]+e[0])/2+(e[1]-a[1])/d*.8,(a[1]+e[1])/2-(e[0]-a[0])/d*.8));K.append((i,k,d))
qi,ti=T_.query(P_,predicate='intersects');vois={}
for a,b in zip(qi,ti):vois[int(a)]=max(vois.get(int(a),0),bats[b][1])
ru=shapely.dwithin(rueb,P_,3.5);ru2=shapely.dwithin(rueb,P_,.3);code=[[0]*len(b[3]) for b in bats]
for j,(i,k,d) in enumerate(K):
    lib=j not in vois
    code[i][k]=(1 if lib and d>1.8 else 0)|(2 if lib and ru[j] else 0)
BJ=[]
for i,(g,H,p,c) in enumerate(bats):
    n=len(c);cd=code[i];lon=[math.dist(c[k],c[(k+1)%n]) for k in range(n)];f0=max(range(n),key=lambda k:((cd[k]&2)>0,cd[k]&1,lon[k]));c=c[f0:]+c[:f0];cd=cd[f0:]+cd[:f0];lon=lon[f0:]+lon[:f0]
    ct=g.centroid;an=int(p['date_d_apparition'][:4]) if p['date_d_apparition'] else None;A=g.area;zn=zone(ct.x,ct.y);sty=style(zn,an,H,A,p);H=max(2.6,H)
    shop=1 if H>5 and (contains:=shapely.contains_xy(comm,(c[0][0]+c[1][0])/2,(c[0][1]+c[1][1])/2)) and cd[0]&2 else 0
    if not shop and p['usage_1']=='Commercial et services' and cd[0]&2 and 5<H<20 and A<500 and rnd()<.6:shop=1
    ux,uy=(c[1][0]-c[0][0])/(lon[0] or 1),(c[1][1]-c[0][1])/(lon[0] or 1);nx_,ny_=-uy,ux
    v=[(q[0]-c[0][0])*nx_+(q[1]-c[0][1])*ny_ for q in c];u=[(q[0]-c[0][0])*ux+(q[1]-c[0][1])*uy for q in c];v0,v1=min(v),max(v);dp=v1-v0;la=max(u)-min(u)
    quad=n==4 and A/(dp*la+1e-6)>.9 and A<420 and lon[0]>3 and dp>3.2 and H>4.2
    toit=None
    if not quad:
        plat=sty in(5,6,7) or A>800 or H<4.2 and A<60 or min(la,dp)<2.5 or H>26
        if plat:br_=[];prf=lambda t:0*t
        elif sty in(2,8) and H>8:
            e_=min(1.3,dp*.2);br_=[v0+e_,v1-e_];prf=lambda t,e_=e_:np.minimum(2.6,np.minimum(t,dp-t)/e_*2.6)
        else:
            # faîtage dans la grande longueur
            if dp>la*1.25:nx_,ny_,ux,uy=ux,uy,-uy,ux
            v=[(q[0]-c[0][0])*nx_+(q[1]-c[0][1])*ny_ for q in c];v0,v1=min(v),max(v);dp=v1-v0;cap=4.2;m_=min(dp/2,cap/.8)
            br_=[v0+m_,v1-m_] if dp/2>m_+.05 else [(v0+v1)/2];prf=lambda t,m_=m_,dp=dp:np.minimum(m_,np.minimum(t,dp-t))*.8
        parts=[g]
        for bv in br_:
            np_=[];o=(c[0][0]+nx_*bv,c[0][1]+ny_*bv);R=400
            cut=LineString([(o[0]-uxx*R,o[1]-uyy*R) for uxx,uyy in[(-ny_,nx_),(ny_,-nx_)]])
            for q in parts:
                try:np_+=polys(shapely.ops.split(q,cut)) if hasattr(shapely.ops,'split') else [q]
                except Exception:np_.append(q)
            parts=np_
        tr=[]
        for q in parts:tr+=triang(q)
        if tr:
            tr=np.array(tr);vt=(tr[:,0]-c[0][0])*nx_+(tr[:,1]-c[0][1])*ny_-v0;zt=prf(np.clip(vt,0,dp));toit=[round(nx_,3),round(ny_,3),np.round(np.c_[tr,zt],2).ravel().tolist()]
            # sommets de murs sous le faîtage
            if br_:
                c2=[];cd2=[];hz=[]
                for k in range(n):
                    a,b=c[k],c[(k+1)%n];va=(a[0]-c[0][0])*nx_+(a[1]-c[0][1])*ny_;vb=(b[0]-c[0][0])*nx_+(b[1]-c[0][1])*ny_;c2.append(a);cd2.append(cd[k]);hz.append(float(prf(np.clip(va-v0,0,dp))))
                    for bv in sorted(br_,reverse=vb<va):
                        if (va-bv)*(vb-bv)<-1e-6 and abs(va-vb)>.3:
                            s=(bv-va)/(vb-va);c2.append((a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s));cd2.append(cd[k]);hz.append(float(prf(np.clip(bv-v0,0,dp))))
                c,cd=c2,cd2;toit.append([round(q,2) for q in hz])
    BJ.append([sty,round(H,1),shop,round(rnd(),2),''.join(map(str,cd)),[[round(x,2),round(y,2)] for x,y in c],toit])
dit('toits',sum(1 for b in BJ if b[6]),'en pente rect.',sum(1 for b in BJ if not b[6]))
# ---- arbres : vraie végétation
arbres=[];interdit=U([route.buffer(.4),bu.buffer(1.4),rail,eau,ANN.buffer(4),sent,piet,L4.ESPLANADE,L4.ENCLOS]);shapely.prepare(interdit);ouv=U([m[1].buffer(5) for m in mon]+[rect(q[1],q[2],q[3],20,60) for q in MJ if q[0] in('beauxarts','opera','flandres')]);shapely.prepare(ouv)
def semer(g,pas_,t,sc):
    for p in polys(g):
        b=p.bounds;nx=int((b[2]-b[0])/pas_)+1;ny=int((b[3]-b[1])/pas_)+1;x=b[0]+(np.arange(nx)+.5)*pas_;y=b[1]+(np.arange(ny)+.5)*pas_;xx,yy=np.meshgrid(x,y);r=np.random.default_rng(nx*ny+int(b[0])+9999);xx=xx+r.uniform(-.35,.35,xx.shape)*pas_;yy=yy+r.uniform(-.35,.35,xx.shape)*pas_
        ok=shapely.contains_xy(p,xx,yy)&~shapely.contains_xy(interdit,xx,yy)&~shapely.contains_xy(ouv,xx,yy)
        if not ok.any() and p.area>12:
            q=p.representative_point()
            if not interdit.contains(q) and not ouv.contains(q):arbres.append([round(q.x,1),round(q.y,1),round(sc[0]+rnd()*(sc[1]-sc[0]),2),t])
        for a,c in zip(xx[ok],yy[ok]):arbres.append([round(float(a),1),round(float(c),1),round(sc[0]+rnd()*(sc[1]-sc[0]),2),t])
semer(nat.intersection(EXT.buffer(-8)),7.6,1,(.7,1.25))
hh=U(haie).intersection(EXT.buffer(-8));semer(hh,7,0,(.85,1.25))
# ---- mobilier
aire=trott.union(dalle);shapely.prepare(aire);lamp=[];arrets=[];eb2=eau.buffer(1.5);shapely.prepare(eb2);bb=bu.buffer(.5);shapely.prepare(bb)
for e in S:
    if 'q' in e['f'] or e['z']:continue
    l=LineString(e['p']);L=l.length;d=8;i=0
    while d<L-7:
        p=l.interpolate(d);q=l.interpolate(d+.5);n=p.distance(q) or 1;ux,uy=(q.x-p.x)/n,(q.y-p.y)/n;s=1 if i%2 else -1;o=e['w']/2+.7 if 'p' not in e['f'] else e['w']/2+.6
        for o2 in(o,o+2.2):
            x,y=p.x-uy*o2*s,p.y+ux*o2*s
            if shapely.contains_xy(aire,x,y) and not shapely.contains_xy(bb,x,y) and not shapely.contains_xy(eb2,x,y) and not shapely.contains_xy(route,x,y):lamp.append([round(x,1),round(y,1),round(math.atan2(uy,ux)+(math.pi if s>0 else 0),2)]);break
        d+=17;i+=1
    if e['w']>=5.5 and L>120 and not set('px')&set(e['f']) and rnd()<.35:
        p=l.interpolate(L*.45);q=l.interpolate(L*.45+.5);n=p.distance(q);ux,uy=(q.x-p.x)/n,(q.y-p.y)/n;oo=e['w']/2+2.2;x,y=p.x+uy*oo,p.y-ux*oo
        if aire.contains(rect(x,y,math.degrees(math.atan2(uy,ux)),1.8,4.4)):arrets.append([round(x,1),round(y,1),round(math.atan2(uy,ux),2),e['n']])
nf=[]
for i,k in sorted(deg.items(),key=lambda q:-q[1]):
    W=max(e['w'] for e in VX if i in(e['a'],e['b']))
    if k>=3 and W>=6 and all(math.dist(nodes[i],nodes[j])>55 for j in nf) and not any(e['z'] for e in VX if i in(e['a'],e['b'])):nf.append(i)
# ---- marquages
marq=[];nset=set(nf);ray={};inc=collections.defaultdict(list)
for e in S:
    if 'q' not in e['f']:inc[e['a']].append(e['w']);inc[e['b']].append(e['w'])
for i,w in inc.items():ray[i]=max(w)/2+2 if len(w)>2 else 0
for e in edges:
    if set('pqx')&set(e['f']) or e not in S and e['lv']<=0:continue
    l=LineString(e['p']);L=l.length;zf=(lambda d:float(np.interp(d,e['ds'],e['zz']))) if e['lv']>0 else None
    if e['lv']<=0 and vieux(e):continue
    a=ray.get(e['a'],0)+2.6 if e['lv']<=0 else .5;b=ray.get(e['b'],0)+2.6 if e['lv']<=0 else .5;u='u' in e['f'];w=e['w']
    nv=max(1,round(w/3.4)) if u else 2*max(1,round(w/6.6));off=[-w/2+w*k/nv for k in range(1,nv)]
    if e['z']==1:off+= [-w/2+.25,w/2-.25]
    d=a
    while d<L-b-3 and off and w>=5.6:
        p=l.interpolate(d+1.5);q=l.interpolate(d+1.9);n=p.distance(q) or 1;t=math.atan2((q.y-p.y)/n,(q.x-p.x)/n);k=int(d/3)
        for o in off:
            bord_=e['z']==1 and abs(abs(o)-(w/2-.25))<.01;ax=not u and abs(o)<.01 and nv>2
            if bord_ or ax or k%3==0:m=[round(p.x-math.sin(t)*o,2),round(p.y+math.cos(t)*o,2),round(t,3),3.05 if bord_ or ax else 3,.18 if bord_ else .13];marq.append(m+([round(zf(d),2),round(zf(d+3),2)] if zf else []))
        d+=3
    if e['lv']<=0 and e['z']==0 and w>=5.5:
        for nn,dd,sg in((e['a'],a-1.4,1),(e['b'],L-b+1.4,-1)):
            if ray.get(nn) and deg[nn]>=3 and 3<dd<L-3:
                p=l.interpolate(dd);q=l.interpolate(dd+.3*sg);n=p.distance(q) or 1;t=math.atan2((q.y-p.y)/n,(q.x-p.x)/n);k=int((w-.4)/1)
                for r in range(k):o=-w/2+.5+r*(w-.4)/k;marq.append([round(p.x-math.sin(t)*o,2),round(p.y+math.cos(t)*o,2),round(t,3),2.6,.5])
marq=[m for m in marq if X0+5<m[0]<X1-5 and Y0+5<m[1]<Y1-5];dit('mobilier',len(arbres),len(lamp),len(gare),len(marq))
# ---- triangulation calée sur les triangles du relief
couches=dict(asphalte=rte.difference(eau),pave=pav.difference(eau),trottoir=trott.difference(eau),dalle=dalle.difference(eau),herbe=herbe,gravier=sent,cour=cour,rail=rail,eau=eau,pontroute=route.intersection(eau),ponttrottoir=U([trott,dalle]).intersection(eau))
blob=bytearray();idx={};nx=math.ceil((X1-X0)/C);ny=math.ceil((Y1-Y0)/C)
def clip(g,a,b,c,d):
    try:r=shapely.clip_by_rect(g,a,b,c,d);return r if r.is_valid else g.intersection(box(a,b,c,d))
    except Exception:return g.intersection(box(a,b,c,d))
def plan(a,b,t):
    i=int((a-X0)//P);j=int((b-Y0)//P);k=t//P;s=HG[j:j+k+1,i:i+k+1]
    if s.shape!=(k+1,k+1):return False
    f=np.arange(k+1)/k;p=s[0,0]+(s[0,-1]-s[0,0])*f[None,:]+(s[-1,0]-s[0,0])*f[:,None];return np.abs(s-p).max()<.02
def dec(g,a,b,t,out):
    if g.is_empty:return
    if plan(a,b,t):out+=triang(g);return
    if t>P:
        for u in(0,1):
            for v in(0,1):dec(clip(g,a+u*t/2,b+v*t/2,a+(u+1)*t/2,b+(v+1)*t/2),a+u*t//2,b+v*t//2,t//2,out)
        return
    for q in(Polygon([(a,b),(a+t,b),(a+t,b+t)]),Polygon([(a,b),(a+t,b+t),(a,b+t)])):out+=triang(g.intersection(q))
nt=0
for nom,g in couches.items():
    g=shapely.simplify(g.intersection(EXT).buffer(0),.05).buffer(0);idx[nom]={}
    GB={}
    for i in range(nx):
        for j in range(ny):
            ox,oy=X0+i*C,Y0+j*C;kb=(i//5,j//5)
            if kb not in GB:GB[kb]=clip(g,X0+kb[0]*5*C,Y0+kb[1]*5*C,X0+(kb[0]+1)*5*C,Y0+(kb[1]+1)*5*C)
            gg=clip(GB[kb],ox,oy,ox+C,oy+C)
            if gg.is_empty:continue
            T=[]
            for u in range(5):
                for v in range(5):dec(clip(gg,ox+u*40,oy+v*40,ox+u*40+40,oy+v*40+40),ox+u*40,oy+v*40,40,T)
            if not T:continue
            a=np.round((np.array(T)-[ox,oy])*100).clip(0,65535).astype('<u2');u,inv=np.unique(a,axis=0,return_inverse=True);inv=inv.reshape(-1).astype('<u2' if len(u)<65536 else '<u4');nt+=len(inv)//3
            idx[nom][f'{i},{j}']=[len(blob),len(u),len(inv),inv.itemsize];blob+=u.astype('<u2').tobytes()+inv.tobytes()
            while len(blob)%4:blob+=b'\0'
dit('triangles sol',nt)
def lignes(g):
    if g.is_empty:return []
    g=shapely.line_merge(g) if g.geom_type=='MultiLineString' else g;r=[]
    for l in geoms(g):
        if l.geom_type=='LineString' and l.length>.3:r.append([[round(x,2),round(y,2)] for x,y in l.simplify(.04).segmentize(10).coords])
    return r
def signe(ls,g):
    r=[];shapely.prepare(g)
    for l in ls:
        i=min(len(l)//2,len(l)-2);a,b=l[i],l[i+1];d=math.dist(a,b) or 1;m=((a[0]+b[0])/2-(b[1]-a[1])/d*.2,(a[1]+b[1])/2+(b[0]-a[0])/d*.2);r.append(l if shapely.contains_xy(g,*m) else l[::-1])
    return r
haut=U([trott,dalle,herbe,cour,bu]).buffer(.05);E2=EXT.buffer(-1)
bord=signe(lignes(shapely.make_valid(route).boundary.intersection(haut).intersection(E2)),route)
quai=signe(lignes(eau.boundary.intersection(E2)),eau);sf=U(polys(route)+polys(trott)+polys(dalle));garde=[]
nature=citad.union(parcs)
garde=signe(lignes(eau.boundary.intersection(E2).difference(sf.intersection(eau).buffer(.3)).difference(nature.buffer(-6))),eau)
bpont=lignes(sf.boundary.intersection(eau))
W,H_=X1-X0,Y1-Y0;TY=np.zeros((H_,W),np.uint8)
for nom,v in(('cour',11),('gravier',9),('herbe',3),('dalle',4),('trottoir',2),('pave',10),('asphalte',1),('rail',8)):rast(TY,couches[nom],v)
rast(TY,bu,5);rast(TY,eau,6)
ro=len(blob);blob+=TY.tobytes();
def creux(T):
    k={}
    for v in range(0,H_,64):
        for u in range(0,W,64):
            b=T[v:v+64,u:u+64]
            if b.any():
                c=np.zeros((64,64),'<u2');c[:b.shape[0],:b.shape[1]]=b;k[(v//64)*256+u//64]=len(blob);blob.extend(c.tobytes())
    return k
while len(blob)%4:blob+=b'\0'
ta=creux(TOP[1]);tb=creux(TOP[2])
rh=len(blob);blob+=np.round(HG*100).astype('<i2').tobytes()
Zn=[[n,'pave',[round(g.centroid.x),round(g.centroid.y)]] for n,g in places]+[[n,'herbe',[round(g.centroid.x),round(g.centroid.y)]] for g,n in Z if g.area>2500 and re.match(r'(Parc|Jardin|le Jardin|Square)\b',n)]
S2=S+PT
COM=[[p['nom_officiel'],[[round(x),round(y)] for x,y in max(polys(force_2d(g).buffer(0)),key=lambda q:q.area).simplify(6).exterior.coords]] for g,p in lire('commune')]
J=dict(v=2,ext=[X0,Y0,X1,Y1],C=C,couches=idx,grille=[ro,W,H_],top=[ta,tb],rel=[rh,len(gx),len(gy),P],noeuds=nodes,
 aretes=[[e['n'],round(e['w'],1),e['f'],e['a'],e['b'],[[round(x,1),round(y,1)] for x,y in e['p']],e['z'],[round(float(z),2) for z in e['zz']] if e['lv']>0 else 0] for e in S2],feux=nf,bats=BJ,arbres=arbres,lamp=lamp,gare=gare,arrets=arrets,marq=marq,bord=bord,quai=quai,garde=garde,bordpont=bpont,
 tab=tab,tabl=tabl,voies=[[[[round(x,2),round(y,2)] for x,y in p],[round(q,2) for q in z] if z else 0] for p,z in voies],mon=MJ,places=Zn,communes=COM)
j=json.dumps(J,ensure_ascii=False,separators=(',',':')).encode()
while len(j)%4:j+=b' '
out=struct.pack('<I',len(j))+j+bytes(blob);z=gzip.compress(out,9);open('data/ville8.bin','wb').write(z);dit('json',len(j)//1024,'Ko, total',len(out)//1024,'gz',len(z)//1024)
pal=np.array([[60,60,60],[90,90,90],[190,190,190],[80,170,90],[170,200,220],[90,90,190],[200,140,60],[120,60,60],[40,60,90],[150,190,200],[120,130,150],[140,180,150]],np.uint8);im=pal[TY];im[TOP[1]>0]=(0,220,255);im[TOP[2]>0]=(0,120,255);rast(im,monu,(200,0,200));cv2.imwrite('test/plan.png',im[::-1])
gr=[]
for e in VX:
    l=LineString(e['p']);
    if l.length>12:
        q=[l.interpolate(d) for d in np.arange(0,l.length,6)];hz=h([a.x for a in q],[a.y for a in q]);gr.append((float(np.abs(np.diff(hz)).max()/6),e['n'],round(q[0].x),round(q[0].y)))
print('pentes max',sorted(gr)[-8:])

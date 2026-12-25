import sys,json,gzip,math,random,struct,collections
import numpy as np, shapely, cv2
from shapely.geometry import *
from shapely.ops import unary_union,polygonize
from shapely import affinity
from shapely.strtree import STRtree
sys.path.insert(0,'carte')
from plan import *
random.seed(59000);rnd=random.random
X0,Y0,X1,Y1=-1760,-1560,1760,1260
EXT=box(X0,Y0,X1,Y1)
def chaikin(p,n=2):
    for _ in range(n):
        if len(p)<3:return p
        q=[p[0]]
        for i in range(len(p)-1):
            a,b=p[i],p[i+1]
            if i>0:q.append((a[0]*.78+b[0]*.22,a[1]*.78+b[1]*.22))
            if i<len(p)-2:q.append((a[0]*.22+b[0]*.78,a[1]*.22+b[1]*.78))
        q.append(p[-1]);p=q
    return p
# ---- graphe
src=[(n,w,f,LineString(p)) for n,w,f,p in R]
net=unary_union([s[3] for s in src]);parts=[g for g in net.geoms if g.length>1]
def attr(g):
    m=g.interpolate(.5,normalized=True);b=min(src,key=lambda s:(s[3].distance(m)>.2,-s[1]));return b
seg=[]
for g in parts:
    n,w,f,_=attr(g);seg.append([n,w,f,list(g.coords)])
# decoupe des tres grands ilots par des venelles
def bl(segs):return list(polygonize(unary_union([LineString(s[3]) for s in segs]+[box(X0+21.5,Y0+21.5,X1-21.5,Y1-21.5).exterior])))
zones=[(n,m,Polygon(p).buffer(0)) for n,m,p in PLACES]
per=LineString(chaikin(PERIPH[1],3));PER=per.buffer(15,cap_style=2)
ramp=[(n,LineString(chaikin(p,3))) for n,p in RAMPES]
rail=LineString(chaikin(RAIL,3));RAILZ=unary_union([rail.buffer(17,cap_style=2),Polygon([(585,28),(585,-75),(800,-120),(870,-60),(850,-60),(700,-10)]).buffer(0)]).buffer(0)
eau=unary_union([LineString(chaikin(DEULE,3)).buffer(26,cap_style=2),LineString(chaikin(CANAL,3)).buffer(11),LineString(WAULT).buffer(13,cap_style=2)]).intersection(EXT)
interdit=unary_union([z[2] for z in zones]+[PER.buffer(8),RAILZ.buffer(6),eau.buffer(6)])
# monuments : emprises
def rect(x,y,a,w,d):
    r=box(-d/2,-w/2,d/2,w/2);return affinity.translate(affinity.rotate(r,a,origin=(0,0)),x,y)
mon=[]
for i,x,y,a,w,d,n in MON:
    if w<=1: continue
    if i=='marche':continue
    mon.append((i,rect(x,y,a,w,d) if i!='siecle' else Point(x,y).buffer(39)))
monu=unary_union([m[1].buffer(7) for m in mon if m[0] not in('deesse','roue','sapin','marche')])
fronts=[]
for i,x,y,a,w,d,n in MON:
    if w>=24 and i not in('roue','mall','tour2','rihour','porte_gand','porte_roubaix','siecle'):
        r=math.radians(a);k=d/2+11;fronts.append(rect(x+math.cos(r)*k,y+math.sin(r)*k,a,w+6,24))
monu=monu.union(unary_union(fronts))
venelles=0
for it in range(7):
    add=[]
    for b in bl(seg):
        c=b.difference(interdit).difference(monu.buffer(8))
        c=max(c.geoms,key=lambda g:g.area) if c.geom_type=='MultiPolygon' else c
        if c.is_empty or c.area<34000:continue
        mr=c.minimum_rotated_rectangle;e=list(mr.exterior.coords)[:4]
        L1=math.dist(e[0],e[1]);L2=math.dist(e[1],e[2])
        A,B=(((e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2),((e[2][0]+e[3][0])/2,(e[2][1]+e[3][1])/2)) if L1<L2 else (((e[1][0]+e[2][0])/2,(e[1][1]+e[2][1])/2),((e[3][0]+e[0][0])/2,(e[3][1]+e[0][1])/2))
        M=((A[0]+B[0])/2,(A[1]+B[1])/2);dx,dy=-(B[1]-A[1]),B[0]-A[0];n=math.hypot(dx,dy);dx/=n;dy/=n
        l=LineString([(M[0]-dx*900,M[1]-dy*900),(M[0]+dx*900,M[1]+dy*900)]).intersection(b.difference(interdit.buffer(5)))
        if l.geom_type=='MultiLineString':l=max(l.geoms,key=lambda g:g.length)
        if l.is_empty or l.length<40 or l.intersection(interdit).length>4 or l.intersection(monu).length>0:continue
        p,q=l.coords[0],l.coords[-1];l=LineString([(p[0]*1.0,p[1]),(q[0],q[1])])
        add.append(["",6,"v",list(l.coords)])
    if not add:break
    allw=[LineString(s[3]) for s in seg]+[affinity.scale(LineString(a[3]),1.002,1.002) for a in add]
    un=unary_union(allw);old=[(LineString(s[3]),s) for s in seg];ns=[]
    for g in un.geoms:
        if g.length<1:continue
        m=g.interpolate(.5,normalized=True);k=min(old,key=lambda o:o[0].distance(m))
        s=k[1] if k[0].distance(m)<.05 else ["",6,"v",0];ns.append([s[0],s[1],s[2],list(g.coords)])
    seg=ns;venelles+=len(add)
# les bouts au bord de carte / impasses restent
nid={};nodes=[]
def node(p):
    k=(round(p[0]*2),round(p[1]*2))
    if k not in nid:nid[k]=len(nodes);nodes.append([round(p[0],1),round(p[1],1)])
    return nid[k]
edges=[]
for n,w,f,p in seg:
    a,b=node(p[0]),node(p[-1])
    if a==b:continue
    edges.append(dict(n=n,w=w,f=f,a=a,b=b,p=chaikin(p,2),z=0))
pn=len(edges)
pc=chaikin(PERIPH[1],3);PL=LineString(pc);ds=[0,PL.length]
for _,r in ramp:ds.append(PL.project(Point(r.coords[-1])))
ds=sorted(set(ds))
from shapely.ops import substring
PZ={}
def pnode(d):
    p=PL.interpolate(d);nodes.append([round(p.x,1),round(p.y,1)]);return len(nodes)-1
pnod={d:pnode(d) for d in ds}
for a,b in zip(ds,ds[1:]):
    edges.append(dict(n=PERIPH[0],w=22,f="r",a=pnod[a],b=pnod[b],p=list(substring(PL,a,b).coords),z=1))
for n,r in ramp:
    a=min(range(len(nodes)),key=lambda i:math.dist(nodes[i],r.coords[0]));d=PL.project(Point(r.coords[-1]))
    edges.append(dict(n=n,w=7,f="b",a=a,b=pnod[d],p=[tuple(nodes[a])]+list(r.coords)[1:]+[tuple(nodes[pnod[d]])],z=2))
print('noeuds',len(nodes),'aretes',len(edges),'venelles',venelles)
# ---- surfaces
def sw(e):
    return 5 if 'a' in e['f'] else 2.2 if e['w']<=6 else 3.2
def st(e):return e['f'].find('p')<0
S=[e for e in edges if e['z']==0]
buf=lambda e,x:LineString(e['p']).buffer(e['w']/2+x,quad_segs=6)
def arrondi(g,r):return g.buffer(r,quad_segs=5).buffer(-2*r,quad_segs=5).buffer(r,quad_segs=5) if False else g.buffer(r,quad_segs=5).buffer(-r,quad_segs=5)
aspha=arrondi(unary_union([buf(e,0) for e in S if not set('cp')&set(e['f'])]),4)
pave=arrondi(unary_union([buf(e,0) for e in S if 'c' in e['f']]),3).difference(aspha)
piet=unary_union([buf(e,sw(e)) for e in S if 'p' in e['f']])
route=unary_union([aspha,pave]);piet=piet.difference(route)
RAMPZ=unary_union([r.buffer(4.2,cap_style=2) for _,r in ramp]).difference(aspha.buffer(.05))
TR=PER.union(RAMPZ)
trott=unary_union([buf(e,sw(e)) for e in S if 'p' not in e['f']]).buffer(3).buffer(-3).difference(route).difference(piet)
zone_pave=unary_union([z[2] for z in zones if z[1]=='pave']).difference(route).difference(piet).buffer(0)
zone_herbe=unary_union([z[2] for z in zones if z[1]=='herbe']).difference(unary_union([route,piet,trott,eau]))
zone_grav=unary_union([z[2] for z in zones if z[1]=='gravier']).difference(unary_union([route,piet,trott,eau]))
trott=trott.difference(zone_pave)
pont_route=route.intersection(TR.union(eau).union(RAILZ));surf=unary_union([route,trott,piet])
fosse=TR.union(eau)   # vides sous le niveau 0
pont=surf.intersection(fosse.union(RAILZ))
libre=lambda g:g.difference(fosse).buffer(0)
rail_s=RAILZ.difference(surf).difference(eau)
rail_pont=rail_s.intersection(TR);rail_sol=rail_s.difference(TR)
base_zone=unary_union([surf,zone_pave,zone_herbe,zone_grav,fosse,RAILZ])
monE=unary_union([m[1] for m in mon])
for i,g in mon:
    o=g.intersection(route).area
    if o>3 and i not in('porte_gand',):print('  !! monument sur chaussee',i,round(o))
parvis=monu.difference(base_zone)
base_zone=base_zone.union(parvis)
ilots=EXT.difference(base_zone)
petits=[g for g in (ilots.geoms if hasattr(ilots,'geoms') else [ilots]) if g.area<=30];parvis=unary_union([parvis]+petits)
ilots=[g for g in (ilots.geoms if hasattr(ilots,'geoms') else [ilots]) if g.area>30]
print('ilots',len(ilots))
# ---- quartiers
def zone(x,y):
    if x<-960 and y>-240 and y<1000 and x<-900:return 'cita'
    if y>150 and -900<x<330 and y<900:return 'vieux'
    if x>560 and -60<y<620 and x<1090:return 'eura'
    if x>300 and -830<y<-290 and x<1090:return 'sauveur'
    if x>780 and y<-300 and x<1090:return 'moderne'
    if -520<x<480 and -640<y<330:return 'centre'
    if x>1090:return 'fives'
    if y>620:return 'nord'
    if x<-900:return 'vauban'
    if y<-950 or (x<-650 and y<-900):return 'wazem'
    return 'vauban'
# styles de facade : 0 flamand brique/pierre,1 brique rouge 1930,2 haussmannien pierre,3 brique claire,4 enduit colore,5 beton annees 60,6 verre,7 contemporain,8 art deco
ST={'vieux':([0,0,0,4,3],(2,4),(5,7.5),11),'centre':([2,0,3,8,2,4,0],(3,5),(6,12),13),'wazem':([1,1,1,3,4,1],(2,3),(5,7),10),'fives':([1,1,1,3,1],(2,3),(5,6.5),10),'nord':([1,1,3,2,8],(2,4),(5.5,8),11),'vauban':([1,3,2,8,1,2,0],(3,4),(6,9),12),'eura':([6,7,6],(6,12),(24,40),18),'sauveur':([5,7,5,3],(5,9),(18,34),14),'moderne':([7,6,5],(4,8),(22,38),16),'cita':([1],(1,2),(8,12),9)}
comm=unary_union([LineString(e['p']) for e in S if 's' in e['f']]);commb=comm.buffer(14)
shapely.prepare(commb)
bats=[];cours=[];used=0
aprep=surf.buffer(.6);shapely.prepare(aprep)
def ajoute(poly,fr,zn,shop,prof=None,h=None):
    s,(a,b),_,_=ST[zn];sty=random.choice(s);et=random.randint(a,b)
    bats.append([sty,h or et,1 if shop else 0,round(rnd(),2),fr,[(round(x,2),round(y,2)) for x,y in list(poly.exterior.coords)[:-1]]])
for il in ilots:
    c=il.representative_point();zn=zone(il.centroid.x,il.centroid.y)
    if zn=='cita':
        cours.append(il);continue
    _,_,(wa,wb),D=ST[zn]
    il2=orient=shapely.geometry.polygon.orient(il.simplify(.6),1.)
    pris=[];ring=list(il2.exterior.coords)
    prep=il2.buffer(.02)
    for k in range(len(ring)-1):
        a,b=ring[k],ring[k+1];L=math.dist(a,b)
        if L<4.5:continue
        ux,uy=(b[0]-a[0])/L,(b[1]-a[1])/L;nx,ny=-uy,ux
        nb=max(1,round(L/((wa+wb)/2)));ws=[wa+rnd()*(wb-wa) for _ in range(nb)];s=sum(ws);ws=[w*L/s for w in ws];t=0
        mid=Point((a[0]+b[0])/2,(a[1]+b[1])/2)
        facade_rue=shapely.dwithin(aprep,mid,2.5)
        if not facade_rue and L>25:continue
        for w in ws:
            d=D+rnd()*2-1
            q=Polygon([(a[0]+ux*t,a[1]+uy*t),(a[0]+ux*(t+w),a[1]+uy*(t+w)),(a[0]+ux*(t+w)+nx*d,a[1]+uy*(t+w)+ny*d),(a[0]+ux*t+nx*d,a[1]+uy*t+ny*d)])
            fr=(a[0]+ux*(t+w/2),a[1]+uy*(t+w/2));t+=w
            g=q.intersection(prep)
            for z in pris:
                if z.intersects(g):g=g.difference(z)
            if g.is_empty:continue
            if g.geom_type!='Polygon':
                gs=[x for x in getattr(g,'geoms',[]) if x.geom_type=='Polygon']
                if not gs:continue
                g=max(gs,key=lambda x:x.area)
            g=g.simplify(.25)
            if g.geom_type!='Polygon' or g.area<16 or len(g.interiors):continue
            if q.area*.93<g.area:g2=q
            else:g2=g
            g2=shapely.geometry.polygon.orient(g2,1.)
            co=list(g2.exterior.coords)[:-1]
            fi=min(range(len(co)),key=lambda i:math.dist(((co[i][0]+co[(i+1)%len(co)][0])/2,(co[i][1]+co[(i+1)%len(co)][1])/2),fr))
            co=co[fi:]+co[:fi];g2=Polygon(co)
            pris.append(g);ajoute(g2,0,zn,shapely.contains_xy(commb,*fr) and zn!='cita')
    # coeur d'ilot : cours, jardins et batiments bas
    ins=il2.buffer(-D-6)
    cours.append(il)
    for g in (ins.geoms if hasattr(ins,'geoms') else [ins]):
        if g.is_empty or g.area<250:continue
        n=int(g.area/(1700 if zn not in('eura','moderne','sauveur') else 2600));mi=g.bounds
        for _ in range(n*3):
            if n<=0:break
            x=mi[0]+rnd()*(mi[2]-mi[0]);y=mi[1]+rnd()*(mi[3]-mi[1]);r=rect(x,y,0,8+rnd()*10,7+rnd()*7)
            r=affinity.rotate(r,math.degrees(math.atan2(ring[1][1]-ring[0][1],ring[1][0]-ring[0][0])))
            if g.contains(r) and not any(r.distance(z)<2 for z in pris):
                pris.append(r);ajoute(shapely.geometry.polygon.orient(r,1.),0,zn,False,h=random.randint(1,2) if zn not in('eura','moderne') else random.randint(3,7));n-=1
print('batiments',len(bats))
PB=[Polygon(b[5]).buffer(0) for b in bats];T_=STRtree(PB)
P_=[];K_=[]
for i,b in enumerate(bats):
    c=b[5]
    for k in range(len(c)):
        a,e=c[k],c[(k+1)%len(c)];d=math.dist(a,e) or 1;P_.append(Point((a[0]+e[0])/2+(e[1]-a[1])/d*1.2,(a[1]+e[1])/2-(e[0]-a[0])/d*1.2));K_.append((i,k,d))
qi,ti=T_.query(P_,predicate='intersects');clos=set(qi.tolist());ru=shapely.dwithin(aprep,P_,4)
for j,(i,k,d) in enumerate(K_):
    if k==0:bats[i][4]=0
    if j not in clos and d>2.6:bats[i][4]|=1<<k
    if ru[j] and j not in clos:bats[i][4]|=1<<(k+12)
herbe_c=unary_union([g for g in cours]);bu=unary_union([Polygon(b[5]).buffer(0) for b in bats])
cour=herbe_c.difference(bu)
# ---- mobilier
arbres=[];lamp=[];feux=[];gare=[];arrets=[];bancs=[]
occ=[]
for e in S:
    l=LineString(e['p']);L=l.length;o=e['w']/2+(sw(e)*.35 if 'p' not in e['f'] else 0)
    if 'v' in e['f'] and L<30:continue
    d=9;i=0
    while d<L-9:
        p=l.interpolate(d);q=l.interpolate(d+.5);ux,uy=(q.x-p.x)*2,(q.y-p.y)*2;ang=math.atan2(uy,ux)
        for s in(1,-1):
            x,y=p.x-uy*o*s,p.y+ux*o*s;pt=Point(x,y)
            if not shapely.contains_xy(trott,x,y) and 'p' not in e['f']:continue
            if fosse.distance(pt)<2:continue
            if (i+(s>0))%3==0:lamp.append([round(x,1),round(y,1),round(ang+(math.pi if s>0 else 0),2)])
            elif 'a' in e['f']:arbres.append([round(x,1),round(y,1),round(.8+rnd()*.5,2),0])
        d+=9.5;i+=1
    # stationnement
    if e['w']>=7 and 'p' not in e['f'] and L>40:
        d=14
        while d<L-14:
            if rnd()<.36:
                s=random.choice((1,-1));p=l.interpolate(d);q=l.interpolate(d+.5);ux,uy=(q.x-p.x)*2,(q.y-p.y)*2;oo=e['w']/2+.2
                x,y=p.x+uy*oo*s,p.y-ux*oo*s
                if fosse.distance(Point(x,y))>4 and sw(e)>3:gare.append([round(x,1),round(y,1),round(math.atan2(uy,ux)+(0 if s>0 else math.pi),2)])
            d+=6.2
    if e['w']>=9 and L>120 and 'p' not in e['f']:
        p=l.interpolate(L*.45);q=l.interpolate(L*.45+.5);ux,uy=(q.x-p.x)*2,(q.y-p.y)*2;oo=e['w']/2+sw(e)*.6
        arrets.append([round(p.x+uy*oo,1),round(p.y-ux*oo,1),round(math.atan2(uy,ux),2),e['n']])
deg=collections.Counter()
for e in S:
    if 'v' not in e['f'] and 'p' not in e['f']:deg[e['a']]+=1;deg[e['b']]+=1
nf=[]
for i,k in deg.items():
    W=max(e['w'] for e in S if i in(e['a'],e['b']))
    if k>=3 and W>=9 and all(math.dist(nodes[i],nodes[j])>45 for j in nf):nf.append(i)
def semer(g,dens,t,sc=(.8,1.4),marge=2):
    gg=g.buffer(-marge)
    if gg.is_empty:return
    shapely.prepare(gg);b=gg.bounds;n=int((b[2]-b[0])*(b[3]-b[1])*dens);xs=np.random.default_rng(3).uniform(b[0],b[2],n);ys=np.random.default_rng(4).uniform(b[1],b[3],n)
    ok=shapely.contains_xy(gg,xs,ys)
    for x,y in zip(xs[ok],ys[ok]):arbres.append([round(float(x),1),round(float(y),1),round(sc[0]+rnd()*(sc[1]-sc[0]),2),t])
cx,cy=-1335,430
fort=Point(cx,cy).buffer(300)
for n,m,g in zones:
    h=g.intersection(zone_herbe if m=='herbe' else zone_grav)
    if n=='Citadelle':semer(h.difference(fort).difference(LineString([(-1080,170),(-1140,290),(-1200,330)]).buffer(16)),.009,1)
    elif m=='herbe':semer(h,.006,1)
    elif n=='Champ de Mars':semer(h.difference(h.buffer(-14)),.012,0,marge=1)
semer(cour.difference(monu),.0026,1,(.45,.8),2.5)
# ---- marquages
marq=[] # x,y,angle,longueur,largeur,type(0 blanc)
nset=set(nf)
rayon={}
for i in range(len(nodes)):
    ws=[e['w'] for e in S if i in(e['a'],e['b'])];rayon[i]=max(ws)/2+2.5 if len(ws)>1 else 0
def pt(l,d):
    p=l.interpolate(d);q=l.interpolate(min(l.length,d+.4));r=l.interpolate(max(0,d-.4));a=math.atan2(q.y-r.y,q.x-r.x);return p.x,p.y,a
for e in edges:
    if set('cpv')&set(e['f']):continue
    l=LineString(e['p']);L=l.length;a,b=(rayon[e['a']]+3.2,rayon[e['b']]+3.2) if e['z']==0 else (1,1)
    per_=e['z']==1
    if L-a-b>8 and e['w']>=7 and not e['z']==2:
        d=a
        while d<L-b-3:
            x,y,t=pt(l,d+1.5);offs=[0] if e['w']<13 else [0,3.4,-3.4]
            if per_:offs=[-7.2,-3.7,3.7,7.2]
            for o in offs:
                if e['w']>=13 and o==0 and not per_:marq.append([x,y,t,3.2 if L-b-d>6 else 3,.16,0]);d2=0
                elif int(d/3)%2==0 or per_ and int(d/3)%3==0:marq.append([x-math.sin(t)*o,y+math.cos(t)*o,t,3,.14,0])
            if per_:
                for o in(-10.6,10.6):marq.append([x-math.sin(t)*o,y+math.cos(t)*o,t,3.05,.2,0])
            d+=3
    if e['z']==0 and e['w']>=8:
        for nn,dd,sg in((e['a'],a-1.6,1),(e['b'],L-b+1.6,-1)):
            if rayon[nn]and deg[nn]>=3 and 3<dd<L-3:
                x,y,t=pt(l,dd);n=int((e['w']-.6)/1)
                for k in range(n):
                    o=-e['w']/2+.55+k*(e['w']-.6)/n
                    marq.append([x-math.sin(t)*o,y+math.cos(t)*o,t,2.8,.5,0])
                if nn in nset:
                    x,y,t=pt(l,dd+sg*2.6);o=-sg*e['w']/4;marq.append([x-math.sin(t)*o,y+math.cos(t)*o,t,.4,e['w']/2-.3,0])
marq=[m for m in marq if EXT.contains(Point(m[0],m[1]))]
# ---- triangulation par dalles
C=200;nx=math.ceil((X1-X0)/C);ny=math.ceil((Y1-Y0)/C)
couches=dict(asphalte=route.intersection(aspha).difference(fosse),pave=pave.difference(fosse),trottoir=trott.difference(fosse).difference(monE*0 if False else Polygon()),
 dalle=unary_union([zone_pave,piet,parvis]).difference(fosse).difference(RAILZ),herbe=zone_herbe.difference(fosse),gravier=zone_grav.difference(fosse),cour=cour.difference(fosse),
 rail=rail_sol,railpont=rail_pont,eau=eau,periph=PER.difference(RAMPZ.difference(PER)).difference(Polygon()),rampe=RAMPZ.difference(PER),pontroute=route.intersection(fosse.union(RAILZ)),ponttrottoir=trott.intersection(fosse.union(RAILZ)))
blob=bytearray();idx={}
def clip(g,a,b,c,d):
    try:return shapely.clip_by_rect(g,a,b,c,d)
    except Exception:return g.intersection(box(a,b,c,d))
def tris(g):
    out=[]
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type!='Polygon' or p.area<.02:continue
        t=shapely.constrained_delaunay_triangles(p)
        for q in t.geoms:
            if q.area<1e-4:continue
            c=shapely.geometry.polygon.orient(q,1.).exterior.coords;out+=[c[0],c[1],c[2]]
    return out
for nom,g in couches.items():
    g=shapely.simplify(g.intersection(EXT).buffer(0),.04).buffer(0);idx[nom]={}
    fin=10 if nom=='rampe' else 50
    for i in range(nx):
        for j in range(ny):
            ox,oy=X0+i*C,Y0+j*C;gg=clip(g,ox,oy,ox+C,oy+C)
            if gg.is_empty:continue
            T=[]
            for u in range(C//fin):
                for v in range(C//fin):
                    h=clip(gg,ox+u*fin,oy+v*fin,ox+(u+1)*fin,oy+(v+1)*fin)
                    if not h.is_empty:T+=tris(h.buffer(0))
            if not T:continue
            a=np.round((np.array(T)-[ox,oy])*100).astype('<u2');u,inv=np.unique(a,axis=0,return_inverse=True);inv=inv.reshape(-1).astype('<u2' if len(u)<65536 else '<u4')
            idx[nom][f'{i},{j}']=[len(blob),len(u),len(inv),inv.itemsize];blob+=u.astype('<u2').tobytes()+inv.tobytes()
            while len(blob)%4:blob+=b'\0'
# bordures (contours) : trottoir contre chaussee ; murs de quai et de tranchee
def lignes(g):
    if g.is_empty:return []
    g=shapely.line_merge(g) if g.geom_type=='MultiLineString' else g
    r=[]
    for l in (g.geoms if hasattr(g,'geoms') else [g]):
        if l.geom_type=='LineString' and l.length>.3:r.append([[round(x,2),round(y,2)] for x,y in l.simplify(.03).coords])
    return r
haut=unary_union([trott,piet.difference(route),zone_pave,parvis,zone_herbe,zone_grav,cour,bu]).buffer(.02)
bord=lignes(shapely.make_valid(route).boundary.intersection(haut).difference(EXT.buffer(-1).boundary))
def signe(ls,g):   # le vide est a gauche de la ligne
    r=[]
    for l in ls:
        i=min(len(l)//2,len(l)-2);a,b=l[i],l[i+1];m=((a[0]+b[0])/2,(a[1]+b[1])/2);d=math.dist(a,b) or 1;n=(-(b[1]-a[1])/d*.3,(b[0]-a[0])/d*.3)
        r.append(l if g.contains(Point(m[0]+n[0],m[1]+n[1])) else l[::-1])
    return r
bord=signe(bord,route)
E2=EXT.buffer(-.5)
quai=signe(lignes(eau.boundary.intersection(E2)),eau)
mur=signe(lignes(TR.boundary.intersection(E2).difference(aspha.buffer(.3).intersection(unary_union([Point(r.coords[0]).buffer(14) for _,r in ramp])))),TR)
garde=signe(lignes(fosse.boundary.intersection(E2).difference(surf.buffer(.1)).difference(unary_union([Point(r.coords[0]).buffer(9) for _,r in ramp])).difference(RAILZ)),fosse)
pr=[]
bord_pont=lignes(surf.boundary.intersection(fosse.union(rail_s)))
# ---- grilles 1 m : type et profondeur
W,H=X1-X0,Y1-Y0;TY=np.zeros((H,W),np.uint8);PF=np.zeros((H,W),np.uint8);TOP=np.zeros((H,W),np.uint8)
def rast(img,g,v):
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type!='Polygon' or p.is_empty:continue
        tmp=[np.round((np.array(r.coords)-[X0,Y0]-.5)*16).astype(np.int32) for r in [p.exterior]+list(p.interiors)]
        cv2.fillPoly(img,tmp,v,shift=4)
for nom,v in(('cour',11),('gravier',9),('herbe',3),('dalle',4),('trottoir',2),('pave',10),('asphalte',1),('rail',8)):rast(TY,couches[nom],v)
rast(TY,bu,5);rast(TY,eau,6);rast(TY,TR,7)
rast(TOP,pont,1);rast(TOP,rail_pont,1);rast(PF,eau,60);rast(PF,PER,160)
yy,xx=np.nonzero(TY==7);
R_=[(LineString(r.coords)) for _,r in ramp]
def prof(x,y):
    return
Ps=shapely.points(xx+X0+.5,yy+Y0+.5);dp=shapely.distance(PER,Ps)
best=np.full(len(Ps),160.);dist=np.full(len(Ps),99.)
for r in R_:
    d=shapely.distance(r,Ps);s=shapely.line_locate_point(r,Ps)/r.length;m=(d<dist)&(d<6);z=np.clip((s-.04)/.86,0,1);best[m]=(160*z)[m];dist[m]=d[m]
hors=dp>.3;val=np.where(hors,best,160.);PF[yy,xx]=np.round(val).astype(np.uint8)
ro=len(blob);blob+=TY.tobytes()+PF.tobytes()+TOP.tobytes()
rampj=[[[round(x,2),round(y,2)] for x,y in r.coords] for _,r in ramp]
J=dict(ext=[X0,Y0,X1,Y1],C=C,couches=idx,grille=[ro,W,H],noeuds=nodes,aretes=[[e['n'],e['w'],e['f'],e['a'],e['b'],[[round(x,1),round(y,1)] for x,y in e['p']],e['z']] for e in edges],feux=nf,
 bats=bats,arbres=arbres,lamp=lamp,gare=gare,arrets=arrets,marq=[[round(m[0],2),round(m[1],2),round(m[2],3),round(m[3],2),round(m[4],2)] for m in marq],bord=bord,quai=quai,mur=mur,garde=garde,bordpont=bord_pont,
 mon=[list(m) for m in MON],places=[[n,m,[round(g.centroid.x),round(g.centroid.y)]] for n,m,g in zones],rampes=rampj,rail=[[round(x,1),round(y,1)] for x,y in rail.coords])
j=json.dumps(J,ensure_ascii=False,separators=(',',':')).encode()
while len(j)%4:j+=b' '
out=struct.pack('<I',len(j))+j+bytes(blob);open('data/ville.bin','wb').write(gzip.compress(out,9))
print('json',len(j)//1024,'Ko blob',len(blob)//1024,'gz',len(gzip.compress(out,6))//1024,'| arbres',len(arbres),'lamp',len(lamp),'parking',len(gare),'marq',len(marq),'feux',len(nf))
pal=np.array([[60,60,60],[90,90,90],[190,190,190],[80,170,90],[170,200,220],[90,90,190],[200,140,60],[120,60,60],[40,60,90],[150,190,200],[120,130,150],[140,180,150]],np.uint8)
im=pal[TY];im[TOP>0]=(0,220,255)
for x,y,*_ in lamp:pass
cv2.imwrite('test/plan.png',cv2.flip(im,0)[:, :])

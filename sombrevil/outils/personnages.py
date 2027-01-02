"""Héros et zombies : corps, vêtements et cheveux MakeHuman (CC0), blessures et saleté calculées dans l'espace du corps.
python3 personnages.py [nom…]  ->  ../jeu/modeles/<nom>.bin, .json, _c.webp, _n.webp
MH : clone de makehumancommunity/mpfb2 ; CL : paquet npm makehuman-data."""
import json,gzip,math,sys,os,glob,numpy as np,cv2
S='/home/claude/src/';MH=os.environ.get('MH',S+'mpfb2/src/mpfb/data/');CL=os.environ.get('CL',S+'mhd/package/public/data/');OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../jeu/modeles/')
P=math.pi;V0=[];VT=[];FA={};g=None
for l in open(MH+'3dobjs/base.obj'):
    a=l.split()
    if not a: continue
    if a[0]=='v': V0.append([float(x) for x in a[1:4]])
    elif a[0]=='vt': VT.append([float(x) for x in a[1:3]])
    elif a[0]=='g': g=a[1]
    elif a[0]=='f': FA.setdefault(g,[]).append([[int(y)-1 for y in x.split('/')[:2]] for x in a[1:]])
V0=np.array(V0);VT=np.array(VT);NB=13380
rig=json.load(open(MH+'rigs/standard/rig.mixamo.json'))['bones'];WJ=json.load(open(MH+'rigs/standard/weights.mixamo.json'))['weights'];sh=lambda n:n.replace('mixamorig:','')
ON=[sh(n) for n in rig];PA={sh(n):sh(b['parent']) for n,b in rig.items()};ix={n:i for i,n in enumerate(ON)}
ordre=[]
def add(n):
    if n in ordre: return
    if PA[n]: add(PA[n])
    ordre.append(n)
for n in ON:
    if not any(x in n for x in('Thumb','Index','Middle','Ring','Pinky')): add(n)
oi={n:i for i,n in enumerate(ordre)}
def bruit(p,s,seed):
    r=np.random.RandomState(seed).rand(32,32,32);q=p*s+seed*3.7;i=np.floor(q).astype(int);f=q-i;f=f*f*(3-2*f);o=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1): o=o+r[(i[...,0]+a)&31,(i[...,1]+b)&31,(i[...,2]+c)&31]*np.where(a,f[...,0],1-f[...,0])*np.where(b,f[...,1],1-f[...,1])*np.where(c,f[...,2],1-f[...,2])
    return o
fbm=lambda p,s,k:bruit(p,s,k)*.55+bruit(p,s*2.1,k+7)*.28+bruit(p,s*4.7,k+13)*.17
ls=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def raster(p,uv,f,N):
    im=np.full((N,N,3),np.nan,'f4');q=np.c_[uv[:,0]*N,(1-uv[:,1])*N]
    for t in f:
        a,b,c=q[t];x0,y0=np.floor(np.minimum(np.minimum(a,b),c)-2).astype(int);x1,y1=np.ceil(np.maximum(np.maximum(a,b),c)+2).astype(int);x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,N),min(y1,N)
        if x1<=x0 or y1<=y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5);d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if abs(d)<1e-9: continue
        w1=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/d;w2=((b[0]-a[0])*(Y-a[1])-(X-a[0])*(b[1]-a[1]))/d;w0=1-w1-w2;m=1.2/max(1,abs(d)**.5);k=(w0>-m)&(w1>-m)&(w2>-m)
        im[y0:y1,x0:x1][k]=(w0[...,None]*p[t[0]]+w1[...,None]*p[t[1]]+w2[...,None]*p[t[2]])[k]
    return im
def comble(im,ok,r=8):
    m=ok.astype('u1');n=(cv2.dilate(m,np.ones((2*r+1,2*r+1)))-m).astype('u1')
    return cv2.inpaint(np.clip(im,0,255).astype('u1'),n,3,cv2.INPAINT_TELEA).astype('f4')
def relief(h,k): # hauteur -> xy de la carte de relief
    gx=cv2.Sobel(h.astype('f4'),cv2.CV_32F,1,0,ksize=3);gy=cv2.Sobel(h.astype('f4'),cv2.CV_32F,0,1,ksize=3);return np.stack([-gx,gy],2)*k
AW,AH=2048,1536
C={'peau':(0,0,1024,1024),'tenue':(1024,0,1024,1024),'pieds':(0,1024,512,512),'cheveux':(512,1024,512,512),'sourcils':(1024,1024,256,256),'cils':(1280,1024,256,256),'yeux':(1024,1280,256,256),'dents':(1280,1280,256,256),'barbe':(1536,1024,512,512)}
def uc(u,c): x,y,w,h=C[c];e=1.5;return np.c_[(x+e+np.clip(u[:,0],0,1)*(w-2*e))/AW,(y+e+(1-np.clip(u[:,1],0,1))*(h-2*e))/AH]

def faire(nom,sexe='male',age='young',muscle=.5,poids=.5,peau=None,tenue=None,pieds='shoes01',cheveux=None,sourcil='eyebrow001',barbe=None,taille=1.78,cibles={},zombie=0,graine=1,teinteT=(1,1,1),teinteC=(1,1,1),oeil='brown',doigts=None,chauve=0,propre=0):
    V=V0.copy()
    def cible(n,k):
        for l in gzip.open(MH+'targets/'+n+'.target.gz','rt'):
            a=l.split()
            if len(a)==4 and a[0][0]!='#': V[int(a[0])]+=k*np.array([float(x) for x in a[1:]])
    eth='caucasian';cible(f'macrodetails/{eth}-{sexe}-{age}',1)
    mu={'minmuscle':max(0,1-2*muscle),'averagemuscle':1-abs(2*muscle-1),'maxmuscle':max(0,2*muscle-1)};po={'minweight':max(0,1-2*poids),'averageweight':1-abs(2*poids-1),'maxweight':max(0,2*poids-1)}
    for a,x in mu.items():
        for b,y in po.items():
            if x*y>.01 and os.path.exists(MH+f'targets/macrodetails/universal-{sexe}-{age}-{a}-{b}.target.gz'): cible(f'macrodetails/universal-{sexe}-{age}-{a}-{b}',x*y)
    for n,k in cibles.items():
        for c in(['l-','r-'] if '@' in n else ['']): cible(n.replace('@',c),k)
    sol=V[:NB,1].min();Sx=lambda p:np.c_[-p[:,0],p[:,1]-sol,-p[:,2]]*.1;B=Sx(V);ech=taille/B[:NB,1].max();B=B*ech
    def pt(b):
        s=b['strategy']
        if s=='MEAN': return B[b['vertex_indices']].mean(0)
        if s=='VERTEX': return B[b['vertex_index']]
        if s=='CUBE': return B[sorted({v for q in FA[b['cube_name']] for v,_ in q})].mean(0)
        return np.array([B[b['vertex_indices'][k]][k] for k in range(3)])
    J={sh(n):pt(b['head']) for n,b in rig.items()};QU={sh(n):pt(b['tail']) for n,b in rig.items()}
    W=np.zeros((len(B),len(ON)))
    for n,l in WJ.items():
        for i,w in l: W[int(i),ix[sh(n)]]=w
    W/=W.sum(1,keepdims=True)+1e-9
    def rot(a,t): a=a/np.linalg.norm(a);K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]);return np.eye(3)+math.sin(t)*K+(1-math.cos(t))*K@K
    MAIN={};ref=B.copy()
    for c in('Left','Right'):
        h=c+'Hand';j=lambda d,k:J[f'{h}{d}{k}'];dm=j('Middle',2)-J[h];dm/=np.linalg.norm(dm);tr=j('Index',1)-j('Pinky',1);pn=np.cross(dm,tr);pn/=np.linalg.norm(pn);pn*=np.sign(pn@np.array([-np.sign(J[h][0]),-.6,0]));MAIN[c]=dict(d=dm,p=pn)
        ang=(doigts or dict(Left=dict(Index=(52,62,36),Middle=(58,68,40),Ring=(60,70,42),Pinky=(62,70,42),Thumb=(16,26,24)),Right=dict(Index=(14,28,18),Middle=(58,68,40),Ring=(60,70,42),Pinky=(62,70,42),Thumb=(16,26,24))))[c];Tm={}
        for d,A in ang.items():
            R=np.eye(3);t=np.zeros(3)
            for k in(1,2,3):
                b=f'{h}{d}{k}';o=J[b];f=QU[b]-o;f/=np.linalg.norm(f);ax=np.cross(f,pn) if d!='Thumb' else np.cross(f,pn+dm*.4);r=rot(ax,math.radians(A[k-1]));t=R@(o-r@o)+t;R=R@r;Tm[b]=(R,t)
        fi=list(Tm);wf=W[:,[ix[b] for b in fi]];tot=wf.sum(1);m=tot>1e-4;q=np.zeros_like(B)
        for k,b in enumerate(fi): R,t=Tm[b];q[m]+=wf[m,k:k+1]*(B[m]@R.T+t)
        q[m]+=(1-tot[m,None])*B[m];B[m]=q[m];W[:,ix[h]]+=tot;W[:,[ix[b] for b in fi]]=0
    Wg=np.stack([W[:,ix[n]] for n in ordre],1);Wg/=Wg.sum(1,keepdims=True)+1e-9;dom=Wg.argmax(1)
    pc=[]  # pièces : p,uv,w,f,matière
    def maille(faces,cel,filt=None,ret=0):
        key={};p=[];u=[];w=[];f=[]
        for q in faces:
            if filt and not filt([a[0] for a in q]): continue
            r=[]
            for v,t in q:
                k=(v,t)
                if k not in key: key[k]=len(p);p.append(B[v]);u.append(VT[t]);w.append(Wg[v])
                r.append(key[k])
            f+=[[r[0],r[1],r[2]],[r[0],r[2],r[3]]] if len(r)==4 else [r]
        return np.array(p),np.array(u),np.array(w),np.array(f)
    def proxy(ch):
        d=json.load(open(glob.glob(CL+'proxies/'+ch+'/*.json')[0]));R=np.array(d['ref_vIdxs']).reshape(-1,3).astype(int);w=np.array(d['weights'],float).reshape(-1,3);o=np.array(d['offsets'],float).reshape(-1,3)
        p=Sx((V[R]*w[:,:,None]).sum(1)+o)*ech;wg=(Wg[R]*w[:,:,None]).sum(1);wg=np.clip(wg,0,None);wg/=wg.sum(1,keepdims=True)+1e-9;uv=np.array(d['uvs'][0]).reshape(-1,2);F=d['faces'];i=0;key={};P2=[];U=[];Wt=[];f=[];ut=set()
        # les mains sont pliées : les points accrochés aux doigts suivent
        while i<len(F):
            t=F[i];i+=1;n_=4 if t&1 else 3;v=F[i:i+n_];i+=n_;a=None
            if t&2: i+=1
            if t&4: i+=1
            if t&8: a=F[i:i+n_];i+=n_
            if t&16: i+=1
            if t&32: i+=n_
            if t&64: i+=1
            if t&128: i+=n_
            r=[]
            for x,y in zip(v,a):
                k=(x,y)
                if k not in key: key[k]=len(P2);P2.append(p[x]);U.append(uv[y]);Wt.append(wg[x]);ut|=set(R[x])
                r.append(key[k])
            f+=[[r[0],r[1],r[2]],[r[0],r[2],r[3]]] if n_==4 else [r]
        return np.array(P2),np.array(U),np.array(Wt),np.array(f),ut
    A=np.zeros((AH,AW,4),'f4');N=np.zeros((AH,AW,3),'f4');N[...,:2]=128;N[...,2]=200;A[...,3]=255;rs=np.random.RandomState(graine)
    def pose(c,im,n=None,r=None,al=None):
        x,y,w,h=C[c];A[y:y+h,x:x+w,:3]=im
        if n is not None: N[y:y+h,x:x+w,:2]=np.clip(128+n,8,248)
        if r is not None: N[y:y+h,x:x+w,2]=r
        if al is not None: A[y:y+h,x:x+w,3]=al
    def lit(f,n,al=False):
        im=cv2.imread(f,cv2.IMREAD_UNCHANGED).astype('f4');im=im if im.ndim==3 else np.repeat(im[...,None],3,2);a=im[...,3] if im.shape[2]==4 else np.full(im.shape[:2],255,'f4');im=cv2.resize(im[...,:3][...,::-1].copy(),(n,n),interpolation=cv2.INTER_AREA);return (im,cv2.resize(a,(n,n),interpolation=cv2.INTER_AREA)) if al else im
    yx=B[[q[0][0] for q in FA['helper-l-eye']]].mean(0);yy=B[[q[0][0] for q in FA['helper-r-eye']]].mean(0);ym=(yx+yy)/2;bouche=np.array([0,ym[1]-.068*taille/1.78,ym[2]-.045])
    # --- blessures : centres tirés au hasard sur le corps
    BL=[]
    if zombie:
        cand=B[:NB][(B[:NB,1]>.25)&~np.isin(dom[:NB],[oi[x] for x in('LeftToeBase','RightToeBase','Head','Neck','LeftHand','RightHand')])];
        for k in range(9): BL.append((cand[rs.randint(len(cand))],.035+rs.rand()*.055))
        BL.append((np.array([.05*(1 if rs.rand()<.5 else -1),ym[1]-.03,ym[2]-.02]),.022));BL.append((J['Neck']+np.array([rs.choice([-1,1])*.055,.0,-.03]),.038))
    def plaie(X):
        d=np.full(X.shape[:2],9.,'f4');n=(fbm(X,22,graine+3)-.5)*1.3
        for c,r in BL: d=np.minimum(d,np.linalg.norm(X-c,axis=2)/r+n)
        return d
    def sang(X): # taches, coulures sous la bouche et les plaies
        b=ls(.60,.72,fbm(X,9,graine+31))*ls(.48,.62,fbm(X,3.2,graine+37));dx=np.abs(X[...,0]-bouche[0]+(fbm(X,14,5)-.5)*.10);dy=bouche[1]-X[...,1];av=(X[...,2]<J['Neck'][2]+.02)
        b=np.maximum(b,ls(.060,.015,dx-.05*ls(.0,.5,dy)*fbm(X,11,graine+41))*ls(-.03,.0,dy)*ls(.62,.12,dy)*av*(.5+.7*fbm(X*[1,.25,1],30,graine+2)));
        for c,r in BL: q=X-c;b=np.maximum(b,ls(r*1.3,r*.3,np.abs(q[...,0])+np.abs(q[...,2])*.6+(fbm(X,25,9)-.5)*r)*ls(.02,-.02,q[...,1])*ls(-.34,-.03,q[...,1])*.9)
        return np.clip(b,0,1)
    # --- peau
    corps=FA['body'];caché=set()
    if tenue:
        tp=proxy('clothes/'+tenue);pp=proxy('clothes/'+pieds)
        couv=(Wg[:,[oi[x] for x in('Hips','LeftUpLeg','RightUpLeg','LeftLeg','RightLeg','LeftFoot','RightFoot','LeftToeBase','RightToeBase')]].sum(1)>.5)
        # peau couverte : retirée pour le héros, rentrée de 7 mm pour les zombies (on la voit par les trous)
        from mathutils.kdtree import KDTree
        tt=np.r_[tp[0],pp[0]];kd=KDTree(len(tt));[kd.insert(x,i) for i,x in enumerate(tt)];kd.balance();ds=np.array([kd.find(x)[2] for x in B[:NB]]);hd=(Wg[:NB,oi['Head']]>.3)|(Wg[:NB,oi['LeftHand']]+Wg[:NB,oi['RightHand']]>.5)|(Wg[:NB,oi['Neck']]>.5)|((B[:NB,1]>J['Neck'][1]-.13)&(np.abs(B[:NB,0])<.09)&(B[:NB,2]<J['Neck'][2]+.02))
        cv=(ds<.030)&~hd;vp=cv
    fc=[q for q in corps if not(all(cv[a[0]] for a in q) and (not zombie or all(dom[a[0]] in(oi['LeftFoot'],oi['RightFoot'],oi['LeftToeBase'],oi['RightToeBase']) for a in q)))]
    if zombie:
        fn=np.zeros((len(B),3))
        for q in corps:
            i=[a[0] for a in q];n=np.cross(B[i[1]]-B[i[0]],B[i[2]]-B[i[0]]);fn[i]+=n
        fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-9;k=np.zeros(len(B));k[:NB]=np.where(cv,.008,0);B-=fn*k[:,None]
    p,u,w,f=maille(fc,'peau');pc.append((p,uc(u,'peau'),w,f));p,u,_,f=maille(corps,'peau')
    X=raster(p,u,f,1024);ok=~np.isnan(X[...,0]);X=np.where(ok[...,None],X,0);s=lit(glob.glob(CL+'skins/'+peau)[0],1024)
    L=s.mean(2);hp=L-cv2.GaussianBlur(L,(0,0),5);h=hp*.02;ru=np.full((1024,1024),118.,'f4')
    if zombie:
        g_=L[...,None];t=np.array([150,156,134],'f4')/175*g_;s=s*.26+t*.50;ta=fbm(X,7,graine+50)[...,None];s*=.72+.5*ta;s=s*(1-.35*ls(.5,.75,fbm(X,13,graine+52))[...,None])+np.array([70,52,74])*.35*ls(.5,.75,fbm(X,13,graine+52))[...,None]
        ve=np.abs(fbm(X,16,graine+60)-.5);ve=ls(.022,.0,ve)*ls(.42,.6,fbm(X,5,graine+61));s=s*(1-.5*ve[...,None])+np.array([46,44,66])*.5*ve[...,None];h+=ve*.25
        cr=min(np.linalg.norm(yx-yy),.07);o=np.minimum(np.linalg.norm((X-yx)*[1,1.25,.8],axis=2),np.linalg.norm((X-yy)*[1,1.25,.8],axis=2));o=ls(.036,.014,o)*.72;s=s*(1-o[...,None])+np.array([48,30,34])*o[...,None]
        d=plaie(X);bo=ls(1.25,.8,d)*ls(.3,.75,d);ce=ls(.85,.35,d);s=s*(1-bo[...,None]*.85)+np.array([118,38,32])*bo[...,None]*.85;s=s*(1-ce[...,None]*.95)+(np.array([74,10,9])+30*(fbm(X,60,4)[...,None]-.5))*ce[...,None]*.95;h+=bo*.8-ce*1.2+ce*fbm(X,70,6)*.9
        sg=sang(X);sg=np.maximum(sg,ls(.9,.5,d)*.5);mn=ls(.1,-.06,np.minimum(np.linalg.norm(X-J['LeftHand'],axis=2),np.linalg.norm(X-J['RightHand'],axis=2))-.12)*ls(.38,.62,fbm(X,13,graine+70));sg=np.maximum(sg,mn*.9);s=s*(1-.88*sg[...,None])+np.array([72,9,8])*.88*sg[...,None];ru=ru+50*(1-sg)-68*np.maximum(sg,ce)
    else:
        s=s*np.array([.93,.90,.88]);ba=ls(-.03,.0,ym[1]-.052-X[...,1])*ls(1.48,1.53,X[...,1])*ls(J['Head'][2]-.005,J['Head'][2]-.05,X[...,2]);gr=(np.random.RandomState(3).rand(1024,1024)>.45);gr=cv2.GaussianBlur(gr.astype('f4'),(0,0),.7);s=s*(1-ba[...,None]*(.12+.20*gr[...,None]));sa=ls(.5,.7,fbm(X,10,8))*.25;s=s*(1-sa[...,None])+np.array([60,48,40])*sa[...,None]
        pl=np.linalg.norm(X-np.array([ym[0]+.045,ym[1]+.045,ym[2]-.02]),axis=2)+(fbm(X,45,3)-.5)*.03;c_=ls(.016,.006,pl);cou=ls(.012,.003,np.abs(X[...,0]-ym[0]-.048+(fbm(X,20,2)-.5)*.02))*ls(.06,.04,X[...,1]-ym[1])*ls(-.06,-.01,X[...,1]-ym[1])*(X[...,2]<ym[2]+.02);k=np.maximum(c_,cou*.8)[...,None]*(1-propre);s=s*(1-k)+np.array([88,12,10])*k;ru-=40*k[...,0]
    if chauve<1: # cuir chevelu sombre sous les cheveux
        te=ls(ym[1]+.055,ym[1]+.085,X[...,1]+.35*np.maximum(0,X[...,2]-J['Head'][2]+.02))*(X[...,1]>ym[1]-.05);s=s*(1-te[...,None]*.72)+np.array([26,21,18])*te[...,None]*.72
    s=comble(s,ok);pose('peau',s,relief(cv2.GaussianBlur(h,(0,0),.7),26),ru)
    # --- tenue
    def habits(pr,cel,dos,Tn,tei):
        p,u,w,f,_=pr;pc.append((p,uc(u,cel),w,f));X=raster(p,u,f,Tn);ok=~np.isnan(X[...,0]);X=np.where(ok[...,None],X,0);fi=lambda s:glob.glob(CL+f'proxies/clothes/{dos}/textures/*{s}*.png');T=lit(fi('diffuse')[0],Tn)*np.array(tei);n=lit(fi('normal')[0],Tn)[...,:2]-128 if fi('normal') else np.zeros((Tn,Tn,2),'f4')
        if fi('_ao'): T*=(.45+.55*lit(fi('_ao')[0],Tn).mean(2)/255)[...,None]
        if 'casualsuit04' in dos or 'female_casualsuit01' in dos: # motif du t-shirt effacé
            m=(np.abs(X[...,0])<.15)&(X[...,2]<J['Spine1'][2])&(np.abs(X[...,1]-J['Spine2'][1]+.03)<.17)&ok&(T[...,0]>T[...,2]*.72);m=cv2.dilate(m.astype('u1'),np.ones((9,9)));T=cv2.inpaint(np.clip(T,0,255).astype('u1'),m,7,cv2.INPAINT_TELEA).astype('f4');n=n*(1-cv2.GaussianBlur(cv2.dilate(m,np.ones((15,15))).astype('f4'),(0,0),4)[...,None])
        L=T.mean(2);h=(L-cv2.GaussianBlur(L,(0,0),3))*.006;r=np.full((Tn,Tn),205.,'f4');al=np.full((Tn,Tn),255.,'f4');yg,xg=np.mgrid[:Tn,:Tn];tr=((xg//2+yg//2)%2-.5)*.10;h+=tr
        sa=ls(.38,.72,fbm(X,6,graine+80))*(.62 if zombie else .22*(1-propre));bas=ls(.55,.0,X[...,1])*(.6 if zombie else .30);sa=np.maximum(sa,bas*fbm(X,12,graine+81)*1.5);sa=np.clip(sa,0,.9)[...,None];gris=T.mean(2,keepdims=True)
        if zombie: T=T*.62+gris*.28
        T=T*(1-sa)+np.array([58,50,40])*sa
        if zombie:
            d=plaie(X);br=(fbm(X*[1,.35,1],38,graine+90)-.5)*.55;tro=d*.9+br;al=np.where(tro<.62,0,255).astype('f4');T*=(.45+.55*ls(.62,.95,tro))[...,None];h+=ls(.8,.64,tro)*.5
            bd=ls(.10,.0,X[...,1]-J['LeftFoot'][1]-.05)*(fbm(X*[1,.2,1],45,graine+91)>.56) if cel=='tenue' else 0;al=np.where(bd>.3,0,al)
            sg=np.maximum(sang(X),ls(1.7,.7,d)*.9);T=T*(1-.9*sg[...,None])+np.array([64,10,9])*.9*sg[...,None];r-=95*sg
        else: sg=ls(.63,.74,fbm(X,10,17))*ls(1.0,1.35,X[...,1])*.6*(1-propre);T=T*(1-sg[...,None])+np.array([58,10,9])*sg[...,None]
        k=ok;T=comble(T,k);al=np.where(k,al,cv2.erode(al,np.ones((3,3))));pose(cel,T,n*1.0+relief(cv2.GaussianBlur(h.astype('f4'),(0,0),.6),40),r,al)
    habits(tp,'tenue',tenue,1024,teinteT);habits(pp,'pieds',pieds,512,(.8,.75,.7));N[1024:,0:512,2]-=40
    # --- yeux (globes), dents, cheveux
    for c in 'lr':
        p,u,w,f=maille(FA[f'helper-{c}-eye'],'yeux');ce=p.mean(0);r=np.abs(p-ce).max();q=(p-ce)/r;w=np.zeros_like(w);w[:,oi['Head']]=1;pc.append((p,uc(np.c_[.5+q[:,0]*.48,.5+q[:,1]*.48],'yeux'),w,f))
    e=np.zeros((256,256,3),'f4');y,x=np.mgrid[:256,:256];R=np.hypot(x-128,y-128);a=np.arctan2(y-128,x-128);e[:]=(208,200,190) if not zombie else (196,182,150);vn=np.abs(np.sin(a*9+np.sin(R*.09)*2))**30*ls(40,110,R)*(.35 if not zombie else .9);e=e*(1-vn[...,None])+np.array([150,30,24])*vn[...,None]
    iris=np.array({'brown':(74,46,26),'blue':(70,98,120),'green':(74,92,60)}[oeil] if not zombie else (168,172,160),'f4')*(.75+.5*np.random.RandomState(1).rand(1,256)[0][((a+P)/(2*P)*255).astype(int)])[...,None];k=ls(47,43,R)[...,None];e=e*(1-k)+iris*k;k=(ls(17,14,R)*(1 if not zombie else .35))[...,None];e=e*(1-k)+4*k;k=(ls(3,0,np.abs(R-45))*.6)[...,None];e=e*(1-k)+20*k;pose('yeux',e,None,26 if not zombie else 40)
    for g_ in('helper-upper-teeth','helper-lower-teeth','helper-tongue'):
        if g_ in FA: p,u,w,f=maille(FA[g_],'dents');w=np.zeros_like(w);w[:,oi['Head']]=1;q=p-p.mean(0);b=.75 if 'tongue' in g_ else .25;pc.append((p,uc(np.c_[.5+q[:,0]*9,b+np.clip(q[:,1]*6,-.2,.2)],'dents'),w,f))
    de=np.zeros((256,256,3),'f4');de[:]=(196,178,134) if zombie else (214,206,190);de[:, ::18]*=.35;de[:,1::18]*=.6;de[128:]=(0,0,0);de[:128]=(120,44,44)
    de[128:]=((186,166,122) if zombie else (214,206,190));de[128:,::16]=de[128:,::16]*.3
    if zombie: n=cv2.resize(rs.rand(20,20).astype('f4'),(256,256),interpolation=cv2.INTER_CUBIC);k=ls(.35,.7,n)[...,None]*.8;de=de*(1-k)+np.array([66,10,8])*k
    pose('dents',de,None,70)
    def poils(ch,cel,te=(1,1,1),hz=0):
        p,u,w,f,_=proxy(ch);w=np.zeros_like(w) if cel!='cheveux' else w
        if cel!='cheveux': w[:,oi['Head']]=1
        n=C[cel][2];im,al=lit(sorted(glob.glob(CL+'proxies/'+ch+'/textures/*.png'))[0],n,True);m=al>40;im=im*np.array(te);im=comble(im,m,4);im=np.where(m[...,None],im,comble(im,m,4));u=np.c_[u[:,0]%1.00001,u[:,1]%1.00001];pc.append((p,uc(u,cel),w,f));L=im.mean(2)
        if zombie and cel=='cheveux': im=im*.62+np.array([30,24,20])*.3;al=al*np.where(cv2.resize(rs.rand(60,14).astype('f4'),(n,n))>.72,.3,1)
        pose(cel,im,relief(L*.01,30),150,np.clip((al-90)*2.2+90,0,255))
    if cheveux: poils('hair/'+cheveux,'cheveux',teinteC)
    if sourcil: poils('eyebrows/'+sourcil,'sourcils',(.8,.7,.6))
    if barbe: poils('hair/'+barbe,'barbe',teinteC)
    # --- assemblage, normales lissées, écriture
    p=np.concatenate([a[0] for a in pc]);u=np.concatenate([a[1] for a in pc]);w=np.concatenate([a[2] for a in pc]);n0=0;f=[];pi=[]
    for k,a in enumerate(pc): f.append(a[3]+n0);n0+=len(a[0]);pi+=[k]*len(a[0])
    f=np.concatenate(f).astype(int);pi=np.array(pi);ky={};re=np.array([ky.setdefault((*np.round(q,5),k),len(ky)) for q,k in zip(p,pi)]);fn=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);vn=np.zeros((len(ky),3));[np.add.at(vn,re[f[:,k]],fn) for k in range(3)];vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-9;vn=vn[re]
    Bi=bytearray()
    def bloc(a): o=len(Bi);Bi.extend(a.tobytes());Bi.extend(b'\0'*(-len(Bi)%4));return o
    def ecrit(p,n,u,w,f):
        tp_=np.argsort(-w,1)[:,:4];tw=np.take_along_axis(w,tp_,1);tw/=tw.sum(1,keepdims=True);tw=np.round(tw*255).astype(int);tw[:,0]+=255-tw.sum(1)
        return [len(p),int(f.size),bloc(p.astype('f4')),bloc(np.c_[np.round(n*127),0*n[:,:1]].astype('i1')),bloc(np.round(u*65535).astype('u2')),bloc(tp_.astype('u1')),bloc(tw.astype('u1')),bloc(f.astype('u2' if len(p)<65536 else 'u4').ravel())]
    LO=[ecrit(p,vn,u,w,f)]
    import bpy
    from mathutils.kdtree import KDTree
    for ra in(.42,.14):
        me=bpy.data.meshes.new('m');ky={};r2=np.array([ky.setdefault((*np.round(q,5),k),len(ky)) for q,k in zip(p,pi)]);pv=np.zeros((len(ky),3));pv[r2]=p;vw=np.zeros((len(ky),len(ordre)));vw[r2]=w;ft=r2[f];seen=set();k2=[]
        for i,t in enumerate(ft):
            z=tuple(sorted(t))
            if len(set(z))==3 and z not in seen: seen.add(z);k2.append(i)
        me.from_pydata([tuple(map(float,q)) for q in pv],[],[tuple(map(int,ft[i])) for i in k2]);uvl=me.uv_layers.new(name='u');uvl.data.foreach_set('uv',u[f[k2]].astype('f4').ravel());ob=bpy.data.objects.new('o',me);bpy.context.scene.collection.objects.link(ob);md=ob.modifiers.new('d','DECIMATE');md.ratio=ra;md.use_collapse_triangulate=True
        ev=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();ev.calc_loop_triangles();q=np.zeros(len(ev.vertices)*3,'f4');ev.vertices.foreach_get('co',q);q=q.reshape(-1,3);uu=np.zeros(len(ev.loops)*2,'f4');ev.uv_layers[0].data.foreach_get('uv',uu);uu=uu.reshape(-1,2);T=np.array([[(ev.loops[l].vertex_index,l) for l in t.loops] for t in ev.loop_triangles]);vi=T[...,0];li=T[...,1];fn=np.cross(q[vi[:,1]]-q[vi[:,0]],q[vi[:,2]]-q[vi[:,0]]);vv=np.zeros_like(q);[np.add.at(vv,vi[:,k],fn) for k in range(3)];vv/=np.linalg.norm(vv,axis=1,keepdims=True)+1e-9
        kd=KDTree(len(pv));[kd.insert(x,i) for i,x in enumerate(pv)];kd.balance();ww=np.array([vw[kd.find(x)[1]] for x in q]);c={};a3=[[],[],[],[]];F3=[]
        for t in T:
            r=[]
            for v,l in t:
                z=(v,*np.round(uu[l],4))
                if z not in c: c[z]=len(a3[0]);a3[0].append(q[v]);a3[1].append(vv[v]);a3[2].append(uu[l]);a3[3].append(ww[v])
                r.append(c[z])
            F3.append(r)
        LO.append(ecrit(*[np.array(x) for x in a3],np.array(F3)));bpy.data.objects.remove(ob)
    json.dump(dict(os=[[n,oi.get(PA[n],-1),*[round(float(x),5) for x in J[n]]] for n in ordre],main={c:{k:[round(float(x),4) for x in v] for k,v in d.items()} for c,d in MAIN.items()},yeux=[round(float(x),4) for x in ym],lod=LO),open(OUT+nom+'.json','w'),separators=(',',':'));open(OUT+nom+'.bin','wb').write(Bi)
    cv2.imwrite(OUT+nom+'_c.webp',np.clip(A,0,255).astype('u1')[:,:,[2,1,0,3]],[cv2.IMWRITE_WEBP_QUALITY,84]);cv2.imwrite(OUT+nom+'_n.webp',np.clip(N,0,255).astype('u1')[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,80])
    print(nom,[(l[0],l[1]//3) for l in LO],len(Bi)//1024,'Ko',os.path.getsize(OUT+nom+'_c.webp')//1024,os.path.getsize(OUT+nom+'_n.webp')//1024)
Gf=lambda a,b:{c:dict(Index=(a,b,16),Middle=(a+6,b+4,20),Ring=(a+12,b+2,22),Pinky=(a+4,b+8,26),Thumb=(6,14,18)) for c in('Left','Right')}
mort={'expression/units/caucasian/mouth-open':.62,'cheek/@cheek-volume-decr':.8,'cheek/@cheek-inner-decr':.7,'cheek/@cheek-bones-incr':.5,'eyes/@eye-bag-incr':.9,'expression/units/caucasian/mouth-upward-retraction':.35}
Q=dict(
 heros=dict(muscle=.68,poids=.47,peau='young_caucasian_male/textures/young_lightskinned_male_diffuse.png',tenue='male_casualsuit05',pieds='shoes01',cheveux='short02',sourcil='eyebrow006',taille=1.82,teinteT=(.78,.72,.66),teinteC=(.62,.5,.42)),
 heros0=dict(propre=1),
 z_homme=dict(zombie=1,graine=3,age='young',muscle=.35,poids=.25,peau='middleage_caucasian_male/textures/*.png',tenue='male_casualsuit04',pieds='shoes02',cheveux='short04',taille=1.79,cibles=mort,doigts=Gf(18,26),teinteT=(.75,.8,.7)),
 z_ouvrier=dict(zombie=1,graine=11,muscle=.7,poids=.72,peau='middleage_african_male/textures/*.png',tenue='male_worksuit01',pieds='shoes04',cheveux='short01',taille=1.84,cibles=mort,doigts=Gf(26,34),teinteT=(.62,.58,.52)),
 z_notable=dict(zombie=1,graine=23,age='old',muscle=.3,poids=.4,peau='old_caucasian_male/textures/*.png',tenue='male_elegantsuit01',pieds='shoes03',cheveux='short03',barbe='Moustache',taille=1.75,cibles=mort,doigts=Gf(16,30),teinteT=(1.5,1.45,1.35),teinteC=(1.9,2.0,2.1)),
 z_femme=dict(zombie=1,graine=37,sexe='female',muscle=.35,poids=.3,peau='young_caucasian_female/textures/young_lightskinned_female_diffuse.png',tenue='female_casualsuit01',pieds='shoes05',cheveux='long01',taille=1.68,cibles=mort,doigts=Gf(14,24),teinteT=(1.1,.7,.6)),
 z_dame=dict(zombie=1,graine=51,sexe='female',age='old',muscle=.4,poids=.55,peau='middleage_caucasian_female/textures/*.png',tenue='female_elegantsuit01',pieds='shoes03',cheveux='bob02',taille=1.66,cibles=mort,doigts=Gf(20,26),teinteT=(1.3,1.1,1.2)),
 z_agent=dict(zombie=1,graine=67,muscle=.6,poids=.5,peau='young_caucasian_male/textures/young_lightskinned_male_diffuse.png',tenue='male_casualsuit01',pieds='shoes03',cheveux='short02',taille=1.83,cibles=mort,doigts=Gf(22,30),teinteT=(.62,.72,.95)))
Q['heros0']={**Q['heros'],'propre':1} # même corps avant l'accident : seule la couleur sert
import bpy
for n in sys.argv[1:] or Q: faire(n,**Q[n])

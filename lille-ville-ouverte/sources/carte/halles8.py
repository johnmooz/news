# Les halles de Wazemmes, absentes du tri automatique, sont remises à leur place exacte (emprise BD TOPO)
import json,gzip,struct,numpy as np,cv2
P=[[-1035,-1137],[-1021,-1171],[-968,-1149],[-983,-1115]]
b=gzip.decompress(open('data/ville8.bin','rb').read());n=struct.unpack('<I',b[:4])[0];D=json.loads(b[4:4+n]);B=bytearray(b[4+n:])
print([len(q) for q in D['bats'][:40]],next(q for q in D['bats'] if not q[6]))
D['bats']=[q for q in D['bats'] if q[5]!=P];D['bats'].append([3,8.6,0,.3,'1111',P,0,'6f7f88'])
o,W,H=D['grille'];x0,y0=D['ext'][:2];T=np.frombuffer(bytes(B[o:o+W*H]),np.uint8).reshape(H,W).copy();cv2.fillPoly(T,[np.array([[x-x0,y-y0] for x,y in P],np.int32)],5);B[o:o+W*H]=T.tobytes()
h=json.dumps(D,separators=(',',':'),ensure_ascii=False).encode();h+=b' '*((-len(h))%4);open('data/ville8.bin','wb').write(gzip.compress(struct.pack('<I',len(h))+h+bytes(B),9))
# la place de la Nouvelle Aventure est dallée : les triangles d'herbe autour des halles passent en dallage
C=D['C'];cx,cy,R=-1003,-1165,88
def lit(e):
    a,nu,ni,s=e;u=np.frombuffer(bytes(B[a:a+nu*4]),'<u2').reshape(-1,2);return u,np.frombuffer(bytes(B[a+nu*4:a+nu*4+ni*s]),'<u%d'%s)
def ecrit(u,t):
    q,inv=np.unique(u[t].reshape(-1,2),axis=0,return_inverse=True);inv=inv.reshape(-1).astype('<u2' if len(q)<65536 else '<u4')
    while len(B)%4:B.append(0)
    e=[len(B),len(q),len(inv),inv.itemsize];B.extend(q.astype('<u2').tobytes()+inv.tobytes())
    while len(B)%4:B.append(0)
    return e
n9=0
for nom,k in[(a,b) for a in('herbe','cour') for b in list(D['couches'][a])]:
    i,j=map(int,k.split(','));ox,oy=x0+i*C,y0+j*C
    if abs(ox+C/2-cx)>C/2+R or abs(oy+C/2-cy)>C/2+R:continue
    u,t=lit(D['couches'][nom][k]);t=t.reshape(-1,3);m=(u[t].astype(float)/100+[ox,oy]).mean(1);d=np.hypot(m[:,0]-cx,m[:,1]-cy)<R
    if not d.any():continue
    n9+=int(d.sum());w=D['couches']['dalle'].get(k)
    if w:
        u2,t2=lit(w);U=np.concatenate([u2,u]);T2=np.concatenate([t2.reshape(-1,3).astype(int),t[d].astype(int)+len(u2)])
    else:U,T2=u,t[d].astype(int)
    D['couches']['dalle'][k]=ecrit(U,T2)
    if d.all():del D['couches'][nom][k]
    else:D['couches'][nom][k]=ecrit(u,t[~d].astype(int))
T=np.frombuffer(bytes(B[o:o+W*H]),np.uint8).reshape(H,W).copy();yy,xx=np.mgrid[int(cy-y0-R):int(cy-y0+R),int(cx-x0-R):int(cx-x0+R)];z=T[yy,xx];z[((z==3)|(z==11))&(np.hypot(xx-(cx-x0),yy-(cy-y0))<R)]=4;T[yy,xx]=z;B[o:o+W*H]=T.tobytes();print('triangles passés en dallage',n9)
h=json.dumps(D,separators=(',',':'),ensure_ascii=False).encode();h+=b' '*((-len(h))%4);open('data/ville8.bin','wb').write(gzip.compress(struct.pack('<I',len(h))+h+bytes(B),9))

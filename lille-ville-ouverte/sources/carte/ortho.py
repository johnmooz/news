# Couleur réelle des toits : orthophoto IGN (BD ORTHO, Licence Ouverte 2.0) -> teinte de chaque bâtiment dans ville.bin
import subprocess,os,gzip,struct,json,numpy as np,cv2
X,Y=704494,7059999;R='data/ign8/ortho';os.makedirs(R,exist_ok=True)
b=open('data/ville8.bin','rb').read();b=gzip.decompress(b);n=struct.unpack('<I',b[:4])[0];D=json.loads(b[4:4+n]);x0,y0,x1,y1=D['ext'];P=.5;T=880
W=int((x1-x0)/P);H=int((y1-y0)/P);O=np.zeros((H,W,3),np.uint8)
for i in range(x0,x1,T):
  for j in range(y0,y1,T):
    w,h=min(T,x1-i),min(T,y1-j);f=f'{R}/{i}_{j}.jpg'
    if not os.path.exists(f):subprocess.run(['curl','-sS','--fail','-m','120','--retry','3','-o',f,f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=normal&CRS=EPSG:2154&BBOX={X+i},{Y+j},{X+i+w},{Y+j+h}&WIDTH={int(w/P)}&HEIGHT={int(h/P)}&FORMAT=image/jpeg'],check=True)
    im=cv2.imread(f);a=int((i-x0)/P);c=int((y1-j-h)/P);O[c:c+im.shape[0],a:a+im.shape[1]]=im
cv2.imwrite('/tmp/ortho.jpg',cv2.resize(O,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA))
k=np.ones((3,3),np.uint8);t=0
for q in D['bats']:
  p=np.array(q[5],float);p=np.stack([(p[:,0]-x0)/P,(y1-p[:,1])/P],1);a,c=np.floor(p.min(0)).astype(int)-1;e,f=np.ceil(p.max(0)).astype(int)+2
  a,c=max(a,0),max(c,0);S=O[c:f,a:e]
  if S.size==0:continue
  M=np.zeros(S.shape[:2],np.uint8);cv2.fillPoly(M,[np.round((p-[a,c])*8).astype(np.int32)],255,shift=3);m=cv2.erode(M,k)
  if (m>0).sum()<12:m=M
  v=S[m>0].astype(float)
  if len(v)<4:continue
  l=v.mean(1);v=v[l>=np.percentile(l,40)];r=np.median(v,0)[::-1].astype(int);del q[7:];q.append('%02x%02x%02x'%tuple(r));t+=1
print(t,'toits teintés');h=json.dumps(D,separators=(',',':'),ensure_ascii=False).encode();h+=b' '*((-len(h)-4)%8)
assert (n+4)%8==0 or True
open('data/ville8.bin','wb').write(gzip.compress(struct.pack('<I',len(h))+h+b[4+n:],9))

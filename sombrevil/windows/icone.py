# Fabrique ressources_windows_amd64.syso (icône + manifeste) pour que l'exécutable ait son icône.
import struct
ico=open('icone.ico','rb').read();n=struct.unpack('<H',ico[4:6])[0];im=[];grp=struct.pack('<HHH',0,1,n)
for i in range(n):
    e=ico[6+16*i:22+16*i];size,off=struct.unpack('<II',e[8:]);im.append(ico[off:off+size]);grp+=e[:12]+struct.pack('<H',i+1)
res={3:{i+1:d for i,d in enumerate(im)},14:{1:grp},24:{1:open('app.manifest','rb').read()}}
leaves=[(t,i) for t in sorted(res) for i in sorted(res[t])]
root=16+8*len(res);l2=sum(16+8*len(res[t]) for t in res);l3=24*len(leaves);ent=root+l2+l3;data=ent+16*len(leaves)
b=struct.pack('<IIHHHH',0,0,0,0,0,len(res));o=root
for t in sorted(res): b+=struct.pack('<II',t,o|0x80000000);o+=16+8*len(res[t])
o=root+l2
for t in sorted(res):
    b+=struct.pack('<IIHHHH',0,0,0,0,0,len(res[t]))
    for i in sorted(res[t]): b+=struct.pack('<II',i,o|0x80000000);o+=24
for k in range(len(leaves)): b+=struct.pack('<IIHHHHII',0,0,0,0,0,1,1033,ent+16*k)
blob=b'';rel=b''
for k,(t,i) in enumerate(leaves):
    d=res[t][i];b+=struct.pack('<IIII',data+len(blob),len(d),0,0);rel+=struct.pack('<IIH',ent+16*k,0,3);blob+=d+b'\0'*(-len(d)%8)
b+=blob;raw=60
h=struct.pack('<HHIIIHH',0x8664,1,0,raw+len(b)+len(rel),1,0,0)
s=b'.rsrc\0\0\0'+struct.pack('<IIIIIIHHI',0,0,len(b),raw,raw+len(b),0,len(leaves),0,0x40000040)
sym=b'.rsrc\0\0\0'+struct.pack('<IhHBB',0,1,0,3,0)
open('ressources_windows_amd64.syso','wb').write(h+s+b+rel+sym+struct.pack('<I',4))

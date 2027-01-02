"""Garde de Brèche (johnmooz/fps) les seules armes du jeu. python3 armes_extrait.py <dossier modeles de Brèche>"""
import json,sys,os
S=sys.argv[1] if len(sys.argv)>1 else '/home/claude/johnmooz/fps/jeu/modeles';D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../jeu/modeles/')
a=json.load(open(S+'/armes.json'));b=open(S+'/armes.bin','rb').read();o=bytearray();r={}
def c(d,n):
    k=len(o);o.extend(b[d:d+n]);o.extend(b'\0'*(-len(o)%4));return k
for n in('pistolet','pompe','cartouche','douille'):
    r[n]=dict(pt=a[n]['pt'],g={k:[[m,v,f,c(p,v*12),c(q,v*4),c(u,v*8),c(e,v*4),c(i,f*2)] for m,v,f,p,q,u,e,i in l] for k,l in a[n]['g'].items() if l})
open(D+'armes.bin','wb').write(o);json.dump(r,open(D+'armes.json','w'),separators=(',',':'));print(len(o)//1024,'Ko')

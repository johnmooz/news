#!/usr/bin/env python3
"""Fabrique palet/jeu/index.html à partir de palet.html (à la racine du dépôt) : bibliothèques et polices locales, icônes, manifeste.
Usage : python3 palet/sources/preparer-jeu.py   (depuis la racine du dépôt news)"""
import os,sys
ICI=os.path.dirname(os.path.abspath(__file__));RAC=os.path.normpath(os.path.join(ICI,'..','..'))
s=open(os.path.join(RAC,'palet.html'),encoding='utf-8').read()
def R(a,b):
    global s
    assert a in s,a;s=s.replace(a,b)
R('<script src="quitter-vr.js"></script>','<script src="../../quitter-vr.js"></script>')
R('<script src="scores.js"></script>','<script src="../../scores.js"></script>')
R('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>','<script src="lib/three.min.js"></script>\n<script src="lib/peerjs.min.js"></script>')
import re
s,n=re.subn(r'(<script src="https://cdn\.jsdelivr\.net/npm/three@0\.128\.0/examples/js/[^"]+"></script>)+','<script src="lib/postfx.js"></script>',s);assert n==1,n
R('<link rel="preconnect" href="https://fonts.googleapis.com">\n','')
R('<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">',
 '<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#1c1640"><link rel="icon" href="img/icone-192.png"><link rel="apple-touch-icon" href="img/icone-180.png"><meta name="apple-mobile-web-app-capable" content="yes">\n'
 '<style>@font-face{font-family:"Baloo 2";src:url(lib/baloo-600.woff2) format("woff2");font-weight:600;font-display:swap}@font-face{font-family:"Baloo 2";src:url(lib/baloo-800.woff2) format("woff2");font-weight:800;font-display:swap}'
 '@font-face{font-family:Nunito;src:url(lib/nunito-400.woff2) format("woff2");font-weight:400;font-display:swap}@font-face{font-family:Nunito;src:url(lib/nunito-700.woff2) format("woff2");font-weight:700;font-display:swap}@font-face{font-family:Nunito;src:url(lib/nunito-800.woff2) format("woff2");font-weight:800;font-display:swap}</style>')
open(os.path.join(ICI,'..','jeu','index.html'),'w',encoding='utf-8').write(s)
print('palet/jeu/index.html prêt')

#!/usr/bin/env python3
"""Fabrique train-fantome/jeu/index.html à partir de train-fantome.html (racine du dépôt) : three.js et PeerJS en local, icônes, manifeste, jeu hors connexion.
Usage : python3 train-fantome/sources/preparer-jeu.py   (depuis la racine du dépôt news)"""
import os
ICI=os.path.dirname(os.path.abspath(__file__));RAC=os.path.normpath(os.path.join(ICI,'..','..'))
s=open(os.path.join(RAC,'train-fantome.html'),encoding='utf-8').read()
def R(a,b):
    global s
    assert a in s,a;s=s.replace(a,b)
R('<script src="quitter-vr.js"></script>','<script src="../../quitter-vr.js"></script>')
R('"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"','"three":"./lib/three.module.min.js"')
R("sc.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'","sc.src='lib/peerjs.min.js'")
R('<title>Train Fantôme VR</title>','<title>Train Fantôme VR</title>\n<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#1a0610"><link rel="icon" href="img/icone-192.png"><link rel="apple-touch-icon" href="img/icone-180.png"><meta name="apple-mobile-web-app-capable" content="yes">\n'
  "<script>if('serviceWorker' in navigator&&location.protocol==='https:'&&!/[?&]app=/.test(location.search))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));</script>")
open(os.path.join(ICI,'..','jeu','index.html'),'w',encoding='utf-8').write(s)
print('train-fantome/jeu/index.html prêt')

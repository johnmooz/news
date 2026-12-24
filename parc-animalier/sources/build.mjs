import fs from'fs';const L=fs.readdirSync('src').filter(f=>/^\d.*js$/.test(f)).sort();
fs.writeFileSync('app/jeu.js',"import * as THREE from './three.module.js';\nimport { RoundedBoxGeometry } from './RoundedBoxGeometry.js';\n"+L.map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n'));
fs.copyFileSync('src/page.html','app/index.html');fs.copyFileSync('src/style.css','app/style.css');fs.copyFileSync('node_modules/three/build/three.module.min.js','app/three.module.js');
fs.writeFileSync('app/RoundedBoxGeometry.js',fs.readFileSync('node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js','utf8').replace(/from 'three'/,"from './three.module.js'"));
for(const[a,b]of[['baloo-2/files/baloo-2-latin-600-normal','b6'],['baloo-2/files/baloo-2-latin-800-normal','b8'],['nunito/files/nunito-latin-500-normal','n5'],['nunito/files/nunito-latin-700-normal','n7']])fs.copyFileSync('node_modules/@fontsource/'+a+'.woff2','app/polices/'+b+'.woff2');
import{buildSync}from'esbuild';fs.rmSync('exe/jeu',{recursive:true,force:true});fs.mkdirSync('exe/jeu/polices',{recursive:true});
buildSync({entryPoints:['app/jeu.js'],bundle:true,format:'iife',minifySyntax:false,charset:'utf8',outfile:'exe/jeu/jeu.js'});
fs.writeFileSync('exe/jeu/index.html',fs.readFileSync('app/index.html','utf8').replace('<script type="module" src="jeu.js">','<script src="jeu.js">').replace('<meta name="viewport"',`<meta http-equiv="Content-Security-Policy" content="default-src 'self' data: blob: file:; style-src 'self' 'unsafe-inline' file:; script-src 'self' file:"><meta name="viewport"`));
fs.copyFileSync('app/style.css','exe/jeu/style.css');for(const f of fs.readdirSync('app/polices'))fs.copyFileSync('app/polices/'+f,'exe/jeu/polices/'+f);

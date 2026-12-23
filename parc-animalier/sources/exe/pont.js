const { contextBridge, ipcRenderer: i } = require('electron');
contextBridge.exposeInMainWorld('zoo', { lire: k => i.invoke('lire', k), ecrire: (k, v) => i.invoke('ecrire', k, v), effacer: k => i.invoke('effacer', k), liste: () => i.invoke('liste'), ecran: (p, w, h) => i.send('ecran', p, w, h), quitter: () => i.send('quitter') });

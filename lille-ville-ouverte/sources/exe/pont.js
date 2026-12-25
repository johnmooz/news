const { contextBridge, ipcRenderer: i } = require('electron');
contextBridge.exposeInMainWorld('lvo', { lire: k => i.invoke('lire', k), ecrire: (k, v) => i.invoke('ecrire', k, v), effacer: k => i.invoke('effacer', k), ecran: p => i.send('ecran', p, 1280, 760), quitter: () => i.send('quitter') });

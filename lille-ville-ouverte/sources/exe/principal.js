const { app, BrowserWindow, ipcMain, screen, Menu, protocol, net } = require('electron');
const fs = require('fs'), path = require('path');
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('js-flags', '--max-old-space-size=4096');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
// le jeu lit sa carte (ville.bin) dans son propre dossier
protocol.registerSchemesAsPrivileged([{ scheme: 'jeu', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
let win;
// Documents d'abord ; si Windows le protège (accès contrôlé aux dossiers, OneDrive), dossier du jeu dans AppData.
let base = null;
const dossier = () => { if (base) return base; for (const p of [() => path.join(app.getPath('documents'), 'Lille Ville Ouverte'), () => path.join(app.getPath('userData'), 'Sauvegardes')]) { try { const d = p(); fs.mkdirSync(d, { recursive: true }); const t = path.join(d, '.essai'); fs.writeFileSync(t, 'ok'); fs.unlinkSync(t); return base = d; } catch (e) {} } return base = app.getPath('userData'); };
const fichier = k => { if (!/^[\w-]+$/.test(k)) throw new Error('nom invalide'); return path.join(dossier(), k + '.json'); };
const lire = k => { for (const f of [fichier(k), fichier(k) + '.bak']) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) {} } return null; };
ipcMain.handle('lire', (_, k) => lire(k));
ipcMain.handle('ecrire', (_, k, v) => { // écriture sûre : fichier temporaire puis remplacement, avec copie de secours
  try { const f = fichier(k); fs.writeFileSync(f + '.tmp', JSON.stringify(v)); try { if (fs.existsSync(f)) fs.copyFileSync(f, f + '.bak'); fs.renameSync(f + '.tmp', f); } catch (e) { fs.writeFileSync(f, JSON.stringify(v)); } return true; } catch (e) { console.error(e); return false; } });
ipcMain.handle('effacer', (_, k) => { for (const x of ['', '.bak']) try { fs.unlinkSync(fichier(k) + x); } catch (e) {} });
function ecran(plein, w, h) {
  if (!win) return; const d = screen.getDisplayMatching(win.getBounds()), s = d.scaleFactor || 1;
  if (plein) { win.setFullScreen(true); return; }
  const poser = () => { const a = d.workArea; win.setContentSize(Math.min(Math.round(w / s), a.width), Math.min(Math.round(h / s), a.height - 32)); win.center(); };
  if (win.isFullScreen()) { win.once('leave-full-screen', () => setTimeout(poser, 60)); win.setFullScreen(false); } else { if (win.isMaximized()) win.unmaximize(); poser(); }
}
ipcMain.on('ecran', (_, p, w, h) => ecran(p, w, h));
ipcMain.on('quitter', () => app.quit());
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  protocol.handle('jeu', r => { const f = path.normalize(path.join(__dirname, 'jeu', decodeURIComponent(new URL(r.url).pathname))); if (!f.startsWith(path.join(__dirname, 'jeu'))) return new Response('', { status: 403 }); return net.fetch(require('url').pathToFileURL(f).toString()); });
  Menu.setApplicationMenu(null); const o = lire('options') || {};
  win = new BrowserWindow({ width: 1280, height: 760, minWidth: 960, minHeight: 600, backgroundColor: '#0d1216', title: 'Lille Ville Ouverte', icon: path.join(__dirname, 'icone.ico'), fullscreen: o.plein !== 0, show: false,
    webPreferences: { preload: path.join(__dirname, 'pont.js'), contextIsolation: true, nodeIntegration: false, backgroundThrottling: false } });
  win.once('ready-to-show', () => win.show()); win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.loadURL('jeu://local/index.html');
});
app.on('window-all-closed', () => app.quit());

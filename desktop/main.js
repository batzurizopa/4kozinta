// 4koZinta mahaigainerako: weba bera, Electron barruan, internetik gabe.
const { app, BrowserWindow, protocol, net, session, shell, Menu } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

// app://4kozinta/… jatorri seguru eta egonkorra: IndexedDB, mikrofonoa eta fetch ondo dabiltza
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }
]);

const WEB = path.join(__dirname, 'web');
// Chromium-en osagaien eguneratzaileak ez du sarera jotzen
app.commandLine.appendSwitch('disable-component-update');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400, height: 900, minWidth: 980, minHeight: 680,
    backgroundColor: '#f4ecdc', title: '4koZinta', autoHideMenuBar: true,
    icon: path.join(__dirname, 'web', 'icon-512.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, webviewTag: false, spellcheck: false, backgroundThrottling: false }
  });
  // kanpoko estekak (lizentzia, GitHub) nabigatzailean
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://')) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
  win.webContents.on('will-attach-webview', e => e.preventDefault());
  win.loadURL('app://4kozinta/index.html');
}

app.whenReady().then(() => {
  protocol.handle('app', (req) => {
    const u = new URL(req.url);
    let p = decodeURIComponent(u.pathname);
    if (p === '/' || !p) p = '/index.html';
    const file = path.normalize(path.join(WEB, p));
    if (!file.startsWith(WEB + path.sep)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  // mikrofonoa eta audio-irteerak; beste baimenik ez
  const ok = new Set(['media', 'speaker-selection', 'fullscreen', 'clipboard-sanitized-write']);
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(ok.has(perm)));
  session.defaultSession.setPermissionCheckHandler((wc, perm) => ok.has(perm));
  // sarerik ez: app:// eta devtools ez beste edozein eskaera bertan behera
  session.defaultSession.webRequest.onBeforeRequest((d, cb) => cb({ cancel: !/^(app|file|devtools|blob|data):/.test(d.url) || (d.url.startsWith('file:') && !decodeURIComponent(d.url).includes('/web/') && !decodeURIComponent(d.url).includes('\\web\\')) }));
  Menu.setApplicationMenu(null);
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

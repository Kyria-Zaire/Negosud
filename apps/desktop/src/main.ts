/**
 * STIVE Desktop - Electron (back-office local)
 * Dev : charge http://localhost:3002
 * Prod : charge le build statique (file://) ou, si disponible, le serveur standalone.
 */
import { app, BrowserWindow } from 'electron';
import * as path from 'path';

const isDev = process.env.NODE_ENV !== 'production';
// Prod : build statique dans out/backoffice ; pour standalone, lancer le serveur Next puis utiliser son URL
const BACKOFFICE_URL = isDev ? 'http://localhost:3002' : `file://${path.join(__dirname, '../out/backoffice/index.html')}`;

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: { nodeIntegration: false, contextIsolation: true },
  });
  win.loadURL(BACKOFFICE_URL);
  if (isDev) win.webContents.openDevTools();
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());

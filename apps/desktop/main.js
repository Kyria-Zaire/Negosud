const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

const BACKOFFICE_URL = process.env.BACKOFFICE_URL || 'http://localhost:3002';

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    });

  mainWindow.loadURL(BACKOFFICE_URL);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  const menuTemplate = [
    {
      label: 'Fichier',
      submenu: [
        { role: 'reload', label: 'Actualiser' },
        { role: 'quit', label: 'Quitter' },
      ],
    },
    {
      label: 'Stock',
      submenu: [
        { label: 'Catalogue / Articles', click: () => mainWindow?.loadURL(`${BACKOFFICE_URL}/articles`) },
        { label: 'Inventaire', click: () => mainWindow?.loadURL(`${BACKOFFICE_URL}/inventaire`) },
      ],
    },
    {
      label: 'Commandes',
      submenu: [
        { label: 'Commandes fournisseurs', click: () => mainWindow?.loadURL(`${BACKOFFICE_URL}/commandes-fournisseurs`) },
      ],
    },
    {
      label: 'Inventaire',
      submenu: [
        { label: 'Mouvements & régularisation', click: () => mainWindow?.loadURL(`${BACKOFFICE_URL}/inventaire`) },
      ],
    },
    {
      label: 'Aide',
      submenu: [
        { label: 'Tableau de bord', click: () => mainWindow?.loadURL(BACKOFFICE_URL) },
        { type: 'separator' },
        { role: 'toggleDevTools', label: 'Outils de développement' },
      ],
    },
  ];

  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (mainWindow === null) createWindow();
});

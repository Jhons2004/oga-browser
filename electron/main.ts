import { app, BrowserWindow, Menu, ipcMain } from 'electron';
import path from 'path';
import HistoryHandler from './ipc/HistoryHandler';
import BookmarkHandler from './ipc/BookmarkHandler';
import SessionHandler from './ipc/SessionHandler';
import WebViewHandler from './ipc/WebViewHandler';
import { DatabaseManager } from './database/DatabaseManager';

// Deshabilitar aceleración de hardware para evitar errores GPU
app.disableHardwareAcceleration();

// Detectar si estamos en modo desarrollo
const isDev = !app.isPackaged;

let mainWindow: BrowserWindow | null = null;
const db = DatabaseManager.getInstance();

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webviewTag: true, // Habilitar webview tag
    },
    icon: path.join(__dirname, '../public/oga-icon.png'),
  });

  const startUrl = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, '../build/index.html')}`;

  mainWindow.loadURL(startUrl);

  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Registrar IPC handlers
  HistoryHandler.register();
  BookmarkHandler.register();
  SessionHandler.register();
  WebViewHandler.register();
};

app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
  db.close();
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC Handlers
ipcMain.handle('app:version', () => app.getVersion());

const menu = Menu.buildFromTemplate([
  {
    label: 'OGA Browser',
    submenu: [
      { role: 'quit' },
    ],
  },
  {
    label: 'Editar',
    submenu: [
      { role: 'undo' },
      { role: 'redo' },
      { type: 'separator' },
      { role: 'cut' },
      { role: 'copy' },
      { role: 'paste' },
    ],
  },
  {
    label: 'Ver',
    submenu: [
      { role: 'reload' },
      { role: 'forceReload' },
      { role: 'toggleDevTools' },
    ],
  },
]);

Menu.setApplicationMenu(menu);

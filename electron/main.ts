import { app, BrowserWindow, Menu, ipcMain, session, dialog, shell } from 'electron';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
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
const downloadItems = new Map<string, Electron.DownloadItem>();
const extensionStorePath = path.join(app.getPath('userData'), 'extensions.json');
let adBlockEnabled = true;

interface ExtensionRecord {
  path: string;
  id: string;
}

const readExtensionStore = (): ExtensionRecord[] => {
  try {
    if (!fs.existsSync(extensionStorePath)) {
      return [];
    }
    const raw = fs.readFileSync(extensionStorePath, 'utf-8');
    return JSON.parse(raw);
  } catch (error) {
    console.error('Error reading extension store:', error);
    return [];
  }
};

const writeExtensionStore = (extensions: ExtensionRecord[]) => {
  try {
    fs.writeFileSync(extensionStorePath, JSON.stringify(extensions, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing extension store:', error);
  }
};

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
ipcMain.handle('cache:clear', async () => {
  const targetSession = session.defaultSession;
  await targetSession.clearCache();
  await targetSession.clearStorageData({
    storages: [
      'appcache',
      'cookies',
      'filesystem',
      'indexdb',
      'localstorage',
      'shadercache',
      'serviceworkers',
      'cachestorage',
    ],
    quotas: ['temporary', 'persistent', 'syncable'],
  });
  await targetSession.clearAuthCache();
  await targetSession.clearHostResolverCache();
  await targetSession.flushStorageData();
  return { success: true };
});
ipcMain.handle('privacy:getStatus', () => ({ adBlockEnabled }));
ipcMain.handle('privacy:setAdBlockEnabled', async (_event, enabled: boolean) => {
  adBlockEnabled = Boolean(enabled);
  if (mainWindow) {
    mainWindow.webContents.send('privacy:status', { adBlockEnabled });
  }
  return { success: true };
});

ipcMain.handle('download:pause', (_event, downloadId: string) => {
  const item = downloadItems.get(downloadId);
  if (item && !item.isPaused()) {
    item.pause();
  }
  return { success: true };
});

ipcMain.handle('download:resume', (_event, downloadId: string) => {
  const item = downloadItems.get(downloadId);
  if (item && item.isPaused()) {
    item.resume();
  }
  return { success: true };
});

ipcMain.handle('download:cancel', (_event, downloadId: string) => {
  const item = downloadItems.get(downloadId);
  if (item) {
    item.cancel();
  }
  return { success: true };
});

ipcMain.handle('download:open', async (_event, downloadId: string) => {
  const item = downloadItems.get(downloadId);
  if (item) {
    const filePath = item.getSavePath();
    if (filePath) {
      await shell.openPath(filePath);
    }
  }
  return { success: true };
});

ipcMain.handle('download:showInFolder', async (_event, downloadId: string) => {
  const item = downloadItems.get(downloadId);
  if (item) {
    const filePath = item.getSavePath();
    if (filePath) {
      shell.showItemInFolder(filePath);
    }
  }
  return { success: true };
});

ipcMain.handle('extensions:list', async () => {
  return readExtensionStore().map((record) => record.path);
});

ipcMain.handle('extensions:load', async () => {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory'],
    title: 'Cargar extensión',
  });
  if (result.canceled || result.filePaths.length === 0) {
    return { success: false };
  }
  const extensionPath = result.filePaths[0];
  const extension = await session.defaultSession.loadExtension(extensionPath, { allowFileAccess: true });
  const current = readExtensionStore();
  if (!current.some((record) => record.path === extensionPath)) {
    current.push({ path: extensionPath, id: extension.id });
    writeExtensionStore(current);
  }
  if (mainWindow) {
    mainWindow.webContents.send('extensions:updated', current.map((record) => record.path));
  }
  return { success: true, path: extensionPath };
});

ipcMain.handle('extensions:remove', async (_event, extensionPath: string) => {
  const current = readExtensionStore();
  const record = current.find((item) => item.path === extensionPath);
  if (record) {
    session.defaultSession.removeExtension(record.id);
  }
  const updated = current.filter((item) => item.path !== extensionPath);
  writeExtensionStore(updated);
  if (mainWindow) {
    mainWindow.webContents.send('extensions:updated', updated.map((item) => item.path));
  }
  return { success: true };
});

ipcMain.handle('sync:export', async (_event, passphrase: string) => {
  const result = await dialog.showSaveDialog({
    title: 'Exportar sincronización cifrada',
    defaultPath: 'oga-browser-sync.enc',
    filters: [{ name: 'Encrypted Backup', extensions: ['enc'] }],
  });
  if (result.canceled || !result.filePath) {
    return { success: false };
  }

  const snapshot = db.getSnapshot();
  const payload = Buffer.from(JSON.stringify(snapshot), 'utf-8');
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.scryptSync(passphrase, salt, 32);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(payload), cipher.final()]);
  const tag = cipher.getAuthTag();
  const bundle = Buffer.concat([salt, iv, tag, encrypted]);
  fs.writeFileSync(result.filePath, bundle);
  return { success: true };
});

ipcMain.handle('sync:import', async (_event, passphrase: string) => {
  const result = await dialog.showOpenDialog({
    title: 'Importar sincronización cifrada',
    properties: ['openFile'],
    filters: [{ name: 'Encrypted Backup', extensions: ['enc'] }],
  });
  if (result.canceled || result.filePaths.length === 0) {
    return { success: false };
  }
  const filePath = result.filePaths[0];
  const data = fs.readFileSync(filePath);
  const salt = data.subarray(0, 16);
  const iv = data.subarray(16, 28);
  const tag = data.subarray(28, 44);
  const encrypted = data.subarray(44);
  const key = crypto.scryptSync(passphrase, salt, 32);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
  const snapshot = JSON.parse(decrypted.toString('utf-8'));
  db.loadSnapshot(snapshot);
  return { success: true };
});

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

const adBlockList = [
  'doubleclick.net',
  'googlesyndication.com',
  'adsystem.com',
  'adsystem.google.com',
  'adservice.google.com',
  'facebook.net',
  'pixel.facebook.com',
  'analytics.google.com',
  'googletagmanager.com',
  'taboola.com',
  'outbrain.com',
];

const shouldBlockRequest = (url: string) => {
  try {
    const hostname = new URL(url).hostname;
    return adBlockList.some((blocked) => hostname.includes(blocked));
  } catch (error) {
    return false;
  }
};

app.whenReady().then(async () => {
  session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
    if (!adBlockEnabled) {
      callback({ cancel: false });
      return;
    }
    const shouldBlock = shouldBlockRequest(details.url);
    callback({ cancel: shouldBlock });
  });

  session.defaultSession.on('will-download', (event, item) => {
    if (!mainWindow) return;
    const downloadId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    downloadItems.set(downloadId, item);
    const sendUpdate = () => {
      mainWindow?.webContents.send('download:updated', {
        id: downloadId,
        filename: item.getFilename(),
        url: item.getURL(),
        totalBytes: item.getTotalBytes(),
        receivedBytes: item.getReceivedBytes(),
        state: item.getState(),
        savePath: item.getSavePath(),
        isPaused: item.isPaused(),
      });
    };
    sendUpdate();
    item.on('updated', sendUpdate);
    item.once('done', () => {
      sendUpdate();
    });
  });

  const storedExtensions = readExtensionStore();
  const refreshed: ExtensionRecord[] = [];
  for (const record of storedExtensions) {
    try {
      const extension = await session.defaultSession.loadExtension(record.path, { allowFileAccess: true });
      refreshed.push({ path: record.path, id: extension.id });
    } catch (error) {
      console.error('Failed to load extension:', record.path, error);
    }
  }
  if (refreshed.length > 0) {
    writeExtensionStore(refreshed);
  }
});

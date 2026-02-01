"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
const HistoryHandler_1 = __importDefault(require("./ipc/HistoryHandler"));
const BookmarkHandler_1 = __importDefault(require("./ipc/BookmarkHandler"));
const SessionHandler_1 = __importDefault(require("./ipc/SessionHandler"));
const WebViewHandler_1 = __importDefault(require("./ipc/WebViewHandler"));
const DatabaseManager_1 = require("./database/DatabaseManager");
// Detectar si estamos en modo desarrollo
const isDev = !electron_1.app.isPackaged;
let mainWindow = null;
const db = DatabaseManager_1.DatabaseManager.getInstance();
const createWindow = () => {
    mainWindow = new electron_1.BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path_1.default.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
            webviewTag: true, // Habilitar webview tag
        },
        icon: path_1.default.join(__dirname, '../public/oga-icon.png'),
    });
    const startUrl = isDev
        ? 'http://localhost:3000'
        : `file://${path_1.default.join(__dirname, '../build/index.html')}`;
    mainWindow.loadURL(startUrl);
    if (isDev) {
        mainWindow.webContents.openDevTools();
    }
    mainWindow.on('closed', () => {
        mainWindow = null;
    });
    // Registrar IPC handlers
    HistoryHandler_1.default.register();
    BookmarkHandler_1.default.register();
    SessionHandler_1.default.register();
    WebViewHandler_1.default.register();
};
electron_1.app.on('ready', createWindow);
electron_1.app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        electron_1.app.quit();
    }
    db.close();
});
electron_1.app.on('activate', () => {
    if (mainWindow === null) {
        createWindow();
    }
});
// IPC Handlers
electron_1.ipcMain.handle('app:version', () => electron_1.app.getVersion());
const menu = electron_1.Menu.buildFromTemplate([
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
electron_1.Menu.setApplicationMenu(menu);

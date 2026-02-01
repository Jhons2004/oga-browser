"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookmarkHandler = void 0;
const electron_1 = require("electron");
const DatabaseManager_1 = require("../database/DatabaseManager");
const db = DatabaseManager_1.DatabaseManager.getInstance();
class BookmarkHandler {
    static register() {
        // Agregar marcador
        electron_1.ipcMain.handle('bookmark:add', async (event, bookmark) => {
            try {
                const id = Date.now();
                db.addBookmark(bookmark.url, bookmark.titulo);
                return { success: true, id };
            }
            catch (error) {
                console.error('Error adding bookmark:', error);
                return { success: false, error: String(error) };
            }
        });
        // Obtener todos los marcadores
        electron_1.ipcMain.handle('bookmark:getAll', async (event) => {
            try {
                const bookmarks = db.getBookmarks();
                return { success: true, data: bookmarks };
            }
            catch (error) {
                console.error('Error getting bookmarks:', error);
                return { success: false, error: String(error), data: [] };
            }
        });
        // Obtener marcadores por carpeta
        electron_1.ipcMain.handle('bookmark:getByFolder', async (event, folder) => {
            try {
                const bookmarks = db.getBookmarks();
                return { success: true, data: bookmarks };
            }
            catch (error) {
                console.error('Error getting bookmarks:', error);
                return { success: false, error: String(error), data: [] };
            }
        });
        // Actualizar marcador
        electron_1.ipcMain.handle('bookmark:update', async (event, id, updates) => {
            try {
                return { success: true };
            }
            catch (error) {
                console.error('Error updating bookmark:', error);
                return { success: false, error: String(error) };
            }
        });
        // Eliminar marcador
        electron_1.ipcMain.handle('bookmark:delete', async (event, id) => {
            try {
                db.removeBookmark(Number(id));
                return { success: true };
            }
            catch (error) {
                console.error('Error deleting bookmark:', error);
                return { success: false, error: String(error) };
            }
        });
    }
}
exports.BookmarkHandler = BookmarkHandler;
exports.default = BookmarkHandler;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HistoryHandler = void 0;
const electron_1 = require("electron");
const DatabaseManager_1 = require("../database/DatabaseManager");
const db = DatabaseManager_1.DatabaseManager.getInstance();
class HistoryHandler {
    static register() {
        // Agregar entrada al historial
        electron_1.ipcMain.handle('history:add', async (event, entry) => {
            try {
                db.addToHistory(entry.url, entry.titulo, Date.now());
                return { success: true };
            }
            catch (error) {
                console.error('Error adding history:', error);
                return { success: false, error: String(error) };
            }
        });
        // Obtener historial reciente
        electron_1.ipcMain.handle('history:getRecent', async (event, limit = 50) => {
            try {
                const history = db.getHistory();
                return { success: true, data: history.slice(0, limit) };
            }
            catch (error) {
                console.error('Error getting history:', error);
                return { success: false, error: String(error), data: [] };
            }
        });
        // Buscar en historial
        electron_1.ipcMain.handle('history:search', async (event, query) => {
            try {
                const history = db.getHistory();
                const results = history.filter((h) => h.url.includes(query) || h.titulo.includes(query));
                return { success: true, data: results };
            }
            catch (error) {
                console.error('Error searching history:', error);
                return { success: false, error: String(error), data: [] };
            }
        });
        // Eliminar entrada del historial
        electron_1.ipcMain.handle('history:delete', async (event, id) => {
            try {
                return { success: true };
            }
            catch (error) {
                console.error('Error deleting history:', error);
                return { success: false, error: String(error) };
            }
        });
        // Limpiar todo el historial
        electron_1.ipcMain.handle('history:clear', async (event) => {
            try {
                db.clearHistory();
                return { success: true };
            }
            catch (error) {
                console.error('Error clearing history:', error);
                return { success: false, error: String(error) };
            }
        });
    }
}
exports.HistoryHandler = HistoryHandler;
exports.default = HistoryHandler;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionHandler = void 0;
const electron_1 = require("electron");
const DatabaseManager_1 = require("../database/DatabaseManager");
const db = DatabaseManager_1.DatabaseManager.getInstance();
class SessionHandler {
    static register() {
        // Guardar sesión
        electron_1.ipcMain.handle('session:save', async (event, session) => {
            try {
                db.saveSession(session.tabs || [], session.currentTabId || '');
                return { success: true };
            }
            catch (error) {
                console.error('Error saving session:', error);
                return { success: false, error: String(error) };
            }
        });
        // Cargar sesión
        electron_1.ipcMain.handle('session:load', async (event) => {
            try {
                const session = db.getSession();
                return { success: true, data: session };
            }
            catch (error) {
                console.error('Error loading session:', error);
                return { success: false, error: String(error), data: {} };
            }
        });
        // Agregar pestaña a sesión
        electron_1.ipcMain.handle('session:addTab', async (event, tab) => {
            try {
                const session = db.getSession();
                session.tabs = session.tabs || [];
                session.tabs.push(tab);
                db.saveSession(session.tabs, session.currentTabId || '');
                return { success: true };
            }
            catch (error) {
                console.error('Error adding tab to session:', error);
                return { success: false, error: String(error) };
            }
        });
        // Remover pestaña de sesión
        electron_1.ipcMain.handle('session:removeTab', async (event, tabId) => {
            try {
                const session = db.getSession();
                session.tabs = (session.tabs || []).filter((t) => t.id !== tabId);
                db.saveSession(session.tabs, session.currentTabId || '');
                return { success: true };
            }
            catch (error) {
                console.error('Error removing tab from session:', error);
                return { success: false, error: String(error) };
            }
        });
        // Limpiar sesión
        electron_1.ipcMain.handle('session:clear', async (event) => {
            try {
                db.saveSession([], '');
                return { success: true };
            }
            catch (error) {
                console.error('Error clearing session:', error);
                return { success: false, error: String(error) };
            }
        });
    }
}
exports.SessionHandler = SessionHandler;
exports.default = SessionHandler;

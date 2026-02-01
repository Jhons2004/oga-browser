"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
class WebViewHandler {
    static register() {
        // Navegar a URL
        electron_1.ipcMain.handle('webview:navigate', async (event, tabId, url) => {
            try {
                // Validar y normalizar URL
                let normalizedUrl = url;
                // Si no tiene protocolo, agregar https://
                if (!url.match(/^https?:\/\//i)) {
                    normalizedUrl = 'https://' + url;
                }
                // Validar que sea una URL válida
                new URL(normalizedUrl);
                // Guardar estado
                this.webViewStates.set(tabId, { url: normalizedUrl, title: '' });
                return { success: true, url: normalizedUrl };
            }
            catch (error) {
                return { success: false, error: 'URL inválida' };
            }
        });
        // Obtener estado del webview
        electron_1.ipcMain.handle('webview:getState', async (event, tabId) => {
            return this.webViewStates.get(tabId) || { url: 'about:blank', title: '' };
        });
        // Actualizar título
        electron_1.ipcMain.handle('webview:setTitle', async (event, tabId, title) => {
            const state = this.webViewStates.get(tabId);
            if (state) {
                state.title = title;
            }
            return { success: true };
        });
        // Limpiar estado
        electron_1.ipcMain.handle('webview:clear', async (event, tabId) => {
            this.webViewStates.delete(tabId);
            return { success: true };
        });
    }
}
exports.default = WebViewHandler;
WebViewHandler.webViewStates = new Map();

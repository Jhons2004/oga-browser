import { ipcMain, BrowserWindow } from 'electron';

export default class WebViewHandler {
  private static webViewStates = new Map<string, { url: string; title: string }>();

  static register() {
    // Navegar a URL
    ipcMain.handle('webview:navigate', async (event, tabId: string, url: string) => {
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
      } catch (error) {
        return { success: false, error: 'URL inválida' };
      }
    });

    // Obtener estado del webview
    ipcMain.handle('webview:getState', async (event, tabId: string) => {
      return this.webViewStates.get(tabId) || { url: 'about:blank', title: '' };
    });

    // Actualizar título
    ipcMain.handle('webview:setTitle', async (event, tabId: string, title: string) => {
      const state = this.webViewStates.get(tabId);
      if (state) {
        state.title = title;
      }
      return { success: true };
    });

    // Limpiar estado
    ipcMain.handle('webview:clear', async (event, tabId: string) => {
      this.webViewStates.delete(tabId);
      return { success: true };
    });
  }
}

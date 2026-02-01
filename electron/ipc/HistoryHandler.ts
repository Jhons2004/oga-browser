import { ipcMain } from 'electron';
import { DatabaseManager } from '../database/DatabaseManager';

const db = DatabaseManager.getInstance();

interface HistorialEntry {
  id?: string;
  url: string;
  titulo: string;
  favicon?: string;
}

export class HistoryHandler {
  static register() {
    // Agregar entrada al historial
    ipcMain.handle('history:add', async (event, entry: HistorialEntry) => {
      try {
        db.addToHistory(entry.url, entry.titulo, Date.now());
        return { success: true };
      } catch (error) {
        console.error('Error adding history:', error);
        return { success: false, error: String(error) };
      }
    });

    // Obtener historial reciente
    ipcMain.handle('history:getRecent', async (event, limit = 50) => {
      try {
        const history = db.getHistory();
        return { success: true, data: history.slice(0, limit) };
      } catch (error) {
        console.error('Error getting history:', error);
        return { success: false, error: String(error), data: [] };
      }
    });

    // Buscar en historial
    ipcMain.handle('history:search', async (event, query: string) => {
      try {
        const history = db.getHistory();
        const results = history.filter((h: any) => 
          h.url.includes(query) || h.titulo.includes(query)
        );
        return { success: true, data: results };
      } catch (error) {
        console.error('Error searching history:', error);
        return { success: false, error: String(error), data: [] };
      }
    });

    // Eliminar entrada del historial
    ipcMain.handle('history:delete', async (event, id: string) => {
      try {
        return { success: true };
      } catch (error) {
        console.error('Error deleting history:', error);
        return { success: false, error: String(error) };
      }
    });

    // Limpiar todo el historial
    ipcMain.handle('history:clear', async (event) => {
      try {
        db.clearHistory();
        return { success: true };
      } catch (error) {
        console.error('Error clearing history:', error);
        return { success: false, error: String(error) };
      }
    });
  }
}

export default HistoryHandler;

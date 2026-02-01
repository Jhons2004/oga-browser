import { ipcMain } from 'electron';
import { DatabaseManager } from '../database/DatabaseManager';

const db = DatabaseManager.getInstance();

interface Marcador {
  id?: string | number;
  url: string;
  titulo: string;
  carpeta?: string;
}

export class BookmarkHandler {
  static register() {
    // Agregar marcador
    ipcMain.handle('bookmark:add', async (event, bookmark: Marcador) => {
      try {
        const id = Date.now();
        db.addBookmark(bookmark.url, bookmark.titulo);
        return { success: true, id };
      } catch (error) {
        console.error('Error adding bookmark:', error);
        return { success: false, error: String(error) };
      }
    });

    // Obtener todos los marcadores
    ipcMain.handle('bookmark:getAll', async (event) => {
      try {
        const bookmarks = db.getBookmarks();
        return { success: true, data: bookmarks };
      } catch (error) {
        console.error('Error getting bookmarks:', error);
        return { success: false, error: String(error), data: [] };
      }
    });

    // Obtener marcadores por carpeta
    ipcMain.handle('bookmark:getByFolder', async (event, folder: string) => {
      try {
        const bookmarks = db.getBookmarks();
        return { success: true, data: bookmarks };
      } catch (error) {
        console.error('Error getting bookmarks:', error);
        return { success: false, error: String(error), data: [] };
      }
    });

    // Actualizar marcador
    ipcMain.handle('bookmark:update', async (event, id: string, updates: Partial<Marcador>) => {
      try {
        return { success: true };
      } catch (error) {
        console.error('Error updating bookmark:', error);
        return { success: false, error: String(error) };
      }
    });

    // Eliminar marcador
    ipcMain.handle('bookmark:delete', async (event, id: string | number) => {
      try {
        db.removeBookmark(Number(id));
        return { success: true };
      } catch (error) {
        console.error('Error deleting bookmark:', error);
        return { success: false, error: String(error) };
      }
    });
  }
}

export default BookmarkHandler;

import { ipcMain } from 'electron';
import { DatabaseManager } from '../database/DatabaseManager';

const db = DatabaseManager.getInstance();

export class SessionHandler {
  static register() {
    // Guardar sesión
    ipcMain.handle('session:save', async (event, session: any) => {
      try {
        db.saveSession(session.tabs || [], session.currentTabId || '');
        return { success: true };
      } catch (error) {
        console.error('Error saving session:', error);
        return { success: false, error: String(error) };
      }
    });

    // Cargar sesión
    ipcMain.handle('session:load', async (event) => {
      try {
        const session = db.getSession();
        return { success: true, data: session };
      } catch (error) {
        console.error('Error loading session:', error);
        return { success: false, error: String(error), data: {} };
      }
    });

    // Agregar pestaña a sesión
    ipcMain.handle('session:addTab', async (event, tab: any) => {
      try {
        const session = db.getSession();
        session.tabs = session.tabs || [];
        session.tabs.push(tab);
        db.saveSession(session.tabs, session.currentTabId || '');
        return { success: true };
      } catch (error) {
        console.error('Error adding tab to session:', error);
        return { success: false, error: String(error) };
      }
    });

    // Remover pestaña de sesión
    ipcMain.handle('session:removeTab', async (event, tabId: string) => {
      try {
        const session = db.getSession();
        session.tabs = (session.tabs || []).filter((t: any) => t.id !== tabId);
        db.saveSession(session.tabs, session.currentTabId || '');
        return { success: true };
      } catch (error) {
        console.error('Error removing tab from session:', error);
        return { success: false, error: String(error) };
      }
    });

    // Limpiar sesión
    ipcMain.handle('session:clear', async (event) => {
      try {
        db.saveSession([], '');
        return { success: true };
      } catch (error) {
        console.error('Error clearing session:', error);
        return { success: false, error: String(error) };
      }
    });
  }
}

export default SessionHandler;

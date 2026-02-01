// Servicios React para acceder a las APIs de Electron

export class HistoryService {
  static async add(url: string, titulo: string, favicon?: string) {
    return window.electron.invoke('history:add', { url, titulo, favicon });
  }

  static async getRecent(limit = 50) {
    return window.electron.invoke('history:getRecent', limit);
  }

  static async search(query: string) {
    return window.electron.invoke('history:search', query);
  }

  static async delete(id: string) {
    return window.electron.invoke('history:delete', id);
  }

  static async clear() {
    return window.electron.invoke('history:clear');
  }
}

export class BookmarkService {
  static async add(url: string, titulo: string, carpeta = 'Sin carpeta') {
    return window.electron.invoke('bookmark:add', { url, titulo, carpeta });
  }

  static async getAll() {
    return window.electron.invoke('bookmark:getAll');
  }

  static async getByFolder(folder: string) {
    return window.electron.invoke('bookmark:getByFolder', folder);
  }

  static async update(id: string, updates: any) {
    return window.electron.invoke('bookmark:update', id, updates);
  }

  static async delete(id: string) {
    return window.electron.invoke('bookmark:delete', id);
  }
}

export class SessionService {
  static async save(pestanas: any[]) {
    return window.electron.invoke('session:save', pestanas);
  }

  static async getLast() {
    return window.electron.invoke('session:getLast');
  }

  static async cleanup(days = 30) {
    return window.electron.invoke('session:cleanup', days);
  }
}
export class WebViewService {
  static async navigate(tabId: string, url: string) {
    return window.electron.invoke('webview:navigate', tabId, url);
  }

  static async getState(tabId: string) {
    return window.electron.invoke('webview:getState', tabId);
  }

  static async setTitle(tabId: string, title: string) {
    return window.electron.invoke('webview:setTitle', tabId, title);
  }

  static async clear(tabId: string) {
    return window.electron.invoke('webview:clear', tabId);
  }
}
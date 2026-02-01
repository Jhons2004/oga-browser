import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  invoke: (channel: string, ...args: any[]) => {
    const validChannels = [
      'app:version',
      // History
      'history:add',
      'history:getRecent',
      'history:search',
      'history:delete',
      'history:clear',
      // Bookmarks
      'bookmark:add',
      'bookmark:getAll',
      'bookmark:getByFolder',
      'bookmark:update',
      'bookmark:delete',
      // Sessions
      'session:save',
      'session:getLast',
      'session:cleanup',
      // WebView
      'webview:navigate',
      'webview:getState',
      'webview:setTitle',
      'webview:clear',
    ];
    if (validChannels.includes(channel)) {
      return ipcRenderer.invoke(channel, ...args);
    }
  },
});

declare global {
  interface Window {
    electron: {
      invoke: (channel: string, ...args: any[]) => Promise<any>;
    };
  }
}

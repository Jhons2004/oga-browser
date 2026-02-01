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
      // Cache
      'cache:clear',
      // Downloads
      'download:pause',
      'download:resume',
      'download:cancel',
      'download:open',
      'download:showInFolder',
      // Privacy
      'privacy:getStatus',
      'privacy:setAdBlockEnabled',
      // Extensions
      'extensions:list',
      'extensions:load',
      'extensions:remove',
      // Sync
      'sync:export',
      'sync:import',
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
  on: (channel: string, callback: (...args: any[]) => void) => {
    const validChannels = [
      'download:updated',
      'download:removed',
      'privacy:status',
      'extensions:updated',
    ];
    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (_event, ...args) => callback(...args));
    }
  },
  removeAllListeners: (channel: string) => {
    ipcRenderer.removeAllListeners(channel);
  },
});

declare global {
  interface Window {
    electron: {
      invoke: (channel: string, ...args: any[]) => Promise<any>;
      on: (channel: string, callback: (...args: any[]) => void) => void;
      removeAllListeners: (channel: string) => void;
    };
  }
}

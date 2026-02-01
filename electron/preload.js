"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld('electron', {
    invoke: (channel, ...args) => {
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
            return electron_1.ipcRenderer.invoke(channel, ...args);
        }
    },
});

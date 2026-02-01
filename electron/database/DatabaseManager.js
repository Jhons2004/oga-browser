"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseManager = void 0;
let storage = {
    users: [],
    history: [],
    bookmarks: [],
    sessions: []
};
class DatabaseManager {
    static getInstance() {
        if (!this.instance) {
            this.instance = new DatabaseManager();
        }
        return this.instance;
    }
    constructor() {
        this.initialize();
    }
    initialize() {
        try {
            console.log('In-memory database initialized');
        }
        catch (err) {
            console.error('Error initializing database:', err);
        }
    }
    // History methods
    addToHistory(url, title, timestamp) {
        storage.history.push({ url, title, timestamp });
        return true;
    }
    getHistory() {
        return storage.history;
    }
    clearHistory() {
        storage.history = [];
        return true;
    }
    // Bookmark methods
    addBookmark(url, title) {
        storage.bookmarks.push({ url, title, id: Date.now() });
        return true;
    }
    getBookmarks() {
        return storage.bookmarks;
    }
    removeBookmark(id) {
        storage.bookmarks = storage.bookmarks.filter((b) => b.id !== id);
        return true;
    }
    // Session methods
    saveSession(tabs, currentTabId) {
        storage.sessions = [{ tabs, currentTabId, timestamp: Date.now() }];
        return true;
    }
    getSession() {
        return storage.sessions[0] || { tabs: [], currentTabId: null };
    }
    // Settings
    getSetting(key) {
        const settings = storage.settings || {};
        return settings[key];
    }
    setSetting(key, value) {
        if (!storage.settings) {
            storage.settings = {};
        }
        storage.settings[key] = value;
        return true;
    }
    close() {
        console.log('Database connection closed');
    }
}
exports.DatabaseManager = DatabaseManager;
exports.default = DatabaseManager;

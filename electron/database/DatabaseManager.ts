import path from 'path';
import os from 'os';
import { app } from 'electron';

// In-memory database for MVP (no persistence)
interface StorageData {
  users: any[];
  history: any[];
  bookmarks: any[];
  sessions: any[];
  settings?: Record<string, any>;
}

let storage: StorageData = {
  users: [],
  history: [],
  bookmarks: [],
  sessions: []
};

export class DatabaseManager {
  private static instance: DatabaseManager;

  static getInstance(): DatabaseManager {
    if (!this.instance) {
      this.instance = new DatabaseManager();
    }
    return this.instance;
  }

  constructor() {
    this.initialize();
  }

  private initialize() {
    try {
      console.log('In-memory database initialized');
    } catch (err) {
      console.error('Error initializing database:', err);
    }
  }

  // History methods
  addToHistory(url: string, title: string, timestamp: number) {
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
  addBookmark(url: string, title: string) {
    storage.bookmarks.push({ url, title, id: Date.now() });
    return true;
  }

  getBookmarks() {
    return storage.bookmarks;
  }

  removeBookmark(id: number) {
    storage.bookmarks = storage.bookmarks.filter((b: any) => b.id !== id);
    return true;
  }

  // Session methods
  saveSession(tabs: any[], currentTabId: string) {
    storage.sessions = [{ tabs, currentTabId, timestamp: Date.now() }];
    return true;
  }

  getSession() {
    return storage.sessions[0] || { tabs: [], currentTabId: null };
  }

  // Settings
  getSetting(key: string) {
    const settings = (storage as any).settings || {};
    return settings[key];
  }

  setSetting(key: string, value: any) {
    if (!(storage as any).settings) {
      (storage as any).settings = {};
    }
    (storage as any).settings[key] = value;
    return true;
  }

  close() {
    console.log('Database connection closed');
  }

  getSnapshot() {
    return {
      users: storage.users,
      history: storage.history,
      bookmarks: storage.bookmarks,
      sessions: storage.sessions,
      settings: (storage as any).settings || {},
    };
  }

  loadSnapshot(snapshot: StorageData) {
    storage = {
      users: snapshot.users || [],
      history: snapshot.history || [],
      bookmarks: snapshot.bookmarks || [],
      sessions: snapshot.sessions || [],
      settings: snapshot.settings || {},
    };
    return true;
  }
}

export default DatabaseManager;

import './styles/globals.css';
import React, { useState } from 'react';
import Toolbar from './components/Toolbar';
import TabBar from './components/TabBar';
import WebContent from './components/WebContent';
import HistoryPanel from './components/HistoryPanel';
import BookmarkPanel from './components/BookmarkPanel';
import SettingsPanel from './components/SettingsPanel';

interface Tab {
  id: string;
  title: string;
  url: string;
  favicon?: string;
  history: string[];
  historyIndex: number;
  canGoBack: boolean;
  canGoForward: boolean;
}

const App: React.FC = () => {
  const [tabs, setTabs] = useState<Tab[]>([
    { 
      id: '1', 
      title: 'Nueva pestaña', 
      url: 'about:blank', 
      favicon: undefined,
      history: ['about:blank'],
      historyIndex: 0,
      canGoBack: false,
      canGoForward: false
    }
  ]);
  const [activeTabId, setActiveTabId] = useState('1');
  const [darkMode, setDarkMode] = useState(false);
  const [historyPanelOpen, setHistoryPanelOpen] = useState(false);
  const [bookmarkPanelOpen, setBookmarkPanelOpen] = useState(false);
  const [settingsPanelOpen, setSettingsPanelOpen] = useState(false);

  const activeTab = tabs.find(tab => tab.id === activeTabId);

  const addTab = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newTab: Tab = {
      id: newId,
      title: 'Nueva pestaña',
      url: 'about:blank',
      history: ['about:blank'],
      historyIndex: 0,
      canGoBack: false,
      canGoForward: false
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
  };

  const closeTab = (id: string) => {
    // No permitir cerrar si es la última pestaña
    if (tabs.length <= 1) {
      // En lugar de cerrar, navegar a about:blank
      updateTab(id, { 
        url: 'about:blank',
        title: 'Nueva pestaña',
        history: ['about:blank'],
        historyIndex: 0,
        canGoBack: false,
        canGoForward: false
      });
      return;
    }
    
    const newTabs = tabs.filter(tab => tab.id !== id);
    setTabs(newTabs);
    if (activeTabId === id && newTabs.length > 0) {
      setActiveTabId(newTabs[0].id);
    }
  };

  const updateTab = (id: string, updates: Partial<Tab>) => {
    setTabs(tabs.map(tab =>
      tab.id === id ? { ...tab, ...updates } : tab
    ));
  };

  const handleNavigate = (url: string) => {
    if (!activeTab || !url) return;
    
    const newHistory = activeTab.history.slice(0, activeTab.historyIndex + 1);
    newHistory.push(url);
    
    updateTab(activeTab.id, {
      url,
      history: newHistory,
      historyIndex: newHistory.length - 1,
      canGoBack: newHistory.length > 1,
      canGoForward: false
    });
  };

  const handleGoBack = () => {
    if (!activeTab || !activeTab.canGoBack) return;
    
    const newIndex = activeTab.historyIndex - 1;
    updateTab(activeTab.id, {
      url: activeTab.history[newIndex],
      historyIndex: newIndex,
      canGoBack: newIndex > 0,
      canGoForward: true
    });
  };

  const handleGoForward = () => {
    if (!activeTab || !activeTab.canGoForward) return;
    
    const newIndex = activeTab.historyIndex + 1;
    updateTab(activeTab.id, {
      url: activeTab.history[newIndex],
      historyIndex: newIndex,
      canGoBack: true,
      canGoForward: newIndex < activeTab.history.length - 1
    });
  };

  const handleReload = () => {
    if (!activeTab || !activeTab.url) return;
    
    // Forzar recarga actualizando el estado
    const currentUrl = activeTab.url;
    updateTab(activeTab.id, { url: '' });
    setTimeout(() => {
      updateTab(activeTab.id, { url: currentUrl });
    }, 50);
  };

  const handleHome = () => {
    handleNavigate('about:blank');
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex flex-col h-screen bg-oga-white dark:bg-oga-gray-900">
        {/* Header */}
        <div className="bg-oga-blue dark:bg-oga-gray-800 text-white shadow-md relative z-50">
          <Toolbar
            currentUrl={activeTab?.url || ''}
            onNavigate={handleNavigate}
            onGoBack={handleGoBack}
            onGoForward={handleGoForward}
            onReload={handleReload}
            onHome={handleHome}
            canGoBack={activeTab?.canGoBack || false}
            canGoForward={activeTab?.canGoForward || false}
            isDarkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(!darkMode)}
            onHistoryClick={() => setHistoryPanelOpen(true)}
            onBookmarkClick={() => setBookmarkPanelOpen(true)}
            onSettingsClick={() => setSettingsPanelOpen(true)}
          />
          <TabBar
            tabs={tabs}
            activeTabId={activeTabId}
            onSelectTab={setActiveTabId}
            onAddTab={addTab}
            onCloseTab={closeTab}
          />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden relative">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              style={{ 
                display: tab.id === activeTabId ? 'block' : 'none',
                width: '100%',
                height: '100%'
              }}
            >
              <WebContent
                tab={tab}
                isActive={tab.id === activeTabId}
                onTitleChange={(title) => updateTab(tab.id, { title })}
                onFaviconChange={(favicon) => updateTab(tab.id, { favicon })}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Panels */}
      <HistoryPanel
        isOpen={historyPanelOpen}
        onClose={() => setHistoryPanelOpen(false)}
        onNavigate={handleNavigate}
      />
      <BookmarkPanel
        isOpen={bookmarkPanelOpen}
        onClose={() => setBookmarkPanelOpen(false)}
        onNavigate={handleNavigate}
        currentUrl={activeTab?.url}
      />
      <SettingsPanel
        isOpen={settingsPanelOpen}
        onClose={() => setSettingsPanelOpen(false)}
        darkMode={darkMode}
        onThemeChange={setDarkMode}
      />
    </div>
  );
};

export default App;

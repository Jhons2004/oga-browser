import './styles/globals.css';
import React, { useEffect, useMemo, useState } from 'react';
import Toolbar from './components/Toolbar';
import TabBar from './components/TabBar';
import WebContent from './components/WebContent';
import HistoryPanel from './components/HistoryPanel';
import BookmarkPanel from './components/BookmarkPanel';
import SettingsPanel from './components/SettingsPanel';
import DownloadsPanel from './components/DownloadsPanel';

interface Tab {
  id: string;
  title: string;
  url: string;
  favicon?: string;
  history: string[];
  historyIndex: number;
  canGoBack: boolean;
  canGoForward: boolean;
  workspaceId: string;
}

interface Workspace {
  id: string;
  name: string;
}

interface DownloadItemState {
  id: string;
  filename: string;
  url: string;
  totalBytes: number;
  receivedBytes: number;
  state: 'progressing' | 'completed' | 'interrupted';
  savePath?: string;
  isPaused: boolean;
}

const App: React.FC = () => {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([
    { id: 'ws-1', name: 'Principal' },
  ]);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState('ws-1');
  const [activeTabIdByWorkspace, setActiveTabIdByWorkspace] = useState<Record<string, string>>({
    'ws-1': '1',
  });
  const [tabs, setTabs] = useState<Tab[]>([
    { 
      id: '1', 
      title: 'Nueva pestaña', 
      url: 'about:blank', 
      favicon: undefined,
      history: ['about:blank'],
      historyIndex: 0,
      canGoBack: false,
      canGoForward: false,
      workspaceId: 'ws-1',
    }
  ]);
  const [darkMode, setDarkMode] = useState(false);
  const [historyPanelOpen, setHistoryPanelOpen] = useState(false);
  const [bookmarkPanelOpen, setBookmarkPanelOpen] = useState(false);
  const [settingsPanelOpen, setSettingsPanelOpen] = useState(false);
  const [downloadsPanelOpen, setDownloadsPanelOpen] = useState(false);
  const [downloads, setDownloads] = useState<DownloadItemState[]>([]);
  const [adBlockEnabled, setAdBlockEnabled] = useState(true);
  const [extensions, setExtensions] = useState<string[]>([]);
  const [verticalTabs, setVerticalTabs] = useState(false);

  const workspaceTabs = useMemo(
    () => tabs.filter((tab) => tab.workspaceId === activeWorkspaceId),
    [tabs, activeWorkspaceId]
  );

  const activeTabId = activeTabIdByWorkspace[activeWorkspaceId] || workspaceTabs[0]?.id;
  const activeTab = workspaceTabs.find(tab => tab.id === activeTabId);

  useEffect(() => {
    if (!activeTabId && workspaceTabs.length > 0) {
      setActiveTabIdByWorkspace((prev) => ({
        ...prev,
        [activeWorkspaceId]: workspaceTabs[0].id,
      }));
    }
  }, [activeTabId, activeWorkspaceId, workspaceTabs]);

  useEffect(() => {
    window.electron.invoke('privacy:getStatus').then((status) => {
      if (status?.adBlockEnabled !== undefined) {
        setAdBlockEnabled(status.adBlockEnabled);
      }
    });
    window.electron.invoke('extensions:list').then((list) => {
      if (Array.isArray(list)) {
        setExtensions(list);
      }
    });

    window.electron.on('download:updated', (download: DownloadItemState) => {
      setDownloads((prev) => {
        const existing = prev.find((item) => item.id === download.id);
        if (existing) {
          return prev.map((item) => (item.id === download.id ? download : item));
        }
        return [download, ...prev];
      });
    });

    window.electron.on('privacy:status', (status: { adBlockEnabled: boolean }) => {
      if (status?.adBlockEnabled !== undefined) {
        setAdBlockEnabled(status.adBlockEnabled);
      }
    });

    window.electron.on('extensions:updated', (list: string[]) => {
      if (Array.isArray(list)) {
        setExtensions(list);
      }
    });

    return () => {
      window.electron.removeAllListeners('download:updated');
      window.electron.removeAllListeners('privacy:status');
      window.electron.removeAllListeners('extensions:updated');
    };
  }, []);

  const addTab = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newTab: Tab = {
      id: newId,
      title: 'Nueva pestaña',
      url: 'about:blank',
      history: ['about:blank'],
      historyIndex: 0,
      canGoBack: false,
      canGoForward: false,
      workspaceId: activeWorkspaceId,
    };
    setTabs([...tabs, newTab]);
    setActiveTabIdByWorkspace((prev) => ({
      ...prev,
      [activeWorkspaceId]: newId,
    }));
  };

  const closeTab = (id: string) => {
    // No permitir cerrar si es la última pestaña
    if (workspaceTabs.length <= 1) {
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
    if (activeTabId === id) {
      const nextTab = newTabs.find((tab) => tab.workspaceId === activeWorkspaceId);
      if (nextTab) {
        setActiveTabIdByWorkspace((prev) => ({
          ...prev,
          [activeWorkspaceId]: nextTab.id,
        }));
      }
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
            onDownloadsClick={() => setDownloadsPanelOpen(true)}
            onSettingsClick={() => setSettingsPanelOpen(true)}
            workspaces={workspaces}
            activeWorkspaceId={activeWorkspaceId}
            onWorkspaceChange={setActiveWorkspaceId}
            onWorkspaceAdd={() => {
              const name = window.prompt('Nombre del workspace');
              if (!name) return;
              const newId = `ws-${Date.now()}`;
              setWorkspaces([...workspaces, { id: newId, name }]);
              setActiveWorkspaceId(newId);
              const newTabId = Math.random().toString(36).substr(2, 9);
              const newTab: Tab = {
                id: newTabId,
                title: 'Nueva pestaña',
                url: 'about:blank',
                history: ['about:blank'],
                historyIndex: 0,
                canGoBack: false,
                canGoForward: false,
                workspaceId: newId,
              };
              setTabs((prev) => [...prev, newTab]);
              setActiveTabIdByWorkspace((prev) => ({
                ...prev,
                [newId]: newTabId,
              }));
            }}
          />
          {!verticalTabs && (
            <TabBar
              tabs={workspaceTabs}
              activeTabId={activeTabId || ''}
              onSelectTab={(id) =>
                setActiveTabIdByWorkspace((prev) => ({
                  ...prev,
                  [activeWorkspaceId]: id,
                }))
              }
              onAddTab={addTab}
              onCloseTab={closeTab}
              orientation="horizontal"
            />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden relative flex">
          {verticalTabs && (
            <TabBar
              tabs={workspaceTabs}
              activeTabId={activeTabId || ''}
              onSelectTab={(id) =>
                setActiveTabIdByWorkspace((prev) => ({
                  ...prev,
                  [activeWorkspaceId]: id,
                }))
              }
              onAddTab={addTab}
              onCloseTab={closeTab}
              orientation="vertical"
            />
          )}
          <div className="flex-1 overflow-hidden relative">
            {workspaceTabs.map((tab) => (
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
        adBlockEnabled={adBlockEnabled}
        onAdBlockChange={(enabled) => {
          setAdBlockEnabled(enabled);
          window.electron.invoke('privacy:setAdBlockEnabled', enabled);
        }}
        extensions={extensions}
        onLoadExtension={() => window.electron.invoke('extensions:load')}
        onRemoveExtension={(extensionPath) => window.electron.invoke('extensions:remove', extensionPath)}
        verticalTabs={verticalTabs}
        onVerticalTabsChange={setVerticalTabs}
        onSyncExport={async () => {
          const passphrase = window.prompt('Ingresa una contraseña para cifrar el backup');
          if (!passphrase) return;
          await window.electron.invoke('sync:export', passphrase);
        }}
        onSyncImport={async () => {
          const passphrase = window.prompt('Ingresa la contraseña del backup cifrado');
          if (!passphrase) return;
          await window.electron.invoke('sync:import', passphrase);
          alert('Sincronización importada. Reinicia el navegador para aplicar cambios.');
        }}
      />

      <DownloadsPanel
        isOpen={downloadsPanelOpen}
        onClose={() => setDownloadsPanelOpen(false)}
        downloads={downloads}
      />
    </div>
  );
};

export default App;

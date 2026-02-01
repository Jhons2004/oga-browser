import React, { useEffect, useRef } from 'react';
import { HistoryService } from '../services';

interface Tab {
  id: string;
  title: string;
  url: string;
  favicon?: string;
  workspaceId: string;
}

interface WebContentProps {
  tab: Tab;
  isActive: boolean;
  onTitleChange: (title: string) => void;
  onFaviconChange: (favicon: string) => void;
}

const WebContent: React.FC<WebContentProps> = ({ tab, isActive, onTitleChange, onFaviconChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const webviewRef = useRef<any>(null);
  const isInitialized = useRef(false);
  const previousUrl = useRef<string>('');

  useEffect(() => {
    console.log('WebContent useEffect - URL:', tab.url, 'Previous:', previousUrl.current, 'isActive:', isActive);
    
    // Si la URL no cambió, no hacer nada
    if (tab.url === previousUrl.current) {
      return;
    }

    // Actualizar la URL previa
    const urlChanged = previousUrl.current !== tab.url;
    previousUrl.current = tab.url;
    
    if (tab.url === 'about:blank' || !tab.url) {
      onTitleChange('Nueva pestaña');
      // Solo limpiar si cambió de una URL válida a about:blank
      if (urlChanged && webviewRef.current && containerRef.current) {
        containerRef.current.innerHTML = '';
        webviewRef.current = null;
        isInitialized.current = false;
      }
      return;
    }

    // Guardar en historial cuando hay una URL válida
    const saveToHistory = async () => {
      try {
        await HistoryService.add(tab.url, tab.title || tab.url, tab.favicon);
      } catch (error) {
        console.error('Error saving to history:', error);
      }
    };

    if (tab.url !== 'about:blank') {
      saveToHistory();
    }

    // Solo crear el webview una vez
    if (!isInitialized.current && containerRef.current) {
      console.log('Creating webview for:', tab.url);
      const webview = document.createElement('webview') as any;
      
      // Asegurar que la URL tiene protocolo
      let finalUrl = tab.url;
      if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
        finalUrl = 'https://' + finalUrl;
      }
      
      console.log('Final URL:', finalUrl);
      webview.src = finalUrl;
      webview.partition = `persist:${tab.workspaceId}`;
      webview.style.position = 'absolute';
      webview.style.top = '0';
      webview.style.left = '0';
      webview.style.width = '100%';
      webview.style.height = '100%';
      webview.style.border = 'none';
      
      // Event listeners para actualizar título y favicon
      webview.addEventListener('page-title-updated', (e: any) => {
        console.log('Page title updated:', e.title);
        if (e.title) {
          onTitleChange(e.title);
        }
      });
      
      webview.addEventListener('page-favicon-updated', (e: any) => {
        if (e.favicons && e.favicons.length > 0) {
          onFaviconChange(e.favicons[0]);
        }
      });
      
      webview.addEventListener('did-start-loading', () => {
        console.log('Webview started loading');
      });
      
      webview.addEventListener('did-stop-loading', () => {
        console.log('Webview stopped loading');
      });
      
      webview.addEventListener('did-fail-load', (e: any) => {
        console.error('Webview failed to load:', e);
      });
      
      containerRef.current.appendChild(webview);
      webviewRef.current = webview;
      isInitialized.current = true;
      console.log('Webview appended to container');
    } else if (webviewRef.current && tab.url && tab.url !== 'about:blank') {
      // Si el webview ya existe y la URL cambió, navegar a la nueva URL
      let finalUrl = tab.url;
      if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
        finalUrl = 'https://' + finalUrl;
      }
      
      if (webviewRef.current.src !== finalUrl) {
        console.log('Navigating existing webview to:', finalUrl);
        webviewRef.current.src = finalUrl;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab.url, tab.workspaceId]);

  if (tab.url === 'about:blank' || !tab.url) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white dark:bg-oga-gray-900 p-8">
        <div className="text-center max-w-4xl">
          <h1 className="text-5xl font-bold text-oga-blue dark:text-oga-green mb-4">OGA Browser</h1>
          <p className="text-lg text-oga-gray-600 dark:text-oga-gray-300 mb-12">
            Oficina Guatemalteca de Acreditación
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
            <div className="p-6 rounded-xl bg-oga-blue dark:bg-oga-gray-800 text-white shadow-lg hover:shadow-xl transition-shadow">
              <p className="text-xl font-semibold mb-2">Rápido</p>
              <p className="text-sm opacity-90">Navegación fluida y eficiente</p>
            </div>
            <div className="p-6 rounded-xl bg-oga-green text-white shadow-lg hover:shadow-xl transition-shadow">
              <p className="text-xl font-semibold mb-2">Seguro</p>
              <p className="text-sm opacity-90">HTTPS por defecto</p>
            </div>
            <div className="p-6 rounded-xl bg-oga-blue-light text-white shadow-lg hover:shadow-xl transition-shadow">
              <p className="text-xl font-semibold mb-2">Privado</p>
              <p className="text-sm opacity-90">Tu privacidad es primero</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-white dark:bg-oga-gray-900"
      style={{ position: 'relative', overflow: 'hidden', zIndex: 1 }}
    />
  );
};

export default WebContent;

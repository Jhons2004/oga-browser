import React from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Home, Settings, Moon, Sun, History, Bookmark, Download } from 'lucide-react';

interface Workspace {
  id: string;
  name: string;
}

interface ToolbarProps {
  currentUrl: string;
  onNavigate: (url: string) => void;
  onGoBack?: () => void;
  onGoForward?: () => void;
  onReload?: () => void;
  onHome?: () => void;
  canGoBack?: boolean;
  canGoForward?: boolean;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onHistoryClick?: () => void;
  onBookmarkClick?: () => void;
  onDownloadsClick?: () => void;
  onSettingsClick?: () => void;
  workspaces: Workspace[];
  activeWorkspaceId: string;
  onWorkspaceChange: (id: string) => void;
  onWorkspaceAdd: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({
  currentUrl,
  onNavigate,
  onGoBack,
  onGoForward,
  onReload,
  onHome,
  canGoBack = false,
  canGoForward = false,
  isDarkMode,
  onToggleDarkMode,
  onHistoryClick,
  onBookmarkClick,
  onDownloadsClick,
  onSettingsClick,
  workspaces,
  activeWorkspaceId,
  onWorkspaceChange,
  onWorkspaceAdd,
}) => {
  const [inputValue, setInputValue] = React.useState(currentUrl);

  // Sincronizar input con currentUrl
  React.useEffect(() => {
    setInputValue(currentUrl);
  }, [currentUrl]);

  const handleNavigate = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      let url = inputValue.trim();
      
      if (!url) return;
      
      // Si no tiene protocolo ni es about:blank
      if (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('about:')) {
        // Si es una palabra simple sin puntos (ej: google, youtube), agregar www. y .com
        if (!url.includes('.') && !url.includes('/')) {
          url = 'https://www.' + url + '.com';
        } else {
          url = 'https://' + url;
        }
      }
      
      console.log('Navigating to:', url);
      onNavigate(url);
    }
  };

  return (
    <div className="flex items-center gap-2 px-4 py-3 border-b border-oga-blue-light dark:border-oga-gray-700">
      {/* Botones de navegación */}
      <button 
        onClick={onGoBack}
        disabled={!canGoBack}
        className={`p-2 rounded transition ${
          canGoBack 
            ? 'hover:bg-oga-blue-light dark:hover:bg-oga-gray-700 cursor-pointer' 
            : 'opacity-40 cursor-not-allowed'
        }`}
        title="Atrás"
      >
        <ArrowLeft size={18} />
      </button>
      <button 
        onClick={onGoForward}
        disabled={!canGoForward}
        className={`p-2 rounded transition ${
          canGoForward 
            ? 'hover:bg-oga-blue-light dark:hover:bg-oga-gray-700 cursor-pointer' 
            : 'opacity-40 cursor-not-allowed'
        }`}
        title="Adelante"
      >
        <ArrowRight size={18} />
      </button>
      <button 
        onClick={onReload}
        className="p-2 hover:bg-oga-blue-light dark:hover:bg-oga-gray-700 rounded transition"
        title="Recargar"
      >
        <RotateCw size={18} />
      </button>

      {/* Barra de dirección */}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleNavigate}
        placeholder="Buscar o escribir dirección web"
        className="flex-1 px-4 py-2 rounded-full bg-oga-white text-oga-gray-800 dark:bg-oga-gray-700 dark:text-white border border-oga-gray-200 dark:border-oga-gray-600 focus:outline-none focus:border-oga-green dark:focus:border-oga-green-light transition placeholder:text-oga-gray-400"
      />

      <div className="flex items-center gap-2">
        <select
          value={activeWorkspaceId}
          onChange={(e) => onWorkspaceChange(e.target.value)}
          className="px-3 py-2 rounded-full bg-oga-white text-oga-gray-800 dark:bg-oga-gray-700 dark:text-white border border-oga-gray-200 dark:border-oga-gray-600 focus:outline-none focus:border-oga-green dark:focus:border-oga-green-light transition text-sm"
          title="Seleccionar workspace"
        >
          {workspaces.map((workspace) => (
            <option key={workspace.id} value={workspace.id}>
              {workspace.name}
            </option>
          ))}
        </select>
        <button
          onClick={onWorkspaceAdd}
          className="px-3 py-2 rounded-full bg-oga-green text-white text-sm hover:bg-oga-green-light transition"
          title="Nuevo workspace"
        >
          + Workspace
        </button>
      </div>

      {/* Botones de herramientas */}
      <button 
        onClick={onHome}
        className="p-2 hover:bg-oga-blue-light dark:hover:bg-oga-gray-700 rounded transition" 
        title="Inicio"
      >
        <Home size={18} />
      </button>

      <button
        onClick={onBookmarkClick}
        className="p-2 hover:bg-oga-blue-light dark:hover:bg-oga-gray-700 rounded transition"
        title="Marcadores"
      >
        <Bookmark size={18} />
      </button>

      <button
        onClick={onHistoryClick}
        className="p-2 hover:bg-oga-blue-light dark:hover:bg-oga-gray-700 rounded transition"
        title="Historial"
      >
        <History size={18} />
      </button>

      <button
        onClick={onDownloadsClick}
        className="p-2 hover:bg-oga-blue-light dark:hover:bg-oga-gray-700 rounded transition"
        title="Descargas"
      >
        <Download size={18} />
      </button>
      
      <button
        onClick={onToggleDarkMode}
        className="p-2 hover:bg-oga-blue-light dark:hover:bg-oga-gray-700 rounded transition"
        title={isDarkMode ? 'Modo claro' : 'Modo oscuro'}
      >
        {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <button
        onClick={onSettingsClick}
        className="p-2 hover:bg-oga-blue-light dark:hover:bg-oga-gray-700 rounded transition"
        title="Configuración"
      >
        <Settings size={18} />
      </button>
    </div>
  );
};

export default Toolbar;

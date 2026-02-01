import React, { useState, useEffect } from 'react';
import { Trash2, X, Search } from 'lucide-react';
import { HistoryService } from '../services';

interface HistoryEntry {
  id: string;
  url: string;
  titulo: string;
  fecha_visita: string;
}

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (url: string) => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ isOpen, onClose, onNavigate }) => {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadHistory();
    }
  }, [isOpen]);

  const loadHistory = async () => {
    setIsLoading(true);
    try {
      const result = await HistoryService.getRecent(100);
      if (result.success) {
        setEntries(result.data);
      }
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      try {
        const result = await HistoryService.search(query);
        if (result.success) {
          setEntries(result.data);
        }
      } catch (error) {
        console.error('Error searching history:', error);
      }
    } else {
      loadHistory();
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await HistoryService.delete(id);
      setEntries(entries.filter(e => e.id !== id));
    } catch (error) {
      console.error('Error deleting history:', error);
    }
  };

  const handleClearAll = async () => {
    if (window.confirm('¿Eliminar todo el historial?')) {
      try {
        await HistoryService.clear();
        setEntries([]);
      } catch (error) {
        console.error('Error clearing history:', error);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-screen w-80 bg-white dark:bg-oga-gray-800 shadow-lg z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b dark:border-oga-gray-700">
        <h2 className="text-lg font-bold text-oga-blue dark:text-white">Historial</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-oga-gray-100 dark:hover:bg-oga-gray-700 rounded transition"
        >
          <X size={20} />
        </button>
      </div>

      {/* Search */}
      <div className="p-4 border-b dark:border-oga-gray-700">
        <div className="flex items-center bg-oga-gray-100 dark:bg-oga-gray-700 rounded-lg px-3">
          <Search size={16} className="text-oga-gray-400" />
          <input
            type="text"
            placeholder="Buscar historial..."
            value={searchQuery}
            onChange={handleSearch}
            className="flex-1 ml-2 py-2 bg-transparent dark:text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Entries */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="p-4 text-center text-oga-gray-500">Cargando...</div>
        ) : entries.length === 0 ? (
          <div className="p-4 text-center text-oga-gray-500 dark:text-oga-gray-400">
            {searchQuery ? 'No hay resultados' : 'Sin historial'}
          </div>
        ) : (
          entries.map(entry => (
            <div
              key={entry.id}
              className="p-3 border-b dark:border-oga-gray-700 hover:bg-oga-gray-50 dark:hover:bg-oga-gray-700 transition cursor-pointer group"
            >
              <div
                onClick={() => {
                  onNavigate(entry.url);
                  onClose();
                }}
                className="mb-2"
              >
                <p className="font-medium text-sm dark:text-white truncate">{entry.titulo}</p>
                <p className="text-xs text-oga-gray-500 dark:text-oga-gray-400 truncate">
                  {entry.url}
                </p>
              </div>
              <div className="flex items-center justify-between text-xs text-oga-gray-400">
                <span>{new Date(entry.fecha_visita).toLocaleString()}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(entry.id);
                  }}
                  className="p-1 opacity-0 group-hover:opacity-100 hover:bg-oga-red rounded transition"
                >
                  <Trash2 size={14} className="text-red-500" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {entries.length > 0 && (
        <div className="p-4 border-t dark:border-oga-gray-700">
          <button
            onClick={handleClearAll}
            className="w-full py-2 bg-red-500 hover:bg-red-600 text-white rounded transition text-sm"
          >
            Limpiar historial
          </button>
        </div>
      )}
    </div>
  );
};

export default HistoryPanel;

import React, { useState, useEffect } from 'react';
import { Trash2, X, Plus, FolderOpen } from 'lucide-react';
import { BookmarkService } from '../services';

interface Bookmark {
  id: string;
  url: string;
  titulo: string;
  carpeta: string;
}

interface BookmarkPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (url: string) => void;
  currentUrl?: string;
}

const BookmarkPanel: React.FC<BookmarkPanelProps> = ({
  isOpen,
  onClose,
  onNavigate,
  currentUrl = '',
}) => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [folders, setFolders] = useState<string[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newBookmark, setNewBookmark] = useState({
    titulo: '',
    url: currentUrl,
    carpeta: 'Sin carpeta',
  });

  useEffect(() => {
    if (isOpen) {
      loadBookmarks();
    }
  }, [isOpen]);

  const loadBookmarks = async () => {
    setIsLoading(true);
    try {
      const result = await BookmarkService.getAll();
      if (result.success && Array.isArray(result.data)) {
        setBookmarks(result.data);
        const uniqueFolders = [...new Set(result.data.map((b: any) => b.carpeta))] as string[];
        setFolders(uniqueFolders);
      }
    } catch (error) {
      console.error('Error loading bookmarks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddBookmark = async () => {
    if (!newBookmark.titulo.trim()) {
      alert('Ingresa un título');
      return;
    }

    try {
      const result = await BookmarkService.add(
        newBookmark.url,
        newBookmark.titulo,
        newBookmark.carpeta
      );
      if (result.success) {
        loadBookmarks();
        setShowAddForm(false);
        setNewBookmark({ titulo: '', url: currentUrl, carpeta: 'Sin carpeta' });
      }
    } catch (error) {
      console.error('Error adding bookmark:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await BookmarkService.delete(id);
      setBookmarks(bookmarks.filter(b => b.id !== id));
    } catch (error) {
      console.error('Error deleting bookmark:', error);
    }
  };

  const displayedBookmarks =
    selectedFolder === null ? bookmarks : bookmarks.filter(b => b.carpeta === selectedFolder);

  if (!isOpen) return null;

  return (
    <div className="fixed left-0 top-0 h-screen w-80 bg-white dark:bg-oga-gray-800 shadow-lg z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b dark:border-oga-gray-700">
        <h2 className="text-lg font-bold text-oga-green dark:text-oga-green-light">
          Marcadores
        </h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-oga-gray-100 dark:hover:bg-oga-gray-700 rounded transition"
        >
          <X size={20} />
        </button>
      </div>

      {/* Add Button */}
      <div className="p-3 border-b dark:border-oga-gray-700">
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="w-full flex items-center justify-center gap-2 py-2 bg-oga-green hover:bg-oga-green-light text-white rounded transition text-sm"
        >
          <Plus size={16} />
          Agregar marcador
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="p-3 border-b dark:border-oga-gray-700 bg-oga-gray-50 dark:bg-oga-gray-700">
          <input
            type="text"
            placeholder="Título"
            value={newBookmark.titulo}
            onChange={e => setNewBookmark({ ...newBookmark, titulo: e.target.value })}
            className="w-full px-2 py-1 mb-2 border rounded dark:bg-oga-gray-600 dark:text-white text-sm"
          />
          <input
            type="text"
            placeholder="URL"
            value={newBookmark.url}
            onChange={e => setNewBookmark({ ...newBookmark, url: e.target.value })}
            className="w-full px-2 py-1 mb-2 border rounded dark:bg-oga-gray-600 dark:text-white text-sm"
          />
          <input
            type="text"
            placeholder="Carpeta"
            value={newBookmark.carpeta}
            onChange={e => setNewBookmark({ ...newBookmark, carpeta: e.target.value })}
            className="w-full px-2 py-1 mb-2 border rounded dark:bg-oga-gray-600 dark:text-white text-sm"
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddBookmark}
              className="flex-1 py-1 bg-oga-green text-white rounded text-sm hover:bg-oga-green-light transition"
            >
              Guardar
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="flex-1 py-1 bg-oga-gray-300 dark:bg-oga-gray-600 rounded text-sm"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Folders */}
      <div className="p-3 border-b dark:border-oga-gray-700 overflow-x-auto flex gap-2">
        <button
          onClick={() => setSelectedFolder(null)}
          className={`px-3 py-1 rounded text-sm whitespace-nowrap transition ${
            selectedFolder === null
              ? 'bg-oga-green text-white'
              : 'bg-oga-gray-100 dark:bg-oga-gray-700 dark:text-white'
          }`}
        >
          Todos
        </button>
        {folders.map(folder => (
          <button
            key={folder}
            onClick={() => setSelectedFolder(folder)}
            className={`px-3 py-1 rounded text-sm whitespace-nowrap flex items-center gap-1 transition ${
              selectedFolder === folder
                ? 'bg-oga-green text-white'
                : 'bg-oga-gray-100 dark:bg-oga-gray-700 dark:text-white'
            }`}
          >
            <FolderOpen size={14} />
            {folder}
          </button>
        ))}
      </div>

      {/* Bookmarks */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="p-4 text-center text-oga-gray-500">Cargando...</div>
        ) : displayedBookmarks.length === 0 ? (
          <div className="p-4 text-center text-oga-gray-500 dark:text-oga-gray-400">
            Sin marcadores
          </div>
        ) : (
          displayedBookmarks.map(bookmark => (
            <div
              key={bookmark.id}
              className="p-3 border-b dark:border-oga-gray-700 hover:bg-oga-gray-50 dark:hover:bg-oga-gray-700 transition cursor-pointer group"
            >
              <div
                onClick={() => {
                  onNavigate(bookmark.url);
                  onClose();
                }}
                className="mb-2"
              >
                <p className="font-medium text-sm dark:text-white truncate">{bookmark.titulo}</p>
                <p className="text-xs text-oga-gray-500 dark:text-oga-gray-400 truncate">
                  {bookmark.url}
                </p>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-oga-gray-400 text-xs">{bookmark.carpeta}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(bookmark.id);
                  }}
                  className="p-1 opacity-0 group-hover:opacity-100 hover:bg-red-100 rounded transition"
                >
                  <Trash2 size={14} className="text-red-500" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BookmarkPanel;

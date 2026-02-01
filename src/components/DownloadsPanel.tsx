import React from 'react';
import { X, Pause, Play, XCircle, FolderOpen, ExternalLink } from 'lucide-react';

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

interface DownloadsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  downloads: DownloadItemState[];
}

const formatBytes = (bytes: number) => {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let index = 0;
  let value = bytes;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return `${value.toFixed(1)} ${units[index]}`;
};

const DownloadsPanel: React.FC<DownloadsPanelProps> = ({ isOpen, onClose, downloads }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-oga-gray-800 rounded-lg shadow-xl w-[520px] max-h-[480px] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b dark:border-oga-gray-700">
          <h2 className="text-xl font-bold text-oga-blue dark:text-white">Descargas</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-oga-gray-100 dark:hover:bg-oga-gray-700 rounded transition"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {downloads.length === 0 ? (
            <p className="text-sm text-oga-gray-500 dark:text-oga-gray-300">
              No hay descargas activas o recientes.
            </p>
          ) : (
            downloads.map((download) => {
              const progress = download.totalBytes
                ? Math.round((download.receivedBytes / download.totalBytes) * 100)
                : 0;

              return (
                <div
                  key={download.id}
                  className="border border-oga-gray-200 dark:border-oga-gray-700 rounded-lg p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-oga-gray-700 dark:text-white truncate">
                        {download.filename}
                      </p>
                      <p className="text-xs text-oga-gray-500 dark:text-oga-gray-400 truncate">
                        {download.url}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        download.state === 'completed'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200'
                          : download.state === 'interrupted'
                            ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200'
                            : 'bg-oga-blue-light text-white'
                      }`}
                    >
                      {download.state === 'completed'
                        ? 'Completado'
                        : download.state === 'interrupted'
                          ? 'Interrumpido'
                          : download.isPaused
                            ? 'Pausado'
                            : 'Descargando'}
                    </span>
                  </div>

                  <div className="w-full h-2 bg-oga-gray-200 dark:bg-oga-gray-700 rounded">
                    <div
                      className="h-2 bg-oga-green rounded"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-oga-gray-500 dark:text-oga-gray-400">
                    <span>
                      {formatBytes(download.receivedBytes)} / {formatBytes(download.totalBytes)}
                    </span>
                    <span>{progress}%</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => window.electron.invoke(download.isPaused ? 'download:resume' : 'download:pause', download.id)}
                      className="p-2 rounded bg-oga-gray-100 dark:bg-oga-gray-700 hover:bg-oga-gray-200 dark:hover:bg-oga-gray-600"
                      title={download.isPaused ? 'Reanudar' : 'Pausar'}
                    >
                      {download.isPaused ? <Play size={14} /> : <Pause size={14} />}
                    </button>
                    <button
                      onClick={() => window.electron.invoke('download:cancel', download.id)}
                      className="p-2 rounded bg-oga-gray-100 dark:bg-oga-gray-700 hover:bg-oga-gray-200 dark:hover:bg-oga-gray-600"
                      title="Cancelar"
                    >
                      <XCircle size={14} />
                    </button>
                    <button
                      onClick={() => window.electron.invoke('download:open', download.id)}
                      className="p-2 rounded bg-oga-gray-100 dark:bg-oga-gray-700 hover:bg-oga-gray-200 dark:hover:bg-oga-gray-600"
                      title="Abrir archivo"
                      disabled={download.state !== 'completed'}
                    >
                      <ExternalLink size={14} />
                    </button>
                    <button
                      onClick={() => window.electron.invoke('download:showInFolder', download.id)}
                      className="p-2 rounded bg-oga-gray-100 dark:bg-oga-gray-700 hover:bg-oga-gray-200 dark:hover:bg-oga-gray-600"
                      title="Mostrar en carpeta"
                    >
                      <FolderOpen size={14} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default DownloadsPanel;

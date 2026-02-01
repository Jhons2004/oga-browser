import React, { useState } from 'react';
import { X, Trash2, RotateCcw, ArrowLeft } from 'lucide-react';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  onThemeChange: (isDark: boolean) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  darkMode,
  onThemeChange,
}) => {
  const [clearingData, setClearingData] = useState(false);

  const handleClearCache = async () => {
    if (window.confirm('¿Limpiar caché del navegador?')) {
      setClearingData(true);
      try {
        // Aquí implementaremos limpieza de caché
        setTimeout(() => {
          setClearingData(false);
          alert('Caché limpiado');
        }, 1000);
      } catch (error) {
        console.error('Error clearing cache:', error);
        setClearingData(false);
      }
    }
  };

  const handleResetSettings = () => {
    if (window.confirm('¿Restablecer todas las configuraciones?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-oga-gray-800 rounded-lg shadow-xl w-96 max-h-96 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b dark:border-oga-gray-700">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-2 hover:bg-oga-gray-100 dark:hover:bg-oga-gray-700 rounded transition"
              title="Volver al navegador"
            >
              <ArrowLeft size={20} className="text-oga-blue dark:text-white" />
            </button>
            <h2 className="text-xl font-bold text-oga-blue dark:text-white">Configuración</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-oga-gray-100 dark:hover:bg-oga-gray-700 rounded transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Tema */}
          <div className="flex items-center justify-between">
            <label className="font-medium text-oga-gray-700 dark:text-white">Modo Oscuro</label>
            <button
              onClick={() => onThemeChange(!darkMode)}
              className={`px-4 py-2 rounded transition ${
                darkMode
                  ? 'bg-oga-blue text-white'
                  : 'bg-oga-gray-200 dark:bg-oga-gray-700 dark:text-white'
              }`}
            >
              {darkMode ? 'Activado' : 'Desactivado'}
            </button>
          </div>

          <hr className="dark:border-oga-gray-700" />

          {/* Privacidad */}
          <div className="space-y-2">
            <h3 className="font-semibold text-oga-gray-700 dark:text-white">Privacidad</h3>
            
            <button
              onClick={handleClearCache}
              disabled={clearingData}
              className="w-full flex items-center gap-2 py-2 px-3 bg-oga-gray-100 dark:bg-oga-gray-700 dark:text-white rounded hover:bg-oga-gray-200 dark:hover:bg-oga-gray-600 transition disabled:opacity-50"
            >
              <Trash2 size={16} />
              <span>{clearingData ? 'Limpiando...' : 'Limpiar caché'}</span>
            </button>

            <p className="text-xs text-oga-gray-500 dark:text-oga-gray-400">
              Elimina archivos temporales y caché del navegador
            </p>
          </div>

          <hr className="dark:border-oga-gray-700" />

          {/* Información */}
          <div className="space-y-2">
            <h3 className="font-semibold text-oga-gray-700 dark:text-white">Acerca de</h3>
            <div className="text-sm text-oga-gray-600 dark:text-oga-gray-400 space-y-1">
              <p><strong>OGA Browser</strong></p>
              <p>Versión: 0.1.0 (MVP)</p>
              <p>Estado: Desarrollo Activo</p>
              <p className="mt-2 text-xs">
                Navegador de la Oficina Guatemalteca de Acreditación
              </p>
            </div>
          </div>

          <hr className="dark:border-oga-gray-700" />

          {/* Peligro */}
          <div className="space-y-2 pt-2">
            <button
              onClick={handleResetSettings}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-red-500 hover:bg-red-600 text-white rounded transition"
            >
              <RotateCcw size={16} />
              Restablecer Todo
            </button>
            <p className="text-xs text-red-600 dark:text-red-400">
              Esto eliminará todas las configuraciones y datos locales
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;

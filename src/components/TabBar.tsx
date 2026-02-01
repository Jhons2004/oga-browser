import React from 'react';
import { X, Plus } from 'lucide-react';

interface Tab {
  id: string;
  title: string;
  url: string;
  favicon?: string;
}

interface TabBarProps {
  tabs: Tab[];
  activeTabId: string;
  onSelectTab: (id: string) => void;
  onAddTab: () => void;
  onCloseTab: (id: string) => void;
  orientation?: 'horizontal' | 'vertical';
}

const TabBar: React.FC<TabBarProps> = ({
  tabs,
  activeTabId,
  onSelectTab,
  onAddTab,
  onCloseTab,
  orientation = 'horizontal',
}) => {
  const isVertical = orientation === 'vertical';
  return (
    <div
      className={`flex ${isVertical ? 'flex-col w-64 h-full' : 'flex-row items-center'} gap-1 px-2 py-1.5 bg-oga-blue-light dark:bg-oga-gray-700 ${
        isVertical ? 'overflow-y-auto' : 'overflow-x-auto'
      } relative z-50 scrollbar-thin scrollbar-thumb-oga-gray-400 dark:scrollbar-thumb-oga-gray-500`}
    >
      {tabs.map((tab) => (
        <div
          key={tab.id}
          onClick={() => onSelectTab(tab.id)}
          className={`flex items-center gap-2 px-4 py-2 ${
            isVertical ? 'rounded-lg w-full' : 'rounded-t-lg max-w-[200px] min-w-[150px]'
          } cursor-pointer transition-all group ${
            activeTabId === tab.id
              ? 'bg-oga-white dark:bg-oga-gray-800 text-oga-gray-800 dark:text-white shadow-sm'
              : 'bg-oga-blue dark:bg-oga-gray-600 text-white hover:bg-oga-blue-light dark:hover:bg-oga-gray-500'
          }`}
        >
          {tab.favicon && (
            <img src={tab.favicon} alt="" className="w-4 h-4 flex-shrink-0" />
          )}
          <span className="truncate text-sm font-medium flex-1">{tab.title}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCloseTab(tab.id);
            }}
            className={`ml-auto hover:bg-oga-gray-200 dark:hover:bg-oga-gray-500 rounded p-1 transition-colors opacity-0 group-hover:opacity-100 ${
              activeTabId === tab.id ? 'opacity-100' : ''
            }`}
            title="Cerrar pestaña"
          >
            <X size={14} />
          </button>
        </div>
      ))}
      
      {/* Botón agregar pestaña */}
      <button
        onClick={onAddTab}
        className={`${isVertical ? 'w-full' : 'ml-2'} p-2 hover:bg-oga-blue dark:hover:bg-oga-gray-600 rounded transition-colors flex-shrink-0`}
        title="Nueva pestaña (Ctrl+T)"
      >
        <Plus size={18} className="text-white" />
      </button>
    </div>
  );
};

export default TabBar;

# 🏗️ ARQUITECTURA RÁPIDA - OGA BROWSER

## Flujo de Datos

```
┌─────────────────────────────────────────────────────────┐
│                    USUARIO                              │
│                   (Interacciones)                        │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼────────────┐
        │    COMPONENTES REACT    │
        │  App.tsx / Toolbar ...  │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────────┐
        │   IPC Bridge (preload.ts)   │
        │   (Comunicación segura)     │
        └────────────┬────────────────┘
                     │
        ┌────────────▼────────────────┐
        │   Electron Main Process     │
        │   (main.ts)                 │
        └────────────┬────────────────┘
                     │
        ┌────────────▼────────────────┐
        │   IPC Handlers              │
        │ - HistoryHandler.ts         │
        │ - BookmarkHandler.ts        │
        │ - SessionHandler.ts         │
        └────────────┬────────────────┘
                     │
        ┌────────────▼────────────────┐
        │   DatabaseManager.ts        │
        │   (SQLite3)                 │
        └────────────┬────────────────┘
                     │
        ┌────────────▼────────────────┐
        │   oga-browser.db            │
        │   (Base de Datos)           │
        └────────────────────────────┘
```

## Componentes Principales

### 1. **Frontend (React)**
```typescript
App.tsx
├── Toolbar.tsx          (Barra superior)
├── TabBar.tsx           (Gestión de pestañas)
├── WebContent.tsx       (Contenido)
├── HistoryPanel.tsx     (Historial lado derecho)
├── BookmarkPanel.tsx    (Marcadores lado izquierdo)
└── SettingsPanel.tsx    (Configuración modal)
```

### 2. **Backend (Electron)**
```typescript
main.ts                 (Proceso principal)
├── preload.ts         (Puente IPC)
├── database/
│   └── DatabaseManager.ts
└── ipc/
    ├── HistoryHandler.ts
    ├── BookmarkHandler.ts
    └── SessionHandler.ts
```

### 3. **Servicios (React)**
```typescript
services/index.ts
├── HistoryService
│   ├── add()
│   ├── getRecent()
│   ├── search()
│   ├── delete()
│   └── clear()
├── BookmarkService
│   ├── add()
│   ├── getAll()
│   ├── getByFolder()
│   ├── update()
│   └── delete()
└── SessionService
    ├── save()
    ├── getLast()
    └── cleanup()
```

## Flujo de Una Navegación

```
1. Usuario escribe URL en Toolbar
   ↓
2. React dispara onNavigate()
   ↓
3. Se ejecuta handleNavigate() en App.tsx
   ↓
4. Se actualiza el estado de Tab
   ↓
5. WebContent.tsx detecta cambio en tab.url
   ↓
6. Llama a HistoryService.add()
   ↓
7. HistoryService.add() invoca IPC:
   → window.electron.invoke('history:add', {...})
   ↓
8. main.ts recibe en HistoryHandler
   ↓
9. DatabaseManager inserta en SQLite
   ↓
10. Respuesta regresa a React
   ↓
11. componente está actualizado
```

## Flujo de Abrir Historial

```
1. Usuario hace click en icono Historial
   ↓
2. Se ejecuta onHistoryClick()
   ↓
3. Abre HistoryPanel (panel derecho)
   ↓
4. HistoryPanel ejecuta useEffect
   ↓
5. Llama a HistoryService.getRecent()
   ↓
6. Invoca IPC 'history:getRecent'
   ↓
7. HistoryHandler obtiene registros de BD
   ↓
8. Regresa al React (history:getRecent response)
   ↓
9. HistoryPanel renderiza la lista
   ↓
10. Usuario puede buscar, navegar, eliminar
```

## Base de Datos - Tablas

```sql
╔════════════════╗  ╔═════════════════╗
║   USUARIOS     ║  ║   HISTORIAL     ║
╠════════════════╣  ╠═════════════════╣
║ id (PK)        ║  ║ id (PK)         ║
║ nombre         ║  ║ usuario_id (FK) ║
║ email          ║  ║ url             ║
║ tema           ║  ║ titulo          ║
║ fecha_creacion ║  ║ favicon         ║
╚════════════════╝  ║ fecha_visita    ║
                    ╚═════════════════╝

╔═══════════════════╗  ╔═══════════════╗
║   MARCADORES      ║  ║  SESIONES     ║
╠═══════════════════╣  ╠═══════════════╣
║ id (PK)           ║  ║ id (PK)       ║
║ usuario_id (FK)   ║  ║ usuario_id(FK)║
║ url               ║  ║ pestanas (JSON)
║ titulo            ║  ║ fecha_creacion║
║ carpeta           ║  ╚═══════════════╝
║ fecha_creacion    ║
╚═══════════════════╝

╔═══════════════════╗
║   EXTENSIONES     ║
╠═══════════════════╣
║ id (PK)           ║
║ usuario_id (FK)   ║
║ nombre            ║
║ version           ║
║ habilitada        ║
║ ruta_local        ║
║ fecha_instalacion ║
╚═══════════════════╝
```

## Patrones Implementados

### 1. **MVC (Model-View-Controller)**
- **Model**: SQLite (DatabaseManager)
- **View**: Componentes React
- **Controller**: IPC Handlers

### 2. **Singleton**
```typescript
class DatabaseManager {
  private static instance: DatabaseManager;
  
  static getInstance(): DatabaseManager {
    if (!this.instance) {
      this.instance = new DatabaseManager();
    }
    return this.instance;
  }
}
```

### 3. **Service Layer**
```typescript
// React llama a servicios
await HistoryService.add(url, titulo);
// Servicios llaman a IPC
window.electron.invoke('history:add', {...});
```

### 4. **Observer (Event Emitters)**
```typescript
// React usa useState/useEffect
const [historyPanelOpen, setHistoryPanelOpen] = useState(false);
// Cuando cambia, React re-renderiza
```

## Comunicación IPC (Inter-Process Communication)

```
Proceso Renderer (React)          Proceso Principal (Node)
        │                                │
        │  window.electron.invoke()      │
        ├────────────────────────────────►
        │                                │
        │                        HistoryHandler
        │                        DatabaseManager
        │                        SQLite (Response)
        │                                │
        │        IPC Response            │
        ◄────────────────────────────────┤
        │                                │
    setState()              (Ciclo completo)
```

## Variables de Entorno

```
NODE_ENV=development   # Para react-scripts
ELECTRON_IS_DEV=true   # Para electron dev tools
```

## Rutas Importantes

```
Código Fuente:       c:\OGA Navegador\
React:              c:\OGA Navegador\src\
Electron:           c:\OGA Navegador\electron\
Configuración:      c:\OGA Navegador\*.config.js
Base de Datos:      %APPDATA%\OGA Browser\oga-browser.db
```

## Estados en App.tsx

```typescript
tabs[]              // Array de pestañas abiertas
activeTabId         // ID de pestaña actual
darkMode            // boolean (light/dark)
historyPanelOpen    // Panel de historial visible
bookmarkPanelOpen   // Panel de marcadores visible
settingsPanelOpen   // Panel de configuración visible
```

## Event Flow (Ejemplo: Crear Marcador)

```
Usuario llena formulario en BookmarkPanel
        ↓
onAddBookmark() ejecuta
        ↓
BookmarkService.add(url, titulo, carpeta)
        ↓
window.electron.invoke('bookmark:add', {url, titulo, carpeta})
        ↓
IPC entra a BookmarkHandler.register()
        ↓
'bookmark:add' handler genera UUID y llama db.run()
        ↓
DatabaseManager inserta en tabla marcadores
        ↓
Promise resuelve {success: true, id}
        ↓
React recibe respuesta en BookmarkPanel
        ↓
setBookmarks([...bookmarks, newBookmark])
        ↓
Component re-renderiza con nuevo marcador visible
```

## Seguridad

### Context Isolation ✅
```typescript
webPreferences: {
  contextIsolation: true,
  preload: path.join(__dirname, 'preload.js'),
}
```

### IPC Validation ✅
```typescript
const validChannels = [
  'history:add',
  'bookmark:add',
  // ... solo canales permitidos
];
if (validChannels.includes(channel)) {
  return ipcRenderer.invoke(channel, ...args);
}
```

### Sin Node Integration ✅
```typescript
nodeIntegration: false
```

---

**Nota**: Este es un MVP. La arquitectura está diseñada para escalar en futuras versiones (WebView, extensiones, sincronización en nube).

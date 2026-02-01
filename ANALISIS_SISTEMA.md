# 📐 ANÁLISIS DE SISTEMA - OGA BROWSER

## 1. ESPECIFICACIÓN FUNCIONAL

### 1.1 Parámetros de un navegador funcional (fusión Brave + Opera)

> Objetivo: definir parámetros verificables para un navegador **inteligente, optimizado y limpio**, con foco en privacidad (Brave), productividad y UX (Opera), y capacidad de validación técnica del sistema.

#### Parámetros funcionales y de validación

| ID | Parámetro | Descripción | Criterio de validación |
|----|-----------|-------------|------------------------|
| P-001 | Motor de renderizado | Basado en Chromium (Blink + V8) sin telemetría innecesaria. | Identificar build flags y validar ausencia de endpoints de telemetría en tráfico de red. |
| P-002 | Compatibilidad web total | Soporte HTML5, CSS3, JS ES2022+, WebGL, WebGPU*, WebRTC, WASM, PWA, Service Workers, WebSockets, HTTP/2-3. | Pasar suites Web Platform Tests clave y pruebas internas de compatibilidad. |
| P-003 | Bloqueo nativo de ads/trackers | Filtrado a nivel de red con listas actualizables (EasyList, EasyPrivacy). | Métrica de carga: reducción >30% de requests en sitios con ads. |
| P-004 | Antifingerprinting | Randomización/mitigación de fingerprinting (Canvas, Audio, Fonts). | Herramientas de fingerprinting reportan reducción de entropía. |
| P-005 | Gestión de memoria | Suspensión de pestañas inactivas + liberación agresiva de recursos. | RAM base < 500 MB y ahorro >25% tras suspensión. |
| P-006 | Limpieza de caché en 1 clic | Botón único que elimina **caché HTTP, storage, cookies, IndexedDB, SW y archivos temporales**. | Verificar borrado completo en rutas de caché y storage por perfil. |
| P-007 | Extensiones (Manifest V3) | Soporte MV3 + permisos granulares por sitio. | Instalar extensión, permitir solo en dominio específico y validar bloqueo en otros dominios. |
| P-008 | Workspaces / Perfiles aislados | Contenedores por contexto (Trabajo/Universidad/etc.). | Sesiones separadas: dos cuentas del mismo servicio sin colisión. |
| P-009 | Navegación vertical + árbol | Pestañas verticales con grupos jerárquicos. | Abrir 20+ pestañas con agrupación y reordenamiento estable. |
| P-010 | UI minimalista | Barra inteligente, ocultar `https://` y `www` manteniendo indicador de seguridad. | Visualización limpia y TLS visible en estado seguro. |
| P-011 | DevTools avanzadas | DevTools desacoplables con simulación móvil y edición en vivo. | Dock/undock + device emulation funcional. |
| P-012 | Descargas seguras | Gestor con verificación de integridad y permisos. | Alertas ante archivos sospechosos, historial de descargas. |
| P-013 | Sincronización E2EE | Historial, marcadores, sesiones cifrados extremo a extremo. | Servidor no puede descifrar datos sin llave local. |
| P-014 | Integración UX Opera | Sidebar de herramientas (mensajería, notas, VPN*) y atajos de productividad. | Sidebar configurable y atajos operativos. |
| P-015 | Gestión de privacidad | Controles de cookies, permisos por sitio, anti-tracking. | Panel de permisos por sitio + métricas de bloqueo. |
| P-016 | Seguridad de procesos | Sandbox por pestaña y aislamiento de renderer. | Fallo en una pestaña no derriba el navegador. |
| P-017 | Actualizaciones seguras | Auto-update con firma de paquetes. | Verificación de firma antes de instalar. |

> *WebGPU/VPN dependen del soporte del runtime Electron/Chromium y políticas de seguridad del entorno.

#### Parámetros no funcionales mínimos

| ID | Parámetro | Métrica objetivo |
|----|-----------|-----------------|
| NPF-001 | Tiempo de arranque | < 3 segundos |
| NPF-002 | Consumo RAM base | < 500 MB |
| NPF-003 | Uso CPU en idle | < 5% |
| NPF-004 | Estabilidad | 99.5% uptime |
| NPF-005 | Seguridad TLS | TLS 1.2+ |
| NPF-006 | Compatibilidad SO | Win/Mac/Linux |

#### Alcance mínimo para validar el sistema

1. Navegación funcional HTTP/HTTPS con renderizado estable.
2. Bloqueo nativo activado y medible.
3. Botón de **limpieza total de caché** operando sobre todas las capas de almacenamiento.
4. Soporte de extensiones MV3 con permisos por dominio.
5. Workspaces con sesiones aisladas y persistentes.
6. Pestañas verticales con agrupación jerárquica.

### Requerimientos Funcionales (RF)

| ID | Descripción | Prioridad |
|----|------------|-----------|
| RF-001 | Navegación HTTP/HTTPS | Alta |
| RF-002 | Gestor de pestañas | Alta |
| RF-003 | Historial de navegación | Alta |
| RF-004 | Gestor de marcadores | Media |
| RF-005 | Sistema de extensiones | Media |
| RF-006 | Modo oscuro/claro | Alta |
| RF-007 | Caché de contenido | Media |
| RF-008 | Gestor de descargas | Media |
| RF-009 | Control de privacidad | Alta |
| RF-010 | Sincronización en nube | Baja |

### Requerimientos No Funcionales (RNF)

| ID | Descripción | Métrica |
|----|------------|---------|
| RNF-001 | Performance | ≥ 60 FPS |
| RNF-002 | Uso de memoria | < 500 MB (base) |
| RNF-003 | Tiempo startup | < 3 segundos |
| RNF-004 | Compatibilidad | Win/Mac/Linux |
| RNF-005 | Seguridad | TLS 1.2+ |
| RNF-006 | Disponibilidad | 99.5% uptime |

---

## 2. ANÁLISIS DE CASOS DE USO

### CU-001: Navegar a un Sitio Web

```
Actor: Usuario
Precondición: Navegador abierto
Flujo Principal:
  1. Usuario ingresa URL en barra de dirección
  2. Sistema valida y normaliza URL
  3. Se establece conexión HTTP/HTTPS
  4. Página se renderiza
  5. Favicon y título se actualizan
Excepción: URL inválida → mostrar error
```

### CU-002: Gestionar Pestañas

```
Actor: Usuario
Flujo: 
  1. Usuario hace clic en "+" para nueva pestaña
  2. Sistema crea nueva pestaña con about:blank
  3. Usuario navega en la pestaña activa
  4. Usuario puede cerrar pestaña con X
```

### CU-003: Cambiar Tema

```
Actor: Usuario
Flujo:
  1. Usuario hace clic en icono Sol/Luna
  2. Sistema alterna entre light/dark mode
  3. CSS aplica nuevos colores
  4. Preferencia se guarda en localStorage
```

---

## 3. ARQUITECTURA DE DATOS

### Diagrama ER (Entidad-Relación)

```
┌─────────────┐         ┌──────────────┐
│   USUARIO   │         │   SESSIÓN    │
├─────────────┤         ├──────────────┤
│ id (PK)     │────────→│ id (PK)      │
│ nombre      │    1:N  │ usuario_id   │
│ email       │         │ fecha_inicio │
│ preferencias│         │ fecha_fin    │
└─────────────┘         └──────────────┘

┌──────────────┐        ┌──────────────┐
│  HISTORIAL   │        │  MARCADORES  │
├──────────────┤        ├──────────────┤
│ id (PK)      │        │ id (PK)      │
│ usuario_id   │        │ usuario_id   │
│ url          │        │ url          │
│ titulo       │        │ titulo       │
│ fecha_visita │        │ carpeta      │
│ favicon      │        │ fecha_creado │
└──────────────┘        └──────────────┘

┌──────────────┐        ┌──────────────┐
│ EXTENSIÓN    │        │  PERMISO     │
├──────────────┤        ├──────────────┤
│ id (PK)      │────────→│ id (PK)      │
│ usuario_id   │   1:N   │ extension_id │
│ nombre       │         │ tipo         │
│ version      │         │ estado       │
│ habilitada   │         │ fecha_otorgado
└──────────────┘         └──────────────┘
```

### Esquema SQLite

```sql
CREATE TABLE usuarios (
  id TEXT PRIMARY KEY,
  nombre TEXT,
  email TEXT UNIQUE,
  fecha_creacion TIMESTAMP,
  tema TEXT DEFAULT 'light'
);

CREATE TABLE historial (
  id TEXT PRIMARY KEY,
  usuario_id TEXT REFERENCES usuarios(id),
  url TEXT NOT NULL,
  titulo TEXT,
  favicon BLOB,
  fecha_visita TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
);

CREATE TABLE marcadores (
  id TEXT PRIMARY KEY,
  usuario_id TEXT REFERENCES usuarios(id),
  url TEXT NOT NULL,
  titulo TEXT,
  carpeta TEXT DEFAULT 'Sin carpeta',
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(usuario_id) REFERENCES usuarios(id)
);

CREATE TABLE extensiones (
  id TEXT PRIMARY KEY,
  usuario_id TEXT REFERENCES usuarios(id),
  nombre TEXT NOT NULL,
  version TEXT,
  habilitada BOOLEAN DEFAULT true,
  ruta_local TEXT,
  fecha_instalacion TIMESTAMP
);

CREATE TABLE permisos (
  id TEXT PRIMARY KEY,
  extension_id TEXT REFERENCES extensiones(id),
  tipo TEXT NOT NULL,
  estado TEXT DEFAULT 'pendiente',
  fecha_otorgado TIMESTAMP,
  FOREIGN KEY(extension_id) REFERENCES extensiones(id)
);
```

---

## 4. ARQUITECTURA DE COMPONENTES

### Capa de Presentación (Frontend)

```typescript
// Componentes principales
App.tsx
  ├── Toolbar.tsx (navegación, búsqueda)
  ├── TabBar.tsx (gestión de pestañas)
  ├── WebContent.tsx (contenido web)
  ├── SettingsPanel.tsx (configuración)
  └── ThemeProvider.tsx (tema global)

// Servicios
services/
  ├── HistoryService.ts
  ├── BookmarkService.ts
  ├── ExtensionService.ts
  └── DownloadService.ts

// Store (Estado Global)
store/
  └── AppContext.ts
```

### Capa de Aplicación

```typescript
// IPC Handlers
electron/
  ├── main.ts
  ├── preload.ts
  └── ipc/
      ├── historyHandler.ts
      ├── bookmarkHandler.ts
      └── extensionHandler.ts

// API Manager
api/
  ├── NetworkManager.ts
  ├── CacheManager.ts
  └── SecurityManager.ts
```

### Capa de Persistencia

```
Database:
  └── oga-browser.db (SQLite)
     ├── usuarios
     ├── historial
     ├── marcadores
     ├── extensiones
     └── permisos

FileSystem:
  └── ~/.oga-browser/
     ├── extensions/
     ├── cache/
     ├── downloads/
     └── user-data/
```

---

## 5. FLUJO DE DATOS

### Secuencia de Navegación

```
Usuario escribe URL
       ↓
[Validar URL]
       ↓
[Normalizar (agregar https://)]
       ↓
[Realizar solicitud HTTP]
       ↓
[Renderizar HTML/CSS/JS]
       ↓
[Extraer Favicon y Título]
       ↓
[Guardar en Historial]
       ↓
[Mostrar en pantalla]
```

### Flujo de Gestión de Temas

```
Usuario hace clic en icono
       ↓
[Leer preferencia actual]
       ↓
[Alternar light/dark]
       ↓
[Aplicar clase 'dark' a <html>]
       ↓
[Tailwind aplica estilos CSS]
       ↓
[Guardar en localStorage]
       ↓
[Persistir en BD]
```

---

## 6. DIAGRAMA DE MÁQUINA DE ESTADOS

### Estados de una Pestaña

```
       ┌──────────┐
       │  BLANCO  │
       └─────┬────┘
             │ usuario navega
       ┌─────▼──────────┐
       │  CARGANDO      │
       │  (spinner)     │
       └──┬──────────┬──┘
          │ error   │ ok
   ┌──────▼─┐   ┌───▼──────┐
   │ ERROR  │   │ CARGADO  │
   └────────┘   └──────────┘
```

---

## 7. PATRONES DE DISEÑO IMPLEMENTADOS

### 1. **Patrón MVC**
- **Model**: Datos en SQLite
- **View**: Componentes React
- **Controller**: IPC handlers en Electron

### 2. **Patrón Singleton**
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

### 3. **Patrón Observer**
```typescript
// EventEmitter para cambios de estado
class TabManager extends EventEmitter {
  addTab() { this.emit('tab-added'); }
  removeTab() { this.emit('tab-removed'); }
}
```

### 4. **Patrón Factory**
```typescript
class ComponentFactory {
  createWebView(config): WebView {
    // Crear WebView con configuración
  }
}
```

---

## 8. MATRIZ DE TRAZABILIDAD

| RF | Componente | Prioridad | Estado |
|----|-----------|-----------|--------|
| RF-001 | WebContent.tsx | Alta | ✅ MVP |
| RF-002 | TabBar.tsx | Alta | ✅ MVP |
| RF-003 | HistoryService.ts | Alta | 🔄 Fase 2 |
| RF-004 | BookmarkService.ts | Media | 🔄 Fase 2 |
| RF-005 | ExtensionService.ts | Media | 🔄 Fase 3 |
| RF-006 | ThemeProvider.tsx | Alta | ✅ MVP |
| RF-007 | CacheManager.ts | Media | 🔄 Fase 2 |
| RF-008 | DownloadService.ts | Media | 🔄 Fase 2 |
| RF-009 | SecurityManager.ts | Alta | 🔄 Fase 2 |
| RF-010 | SyncService.ts | Baja | 🔄 Fase 4 |

---

## 9. ANÁLISIS DE RIESGOS

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|-------------|--------|-----------|
| Performance degradado | Media | Alto | Profiling y optimización de renderizado |
| Vulnerabilidades XSS | Baja | Crítico | Content Security Policy, sanitización |
| Incompatibilidad sitios | Media | Medio | Testing exhaustivo, user agent spoofing |
| Fugas de memoria | Media | Alto | Memory leaks detection, garbage collection |
| Extensiones maliciosas | Baja | Crítico | Sandboxing, permisos granulares, auditoría |

---

## 10. PLAN DE TESTING

### Nivel Unitario
```
- Test de componentes React (Jest + React Testing Library)
- Test de servicios (Mock de IPC)
- Test de utilidades (validación de URL, etc.)
```

### Nivel de Integración
```
- Test de flujos IPC (Electron <-> React)
- Test de acceso a BD
- Test de navegación web
```

### Nivel de Sistema
```
- Test e2e (Cypress/Playwright)
- Test de interfaz usuario
- Test de rendimiento
```

### Nivel de Aceptación
```
- Test de caja gris (usuario + tester)
- Test de compatibilidad (Win/Mac/Linux)
- Test de seguridad (OWASP)
```

---

## 11. MÉTRICAS Y KPIs

```
Rendimiento:
- FPS: Objetivo ≥ 60 FPS en navegación
- Memoria: < 500 MB con 10 pestañas
- CPU: < 30% en reposo

Calidad:
- Cobertura de tests: ≥ 80%
- Bugs críticos: 0
- Warnings de consola: 0

Usuario:
- Tiempo startup: < 3s
- Responsividad: < 100ms de latencia
- Compatibilidad: 95%+ sitios populares
```

---

## 12. ROADMAP DE DESARROLLO

```
Q1 2026:
- ✅ Interfaz MVP
- ✅ Navegación básica
- 🔄 Historial y marcadores

Q2 2026:
- 🔄 Sistema de extensiones
- 🔄 Gestor de privacidad
- 🔄 Optimización performance

Q3 2026:
- 🔄 Sincronización en nube
- 🔄 Testing exhaustivo
- 🔄 Auditoría de seguridad

Q4 2026:
- 🔄 Lanzamiento público (v1.0)
- 🔄 Distribución
- 🔄 Soporte a usuarios
```

---

**Documento generado**: 2026-01-19
**Versión**: 0.1.0 (MVP)
**Estado**: En Desarrollo

# OGA Browser v0.1.0 (MVP + Fase 2)

Navegador propio de la Oficina Guatemalteca de Acreditación con arquitectura moderna, colores corporativos, gestión de datos y modo oscuro.

---

## 🚀 INICIO RÁPIDO

### Para Ejecutar:

**Opción 1 (Más fácil):**
1. Doble click en `start.bat`
2. Espera 10-15 segundos
3. ¡OGA Browser abre automáticamente!

**Opción 2 (Terminal):**
```powershell
npm start
```

### Para Probar:
Ver [PROBAR.md](PROBAR.md) - Guía completa de testing con Google.com

---

## ✨ Características Implementadas

### Fase 1: Interfaz y Navegación
- ✅ Interfaz tipo Brave con colores OGA (azul #003d82, verde #00a651, blanco)
- ✅ Gestor de pestañas (crear, cerrar, cambiar)
- ✅ Barra de dirección con validación y normalización de URLs
- ✅ Controles de navegación (atrás, adelante, recargar, inicio)
- ✅ Modo oscuro/claro con Tailwind CSS
- ✅ Página de inicio con características destacadas
- ✅ Iconos con lucide-react

### Fase 2: Persistencia y Datos
- ✅ Base de datos SQLite con tablas para historial, marcadores, sesiones, extensiones
- ✅ **Historial de navegación**
  - Guarda automáticamente URLs visitadas
  - Panel de historial con búsqueda en tiempo real
  - Eliminar entradas individuales o limpiar todo
  - Recuperar URL haciendo click en historial

- ✅ **Marcadores (Bookmarks)**
  - Crear marcadores con título, URL y carpeta
  - Organización por carpetas
  - Panel de marcadores con filtrado
  - Navegar directamente desde marcador

- ✅ **Sesiones**
  - Guarda pestañas abiertas automáticamente
  - Recuperación de sesión (próxima versión)

- ✅ **Configuración**
  - Panel de configuración
  - Toggle para modo oscuro
  - Limpiar caché
  - Información de versión
  - Opción de reset completo

## 🛠️ Stack Tecnológico

```
Frontend:      React 18 + TypeScript
Estilos:       Tailwind CSS + CSS Personalizado
Desktop:       Electron 27
Base de Datos: SQLite 3
Iconos:        Lucide React
Build Tool:    Create React App + Electron Builder
```

## 🚀 Instalación y Ejecución

### Prerequisitos
- Node.js 16+ 
- npm 8+

### Instalación
```bash
cd "c:\OGA Navegador"
npm install
```

### Desarrollo (Ambas ventanas: React + Electron)
```bash
npm start
```
Abre automáticamente:
- React Dev Server: http://localhost:3000
- Electron Window: http://localhost:3000

### Build para Producción
```bash
npm run build
```

## 📁 Estructura del Proyecto

```
oga-browser/
├── electron/
│   ├── main.ts                 # Proceso principal Electron
│   ├── preload.ts              # Puente seguro IPC
│   ├── database/
│   │   └── DatabaseManager.ts  # Gestor de SQLite
│   └── ipc/
│       ├── HistoryHandler.ts   # Handlers de historial
│       ├── BookmarkHandler.ts  # Handlers de marcadores
│       └── SessionHandler.ts   # Handlers de sesiones
├── src/
│   ├── components/
│   │   ├── App.tsx             # Componente principal
│   │   ├── Toolbar.tsx         # Barra de navegación
│   │   ├── TabBar.tsx          # Gestor de pestañas
│   │   ├── WebContent.tsx      # Contenido web
│   │   ├── HistoryPanel.tsx    # Panel de historial
│   │   ├── BookmarkPanel.tsx   # Panel de marcadores
│   │   └── SettingsPanel.tsx   # Panel de configuración
│   ├── services/
│   │   └── index.ts            # Servicios (History, Bookmark, Session)
│   ├── styles/
│   │   └── globals.css         # Estilos globales
│   └── index.tsx               # Entry point
├── public/
│   └── index.html              # HTML principal
├── package.json                # Dependencias
├── tsconfig.json               # Configuración TypeScript
├── tailwind.config.js          # Tema OGA
├── postcss.config.js           # Procesador CSS
├── ANALISIS_SISTEMA.md         # Análisis técnico completo
├── PLAN_PRUEBAS.md             # Plan de pruebas (caja gris)
└── README.md                   # Este archivo
```

## 📊 Base de Datos

SQLite se almacena en:
```
Windows: %APPDATA%\OGA Browser\oga-browser.db
Mac:     ~/Library/Application Support/OGA Browser/oga-browser.db
Linux:   ~/.config/OGA Browser/oga-browser.db
```

### Esquema de BD
```sql
-- Usuarios
usuarios (id, nombre, email, tema)

-- Historial de navegación
historial (id, usuario_id, url, titulo, favicon, fecha_visita)

-- Marcadores
marcadores (id, usuario_id, url, titulo, carpeta, fecha_creacion)

-- Sesiones (para restaurar pestañas)
sesiones (id, usuario_id, pestanas JSON, fecha_creacion)

-- Extensiones
extensiones (id, usuario_id, nombre, version, habilitada)
```

## 🎨 Sistema de Colores OGA

```
Primario:    #003d82 (Azul OGA)
Primario L:  #0066b3 (Azul claro)
Secundario:  #00a651 (Verde OGA)
Secundario L: #33b880 (Verde claro)
Neutral:     #ffffff (Blanco)
Dark BG:     #111827 (Gris muy oscuro)
Dark Card:   #1f2937 (Gris oscuro)
```

## 🔐 Seguridad

- Context Isolation habilitado en Electron
- Preload script con validación de canales IPC
- Sin nodeIntegration
- Content Security Policy (próximas versiones)

## 📋 Historial de Cambios

### v0.1.0 (Fase 1 + Fase 2) - 2026-01-19
- ✅ Interfaz visual con colores OGA
- ✅ Gestor de pestañas
- ✅ Base de datos SQLite
- ✅ Historial de navegación
- ✅ Marcadores (Bookmarks)
- ✅ Configuración
- ✅ Modo oscuro/claro

### v0.2.0 (Próximo - Fase 3)
- 🔄 WebView para navegación web real
- 🔄 Caché de contenido
- 🔄 Descargas
- 🔄 Privacidad avanzada

### v0.3.0 (Fase 4)
- 🔄 Sistema de extensiones tipo Chrome
- 🔄 Sincronización en nube
- 🔄 Auditoría de seguridad

## 🧪 Testing

Ver [PLAN_PRUEBAS.md](PLAN_PRUEBAS.md) para:
- Plan completo de pruebas (Fase 1 + Fase 2)
- Casos de prueba específicos
- Matriz de trazabilidad
- Formato para reportar defectos

### Ejecutar pruebas unitarias
```bash
npm test
```

## 🐛 Reportar Problemas

Si encuentras errores durante las pruebas:
1. Abre Dev Tools: `F12`
2. Revisa la consola para mensajes de error
3. Captura screenshot
4. Reporta con pasos para reproducir

## 📖 Documentación

- [ANALISIS_SISTEMA.md](ANALISIS_SISTEMA.md) - Especificación técnica completa
- [PLAN_PRUEBAS.md](PLAN_PRUEBAS.md) - Casos de prueba y escenarios
- Comentarios en código con explicaciones de lógica clave

## 🤝 Contribuciones

Este es un proyecto de OGA. Para contribuir:
1. Crea rama desde `main`
2. Realiza cambios
3. Prueba localmente
4. Envía PR con descripción

## 📄 Licencia

Propiedad intelectual de OGA - Oficina Guatemalteca de Acreditación

## 👥 Equipo

- **Proyecto**: OGA Browser MVP
- **Versión**: 0.1.0
- **Estado**: Desarrollo Activo
- **Inicio**: 2026-01-19

---

**¡Listo para probar!** Ejecuta `npm start` para iniciar el navegador.


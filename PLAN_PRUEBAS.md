# 📋 PLAN DE PRUEBAS - FASE 1 Y FASE 2

## FASE 1: Interfaz y Navegación Básica

### PT-1.1: Verificación Visual
- [ ] **Colores OGA**: Verifica que los colores sean azul (#003d82), verde (#00a651), blanco
- [ ] **Modo Oscuro**: Alterna light/dark mode y comprueba contraste
- [ ] **Responsive**: Redimensiona ventana, verifica que se adapte bien
- [ ] **Iconos**: Todos los iconos visibles y en el tamaño correcto

### PT-1.2: Gestor de Pestañas
- [ ] **Crear pestaña**: Click en "+" abre nueva pestaña con "Nueva pestaña"
- [ ] **Cerrar pestaña**: Click en X cierra la pestaña correctamente
- [ ] **Cambiar pestaña**: Click en otra pestaña la activa (cambia color)
- [ ] **Múltiples pestañas**: Crea 5+ pestañas, verifica comportamiento

### PT-1.3: Barra de Dirección
- [ ] **Ingreso de URL**: Escribe URL y presiona Enter
- [ ] **Normalización HTTPS**: Si escribes "google.com" debe agregar https://
- [ ] **URL vacía**: No debería permitir navegar con URL vacía
- [ ] **Placeholder**: Muestra texto "Buscar o escribir dirección web"

### PT-1.4: Controles de Navegación
- [ ] **Botón Home**: Click abre página de inicio
- [ ] **Botón Atrás**: Deshabilitado si no hay historial anterior
- [ ] **Botón Adelante**: Deshabilitado si no hay historial siguiente
- [ ] **Botón Recargar**: Recarga la página actual

### PT-1.5: Página de Inicio (about:blank)
- [ ] **Título OGA Browser**: Visible y centrado
- [ ] **Subtítulo**: "Oficina Guatemalteca de Acreditación"
- [ ] **Características**: Muestra 3 tarjetas (Rápido, Seguro, Privado)
- [ ] **Colores**: Usan colores OGA

---

## FASE 2: Persistencia y Gestión de Datos

### PT-2.1: Historial
- [ ] **Agregar historial**: Navega a una URL, se guarda en BD
- [ ] **Ver historial**: Click en icono Historia abre panel derecho
- [ ] **Listar historial**: Muestra URLs recientes con títulos
- [ ] **Buscar historial**: Ingresa texto, filtra resultados
- [ ] **Eliminar entrada**: Click en X elimina del historial
- [ ] **Limpiar historial**: Botón "Limpiar historial" elimina todo
- [ ] **Persistencia**: Cierra y reabre app, historial permanece

### PT-2.2: Marcadores
- [ ] **Crear marcador**: Click en + abre formulario
- [ ] **Guardar marcador**: Ingresa título y URL, se guarda
- [ ] **Ver marcadores**: Click en icono Bookmark abre panel izquierdo
- [ ] **Listar marcadores**: Muestra todos con carpeta asignada
- [ ] **Filtrar por carpeta**: Selecciona carpeta, filtra marcadores
- [ ] **Eliminar marcador**: Click en X lo elimina
- [ ] **Navegar desde marcador**: Click abre la URL
- [ ] **Persistencia**: Cierra app, marcadores permanecen

### PT-2.3: Sesiones (Recuperación de Pestañas)
- [ ] **Guardar sesión**: App guarda pestañas abiertas automáticamente
- [ ] **Recuperar sesión**: (Próximo MVP) debería restaurar pestañas

### PT-2.4: Base de Datos SQLite
- [ ] **Archivo DB**: Verifica que oga-browser.db existe en %APPDATA%
- [ ] **Tablas creadas**: usuario, historial, marcadores, extensiones
- [ ] **Integridad datos**: Los datos persisten entre sesiones
- [ ] **Sin errores SQL**: No hay mensajes de error en consola

### PT-2.5: Panel de Historial
- [ ] **Apertura/cierre**: Abre y cierra sin problemas
- [ ] **Visualización**: Muestra lista scrolleable de URLs
- [ ] **Búsqueda en tiempo real**: Filtra mientras escribes
- [ ] **Timestamp**: Muestra fecha/hora de visita
- [ ] **Overlay**: No interfiere con contenido web

### PT-2.6: Panel de Marcadores
- [ ] **Apertura/cierre**: Abre y cierra sin problemas
- [ ] **Formulario**: Campos de título, URL, carpeta funcionales
- [ ] **Carpetas**: Muestra carpetas como pestañitas
- [ ] **Selección carpeta**: Filtra marcadores por carpeta
- [ ] **Edición**: Permitir editar título/URL (si aplica)

---

## FASE 2.5: Configuración

### PT-2.7: Panel de Configuración
- [ ] **Apertura**: Click en engranaje abre modal de configuración
- [ ] **Tema**: Toggle "Modo Oscuro" funciona
- [ ] **Caché**: Botón "Limpiar caché" limpia datos
- [ ] **Información**: Muestra versión y descripción
- [ ] **Reset**: Botón de reset pide confirmación
- [ ] **Cierre**: Click en X o fuera cierra panel

---

## CASOS DE PRUEBA COMBINADOS (Caja Gris)

### CPT-1: Flujo Completo de Navegación
```
1. Abre navegador
2. Escribe "google.com" en barra
3. Presiona Enter
4. Verifica que se agregó al historial
5. Escribe "github.com" en nueva pestaña
6. Verifica que tiene 2 pestañas
7. Crea marcador actual
8. Abre panel de marcadores, verifica que está ahí
9. Abre panel historial, verifica ambas URLs
10. Busca "github" en historial
11. Click en resultado navega a GitHub
12. Cierra pestaña GitHub, solo queda Google
```

### CPT-2: Gestión de Datos con Dark Mode
```
1. Habilita modo oscuro
2. Navega a 3 sitios diferentes
3. Abre historial (panel derecho)
4. Verifica colores oscuros correcto
5. Busca en historial
6. Crea 2 marcadores
7. Abre panel marcadores (izquierdo)
8. Verifica colores oscuros
9. Cambia a light mode
10. Verifica que historial y marcadores se ven bien en claro
```

### CPT-3: Límites y Errores
```
1. Intenta ingresar URL inválida (no iniciada con http/https)
2. Intenta navegar con barra de dirección vacía
3. Crea múltiples pestañas (10+) y cierra algunas
4. Crea marcador sin título
5. Elimina todo el historial y verifica mensaje "Sin historial"
6. Cierra app con múltiples pestañas
7. Reabre app y verifica estado anterior
```

### CPT-4: Performance
```
1. Abre 20 pestañas
2. Mide tiempo de respuesta UI
3. Abre panel de historial con 100+ entradas
4. Busca en historial (verifica que es fluida)
5. Abre panel de marcadores con 50+ marcadores
6. Cambia tema rápidamente 10 veces
```

---

## MATRIZ DE TRAZABILIDAD - PRUEBAS

| ID Prueba | Requisito | Componente | Estado |
|-----------|-----------|-----------|--------|
| PT-1.1 | RNF-001 (Visual) | App.tsx | 🔄 |
| PT-1.2 | RF-002 | TabBar.tsx | 🔄 |
| PT-1.3 | RF-001 | Toolbar.tsx | 🔄 |
| PT-1.4 | RF-001 | Toolbar.tsx | 🔄 |
| PT-1.5 | RF-001 | WebContent.tsx | 🔄 |
| PT-2.1 | RF-003 | HistoryPanel.tsx | 🔄 |
| PT-2.2 | RF-004 | BookmarkPanel.tsx | 🔄 |
| PT-2.3 | RF-009 | SessionHandler.ts | 🔄 |
| PT-2.4 | RNF-002 | DatabaseManager.ts | 🔄 |
| PT-2.5 | RF-003 | HistoryPanel.tsx | 🔄 |
| PT-2.6 | RF-004 | BookmarkPanel.tsx | 🔄 |
| PT-2.7 | RF-006 | SettingsPanel.tsx | 🔄 |
| CPT-1 | RF-001,002,003,004 | Flujo completo | 🔄 |
| CPT-2 | RF-006 | Tema + Data | 🔄 |
| CPT-3 | Manejo de errores | Validaciones | 🔄 |
| CPT-4 | RNF-001 | Performance | 🔄 |

---

## REPORTE DE DEFECTOS ENCONTRADOS

### [Formato de Defecto]
```
ID: DEF-XXX
Título: [Breve descripción]
Severidad: [Crítica/Alta/Media/Baja]
Pasos para reproducir:
  1. ...
  2. ...
Resultado esperado: ...
Resultado actual: ...
Evidencia: [Screenshots/Video]
Fecha: [Cuando se encontró]
Estado: [Abierto/Cerrado/En Revisión]
```

### Defectos encontrados:
(Aquí irán los hallazgos durante las pruebas)

---

## RESUMEN DE EJECUCIÓN

**Fecha de Inicio**: 2026-01-19
**Fecha de Cierre**: [Por determinar]
**Ejecutor**: [Tu nombre]
**Total Casos**: 16+
**Pasados**: 0/16
**Fallidos**: 0/16
**Pendientes**: 16/16
**Tasa de Éxito**: 0%

---

## NOTAS FINALES

- Verifica que NodeJS y npm estén actualizados
- Ejecuta `npm install` si hay cambios
- Usa las dev tools (F12) para verificar errores en consola
- Captura screenshots de cualquier anomalía
- Reporta defectos con pasos claros de reproducción

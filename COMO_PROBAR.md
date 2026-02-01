# 🧪 GUÍA PRÁCTICA: CÓMO PROBAR OGA BROWSER COMO APLICACIÓN

## ⚠️ LO QUE Viste Antes (INCORRECTO)

Intentaste acceder a `localhost:3000` **en un navegador Chrome normal**:
```
❌ INCORRECTO: Abriste Chrome → localhost:3000
   Resultado: "This site can't be reached"
```

**POR QUÉ FALLÓ**: OGA Browser es una **aplicación Electron** (programa de escritorio), no un sitio web.

---

## ✅ FORMA CORRECTA DE PROBAR

OGA Browser es un **programa independiente** que se ejecuta así:

```
Paso 1: Iniciar el programa
        ↓
        npm start (desde PowerShell)
        ↓
Paso 2: Se abre ventana Electron automáticamente
        ↓
        ✅ AQUÍ PRUEBAS LA APP
        ↓
Paso 3: No entres en navegador Chrome
        ✅ La app ES el navegador
```

---

## 🚀 PASOS PARA EJECUTAR (CORRECTO)

### Opción A: PowerShell (Recomendado)

1. **Abre PowerShell** en `c:\OGA Navegador`
2. **Ejecuta**:
   ```powershell
   cd "c:\OGA Navegador"
   npm start
   ```
3. **Espera 10-15 segundos** a que diga "✔ Electron app started"
4. **Se abrirá automáticamente una ventana** con OGA Browser

### Opción B: Script automático

1. **Ejecuta** el script:
   ```powershell
   powershell -ExecutionPolicy Bypass -File "c:\OGA Navegador\iniciar-oga.ps1"
   ```
2. **Se abrirá automáticamente** sin intervención

---

## 🧪 QUÉ VERÁS AL ABRIRSE

```
┌──────────────────────────────────────┐
│         OGA BROWSER WINDOW            │
├──────────────────────────────────────┤
│  [◄ ► ↻]  Barra de dirección   [🌙⚙️]│  ← Toolbar azul
├──────────────────────────────────────┤
│  [Nueva pestaña] [+]                 │  ← TabBar
├──────────────────────────────────────┤
│                                       │
│    Bienvenido a OGA Browser          │
│    - Rápido                          │
│    - Seguro                          │
│    - Privado                         │
│                                       │
└──────────────────────────────────────┘
```

---

## 🔍 CÓMO PROBAR CON GOOGLE

### Prueba 1: Navegar a Google

1. **En la barra de dirección**, escribe:
   ```
   google.com
   ```

2. **Presiona Enter**

3. **¿Qué pasará?**
   - ✅ Se agregará a tu historial automáticamente
   - ⚠️ No cargará el sitio real (Fase 3 no implementada)
   - ✅ Mostrará: "Navegador en desarrollo"

### Prueba 2: Ver en Historial

1. **Haz click en el botón ⏱️ (Historial)** en el toolbar
2. **Se abre un panel en la derecha**
3. **Deberías ver** "google.com" en la lista
4. **Búsqueda**: Escribe "google" para filtrar

### Prueba 3: Crear Marcador de Google

1. **Con la URL "google.com" ingresada**, haz click en 🔖 (Marcadores)
2. **Click en "+ Agregar marcador"**
3. **Completa**:
   - Título: "Google Buscar"
   - URL: "https://google.com"
   - Carpeta: "Búsqueda"
4. **Click en Guardar**
5. **Debería aparecer** en la lista de marcadores

---

## 📊 FLUJOS DE PRUEBA COMPLETOS

### Flujo A: Navegación + Historial (5 min)
```
1. Abre OGA Browser (npm start)
2. Escribe "google.com" → Enter
3. Haz click en ⏱️ Historial
4. Verifica que aparece google.com
5. Busca "google" en el historial
✅ Completo
```

### Flujo B: Marcadores + Organización (10 min)
```
1. Abre OGA Browser
2. Navega: "github.com" → Enter
3. Navega: "stackoverflow.com" → Enter
4. Abre 🔖 Marcadores
5. Crea marcador para GitHub (carpeta: Desarrollo)
6. Crea marcador para StackOverflow (carpeta: Desarrollo)
7. Filtra por carpeta "Desarrollo"
8. Verifica que aparecen ambos
✅ Completo
```

### Flujo C: Modo Oscuro + Interfaz (7 min)
```
1. Abre OGA Browser
2. Verifica colores azul/verde/blanco
3. Haz click en 🌙 (Tema)
4. Cambiar a oscuro
5. Verifica todos los paneles se adapten
6. Vuelve a claro
7. Verifica colores originales
✅ Completo
```

### Flujo D: Configuración Completa (5 min)
```
1. Abre OGA Browser
2. Haz click en ⚙️ Configuración
3. Verifica "Modo Oscuro" toggle
4. Verifica botón "Limpiar caché"
5. Verifica "Acerca de"
6. Click en X para cerrar
✅ Completo
```

---

## 🎯 QUÉ SÍ FUNCIONA (Fase 1 + 2)

| Función | ¿Funciona? | Evidencia |
|---------|-----------|-----------|
| Interfaz | ✅ | Ves colores OGA |
| Pestañas | ✅ | Creas y cierras pestañas |
| Barra dirección | ✅ | Escribes URL |
| Historial | ✅ | Se guarda automáticamente |
| Marcadores | ✅ | Creas y organizas |
| Búsqueda | ✅ | Filtra resultados |
| Tema oscuro | ✅ | Cambia a oscuro |
| Configuración | ✅ | Abre modal |

---

## ⚠️ QUÉ NO FUNCIONA AÚN (Fase 3+)

| Función | Estado | Por qué |
|---------|--------|--------|
| Ver Google.com | ❌ | Navegación web real no implementada |
| Descargas | ❌ | Gestor de descargas en Fase 3 |
| Extensiones | ❌ | API extensiones en Fase 4 |
| Video streaming | ❌ | Requiere WebView Chromium |

---

## 🔐 VERIFICAR BASE DE DATOS

Después de hacer pruebas, verifica que los datos se guardaron:

```powershell
# Abre el archivo de BD
explorer "%APPDATA%\OGA Browser"

# Deberías ver: oga-browser.db
# Esto contiene: historial, marcadores, sesiones
```

---

## 📋 CHECKLIST DE PRUEBA

### Interfaz ✅
- [ ] Ventana se abre con colores OGA
- [ ] Toolbar azul arriba
- [ ] TabBar con pestañas
- [ ] Botones visibles (Historial, Marcadores, Tema, Config)

### Navegación ✅
- [ ] Escribir URL en barra
- [ ] Presionar Enter
- [ ] Ver "Navegador en desarrollo" (normal)
- [ ] Crear nueva pestaña (+)
- [ ] Cerrar pestaña (X)

### Historial ✅
- [ ] Se guarda cada URL visitada
- [ ] Panel se abre al click
- [ ] Se puede buscar
- [ ] Se puede eliminar entrada
- [ ] Persiste después de cerrar app

### Marcadores ✅
- [ ] Se puede crear marcador
- [ ] Se puede filtrar por carpeta
- [ ] Se puede navegar al click
- [ ] Se puede eliminar
- [ ] Persiste después de cerrar app

### Tema ✅
- [ ] Cambiar a oscuro
- [ ] Cambiar a claro
- [ ] Colores correctos
- [ ] Panel de historial se adapta
- [ ] Panel de marcadores se adapta

### Configuración ✅
- [ ] Modal se abre
- [ ] Toggle de tema funciona
- [ ] Botones visibles
- [ ] Modal se cierra

---

## 🆘 ERRORES COMUNES AL PROBAR

### "This site can't be reached localhost:3000"
```
❌ INCORRECTO: Abriste Chrome y escribiste localhost:3000
✅ CORRECTO: Ejecuta npm start, se abre automáticamente
```

### "Electron app refused to start"
```
Solución:
1. Mata procesos: Get-Process node, electron | Stop-Process
2. npm install
3. npm start
```

### "No veo la ventana Electron"
```
Verifica:
1. Que npm start no tenga errores
2. Que esperes 10-15 segundos
3. Que mires la taskbar de Windows
4. Click derecho Electron → Restaurar si está minimizada
```

---

## 📞 RESUMEN

```
🔴 MALO:    Abrir navegador → localhost:3000
🟢 BIEN:    Ejecutar npm start → Se abre app automáticamente
```

**OGA Browser es una APLICACIÓN, no un sitio web.**

---

Cualquier duda, consulta PLAN_PRUEBAS.md para casos más específicos.

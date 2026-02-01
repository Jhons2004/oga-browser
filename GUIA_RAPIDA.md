# 🚀 GUÍA RÁPIDA DE INICIO - PRUEBAS FASE 1 + FASE 2

## ¿Cómo ejecutar el navegador?

### Paso 1: Abrir PowerShell
```powershell
cd "c:\OGA Navegador"
npm start
```

Espera a que veas:
```
✔ Webpack compiled...
localhost:3000/
✔ Electron app started
```

## 🧪 Primeras Pruebas Rápidas (5 minutos)

### 1. Interfaz Visual ✨
- [ ] Verifica que el navegador abra con colores azul/verde/blanco
- [ ] El toolbar está en la parte superior
- [ ] Hay una pestaña con "Nueva pestaña"
- [ ] Botones: Atrás, Adelante, Recargar, Home, Marcadores, Historial, Tema, Configuración

### 2. Crear Pestañas 📑
- [ ] Haz click en el botón **+** (nueva pestaña)
- [ ] Debería crear una nueva pestaña a la derecha
- [ ] Haz click en el **X** de una pestaña para cerrarla

### 3. Navegación 🌐
- [ ] Escribe en la barra: "google.com"
- [ ] Presiona Enter
- [ ] *(La página no cargará aún, pero verás el mensaje "Navegador en desarrollo")*

### 4. Historial 📜
- [ ] Haz click en el icono **Historial** (icono de reloj) en el toolbar
- [ ] Debería abrirse un panel en el **lado derecho**
- [ ] Si navegaste a google.com, debería aparecer en la lista
- [ ] Escribe en la caja de búsqueda para filtrar

### 5. Marcadores 🔖
- [ ] Haz click en el icono **Marcadores** (icono de bandera) en el toolbar
- [ ] Debería abrirse un panel en el **lado izquierdo**
- [ ] Haz click en **"+ Agregar marcador"**
- [ ] Completa: Título="Prueba", URL="https://example.com", Carpeta="Pruebas"
- [ ] Haz click en **"Guardar"**
- [ ] Debería aparecer en la lista de marcadores

### 6. Modo Oscuro 🌙
- [ ] Haz click en el icono **Luna/Sol** en el toolbar
- [ ] El tema debería cambiar a oscuro
- [ ] Verifica que todos los colores sean oscuros
- [ ] Vuelve a hacer click para volver a claro

### 7. Configuración ⚙️
- [ ] Haz click en el icono **Configuración** (engranaje) en el toolbar
- [ ] Debería abrirse un modal con opciones
- [ ] Verifica que veas: "Modo Oscuro", "Limpiar caché", "Acerca de"
- [ ] Haz click fuera o en **X** para cerrar

## 🎯 Pruebas Más Completas (15 minutos)

Sigue el **Plan de Pruebas Completo** en [PLAN_PRUEBAS.md](PLAN_PRUEBAS.md):

- PT-1.1 a PT-1.5: Interfaz y navegación
- PT-2.1 a PT-2.7: Datos y configuración
- CPT-1 a CPT-4: Casos completos

## 📝 Cómo Reportar un Error

Si encuentras algo que no funciona:

1. **Toma una captura de pantalla** (PrintScreen)
2. **Abre las Dev Tools**: Presiona `F12`
3. **Busca errores en la consola** (rojo = error)
4. **Reporta con**:
   - Pasos para reproducir
   - Qué esperas que pase
   - Qué pasa en realidad
   - Screenshot + error de consola

## 🆘 Solución de Problemas

### El navegador no inicia
```powershell
# Elimina node_modules y reinstala
rm -r node_modules
npm install
npm start
```

### Error de puerto 3000 en uso
```powershell
# Mata los procesos
netstat -ano | findstr :3000
taskkill /PID <numero> /F
npm start
```

### Base de datos no se conecta
```powershell
# Verifica que el directorio de datos existe
explorer %APPDATA%\OGA Browser
```

## 📊 Estructura de lo que ves

```
┌─────────────────────────────────────┐
│  [≡] Toolbar (navegación)          │ ← Aquí están los botones
├─────────────────────────────────────┤
│  [Tab 1] [Tab 2] [+]               │ ← Pestañas
├─────────────────────────────────────┤
│                                      │
│         Contenido Web                │ ← Aquí se muestra el sitio
│         (o página de inicio)         │
│                                      │
└─────────────────────────────────────┘

Paneles que se abren desde los botones:
├─ Panel Historial (derecha)
├─ Panel Marcadores (izquierda)
└─ Modal Configuración (centro)
```

## 🎨 Colores para Verificar

| Elemento | Color | Hex |
|----------|-------|-----|
| Toolbar/Header | Azul OGA | #003d82 |
| Botón Marcadores | Verde | #00a651 |
| Fondo Light | Blanco | #ffffff |
| Fondo Dark | Gris Oscuro | #111827 |

## ⏱️ Tiempo Estimado

- Pruebas rápidas: **5-10 minutos**
- Pruebas completas: **30-45 minutos**
- Reportar defectos: **10-15 minutos por defecto**

## 📞 Contacto

Si encuentras problemas técnicos graves, contacta al equipo dev.

---

**¡Adelante con las pruebas!** 🧪

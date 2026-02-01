@echo off
REM OGA Browser Starter Script for Windows

echo.
echo ╔════════════════════════════════════════╗
echo ║    OGA BROWSER - Iniciando...          ║
echo ║  Oficina Guatemalteca de Acreditacion ║
echo ╚════════════════════════════════════════╝
echo.

REM Kill any existing processes
echo [1/3] Limpiando procesos anteriores...
taskkill /F /IM node.exe >nul 2>&1
taskkill /F /IM electron.exe >nul 2>&1
timeout /t 2 /nobreak >nul

REM Check if node_modules exists
if not exist node_modules (
  echo [2/3] Instalando dependencias...
  call npm install
) else (
  echo [2/3] Dependencias OK
)

REM Start the app
echo [3/3] Iniciando React y Electron...
echo.
echo Espera 10-15 segundos a que aparezca la ventana...
echo.

call npm start

pause

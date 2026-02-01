@echo off
cd /d "c:\OGA Navegador"
echo Iniciando OGA Browser...
echo.
echo [1] Limpiando procesos anteriores...
taskkill /F /IM node.exe >nul 2>&1
taskkill /F /IM electron.exe >nul 2>&1
timeout /t 2 /nobreak

echo [2] Iniciando React Dev Server...
start cmd /k "npm run react-start"
timeout /t 5 /nobreak

echo [3] Iniciando Electron...
start cmd /k "npm run electron-start"

echo.
echo OGA Browser debería abrirse en unos segundos...
echo Si no aparece:
echo   - Verifica que los puertos 3000 estén disponibles
echo   - Revisa las ventanas de terminal que se abrieron
echo.
pause

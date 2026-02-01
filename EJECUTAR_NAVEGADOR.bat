@echo off
echo ==================================================
echo    OGA BROWSER - Navegador Oficial
echo ==================================================
echo.
echo Iniciando OGA Browser...
echo.

cd /d "%~dp0"
if exist "dist\OGA Browser-win32-x64\OGA Browser.exe" (
    start "" "dist\OGA Browser-win32-x64\OGA Browser.exe"
    echo.
    echo OGA Browser iniciado correctamente!
    echo Puedes cerrar esta ventana.
) else (
    echo ERROR: No se encontro el ejecutable.
    echo Ejecuta primero: npm run build
    pause
    exit /b 1
)
echo.
pause

@echo off
REM OGA Browser Launcher
REM This batch file runs the Electron app with the React build

set SCRIPT_PATH=%~dp0
set NODE_ENV=production

REM Check if node_modules exists
if not exist "%SCRIPT_PATH%node_modules" (
    echo Installing dependencies...
    cd "%SCRIPT_PATH%"
    call npm install --production
)

REM Run Electron with the main entry point
cd "%SCRIPT_PATH%"
node -e "require('electron/cli').main()"

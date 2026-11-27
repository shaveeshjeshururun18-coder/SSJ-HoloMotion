@echo off
title AirCommander Pro Studio Launcher
cd /d "%~dp0AirCommander"

echo ======================================================================
echo    AIR COMMANDER PRO - FULL STUDIO & DESKTOP CONTROLLER
echo ======================================================================
echo.
echo Starting vision engine, Win32 mouse controller, and web studio...
echo.

"%~dp0AirCommander\.venv\Scripts\python.exe" "%~dp0AirCommander\server_app.py"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] AirCommander encountered an issue.
    pause
)

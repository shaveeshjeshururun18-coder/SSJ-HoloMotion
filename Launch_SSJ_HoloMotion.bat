@echo off
title SSJ HoloMotion - Native Windows Air Gesture Controller
chcp 65001 > nul
cd /d "%~dp0AirCommander"

echo ======================================================================
echo       SSJ HOLOMOTION - Native Windows In-Air Desktop Software
echo ======================================================================
echo.
echo Launching native Windows gesture software...
echo.

"%~dp0AirCommander\.venv\Scripts\python.exe" "%~dp0AirCommander\windows_app.py"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] SSJ HoloMotion encountered an issue.
    pause
)

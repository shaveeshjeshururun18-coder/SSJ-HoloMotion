@echo off
title AirCommander Pro - AI In-Air Desktop Controller
chcp 65001 > nul
cd /d "%~dp0"

echo ======================================================================
echo          AIR COMMANDER PRO - In-Air Windows Desktop Controller
echo ======================================================================
echo.
echo Starting computer vision pipeline and gesture tracking...
echo.

"%~dp0.venv\Scripts\python.exe" "%~dp0air_commander.py"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] AirCommander encountered an issue.
    pause
)

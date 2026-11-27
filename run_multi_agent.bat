@echo off
title SSJ Multi-Agent Swarm
chcp 65001 > nul
cd /d "%~dp0AirCommander"

if "%~1"=="" (
    echo ======================================================================
    echo           SSJ MULTI-AGENT SWARM - PARALLEL TASK RUNNER
    echo ======================================================================
    echo.
    set /p USER_INPUT="Enter task or question for the multi-agent swarm: "
    echo.
    "%~dp0AirCommander\.venv\Scripts\python.exe" "%~dp0AirCommander\multi_agent.py" "%USER_INPUT%"
) else (
    "%~dp0AirCommander\.venv\Scripts\python.exe" "%~dp0AirCommander\multi_agent.py" %*
)

echo.
pause

@echo off
title Autonomous Software Agency Dashboard
echo ========================================================
echo   Launching Autonomous Software Agency Dashboard...
echo ========================================================
cd /d "%~dp0"
echo Starting web server at http://localhost:4004
start http://localhost:4004
call npm.cmd run dashboard
pause

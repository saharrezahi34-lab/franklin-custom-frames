@echo off
setlocal
cd /d "%~dp0"
title Franklin Custom Frames - Local Website

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 20 or newer is required to run this Vite project.
  echo Install Node.js from https://nodejs.org/ and double-click this file again.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Reinstall Node.js with npm included.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo First run: installing the project dependencies...
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

start "Franklin Custom Frames - Browser" cmd /c "timeout /t 4 /nobreak >nul & start http://127.0.0.1:5173"
call npm run dev -- --host 127.0.0.1
endlocal

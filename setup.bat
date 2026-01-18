@echo off
echo.
echo ===============================================
echo   NEWS WEBSITE BACKEND SETUP
echo ===============================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Navigate to server directory
cd server
if errorlevel 1 (
    echo [ERROR] Cannot find server directory!
    pause
    exit /b 1
)

echo [INFO] Installing dependencies...
echo.

REM Install npm packages
npm install

if errorlevel 1 (
    echo [ERROR] Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo ===============================================
echo   ✅ SETUP COMPLETE!
echo ===============================================
echo.
echo To start the backend server, run:
echo   npm start      (Production mode)
echo   npm run dev    (Development mode with auto-reload)
echo.
echo Frontend will connect to: http://localhost:5000
echo.
echo API Documentation: http://localhost:5000/api/stats
echo.
pause

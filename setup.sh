#!/bin/bash

echo ""
echo "======================================="
echo "  NEWS WEBSITE BACKEND SETUP"
echo "======================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed!"
    echo "Please download and install Node.js from https://nodejs.org/"
    exit 1
fi

echo "[OK] Node.js is installed"
node --version
echo ""

# Navigate to server directory
if [ ! -d "server" ]; then
    echo "[ERROR] Cannot find server directory!"
    exit 1
fi

cd server

echo "[INFO] Installing dependencies..."
echo ""

# Install npm packages
npm install

if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install dependencies!"
    exit 1
fi

echo ""
echo "======================================="
echo "  ✅ SETUP COMPLETE!"
echo "======================================="
echo ""
echo "To start the backend server, run:"
echo "  npm start      (Production mode)"
echo "  npm run dev    (Development mode with auto-reload)"
echo ""
echo "Frontend will connect to: http://localhost:5000"
echo ""
echo "API Documentation: http://localhost:5000/api/stats"
echo ""

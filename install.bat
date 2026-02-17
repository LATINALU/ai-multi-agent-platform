@echo off
echo ========================================
echo AI Multi-Agent Platform - Installation
echo ========================================
echo.

REM Check Python
python --version > nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed or not in PATH
    echo Please install Python 3.11+ from https://www.python.org/
    pause
    exit /b 1
)

REM Check Node.js
node --version > nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Python and Node.js detected
echo.

REM Create .env if not exists
if not exist .env (
    echo Creating .env file from template...
    copy .env.example .env
    echo.
    echo [IMPORTANT] Please edit .env and add your API keys:
    echo - OPENAI_API_KEY
    echo - ANTHROPIC_API_KEY (optional)
    echo.
    pause
)

REM Backend setup
echo ========================================
echo [1/2] Setting up Backend...
echo ========================================
cd backend

if not exist venv (
    echo Creating Python virtual environment...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate

echo Installing Python dependencies...
pip install -r requirements.txt

if errorlevel 1 (
    echo [ERROR] Failed to install Python dependencies
    pause
    exit /b 1
)

echo [OK] Backend setup complete
cd ..

REM Frontend setup
echo.
echo ========================================
echo [2/2] Setting up Frontend...
echo ========================================
cd frontend

echo Installing Node.js dependencies...
call npm install

if errorlevel 1 (
    echo [ERROR] Failed to install Node.js dependencies
    pause
    exit /b 1
)

echo [OK] Frontend setup complete
cd ..

REM Create data directory
if not exist data mkdir data
if not exist data\chroma mkdir data\chroma

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit .env file and add your API keys
echo 2. Run start.bat to launch the application
echo.
echo Optional:
echo - Install PostgreSQL for database features
echo - Install Redis for caching
echo - Run 'docker-compose up' for containerized setup
echo.
pause

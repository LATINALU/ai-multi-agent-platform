@echo off
echo ========================================
echo AI Multi-Agent Platform - Startup
echo ========================================
echo.

REM Check if .env exists
if not exist .env (
    echo [ERROR] .env file not found!
    echo Please copy .env.example to .env and configure your API keys
    pause
    exit /b 1
)

echo Starting services...
echo.

REM Start backend in new window
echo [1/2] Starting Backend (FastAPI)...
start "AMP Backend" cmd /k "cd backend && venv\Scripts\activate && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

REM Wait a bit for backend to start
timeout /t 3 /nobreak > nul

REM Start frontend in new window
echo [2/2] Starting Frontend (React)...
start "AMP Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo Services are starting...
echo.
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:5173
echo API Docs: http://localhost:8000/docs
echo.
echo Press any key to open the application in your browser...
pause > nul

REM Open browser
start http://localhost:5173

echo.
echo Application opened in browser!
echo Close the terminal windows to stop the services.
echo ========================================

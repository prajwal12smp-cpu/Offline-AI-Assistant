@echo off
set "PATH=C:\nodejs;%PATH%"

echo Starting Backend Server (FastAPI on http://localhost:8000)...
start "Backend Server" cmd /k "cd /d %~dp0backend && .\venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

echo Starting Frontend Server (Vite on http://localhost:8080)...
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm run dev"

echo ===================================================
echo Both servers are launching in separate windows!
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:8080
echo ===================================================


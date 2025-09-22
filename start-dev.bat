@echo off
echo Starting Car Rental System Development Environment...

echo.
echo Starting Backend (Spring Boot)...
start "Backend" cmd /k "cd backend && mvn spring-boot:run"

echo.
echo Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo.
echo Starting Frontend (React)...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo Both services are starting...
echo Backend will be available at: http://localhost:8080/api
echo Frontend will be available at: http://localhost:5173
echo.
echo Press any key to exit...
pause > nul

@echo off
echo Starting E-Commerce Platform...
echo.

echo Starting Backend (Spring Boot)...
start "Backend" cmd /k "cd /d %~dp0backend && C:\apache-maven-3.9.11\bin\mvn.cmd org.springframework.boot:spring-boot-maven-plugin:3.2.0:run"

echo.
echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak >nul

echo Starting Frontend (React)...
start "Frontend" cmd /k "cd /d %~dp0frontend && npm run start"

echo.
echo Applications are starting...
echo.
echo Once both applications are running, you can access:
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:8080/api
echo.
echo Login credentials:
echo - Admin: admin@ecommerce.com / admin123
echo - User: john@example.com / user123
echo.
pause

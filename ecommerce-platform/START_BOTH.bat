@echo off
echo Starting E-Commerce Platform...
echo.

echo Starting Backend (Spring Boot)...
start "Backend Server" cmd /k "cd /d %~dp0backend && C:\apache-maven-3.9.11\bin\mvn.cmd org.springframework.boot:spring-boot-maven-plugin:3.2.0:run"

echo.
echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak >nul

echo Starting Frontend (HTML Server)...
start "Frontend Server" cmd /k "cd /d %~dp0frontend && python start_frontend.py"

echo.
echo ========================================
echo 🎉 Applications are starting up!
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:8080/api
echo.
echo Login credentials:
echo - Admin: admin@ecommerce.com / admin123
echo - User: john@example.com / user123
echo.
echo Wait 2-3 minutes for both to fully start, then open:
echo http://localhost:3000
echo.
pause

@echo off
echo 🚀 Starting E-Commerce Platform...

REM Check if Java is installed
java -version >nul 2>&1
if errorlevel 1 (
    echo ❌ Java is not installed. Please install Java 17 or higher.
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 16 or higher.
    pause
    exit /b 1
)

echo 📦 Starting Backend...
cd backend
start "Backend" cmd /k "mvn spring-boot:run"

REM Wait for backend to start
echo ⏳ Waiting for backend to start...
timeout /t 30 /nobreak >nul

echo 🎨 Starting Frontend...
cd ..\frontend
start "Frontend" cmd /k "npm start"

echo ✅ E-Commerce Platform is starting!
echo 🌐 Backend: http://localhost:8080/api
echo 🎨 Frontend: http://localhost:3000
echo 📚 API Docs: http://localhost:8080/swagger-ui.html

echo.
echo Demo Credentials:
echo 👤 Admin: admin@ecommerce.com / admin123
echo 👤 User: john@example.com / user123

echo.
echo Press any key to exit...
pause >nul

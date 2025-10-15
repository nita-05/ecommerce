#!/bin/bash

echo "🚀 Starting E-Commerce Platform..."

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17 or higher."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

# Check if MySQL is running
if ! pgrep -x "mysqld" > /dev/null; then
    echo "⚠️  MySQL is not running. Please start MySQL service."
    echo "   On Windows: Start MySQL from Services or XAMPP/WAMP"
    echo "   On Mac: brew services start mysql"
    echo "   On Linux: sudo systemctl start mysql"
fi

echo "📦 Starting Backend..."
cd backend
mvn spring-boot:run &
BACKEND_PID=$!

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
sleep 30

echo "🎨 Starting Frontend..."
cd ../frontend
npm start &
FRONTEND_PID=$!

echo "✅ E-Commerce Platform is starting!"
echo "🌐 Backend: http://localhost:8080/api"
echo "🎨 Frontend: http://localhost:3000"
echo "📚 API Docs: http://localhost:8080/swagger-ui.html"

echo ""
echo "Demo Credentials:"
echo "👤 Admin: admin@ecommerce.com / admin123"
echo "👤 User: john@example.com / user123"

echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user interrupt
wait $BACKEND_PID $FRONTEND_PID

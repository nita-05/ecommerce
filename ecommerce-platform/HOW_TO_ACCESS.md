# 🌐 How to Access Your E-Commerce Platform

## 🚀 **Quick Access Links:**

### **Main Application:**
- **Frontend (React App):** http://localhost:3000
- **Backend API:** http://localhost:8080/api
- **API Documentation:** http://localhost:8080/swagger-ui.html

## 🔑 **Login Credentials:**

### **Admin User:**
- **Email:** `admin@ecommerce.com`
- **Password:** `admin123`

### **Regular User:**
- **Email:** `john@example.com`  
- **Password:** `user123`

## 📋 **Step-by-Step Access:**

### **1. Open Your Web Browser**
- Chrome, Firefox, Edge, or Safari

### **2. Go to the Frontend**
- Type: `http://localhost:3000`
- Press Enter

### **3. You'll See the Homepage**
- Browse products
- Click "Login" to sign in
- Or click "Register" to create a new account

### **4. Login as Admin (Recommended for testing)**
- Email: `admin@ecommerce.com`
- Password: `admin123`
- Click "Sign In"

### **5. Explore Features:**
- **Browse Products** - See the product catalog
- **Add to Cart** - Add items to shopping cart
- **View Cart** - See items in your cart
- **Admin Dashboard** - (Admin only) Manage the platform

## 🔧 **If the Applications Aren't Running:**

### **Check Backend Status:**
- Open: http://localhost:8080/api
- You should see a response (even if it's an error page)

### **Check Frontend Status:**
- Open: http://localhost:3000
- You should see the React application

### **If Nothing Works:**
1. **Check if both applications are running:**
   - Look for terminal windows with running processes
   - Backend should show Spring Boot logs
   - Frontend should show "webpack compiled"

2. **Restart if needed:**
   - Close any running terminals
   - Follow the restart instructions below

## 🔄 **How to Restart Applications:**

### **Backend:**
```bash
cd ecommerce-platform/backend
C:\apache-maven-3.9.11\bin\mvn.cmd org.springframework.boot:spring-boot-maven-plugin:3.2.0:run
```

### **Frontend:**
```bash
cd ecommerce-platform/frontend
npm run start
```

## ✅ **What You Should See:**

### **Frontend (http://localhost:3000):**
- E-Commerce homepage
- Navigation bar with "Home", "Products", "Login", "Register"
- Featured products section
- Footer with company info

### **Backend (http://localhost:8080/api):**
- API response or error page (this is normal)
- The backend is working if you get any response

### **API Docs (http://localhost:8080/swagger-ui.html):**
- Swagger UI interface
- List of all available API endpoints
- Interactive API testing interface

## 🎯 **Test These Features:**

1. **Browse Products** - Click "Products" in navigation
2. **Search Products** - Use the search bar
3. **Add to Cart** - Click "Add to Cart" on any product
4. **View Cart** - Click the cart icon in navigation
5. **User Registration** - Click "Register" and create account
6. **Admin Features** - Login as admin and access dashboard

## 🆘 **Troubleshooting:**

### **"This site can't be reached" Error:**
- Applications aren't running
- Restart both backend and frontend

### **"Connection refused" Error:**
- Backend isn't running
- Start the backend application

### **Blank page on frontend:**
- Frontend isn't running
- Start the frontend application

### **Login not working:**
- Make sure backend is running
- Check if you're using correct credentials
- Try refreshing the page

## 🎉 **Success Indicators:**
- ✅ Frontend loads at http://localhost:3000
- ✅ Backend responds at http://localhost:8080/api
- ✅ You can login with demo credentials
- ✅ You can browse and add products to cart

**Once you see these, your e-commerce platform is fully working!** 🚀

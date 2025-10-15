# 🛍️ NitaShop

A full-stack e-commerce application built with **Spring Boot** (Backend) and **HTML/CSS/JavaScript** (Frontend).

## ✨ Features

### 🎯 Core Functionality
- **Product Catalog** - Browse products by categories (Electronics, Beauty, Shoes, Clothing, Home, Sports)
- **Shopping Cart** - Add/remove items with quantity selection
- **Wishlist** - Save favorite products with heart icon
- **User Authentication** - Login/Register system (UI ready)
- **Order Management** - Complete checkout process and order tracking
- **Multi-page Navigation** - Separate pages for categories, products, cart, orders

### 🛒 Shopping Experience
- **Category Browsing** - Navigate through different product categories
- **Product Details** - Detailed product pages with features and images
- **Quantity Selection** - Choose quantities with +/- buttons
- **Real-time Updates** - Live cart count and wishlist updates
- **Success Notifications** - Visual feedback for user actions

### 📱 User Interface
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern UI** - Bootstrap 5 with custom styling
- **Interactive Elements** - Hover effects, animations, and transitions
- **Visual Feedback** - Success notifications and status indicators

## 🏗️ Architecture

### Backend (Spring Boot)
```
src/main/java/com/ecommerce/
├── entity/          # JPA Entities (User, Product, Order, etc.)
├── repository/      # Spring Data JPA Repositories
├── service/         # Business Logic Services
├── controller/      # REST API Controllers
├── dto/            # Data Transfer Objects
├── security/       # JWT Authentication & Security
└── EcommerceApplication.java
```

### Frontend (HTML/CSS/JavaScript)
```
frontend/
├── index.html          # Homepage
├── products.html       # All products page
├── category.html       # Category-specific products
├── product.html        # Individual product details
├── cart.html          # Shopping cart
├── checkout.html      # Checkout process
├── orders.html        # Order history
├── order-details.html # Order tracking
├── wishlist.html      # Saved favorites
├── js/
│   └── app.js         # Shared JavaScript functions
└── start_frontend.py  # Python HTTP server
```

## 🚀 Quick Start

### Prerequisites
- **Java 17+**
- **Maven 3.6+**
- **MySQL 8.0+** (or use XAMPP)
- **Python 3.x** (for frontend server)

### Backend Setup

1. **Database Setup**
   ```bash
   # Create database
   CREATE DATABASE ecommerce_db;
   
   # Update application.yml with your database credentials
   ```

2. **Run Spring Boot Application**
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   Backend will be available at: `http://localhost:8080`

### Frontend Setup

1. **Start Frontend Server**
   ```bash
   cd frontend
   python start_frontend.py
   ```
   Frontend will be available at: `http://localhost:3000`

### Alternative: Use Batch Files (Windows)

1. **Start Both Services**
   ```bash
   START_BOTH.bat
   ```

## 🎮 How to Use

### Shopping Flow
1. **Browse Products** → Visit `http://localhost:3000`
2. **Select Category** → Click category icons (Electronics, Beauty, etc.)
3. **View Products** → Browse product listings
4. **Add to Cart** → Select quantity and click "Add to Cart"
5. **Manage Cart** → Review items in cart, adjust quantities
6. **Checkout** → Fill shipping information and payment details
7. **Track Orders** → View order status and history

### Features to Test
- ✅ **Add to Cart** - Green success notifications
- ✅ **Wishlist** - Red heart icons when active
- ✅ **Live Counts** - Cart and wishlist counts in navigation
- ✅ **Multi-page** - Navigate between different sections
- ✅ **Order Process** - Complete checkout and tracking

## 🛠️ Technologies Used

### Backend
- **Spring Boot 3.2.0** - Main framework
- **Spring Security** - Authentication & authorization
- **Spring Data JPA** - Database operations
- **JWT** - Token-based authentication
- **MySQL** - Database
- **Maven** - Dependency management

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with Bootstrap 5
- **JavaScript (ES6+)** - Interactivity
- **Bootstrap 5** - UI framework
- **Font Awesome** - Icons
- **Python HTTP Server** - Local development server

## 📊 Database Schema

### Key Entities
- **User** - Customer information and authentication
- **Product** - Product catalog with categories
- **Order** - Order management and tracking
- **Cart** - Shopping cart functionality
- **Category** - Product categorization

## 🔧 Configuration

### Database Configuration
Update `src/main/resources/application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/ecommerce_db
    username: your_username
    password: your_password
```

### Frontend Configuration
- **Port**: 3000 (configurable in `start_frontend.py`)
- **API Endpoint**: `http://localhost:8080/api`

## 📱 Screenshots

### Homepage
- Category navigation with icons
- Featured products grid
- Modern responsive design

### Product Pages
- Detailed product information
- Quantity selection
- Add to cart and wishlist

### Shopping Cart
- Item management
- Quantity adjustments
- Order summary

### Order Tracking
- Order status timeline
- Detailed order information
- Order history

## 🚀 Deployment

### Backend Deployment
1. Build JAR file: `mvn clean package`
2. Run JAR: `java -jar target/ecommerce-0.0.1-SNAPSHOT.jar`
3. Configure production database
4. Set up reverse proxy (Nginx)

### Frontend Deployment
1. Deploy static files to web server
2. Configure API endpoints
3. Set up HTTPS
4. Configure domain

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Bootstrap team for the amazing UI framework
- Spring team for the robust backend framework
- Font Awesome for the beautiful icons
- Unsplash for the product images

---

**Happy Shopping! 🛍️**
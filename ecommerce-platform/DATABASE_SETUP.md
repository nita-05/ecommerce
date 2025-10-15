# 🗄️ Database Setup Guide

This guide will help you set up MySQL database for the E-Commerce Platform.

## 📋 Prerequisites
- Windows 10/11, macOS, or Linux
- Internet connection for downloading MySQL

## 🚀 Option 1: XAMPP (Recommended for Beginners)

### Step 1: Download and Install XAMPP
1. Go to [https://www.apachefriends.org/download.html](https://www.apachefriends.org/download.html)
2. Download XAMPP for your operating system
3. Run the installer and follow the setup wizard
4. **Important:** Install Apache and MySQL components

### Step 2: Start XAMPP Services
1. Open XAMPP Control Panel

2. Click **Start** next to **Apache** (for phpMyAdmin)
3. Click **Start** next to **MySQL**
4. Both services should show **Running** status

### Step 3: Access phpMyAdmin
1. Open your web browser
2. Go to: `http://localhost/phpmyadmin`
3. You should see the phpMyAdmin interface

### Step 4: Create Database
1. Click **"New"** in the left sidebar
2. Enter database name: `ecommerce_db`
3. Choose **Collation**: `utf8mb4_general_ci`
4. Click **"Create"**

### Step 5: Create User (Optional but Recommended)
1. In phpMyAdmin, click **"User accounts"** tab
2. Click **"Add user account"**
3. Fill in:
   - **User name:** `ecommerce_user`
   - **Host name:** `localhost`
   - **Password:** `ecommerce123` (or your preferred password)
4. Under **"Database for user account"**:
   - Check **"Create database with same name and grant all privileges"**
5. Click **"Go"**

## 🚀 Option 2: MySQL Community Server (Advanced)

### Windows Installation:
1. Download MySQL Installer from [https://dev.mysql.com/downloads/installer/](https://dev.mysql.com/downloads/installer/)
2. Choose **"mysql-installer-community-8.0.xx.x.msi"**
3. Run installer and select **"Developer Default"**
4. Set root password during installation
5. Complete installation

### macOS Installation:
```bash
# Using Homebrew (recommended)
brew install mysql
brew services start mysql

# Or download from MySQL website
```

### Linux Installation:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mysql-server
sudo mysql_secure_installation

# CentOS/RHEL
sudo yum install mysql-server
sudo systemctl start mysqld
sudo mysql_secure_installation
```

### Create Database and User:
```sql
-- Connect to MySQL as root
mysql -u root -p

-- Create database
CREATE DATABASE ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

-- Create user
CREATE USER 'ecommerce_user'@'localhost' IDENTIFIED BY 'ecommerce123';

-- Grant privileges
GRANT ALL PRIVILEGES ON ecommerce_db.* TO 'ecommerce_user'@'localhost';
FLUSH PRIVILEGES;

-- Exit MySQL
EXIT;
```

## ⚙️ Update Application Configuration

### Step 1: Locate Configuration File
Navigate to: `ecommerce-platform/backend/src/main/resources/application.yml`

### Step 2: Update Database Credentials
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/ecommerce_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
    username: ecommerce_user  # Change this
    password: ecommerce123    # Change this
    driver-class-name: com.mysql.cj.jdbc.Driver
```

### Step 3: Default Credentials (if using XAMPP)
If you're using XAMPP with default settings:
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/ecommerce_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
    username: root      # XAMPP default
    password:           # XAMPP default (empty)
    driver-class-name: com.mysql.cj.jdbc.Driver
```

## 🔧 Troubleshooting

### Common Issues:

#### 1. "Access denied for user" Error
**Solution:**
- Check username and password in `application.yml`
- Make sure MySQL user has proper privileges
- Try using `root` user with correct password

#### 2. "Connection refused" Error
**Solution:**
- Make sure MySQL service is running
- Check if MySQL is running on port 3306
- Restart MySQL service

#### 3. "Database does not exist" Error
**Solution:**
- Create the database manually in phpMyAdmin or MySQL command line
- Verify database name in connection URL

#### 4. "Timezone" Error
**Solution:**
- The connection URL already includes `serverTimezone=UTC`
- If still having issues, add `&useLegacyDatetimeCode=false`

### Port Conflicts:
If port 3306 is busy:
1. Check what's using the port: `netstat -an | findstr 3306`
2. Change MySQL port in configuration
3. Update connection URL: `jdbc:mysql://localhost:YOUR_PORT/ecommerce_db`

## ✅ Verification Steps

### Step 1: Test Database Connection
1. Start your Spring Boot application
2. Look for these messages in console:
   ```
   HikariPool-1 - Starting...
   HikariPool-1 - Start completed.
   ```

### Step 2: Check Tables Creation
1. Go to phpMyAdmin or MySQL command line
2. Select `ecommerce_db` database
3. You should see tables created automatically:
   - `users`
   - `products`
   - `categories`
   - `carts`
   - `cart_items`
   - `orders`
   - `order_items`

### Step 3: Verify Sample Data
Check if sample data is loaded:
```sql
SELECT COUNT(*) FROM users;     -- Should show 3 users
SELECT COUNT(*) FROM products;  -- Should show 18+ products
SELECT COUNT(*) FROM categories; -- Should show 5 categories
```

## 🎯 Quick Setup Commands

### For XAMPP Users:
```bash
# 1. Start XAMPP services (Apache + MySQL)
# 2. Open http://localhost/phpmyadmin
# 3. Create database: ecommerce_db
# 4. Update application.yml with root credentials
```

### For MySQL Server Users:
```bash
# 1. Start MySQL service
sudo systemctl start mysql  # Linux
brew services start mysql   # macOS
# Windows: Start from Services

# 2. Create database and user
mysql -u root -p
CREATE DATABASE ecommerce_db;
CREATE USER 'ecommerce_user'@'localhost' IDENTIFIED BY 'ecommerce123';
GRANT ALL PRIVILEGES ON ecommerce_db.* TO 'ecommerce_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## 📞 Need Help?

If you encounter any issues:

1. **Check the logs:** Look at Spring Boot console output for error messages
2. **Verify MySQL status:** Make sure MySQL service is running
3. **Test connection:** Try connecting to MySQL with a database client
4. **Check ports:** Ensure no firewall is blocking port 3306

## 🎉 Success!

Once you see the tables created and sample data loaded, your database setup is complete! The Spring Boot application will automatically:
- Create all necessary tables
- Load sample data (users, products, categories)
- Set up relationships between tables

You can now run the application and start testing the e-commerce platform!

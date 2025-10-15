-- E-Commerce Platform Database Setup Script
-- Run this script in MySQL to set up the database and user

-- Create database
CREATE DATABASE IF NOT EXISTS ecommerce_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_general_ci;

-- Create user (adjust password as needed)
CREATE USER IF NOT EXISTS 'ecommerce_user'@'localhost' IDENTIFIED BY 'ecommerce123';

-- Grant privileges
GRANT ALL PRIVILEGES ON ecommerce_db.* TO 'ecommerce_user'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;

-- Select the database
USE ecommerce_db;

-- Show confirmation
SELECT 'Database setup completed successfully!' as status;
SHOW DATABASES LIKE 'ecommerce_db';

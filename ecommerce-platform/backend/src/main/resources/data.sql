-- Insert Categories
INSERT INTO categories (name, description, image_url, active, created_at, updated_at) VALUES
('Electronics', 'Electronic devices and gadgets', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500', true, NOW(), NOW()),
('Clothing', 'Fashion and apparel', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500', true, NOW(), NOW()),
('Books', 'Books and literature', 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500', true, NOW(), NOW()),
('Home & Garden', 'Home improvement and gardening', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500', true, NOW(), NOW()),
('Sports', 'Sports and fitness equipment', 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500', true, NOW(), NOW());

-- Insert Users
INSERT INTO users (username, email, password, first_name, last_name, phone, role, active, created_at, updated_at) VALUES
('admin', 'admin@ecommerce.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'User', '1234567890', 'ADMIN', true, NOW(), NOW()),
('john_doe', 'john@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John', 'Doe', '1234567891', 'USER', true, NOW(), NOW()),
('jane_smith', 'jane@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Jane', 'Smith', '1234567892', 'USER', true, NOW(), NOW());

-- Insert Products
INSERT INTO products (name, description, price, stock, image_url, status, category_id, created_at, updated_at) VALUES
('iPhone 15 Pro', 'Latest iPhone with advanced camera system', 999.99, 50, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500', 'ACTIVE', 1, NOW(), NOW()),
('MacBook Pro', 'Powerful laptop for professionals', 1999.99, 25, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500', 'ACTIVE', 1, NOW(), NOW()),
('Samsung Galaxy S24', 'Premium Android smartphone', 899.99, 40, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500', 'ACTIVE', 1, NOW(), NOW()),
('Wireless Headphones', 'Noise-canceling wireless headphones', 299.99, 100, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', 'ACTIVE', 1, NOW(), NOW()),
('Gaming Laptop', 'High-performance gaming laptop', 1599.99, 15, 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500', 'ACTIVE', 1, NOW(), NOW()),
('Designer T-Shirt', 'Premium cotton t-shirt', 49.99, 200, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', 'ACTIVE', 2, NOW(), NOW()),
('Denim Jeans', 'Classic blue denim jeans', 79.99, 150, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500', 'ACTIVE', 2, NOW(), NOW()),
('Winter Jacket', 'Warm winter jacket', 149.99, 80, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500', 'ACTIVE', 2, NOW(), NOW()),
('Running Shoes', 'Comfortable running shoes', 129.99, 120, 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500', 'ACTIVE', 2, NOW(), NOW()),
('The Great Gatsby', 'Classic American novel', 12.99, 300, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500', 'ACTIVE', 3, NOW(), NOW()),
('Programming Book', 'Learn Java programming', 59.99, 100, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500', 'ACTIVE', 3, NOW(), NOW()),
('Cookbook Collection', 'Complete cooking guide', 29.99, 75, 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500', 'ACTIVE', 3, NOW(), NOW()),
('Smart Home Hub', 'Control your smart devices', 199.99, 60, 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500', 'ACTIVE', 4, NOW(), NOW()),
('Garden Tools Set', 'Essential gardening tools', 89.99, 90, 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500', 'ACTIVE', 4, NOW(), NOW()),
('Yoga Mat', 'Premium yoga mat', 39.99, 200, 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500', 'ACTIVE', 5, NOW(), NOW()),
('Dumbbell Set', 'Adjustable dumbbells', 199.99, 50, 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500', 'ACTIVE', 5, NOW(), NOW()),
('Basketball', 'Official size basketball', 29.99, 100, 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500', 'ACTIVE', 5, NOW(), NOW()),
('Tennis Racket', 'Professional tennis racket', 149.99, 40, 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=500', 'ACTIVE', 5, NOW(), NOW());

-- Insert Carts for users
INSERT INTO carts (user_id, created_at, updated_at) VALUES
(1, NOW(), NOW()),
(2, NOW(), NOW()),
(3, NOW(), NOW());

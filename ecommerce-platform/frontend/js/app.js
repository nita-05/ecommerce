// Global variables
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Comprehensive products data by category
const productsData = {
    electronics: [
        {
            id: 1,
            name: "Wireless Headphones",
            price: 99.99,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop",
            description: "High-quality wireless headphones with noise cancellation.",
            category: "electronics",
            stock: 50,
            features: ["Noise Cancellation", "30-hour battery", "Bluetooth 5.0", "Premium sound"]
        },
        {
            id: 2,
            name: "Smart Watch",
            price: 199.99,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop",
            description: "Feature-rich smartwatch with health monitoring.",
            category: "electronics",
            stock: 30,
            features: ["Heart rate monitor", "GPS tracking", "Water resistant", "7-day battery"]
        },
        {
            id: 3,
            name: "Gaming Laptop",
            price: 1299.99,
            image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop",
            description: "High-performance gaming laptop with RTX graphics.",
            category: "electronics",
            stock: 15,
            features: ["RTX 4070 Graphics", "16GB RAM", "1TB SSD", "144Hz display"]
        },
        {
            id: 4,
            name: "Wireless Mouse",
            price: 29.99,
            image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop",
            description: "Ergonomic wireless mouse with precision tracking.",
            category: "electronics",
            stock: 100,
            features: ["Wireless connectivity", "Ergonomic design", "Precision tracking", "Long battery life"]
        }
    ],
    beauty: [
        {
            id: 5,
            name: "Anti-Aging Serum",
            price: 49.99,
            image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=200&fit=crop",
            description: "Premium anti-aging serum with vitamin C.",
            category: "beauty",
            stock: 75,
            features: ["Vitamin C", "Hyaluronic Acid", "Cruelty-free", "Dermatologist tested"]
        },
        {
            id: 6,
            name: "Moisturizing Cream",
            price: 24.99,
            image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=300&h=200&fit=crop",
            description: "Hydrating face cream for all skin types.",
            category: "beauty",
            stock: 60,
            features: ["All skin types", "24h hydration", "SPF protection", "Non-greasy"]
        },
        {
            id: 7,
            name: "Lipstick Set",
            price: 34.99,
            image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=200&fit=crop",
            description: "Set of 5 premium matte lipsticks.",
            category: "beauty",
            stock: 40,
            features: ["5 shades", "Matte finish", "Long-lasting", "Cruelty-free"]
        },
        {
            id: 8,
            name: "Face Mask",
            price: 19.99,
            image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=200&fit=crop",
            description: "Detoxifying clay face mask.",
            category: "beauty",
            stock: 80,
            features: ["Clay formula", "Deep cleansing", "Natural ingredients", "Suitable for oily skin"]
        }
    ],
    shoes: [
        {
            id: 9,
            name: "Running Shoes",
            price: 89.99,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop",
            description: "Comfortable running shoes with air cushioning.",
            category: "shoes",
            stock: 45,
            features: ["Air cushioning", "Breathable mesh", "Lightweight", "Durable sole"]
        },
        {
            id: 10,
            name: "Casual Sneakers",
            price: 69.99,
            image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=200&fit=crop",
            description: "Stylish casual sneakers for everyday wear.",
            category: "shoes",
            stock: 55,
            features: ["Casual style", "Comfortable fit", "Multiple colors", "Versatile design"]
        },
        {
            id: 11,
            name: "High Heels",
            price: 79.99,
            image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=200&fit=crop",
            description: "Elegant high heels for special occasions.",
            category: "shoes",
            stock: 25,
            features: ["Elegant design", "Comfortable heel", "Premium leather", "Perfect for events"]
        },
        {
            id: 12,
            name: "Boots",
            price: 99.99,
            image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop",
            description: "Warm winter boots with waterproof lining.",
            category: "shoes",
            stock: 35,
            features: ["Waterproof", "Warm lining", "Durable construction", "Winter ready"]
        }
    ],
    clothing: [
        {
            id: 13,
            name: "Summer Dress",
            price: 59.99,
            image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=200&fit=crop",
            description: "Light and breezy summer dress.",
            category: "clothing",
            stock: 40,
            features: ["Light fabric", "Summer style", "Multiple sizes", "Easy care"]
        },
        {
            id: 14,
            name: "Jeans",
            price: 49.99,
            image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=200&fit=crop",
            description: "Classic blue denim jeans.",
            category: "clothing",
            stock: 65,
            features: ["Classic fit", "Premium denim", "Multiple washes", "Comfortable"]
        },
        {
            id: 15,
            name: "T-Shirt",
            price: 19.99,
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop",
            description: "Comfortable cotton t-shirt.",
            category: "clothing",
            stock: 90,
            features: ["100% Cotton", "Soft fabric", "Multiple colors", "Machine washable"]
        },
        {
            id: 16,
            name: "Jacket",
            price: 89.99,
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=200&fit=crop",
            description: "Stylish leather jacket.",
            category: "clothing",
            stock: 20,
            features: ["Genuine leather", "Classic style", "Perfect fit", "Timeless design"]
        }
    ],
    home: [
        {
            id: 17,
            name: "Coffee Maker",
            price: 79.99,
            image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=200&fit=crop",
            description: "Programmable coffee maker for the perfect brew.",
            category: "home",
            stock: 30,
            features: ["Programmable", "12-cup capacity", "Auto shut-off", "Easy to clean"]
        },
        {
            id: 18,
            name: "Laptop Backpack",
            price: 49.99,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop",
            description: "Durable laptop backpack with multiple compartments.",
            category: "home",
            stock: 50,
            features: ["Laptop compartment", "Multiple pockets", "Durable material", "Comfortable straps"]
        },
        {
            id: 19,
            name: "Desk Lamp",
            price: 34.99,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop",
            description: "Modern LED desk lamp with adjustable brightness.",
            category: "home",
            stock: 40,
            features: ["LED lighting", "Adjustable brightness", "Modern design", "Energy efficient"]
        },
        {
            id: 20,
            name: "Throw Pillow",
            price: 24.99,
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
            description: "Soft decorative throw pillow.",
            category: "home",
            stock: 60,
            features: ["Soft material", "Decorative design", "Easy to clean", "Multiple colors"]
        }
    ],
    sports: [
        {
            id: 21,
            name: "Yoga Mat",
            price: 29.99,
            image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
            description: "Non-slip yoga mat for comfortable practice.",
            category: "sports",
            stock: 70,
            features: ["Non-slip surface", "Easy to clean", "Lightweight", "Multiple colors"]
        },
        {
            id: 22,
            name: "Dumbbells Set",
            price: 89.99,
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop",
            description: "Adjustable dumbbells set for home workouts.",
            category: "sports",
            stock: 25,
            features: ["Adjustable weight", "Compact design", "Durable construction", "Home gym ready"]
        },
        {
            id: 23,
            name: "Water Bottle",
            price: 14.99,
            image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=200&fit=crop",
            description: "Insulated stainless steel water bottle.",
            category: "sports",
            stock: 85,
            features: ["Insulated", "Stainless steel", "Leak-proof", "BPA-free"]
        },
        {
            id: 24,
            name: "Tennis Racket",
            price: 119.99,
            image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=200&fit=crop",
            description: "Professional tennis racket for all skill levels.",
            category: "sports",
            stock: 15,
            features: ["Professional grade", "Lightweight", "Durable frame", "All skill levels"]
        }
    ]
};

// Get all products
function getAllProducts() {
    let allProducts = [];
    Object.values(productsData).forEach(categoryProducts => {
        allProducts = allProducts.concat(categoryProducts);
    });
    return allProducts;
}

// Get product by ID
function getProductById(id) {
    return getAllProducts().find(product => product.id == id);
}

// Get products by category
function getProductsByCategory(category) {
    return productsData[category] || [];
}

// Toggle wishlist
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
}

// Update wishlist count
function updateWishlistCount() {
    const countElement = document.getElementById('wishlistCount');
    if (countElement) {
        countElement.textContent = wishlist.length;
    }
}

// Add to cart with quantity
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Show success notification
    showSuccessNotification(`✅ Added ${quantity}x ${product.name} to cart!`);
    
    // Update cart count in navigation
    updateCartCount();
}

// Show success notification
function showSuccessNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle me-2"></i>
            ${message}
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Get URL parameters
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Initialize app
function initApp() {
    updateWishlistCount();
    updateCartCount();
}

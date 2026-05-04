-- Create database
CREATE DATABASE IF NOT EXISTS ecommerce;

-- Use the database
USE ecommerce;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    avatar TEXT DEFAULT '',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category ENUM('electronics', 'clothing', 'books', 'home', 'sports', 'other') NOT NULL,
    image TEXT DEFAULT '',
    brand VARCHAR(100) DEFAULT '',
    count_in_stock INT DEFAULT 0,
    rating DECIMAL(2,1) DEFAULT 0.0,
    num_reviews INT DEFAULT 0,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Cart items table
CREATE TABLE IF NOT EXISTS cart_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_cart_item (user_id, product_id)
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    payment_method VARCHAR(50) DEFAULT 'paypal',
    items_price DECIMAL(10,2) DEFAULT 0.0,
    tax_price DECIMAL(10,2) DEFAULT 0.0,
    shipping_price DECIMAL(10,2) DEFAULT 0.0,
    total_price DECIMAL(10,2) DEFAULT 0.0,
    is_paid BOOLEAN DEFAULT FALSE,
    paid_at TIMESTAMP NULL,
    is_delivered BOOLEAN DEFAULT FALSE,
    delivered_at TIMESTAMP NULL,
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    payment_result TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Shipping addresses table
CREATE TABLE IF NOT EXISTS shipping_addresses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Product variants table
CREATE TABLE IF NOT EXISTS product_variants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    type VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    count_in_stock INT NOT NULL DEFAULT 0,
    image TEXT,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image TEXT,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Insert sample products
INSERT INTO products (name, description, price, category, brand, count_in_stock, rating, num_reviews, featured, image) VALUES
('Wireless Headphones', 'Premium noise-cancelling wireless headphones with exceptional sound quality and 30-hour battery life.', 199.99, 'electronics', 'AudioTech', 15, 4.5, 12, TRUE, 'https://via.placeholder.com/300x200?text=Wireless+Headphones'),
('Smart Watch', 'Advanced fitness tracking smartwatch with heart rate monitor, GPS, and smartphone integration.', 299.99, 'electronics', 'TechWatch', 8, 4.3, 8, TRUE, 'https://via.placeholder.com/300x200?text=Smart+Watch'),
('Smart Watch', 'AMOLED smartwatch with all-day heart-rate tracking, built-in GPS, sleep insights, waterproof design, and seamless iPhone and Android notifications.', 319.99, 'electronics', 'Vertex', 14, 4.6, 96, TRUE, ''),
('Organic Cotton T-Shirt', 'Mid-weight organic cotton tee with a relaxed fit, soft enzyme wash, reinforced collar, and everyday colors that pair easily with denim or joggers.', 34.99, 'clothing', 'North Thread', 64, 4.4, 212, FALSE, ''),
('JavaScript Programming Book', 'Modern JavaScript handbook covering ES2025 syntax, async workflows, API integration, testing, and practical full-stack examples for real projects.', 54.99, 'books', 'CodeHouse Press', 32, 4.8, 173, TRUE, ''),
('Yoga Mat', '6mm non-slip yoga mat with alignment markings, sweat-resistant texture, and dense cushioning for home workouts, Pilates, and studio classes.', 42.99, 'sports', 'BalanceLab', 41, 4.5, 119, FALSE, ''),
('Coffee Maker', 'Programmable drip coffee maker with thermal carafe, brew-strength control, auto-start timer, and reusable mesh filter for busy mornings.', 109.99, 'home', 'BrewMaster', 16, 4.6, 204, TRUE, ''),
('Laptop Stand', 'Adjustable aluminum laptop riser with ventilated design, fold-flat portability, and stable silicone grips for desks and remote work setups.', 59.99, 'electronics', 'DeskForge', 37, 4.5, 88, FALSE, ''),
('Running Shoes', 'Neutral daily running shoes with responsive foam cushioning, breathable engineered mesh, and durable rubber outsole built for road miles.', 139.99, 'sports', 'StrideOne', 26, 4.7, 261, TRUE, ''),
('Winter Jacket', 'Insulated winter parka with water-resistant shell, fleece-lined hood, storm cuffs, and deep utility pockets for cold commutes and travel.', 174.99, 'clothing', 'Summit Trail', 12, 4.6, 73, FALSE, ''),
('Desk Lamp', 'Slim LED desk lamp with touch controls, adjustable color temperature, USB charging port, and flicker-free light for late-night study sessions.', 39.99, 'home', 'Luma Home', 48, 4.3, 65, FALSE, ''),
('Wireless Mouse', 'Ergonomic wireless mouse with silent switches, precise optical tracking, multi-device pairing, and up to two months of battery life.', 49.99, 'electronics', 'ClickPro', 52, 4.4, 184, FALSE, ''),
('Backpack', 'Commuter backpack with padded 16-inch laptop sleeve, weather-resistant fabric, luggage strap, and smart internal pockets for daily carry.', 79.99, 'other', 'Roam Supply', 29, 4.6, 141, FALSE, ''),
('Apple AirPods Pro (2nd Gen)', 'Popular premium true wireless earbuds with active noise cancellation, adaptive audio, transparency mode, personalized spatial audio, and a MagSafe charging case.', 249.99, 'electronics', 'Apple', 24, 4.8, 3250, TRUE, '');

-- Insert product variants for Smart Watch (assuming it has ID 2)
INSERT INTO product_variants (product_id, type, price, count_in_stock, image) VALUES
(2, 'Sport Band', 279.99, 12, 'https://via.placeholder.com/300x200?text=Smart+Watch+Sport'),
(2, 'Leather Band', 329.99, 8, 'https://via.placeholder.com/300x200?text=Smart+Watch+Leather'),
(2, 'Metal Bracelet', 399.99, 5, 'https://via.placeholder.com/300x200?text=Smart+Watch+Metal');

-- Insert admin user (password: admin123)
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@ecommerce.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Runs automatically the first time the MySQL container starts.
-- The database is created from MYSQL_DATABASE and selected automatically
-- by the MySQL image, so no CREATE DATABASE / USE is needed here.

-- Registered users (password is stored as a bcrypt hash, never plain text)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products shown on the Products page
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description VARCHAR(255),
  price DECIMAL(10,2) NOT NULL,
  image_url VARCHAR(255)
);

-- One row per order (user_id is NULL if a guest checks out)
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  full_name VARCHAR(100) NOT NULL,
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  zip VARCHAR(20) NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- The items that belong to each order
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Sample products
INSERT INTO products (name, description, price, image_url) VALUES
('Wireless Headphones', 'Over-ear Bluetooth headphones with deep bass.', 59.99, '/images/headphones.jpg'),
('Smart Watch', 'Track steps, heart rate and notifications.', 89.50, '/images/smartwatch.jpg'),
('Running Shoes', 'Lightweight and comfortable for daily runs.', 74.00, '/images/shoes.jpg'),
('Backpack', 'Water-resistant backpack with laptop sleeve.', 39.99, '/images/backpack.jpg'),
('Sunglasses', 'UV400 polarized sunglasses.', 24.99, '/images/sunglasses.jpg'),
('Coffee Mug', 'Ceramic mug, 350ml, dishwasher safe.', 9.99, '/images/mug.jpg'),
('Desk Lamp', 'LED desk lamp with adjustable brightness.', 29.00, '/images/lamp.jpg'),
('Bluetooth Speaker', 'Portable speaker with 12-hour battery.', 45.00, '/images/speaker.jpg'),
('Yoga Mat', 'Non-slip 6mm exercise mat.', 19.99, '/images/yogamat.jpg'),
('Water Bottle', 'Insulated steel bottle, keeps drinks cold 24h.', 14.99, '/images/bottle.jpg');

CREATE DATABASE IF NOT EXISTS apt;
USE apt;

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    status ENUM('pending', 'shipped', 'delivered') NOT NULL DEFAULT 'pending',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO orders (customer_name, product_name, status) VALUES 
('Alice Smith', 'Laptop', 'pending'),
('Bob Jones', 'Smartphone', 'shipped');

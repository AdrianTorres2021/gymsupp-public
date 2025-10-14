-- GymSupp Database Schema
-- Run this SQL on your MariaDB server at 192.168.100.71

CREATE TABLE IF NOT EXISTS usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(80),
  email VARCHAR(100) UNIQUE,
  contrasena VARCHAR(255),
  direccion VARCHAR(255),
  telefono VARCHAR(20),
  tipo ENUM('cliente','admin') DEFAULT 'cliente'
);

CREATE TABLE IF NOT EXISTS productos (
  id_producto INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  descripcion TEXT,
  precio DECIMAL(10,2),
  stock INT,
  categoria VARCHAR(50),
  imagen_url VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS carrito (
  id_carrito INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT,
  fecha_creacion DATETIME DEFAULT NOW(),
  estado ENUM('abierto','cerrado') DEFAULT 'abierto',
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

CREATE TABLE IF NOT EXISTS detalle_carrito (
  id_detalle INT AUTO_INCREMENT PRIMARY KEY,
  id_carrito INT,
  id_producto INT,
  cantidad INT,
  subtotal DECIMAL(10,2),
  FOREIGN KEY (id_carrito) REFERENCES carrito(id_carrito),
  FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
);

CREATE TABLE IF NOT EXISTS pagos (
  id_pago INT AUTO_INCREMENT PRIMARY KEY,
  id_carrito INT,
  metodo_pago ENUM('tarjeta','efectivo','transferencia'),
  monto_total DECIMAL(10,2),
  fecha_pago DATETIME DEFAULT NOW(),
  FOREIGN KEY (id_carrito) REFERENCES carrito(id_carrito)
);

-- Seed data (optional)
INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen_url) VALUES
('Whey Protein Gold', 'Proteína de suero concentrada 1kg', 45.99, 50, 'Proteinas', 'https://images.pexels.com/photos/4021808/pexels-photo-4021808.jpeg'),
('Creatina Monohidratada', 'Creatina pura 300g', 25.50, 80, 'Creatinas', 'https://images.pexels.com/photos/6550835/pexels-photo-6550835.jpeg'),
('BCAA 2:1:1', 'Aminoácidos ramificados 500g', 35.00, 60, 'Aminoacidos', 'https://images.pexels.com/photos/6550835/pexels-photo-6550835.jpeg'),
('Pre-Workout Extreme', 'Energía pre-entrenamiento 400g', 40.00, 40, 'Pre-Workout', 'https://images.pexels.com/photos/4021808/pexels-photo-4021808.jpeg'),
('Glutamina Pure', 'L-Glutamina 300g', 30.00, 70, 'Aminoacidos', 'https://images.pexels.com/photos/6550835/pexels-photo-6550835.jpeg'),
('Omega 3 Fish Oil', 'Aceite de pescado 1000mg x 90 caps', 20.00, 100, 'Salud', 'https://images.pexels.com/photos/3683041/pexels-photo-3683041.jpeg');

-- Create admin user (password: admin123)
INSERT INTO usuarios (nombre, email, contrasena, tipo) VALUES
('Admin', 'admin@gymsupp.com', '$2b$10$rZ0YvZ5rY5Z5Z5Z5Z5Z5Z5ZeZeZeZeZeZeZeZeZeZeZeZeZeZeZeZ', 'admin');

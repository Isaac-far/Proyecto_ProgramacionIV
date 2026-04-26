-- ============================================================
-- database.sql - Script de base de datos
-- Proyecto CRUD de Productos - Programación IV
-- ============================================================

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS crud_productos;
USE crud_productos;

-- Crear la tabla productos
CREATE TABLE IF NOT EXISTS productos (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100)   NOT NULL,
  precio      DECIMAL(10, 2) NOT NULL,
  descripcion TEXT,
  stock       INT            DEFAULT 0,
  creado_en   TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);

-- Datos de prueba
INSERT INTO productos (nombre, precio, descripcion, stock) VALUES
  ('Laptop Lenovo IdeaPad', 750.00, 'Procesador Intel i5, 8GB RAM, 256GB SSD', 15),
  ('Mouse Logitech MX Master', 89.99, 'Mouse inalámbrico ergonómico', 40),
  ('Teclado Mecánico Keychron', 120.00, 'Teclado mecánico compacto con switches Red', 25),
  ('Monitor LG 24"', 310.00, 'Panel IPS Full HD 75Hz', 10),
  ('Audífonos Sony WH-1000XM5', 299.99, 'Cancelación de ruido activa', 20);

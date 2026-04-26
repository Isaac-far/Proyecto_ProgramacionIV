// ============================================================
// db.js - Conexión a la base de datos MySQL
// ============================================================

const mysql = require("mysql2");

// Configuración de la conexión
const conexion = mysql.createConnection({
  host: "localhost",      // Dirección del servidor de BD
  user: "root",           // Usuario de MySQL (cambiar según su configuración)
  password: "root",           // Contraseña (cambiar según su configuración)
  database: "crud_productos", // Nombre de la base de datos
});

// Establecer la conexión
conexion.connect((err) => {
  if (err) {
    console.error("Error al conectar con la base de datos:", err.message);
    process.exit(1); // Detiene el servidor si no hay conexión
  }
  console.log("Conexión exitosa a MySQL");
});

module.exports = conexion;

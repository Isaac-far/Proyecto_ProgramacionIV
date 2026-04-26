// ============================================================
// server.js - Servidor Express para el CRUD de Productos
// Programación IV - Proyecto #1
// ============================================================

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 3001;

// --- Middlewares ---
app.use(cors()); // Permite peticiones desde React (puerto distinto)
app.use(express.json()); // Parsear cuerpo JSON de las peticiones

// ============================================================
// RUTAS DEL CRUD
// ============================================================

// READ - Obtener todos los productos
app.get("/api/productos", (req, res) => {
  const sql = "SELECT * FROM productos ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error al obtener productos:", err);
      return res.status(500).json({ error: "Error interno del servidor" });
    }
    res.json(results);
  });
});

// READ - Obtener un producto por ID
app.get("/api/productos/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM productos WHERE id = ?";
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ error: "Error interno del servidor" });
    if (results.length === 0) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(results[0]);
  });
});

// CREATE - Crear un nuevo producto
app.post("/api/productos", (req, res) => {
  const { nombre, precio, descripcion, stock } = req.body;

  // Validación del lado del servidor
  if (!nombre || nombre.trim() === "") {
    return res.status(400).json({ error: "El nombre es obligatorio" });
  }
  if (!precio || isNaN(precio) || Number(precio) <= 0) {
    return res.status(400).json({ error: "El precio debe ser un número mayor a 0" });
  }
  if (stock !== undefined && (isNaN(stock) || Number(stock) < 0)) {
    return res.status(400).json({ error: "El stock no puede ser negativo" });
  }

  const sql = "INSERT INTO productos (nombre, precio, descripcion, stock) VALUES (?, ?, ?, ?)";
  const valores = [nombre.trim(), Number(precio), descripcion || "", Number(stock) || 0];

  db.query(sql, valores, (err, result) => {
    if (err) {
      console.error("Error al crear producto:", err);
      return res.status(500).json({ error: "Error interno del servidor" });
    }
    res.status(201).json({ mensaje: "Producto creado exitosamente", id: result.insertId });
  });
});

// UPDATE - Actualizar un producto existente
app.put("/api/productos/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, precio, descripcion, stock } = req.body;

  // Validación del lado del servidor
  if (!nombre || nombre.trim() === "") {
    return res.status(400).json({ error: "El nombre es obligatorio" });
  }
  if (!precio || isNaN(precio) || Number(precio) <= 0) {
    return res.status(400).json({ error: "El precio debe ser un número mayor a 0" });
  }

  const sql = "UPDATE productos SET nombre = ?, precio = ?, descripcion = ?, stock = ? WHERE id = ?";
  const valores = [nombre.trim(), Number(precio), descripcion || "", Number(stock) || 0, id];

  db.query(sql, valores, (err, result) => {
    if (err) {
      console.error("Error al actualizar producto:", err);
      return res.status(500).json({ error: "Error interno del servidor" });
    }
    if (result.affectedRows === 0) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ mensaje: "Producto actualizado exitosamente" });
  });
});

// DELETE - Eliminar un producto
app.delete("/api/productos/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM productos WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error al eliminar producto:", err);
      return res.status(500).json({ error: "Error interno del servidor" });
    }
    if (result.affectedRows === 0) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ mensaje: "Producto eliminado exitosamente" });
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

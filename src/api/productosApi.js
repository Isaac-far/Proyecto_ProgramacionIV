// ============================================================
// src/api/productosApi.js
// Módulo que centraliza todas las llamadas al servidor Express
// ============================================================

const BASE_URL = "/api/productos";

// Obtener todos los productos
export async function getProductos() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
}

// Crear un nuevo producto
export async function crearProducto(producto) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al crear producto");
  return data;
}

// Actualizar un producto existente
export async function actualizarProducto(id, producto) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al actualizar producto");
  return data;
}

// Eliminar un producto
export async function eliminarProducto(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error al eliminar producto");
  return data;
}

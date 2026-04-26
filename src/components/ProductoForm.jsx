// ============================================================
// src/components/ProductForm.jsx
// Formulario para crear y editar productos con validaciones
// ============================================================

import { useState, useEffect } from "react";

// Valores por defecto del formulario (estado vacío)
const FORM_VACIO = { nombre: "", precio: "", descripcion: "", stock: "" };

export default function ProductoForm({ productoEditar, onGuardar, onCancelar }) {
  const [form, setForm] = useState(FORM_VACIO);
  const [errores, setErrores] = useState({});

  // Si viene un producto a editar, llenar el formulario
  useEffect(() => {
    if (productoEditar) {
      setForm({
        nombre: productoEditar.nombre,
        precio: productoEditar.precio,
        descripcion: productoEditar.descripcion || "",
        stock: productoEditar.stock,
      });
    } else {
      setForm(FORM_VACIO);
    }
    setErrores({});
  }, [productoEditar]);

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Limpiar el error del campo cuando el usuario escribe
    if (errores[name]) setErrores((prev) => ({ ...prev, [name]: "" }));
  };

  // Validación del lado del cliente
  const validar = () => {
    const nuevosErrores = {};
    if (!form.nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio";
    }
    if (!form.precio || isNaN(form.precio) || Number(form.precio) <= 0) {
      nuevosErrores.precio = "Ingrese un precio válido mayor a 0";
    }
    if (form.stock !== "" && (isNaN(form.stock) || Number(form.stock) < 0)) {
      nuevosErrores.stock = "El stock no puede ser negativo";
    }
    return nuevosErrores;
  };

  // Manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    const erroresValidados = validar();
    if (Object.keys(erroresValidados).length > 0) {
      setErrores(erroresValidados);
      return;
    }
    // Formatear datos antes de enviar
    onGuardar({
      nombre: form.nombre.trim(),
      precio: Number(form.precio),
      descripcion: form.descripcion.trim(),
      stock: Number(form.stock) || 0,
    });
  };

  const esEdicion = !!productoEditar;

  return (
    <div className="form-card">
      <h2 className="form-title">
        {esEdicion ? "✏️ Editar Producto" : "➕ Nuevo Producto"}
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        {/* Campo: Nombre */}
        <div className="campo">
          <label htmlFor="nombre">Nombre *</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Ej: Laptop Lenovo IdeaPad"
            className={errores.nombre ? "input-error" : ""}
          />
          {errores.nombre && <span className="error-msg">{errores.nombre}</span>}
        </div>

        {/* Fila: Precio y Stock */}
        <div className="fila-doble">
          <div className="campo">
            <label htmlFor="precio">Precio ($) *</label>
            <input
              id="precio"
              name="precio"
              type="number"
              value={form.precio}
              onChange={handleChange}
              placeholder="0.00"
              min="0.01"
              step="0.01"
              className={errores.precio ? "input-error" : ""}
            />
            {errores.precio && <span className="error-msg">{errores.precio}</span>}
          </div>

          <div className="campo">
            <label htmlFor="stock">Stock</label>
            <input
              id="stock"
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              placeholder="0"
              min="0"
              className={errores.stock ? "input-error" : ""}
            />
            {errores.stock && <span className="error-msg">{errores.stock}</span>}
          </div>
        </div>

        {/* Campo: Descripción */}
        <div className="campo">
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            placeholder="Descripción opcional del producto..."
            rows={3}
          />
        </div>

        {/* Botones */}
        <div className="form-botones">
          <button type="submit" className="btn-guardar">
            {esEdicion ? "Guardar Cambios" : "Crear Producto"}
          </button>
          {esEdicion && (
            <button type="button" className="btn-cancelar" onClick={onCancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

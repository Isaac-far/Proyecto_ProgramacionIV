// ============================================================
// src/App.jsx - Componente principal de la aplicación
// Orquesta el formulario y la tabla, maneja el estado global
// ============================================================

import { useState, useEffect } from "react";
import ProductoForm from "./components/ProductoForm";
import ProductoTabla from "./components/ProductoTabla";
import {
  getProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "./api/productosApi";
import "./App.css";

export default function App() {
  const [productos, setProductos] = useState([]);
  const [productoEditar, setProductoEditar] = useState(null); // null = modo crear
  const [cargando, setCargando] = useState(true);
  const [alerta, setAlerta] = useState(null); // { tipo: "exito"|"error", mensaje: "..." }

  // Cargar productos al montar el componente
  useEffect(() => {
    cargarProductos();
  }, []);

  // Ocultar la alerta después de 3 segundos
  useEffect(() => {
    if (alerta) {
      const timer = setTimeout(() => setAlerta(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [alerta]);

  // Obtener la lista de productos desde el servidor
  const cargarProductos = async () => {
    setCargando(true);
    try {
      const data = await getProductos();
      setProductos(data);
    } catch (err) {
      mostrarAlerta("error", "No se pudo conectar con el servidor");
    } finally {
      setCargando(false);
    }
  };

  // Mostrar una alerta temporal
  const mostrarAlerta = (tipo, mensaje) => {
    setAlerta({ tipo, mensaje });
  };

  // Guardar: crea o actualiza según si hay producto en edición
  const handleGuardar = async (datosForm) => {
    try {
      if (productoEditar) {
        await actualizarProducto(productoEditar.id, datosForm);
        mostrarAlerta("exito", "Producto actualizado correctamente");
      } else {
        await crearProducto(datosForm);
        mostrarAlerta("exito", "Producto creado correctamente");
      }
      setProductoEditar(null);
      await cargarProductos();
    } catch (err) {
      mostrarAlerta("error", err.message);
    }
  };

  // Activar modo edición con el producto seleccionado
  const handleEditar = (producto) => {
    setProductoEditar(producto);
    // Hacer scroll hacia el formulario en pantallas pequeñas
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Cancelar edición y volver al modo crear
  const handleCancelar = () => {
    setProductoEditar(null);
  };

  // Eliminar un producto
  const handleEliminar = async (id) => {
    try {
      await eliminarProducto(id);
      mostrarAlerta("exito", "Producto eliminado correctamente");
      await cargarProductos();
    } catch (err) {
      mostrarAlerta("error", err.message);
    }
  };

  return (
    <div className="app">
      {/* Encabezado */}
      <header className="app-header">
        <h1>📦 Gestión de Productos</h1>
        <p>Sistema CRUD — Programación IV</p>
      </header>

      {/* Alerta global */}
      {alerta && (
        <div className={`alerta alerta-${alerta.tipo}`}>
          {alerta.tipo === "exito" ? "✅" : "❌"} {alerta.mensaje}
        </div>
      )}

      <main className="app-main">
        {/* Formulario (izquierda) */}
        <section className="seccion-form">
          <ProductoForm
            productoEditar={productoEditar}
            onGuardar={handleGuardar}
            onCancelar={handleCancelar}
          />
        </section>

        {/* Tabla (derecha / abajo) */}
        <section className="seccion-tabla">
          <div className="tabla-header">
            <h2>Lista de Productos</h2>
            <span className="contador">{productos.length} registros</span>
          </div>
          <ProductoTabla
            productos={productos}
            onEditar={handleEditar}
            onEliminar={handleEliminar}
            cargando={cargando}
          />
        </section>
      </main>
      <footer className="app-footer">
        <p>Proyecto desarrollado para el curso de Programación IV — UNA, I Ciclo 2026</p>
        <p className="footer-integrantes">Isaac · Fabricio · Camila · Jose David</p>
      </footer>
    </div>
  );
}

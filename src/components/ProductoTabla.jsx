// ============================================================
// src/components/ProductoTabla.jsx
// Tabla que lista todos los productos con acciones de editar/eliminar
// ============================================================

export default function ProductoTabla({ productos, onEditar, onEliminar, cargando }) {
  // Estado de carga
  if (cargando) {
    return <div className="estado-mensaje">Cargando productos...</div>;
  }

  // Sin registros
  if (productos.length === 0) {
    return (
      <div className="estado-mensaje">
        No hay productos registrados. ¡Crea el primero!
      </div>
    );
  }

  return (
    <div className="tabla-wrapper">
      <table className="tabla-productos">
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td className="td-id">{p.id}</td>
              <td className="td-nombre">{p.nombre}</td>
              <td className="td-precio">${Number(p.precio).toFixed(2)}</td>
              <td>
                {/* Badge de stock: verde si hay, rojo si está en 0 */}
                <span className={`badge-stock ${p.stock > 0 ? "en-stock" : "sin-stock"}`}>
                  {p.stock}
                </span>
              </td>
              <td className="td-descripcion">{p.descripcion || "—"}</td>
              <td className="td-acciones">
                <button
                  className="btn-editar"
                  onClick={() => onEditar(p)}
                  title="Editar producto"
                >
                  ✏️ Editar
                </button>
                <button
                  className="btn-eliminar"
                  onClick={() => {
                    if (window.confirm(`¿Eliminar "${p.nombre}"?`)) {
                      onEliminar(p.id);
                    }
                  }}
                  title="Eliminar producto"
                >
                  🗑️ Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

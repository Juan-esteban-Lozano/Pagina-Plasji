import React, { useState } from "react";
import "./Catalogo.css";

const productos = [
  { id: 1, nombre: "Envase Hermético 1L", descripcion: "Envase Hermético 1L. Fabricado en HDPE reciclado, con tapa de rosca estándar. Idealpara solventes, pinturas o productos de limpieza.Cumple con normativas de seguridad ydiferenciación visual", imagen: "/Producto1.png" },
  { id: 2, nombre: "Envase Hermético 500ml", descripcion: "Envase Hermético 500ml. Fabricado en HDPE reciclado, con tapa de rosca estándar. Ideal para solventes, pinturas o productos de limpieza. Cumple con normativas de seguridad y diferenciación visual.", imagen: "/Producto2.png" },
  { id: 3, nombre: "Envase Hermético 250ml", descripcion: "Envase Hermético 250ml. Fabricado en HDPE reciclado, con tapa de rosca estándar. Ideal para solventes, pinturas o productos de limpieza. Cumple con normativas de seguridad y diferenciación visual.", imagen: "/Producto3.png" },
  { id: 4, nombre: "Botella 1L", descripcion: "Botella 1L. Fabricado en HDPE reciclado, con tapa de rosca estándar. Ideal para solventes, pinturas o productos de limpieza. Cumple con normativas de seguridad y diferenciación visual.", imagen: "/Producto4.png" },
  { id: 5, nombre: "Botella 750ml ", descripcion: "Botella 750ml. Fabricado en HDPE reciclado, con tapa de rosca estándar. Ideal para solventes, pinturas o productos de limpieza. Cumple con normativas de seguridad y diferenciación visual.", imagen: "/Producto5.png" },
  { id: 6, nombre: "Botella 500ml", descripcion: "Botella 500ml. Fabricado en HDPE reciclado, con tapa de rosca estándar. Ideal para solventes, pinturas o productos de limpieza. Cumple con normativas de seguridad y diferenciación visual.", imagen: "/Producto6.png" },
  { id: 7, nombre: "Botella 500ml", descripcion: "Botella 500ml. Fabricado en HDPE reciclado, con tapa de rosca estándar. Ideal para solventes, pinturas o productos de limpieza. Cumple con normativas de seguridad y diferenciación visual.", imagen: "/Producto7.png" },
  { id: 8, nombre: "BOTELLA 250 ml", descripcion: "Botella 250ml. Fabricado en HDPE reciclado, con tapa de rosca estándar. Ideal para solventes, pinturas o productos de limpieza. Cumple con normativas de seguridad y diferenciación visual", imagen: "/Producto8.png" },
  { id: 9, nombre: "BOTELLA 125 ml", descripcion: "Botella 125ml. Fabricado en HDPE reciclado, con tapa de rosca estándar. Ideal para solventes, pinturas o productos de limpieza. Cumple con normativas de seguridad y diferenciación visual", imagen: "/Producto9.png" },
];

function Catalogo() {
  const [selected, setSelected] = useState(null);

  const toggleInfo = (id) => {
    setSelected(selected === id ? null : id);
  };

  return (
    <div className="catalogo-container">
      <h1 className="catalogo-title">Catálogo de Envases Plasji</h1>

      <div className="productos-grid">
        {productos.map((producto, index) => (
          <div
            key={producto.id}
            className={`producto-card ${index % 2 === 0 ? "left" : "right"} ${
              selected === producto.id ? "active" : ""
            }`}
            onClick={() => toggleInfo(producto.id)}
          >
            <img src={producto.imagen} alt={producto.nombre} className="producto-imagen" />

            <div className={`producto-info ${selected === producto.id ? "show" : ""}`}>
              <h2>{producto.nombre}</h2>
              <p>{producto.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalogo;

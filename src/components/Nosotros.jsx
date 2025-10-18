import React, { useState } from "react";
import "./Nosotros.css";

const empresaData = {
  descripcion: {
    nombre: "Envases Plasji",
    giro: "Industrial (fabricación de envases plásticos reciclados)",
    ubicacion: "Celaya, Guanajuato",
    tamano:
      "PYME con 27 años de operación; base B2B consolidada (ferreterías, tlapalerías, pintura, limpieza)",
    materiales: [
      "HDPE/LDPE (polietileno de alta/baja densidad) para solventes/limpieza/pinturas",
      "PP (polipropileno) para cierres/tapas y algunos envases",
    ],
    descripcionExtra:
      "Para envases seguros, cómodos y responsables: descubre la diferencia con Plasji y haz tu elección inteligente.",
    imagen: "/envases-plasji.png", // agrega la ruta correcta de tu imagen
  },
  justificacion: [
    "Regulación y seguridad: PLASJI ofrece envases diseñados para químicos, con diseño anti-confusión.",
    "Sustentabilidad: Integración de reciclaje propio y garrafas de segundo uso.",
    "Demanda del Bajío: Agro, químico, pinturas, limpieza.",
  ],
  metas: [
    "Envases reciclados y regulados, hechos en el Bajío, con compra simple y soporte inmediato por WhatsApp.",
    "Cumplimiento: Líneas específicas para solventes/químicos.",
    "Desempeño: Espesores controlados, roscas estándar, pruebas de compatibilidad.",
    "Servicio digital: Cotización <10 min; pedidos en 3–5 clics; seguimiento con notificaciones.",
    "Costo/beneficio: Precios competitivos frente a virgen.",
  ],
  misionVisionValores: {
    mision:
      "Fabricar y comercializar envases plásticos reciclados y regulados, con calidad industrial y trazabilidad, ofreciendo un servicio digital ágil.",
    vision:
      "Para 2030, ser referente regional en envases reciclados con venta digital, convirtiendo al Bajío en un hub de economía circular.",
    valores: [
      "Responsabilidad ambiental",
      "Honestidad",
      "Compromiso con la calidad",
      "Innovación",
      "Respeto",
      "Trabajo en equipo",
    ],
  },
  objetivos: {
    cortoPlazo: "Página web y ventas digitales +15%.",
    medianoPlazo: "Expansión a Querétaro y Bajío, +30% ventas digitales.",
    largoPlazo: "Liderazgo regional y diversificación sustentable.",
  },
  ventajas: [
    "Regulación y seguridad",
    "Sustentabilidad real (60% PCR mínimo)",
    "Digitalización ágil (cotización <10 min)",
    "Portafolio completo especializado",
    "Trayectoria y confianza",
  ],
};

function Nosotros() {
  const [activeCard, setActiveCard] = useState(null);

  const misionVisionValoresCards = [
    { title: "Misión", content: empresaData.misionVisionValores.mision },
    { title: "Visión", content: empresaData.misionVisionValores.vision },
    {
      title: "Valores",
      content: (
        <ul>
          {empresaData.misionVisionValores.valores.map((val, i) => (
            <li key={i}>{val}</li>
          ))}
        </ul>
      ),
    },
  ];

  const toggleCard = (index) => {
    setActiveCard(activeCard === index ? null : index);
  };

  return (
    <div className="nosotros-container">
      <h1 className="section-title">{empresaData.descripcion.nombre}</h1>

      <img
        src={empresaData.descripcion.imagen}
        alt="Envases Plasji"
        className="empresa-image"
      />

      <p className="descripcion-extra">{empresaData.descripcion.descripcionExtra}</p>

      {/* === TRES CUADROS HORIZONTALES === */}
      <div className="top-sections">
        <section className="nosotros-section top">
          <h2>Descripción de la Empresa</h2>
          <p>
            <strong>Giro:</strong> {empresaData.descripcion.giro}
          </p>
          <p>
            <strong>Ubicación:</strong> {empresaData.descripcion.ubicacion}
          </p>
          <p>
            <strong>Tamaño:</strong> {empresaData.descripcion.tamano}
          </p>
          <p>
            <strong>Materiales:</strong>
          </p>
          <ul className="nosotros-list">
            {empresaData.descripcion.materiales.map((mat, i) => (
              <li key={i}>{mat}</li>
            ))}
          </ul>
        </section>

        <section className="nosotros-section top">
          <h2>Justificación de la Empresa</h2>
          <ul className="nosotros-list">
            {empresaData.justificacion.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="nosotros-section top">
          <h2>Metas (Propuesta de Valor)</h2>
          <ul className="nosotros-list">
            {empresaData.metas.map((meta, i) => (
              <li key={i}>{meta}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* === CÍRCULOS EN ZIGZAG === */}
      <div className="circle-section-group">
        <div className="circle-row">
          {misionVisionValoresCards.map((card, index) => (
            <section
              key={index}
              className={`nosotros-section circle ${activeCard === index ? "active" : ""}`}
              onClick={() => toggleCard(index)}
            >
              <h2>{card.title}</h2>
              <div className="card-content">{card.content}</div>
            </section>
          ))}
        </div>

        <div className="circle-row offset">
          <section className="nosotros-section circle">
            <h2>Objetivos</h2>
            <p>
              <strong>Corto plazo:</strong> {empresaData.objetivos.cortoPlazo}
            </p>
            <p>
              <strong>Mediano plazo:</strong> {empresaData.objetivos.medianoPlazo}
            </p>
            <p>
              <strong>Largo plazo:</strong> {empresaData.objetivos.largoPlazo}
            </p>
          </section>

          <section className="nosotros-section circle">
            <h2>Ventajas Competitivas</h2>
            <ul className="nosotros-list">
              {empresaData.ventajas.map((ventaja, i) => (
                <li key={i}>{ventaja}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Nosotros;

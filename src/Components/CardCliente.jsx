import React from "react";
import "./CardCliente.css";

function CardCliente({ nombre, email, ciudad, imagen }) {
  return (
    <div className="card-cliente">
      <img src={imagen} alt={nombre} className="card-imagen" />
      <p className="card-nombre">{nombre}</p>
      <p className="card-email">{email}</p>
      <p><strong>Ciudad:</strong> {ciudad}</p>
    </div>
  );
}

export default CardCliente;

import React, { useState } from "react";
import CardCliente from "./CardCliente";
import "./ListaClientes.css";

// Importar imágenes locales
import img1 from "../assets/cliente1.png";
import img2 from "../assets/cliente2.png";
import img3 from "../assets/cliente3.png";

function ListaClientes() {
  const [clientes, setClientes] = useState([
    { id: 1, nombre: "Juan Pérez", email: "juan@gmail.com", ciudad: "Bogotá", imagen: img1 },
    { id: 2, nombre: "Ana López", email: "ana@gmail.com", ciudad: "Medellín", imagen: img2 },
    { id: 3, nombre: "Carlos Díaz", email: "carlos@gmail.com", ciudad: "Cali", imagen: img3 },
  ]);

  const agregarCliente = () => {
    const nuevo = {
      id: clientes.length + 1,
      nombre: "Nuevo Cliente",
      email: "nuevo@gmail.com",
      ciudad: "Barranquilla",
      imagen: img1 // puedes usar una imagen por defecto de assets
    };
    setClientes([...clientes, nuevo]);
  };

  return (
    <div className="lista-clientes-container">
      <button className="btn-agregar" onClick={agregarCliente}>
        ➕ Agregar Cliente
      </button>
      <div className="clientes-grid">
        {clientes.map((cliente) => (
          <CardCliente
            key={cliente.id}
            nombre={cliente.nombre}
            email={cliente.email}
            ciudad={cliente.ciudad}
            imagen={cliente.imagen}
          />
        ))}
      </div>
    </div>
  );
}

export default ListaClientes;

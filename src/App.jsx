import React from "react";
import ListaClientes from "./Components/ListaClientes";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Gestión de Clientes</h1>
      <ListaClientes />
    </div>
  );
}

export default App;

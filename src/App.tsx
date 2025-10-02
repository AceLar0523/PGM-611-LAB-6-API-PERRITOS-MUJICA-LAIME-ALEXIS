import React from "react";
import ModeloListaPerrito from "../src/componentes/ModeloListaPerrito";

const App: React.FC = () => {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9f9",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333" }}>
        🐾 BUSCA TU PERRITO 🐾
      </h1>
      <ModeloListaPerrito />
    </div>
  );
};

export default App;

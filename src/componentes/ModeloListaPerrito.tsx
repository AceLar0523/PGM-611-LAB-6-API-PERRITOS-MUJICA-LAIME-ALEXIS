import React, { useState, useEffect } from "react";
// Servicios
import { fetchRazas, fetchPerritoPorRaza, Perrito } from "../service/sketchServiceperritos";

const ModeloListaPerrito: React.FC = () => {
    // Estados
    const [razas, setRazas] = useState<string[]>([]);
    // Raza seleccionada
    const [razaSeleccionada, setRazaSeleccionada] = useState<string>("");
    // Perrito generado
    const [perrito, setPerrito] = useState<Perrito | null>(null);

    // Cargar razas al inicio
    useEffect(() => {
        //funcion asincrona para cargar las razas
        const cargarRazas = async () => {
            //llama a la funcion fetchRazas del servicio
            const lista = await fetchRazas();
            // busca la raza seleccionada
            setRazas(lista);
            if (lista.length > 0) setRazaSeleccionada(lista[0]);
        };
        cargarRazas();
    }, []);

    // Generar perrito de la raza seleccionada
    const generarPerrito = async () => {
        //si no hay raza seleccionada no hace nada
        if (!razaSeleccionada) return;
        //llama a la funcion fetchPerritoPorRaza del servicio
        const nuevoPerrito = await fetchPerritoPorRaza(razaSeleccionada);
        setPerrito(nuevoPerrito);
    };

    return (
        // contenedor de estilos
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h2>Generador de Perritos por Raza</h2>
            <select
                value={razaSeleccionada}
                onChange={(e) => setRazaSeleccionada(e.target.value)}
                style={{ padding: "10px", margin: "10px", borderRadius: "5px" }}
            >
                {razas.map((raza) => (
                    <option key={raza} value={raza}>
                        {raza}
                    </option>
                ))}
            </select>

            <button
                onClick={generarPerrito}
                style={{
                    padding: "10px 20px",
                    backgroundColor: "#a198c2ff",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                }}
            >
                Generar Perrito
            </button>

            {perrito && (
                <div style={{ marginTop: "20px" }}>
                    <img
                        src={perrito.imageUrl}
                        alt="Perrito aleatorio"
                        style={{ width: "300px", borderRadius: "10px", boxShadow: "0 4px 8px rgba(0,0,0,0.2)" }}
                    />
                </div>
            )}
        </div>
    );
};

export default ModeloListaPerrito;

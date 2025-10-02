import axios from "axios";

export interface Perrito {
  imageUrl: string;
}

// Define la estructura del response de razas
export interface RazaResponse {
  [key: string]: string[];
}

// API Base URL
const API_URL = "https://dog.ceo/api";

// Obtener todas las razas
export const fetchRazas = async (): Promise<string[]> => {
  try {
    //Hace la peticion a la API
    const response = await axios.get(`${API_URL}/breeds/list/all`);
    //Extrae las razas del response
    const razas = response.data.message as RazaResponse;

    // Convertir a un array simple de strings (raza-subraza)
    //crea un array vacio
    const listaRazas: string[] = [];
    //recorre el objeto razas
    //Explica el procedimiento de manejo de subrazas
    // Si una raza tiene subrazas, las combina con un guion (e.g., "bulldog-french")
    // Si no tiene subrazas, simplemente añade la raza (e.g., "beagle")
    Object.keys(razas).forEach((raza) => {
      if (razas[raza].length > 0) {
        razas[raza].forEach((subraza) => {
          listaRazas.push(`${raza}-${subraza}`);
        });
      } else {
        listaRazas.push(raza);
      }
    });
    //linea para ordenar las razas alfabeticamente
    return listaRazas.sort();
    //retorna el array de razas
  } catch (error) {
    //comenta el error en la consola
    console.error("Error al obtener las razas:", error);
    return [];
  }
};

// Obtener perrito aleatorio por raza
export const fetchPerritoPorRaza = async (
  raza: string
): Promise<Perrito | null> => {
  try {
    //Logica para manejar razas con subrazas
    const url = raza.includes("-")
      ? `${API_URL}/breed/${raza.replace("-", "/")}/images/random`
      : `${API_URL}/breed/${raza}/images/random`;
    //Hace la peticion a la API
    const response = await axios.get(url);
    return { imageUrl: response.data.message };
    //retorna la imagen del perrito
  } catch (error) {
    console.error("Error al obtener perrito por raza:", error);
    return null;
  }
};

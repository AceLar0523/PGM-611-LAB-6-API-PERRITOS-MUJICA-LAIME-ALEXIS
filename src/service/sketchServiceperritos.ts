import axios from "axios";

export interface Perrito {
  imageUrl: string;
}

export interface RazaResponse {
  [key: string]: string[];
}

// API Base URL
const API_URL = "https://dog.ceo/api";

// Obtener todas las razas
export const fetchRazas = async (): Promise<string[]> => {
  try {
    const response = await axios.get(`${API_URL}/breeds/list/all`);
    const razas = response.data.message as RazaResponse;

    // Convertir a un array simple de strings (raza-subraza)
    //crea un array vacio
    const listaRazas: string[] = [];
    //recorre el objeto razas
    Object.keys(razas).forEach((raza) => {
        //si la raza tiene subrazas las agrega al array con el formato raza-subraza
      if (razas[raza].length > 0) {
        razas[raza].forEach((subraza) => {
          listaRazas.push(`${raza}-${subraza}`);
        });
        //si no tiene subrazas solo agrega la raza
      } else {
        listaRazas.push(raza);
      }
    }); 

    return listaRazas.sort();
  } catch (error) {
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
  } catch (error) {
    console.error("Error al obtener perrito por raza:", error);
    return null;
  }
};

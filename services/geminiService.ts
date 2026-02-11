import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStyleConsultation = async (
  faceShape: string,
  hairType: string,
  stylePreference: string
): Promise<string> => {
  try {
    const prompt = `
      Actúa como un barbero experto y consultor de imagen de alto nivel.
      Recomienda 3 estilos de corte de cabello específicos para un cliente con las siguientes características:
      - Forma de rostro: ${faceShape}
      - Tipo de cabello: ${hairType}
      - Preferencia de estilo: ${stylePreference}

      Formato de respuesta: Devuelve solo texto plano, sé breve y sofisticado. 
      Para cada estilo usa el formato: 
      "Nombre del Corte: Descripción breve de por qué le queda bien."
      No uses markdown excesivo.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "No pudimos generar una recomendación en este momento.";
  } catch (error) {
    console.error("Error fetching style consultation:", error);
    return "Lo sentimos, nuestro estilista virtual no está disponible en este momento.";
  }
};

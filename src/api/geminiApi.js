const CACHE_KEYS = {
  arte: (titulo) => `wikihop_ascii_${titulo.toLowerCase().replace(/\s+/g, '_')}`
};

export async function generarArteWiki(titulo) {
  const cacheKey = CACHE_KEYS.arte(titulo);
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch(e) {
      console.warn("Error parseando cache, ignorando...", e);
    }
  }

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("No hay API Key de Gemini configurada.");
  }

  const prompt = `Eres un artista especializado en ASCII ART minimalista y muy representativo. Tu trabajo es crear una representación tipográfica reconocible y elegante del tema central: "${titulo}" para mostrarse sobre un pergamino.
  
Responde ÚNICAMENTE con un objeto JSON con esta estructura exacta, sin explicaciones, sin texto extra, sin envolverlo en markdown:

{
  "ascii": "aquí el dibujo ASCII",
  "mood": "descripción de 3 palabras"
}

Reglas estrictas para el dibujo ASCII:
- Debe representar CLARAMENTE el concepto central de "${titulo}". No hagas patrones abstractos genéricos, haz siluetas o formas icónicas asociadas a dicho tema.
- Ancho máximo: 40 caracteres.
- Alto máximo: 12 líneas.
- Utiliza caracteres limpios y sutiles como: . : - = + * # % @ / \\ | _ ( ) { } [ ] 
- Asegúrate de que tenga un aire retro o minimalista.
- Muy importante: para el valor "ascii" en el JSON, escapa los saltos de línea usando \\n y escapa las barras invertidas como \\\\ para que sea un JSON válido.
- No pongas bordes ni marcos, la aplicación lo colocará si es necesario.`;

  const model = "gemini-2.0-flash-lite"; // Usamos flash-lite que tiene límites de cuota gratuitos significativamente superiores
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const fetchWithRetry = async (retries = 2, delay = 1000) => {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7 }
        })
      });

      if (res.status === 429 && retries > 0) {
        console.warn(`Límite de cuota excedido (429). Reintentando en ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        return fetchWithRetry(retries - 1, delay * 2);
      }

      if (!res.ok) {
         throw new Error(`Error HTTP: ${res.status}`);
      }

      const data = await res.json();
      let textResult = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if(!textResult) throw new Error("Respuesta de Gemini vacía o malformada");

      textResult = textResult.replace(/^```json\s*/, '').replace(/```\s*$/, '').trim();
      const parsedJSON = JSON.parse(textResult);
      
      localStorage.setItem(cacheKey, JSON.stringify(parsedJSON));
      return parsedJSON;
    } catch (error) {
      if (retries > 0 && !error.message.includes('429')) { // Retry other errors too? Let's just do it on fetch errors.
         await new Promise(resolve => setTimeout(resolve, delay));
         return fetchWithRetry(retries - 1, delay * 2);
      }
      throw error;
    }
  };

  try {
    return await fetchWithRetry();
  } catch (error) {
    console.error("Error al generar arte con Gemini:", error);
    throw error;
  }
}

// Se ha eliminado renderWikiArtToDOM puesto que la renderización ahora es gestionada
// de manera declarativa mediante el componente React <WikiArt />.


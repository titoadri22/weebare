export default async function handler(req, res) {
  // Solo permitimos peticiones POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } });
  }

  try {
    const { messages } = req.body;

    // Hacemos la petición a la API de Groq desde el servidor
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`, // La clave se lee de Vercel de forma segura
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: messages,
        temperature: 0.7
      })
    });

    const data = await response.json();
    
    // Devolvemos la respuesta de Groq al frontend
    res.status(200).json(data);
  } catch (error) {
    console.error("Error al conectar con la API:", error);
    res.status(500).json({ error: { message: "Error interno del servidor" } });
  }
}

import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { topic, tone, length } = body;

    if (!topic) {
      return NextResponse.json({ error: 'El tema es requerido' }, { status: 400 });
    }

    // Construir el prompt
    let prompt = `Escribe un post para LinkedIn sobre el siguiente tema: "${topic}".`;
    if (tone) {
      prompt += ` El tono debe ser: ${tone}.`;
    }
    if (length) {
      const lengthMap = { short: 'corto', medium: 'mediano', long: 'largo' };
      prompt += ` La extensión debe ser: ${lengthMap[length as keyof typeof lengthMap] || 'mediana'}.`;
    }
    
    prompt += ` Asegúrate de incluir algunos hashtags relevantes al final.`;

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: 'Eres un experto creador de contenido profesional para redes sociales (especialmente LinkedIn).' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'Error en la API de Groq');
    }

    const content = data.choices[0].message.content;
    
    // Extraer hashtags del contenido (opcional, para mantener compatibilidad con el frontend)
    const hashtagsMatch = content.match(/#[\wñáéíóú]+/gi);
    const hashtags = hashtagsMatch ? Array.from(new Set(hashtagsMatch)) : [];
    
    // Limpiar el contenido de hashtags al final si queremos separarlos, pero por simplicidad
    // podemos dejar el contenido tal cual y devolver los hashtags extraídos también.

    return NextResponse.json({
      topic,
      content,
      hashtags,
      generatedAt: new Date().toISOString(),
    });

  } catch (error: any) {
    console.error('Error generating post:', error);
    return NextResponse.json(
      { error: error.message || 'Error interno del servidor generando el post' },
      { status: 500 }
    );
  }
}

import { AppError } from '@/lib/errors';

const GROQ_CHAT_URL = 'https://api.groq.com/openai/v1/chat/completions';
const REQUEST_TIMEOUT_MS = 30_000;

export type ChatMessage = { role: 'system' | 'user'; content: string };

type ChatCompletionOptions = {
  apiKey: string;
  model: string;
  messages: ChatMessage[];
  temperature?: number;
};

type GroqResponse = {
  choices?: { message?: { content?: string } }[];
  error?: { message?: string };
};

const toProviderError = (status: number) => {
  if (status === 401) return new AppError('La API key de Groq no es válida.', 502);
  if (status === 429) return new AppError('El proveedor de IA está saturado. Intenta en unos segundos.', 503);
  return new AppError('El proveedor de IA no respondió correctamente. Intenta de nuevo.', 502);
};

/**
 * Calls Groq's OpenAI-compatible chat endpoint in JSON mode and returns the raw message text.
 */
export const createJsonChatCompletion = async ({
  apiKey,
  model,
  messages,
  temperature = 0.7,
}: ChatCompletionOptions): Promise<string> => {
  let response: Response;
  try {
    response = await fetch(GROQ_CHAT_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        response_format: { type: 'json_object' },
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    const isTimeout = error instanceof DOMException && error.name === 'TimeoutError';
    throw new AppError(
      isTimeout ? 'La IA tardó demasiado en responder. Intenta de nuevo.' : 'No se pudo conectar con el proveedor de IA.',
      isTimeout ? 504 : 502,
      error,
    );
  }

  const data = (await response.json().catch(() => ({}))) as GroqResponse;
  if (!response.ok) {
    console.error('[groq] request failed', response.status, data.error?.message);
    throw toProviderError(response.status);
  }

  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new AppError('La IA devolvió una respuesta vacía. Intenta de nuevo.', 502);
  return content;
};

import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import {
  generatePostInputSchema,
  type ApiErrorResponse,
  type GeneratePostResponse,
} from '@/features/post-generator/schema';
import { generatePost } from '@/lib/ai/generatePost';
import { getServerEnv } from '@/lib/env';
import { isAppError } from '@/lib/errors';
import { checkRateLimit, getClientId } from '@/lib/rateLimit';

const errorResponse = (body: ApiErrorResponse, status: number, headers?: HeadersInit) =>
  Response.json(body, { status, headers });

export async function POST(request: Request) {
  try {
    const { RATE_LIMIT_PER_MINUTE } = getServerEnv();

    const rateLimit = checkRateLimit(getClientId(request.headers), RATE_LIMIT_PER_MINUTE);
    if (!rateLimit.allowed) {
      return errorResponse(
        { error: `Alcanzaste el límite de generaciones. Intenta en ${rateLimit.retryAfterSeconds} s.` },
        429,
        { 'Retry-After': String(rateLimit.retryAfterSeconds) },
      );
    }

    const body: unknown = await request.json().catch(() => null);
    const parsed = generatePostInputSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse(
        { error: 'Revisa los datos del formulario.', fieldErrors: z.flattenError(parsed.error).fieldErrors },
        400,
      );
    }

    const post = await generatePost(parsed.data);
    const response: GeneratePostResponse = {
      ...post,
      id: randomUUID(),
      input: parsed.data,
      generatedAt: new Date().toISOString(),
    };
    return Response.json(response);
  } catch (error) {
    if (isAppError(error)) {
      if (error.status >= 500) console.error('[generate-post]', error.message, error.cause);
      return errorResponse({ error: error.message }, error.status);
    }

    console.error('[generate-post] unexpected error', error);
    return errorResponse({ error: 'Ocurrió un error inesperado. Intenta de nuevo.' }, 500);
  }
}

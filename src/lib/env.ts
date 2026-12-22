import { z } from 'zod';
import { AppError } from './errors';

const DEFAULT_MODEL = 'llama-3.3-70b-versatile';
const DEFAULT_RATE_LIMIT = 10;

const serverEnvSchema = z.object({
  GROQ_API_KEY: z.string().min(1),
  GROQ_MODEL: z.string().min(1).default(DEFAULT_MODEL),
  RATE_LIMIT_PER_MINUTE: z.coerce.number().int().positive().default(DEFAULT_RATE_LIMIT),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

/** Empty strings in .env mean "not set", so defaults apply. */
const readVariable = (name: string) => process.env[name] || undefined;

/**
 * Server-only configuration, validated on use. Never import this from a Client Component:
 * the API key must stay on the server.
 */
export const getServerEnv = (): ServerEnv => {
  const parsed = serverEnvSchema.safeParse({
    GROQ_API_KEY: readVariable('GROQ_API_KEY'),
    GROQ_MODEL: readVariable('GROQ_MODEL'),
    RATE_LIMIT_PER_MINUTE: readVariable('RATE_LIMIT_PER_MINUTE'),
  });

  if (!parsed.success) {
    throw new AppError(
      'El servidor no está configurado: falta GROQ_API_KEY (ver .env.example).',
      500,
      parsed.error,
    );
  }
  return parsed.data;
};

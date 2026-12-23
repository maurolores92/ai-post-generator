import { z } from 'zod';
import {
  AUDIENCE_MAX_LENGTH,
  LENGTH_IDS,
  PLATFORM_IDS,
  TONE_IDS,
  TOPIC_MAX_LENGTH,
} from './constants';

/** Request body, validated by the form (client) and by the API route (server). */
export const generatePostInputSchema = z.object({
  topic: z
    .string()
    .trim()
    .min(3, 'El tema debe tener al menos 3 caracteres')
    .max(TOPIC_MAX_LENGTH, `El tema puede tener hasta ${TOPIC_MAX_LENGTH} caracteres`),
  audience: z
    .string()
    .trim()
    .max(AUDIENCE_MAX_LENGTH, `La audiencia puede tener hasta ${AUDIENCE_MAX_LENGTH} caracteres`),
  platform: z.enum(PLATFORM_IDS),
  tone: z.enum(TONE_IDS),
  length: z.enum(LENGTH_IDS),
  includeEmojis: z.boolean(),
  includeHashtags: z.boolean(),
});

export type GeneratePostInput = z.infer<typeof generatePostInputSchema>;

/** Social networks show Markdown literally, so bold markers are removed if the model adds them. */
const removeBoldMarkers = (text: string) => text.replace(/\*\*(.+?)\*\*/g, '$1');

/** Shape the model must answer with (JSON mode). */
export const generatedPostSchema = z.object({
  content: z.string().trim().min(1).transform(removeBoldMarkers),
  hashtags: z.array(z.string()).default([]),
});

export type GeneratedPost = z.infer<typeof generatedPostSchema>;

/** API response for a successful generation. */
export type GeneratePostResponse = GeneratedPost & {
  id: string;
  input: GeneratePostInput;
  generatedAt: string;
};

export type ApiErrorResponse = {
  error: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export const DEFAULT_INPUT: GeneratePostInput = {
  topic: '',
  audience: '',
  platform: 'linkedin',
  tone: 'professional',
  length: 'medium',
  includeEmojis: true,
  includeHashtags: true,
};

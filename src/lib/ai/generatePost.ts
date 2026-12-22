import { generatedPostSchema, type GeneratedPost, type GeneratePostInput } from '@/features/post-generator/schema';
import { getServerEnv } from '@/lib/env';
import { AppError } from '@/lib/errors';
import { createJsonChatCompletion } from './groqClient';
import { buildPostMessages } from './postPrompts';

const MAX_HASHTAGS = 6;

/** "#Marketing Digital" → "#MarketingDigital"; drops empty or duplicated tags. */
export const normalizeHashtags = (hashtags: string[]): string[] => {
  const normalized = hashtags
    .map((tag) => tag.replace(/^#+/, '').replace(/[^\p{L}\p{N}_]/gu, ''))
    .filter((tag) => tag.length > 0)
    .map((tag) => `#${tag}`);

  const seen = new Set<string>();
  return normalized
    .filter((tag) => {
      const key = tag.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, MAX_HASHTAGS);
};

/** Some models still append the hashtags to the text: keep them only in `hashtags`. */
const stripTrailingHashtags = (content: string) => content.replace(/(\s*#[\p{L}\p{N}_]+)+\s*$/u, '').trim();

const parseModelOutput = (raw: string): GeneratedPost => {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch (error) {
    throw new AppError('La IA devolvió un formato inesperado. Intenta de nuevo.', 502, error);
  }

  const parsed = generatedPostSchema.safeParse(json);
  if (!parsed.success) {
    throw new AppError('La IA devolvió un formato inesperado. Intenta de nuevo.', 502, parsed.error);
  }
  return parsed.data;
};

export const generatePost = async (input: GeneratePostInput): Promise<GeneratedPost> => {
  const { GROQ_API_KEY, GROQ_MODEL } = getServerEnv();

  const raw = await createJsonChatCompletion({
    apiKey: GROQ_API_KEY,
    model: GROQ_MODEL,
    messages: buildPostMessages(input),
  });

  const post = parseModelOutput(raw);
  return {
    content: stripTrailingHashtags(post.content),
    hashtags: input.includeHashtags ? normalizeHashtags(post.hashtags) : [],
  };
};

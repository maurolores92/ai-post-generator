export const PLATFORM_IDS = ['linkedin', 'x', 'instagram', 'facebook'] as const;
export const TONE_IDS = ['professional', 'inspirational', 'educational', 'casual', 'persuasive'] as const;
export const LENGTH_IDS = ['short', 'medium', 'long'] as const;

export type PlatformId = (typeof PLATFORM_IDS)[number];
export type ToneId = (typeof TONE_IDS)[number];
export type LengthId = (typeof LENGTH_IDS)[number];

type PlatformConfig = {
  label: string;
  /** Hard character limit of the platform (used for the counter and the prompt). */
  maxChars: number;
  /** Writing guidelines sent to the model. */
  guidelines: string;
};

export const PLATFORMS: Record<PlatformId, PlatformConfig> = {
  linkedin: {
    label: 'LinkedIn',
    maxChars: 3000,
    guidelines:
      'Gancho fuerte en la primera línea, párrafos cortos con saltos de línea, aporta valor profesional concreto y cierra con una pregunta o llamado a la acción.',
  },
  x: {
    label: 'X (Twitter)',
    maxChars: 280,
    guidelines:
      'Un único post directo y memorable. Máximo 280 caracteres en total, incluidos los hashtags. Como mucho 2 hashtags.',
  },
  instagram: {
    label: 'Instagram',
    maxChars: 2200,
    guidelines:
      'Caption cercano y visual: primera línea que invite a leer, emojis con moderación y llamado a la acción al final.',
  },
  facebook: {
    label: 'Facebook',
    maxChars: 5000,
    guidelines:
      'Tono conversacional que invite a comentar y compartir, con una historia o ejemplo breve y una pregunta al final.',
  },
};

export const TONES: Record<ToneId, string> = {
  professional: 'Profesional',
  inspirational: 'Inspirador',
  educational: 'Educativo',
  casual: 'Cercano',
  persuasive: 'Persuasivo',
};

export const LENGTHS: Record<LengthId, { label: string; words: string }> = {
  short: { label: 'Corta', words: '40 a 80 palabras' },
  medium: { label: 'Media', words: '100 a 180 palabras' },
  long: { label: 'Larga', words: '200 a 300 palabras' },
};

export const TOPIC_MAX_LENGTH = 300;
export const AUDIENCE_MAX_LENGTH = 120;
export const HISTORY_LIMIT = 10;

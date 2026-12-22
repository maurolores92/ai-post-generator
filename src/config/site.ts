export const SITE = {
  name: 'AI Post Generator',
  shortName: 'AI Post',
  description:
    'Genera posts para LinkedIn, X, Instagram y Facebook con IA: elige plataforma, tono y extensión, y obtén el texto con hashtags listo para publicar.',
  repositoryUrl: 'https://github.com/maurolores92/ai-post-generator',
  author: {
    name: 'Mauricio Lores',
    portfolioUrl: 'https://codewithmauricio.tech',
    githubUrl: 'https://github.com/maurolores92',
    linkedinUrl: 'https://www.linkedin.com/in/mauriciolores/',
    instagramUrl: 'https://www.instagram.com/mlores.dev/',
    email: 'mauricioloresdev@gmail.com',
    whatsappUrl: 'https://wa.me/541126882173',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Generador', href: '/#generador' },
  { label: 'Cómo funciona', href: '/#como-funciona' },
  { label: 'Sobre mí', href: '/about' },
] as const;

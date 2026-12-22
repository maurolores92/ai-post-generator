import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { SITE } from '@/config/site';

export const metadata: Metadata = {
  title: 'Sobre mí',
  description: `${SITE.author.name}, desarrollador full stack. Contacto y proyectos.`,
};

const LINKS = [
  { label: 'Portfolio', href: SITE.author.portfolioUrl, icon: LanguageRoundedIcon },
  { label: 'GitHub', href: SITE.author.githubUrl, icon: GitHubIcon },
  { label: 'LinkedIn', href: SITE.author.linkedinUrl, icon: LinkedInIcon },
  { label: 'Instagram', href: SITE.author.instagramUrl, icon: InstagramIcon },
  { label: 'WhatsApp', href: SITE.author.whatsappUrl, icon: WhatsAppIcon },
  { label: 'Email', href: `mailto:${SITE.author.email}`, icon: EmailRoundedIcon },
];

export default function AboutPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Paper variant="outlined" sx={{ p: { xs: 3, md: 6 }, borderRadius: 4, textAlign: 'center' }}>
          <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, mb: 2 }}>
            Hola, soy {SITE.author.name}
          </Typography>
          <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 620, mx: 'auto', mb: 2 }}>
            Desarrollador web full stack freelance. Construyo productos con TypeScript, React y Node.js, e integro IA en
            aplicaciones reales.
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 620, mx: 'auto', mb: 5 }}>
            Este generador es un proyecto de muestra open source: una app Next.js que llama a un modelo de lenguaje desde el
            servidor, valida entradas y salidas con Zod y presenta el resultado listo para publicar.
          </Typography>

          <Typography variant="h6" component="h2" sx={{ mb: 2.5 }}>
            Hablemos
          </Typography>
          <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1.5, justifyContent: 'center' }}>
            {LINKS.map(({ label, href, icon: Icon }) => (
              <Button
                key={label}
                component="a"
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                variant="outlined"
                startIcon={<Icon />}
              >
                {label}
              </Button>
            ))}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

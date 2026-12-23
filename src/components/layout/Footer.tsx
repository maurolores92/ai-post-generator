import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { SITE } from '@/config/site';

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 4, mt: 8, borderTop: 1, borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{ alignItems: 'center', justifyContent: 'space-between', textAlign: { xs: 'center', sm: 'left' } }}
        >
          <Typography variant="body2" color="text.secondary">
            Hecho con Next.js, Material UI y Groq (GPT-OSS 120B) ·{' '}
            <Link href={SITE.repositoryUrl} target="_blank" rel="noopener noreferrer">
              Código en GitHub
            </Link>
          </Typography>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()}{' '}
            <Link href={SITE.author.portfolioUrl} target="_blank" rel="noopener noreferrer">
              {SITE.author.name}
            </Link>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

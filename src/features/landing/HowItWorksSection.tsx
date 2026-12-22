import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';

const STEPS = [
  { icon: EditRoundedIcon, title: 'Describe tu idea', text: 'Escribe el tema y, si quieres, a quién va dirigido.' },
  { icon: TuneRoundedIcon, title: 'Ajusta el estilo', text: 'Elige plataforma, tono, extensión, emojis y hashtags.' },
  {
    icon: AutoAwesomeRoundedIcon,
    title: 'La IA lo redacta',
    text: 'Llama 3.3 escribe un post respetando las reglas y el límite de cada red.',
  },
  { icon: SendRoundedIcon, title: 'Publica', text: 'Copia o descarga el texto. Tus últimos posts quedan en el historial.' },
];

export default function HowItWorksSection() {
  return (
    <Box component="section" id="como-funciona" sx={{ pt: { xs: 8, md: 12 }, scrollMarginTop: 80 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" component="h2" sx={{ textAlign: 'center', fontSize: { xs: '1.9rem', md: '2.5rem' }, mb: 1.5 }}>
          Cómo funciona
        </Typography>
        <Typography color="text.secondary" sx={{ textAlign: 'center', mb: 6 }}>
          Cuatro pasos, sin registro. La API key se usa solo en el servidor.
        </Typography>
        <Grid container spacing={3}>
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <Grid key={title} size={{ xs: 12, sm: 6, md: 3 }}>
              <Paper variant="outlined" sx={{ p: 3, height: '100%', borderRadius: 3 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    display: 'grid',
                    placeItems: 'center',
                    mb: 2,
                    bgcolor: 'action.selected',
                    color: 'primary.main',
                  }}
                >
                  <Icon />
                </Box>
                <Typography variant="overline" color="text.secondary">
                  Paso {index + 1}
                </Typography>
                <Typography variant="h6" component="h3" gutterBottom>
                  {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {text}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

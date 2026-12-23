'use client';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import { PLATFORM_IDS, PLATFORMS } from '@/features/post-generator/constants';
import PlatformIcon from '@/features/post-generator/components/PlatformIcon';

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={(theme) => ({
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 8, md: 11 },
        pb: { xs: 5, md: 7 },
        textAlign: 'center',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: '-40% 10% auto',
          height: 480,
          background: `radial-gradient(closest-side, rgba(${theme.vars.palette.primary.mainChannel} / 0.22), transparent),
            radial-gradient(closest-side, rgba(${theme.vars.palette.secondary.mainChannel} / 0.18), transparent) 40% 30% / 70% 100% no-repeat`,
          filter: 'blur(20px)',
          pointerEvents: 'none',
        },
      })}
    >
      <Container maxWidth="md" sx={{ position: 'relative' }}>
        <Chip
          icon={<BoltRoundedIcon />}
          label="Impulsado por GPT-OSS 120B en Groq"
          color="primary"
          variant="outlined"
          sx={{ mb: 3, fontWeight: 600 }}
        />
        <Typography variant="h2" component="h1" sx={{ fontSize: { xs: '2.25rem', md: '3.5rem' }, mb: 2 }}>
          Posts para redes sociales,{' '}
          <Box
            component="span"
            sx={(theme) => ({
              background: `linear-gradient(90deg, ${theme.vars.palette.primary.main}, ${theme.vars.palette.secondary.main})`,
              backgroundClip: 'text',
              color: 'transparent',
            })}
          >
            listos en segundos
          </Box>
        </Typography>
        <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 620, mx: 'auto', mb: 4 }}>
          Describe tu idea, elige la plataforma y el tono, y obtén un texto adaptado a cada red con sus hashtags y el control
          de caracteres.
        </Typography>
        <Stack direction="row" useFlexGap sx={{ justifyContent: 'center', flexWrap: 'wrap', gap: 3, color: 'text.secondary' }}>
          {PLATFORM_IDS.map((platform) => (
            <Stack key={platform} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <PlatformIcon platform={platform} fontSize="small" />
              <Typography variant="body2">{PLATFORMS[platform].label}</Typography>
            </Stack>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

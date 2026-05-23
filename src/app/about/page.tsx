"use client";

import { Container, Box, Typography, Paper, Grid, IconButton, Stack, Tooltip } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import WorkIcon from '@mui/icons-material/Work';

export default function AboutPage() {
  const socialLinks = [
    { name: 'GitHub', icon: <GitHubIcon fontSize="large" />, url: 'https://github.com/maurolores92', color: '#E0E1DD' },
    { name: 'LinkedIn', icon: <LinkedInIcon fontSize="large" />, url: 'https://www.linkedin.com/in/mauriciolores/', color: '#0e76a8' },
    { name: 'Fiverr', icon: <WorkIcon fontSize="large" />, url: '#', color: '#1dbf73' },
    { name: 'Instagram', icon: <InstagramIcon fontSize="large" />, url: 'https://www.instagram.com/mlores.dev/', color: '#e1306c' },
    { name: 'Facebook', icon: <FacebookIcon fontSize="large" />, url: 'https://www.facebook.com/mauricio.lores', color: '#3b5998' },
    { name: 'Email', icon: <EmailIcon fontSize="large" />, url: 'mailto:mauricioloresdev@gmail.com', color: '#D44638' },
    { name: 'WhatsApp', icon: <WhatsAppIcon fontSize="large" />, url: 'https://wa.me/541126882173', color: '#25D366' },
  ];

  return (
    <Box sx={{ bgcolor: 'background.default', py: 8, minHeight: '80vh' }}>
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 4,
            border: '1px solid',
            borderColor: 'rgba(65, 90, 119, 0.3)',
            background: 'linear-gradient(145deg, rgba(27, 38, 59, 0.6) 0%, rgba(13, 27, 42, 0.8) 100%)',
            textAlign: 'center'
          }}
        >
          <Typography variant="h3" component="h1" gutterBottom sx={{ color: 'primary.light', fontWeight: 'bold' }}>
            ¡Hola! Soy MauroDev 👋
          </Typography>

          <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto', lineHeight: 1.6 }}>
            Soy un desarrollador web freelance, especializado en soluciones full stack modernas y escalables. Me mantengo en formación continua en tecnologías como JavaScript, TypeScript y React, y trabajo tanto en frontend como en backend para crear productos innovadores, accesibles y funcionales que se adaptan a las necesidades de cada cliente y usuario.
          </Typography>

          <Box sx={{ my: 6 }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
              Conéctate conmigo
            </Typography>

            <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', rowGap: 2, justifyContent: "center" }}>
              {socialLinks.map((social) => (
                <Tooltip key={social.name} title={social.name} arrow>
                  <IconButton
                    component="a"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      bgcolor: 'background.paper',
                      color: social.color,
                      width: 60,
                      height: 60,
                      border: '1px solid',
                      borderColor: 'rgba(65, 90, 119, 0.2)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        bgcolor: 'background.paper',
                        boxShadow: `0 8px 15px rgba(0,0,0,0.3)`,
                      }
                    }}
                  >
                    {social.icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

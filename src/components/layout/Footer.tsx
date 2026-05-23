'use client';

import { Box, Container, Typography, Stack } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        px: 2,
        mt: 'auto',
        bgcolor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'rgba(65, 90, 119, 0.2)',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AutoAwesomeIcon sx={{ color: 'primary.main', fontSize: 20 }} />
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              Built with React + Grok API
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary">
            &copy; 2026 MauroDev. All rights reserved
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

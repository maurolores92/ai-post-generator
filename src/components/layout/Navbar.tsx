'use client';

import { useState } from 'react';
import Link from 'next/link';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import { NAV_LINKS, SITE } from '@/config/site';
import BrandMark from './BrandMark';
import ColorModeToggle from './ColorModeToggle';

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="transparent"
      sx={(theme) => ({
        backdropFilter: 'blur(12px)',
        backgroundColor: `rgba(${theme.vars.palette.background.defaultChannel} / 0.8)`,
        borderBottom: `1px solid ${theme.vars.palette.divider}`,
      })}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <Box component={Link} href="/" sx={{ display: 'flex', alignItems: 'center', gap: 1.25, color: 'inherit', textDecoration: 'none', mr: 'auto' }}>
            <BrandMark />
            <Typography component="span" sx={{ fontWeight: 800, fontSize: '1.05rem' }}>
              {SITE.name}
            </Typography>
          </Box>

          <Box component="nav" aria-label="Principal" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {NAV_LINKS.map((link) => (
              <Button key={link.href} component={Link} href={link.href} color="inherit">
                {link.label}
              </Button>
            ))}
          </Box>

          <IconButton
            component="a"
            href={SITE.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver el código en GitHub"
            color="inherit"
          >
            <GitHubIcon />
          </IconButton>
          <ColorModeToggle />
          <IconButton
            aria-label="Abrir menú"
            onClick={() => setIsDrawerOpen(true)}
            color="inherit"
            sx={{ display: { md: 'none' } }}
          >
            <MenuRoundedIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={isDrawerOpen} onClose={closeDrawer}>
        <List component="nav" aria-label="Principal" sx={{ width: 240, pt: 2 }}>
          {NAV_LINKS.map((link) => (
            <ListItemButton key={link.href} component={Link} href={link.href} onClick={closeDrawer}>
              <ListItemText primary={link.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}

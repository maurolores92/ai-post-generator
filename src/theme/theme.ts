import { createTheme } from '@mui/material/styles';

const yinmnBlue = '#415A77';
const oxfordBlue = '#1B263B';
const richBlack = '#0D1B2A';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: yinmnBlue,
    },
    secondary: {
      main: oxfordBlue,
    },
    background: {
      default: richBlack,
      paper: oxfordBlue,
    },
    text: {
      primary: '#E0E1DD', // Un color claro para contrastar con el fondo oscuro
      secondary: '#778DA9', // Un tono intermedio
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', // Quita el overlay por defecto de MUI en dark mode
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;

import { createTheme } from '@mui/material/styles';

// Dark, terminal-inspired theme — fits a cybersecurity portfolio without
// being a literal "hacker green on black" cliché.
const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0b0f14',
      paper: '#111823',
    },
    primary: {
      main: '#4fd1c5', // teal accent
    },
    secondary: {
      main: '#f6ad55', // warm accent for contrast
    },
    text: {
      primary: '#e6edf3',
      secondary: '#8b98a5',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h1: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    h4: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export default theme;

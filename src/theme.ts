import { createTheme, ThemeOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface CustomTheme {
    custom: {
      borderRadius: string;
      boxShadow: string;
      tertiaryColor: string;
    };
  }
  
  interface Theme extends CustomTheme {}
  
  interface ThemeOptions extends Partial<CustomTheme> {}
}

const primaryColor = '#ffffff'
const secondaryColor = '#19ECB7'
const tertiaryColor = 'background: rgba(255, 255, 255, 0.5)';

const themeOptions: ThemeOptions = {
  custom: {
    borderRadius: '8px',
    boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.12)',
    tertiaryColor: tertiaryColor,
  },
  palette: {
    mode: 'dark',
    primary: {
      main: primaryColor,
      contrastText: '#ffffff',
    },
    secondary: {
      main: secondaryColor,
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#ffffff',
      secondary: '#19ECB7',
      disabled: 'rgba(255, 255, 255, 0.5)',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.43,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
      backgroundColor: primaryColor,
      color: secondaryColor,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 500,
          boxShadow: '0px 1px 8.3px 0px rgba(44, 243, 176, 0.41) inset',
          border: '1px solid rgba(25, 236, 183, 1)',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: 'none',
          border: '1px solid',
          borderColor: 'rgba(255, 255, 255, 0.08)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
};

const theme = createTheme(themeOptions);

export default theme;

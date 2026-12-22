import {createTheme} from '@mui/material/styles'

declare module '@mui/material/styles' {
  interface Palette { gold: Palette['primary'] }
  interface PaletteOptions { gold?: PaletteOptions['primary'] }
}

export const theme = createTheme({
  palette: {
    primary: {
      main: 'hsl(229, 100%, 58%)',
      dark: 'hsl(229, 100%, 35%)',
      light: 'hsl(229, 100%, 81%)'
    },
    secondary: {
      main: 'hsl(359, 94%, 32%)',
      light: 'hsl(359, 55%, 58%)',
      dark: 'hsl(359, 94%, 42%)'
    },
    error: {
      main: 'hsl(356, 81%, 49%)', 
      light: 'hsl(356, 81%, 59%)',
      dark: 'hsl(356, 81%, 39%)'
    },
    success: {
      dark: 'hsl(140, 81%, 22%)',
      main: 'hsl(140, 81%, 31%)',
      light: 'hsl(140, 81%, 40%)'
    },
    background: {
      default: 'hsl(50, 100%, 97%)',
      paper: '#fff'
    },
    gold: {
      main: 'hsl(52, 81%, 42%)', 
      dark: 'hsl(52, 81%, 35%)', 
      light: 'hsl(52, 81%, 57%)'
    }
  },
  spacing: 8,
  components: {
    MuiFormLabel: {
      styleOverrides: {root: {
        color: 'rgba(0, 0, 0, .7)'
      }}
    }
  }
});


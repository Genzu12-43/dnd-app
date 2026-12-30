import { createTheme } from '@mui/material/styles'

const FUENTE_TITULOS = '"Alegreya Variable", Georgia, serif'
const FUENTE_TEXTO = '"Source Sans 3 Variable", system-ui, sans-serif'

const titulo = { fontFamily: FUENTE_TITULOS, fontWeight: 700 }

export const theme = createTheme({
  palette: {
    primary: { main: '#8E2430' },
    secondary: { main: '#7A611C' },
    background: { default: '#F3F4F6', paper: '#FFFFFF' },
    text: { primary: '#1C2128', secondary: '#57606A' },
  },
  typography: {
    fontFamily: FUENTE_TEXTO,
    h1: { ...titulo, fontSize: '2.5rem' },
    h2: { ...titulo, fontSize: '2rem' },
    h3: { ...titulo, fontSize: '1.5rem' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 6 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
  },
})

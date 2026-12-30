import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export default function App() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h1" gutterBottom>
        D&D App
      </Typography>
      <Stack direction="row" spacing={2}>
        <Button variant="contained">Hechizos</Button>
        <Button variant="outlined" color="secondary">
          Monstruos
        </Button>
      </Stack>
    </Container>
  )
}

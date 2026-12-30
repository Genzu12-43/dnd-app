import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useTranslation } from 'react-i18next'

export default function App() {
  const { t } = useTranslation()

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h1" gutterBottom>
        {t('titulo')}
      </Typography>
      <Stack direction="row" spacing={2}>
        <Button variant="contained">{t('secciones.hechizos')}</Button>
        <Button variant="outlined" color="secondary">
          {t('secciones.monstruos')}
        </Button>
      </Stack>
    </Container>
  )
}

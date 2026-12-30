import '@fontsource-variable/alegreya'
import '@fontsource-variable/source-sans-3'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/app/App.tsx'
import { Proveedores } from '@/app/Proveedores.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Proveedores>
      <App />
    </Proveedores>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { IdiomaProvider } from './idioma'
import { Marcas } from './Marcas'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IdiomaProvider>
      <Marcas />
    </IdiomaProvider>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { IdiomaProvider } from './idioma'
import { Inicio } from './Inicio'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IdiomaProvider>
      <Inicio />
    </IdiomaProvider>
  </StrictMode>,
)

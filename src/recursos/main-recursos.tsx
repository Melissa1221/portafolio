import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { Recursos } from './Recursos'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Recursos />
  </StrictMode>,
)

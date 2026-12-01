import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { contenido, type Idioma } from './contenido'

type Ctx = { idioma: Idioma; setIdioma: (i: Idioma) => void; t: (typeof contenido)[Idioma] }

const IdiomaCtx = createContext<Ctx | null>(null)
// La misma llave que usa el portafolio: si eliges inglés en uno, el otro abre en inglés.
const LLAVE = 'portfolio-language'

function inicial(): Idioma {
  try {
    const guardado = window.localStorage.getItem(LLAVE)
    if (guardado === 'es' || guardado === 'en') return guardado
  } catch {
    /* sin localStorage: decide el navegador */
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function IdiomaProvider({ children }: { children: ReactNode }) {
  const [idioma, setIdioma] = useState<Idioma>(inicial)

  useEffect(() => {
    document.documentElement.lang = idioma
    try {
      window.localStorage.setItem(LLAVE, idioma)
    } catch {
      /* nada que guardar */
    }
  }, [idioma])

  return <IdiomaCtx.Provider value={{ idioma, setIdioma, t: contenido[idioma] }}>{children}</IdiomaCtx.Provider>
}

export function useIdioma() {
  const ctx = useContext(IdiomaCtx)
  if (!ctx) throw new Error('useIdioma va dentro de IdiomaProvider')
  return ctx
}

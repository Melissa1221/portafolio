import { useEffect, useRef, useState } from 'react'
import { useIdioma } from './idioma'

const LLAVE = 'buildmas-popup'
const TEXTO = {
  es: { titulo: ['Únete al', 'Buildmas'], bajada: 'mi calendario de adviento: un video y algo útil cada día', entrar: 'Entrar', luego: 'Ahora no', cerrar: 'Cerrar' },
  en: { titulo: ['Join', 'Buildmas'], bajada: 'my advent calendar: a video and something useful every day', entrar: 'Enter', luego: 'Not now', cerrar: 'Close' },
}

/** Hoy en Lima como AAAA-MM-DD. */
const hoyLima = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(new Date())

/** Pop-up de Buildmas en la home: sale del 1 al 25 de diciembre, una vez al día si lo cierran. */
export function PopupBuildmas() {
  const { idioma } = useIdioma()
  const t = TEXTO[idioma]
  const [abierto, setAbierto] = useState(false)
  const entrarRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const hoy = hoyLima()
    const enTemporada = hoy >= '2026-12-01' && hoy <= '2026-12-25'
    if (!enTemporada || localStorage.getItem(LLAVE) === hoy) return
    const id = setTimeout(() => setAbierto(true), 900)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!abierto) return
    entrarRef.current?.focus()
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [abierto])

  function cerrar() {
    localStorage.setItem(LLAVE, hoyLima())
    setAbierto(false)
  }

  if (!abierto) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.titulo.join(' ')}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-tinta/60 p-4 backdrop-blur-sm animate-[buildmas-velo_.3s_ease]"
      onClick={cerrar}
    >
      <div
        className="relative w-full max-w-[520px] overflow-hidden rounded-[6px] bg-crema text-center text-vino shadow-[0_30px_80px_rgba(43,10,18,.45)] animate-[buildmas-sube_.6s_cubic-bezier(.2,1.4,.4,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={cerrar}
          aria-label={t.cerrar}
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full text-vino hover:bg-rosa"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <img src="/buildmas/assets/perro-luces.webp" alt="" className="mx-auto mt-6 w-[108%] max-w-none -translate-x-[4%] animate-[buildmas-luces_2.4s_ease-in-out_infinite]" />
        <div className="flex flex-col items-center gap-4 px-6 pb-8 pt-2">
          <h2 className="font-marca text-[clamp(40px,8vw,58px)] font-extrabold leading-[.95] tracking-[-.04em]">
            {t.titulo[0]} <i className="font-guion font-normal tracking-normal text-fresa">{t.titulo[1]}</i>
          </h2>
          <p className="max-w-[360px] font-hn font-bold lowercase tracking-[-.02em]">{t.bajada}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              ref={entrarRef}
              href="/buildmas/"
              onClick={() => localStorage.setItem(LLAVE, hoyLima())}
              className="inline-flex min-h-[50px] items-center rounded-full bg-fresa px-8 font-bold text-white transition-transform hover:-rotate-2 hover:scale-105"
            >
              {t.entrar}
            </a>
            <button type="button" onClick={cerrar} className="min-h-[50px] px-3 font-bold underline underline-offset-4">
              {t.luego}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

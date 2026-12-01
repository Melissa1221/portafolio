import { useEffect, useState, type ReactNode } from 'react'
import { LINKS } from './contenido'
import { useIdioma } from './idioma'

/** Título de marca: una parte recta (Fraunces Black) y otra en cursiva, siempre las dos. */
export function Titulo({
  partes,
  como: Tag = 'h2',
  className = '',
  cursivaClass = '',
}: {
  partes: string[]
  como?: 'h1' | 'h2' | 'h3'
  className?: string
  cursivaClass?: string
}) {
  return (
    <Tag className={`font-marca font-extrabold leading-[0.95] tracking-[-0.035em] ${className}`}>
      {partes[0]}{' '}
      <em className={`font-guion text-[1.08em] font-normal italic tracking-normal text-fresa ${cursivaClass}`}>{partes[1]}</em>
    </Tag>
  )
}

export function Boton({
  href,
  children,
  tipo = 'borde',
  className = '',
}: {
  href: string
  children: ReactNode
  tipo?: 'fresa' | 'vino' | 'borde'
  className?: string
}) {
  const estilos = {
    fresa: 'border-fresa bg-fresa text-white hover:border-vino hover:bg-vino',
    vino: 'border-vino bg-vino text-crema hover:border-fresa hover:bg-fresa',
    borde: 'border-vino text-vino hover:border-fresa hover:bg-fresa hover:text-white',
  }[tipo]
  const externo = href.startsWith('http')
  return (
    <a
      href={href}
      {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`inline-flex min-h-[50px] items-center justify-center border-2 px-6 font-bold transition-colors ${estilos} ${className}`}
    >
      {children}
    </a>
  )
}

/** Foto pegada tipo polaroid, con cinta washi opcional y una leyenda en cursiva. */
export function Polaroid({
  src,
  alt,
  pie,
  className = '',
  imgClass = 'aspect-[4/5]',
  cinta = true,
  giro = 0,
}: {
  src: string
  alt: string
  pie: string
  className?: string
  imgClass?: string
  cinta?: boolean
  giro?: number
}) {
  return (
    <figure
      className={`relative bg-white p-3 pb-12 shadow-[0_10px_24px_rgba(43,10,18,0.14)] ${className}`}
      style={{ transform: `rotate(${giro}deg)` }}
    >
      {cinta && (
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-3 bg-rosa/90 shadow-sm"
        />
      )}
      {src ? (
        <img src={src} alt={alt} loading="lazy" className={`block w-full object-cover ${imgClass}`} />
      ) : (
        <div className={`flex w-full items-center justify-center bg-rosa text-sm text-vino/70 ${imgClass}`}>
          foto pendiente
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-3 text-center font-guion text-xl italic text-vino">{pie}</figcaption>
    </figure>
  )
}

const ICONOS = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.5 3 2.5 5 6 5" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10 9l5 3-5 3z" fill="currentColor" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
}

export const REDES = [
  { id: 'instagram', nombre: 'Instagram', href: LINKS.instagram },
  { id: 'tiktok', nombre: 'TikTok', href: LINKS.tiktok },
  { id: 'youtube', nombre: 'YouTube', href: LINKS.youtube },
  { id: 'linkedin', nombre: 'LinkedIn', href: LINKS.linkedin },
] as const

export function Redes({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {REDES.map((r) => (
        <a
          key={r.id}
          href={r.href}
          target="_blank"
          rel="noreferrer"
          aria-label={r.nombre}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-vino text-vino transition-colors hover:bg-vino hover:text-crema"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {ICONOS[r.id]}
          </svg>
        </a>
      ))}
    </div>
  )
}

function SelectorIdioma() {
  const { idioma, setIdioma } = useIdioma()
  return (
    <div className="flex items-center gap-1 text-sm font-bold" role="group" aria-label="Idioma / Language">
      {(['es', 'en'] as const).map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => setIdioma(i)}
          aria-pressed={idioma === i}
          className={`min-h-[36px] min-w-[36px] px-1.5 uppercase transition-colors ${idioma === i ? 'text-fresa' : 'text-vino/60 hover:text-vino'}`}
        >
          {i}
        </button>
      ))}
    </div>
  )
}

export function Cabecera({ actual = '' }: { actual?: string }) {
  const { t } = useIdioma()
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    if (!abierto) return
    const cerrar = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', cerrar)
    return () => window.removeEventListener('keydown', cerrar)
  }, [abierto])

  return (
    <header className="sticky top-0 z-40 border-b border-vino/15 bg-crema/95 backdrop-blur">
      <div className="envoltura flex items-center justify-between gap-4 py-4">
        <a href="/" className="font-marca text-2xl font-extrabold tracking-[-0.03em] text-vino">
          Melissa <em className="font-guion text-[1.1em] font-normal italic tracking-normal text-fresa">Iman</em>
        </a>
        <nav className="hidden items-center gap-6 text-[15px] font-medium lg:flex">
          {t.nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`transition-colors hover:text-fresa ${actual === n.href ? 'text-fresa' : ''}`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <SelectorIdioma />
          <Boton href={LINKS.instagram} tipo="vino" className="hidden min-h-[44px] px-5 sm:inline-flex">
            {t.ui.sigueme}
          </Boton>
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-label={abierto ? t.ui.cerrar : t.ui.menu}
            className="inline-flex h-11 w-11 items-center justify-center text-vino lg:hidden"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {abierto && (
        <nav className="envoltura flex flex-col border-t border-vino/15 pb-6 pt-2 lg:hidden">
          {t.nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setAbierto(false)}
              className="border-b border-vino/10 py-3 font-marca text-2xl font-extrabold"
            >
              {n.label}
            </a>
          ))}
          <Boton href={LINKS.instagram} tipo="vino" className="mt-5">
            {t.ui.sigueme}
          </Boton>
        </nav>
      )}
    </header>
  )
}

export function Pie() {
  const { t } = useIdioma()
  const explora = t.nav.slice(0, 2).concat(t.nav.slice(3, 4))
  const trabaja = [
    { label: 'Cofoundy', href: LINKS.cofoundy },
    t.nav[4],
    t.nav[5],
  ]
  return (
    <footer className="bg-crema">
      <div className="envoltura grid grid-cols-2 gap-8 py-16 md:grid-cols-4">
        <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
          <span className="font-marca text-3xl font-extrabold tracking-[-0.03em]">
            Melissa <em className="font-guion text-[1.1em] font-normal italic tracking-normal text-fresa">Iman</em>
          </span>
          <span className="text-[15px]">{t.ui.lima}</span>
          <a href={`mailto:${LINKS.email}`} className="text-[15px] underline underline-offset-4">
            {LINKS.email}
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <b>{t.ui.explora}</b>
          {explora.map((n) => (
            <a key={n.href} href={n.href} className="underline underline-offset-4 hover:text-fresa">
              {n.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <b>{t.ui.trabaja}</b>
          {trabaja.map((n) => (
            <a key={n.href} href={n.href} className="underline underline-offset-4 hover:text-fresa">
              {n.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <b>{t.ui.redes}</b>
          {REDES.map((r) => (
            <a key={r.id} href={r.href} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-fresa">
              {r.nombre}
            </a>
          ))}
        </div>
      </div>
      <div className="envoltura border-t border-vino/15 py-6 text-sm">© 2026 Melissa Iman Noriega</div>
    </footer>
  )
}

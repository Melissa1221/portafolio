import type { ReactNode } from 'react'

const IG = 'https://instagram.com/melissa0607_'

/** Cabecera y pie comunes de las páginas de recursos (en español, sin selector de idioma). */
export function Marco({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="marco sticky top-0 z-50 flex items-center justify-between bg-ink/85 py-5 backdrop-blur-md">
        <a
          href="/"
          className="font-display text-xl font-bold tracking-wide text-cookie transition-opacity hover:opacity-60"
        >
          Melissa
        </a>
        <nav className="flex gap-6 font-hn text-sm text-cookie">
          <a href="/" className="transition-opacity hover:opacity-60">
            Inicio
          </a>
          <a href="/recursos/" className="transition-opacity hover:opacity-60">
            Recursos
          </a>
          <a href={IG} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-60">
            Instagram
          </a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="marco mt-24 border-t border-cookie/15 py-10 font-hn text-sm text-cookie/60">
        Hecho por Melissa Iman ·{' '}
        <a href={IG} target="_blank" rel="noreferrer" className="text-cookie underline underline-offset-4">
          @melissa0607_
        </a>
      </footer>
    </>
  )
}

export const titulo = { fontVariationSettings: '"SOFT" 50, "WONK" 1, "opsz" 96' }

import { useEffect, useRef, useState } from 'react'
import { Boton, Cabecera, Pie, Polaroid, Redes, Titulo } from './base'
import { LINKS } from './contenido'
import { useIdioma } from './idioma'
import { PopupBuildmas } from './PopupBuildmas'
import { SeccionBuildmas } from './SeccionBuildmas'
import igUltimo from './ig-ultimo.json'

type Reel = { img: string; codigo: string; fecha: string; titulo: string; alt: string }

/** Pop-up con el reel de Instagram embebido: se ve ahí mismo, sin salir de la web. */
function VisorReel({ reel, onCerrar }: { reel: Reel; onCerrar: () => void }) {
  const { t } = useIdioma()
  const cerrarRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previo = document.activeElement as HTMLElement | null
    cerrarRef.current?.focus()
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && onCerrar()
    window.addEventListener('keydown', tecla)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', tecla)
      document.body.style.overflow = ''
      previo?.focus()
    }
  }, [onCerrar])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={reel.titulo}
      className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/80 p-4 backdrop-blur-sm"
      onClick={onCerrar}
    >
      <div className="relative flex max-h-full w-full max-w-[420px] flex-col gap-3" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3 text-crema">
          <a
            href={`https://www.instagram.com/reel/${reel.codigo}/`}
            target="_blank"
            rel="noopener"
            className="text-sm font-bold underline underline-offset-4"
          >
            {t.ultimo.abrir}
          </a>
          <button
            ref={cerrarRef}
            type="button"
            onClick={onCerrar}
            aria-label={t.ultimo.cerrar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-crema text-vino hover:bg-fresa hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="overflow-hidden rounded-[4px] bg-white">
          <iframe
            src={`https://www.instagram.com/reel/${reel.codigo}/embed/`}
            title={reel.titulo}
            className="block h-[min(760px,calc(100svh-120px))] w-full"
            allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  )
}

function Hero() {
  const { t } = useIdioma()
  const h = t.hero
  return (
    <section className="envoltura flex flex-wrap items-center gap-14 py-16 md:py-20">
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
        <Titulo como="h1" partes={['Melissa', 'Iman']} className="text-[clamp(64px,9vw,136px)]" />
        <p className="max-w-[580px] font-guion text-[clamp(26px,2.6vw,36px)] leading-[1.15]">
          {h.promesa[0]}
          <em className="text-fresa">{h.promesa[1]}</em>
          {h.promesa[2]}
        </p>
        <p className="max-w-[520px] text-[17px] leading-relaxed">{h.texto}</p>
        <div className="flex flex-wrap gap-3">
          <Boton href={LINKS.instagram} tipo="fresa">
            {h.cta1}
          </Boton>
          <Boton href="#caminos">{h.cta2}</Boton>
        </div>
        <Redes />
      </div>
      <div className="relative flex min-w-0 flex-[1_1_380px] justify-center py-6">
        <Polaroid
          src="/img/melissa.webp"
          alt={h.alt}
          pie={h.pie}
          giro={2.5}
          className="w-[min(420px,86%)]"
          imgClass="h-[clamp(380px,42vw,540px)] bg-rosa object-top"
        />
        <img src="/img/web/mono-saten.png" alt="" aria-hidden="true" className="absolute left-0 top-0 w-[110px] -rotate-[14deg] sm:w-[130px]" />
        <img src="/img/web/estrella-metalica.png" alt="" aria-hidden="true" className="absolute bottom-[6%] right-[2%] w-[96px] rotate-12 sm:w-[110px]" />
      </div>
    </section>
  )
}

function Cifras() {
  const { t } = useIdioma()
  return (
    <section className="bg-vino text-crema">
      <div className="envoltura grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-4">
        {t.cifras.map((c) => (
          <div key={c.que} className="flex flex-col gap-2 border-l-2 border-[#FF9CC0] pl-5">
            <span className="text-[clamp(52px,6vw,84px)] font-extrabold leading-none tracking-[-0.04em] tabular-nums">{c.n}</span>
            <span className="font-guion text-[clamp(22px,2vw,28px)] italic leading-tight text-[#FF9CC0]">{c.que}</span>
            <span className="text-[15px] text-crema/80">{c.detalle}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/** Fecha del reel en el idioma de la web, hora de Lima («3 dic 2026» / «Dec 3, 2026»). */
function fechaReel(iso: string, idioma: string) {
  const f = new Intl.DateTimeFormat(idioma === 'es' ? 'es-PE' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/Lima' })
  return f.format(new Date(iso.replace(/\+0000$/, 'Z'))).replace('.', '').replace(/ de /g, ' ')
}

/** Los últimos reels salen de la API de Instagram (scripts/ig-ultimo.mjs, cada 6 h).
 *  Si un reel tiene título escrito a mano en contenido.ts, gana ese. */
function useReels(): Reel[] {
  const { t, idioma } = useIdioma()
  const aMano = new Map(t.ultimo.reels.map((r) => [r.codigo, r]))
  if (!igUltimo.length) return t.ultimo.reels
  return igUltimo.map((r) => {
    const m = aMano.get(r.codigo)
    const titulo = m?.titulo ?? r.titulo
    return { codigo: r.codigo, img: r.img, fecha: fechaReel(r.fecha, idioma), titulo, alt: m?.alt ?? `${idioma === 'es' ? 'Portada' : 'Cover'}: ${titulo}` }
  })
}

function Ultimo() {
  const { t } = useIdioma()
  const reels = useReels()
  const [abierto, setAbierto] = useState<Reel | null>(null)
  return (
    <section id="contenido" className="envoltura flex scroll-mt-24 flex-col gap-8 pb-16 pt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Titulo partes={t.ultimo.titulo} className="text-[clamp(44px,5.5vw,72px)]" />
        <a href={LINKS.instagram} target="_blank" rel="noopener" className="font-bold underline underline-offset-4 hover:text-fresa">
          {t.ultimo.todo}
        </a>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {reels.map((r) => (
          <button key={r.codigo} type="button" onClick={() => setAbierto(r)} className="group flex min-w-0 flex-col gap-3 text-left">
            <span className="relative block overflow-hidden shadow-[0_8px_20px_rgba(43,10,18,0.12)]">
              <img src={r.img} alt={r.alt} loading="lazy" className="block aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              <span className="absolute inset-0 flex items-center justify-center bg-tinta/0 transition-colors group-hover:bg-tinta/25" aria-hidden="true">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-fresa/95 shadow-lg transition-transform group-hover:scale-110">
                  <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5l12 7-12 7z" fill="#FFFFFF" />
                  </svg>
                </span>
              </span>
            </span>
            <span className="text-sm font-medium">{r.fecha}</span>
            <span className="text-lg font-extrabold leading-tight tracking-[-0.01em] sm:text-xl">{r.titulo}</span>
            <span className="text-sm font-bold text-fresa">{t.ultimo.ver} →</span>
          </button>
        ))}
      </div>
      {abierto && <VisorReel reel={abierto} onCerrar={() => setAbierto(null)} />}
    </section>
  )
}

function YouTube() {
  const { t } = useIdioma()
  const y = t.youtube
  return (
    <section className="envoltura pb-24 pt-6">
      <div className="flex flex-wrap items-center gap-10 bg-white p-[clamp(20px,4vw,48px)]">
        <a href={LINKS.video} target="_blank" rel="noopener" className="group relative block min-w-0 flex-[2_1_460px]">
          <img src="/img/web/yt-automatice.jpg" alt={y.alt} loading="lazy" className="block aspect-video w-full object-cover" />
          <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-fresa transition-transform group-hover:scale-110">
              <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5l12 7-12 7z" fill="#FFFFFF" />
              </svg>
            </span>
          </span>
        </a>
        <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-4">
          <p className="text-[15px] font-bold">{y.meta}</p>
          <Titulo partes={y.titulo} className="text-[clamp(32px,3.2vw,44px)]" />
          <p className="leading-relaxed">{y.texto}</p>
          <div className="flex flex-wrap gap-3">
            <Boton href={LINKS.video} tipo="vino">
              {y.ver}
            </Boton>
            <Boton href={LINKS.youtube}>{y.suscribete}</Boton>
          </div>
        </div>
      </div>
    </section>
  )
}

const GIROS = [-3, 2.5, -2, 3, -2.5, 2]

function Historia() {
  const { t } = useIdioma()
  const h = t.historia
  return (
    <section id="historia" className="scroll-mt-20 bg-rosa">
      <div className="envoltura flex flex-col gap-6 py-24">
        <Titulo partes={h.titulo} className="text-[clamp(48px,6vw,88px)]" />
        <p className="max-w-[640px] font-guion text-[clamp(24px,2.4vw,32px)] leading-[1.2]">{h.intro}</p>
        <ol className="mt-10 flex flex-col gap-20">
          {h.capitulos.map((c, i) => (
            <li key={c.titulo.join(' ')} className={`flex flex-wrap items-center gap-x-16 gap-y-8 ${i % 2 ? 'md:flex-row-reverse' : ''}`}>
              <div className="relative flex min-w-0 flex-[1_1_300px] justify-center">
                <Polaroid
                  src={c.foto}
                  alt={c.pie}
                  pie={c.pie}
                  giro={GIROS[i % GIROS.length]}
                  className="w-[min(360px,88%)]"
                  imgClass={`aspect-[4/5] ${c.pos}`}
                />
                {i === 0 && <img src="/img/web/cerezas-disco.png" alt="" aria-hidden="true" className="absolute -bottom-4 right-[6%] w-[90px] rotate-12" />}
                {i === 3 && <img src="/img/web/estrella-metalica.png" alt="" aria-hidden="true" className="absolute -top-6 left-[8%] w-[80px] -rotate-12" />}
              </div>
              <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
                <span className="text-sm font-bold uppercase tracking-[0.18em] text-fresa">{c.cuando}</span>
                <Titulo como="h3" partes={c.titulo} className="text-[clamp(36px,4vw,56px)]" />
                <p className="max-w-[520px] text-lg leading-relaxed">{c.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <a href={LINKS.portafolio} className="mt-8 self-start font-bold underline underline-offset-4 hover:text-fresa">
          {h.completa} →
        </a>
      </div>
    </section>
  )
}

function Caminos() {
  const { t } = useIdioma()
  return (
    <section id="caminos" className="envoltura flex scroll-mt-20 flex-col gap-10 py-24">
      <Titulo partes={t.caminos.titulo} className="text-[clamp(44px,5.5vw,72px)]" />
      <div className="grid gap-6 md:grid-cols-3">
        {t.caminos.items.map((c, i) => {
          const oscuro = i === 0
          return (
            <div key={c.para} className={`relative flex min-h-[300px] flex-col gap-4 p-8 ${oscuro ? 'bg-vino text-crema' : 'bg-white text-vino'}`}>
              <span aria-hidden="true" className="absolute -top-3 right-6 h-7 w-24 rotate-6 bg-rosa/90" />
              <span className="text-[15px] font-bold">{c.para}</span>
              <h3 className="text-[34px] font-extrabold leading-none tracking-[-0.03em]">
                {c.recta}{' '}
                <em className={`font-guion text-[1.1em] font-normal italic tracking-normal ${oscuro ? 'text-[#FF9CC0]' : 'text-fresa'}`}>
                  {c.cursiva}
                </em>
              </h3>
              <p className="leading-relaxed">{c.texto}</p>
              <a
                href={c.href}
                {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                className="mt-auto font-bold underline underline-offset-4 hover:text-fresa"
              >
                {c.boton} →
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Regalo() {
  const { t } = useIdioma()
  const r = t.regalo
  return (
    <section className="bg-vino text-crema">
      <div className="envoltura flex flex-wrap items-center gap-12 py-20">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <Titulo partes={r.titulo} className="text-[clamp(44px,5vw,68px)]" cursivaClass="!text-[#FF9CC0]" />
          <p className="max-w-[520px] text-lg leading-relaxed">{r.texto}</p>
          <div className="flex flex-wrap gap-3">
            <Boton href={LINKS.guia} tipo="fresa">
              {r.boton}
            </Boton>
            <a href={LINKS.recursos} className="inline-flex min-h-[50px] items-center px-2 font-bold underline underline-offset-4 hover:text-[#FF9CC0]">
              {r.otros}
            </a>
          </div>
        </div>
        <a href={LINKS.guia} className="block min-w-0 flex-[1_1_360px]">
          <Polaroid
            src="/recursos/marca-personal/img/07-propuestas-comparacion.webp"
            alt=""
            pie={r.pie}
            giro={-2}
            className="mx-auto w-[min(460px,94%)]"
            imgClass="aspect-[16/10] object-top"
          />
        </a>
      </div>
    </section>
  )
}

export function Inicio() {
  return (
    <div className="marca min-h-screen bg-crema font-marca text-[17px] text-vino">
      <Cabecera />
      <main>
        <Hero />
        <Cifras />
        <SeccionBuildmas />
        <Ultimo />
        <YouTube />
        <Historia />
        <Caminos />
        <Regalo />
      </main>
      <Pie />
      <PopupBuildmas />
    </div>
  )
}

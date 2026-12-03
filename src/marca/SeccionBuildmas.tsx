import { Boton, Titulo } from './base'
import { useIdioma } from './idioma'

const TEXTO = {
  es: {
    titulo: ['Buildmas', 'calendario de adviento'],
    texto: 'Del 1 al 24 de diciembre abro una puerta cada día: un video corto y algo útil que construí o aprendí, con los prompts y recursos para que lo hagas tú.',
    boton: 'Abrir el calendario',
    hoy: 'hoy',
  },
  en: {
    titulo: ['Buildmas', 'advent calendar'],
    texto: 'From December 1 to 24 I open a door every day: a short video and something useful I built or learned, with the prompts and resources so you can do it too.',
    boton: 'Open the calendar',
    hoy: 'today',
  },
}

/** Día de diciembre en Lima (0 antes de diciembre, 25 después del 24). */
function diaLima() {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', month: 'numeric', day: 'numeric' }).formatToParts(new Date())
  const mes = Number(f.find((p) => p.type === 'month')?.value)
  const dia = Number(f.find((p) => p.type === 'day')?.value)
  return mes === 12 ? dia : mes < 12 ? 0 : 25
}

/** Sección de Buildmas en la home: se ve en diciembre, con la tira de los 24 días. */
export function SeccionBuildmas() {
  const { idioma } = useIdioma()
  const t = TEXTO[idioma]
  const hoy = diaLima()
  if (hoy < 1 || hoy > 31) return null

  return (
    <section id="buildmas" className="envoltura scroll-mt-24 pt-20">
      <div className="relative overflow-hidden bg-vino text-crema">
        <img src="/buildmas/assets/perro-luces.webp" alt="" loading="lazy" className="pointer-events-none mx-auto -mb-6 mt-2 w-[min(980px,112%)] max-w-none" />
        <div className="flex flex-wrap items-end gap-10 px-[clamp(20px,4vw,56px)] pb-[clamp(28px,4vw,56px)]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
            <Titulo partes={t.titulo} className="text-[clamp(44px,5.5vw,76px)]" cursivaClass="!text-[#FF9CC0]" />
            <p className="max-w-[520px] text-lg leading-relaxed">{t.texto}</p>
            <div>
              <Boton href="/buildmas/" tipo="fresa">
                {t.boton}
              </Boton>
            </div>
          </div>
          <a href="/buildmas/" aria-label={t.boton} className="grid min-w-0 flex-[1_1_320px] grid-cols-6 gap-2 sm:grid-cols-8">
            {Array.from({ length: 24 }, (_, i) => i + 1).map((n) => {
              const estado = n < hoy ? 'bg-crema text-vino' : n === hoy ? 'bg-fresa text-white scale-110 shadow-[0_0_24px_rgba(232,51,109,.7)]' : 'border border-crema/30 text-crema/60'
              return (
                <span
                  key={n}
                  className={`relative flex aspect-square items-center justify-center rounded-[3px] font-guion text-[clamp(20px,2.2vw,28px)] italic transition-transform hover:-rotate-6 ${estado}`}
                >
                  {n}
                  {n === hoy && (
                    <span className="absolute -right-2 -top-3 rotate-6 rounded-full bg-crema px-1.5 py-0.5 font-hn text-[10px] font-bold not-italic text-fresa">{t.hoy}</span>
                  )}
                </span>
              )
            })}
          </a>
        </div>
      </div>
    </section>
  )
}

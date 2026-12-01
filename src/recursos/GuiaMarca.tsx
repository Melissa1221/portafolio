import { useState, type ReactNode } from 'react'
import { Etiqueta } from '../components/Etiqueta'
import { Marco, titulo } from './Marco'
import promptCrudo from './prompt-ia.md?raw'

const FORMULARIO = '/recursos/marca-personal/formulario/'
const IMG = '/recursos/marca-personal/img/'
const PEDIDO = 'Lee CLAUDE.md y sé mi agencia de marca personal. Empieza por el diagnóstico.'
// El archivo trae una línea de instrucciones arriba del separador: aquí solo va el prompt.
const PROMPT_IA = promptCrudo.split(/\n---\n/).slice(1).join('\n---\n').trim()

function Copiar({ texto, etiqueta = 'Copiar' }: { texto: string; etiqueta?: string }) {
  const [ok, setOk] = useState(false)
  return (
    <button
      type="button"
      onClick={async (e) => {
        // dentro de <summary>, el clic no debe abrir ni cerrar el bloque
        e.preventDefault()
        try {
          await navigator.clipboard.writeText(texto)
          setOk(true)
          setTimeout(() => setOk(false), 1800)
        } catch {
          /* sin permiso de portapapeles: el texto sigue visible para copiarlo a mano */
        }
      }}
      className="shrink-0 rounded-full border border-cookie/40 px-4 py-1.5 font-hn text-xs text-cookie transition-colors hover:border-opal hover:text-opal"
    >
      {ok ? '¡Copiado!' : etiqueta}
    </button>
  )
}

function Captura({ src, alt, celular = false }: { src: string; alt: string; celular?: boolean }) {
  return (
    <img
      src={IMG + src}
      alt={alt}
      loading="lazy"
      className={`w-full rounded-2xl border border-cookie/15 shadow-2xl shadow-black/40 ${
        celular ? 'mx-auto max-w-[320px]' : ''
      }`}
    />
  )
}

function Paso({ n, t, children, visual }: { n: string; t: string; children: ReactNode; visual: ReactNode }) {
  return (
    <section className="grid items-center gap-10 border-t border-cookie/15 py-16 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        <p className="font-display text-6xl font-bold text-opal" style={titulo}>
          {n}
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-cookie sm:text-4xl" style={titulo}>
          {t}
        </h2>
        <div className="mt-5 max-w-lg space-y-4 font-hn text-base leading-relaxed text-cookie/75">{children}</div>
      </div>
      <div>{visual}</div>
    </section>
  )
}

/** Dibujo de la carpeta descomprimida (no es captura: cada sistema la muestra distinto). */
function Carpeta() {
  const filas: [string, string, boolean?][] = [
    ['📄', 'EMPIEZA-AQUI.md', true],
    ['📄', 'CLAUDE.md', true],
    ['📄', 'prompt-para-cualquier-ia.md'],
    ['📄', 'resumen.md'],
    ['📄', 'respuestas.json'],
    ['📁', 'imagenes'],
    ['📁', '.claude  (oculta)'],
  ]
  return (
    <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-cookie/15 bg-[#f4efe9] text-[#2B1013] shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-black/10 bg-[#e9e2da] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-hn text-sm font-bold">mi-marca</span>
      </div>
      <ul className="divide-y divide-black/5 font-hn text-sm">
        {filas.map(([i, n, clave]) => (
          <li key={n} className={`flex items-center gap-3 px-5 py-2.5 ${clave ? 'bg-opal/30 font-bold' : ''}`}>
            <span aria-hidden>{i}</span>
            {n}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Dibujo de Claude Code con el pedido escrito. */
function Terminal() {
  return (
    <div className="overflow-hidden rounded-2xl border border-cookie/15 bg-[#1a1412] font-mono text-[13px] leading-relaxed text-[#e8e0d8] shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-white/50">~/Documentos/mi-marca — claude</span>
      </div>
      <div className="space-y-4 p-5">
        <p className="text-white/50">$ cd Documentos/mi-marca</p>
        <p className="text-white/50">$ claude</p>
        <div className="rounded-lg border border-[#d97757]/60 px-4 py-3">
          <span className="text-[#d97757]">&gt; </span>
          {PEDIDO}
        </div>
        <p>
          <span className="text-[#d97757]">●</span> Leo tu brief y miro tus imágenes una por una…
        </p>
        <p className="text-white/60">
          Te propongo empezar por el diagnóstico: quién eres, a quién le hablas y qué personaje es tu marca.
        </p>
      </div>
    </div>
  )
}

export function GuiaMarca() {
  return (
    <Marco>
      {/* Portada */}
      <section className="marco grid items-center gap-12 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Etiqueta>Recursos · marca personal</Etiqueta>
          <h1
            className="mt-6 font-display text-5xl font-bold leading-[1.02] text-cookie sm:text-7xl"
            style={titulo}
          >
            Tu marca personal, como la haría una{' '}
            <em className="font-normal italic text-opal">agencia</em>
          </h1>
          <p className="mt-6 max-w-lg font-hn text-lg leading-relaxed text-cookie/75">
            Este es el formulario que usé para crear mi marca. Lo llenas, se lo das a Claude y te propone{' '}
            <b className="text-cookie">3 marcas</b> para elegir. Después te deja tu manual de marca.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={FORMULARIO}
              className="rounded-full bg-opal px-7 py-3.5 font-hn text-base font-bold text-ink transition-transform hover:-translate-y-0.5"
            >
              Abrir el formulario
            </a>
            <a href="#paso-1" className="border-b border-cookie/40 pb-0.5 font-hn text-sm text-cookie">
              Ver el paso a paso ↓
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-hn text-sm text-cookie/60">
            <li>Gratis</li>
            <li>~40 minutos</li>
            <li>Tus respuestas no salen de tu navegador</li>
          </ul>
        </div>
        <Captura src="07-propuestas-comparacion.webp" alt="Las 3 propuestas de marca lado a lado" />
      </section>

      <div className="marco mt-16" id="paso-1">
        <Paso
          n="01"
          t="Abre el formulario y cuéntale quién eres"
          visual={<Captura celular src="01-formulario.webp" alt="Portada del formulario de marca personal en el celular" />}
        >
          <p>
            Son 8 capítulos, en el orden en que trabaja una agencia: primero tú y tu gente, después lo visual.
          </p>
          <p>
            <b className="text-cookie">Se guarda solo</b> en tu navegador. Puedes cerrar y volver otro día desde el mismo
            celular o compu.
          </p>
          <a href={FORMULARIO} className="inline-block border-b border-opal pb-0.5 text-opal">
            Abrir el formulario →
          </a>
        </Paso>

        <Paso
          n="02"
          t="Define tu personalidad"
          visual={<Captura celular src="02-personalidad.webp" alt="Deslizadores de personalidad de la marca" />}
        >
          <p>
            Mueve cada barra hacia donde está tu marca (divertida o seria, cercana o aspiracional…) y elige qué personaje
            eres: exploradora, creadora, sabia…
          </p>
          <p>No hay respuestas correctas. Si dudas, deja la barra en el medio.</p>
        </Paso>

        <Paso
          n="03"
          t="Sube lo que te gusta"
          visual={<Captura celular src="03-paletas.webp" alt="Paletas subidas con una nota de qué gusta de cada una" />}
        >
          <p>
            Paletas de Pinterest, títulos de reels que te encantan, stickers, portadas. Debajo de cada imagen escribe{' '}
            <b className="text-cookie">qué te gusta de ella</b>: eso es lo que más usa Claude.
          </p>
          <p>Puedes arrastrarlas, elegirlas o pegarlas con ⌘V / Ctrl+V.</p>
        </Paso>

        <Paso
          n="04"
          t="Vota tipografías"
          visual={<Captura celular src="04-tipografia.webp" alt="Combinaciones de tipografía con botones para votar" />}
        >
          <p>
            Mira cada combinación de letras y marca «Me encanta», «Meh» o «No». Al final hay preguntas de video: ritmo,
            música, cuánto sale tu cara.
          </p>
        </Paso>

        <Paso
          n="05"
          t="Descarga tu .zip"
          visual={<Captura celular src="05-descargar.webp" alt="Botón para descargar el brief en .zip" />}
        >
          <p>
            Al final toca <b className="text-cookie">«Descargar mi brief (.zip)»</b>. Trae tus respuestas, tus imágenes y
            las instrucciones para que Claude haga de agencia.
          </p>
          <p>Para seguir en otra compu, abre el formulario allá y usa «Continuar desde un .zip».</p>
        </Paso>

        <Paso n="06" t="Descomprímelo en una carpeta" visual={<Carpeta />}>
          <p>
            Haz doble clic en el .zip y mueve la carpeta a un lugar fácil, por ejemplo{' '}
            <code className="rounded bg-cookie/10 px-1.5 py-0.5 text-sm">Documentos/mi-marca</code>.
          </p>
          <p>
            Adentro está <b className="text-cookie">EMPIEZA-AQUI.md</b>, por si te pierdes, y <b className="text-cookie">CLAUDE.md</b>
            , que son las instrucciones de la agencia.
          </p>
        </Paso>

        <Paso n="07" t="Ábrela con Claude Code y pídeselo" visual={<Terminal />}>
          <p>
            <a
              href="https://claude.com/claude-code"
              target="_blank"
              rel="noreferrer"
              className="border-b border-opal text-opal"
            >
              Claude Code
            </a>{' '}
            es Claude trabajando en tu computadora: ve tus imágenes, arma las páginas y te las abre. Tiene app de
            escritorio y también funciona en la terminal. Necesitas un plan de pago de Claude.
          </p>
          <p>Abre la carpeta en Claude Code y escribe:</p>
          <div className="flex items-start gap-3 rounded-xl border border-cookie/20 bg-cookie/[0.05] p-4">
            <p className="flex-1 font-mono text-sm text-cookie">{PEDIDO}</p>
            <Copiar texto={PEDIDO} />
          </div>
          <p>
            Primero te hace un diagnóstico y algunas preguntas. Contesta con calma. Si lo dejas a medias, vuelve a abrir la
            carpeta y escribe <code className="rounded bg-cookie/10 px-1.5 py-0.5 text-sm">/marca</code>.
          </p>
        </Paso>

        <Paso
          n="08"
          t="Elige entre tus 3 marcas"
          visual={
            <div className="grid gap-4">
              <Captura src="08-propuesta-paleta.webp" alt="Una propuesta: paleta 60/30/10 y tipografía aplicada" />
              <div className="grid grid-cols-2 gap-4">
                <Captura src="09-propuesta-reels.webp" alt="Cómo se verían los reels" />
                <Captura src="10-propuesta-feed.webp" alt="Cómo se vería el feed" />
              </div>
            </div>
          }
        >
          <p>
            Te abre una página con 3 marcas distintas. Cada una trae <b className="text-cookie">paleta</b>,{' '}
            <b className="text-cookie">tipografía</b>, <b className="text-cookie">stickers</b>, cómo se verían tus{' '}
            <b className="text-cookie">reels</b>, un <b className="text-cookie">carrusel</b>, un post y tu{' '}
            <b className="text-cookie">feed</b>.
          </p>
          <p>
            Puedes mezclar: yo elegí la paleta de la 1 con la tipografía de la 2. Estas capturas son de mis propuestas
            reales.
          </p>
        </Paso>

        <Paso
          n="09"
          t="Tu manual de marca"
          visual={
            <div className="grid gap-4">
              <Captura src="11-manual.webp" alt="Portada del manual de marca" />
              <Captura src="12-manual-paleta.webp" alt="Página de colores del manual de marca" />
            </div>
          }
        >
          <p>
            Con la que elijas te deja el <b className="text-cookie">manual de marca</b> (en página y PDF), plantillas
            editables para portadas y carruseles, tus stickers y un plan con{' '}
            <b className="text-cookie">10 ideas de videos</b>.
          </p>
          <p>Desde ahí, cada video que hagas ya tiene su guía. Así edito los míos.</p>
        </Paso>

        {/* Plan B */}
        <section className="border-t border-cookie/15 py-16 sm:py-20">
          <Etiqueta>¿No usas Claude Code?</Etiqueta>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-tight text-cookie sm:text-4xl" style={titulo}>
            También funciona con <em className="font-normal italic text-opal">cualquier</em> chat de IA
          </h2>
          <ol className="mt-6 max-w-2xl list-decimal space-y-2 pl-5 font-hn text-base leading-relaxed text-cookie/75">
            <li>Abre un chat nuevo en Claude, ChatGPT o Gemini (en Claude, mejor dentro de un Proyecto).</li>
            <li>
              Sube <b className="text-cookie">resumen.md</b> y las imágenes más importantes de la carpeta{' '}
              <b className="text-cookie">imagenes</b>.
            </li>
            <li>Copia y pega este prompt:</li>
          </ol>
          <details className="mt-6 max-w-3xl rounded-xl border border-cookie/20 bg-cookie/[0.05]">
            <summary className="flex cursor-pointer items-center justify-between gap-4 p-4 font-hn text-sm text-cookie">
              Ver el prompt
              <Copiar texto={PROMPT_IA} etiqueta="Copiar prompt" />
            </summary>
            <pre className="max-h-96 overflow-auto whitespace-pre-wrap border-t border-cookie/15 p-4 font-mono text-xs leading-relaxed text-cookie/80">
              {PROMPT_IA}
            </pre>
          </details>
        </section>

        {/* Preguntas */}
        <section className="border-t border-cookie/15 py-16 sm:py-20">
          <Etiqueta>Preguntas</Etiqueta>
          <dl className="mt-8 grid max-w-4xl gap-8 sm:grid-cols-2">
            {[
              ['¿Es gratis?', 'El formulario, sí. Para la parte de la IA necesitas tu propia cuenta: Claude Code pide un plan de pago de Claude; el plan B funciona con el plan gratis de varias IAs, con menos imágenes.'],
              ['¿Alguien ve mis respuestas?', 'No. Se guardan en tu navegador y en el .zip que descargas. A mí no me llega nada.'],
              ['¿Lo puedo llenar en el celular?', 'Sí. Para la parte de Claude Code sí necesitas una computadora.'],
              ['¿Y si no me gusta ninguna de las 3?', 'Dile qué no te convence: tienes 2 rondas de ajustes, como en una agencia.'],
            ].map(([p, r]) => (
              <div key={p}>
                <dt className="font-display text-xl font-bold text-cookie" style={titulo}>
                  {p}
                </dt>
                <dd className="mt-2 font-hn text-sm leading-relaxed text-cookie/70">{r}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-3xl bg-cookie/[0.06] px-6 py-14 text-center sm:px-12">
          <h2 className="font-display text-3xl font-bold text-cookie sm:text-5xl" style={titulo}>
            ¿Cuál vas a <em className="font-normal italic text-opal">elegir</em>?
          </h2>
          <p className="mx-auto mt-4 max-w-md font-hn text-base text-cookie/70">
            Cuando tengas tus 3 marcas, mándame una captura por Instagram. Me encantaría verlas.
          </p>
          <a
            href={FORMULARIO}
            className="mt-8 inline-block rounded-full bg-opal px-7 py-3.5 font-hn text-base font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            Empezar el formulario
          </a>
        </section>
      </div>
    </Marco>
  )
}

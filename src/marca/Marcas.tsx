import { useState, type FormEvent } from 'react'
import { Boton, Cabecera, Pie, Polaroid, Titulo } from './base'
import { LINKS } from './contenido'
import { useIdioma } from './idioma'

const campo =
  'min-h-[52px] w-full border-2 border-vino/30 bg-white px-4 py-3 text-base font-normal text-vino placeholder:text-vino/45 focus:border-fresa focus:outline-none'

function Formulario() {
  const { t } = useIdioma()
  const f = t.marcas.form
  const [enviado, setEnviado] = useState(false)

  // GitHub Pages no tiene servidor: la propuesta se arma como correo y se abre en la app de correo.
  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const v = (k: string) => String(d.get(k) ?? '').trim()
    const asunto = `${v('tipo')} · ${v('marca') || v('nombre')}`
    const cuerpo = [
      `${f.nombre}: ${v('nombre')}`,
      `${f.marca}: ${v('marca')}`,
      `${f.email}: ${v('email')}`,
      `${f.tipo}: ${v('tipo')}`,
      '',
      v('msg'),
    ].join('\n')
    window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
    setEnviado(true)
  }

  return (
    <form onSubmit={enviar} className="grid min-w-0 flex-[2_1_520px] gap-5 sm:grid-cols-2">
      <label htmlFor="m-nombre" className="flex flex-col gap-2 font-bold">
        {f.nombre}
        <input id="m-nombre" name="nombre" required autoComplete="name" placeholder={f.ph.nombre} className={campo} />
      </label>
      <label htmlFor="m-marca" className="flex flex-col gap-2 font-bold">
        {f.marca}
        <input id="m-marca" name="marca" autoComplete="organization" placeholder={f.ph.marca} className={campo} />
      </label>
      <label htmlFor="m-email" className="flex flex-col gap-2 font-bold">
        {f.email}
        <input id="m-email" name="email" type="email" required autoComplete="email" placeholder={f.ph.email} className={campo} />
      </label>
      <label htmlFor="m-tipo" className="flex flex-col gap-2 font-bold">
        {f.tipo}
        <select id="m-tipo" name="tipo" className={campo}>
          {f.tipos.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label htmlFor="m-msg" className="flex flex-col gap-2 font-bold sm:col-span-2">
        {f.msg}
        <textarea id="m-msg" name="msg" rows={4} placeholder={f.ph.msg} className={campo} />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-[52px] items-center justify-center self-start border-2 border-vino bg-vino px-7 font-bold text-crema transition-colors hover:border-fresa hover:bg-fresa"
        >
          {f.enviar}
        </button>
        {enviado && (
          <p role="status" className="text-[15px]">
            {f.listo}{' '}
            <a href={`mailto:${LINKS.email}`} className="font-bold underline underline-offset-4">
              {LINKS.email}
            </a>
          </p>
        )}
      </div>
    </form>
  )
}

export function Marcas() {
  const { t } = useIdioma()
  const m = t.marcas
  return (
    <div className="marca min-h-screen bg-crema font-marca text-[17px] text-vino">
      <Cabecera actual={LINKS.marcas} />
      <main>
        <section className="envoltura flex flex-wrap items-center gap-14 py-16 md:py-20">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
            <p className="text-[15px] font-semibold">{m.meta}</p>
            <Titulo como="h1" partes={m.titulo} className="text-[clamp(56px,7.5vw,112px)]" />
            <p className="max-w-[580px] font-guion text-[clamp(24px,2.4vw,32px)] leading-[1.2]">
              {m.promesa[0]}
              <em className="text-fresa">{m.promesa[1]}</em>
              {m.promesa[2]}
            </p>
            <Boton href="#propuesta" tipo="fresa" className="self-start">
              {m.cta}
            </Boton>
          </div>
          <div className="flex min-w-0 flex-[1_1_360px] justify-center">
            <Polaroid src="/img/web/ig-marca1.jpg" alt={m.alt} pie={m.pie} giro={-2.5} className="w-[min(360px,86%)]" imgClass="aspect-[4/5] object-[center_72%]" />
          </div>
        </section>

        <section className="bg-vino text-crema">
          <div className="envoltura flex flex-col gap-8 py-20">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <Titulo partes={m.numeros.titulo} className="text-[clamp(44px,5vw,68px)]" cursivaClass="!text-[#FF9CC0]" />
              <span className="text-[15px]">{m.numeros.fecha}</span>
            </div>
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {m.cifras.map((c) => (
                <div key={c.que} className="flex flex-col gap-1 border-t-2 border-crema pt-4">
                  <span className="text-[15px] font-bold">{c.red}</span>
                  <span className="text-[clamp(44px,5vw,64px)] font-extrabold leading-none tracking-[-0.03em] tabular-nums">{c.n}</span>
                  <span className="text-[15px]">{c.que}</span>
                </div>
              ))}
            </div>
            <p className="text-sm">{m.numeros.nota}</p>
          </div>
        </section>

        <section className="envoltura flex flex-wrap gap-6 pb-10 pt-24">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4 bg-white p-9">
            <Titulo partes={m.quien.titulo} className="text-4xl" />
            <p className="leading-relaxed">{m.quien.texto}</p>
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col bg-rosa p-9">
            <Titulo partes={m.hago.titulo} className="mb-3 text-4xl" />
            {m.formatos.map((x) => (
              <div key={x.t} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-vino/15 py-3">
                <b>{x.t}</b>
                <span>{x.d}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="envoltura flex flex-col gap-8 pb-24 pt-14">
          <Titulo partes={m.hice.titulo} className="text-[clamp(44px,5vw,68px)]" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {m.casos.map((c) => (
              <div key={c.t} className="flex flex-col gap-3">
                <img src={c.img} alt={c.alt} loading="lazy" style={{ objectPosition: c.pos }} className="block aspect-[4/5] w-full object-cover shadow-[0_8px_20px_rgba(43,10,18,0.12)]" />
                <span className="text-2xl font-extrabold leading-tight tracking-[-0.02em]">{c.t}</span>
                <span className="leading-relaxed">{c.d}</span>
                <b className="text-fresa">{c.r}</b>
              </div>
            ))}
          </div>
        </section>

        <section id="propuesta" className="scroll-mt-20 bg-rosa">
          <div className="envoltura flex flex-wrap gap-12 py-24">
            <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
              <Titulo partes={m.form.titulo} className="text-[clamp(44px,5vw,68px)]" />
              <p className="leading-relaxed">{m.form.texto}</p>
            </div>
            <Formulario />
          </div>
        </section>
      </main>
      <Pie />
    </div>
  )
}

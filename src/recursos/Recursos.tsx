import { Etiqueta } from '../components/Etiqueta'
import { Marco, titulo } from './Marco'

const RECURSOS = [
  {
    href: '/recursos/marca-personal/',
    etiqueta: 'Marca personal · formulario',
    titulo: 'Crea tu marca personal con IA',
    texto:
      'El formulario que usé para crear mi marca, como lo haría una agencia. Lo llenas, se lo das a Claude y te propone 3 marcas: paleta, tipografía, stickers, reels, carruseles y feed.',
    img: '/recursos/marca-personal/img/07-propuestas-comparacion.webp',
  },
]

export function Recursos() {
  return (
    <Marco>
      <section className="marco pt-16 sm:pt-24">
        <Etiqueta>Recursos</Etiqueta>
        <h1
          className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.1] text-cookie sm:text-6xl"
          style={titulo}
        >
          Lo que uso para crear, <em className="font-normal italic text-opal">gratis</em> para ti.
        </h1>
        <p className="mt-6 max-w-xl font-hn text-base leading-relaxed text-cookie/70">
          Herramientas y guías que armé mientras aprendo marketing en público. Si te sirven, cuéntame en Instagram.
        </p>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2">
          {RECURSOS.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                className="group block overflow-hidden rounded-2xl border border-cookie/15 bg-cookie/[0.04] transition-colors hover:border-opal/60"
              >
                <img src={r.img} alt="" className="aspect-[16/10] w-full object-cover object-top" loading="lazy" />
                <div className="p-6">
                  <p className="font-hn text-xs uppercase tracking-[0.2em] text-opal">{r.etiqueta}</p>
                  <h2 className="mt-3 font-display text-2xl font-bold text-cookie" style={titulo}>
                    {r.titulo}
                  </h2>
                  <p className="mt-3 font-hn text-sm leading-relaxed text-cookie/70">{r.texto}</p>
                  <span className="mt-5 inline-block border-b border-cookie/40 pb-0.5 font-hn text-sm text-cookie group-hover:border-opal">
                    Ver el paso a paso →
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Marco>
  )
}

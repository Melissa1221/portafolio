/**
 * Textos de la web de marca (inicio y /marcas). Un solo archivo, en español y en inglés.
 * Las rutas de imágenes apuntan a public/img.
 */

// Links a Cofoundy con UTM: en Google Analytics de cofoundy.dev las visitas salen como
// fuente «melissaiman.com», campaña «web-melissa», y utm_content dice en qué parte se hizo clic.
export function haciaCofoundy(donde: string) {
  return `https://cofoundy.dev/?utm_source=melissaiman.com&utm_medium=referral&utm_campaign=web-melissa&utm_content=${donde}`
}

export const LINKS = {
  instagram: 'https://www.instagram.com/melissa0607_/',
  tiktok: 'https://www.tiktok.com/@melissaimannorieg',
  youtube: 'https://www.youtube.com/@Melissa-iman',
  linkedin: 'https://linkedin.com/in/melissa-iman',
  cofoundy: haciaCofoundy('pie'),
  video: 'https://www.youtube.com/watch?v=9Kx-WZXFvAI',
  email: 'melissa@cofoundy.dev',
  portafolio: '/portafolio/',
  recursos: '/recursos/',
  guia: '/recursos/marca-personal/',
  marcas: '/marcas/',
}

/** Reels de Instagram: portada real y código del permalink (instagram.com/reel/<codigo>/). */
const REELS = {
  marca2: { img: '/img/web/ig-marca2.jpg', codigo: 'DgYUgu3BLcQ' },
  marca1: { img: '/img/web/ig-marca1.jpg', codigo: 'DgV3uu3vxVp' },
  plan: { img: '/img/web/ig-plan.jpg', codigo: 'DgLbuuqOS34' },
  lisa: { img: '/img/web/ig-lisa.jpg', codigo: 'DgIs-MbBK6_' },
  caminata: { img: '/img/web/ig-caminata.jpg', codigo: 'DgGQrRShwLw' },
}

const ES = {
  lang: 'es',
  nav: [
    { label: 'Sobre mí', href: '/#historia' },
    { label: 'Contenido', href: '/#contenido' },
    { label: 'Buildmas', href: '/buildmas/' },
    { label: 'Trabaja conmigo', href: '/#caminos' },
    { label: 'Recursos', href: LINKS.recursos },
    { label: 'Marcas', href: LINKS.marcas },
    { label: 'Portafolio', href: LINKS.portafolio },
  ],
  ui: {
    sigueme: 'Sígueme', menu: 'Abrir menú', cerrar: 'Cerrar menú', redes: 'Redes',
    explora: 'Explora', trabaja: 'Trabaja conmigo', lima: 'Lima, Perú', inicio: 'Volver al inicio',
  },
  hero: {
    promesa: ['Vengo de la computación y estoy aprendiendo marketing y ventas ', 'en público', '.'],
    texto: 'Te cuento lo que pruebo cada semana: lo que funciona, lo que no, y lo que me pasa entre la universidad, las hackathons y la empresa que fundamos.',
    cta1: 'Sígueme el proceso', cta2: 'Trabajemos juntos',
    alt: 'Melissa Iman sonriendo, con lentes y saco gris', pie: 'Lima, 2026',
  },
  cifras: [
    { n: '4', que: 'países donde competí o investigué', detalle: 'Perú, Chile, Suiza y Canadá' },
    { n: '1', que: 'empresa fundada', detalle: 'Cofoundy, software e IA' },
    { n: '+10', que: 'devs que lideré', detalle: 'en el área web de Acecom' },
    { n: '6.322', que: 'vistas en mi primera semana', detalle: 'creando contenido, en IG y TikTok' },
  ],
  ultimo: {
    titulo: ['Lo', 'último'], todo: 'Ver todo en Instagram', ver: 'Ver reel', abrir: 'Abrir en Instagram', cerrar: 'Cerrar',
    reels: [
      { ...REELS.marca2, fecha: '30 nov 2026', titulo: 'Creando mi marca · las 3 marcas', alt: 'Portada: Creando mi marca, parte 2' },
      { ...REELS.marca1, fecha: '29 nov 2026', titulo: 'Creando mi marca · el formulario', alt: 'Portada: Creando mi marca, parte 1' },
      { ...REELS.plan, fecha: '25 nov 2026', titulo: 'Mi plan de marketing, hecho con Claude', alt: 'Portada: Mi plan de marketing' },
      { ...REELS.lisa, fecha: '24 nov 2026', titulo: 'El documental de Lisa me hizo pensar en mi carrera', alt: 'Portada: El documental de Lisa' },
    ],
  },
  youtube: {
    meta: 'En YouTube · 1 oct 2026', titulo: ['Automaticé mi trabajo', 'con IA'],
    texto: 'Así consigo clientes sin escribir correos: el sistema de prospección que armamos en Cofoundy, paso a paso.',
    ver: 'Ver el video', suscribete: 'Suscríbete', alt: 'Miniatura del video: Automaticé mi trabajo con IA',
  },
  historia: {
    titulo: ['Mi', 'historia'],
    intro: 'De Lima a Canadá, con una laptop y muchas ganas de construir cosas.',
    completa: 'Ver mi portafolio profesional',
    capitulos: [
      { cuando: '2022', titulo: ['La', 'UNI'], foto: '/img/web/historia-uni.jpg', pos: 'object-[18%_center]', pie: 'UNI, Lima', texto: 'Apenas terminé el colegio entré a Ciencia de la Computación en la Universidad Nacional de Ingeniería. Ahí aprendí a programar en serio y a no rendirme con un problema difícil.' },
      { cuando: 'Primeros ciclos', titulo: ['Mis primeras', 'hackathons'], foto: '/img/web/historia-hackathon.jpg', pos: '', pie: 'contra reloj', texto: 'Desde los primeros ciclos me metí a competir: armar algo que funcione en un fin de semana se volvió mi costumbre. Así llegué a ser finalista nacional del Hult Prize.' },
      { cuando: '2024', titulo: ['Fundamos', 'Cofoundy'], foto: '/img/web/historia-cofoundy.jpg', pos: '', pie: 'con Cofoundy en IA TEC', texto: 'Con mis socios creamos Cofoundy, una empresa de software e IA a medida. Ahí entendí que construir es solo la mitad: la otra mitad es que la gente te encuentre.' },
      { cuando: '2025', titulo: ['Me fui a', 'Canadá'], foto: '/img/web/historia-alberta.jpg', pos: '', pie: 'University of Alberta', texto: 'Gané una pasantía de investigación con todo pagado en la University of Alberta. Pasé el verano modernizando un sistema de 15 años y construyendo un asistente de IA para el laboratorio, y lo presenté en un póster.' },
      { cuando: '2025', titulo: ['Hackathon en', 'Chile'], foto: '/img/web/historia-platanus.jpg', pos: '', pie: 'Platanus Hack, Santiago', texto: 'Nos eligieron para la hackathon de Platanus en Santiago de Chile: un fin de semana entero construyendo rodeados de gente que hace lo mismo que tú.' },
      { cuando: 'Marzo 2026', titulo: ['Hasta', 'Suiza'], foto: '/img/web/historia-starthack.jpg', pos: '', pie: 'START Hack, St. Gallen', texto: 'La misma costumbre de competir me llevó a START Hack en St. Gallen, una de las hackathons más grandes de Europa, representando a Cofoundy.' },
      { cuando: 'Hoy', titulo: ['Mi era de', 'marketing'], foto: '/img/web/ig-plan.jpg', pos: 'object-top', pie: 'aprendiendo en público', texto: 'Ahora estoy aprendiendo marketing y ventas desde cero, y lo cuento todo: lo que pruebo, lo que funciona y lo que no.' },
    ],
  },
  caminos: {
    titulo: ['Cómo puedo', 'ayudarte'],
    items: [
      { para: 'Para empresas', recta: 'Software', cursiva: 'con IA', texto: 'En Cofoundy encontramos los procesos manuales que te quitan horas y los automatizamos, de la idea a producción.', boton: 'Conoce Cofoundy', href: haciaCofoundy('ayudarte') },
      { para: 'Para marcas', recta: 'Colaboremos', cursiva: 'juntas', texto: 'Reels, TikToks y videos para marcas que quieran llegar a gente joven que estudia, emprende y está aprendiendo.', boton: 'Ver el media kit', href: LINKS.marcas },
      { para: 'Universidades y comunidades', recta: 'Charlas', cursiva: 'y talleres', texto: 'Hackathons, pasar de lo técnico a fundar una empresa y aprender marketing desde cero.', boton: 'Escríbeme', href: `mailto:${LINKS.email}?subject=Charla` },
    ],
  },
  regalo: {
    titulo: ['Crea tu marca', 'con IA'],
    texto: 'El formulario que usé para crear mi marca, como lo haría una agencia. Lo llenas, se lo das a Claude y te propone 3 marcas. Gratis.',
    boton: 'Ver el paso a paso', otros: 'Todos los recursos', pie: '3 marcas en un rato',
  },
  marcas: {
    meta: 'Para marcas y agencias', titulo: ['Hagamos algo', 'juntas'],
    promesa: ['Le hablo a gente joven que estudia, emprende y está aprendiendo algo nuevo, con historias reales y ', 'sin vender de más', '.'],
    cta: 'Proponme algo', pie: 'grabando la serie', alt: 'Melissa en la portada de Creando mi marca',
    numeros: { titulo: ['Mis', 'números'], fecha: 'Primera semana, del 23 al 30 de noviembre de 2026', nota: 'Recién empiezo y lo cuento así. Estas cifras se actualizan cada semana desde las métricas de Instagram y TikTok.' },
    cifras: [
      { red: 'TikTok', n: '3.801', que: 'vistas en la semana' },
      { red: 'Instagram', n: '2.521', que: 'vistas en la semana' },
      { red: 'Instagram', n: '26', que: 'guardados (lo que más mido)' },
      { red: 'Mejor reel', n: '1.712', que: 'vistas de «De tech a creativa»' },
    ],
    quien: { titulo: ['Quién', 'me ve'], texto: 'Estudiantes de universidad y gente que recién emprende, sobre todo en Perú y Latinoamérica, que quiere entrar a tech o aprender a vender lo que hace.' },
    hago: { titulo: ['Qué', 'hago'] },
    formatos: [
      { t: 'Reel / TikTok', d: '60 a 120 s, historia contada' },
      { t: 'Video de YouTube', d: 'mención o segmento' },
      { t: 'Carrusel', d: 'paso a paso, guardable' },
      { t: 'Charla o evento', d: 'presencial en Lima u online' },
    ],
    hice: { titulo: ['Lo que ya', 'hice'] },
    casos: [
      { img: REELS.caminata.img, pos: 'center 30%', alt: 'Portada de Caminé 5K por ellas', t: 'Caminata CARE', d: 'Caminé 5 km por la causa de CARE y lo conté como historia.', r: 'Mi primer reel publicado' },
      { img: REELS.lisa.img, pos: 'top', alt: 'Melissa hablando a cámara', t: 'De tech a creativa', d: 'Lo que la historia de Lisa me enseñó sobre cambiar de rumbo.', r: '1.712 vistas · 22 guardados' },
      { img: REELS.marca2.img, pos: 'top', alt: 'Portada de Creando mi marca parte 2', t: 'Creando mi marca', d: 'Serie en dos partes: el formulario y las tres propuestas.', r: 'La gente comenta para votar' },
    ],
    form: {
      titulo: ['Proponme', 'algo'], texto: 'Cuéntame qué tienes en mente. Te respondo en dos días hábiles con ideas y mis tarifas.',
      nombre: 'Tu nombre', marca: 'Marca o empresa', email: 'Email', tipo: '¿Qué tienes en mente?', msg: 'Cuéntame un poco',
      tipos: ['Reel o TikTok', 'Video de YouTube', 'Carrusel', 'Charla o evento', 'Otra idea'],
      ph: { nombre: 'Ana Torres', marca: 'Nombre de la marca', email: 'ana@marca.com', msg: 'Producto, fechas, qué te gustaría lograr' },
      enviar: 'Enviar propuesta', listo: 'Se abrió tu correo con la propuesta lista. Si no se abrió, escríbeme a',
    },
  },
}

type Contenido = typeof ES

const EN: Contenido = {
  lang: 'en',
  nav: [
    { label: 'About', href: '/#historia' },
    { label: 'Content', href: '/#contenido' },
    { label: 'Buildmas', href: '/buildmas/' },
    { label: 'Work with me', href: '/#caminos' },
    { label: 'Resources', href: LINKS.recursos },
    { label: 'Brands', href: LINKS.marcas },
    { label: 'Portfolio', href: LINKS.portafolio },
  ],
  ui: {
    sigueme: 'Follow me', menu: 'Open menu', cerrar: 'Close menu', redes: 'Socials',
    explora: 'Explore', trabaja: 'Work with me', lima: 'Lima, Peru', inicio: 'Back to home',
  },
  hero: {
    promesa: ['I come from computer science and I am learning marketing and sales ', 'in public', '.'],
    texto: 'Every week I share what I try: what works, what does not, and what happens between university, hackathons and the company we founded.',
    cta1: 'Follow the journey', cta2: 'Work with me',
    alt: 'Melissa Iman smiling, wearing glasses and a grey blazer', pie: 'Lima, 2026',
  },
  cifras: [
    { n: '4', que: 'countries where I competed or did research', detalle: 'Peru, Chile, Switzerland and Canada' },
    { n: '1', que: 'company founded', detalle: 'Cofoundy, software and AI' },
    { n: '10+', que: 'developers I led', detalle: 'in Acecom’s web team' },
    { n: '6,322', que: 'views in my first week', detalle: 'making content, on IG and TikTok' },
  ],
  ultimo: {
    titulo: ['Latest', 'reels'], todo: 'See everything on Instagram', ver: 'Watch reel', abrir: 'Open on Instagram', cerrar: 'Close',
    reels: [
      { ...REELS.marca2, fecha: 'Nov 30, 2026', titulo: 'Building my brand · the 3 options', alt: 'Cover: Building my brand, part 2' },
      { ...REELS.marca1, fecha: 'Nov 29, 2026', titulo: 'Building my brand · the form', alt: 'Cover: Building my brand, part 1' },
      { ...REELS.plan, fecha: 'Nov 25, 2026', titulo: 'My marketing plan, made with Claude', alt: 'Cover: My marketing plan' },
      { ...REELS.lisa, fecha: 'Nov 24, 2026', titulo: 'Lisa’s documentary made me rethink my career', alt: 'Cover: Lisa’s documentary' },
    ],
  },
  youtube: {
    meta: 'On YouTube · Oct 1, 2026 · in Spanish', titulo: ['I automated my work', 'with AI'],
    texto: 'How I find clients without writing emails: the prospecting system we built at Cofoundy, step by step.',
    ver: 'Watch the video', suscribete: 'Subscribe', alt: 'Video thumbnail: I automated my work with AI',
  },
  historia: {
    titulo: ['My', 'story'],
    intro: 'From Lima to Canada, with a laptop and a lot of wanting to build things.',
    completa: 'See my professional portfolio',
    capitulos: [
      { cuando: '2022', titulo: ['University,', 'UNI'], foto: '/img/web/historia-uni.jpg', pos: 'object-[18%_center]', pie: 'UNI, Lima', texto: 'Right after high school I started Computer Science at the National University of Engineering in Lima. That is where I learned to code for real and not to give up on a hard problem.' },
      { cuando: 'Early terms', titulo: ['My first', 'hackathons'], foto: '/img/web/historia-hackathon.jpg', pos: '', pie: 'against the clock', texto: 'From my first terms I started competing: building something that works in a weekend became a habit. That is how I became a national Hult Prize finalist.' },
      { cuando: '2024', titulo: ['We founded', 'Cofoundy'], foto: '/img/web/historia-cofoundy.jpg', pos: '', pie: 'with Cofoundy at IA TEC', texto: 'With my partners we started Cofoundy, a custom software and AI company. There I learned that building is only half of it: the other half is people finding you.' },
      { cuando: '2025', titulo: ['Off to', 'Canada'], foto: '/img/web/historia-alberta.jpg', pos: '', pie: 'University of Alberta', texto: 'I won a fully funded research internship at the University of Alberta. I spent the summer modernizing a 15-year-old system and building an AI assistant for the lab, and presented it as a poster.' },
      { cuando: '2025', titulo: ['Hackathon in', 'Chile'], foto: '/img/web/historia-platanus.jpg', pos: '', pie: 'Platanus Hack, Santiago', texto: 'We were selected for the Platanus hackathon in Santiago, Chile: a whole weekend building, surrounded by people doing the same thing.' },
      { cuando: 'March 2026', titulo: ['All the way to', 'Switzerland'], foto: '/img/web/historia-starthack.jpg', pos: '', pie: 'START Hack, St. Gallen', texto: 'The same habit of competing took me to START Hack in St. Gallen, one of the biggest hackathons in Europe, representing Cofoundy.' },
      { cuando: 'Today', titulo: ['My marketing', 'era'], foto: '/img/web/ig-plan.jpg', pos: 'object-top', pie: 'learning in public', texto: 'Now I am learning marketing and sales from scratch, and I share all of it: what I try, what works and what does not.' },
    ],
  },
  caminos: {
    titulo: ['How I can', 'help'],
    items: [
      { para: 'For companies', recta: 'Software', cursiva: 'with AI', texto: 'At Cofoundy we find the manual processes that eat your hours and automate them, from idea to production.', boton: 'Meet Cofoundy', href: haciaCofoundy('ayudarte') },
      { para: 'For brands', recta: 'Let’s', cursiva: 'collaborate', texto: 'Reels, TikToks and videos for brands that want to reach young people who study, build and keep learning.', boton: 'See the media kit', href: LINKS.marcas },
      { para: 'Universities and communities', recta: 'Talks', cursiva: 'and workshops', texto: 'Hackathons, going from tech to founding a company, and learning marketing from scratch.', boton: 'Write to me', href: `mailto:${LINKS.email}?subject=Talk` },
    ],
  },
  regalo: {
    titulo: ['Build your brand', 'with AI'],
    texto: 'The form I used to create my brand, the way an agency would. Fill it in, give it to Claude and get 3 brand proposals. Free (in Spanish).',
    boton: 'See the step by step', otros: 'All resources', pie: '3 brands in no time',
  },
  marcas: {
    meta: 'For brands and agencies', titulo: ['Let’s make', 'something'],
    promesa: ['I talk to young people who study, build and are learning something new, with real stories and ', 'no overselling', '.'],
    cta: 'Pitch me an idea', pie: 'filming the series', alt: 'Melissa on the cover of Building my brand',
    numeros: { titulo: ['My', 'numbers'], fecha: 'First week, November 23 to 30, 2026', nota: 'I am just starting and I say so. These numbers are updated every week from Instagram and TikTok insights.' },
    cifras: [
      { red: 'TikTok', n: '3,801', que: 'views that week' },
      { red: 'Instagram', n: '2,521', que: 'views that week' },
      { red: 'Instagram', n: '26', que: 'saves (what I track most)' },
      { red: 'Best reel', n: '1,712', que: 'views on «From tech to creative»' },
    ],
    quien: { titulo: ['Who', 'watches'], texto: 'University students and first-time founders, mostly in Peru and Latin America, who want to get into tech or learn to sell what they make.' },
    hago: { titulo: ['What', 'I make'] },
    formatos: [
      { t: 'Reel / TikTok', d: '60 to 120 s, told as a story' },
      { t: 'YouTube video', d: 'mention or segment' },
      { t: 'Carousel', d: 'step by step, saveable' },
      { t: 'Talk or event', d: 'in person in Lima or online' },
    ],
    hice: { titulo: ['What I have', 'done'] },
    casos: [
      { img: REELS.caminata.img, pos: 'center 30%', alt: 'Cover of I walked 5K for them', t: 'CARE walk', d: 'I walked 5 km for CARE’s cause and told it as a story.', r: 'My first published reel' },
      { img: REELS.lisa.img, pos: 'top', alt: 'Melissa talking to camera', t: 'From tech to creative', d: 'What Lisa’s story taught me about changing direction.', r: '1,712 views · 22 saves' },
      { img: REELS.marca2.img, pos: 'top', alt: 'Cover of Building my brand part 2', t: 'Building my brand', d: 'A two-part series: the form and the three proposals.', r: 'People comment to vote' },
    ],
    form: {
      titulo: ['Pitch me', 'an idea'], texto: 'Tell me what you have in mind. I reply within two business days with ideas and my rates.',
      nombre: 'Your name', marca: 'Brand or company', email: 'Email', tipo: 'What do you have in mind?', msg: 'Tell me a bit more',
      tipos: ['Reel or TikTok', 'YouTube video', 'Carousel', 'Talk or event', 'Something else'],
      ph: { nombre: 'Ana Torres', marca: 'Brand name', email: 'ana@brand.com', msg: 'Product, dates, what you want to achieve' },
      enviar: 'Send pitch', listo: 'Your email app opened with the pitch ready. If it did not, write to me at',
    },
  },
}

export const contenido = { es: ES, en: EN }
export type Idioma = keyof typeof contenido

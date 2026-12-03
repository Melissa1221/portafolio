// Buildmas · datos y piezas comunes de las 3 opciones.
// Para publicar un día nuevo solo se toca DIAS: título, tipo, links y recursos.

const IG = 'https://www.instagram.com/melissa0607_/';
const TT = 'https://www.tiktok.com/@melissaimannorieg';

// Cada día: título con una palabra en cursiva (*así*), tipo, sticker y, cuando sale, video + recursos.
const DIAS = {
  1: { titulo: '¿Qué es un *vlogmas*?', tipo: 'Lección', video: 'assets/dia-01.mp4', poster: 'assets/dia-01.jpg',
       redes: { Instagram: 'https://www.instagram.com/reel/DgbuDDDgbqY/', TikTok: TT }, recursos: [] },
  2: { titulo: 'Cómo hice este *calendario* de adviento', tipo: 'Construyo', video: 'assets/dia-02.mp4', poster: 'assets/dia-02.jpg',
       redes: { Instagram: 'https://www.instagram.com/reel/DgfWxVnu9-i/', TikTok: TT }, recursos: [],
       galeria: [
         { img: 'assets/dia-02/ref-casita.webp', pie: 'La referencia: una casita con casillas de distintos tamaños (Pinterest)' },
         { img: 'assets/dia-02/ref-estilo.webp', pie: 'El estilo: dibujo en crayón, como mi intro (Pinterest)' },
         { img: 'assets/dia-02/stickers.webp', pie: 'Los stickers que generé con IA, con los colores de mi marca' },
         { img: 'assets/perro-luces.webp', pie: 'El perrito salchicha de Buildmas colgando las luces' },
         { img: 'assets/dia-02/tres-opciones.webp', pie: 'Le pedí 3 opciones a Claude y me quedé con la primera' },
       ],
       prompts: [
         { titulo: 'El pedido a Claude (la página)', texto: 'Vamos a crear un calendario de adviento donde iré publicando todos los videos y recursos para que los demás puedan tenerlos a disposición. Te paso una foto de referencia de un calendario que me gusta. Respeta el estilo de mi intro (dibujo en crayón) y los colores de mi marca. Tiene que ser una subpágina de mi web. Incluye animaciones en las cards y efectos especiales. Si te faltan elementos navideños, genéralos. Dame 3 opciones.' },
         { titulo: 'Los stickers (Gemini 3 Pro Image, con la imagen de estilo como referencia)', texto: "Use the exact art style of the reference image: hand-drawn children's book illustration in wax crayon and colored pencil, visible crayon texture, slightly wobbly outlines, warm, cute, simple. Color palette limited to: deep wine red (#6C0820), strawberry pink (#E8336D), soft misty pink (#F2DCDB), cream (#F5E6D1), sage green (#AABAAE), plus warm gingerbread brown and a touch of gold. A sticker sheet: 9 separate small Christmas objects arranged in a neat 3x3 grid with lots of empty pure white space between them, none touching: a candy cane, a gingerbread house, a gingerbread man, a mug of hot cocoa, a cupcake, a sprig of red berries, a golden star, a satin bow, a small pine tree. Plain pure white background. No text, no watermark." },
         { titulo: 'El perrito con las luces', texto: "Use the exact art style of the reference image: hand-drawn children's book illustration in wax crayon and colored pencil, visible crayon texture, slightly wobbly outlines, warm, cute, simple. Draw only this, isolated on a plain pure white background: a small brown dachshund puppy in a red and cream knitted Christmas sweater and red santa hat, standing on its hind legs at the far left, happily holding the end of a long string of Christmas fairy lights (red, pink, gold bulbs) that stretches horizontally across the whole image. Wide composition. No text, no watermark." },
       ] },
  3: { titulo: 'Mi plataforma de *marketing*', tipo: 'Construyo', video: 'assets/dia-03.mp4', poster: 'assets/dia-03.jpg',
       redes: { Instagram: 'https://www.instagram.com/reel/Dgf-BvFgL2K/', TikTok: TT },
       recursos: [
         { nombre: 'Hearth, la referencia (Rah Man y su equipo)', tipo: 'Behance', url: 'https://www.behance.net/gallery/256342845/AI-Powered-Life-Management-SaaS-UX-UI-Dashboard' },
       ],
       galeria: [
         { img: 'assets/dia-03/version-1.webp', pie: 'La primera versión, solo con mis ideas: un diseño genérico' },
         { img: 'assets/dia-03/boceto.webp', pie: 'Mi boceto en la tablet: de baja fidelidad, pero con mi estructura' },
         { img: 'assets/dia-03/comparacion.webp', pie: 'Qué tomé de la referencia (el estilo) y qué es mío (la estructura y los colores)' },
         { img: 'assets/dia-03/resultado.webp', pie: 'El resultado, con mi paleta y un fondo propio (los datos de la empresa van con blur)' },
       ],
       prompts: [
         { titulo: 'El primer pedido (solo con mis ideas)', texto: 'Hazme mi plataforma de gestión para marketing. Que tenga un sidebar con opciones: proyectos, metas y métricas. Y que cuando entre, pueda ver mis prioridades.' },
         { titulo: 'El segundo pedido (boceto + referencia)', texto: 'Te paso mi boceto y una referencia de Behance. Quiero ese estilo clean y tranquilo, sin tanto color, pero respeta mi dibujo: la estructura es la mía. No la copies igual a la referencia.' },
       ] },
};

// Sticker de cada casilla (dibujos en crayón con la paleta de la marca).
const STK = { 1: 'perrito', 2: 'laptop', 3: 'casita', 4: 'bayas', 5: 'baston', 6: 'taza', 7: 'copo', 8: 'estrella',
  9: 'cupcake', 10: 'bola', 11: 'muerdago', 12: 'galleta', 13: 'media', 14: 'mono', 15: 'arbolito', 16: 'paneton',
  17: 'gorro', 18: 'arbolito', 19: 'taza', 20: 'regalo', 21: 'estrella', 22: 'galleta', 23: 'copo', 24: 'perrito' };

// La casita: [día, columna, fila, ancho, alto] en una grilla de 6×8 (el 24 va en el techo).
const PLANO = [
  [1,1,1,1,2],[2,2,1,1,1],[5,3,1,2,1],[7,5,1,1,1],[17,6,1,1,2],
  [6,2,2,1,2],[3,3,2,2,2],[8,5,2,1,1],
  [4,1,3,1,2],[9,5,3,2,2],
  [12,2,4,2,1],[10,4,4,1,2],
  [11,1,5,2,1],[13,3,5,1,2],[16,5,5,2,1],
  [14,1,6,2,1],[15,4,6,1,2],[18,5,6,2,1],
  [19,1,7,1,2],[21,2,7,2,1],[20,5,7,2,1],
  [22,2,8,2,1],[23,4,8,3,1],
];

// Hoy en Lima (o ?dia=N para probar cómo se ve otro día).
const HOY = (() => {
  const q = new URLSearchParams(location.search).get('dia');
  if (q) return +q;
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
  const mes = +f.find(p => p.type === 'month').value, dia = +f.find(p => p.type === 'day').value;
  return mes === 12 ? dia : mes < 12 ? 0 : 25;
})();
const estado = n => (n < HOY ? 'pasado' : n === HOY ? 'hoy' : 'cerrado');

const cursiva = t => t.replace(/\*(.+?)\*/g, '<i>$1</i>');

// Número de galleta con glaseado punteado.
function numero(n) {
  const w = String(n).length === 1 ? 46 : 84;
  return `<svg class="num" viewBox="-4 -2 ${w} 66" aria-hidden="true">
    <text x="0" y="54" class="galleta">${n}</text><text x="0" y="54" class="glaseado">${n}</text></svg>`;
}

function pintarCasa(grilla, extra = () => '') {
  grilla.innerHTML = PLANO.map(([n, c, f, w, h], i) => `
    <button class="dia ${estado(n)} ${w * h >= 4 ? 'grande' : ''}" data-n="${n}"
      style="grid-area:${f}/${c}/span ${h}/span ${w};--i:${i}" aria-label="Día ${n}">
      ${extra(n)}${numero(n)}<img class="stk" src="assets/${STK[n]}.webp" alt="">
    </button>`).join('');
}

// Carta del día
function abrirCarta(n) {
  const d = DIAS[n] || { titulo: 'Sorpresa', tipo: 'Buildmas', recursos: [] };
  const velo = document.querySelector('.velo');
  const video = d.video
    ? `<video src="${d.video}" poster="${d.poster || ''}" controls playsinline autoplay muted></video>`
    : `<div class="pronto"><img src="assets/perro-regalo.webp" alt="">el video sale <b>pronto</b></div>`;
  velo.innerHTML = `<article class="carta" role="dialog" aria-label="Día ${n}">
    <button class="cerrar" aria-label="Cerrar">×</button>
    <div class="video">${video}</div>
    <div class="cuerpo">
      <img class="stk-carta" src="assets/${STK[n]}.webp" alt="">
      <span class="etq">Día ${n} · ${d.tipo}</span>
      <h2>${cursiva(d.titulo)}</h2>
      <div class="redes">${Object.entries(d.redes || {}).map(([r, u]) => `<a href="${u}" target="_blank" rel="noopener">Ver en ${r}</a>`).join('')}</div>
      ${d.recursos.length ? `<ul class="recursos">${d.recursos.map(r => `<li><a href="${r.url}">${r.nombre}<span>${r.tipo} →</span></a></li>`).join('')}</ul>` : ''}
      ${d.galeria ? `<h3>Lo que usé</h3><div class="galeria">${d.galeria.map(g => `<figure><img src="${g.img}" alt="" loading="lazy" draggable="false" oncontextmenu="return false"><figcaption>${g.pie}</figcaption></figure>`).join('')}</div>` : ''}
      ${d.prompts ? `<h3>Los prompts</h3>${d.prompts.map(p => `<div class="prompt"><div class="prompt-cab"><b>${p.titulo}</b><button class="copiar">copiar</button></div><p>${p.texto}</p></div>`).join('')}` : ''}
    </div>
  </article>`;
  velo.classList.add('abierto');
  velo.onclick = e => {
    if (e.target === velo || e.target.closest('.cerrar')) return cerrarCarta();
    const c = e.target.closest('.copiar');
    if (c) navigator.clipboard.writeText(c.closest('.prompt').querySelector('p').textContent).then(() => { c.textContent = 'copiado'; setTimeout(() => c.textContent = 'copiar', 1400); });
  };
}
function cerrarCarta() { const v = document.querySelector('.velo'); v.classList.remove('abierto'); v.innerHTML = ''; }
addEventListener('keydown', e => e.key === 'Escape' && cerrarCarta());

const MESES_DIA = n => `${n} de diciembre`;
let tAviso;
function avisar(boton, n) {
  boton.classList.remove('tiembla'); void boton.offsetWidth; boton.classList.add('tiembla');
  const a = document.querySelector('.aviso');
  a.innerHTML = `paciencia: se abre el <b>${MESES_DIA(n)}</b>`;
  a.classList.add('ver'); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('ver'), 1800);
}

// Nieve de crayón: puntitos crema y rosa que caen lento.
function nieve({ cantidad = 70, colores = ['#FFFFFF', '#F2DCDB', '#FF9CC0'] } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = Object.assign(document.createElement('canvas'), { className: 'nieve' });
  document.body.append(c);
  const x = c.getContext('2d'); let W, H;
  const tam = () => { W = c.width = innerWidth * devicePixelRatio; H = c.height = innerHeight * devicePixelRatio; };
  tam(); addEventListener('resize', tam);
  const copos = Array.from({ length: cantidad }, () => ({ x: Math.random(), y: Math.random(), r: 1.5 + Math.random() * 3.5, v: .2 + Math.random() * .6, f: Math.random() * 6, col: colores[Math.random() * colores.length | 0] }));
  (function paso(t) {
    x.clearRect(0, 0, W, H);
    for (const p of copos) {
      p.y += p.v / innerHeight * 2; if (p.y > 1.02) { p.y = -.02; p.x = Math.random(); }
      const px = (p.x + Math.sin(t / 1600 + p.f) * .012) * W, py = p.y * H;
      x.globalAlpha = .75; x.fillStyle = p.col; x.beginPath();
      x.ellipse(px, py, p.r * devicePixelRatio, p.r * devicePixelRatio * .85, p.f, 0, 7); x.fill();
    }
    requestAnimationFrame(paso);
  })(0);
}

// Confeti en tiras (para abrir regalos).
function confeti(desdeX, desdeY, colores = ['#E8336D', '#6C0820', '#F2DCDB', '#FF9CC0', '#AABAAE', '#E2B45A']) {
  const c = Object.assign(document.createElement('canvas'), { className: 'nieve' });
  c.style.zIndex = 45; document.body.append(c);
  const x = c.getContext('2d'), d = devicePixelRatio;
  c.width = innerWidth * d; c.height = innerHeight * d;
  const ps = Array.from({ length: 90 }, () => ({ x: desdeX * d, y: desdeY * d, vx: (Math.random() - .5) * 14 * d, vy: (-Math.random() * 13 - 4) * d, r: Math.random() * 6, vr: (Math.random() - .5) * .4, w: (4 + Math.random() * 5) * d, h: (8 + Math.random() * 8) * d, col: colores[Math.random() * colores.length | 0] }));
  let vida = 0;
  (function paso() {
    x.clearRect(0, 0, c.width, c.height);
    for (const p of ps) { p.vy += .45 * d; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.col; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.cos(p.r * 2)); x.restore(); }
    if (++vida < 150) requestAnimationFrame(paso); else c.remove();
  })();
}

// Trae los últimos reels de Instagram para la sección «Lo último».
// Corre antes de cada build en GitHub Actions (y cada 6 h por el cron del deploy).
// Necesita IG_TOKEN (token de la página, solo lectura). Si algo falla, deja el JSON que ya estaba.
import { mkdir, writeFile, access } from 'node:fs/promises'

const TOKEN = process.env.IG_TOKEN
const IG_ID = process.env.IG_ID || '17841401320926077'
const CUANTOS = 4
const SALIDA = new URL('../src/marca/ig-ultimo.json', import.meta.url)
const IMGS = new URL('../public/img/ig/', import.meta.url)

/** Primera línea del texto del reel, sin emojis ni hashtags, en máximo ~70 letras. */
function titulo(caption = '') {
  let t = caption.split('\n')[0].replace(/\p{Extended_Pictographic}|️/gu, '').replace(/#\S+/g, '').replace(/\s+/g, ' ').trim()
  // Corta en la primera frase si es corta (el gancho), si no en ~70 letras.
  const fin = t.slice(20, 72).search(/[.?!…]/)
  if (fin >= 0) t = t.slice(0, 20 + fin + 1).replace(/\.$/, '')
  else if (t.length > 70) t = t.slice(0, t.lastIndexOf(' ', 68)).replace(/[,.;:…]+$/, '') + '…'
  return t
}

async function main() {
  if (!TOKEN) return console.warn('ig-ultimo: sin IG_TOKEN, se queda el JSON anterior')
  const q = new URLSearchParams({ fields: 'id,caption,media_product_type,permalink,thumbnail_url,timestamp', limit: '15', access_token: TOKEN })
  const r = await fetch(`https://graph.facebook.com/v27.0/${IG_ID}/media?${q}`)
  if (!r.ok) throw new Error(`API ${r.status}: ${(await r.text()).slice(0, 200)}`)
  const { data } = await r.json()
  const reels = data.filter((m) => m.media_product_type === 'REELS' && m.thumbnail_url).slice(0, CUANTOS)
  if (!reels.length) throw new Error('la API no devolvió reels')

  await mkdir(IMGS, { recursive: true })
  const salida = []
  for (const m of reels) {
    const codigo = m.permalink.match(/\/(?:reel|p)\/([^/]+)/)?.[1] ?? m.id
    const archivo = new URL(`${codigo}.jpg`, IMGS)
    // Las URLs de las portadas de Instagram vencen: se guardan en la web.
    try { await access(archivo) } catch {
      const img = await fetch(m.thumbnail_url)
      if (!img.ok) throw new Error(`portada ${codigo}: ${img.status}`)
      await writeFile(archivo, Buffer.from(await img.arrayBuffer()))
    }
    salida.push({ codigo, img: `/img/ig/${codigo}.jpg`, fecha: m.timestamp, titulo: titulo(m.caption) })
  }
  await writeFile(SALIDA, JSON.stringify(salida, null, 2) + '\n')
  console.log(`ig-ultimo: ${salida.length} reels → ${salida.map((s) => s.codigo).join(', ')}`)
}

main().catch((e) => console.warn(`ig-ultimo: no se actualizó (${e.message}); se queda el JSON anterior`))

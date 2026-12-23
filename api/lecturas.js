// Rincón de lectura: últimos artículos de las publicaciones elegidas, leídos de sus feeds RSS públicos de Substack.
// La consulta la hace este servidor (no el móvil) y Vercel guarda el resultado unas horas en caché.
const FIJA = 'claudiacuevas';                    // siempre arriba: su última entrada
const OTRAS = ['jardinmental', 'sternmiel'];     // debajo: la última de cada una, la más reciente primero

function decode(s) {
  return s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ').trim();
}
function tag(block, name) {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  if (!m) return '';
  const cdata = m[1].match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return decode(cdata ? cdata[1] : m[1]);
}
function cut(s, n) { return s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '') + '…'; }

// 1) Archivo de Substack: marca cada artículo como gratuito («everyone») o de pago («only_paid»).
//    Elegimos el último GRATUITO, para que nadie llegue a un muro de pago.
async function leerArchivo(pub, signal) {
  const r = await fetch(`https://${pub}.substack.com/api/v1/archive?sort=new&limit=12`, {
    signal, headers: { 'User-Agent': 'Respira/1.0 (+https://respirabien.app)', 'Accept': 'application/json' },
  });
  if (!r.ok) return null;
  const data = await r.json();
  const posts = Array.isArray(data) ? data : (data && data.posts) || [];
  const p = posts.find(x => x && x.audience === 'everyone' && x.canonical_url && !x.is_geoblocked);
  if (!p) return null;
  const by = (p.publishedBylines && p.publishedBylines[0]) || {};
  const pubName = (by.publicationUsers && by.publicationUsers[0] && by.publicationUsers[0].publication && by.publicationUsers[0].publication.name) || pub;
  return {
    pub, canal: pubName, titulo: cut(decode(p.title || ''), 120),
    extracto: cut(decode(p.subtitle || p.description || ''), 170),
    autor: by.name || pubName, link: p.canonical_url,
    fecha: p.post_date ? new Date(p.post_date).toISOString() : '',
  };
}

// 2) Plan B: feed RSS (el último artículo; si su texto termina en «Read more» suele ser de pago, lo saltamos)
async function leerFeed(pub, signal) {
  const r = await fetch(`https://${pub}.substack.com/feed`, {
    signal, headers: { 'User-Agent': 'Respira/1.0 (+https://respirabien.app)', 'Accept': 'application/rss+xml, application/xml' },
  });
  if (!r.ok) return null;
  const xml = await r.text();
  const canal = tag(xml.split(/<item[\s>]/i)[0], 'title');
  const items = xml.split(/<item[\s>]/i).slice(1, 10).map(b => b.split(/<\/item>/i)[0]);
  const libre = items.find(b => !/Read more\s*<\/a>\s*<\/p>\s*\]\]>/i.test(b)) || items[0];
  if (!libre) return null;
  const fecha = new Date(tag(libre, 'pubDate'));
  return {
    pub, canal: canal || pub, titulo: cut(tag(libre, 'title'), 120), extracto: cut(tag(libre, 'description'), 170),
    autor: tag(libre, 'dc:creator') || canal, link: tag(libre, 'link'), fecha: isNaN(fecha) ? '' : fecha.toISOString(),
  };
}

async function leer(pub) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 6000);
  try {
    let a = null;
    try { a = await leerArchivo(pub, ctrl.signal); } catch (e) {}
    if (!a) { try { a = await leerFeed(pub, ctrl.signal); } catch (e) {} }
    return a && a.titulo && /^https:\/\//.test(a.link) ? a : null;
  } finally {
    clearTimeout(t);
  }
}

export default async function handler(req, res) {
  const [fija, ...otras] = await Promise.all([leer(FIJA), ...OTRAS.map(leer)]);
  const lista = otras.filter(Boolean).sort((a, b) => b.fecha.localeCompare(a.fecha));
  // 6 h en caché; si los feeds fallan, se sirve la versión anterior hasta 2 días mientras se renueva
  res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=172800');
  res.status(fija || lista.length ? 200 : 502).json({ fija, otras: lista });
}

// Imagen de vista previa (1200x630) para cada píldora: /api/og?p=4-7-8b&to=María
// La usa la etiqueta og:image de /p/... para que WhatsApp muestre una tarjeta propia.
// Runtime Node (no Edge): Vercel incluye en la función exactamente los archivos que
// `vercel build` traza, y así se puede reproducir y probar fuera de Vercel.
import { ImageResponse } from '@vercel/og';
import { readFileSync } from 'node:fs';
import { parsePattern, isValidPattern, cleanName } from './_og/pattern.js';

// Rutas literales para que el trazado de archivos de Vercel incluya las fuentes
const caveat = readFileSync(new URL('./_og/caveat-700.woff', import.meta.url));
const manrope800 = readFileSync(new URL('./_og/manrope-800.woff', import.meta.url));
const manrope600 = readFileSync(new URL('./_og/manrope-600.woff', import.meta.url));

// Satori acepta objetos tipo React sin JSX
const h = (type, style, ...children) => {
  const c = children.flat();
  // Satori exige display:flex si children es un array, así que un único hijo va suelto
  return { type, props: { style, children: c.length === 0 ? undefined : c.length === 1 ? c[0] : c } };
};

// --- Diseño naif: cápsula dibujada a mano, papel crema, hojitas ---
const INK = '#4e342e';
const svgURI = svg => 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');

const CAPSULE = svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="440" height="300" viewBox="0 0 440 300">
 <g transform="rotate(-20 220 150)">
  <ellipse cx="226" cy="186" rx="190" ry="26" fill="${INK}" opacity=".12"/>
  <defs><clipPath id="k"><path d="M118 72 C60 74 36 112 38 150 C40 190 70 226 122 226 L318 228 C372 228 402 192 402 150 C402 108 372 74 316 72 Z"/></clipPath></defs>
  <g clip-path="url(#k)">
   <rect x="0" y="0" width="222" height="300" fill="#a5d6a7"/><rect x="220" y="0" width="240" height="300" fill="#ffcc80"/>
   <path d="M90 140 q30 -36 62 0 q-32 34 -62 0z" fill="#66bb6a" stroke="${INK}" stroke-width="3"/><path d="M121 140 l26 0" stroke="${INK}" stroke-width="2"/>
   <path d="M280 165 q30 -36 62 0 q-32 34 -62 0z" fill="#fb8c00" stroke="${INK}" stroke-width="3"/><path d="M311 165 l26 0" stroke="${INK}" stroke-width="2"/>
   <circle cx="170" cy="190" r="7" fill="#fff" opacity=".8"/><circle cx="350" cy="110" r="6" fill="#fff" opacity=".8"/>
   <path d="M80 100 Q130 84 180 92" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".75"/>
  </g>
  <path d="M118 72 C60 74 36 112 38 150 C40 190 70 226 122 226 L318 228 C372 228 402 192 402 150 C402 108 372 74 316 72 Z" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M222 74 C216 120 228 180 220 226" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
 </g></svg>`);

const DECO = svgURI(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
 <path d="M1040 40 q40 30 20 80 q-50 -10 -20 -80z" fill="#a5d6a7" stroke="${INK}" stroke-width="3"/>
 <path d="M1110 520 q50 10 50 60 q-50 0 -50 -60z" fill="#ffcc80" stroke="${INK}" stroke-width="3"/>
 <path d="M70 540 q30 -40 70 -10 q-40 35 -70 10z" fill="#90caf9" stroke="${INK}" stroke-width="3"/>
 <circle cx="980" cy="560" r="6" fill="#f4a43b"/><circle cx="140" cy="80" r="7" fill="#7cb342"/><circle cx="560" cy="60" r="5" fill="#4fa3c7"/>
</svg>`);

const CHIP_BG = { Inhala: '#c5e1a5', 'Mantén': '#ffe0b2', Exhala: '#bbdefb', 'Sostén': '#ffe0b2', Pausa: '#ffe0b2' };

function render(searchParams) {
  const p = searchParams.get('p') || '';
  const name = cleanName(searchParams.get('to'));
  const phases = isValidPattern(p) ? parsePattern(p) : [];

  const title = name ? `Para ${name}` : 'Una pausa para ti';
  // Caveat ≈ 0,42 em por carácter: el título cabe en una línea dentro de ~640 px
  const titleSize = Math.max(60, Math.min(124, Math.floor(640 / (title.length * 0.42))));
  const chipSize = phases.length > 3 ? 22 : 26;

  const chips = phases.map(ph => h('div', {
    display: 'flex', alignItems: 'baseline', padding: '6px 18px', borderRadius: 999, backgroundColor: CHIP_BG[ph.t] || '#ffe0b2',
    border: `4px solid ${INK}`, boxShadow: `4px 5px 0 ${INK}`, color: INK,
    fontFamily: 'Manrope', fontWeight: 800, fontSize: chipSize, marginRight: 12, marginBottom: 12,
  }, `${ph.t} ${ph.b}`, ph.mouth ? h('span', { fontWeight: 600, fontSize: 20, marginLeft: 8 }, 'boca') : []));

  const tree = h('div', {
      width: '100%', height: '100%', display: 'flex', alignItems: 'center', padding: '0 70px 0 60px', position: 'relative',
      backgroundColor: '#fdf3e1',
      backgroundImage: 'radial-gradient(circle at 20% 30%, #fffaf0 0%, #fdf3e1 55%, #f8e9cf 100%)',
    },
    h('img', { position: 'absolute', left: 0, top: 0, width: 1200, height: 630 }),
    h('img', { width: 380, height: 259, flexShrink: 0 }),
    h('div', { display: 'flex', flexDirection: 'column', marginLeft: 40, flex: 1 },
      h('div', { fontFamily: 'Caveat', fontWeight: 700, fontSize: 40, color: '#b5651d', marginBottom: -6 }, 'píldora de respiración'),
      h('div', { fontFamily: 'Caveat', fontWeight: 700, fontSize: titleSize, color: INK, lineHeight: 1, marginBottom: 24, whiteSpace: 'nowrap' }, title),
      h('div', { display: 'flex', flexWrap: 'wrap' }, chips),
      h('div', { fontFamily: 'Caveat', fontWeight: 700, fontSize: 40, color: '#8d6e63', marginTop: 14 }, 'toca para abrirla y respirar ~'),
    ),
  );
  // los <img> necesitan src en props (no en style)
  tree.props.children[0].props.src = DECO;
  tree.props.children[1].props.src = CAPSULE;

  return new ImageResponse(tree, {
    width: 1200, height: 630,
    fonts: [
      { name: 'Caveat', data: caveat, weight: 700, style: 'normal' },
      { name: 'Manrope', data: manrope800, weight: 800, style: 'normal' },
      { name: 'Manrope', data: manrope600, weight: 600, style: 'normal' },
    ],
  });
}

export default async function handler(req, res) {
  try {
    const { searchParams } = new URL(req.url, 'http://localhost');
    // Se genera el PNG completo antes de responder: si algo falla, sale un 500 con el error
    // en los logs (y no una página en blanco como con la respuesta en streaming)
    const png = Buffer.from(await render(searchParams).arrayBuffer());
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800, immutable');
    res.status(200).send(png);
  } catch (err) {
    console.error('[og] error generando la imagen:', err);
    res.status(500).send('Error generando la imagen');
  }
}

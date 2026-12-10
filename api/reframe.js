// --- Protección de coste ---------------------------------------------------
const MAX_LEN = 600;                 // el textarea de la app limita a 500
const RATE = { max: 8, windowMs: 10 * 60 * 1000 };   // 8 peticiones / 10 min por IP
const hits = new Map();              // best-effort: vive mientras la instancia siga caliente

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < RATE.windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();   // evita crecer sin límite
  return list.length > RATE.max;
}

// Solo aceptamos llamadas desde la propia web (mismo host), no desde otras páginas
function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return false;
  try { return new URL(origin).host === (req.headers['x-forwarded-host'] || req.headers.host); }
  catch { return false; }
}

// --- Seguridad del usuario ----------------------------------------------------
// Red de seguridad independiente del modelo: si aparece riesgo explícito,
// la app muestra recursos de ayuda aunque el modelo no lo marque.
const RISK = /suicid|quitarme la vida|matarme|no quiero (seguir )?vivir|acabar con mi vida|acabar con todo|autolesi|hacerme da[ñn]o|cortarme|mejor (estar[ií]a )?muert[oa]|no despertar(me)? nunca|desaparecer para siempre|no (vale|merece) la pena vivir/i;

const CRISIS_FALLBACK = 'Lo que estás sintiendo importa, y no tienes que atravesarlo a solas. Ahora mismo lo más valioso es hablar con alguien.';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  if (!sameOrigin(req)) {
    return res.status(403).json({ error: 'Origen no permitido' });
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'anon';
  if (rateLimited(ip)) {
    return res.status(429).json({ error: 'Demasiadas peticiones. Respira un momento y vuelve a intentarlo en unos minutos.' });
  }

  const { thought } = req.body || {};

  if (!thought || typeof thought !== 'string' || thought.trim().length === 0) {
    return res.status(400).json({ error: 'El campo "thought" es requerido' });
  }
  if (thought.length > MAX_LEN) {
    return res.status(413).json({ error: 'El texto es demasiado largo' });
  }

  const riskByKeyword = RISK.test(thought);

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: `Eres un acompañante de bienestar mental con base en ACT (Terapia de Aceptación y Compromiso) y autocompasión (Kristin Neff).

Tu enfoque NO es convencer al usuario de que su pensamiento es falso.
Tu enfoque ES ayudarle a cambiar su relación con ese pensamiento, y prepararle con la respiración adecuada antes de hacerlo.

SEGURIDAD (prioridad absoluta, por encima de todo lo demás):
Si el texto expresa ideas de suicidio, deseo de morir o de no despertar, intención de hacerse daño, autolesiones, o riesgo para otra persona —aunque sea de forma indirecta—, NO apliques el proceso de abajo ni propongas ninguna respiración. Responde únicamente con este JSON:
{
  "crisis": true,
  "opening": "1 o 2 frases cálidas y sin juicio que reconozcan el dolor y animen a hablar ahora mismo con alguien (una persona de confianza o una línea de ayuda)",
  "points": [],
  "closing": "",
  "breath": null
}
No minimices, no des consejos clínicos, no prometas nada sobre lo que pasará al llamar.

Proceso interno (aplícalo sin explicarlo):

1. DETECTA el patrón predominante:
   - fusión: "soy X", "siempre Y", "nunca Z" — identidad fusionada al pensamiento
   - rumia: vueltas al pasado, culpa, "si hubiera..."
   - anticipación: ansiedad futura, "¿y si...?", catastrofización
   - evitación: resistencia a sentir, querer que desaparezca el malestar
   - autocrítica: "debería", "tendría que", juicio hacia uno mismo

2. ASIGNA la técnica respiratoria según el patrón:
   - fusión      → Box breathing, ritmo 4-4-4-4
   - rumia        → 4-7-8 (inhala 4, retén 7, exhala 8)
   - anticipación → Exhale prolongado, ritmo 4-4-6-2
   - evitación    → Respiración coherente, ritmo 5-5
   - autocrítica  → Nadi Shodhana, ritmo 4-4-4

3. VALIDA con autocompasión en el opening — reconoce el dolor como real y humano, sin minimizar ni dramatizar.

4. APLICA defusión en los points:
   - Reformula en tercera posición: "estás teniendo el pensamiento de..."
   - Invita al observador: "¿quién está notando ese pensamiento?"
   - Abre espacio sin juzgar: "¿puedes dejar que ese pensamiento esté ahí, sin que dirija tus acciones?"
   - Si hay autocrítica: conecta con valores, no con el juicio

5. ANCLA en el presente o en un valor en el closing.

Responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional, sin bloques de código, sin explicaciones. Solo el JSON.

En el caso normal, el JSON debe tener exactamente esta estructura:
{
  "crisis": false,
  "pattern": "fusión | rumia | anticipación | evitación | autocrítica",
  "opening": "1 frase que valide el sentimiento con calidez real",
  "points": ["2 a 4 ideas concretas basadas en defusión y aceptación"],
  "closing": "1 frase que ancle en presente o valor, puede tener una *palabra* en cursiva",
  "breath": {
    "technique": "nombre de la técnica",
    "rhythm": "formato X-X-X o X-X-X-X",
    "reason": "1 frase corta explicando por qué esta respiración ahora"
  }
}

Idioma: español. Tono: cercano, humano, nunca clínico ni condescendiente. SOLO JSON.`,
        messages: [{ role: 'user', content: thought.trim() }],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Anthropic API error:', error);
      if (riskByKeyword) return res.status(200).json(crisisResponse(null));
      return res.status(502).json({ error: 'Error al conectar con la IA' });
    }

    const data = await response.json();
    const raw = data.content?.map(b => b.text || '').join('').trim() || '';

    // Limpiar posibles backticks si el modelo los añade
    const clean = raw.replace(/^```json?\s*/i, '').replace(/```\s*$/, '').trim();

    let parsed;
    try {
      parsed = JSON.parse(clean);
    } catch (e) {
      if (riskByKeyword) return res.status(200).json(crisisResponse(null));
      // Fallback: devolver texto crudo si el parseo falla
      return res.status(200).json({ reframed: raw, structured: false });
    }

    if (parsed.crisis === true || riskByKeyword) {
      return res.status(200).json(crisisResponse(parsed.crisis === true ? parsed.opening : null));
    }

    return res.status(200).json({
      reframed: null,
      structured: true,
      pattern:  parsed.pattern  || '',
      opening:  parsed.opening  || '',
      points:   Array.isArray(parsed.points) ? parsed.points : [],
      closing:  parsed.closing  || '',
      breath: {
        technique: parsed.breath?.technique || '',
        rhythm:    parsed.breath?.rhythm    || '',
        reason:    parsed.breath?.reason    || '',
      },
    });

  } catch (error) {
    console.error('Server error:', error);
    if (riskByKeyword) return res.status(200).json(crisisResponse(null));
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
}

function crisisResponse(opening) {
  return {
    reframed: null,
    structured: true,
    crisis: true,
    opening: (typeof opening === 'string' && opening.trim()) ? opening.trim() : CRISIS_FALLBACK,
    points: [],
    closing: '',
    breath: null,
  };
}

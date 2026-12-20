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

// Respiración según el patrón: SIEMPRE un ejercicio real de la app, con su nombre de la app
const BREATHS = {
  'fusión':       { key: 'box',     technique: 'Cuadrada · Enfoque', rhythm: '4-4-4-4' },
  'rumia':        { key: '4-7-8b',  technique: 'Pausa relajante',    rhythm: '4-7-8' },
  'anticipación': { key: '4-4-6-2', technique: 'Relax profundo',     rhythm: '4-4-6-2' },
  'evitación':    { key: '5-5',     technique: 'Coherencia',         rhythm: '5-5' },
  'autocrítica':  { key: 'nadi',    technique: 'Nadi Shodhana',      rhythm: '4-2-4' },
};

// Frases de acompañamiento (de la colección de Respira): la IA ELIGE una, no la inventa
const FRASES = ["Los pensamientos pasan como nubes. El cielo se queda.", "El bambú se mueve con el viento. Por eso sigue en pie.", "Cada exhalación es una ola que se retira. Deja que se vaya.", "El río no empuja al río. Fluye.", "Entre una respiración y otra, un silencio. Habítalo.", "La raíz crece en lo oscuro. Confía en lo que no ves.", "Lo que sueltas deja espacio. Lo que llega, también.", "El agua rodea la piedra. No discute con ella.", "Si llega un pensamiento, salúdalo. Y déjalo pasar.", "Exhala lo que pesa. Inhala lo que cabe.", "El junco se inclina y vuelve. Flexible es fuerte.", "La niebla se levanta sola. Cuando es la hora.", "Tu mente es el cielo. Lo demás, tiempo que cambia.", "La tormenta pasa. La montaña sigue.", "Si te distraes, vuelve. Volver también es practicar.", "El barro se asienta si nadie lo remueve. Quietud.", "Hay calma debajo del ruido. Siempre estuvo ahí.", "El eco se apaga solo. Deja que se apague.", "Respira hacia lo que duele. Con cariño.", "El pensamiento es una hoja en el arroyo. Mírala alejarse.", "La flor no compite con la de al lado. Florece.", "El cielo no se agarra a ninguna nube. Ni a la más bonita.", "Lo que resistes, pesa. Lo que aceptas, fluye.", "La oscuridad prepara el amanecer. No tengas prisa.", "El viento mueve la superficie. El fondo sigue quieto.", "Las olas borran las huellas. Mañana, arena nueva.", "No eres tus pensamientos. Eres quien los mira pasar.", "El arroyo canta porque hay piedras. Las piedras también suman.", "El agua turbia se aclara sola. Dale tiempo.", "No tienes que hacerlo bien. Solo hacerlo.", "Lo urgente puede esperar unos minutos. Respira primero.", "Antes de pensar, respira. Después, ya veremos.", "Nada que arreglar ahora. Solo estar.", "Hoy has parado. Eso ya es mucho.", "Lo que soltaste no hace falta recogerlo. Déjalo ahí.", "Lo que necesitas ya está aquí. Siempre lo estuvo."];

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
   - fusión      → Cuadrada · Enfoque, ritmo 4-4-4-4
   - rumia        → Pausa relajante, 4-7-8 (inhala 4, retén 7, exhala 8 por la boca)
   - anticipación → Relax profundo, ritmo 4-4-6-2 (exhalación larga)
   - evitación    → Coherencia, ritmo 5-5
   - autocrítica  → Nadi Shodhana, respiración alterna 4-2-4

3. VALIDA con autocompasión en el opening — reconoce el dolor como real y humano, sin minimizar ni dramatizar.

4. APLICA defusión en los points:
   - Reformula en tercera posición: "estás teniendo el pensamiento de..."
   - Invita al observador: "¿quién está notando ese pensamiento?"
   - Abre espacio sin juzgar: "¿puedes dejar que ese pensamiento esté ahí, sin que dirija tus acciones?"
   - Si hay autocrítica: conecta con valores, no con el juicio

5. ANCLA en el presente o en un valor en el closing.

6. ELIGE la frase que mejor acompañe esta reflexión durante la respiración (devuelve solo su número):
0. Los pensamientos pasan como nubes. El cielo se queda.
1. El bambú se mueve con el viento. Por eso sigue en pie.
2. Cada exhalación es una ola que se retira. Deja que se vaya.
3. El río no empuja al río. Fluye.
4. Entre una respiración y otra, un silencio. Habítalo.
5. La raíz crece en lo oscuro. Confía en lo que no ves.
6. Lo que sueltas deja espacio. Lo que llega, también.
7. El agua rodea la piedra. No discute con ella.
8. Si llega un pensamiento, salúdalo. Y déjalo pasar.
9. Exhala lo que pesa. Inhala lo que cabe.
10. El junco se inclina y vuelve. Flexible es fuerte.
11. La niebla se levanta sola. Cuando es la hora.
12. Tu mente es el cielo. Lo demás, tiempo que cambia.
13. La tormenta pasa. La montaña sigue.
14. Si te distraes, vuelve. Volver también es practicar.
15. El barro se asienta si nadie lo remueve. Quietud.
16. Hay calma debajo del ruido. Siempre estuvo ahí.
17. El eco se apaga solo. Deja que se apague.
18. Respira hacia lo que duele. Con cariño.
19. El pensamiento es una hoja en el arroyo. Mírala alejarse.
20. La flor no compite con la de al lado. Florece.
21. El cielo no se agarra a ninguna nube. Ni a la más bonita.
22. Lo que resistes, pesa. Lo que aceptas, fluye.
23. La oscuridad prepara el amanecer. No tengas prisa.
24. El viento mueve la superficie. El fondo sigue quieto.
25. Las olas borran las huellas. Mañana, arena nueva.
26. No eres tus pensamientos. Eres quien los mira pasar.
27. El arroyo canta porque hay piedras. Las piedras también suman.
28. El agua turbia se aclara sola. Dale tiempo.
29. No tienes que hacerlo bien. Solo hacerlo.
30. Lo urgente puede esperar unos minutos. Respira primero.
31. Antes de pensar, respira. Después, ya veremos.
32. Nada que arreglar ahora. Solo estar.
33. Hoy has parado. Eso ya es mucho.
34. Lo que soltaste no hace falta recogerlo. Déjalo ahí.
35. Lo que necesitas ya está aquí. Siempre lo estuvo.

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
  },
  "frase": número de la frase elegida en el paso 6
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
        ...(BREATHS[parsed.pattern] || BREATHS['fusión']),   // ejercicio real de la app (no lo que escriba el modelo)
        reason: parsed.breath?.reason || '',
      },
      frase: FRASES[Number.isInteger(parsed.frase) && parsed.frase >= 0 && parsed.frase < FRASES.length
               ? parsed.frase : Math.floor(Math.random() * FRASES.length)],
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

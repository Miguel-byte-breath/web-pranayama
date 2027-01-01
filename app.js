    // --- VARIABLES Y CONFIGURACIÓN ---
    // Paleta naif cálida: salvia (inhala), albaricoque (mantén), cielo (exhala), gris cálido (pausa vacía)
    const C_INHALE = '#5e9e62';
    const C_HOLD = '#e39a3b';
    const C_EXHALE = '#4f8fcf';
    const C_PAUSE = '#a8998c';

    // --- AUDIO AMBIENTAL ---
    const ambientAudio = new Audio('ambient.mp3');
    ambientAudio.loop = true;
    ambientAudio.volume = 0.5;

    let patterns = {
        '4-4-6-2': [
            {t:'INHALA', b:4, y:'rise', c:C_INHALE, m:'nose'},
            {t:'MANTÉN', b:4, y:'holdhigh', c:C_HOLD, m:'nose'},
            {t:'EXHALA', b:6, y:'fall', c:C_EXHALE, m:'nose'},
            {t:'SOSTÉN', b:2, y:'holdlow', c:C_PAUSE, m:'nose'}
        ],
        '4-7-8b': [
            {t:'INHALA', b:4, y:'rise', c:C_INHALE, m:'nose'},
            {t:'MANTÉN', b:7, y:'holdhigh', c:C_HOLD, m:'nose'},
            {t:'EXHALA', b:8, y:'fall', c:C_EXHALE, m:'mouth'}
        ],
        'box': [
            {t:'INHALA', b:4, y:'rise', c:C_INHALE, m:'nose'},
            {t:'MANTÉN', b:4, y:'holdhigh', c:C_HOLD, m:'nose'},
            {t:'EXHALA', b:4, y:'fall', c:C_EXHALE, m:'nose'},
            {t:'SOSTÉN', b:4, y:'holdlow', c:C_PAUSE, m:'nose'}
        ],
        '5-5': [
            {t:'INHALA', b:5, y:'rise', c:C_INHALE, m:'nose'},
            {t:'EXHALA', b:5, y:'fall', c:C_EXHALE, m:'nose'}
        ],
        // Especial invierno (días de catarro): suaves, sin retenciones
        'suave': [
            {t:'INHALA', b:3, y:'rise', c:C_INHALE, m:'nose'},
            {t:'EXHALA', b:5, y:'fall', c:C_EXHALE, m:'mouth'}
        ],
        'abeja': [
            {t:'INHALA', b:4, y:'rise', c:C_INHALE, m:'nose'},
            {t:'ZUMBA mmm', b:6, y:'fall', c:C_EXHALE, m:'nose'}
        ],
        'tos': [
            {t:'INHALA', b:2, y:'rise', c:C_INHALE, m:'nose'},
            {t:'EXHALA', b:4, y:'fall', c:C_EXHALE, m:'mouth'}
        ],
        'nadi': [
            {t:'INHALA', b:4, y:'rise',     c:C_INHALE, m:'nose', nostril:'left'},
            {t:'MANTÉN', b:2, y:'holdhigh', c:C_HOLD,   m:'nose', nostril:'both'},
            {t:'EXHALA', b:4, y:'fall',     c:C_EXHALE, m:'nose', nostril:'right'},
            {t:'INHALA', b:4, y:'rise',     c:C_INHALE, m:'nose', nostril:'right'},
            {t:'MANTÉN', b:2, y:'holdhigh', c:C_HOLD,   m:'nose', nostril:'both'},
            {t:'EXHALA', b:4, y:'fall',     c:C_EXHALE, m:'nose', nostril:'left'}
        ]
    };

    // --- FRASES ZEN ---
    // Frases escritas a mano (estilo zen, naturaleza, dos golpes: imagen + cierre breve).
    // inicio: llegar al cuerpo · medio: imágenes · final: cerrar sin prisa. Sin repetir hasta agotar cada grupo.
    const FRASES = {
        inicio: ["El aire entra fresco por la nariz. Ya estás aquí.", "La montaña no corre para llegar. Tú tampoco.", "Deja el día en la puerta. Aquí solo respiras.", "El agua turbia se aclara sola. Dale tiempo.", "Siente el peso del cuerpo. La tierra te sostiene.", "Una semilla no se esfuerza por crecer. Solo está.", "Afloja los hombros. Nadie te mira.", "El primer aliento abre la puerta. Entra despacio.", "Suelta la mandíbula. El silencio hace el resto.", "Llegas como llega la marea. Sin prisa.", "Nota dónde toca el aire. Empieza ahí.", "El pájaro se posa antes de cantar. Pósate.", "No hay nada que conseguir. Solo respirar.", "Cierra los ojos si quieres. La luz espera.", "El cuerpo sabe respirar. Déjale hacer.", "Como la lluvia sobre la tierra seca. Poco a poco.", "Este es tu rincón. Quédate un rato.", "El ruido de fuera sigue fuera. Tú, aquí.", "Escucha el aire entrar. Es tu propio viento.", "Las manos descansan. La mente las imita.", "Empieza donde estás. No hace falta más.", "El estanque recibe la primera gota. Ondas suaves.", "Ablanda la frente. Ahí también se respira.", "Un paso, un aliento. El camino ya empezó.", "La vela se enciende sin ruido. Así empiezas tú.", "Apoya los pies en el suelo. Raíces.", "El viento entra por la ventana abierta. Ábrela.", "No tienes que hacerlo bien. Solo hacerlo.", "Lo urgente puede esperar unos minutos. Respira primero.", "El sol sale sin pedir permiso. Tú también puedes llegar.", "Nota el pecho subir. Nota cómo baja.", "La barca deja de remar. El río la lleva.", "Una respiración cada vez. Ni una más.", "Aquí no se corre. Aquí se llega.", "Deja que el cuerpo pese. El suelo aguanta.", "La hoja se posa en el agua. Sin hundirse.", "Trae la atención a la nariz. Estás en casa.", "Antes de pensar, respira. Después, ya veremos.", "Abre espacio entre las costillas. Que entre el aire.", "El día puede esperar fuera. Esto es tuyo."],
        medio: ["Cada exhalación es una ola que se retira. Deja que se vaya.", "El bambú se mueve con el viento. Por eso sigue en pie.", "Los pensamientos pasan como nubes. El cielo se queda.", "El río no empuja al río. Fluye.", "Entre una respiración y otra, un silencio. Habítalo.", "La raíz crece en lo oscuro. Confía en lo que no ves.", "El mar también respira. Ola que va, ola que viene.", "Lo que sueltas deja espacio. Lo que llega, también.", "El agua rodea la piedra. No discute con ella.", "La luna no se apura en llenarse. Tiene su tiempo.", "Si llega un pensamiento, salúdalo. Y déjalo pasar.", "La rama cede bajo la nieve. Y la nieve cae.", "El valle recibe toda la lluvia. Sin elegir.", "Exhala lo que pesa. Inhala lo que cabe.", "La ola no lucha contra el mar. Es el mar.", "El junco se inclina y vuelve. Flexible es fuerte.", "Nada de esto hay que entenderlo. Basta con sentirlo.", "La niebla se levanta sola. Cuando es la hora.", "Respira como respira el bosque. Despacio y hondo.", "El viento no se queda en las ramas. Pasa.", "Tu mente es el cielo. Lo demás, tiempo que cambia.", "La gota cava la piedra. Sin fuerza, con constancia.", "El silencio no está vacío. Está lleno de espacio.", "Cada aliento es nuevo. Nunca lo habías respirado.", "La tormenta pasa. La montaña sigue.", "Suelta un poco más al exhalar. Un poco más.", "El árbol no persigue al sol. Lo espera.", "Si te distraes, vuelve. Volver también es practicar.", "El barro se asienta si nadie lo remueve. Quietud.", "La marea sube sin esfuerzo. Y baja igual.", "No empujes el aire. Deja que llegue.", "Las hojas caen cuando están listas. No antes.", "El río sabe ir al mar. No necesita mapa.", "Hay calma debajo del ruido. Siempre estuvo ahí.", "La semilla duerme bajo la nieve. Y aun así crece.", "El eco se apaga solo. Deja que se apague.", "Respira hacia lo que duele. Con cariño.", "El agua toma la forma del vaso. Y sigue siendo agua.", "El pensamiento es una hoja en el arroyo. Mírala alejarse.", "La campana suena y el sonido se va. Así todo.", "Que el aire haga el trabajo. Tú solo mira.", "El cuenco vacío es el que sirve. Vacíate un poco.", "La flor no compite con la de al lado. Florece.", "Inhala como quien huele una flor. Exhala como quien sopla una vela.", "El cielo no se agarra a ninguna nube. Ni a la más bonita.", "Lo que resistes, pesa. Lo que aceptas, fluye.", "El sendero se hace andando. El aliento, respirando.", "La rueda gira y el centro está quieto. Sé el centro.", "Hasta la roca respira con el musgo. Todo está vivo.", "La oscuridad prepara el amanecer. No tengas prisa.", "Un aliento largo vale más que mil prisas. Alárgalo.", "El lago refleja la luna cuando se calma. Calma.", "El viento mueve la superficie. El fondo sigue quieto.", "Escucha el final de la exhalación. Ahí vive la paz.", "La corriente lleva lo que no se agarra. Suelta.", "Las olas borran las huellas. Mañana, arena nueva.", "No eres tus pensamientos. Eres quien los mira pasar.", "El arroyo canta porque hay piedras. Las piedras también suman.", "Quieto como la garza. Atento como el agua.", "Respira sin buscar nada. Lo encontrarás igual."],
        final: ["Quédate un momento más. No hay prisa por volver.", "El agua ya está quieta. Mírate en ella.", "Has vuelto al centro. Sabes el camino.", "Nada que arreglar ahora. Solo estar.", "La flor no se despide del sol. Lo lleva dentro.", "Llévate esta calma. Cabe en un aliento.", "El río sigue, y tú con él. Con menos peso.", "Esta calma es tuya. Vuelve cuando quieras.", "Abre los ojos despacio. El mundo te espera tranquilo.", "Lo que soltaste no hace falta recogerlo. Déjalo ahí.", "Un aliento basta para volver aquí. Recuérdalo.", "La tarde cae suave. Así terminas tú.", "Has regado tu raíz. Ahora, a crecer.", "El lago guarda la luna. Tú guardas este momento.", "Mueve un poco los dedos. Vuelve con cuidado.", "La ola llega a la orilla. Descansa.", "Hoy has parado. Eso ya es mucho.", "El silencio se queda contigo. Un rato más.", "Vuelves con menos peso del que traías. Nótalo.", "El camino de vuelta también se respira. Sin prisa.", "La montaña sigue ahí. Y tú también.", "Gracias por darte este rato. Te lo merecías.", "Guarda este ritmo en el pecho. Te acompaña.", "La campana deja de sonar. El silencio sigue.", "Cierra como se cierra una flor al anochecer. Suave.", "Ya no hay que hacer nada más. Solo seguir.", "El aire te ha cuidado. Cuídate tú ahora.", "Lo que necesitas ya está aquí. Siempre lo estuvo.", "Vuelve al día con esta calma. Que se note.", "Respira una vez más. Por el gusto de hacerlo."]
    };
    const pSubjects = ['El río antiguo', 'La brisa suave', 'El bambú flexible', 'La montaña quieta', 'Tu mente clara', 'El momento presente', 'La hoja seca', 'El agua profunda', 'Este aliento', 'La nube blanca', 'El vacío fértil', 'La raíz fuerte', 'El amor inmenso', 'La belleza oculta', 'Tu corazón sabio', 'La flor del alma', 'La luz interior'];
    const pActions = ['fluye sin esfuerzo', 'no opone resistencia', 'se dobla sin romperse', 'observa en silencio', 'refleja el cielo', 'encuentra su camino', 'suelta el control', 'descansa en paz', 'existe sin más', 'acepta el cambio', 'danza con el viento', 'crece despacio', 'abraza lo que es', 'florece sin prisa', 'sana las heridas', 'irradia calidez', 'ama sin apego', 've la verdad'];
    const pConclusions = ['Sé como el agua.', 'Todo es perfecto.', 'Paz infinita.', 'Vuelve al centro.', 'Nada que hacer.', 'Mente serena.', 'Simple y puro.', 'Aquí y ahora.', 'Conecta contigo.', 'Fluye con todo.', 'Amor es todo.', 'Belleza pura.', 'Eres el amor.', 'Suelta y confía.', 'Eres suficiente.', 'Luz radiante.'];
    const masterQuotes = ['El vacío es forma, la forma es vacío.', 'Si te doblas como el junco, el viento no te romperá.', 'El viaje de mil millas comienza con un aliento.', 'Conoce lo blanco, pero conserva lo negro.', 'Sé el valle del universo, recíbelo todo.', 'Poco a poco, el barro se asienta y el agua se aclara.', 'Haz nada, y nada quedará sin hacer.', 'El amor no reclama posesión, sino que da libertad.', 'La belleza no está en el rostro, sino en la luz del corazón.', 'Aceptar es el verdadero acto de transformación.'];

    // Saca una frase del grupo sin repetir hasta agotarlo (se recuerda entre sesiones)
    function pickFrase(g) {
        const list = FRASES[g]; const key = 'respira_frases_' + g;
        let bag = null;
        try { bag = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
        if (!Array.isArray(bag) || !bag.length || bag.some(i => i >= list.length)) {
            bag = list.map((_, i) => i);
            for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
        }
        const idx = bag.pop();
        try { localStorage.setItem(key, JSON.stringify(bag)); } catch (e) {}
        return list[idx];
    }

    // Elige la frase según el momento de la sesión
    function getWuWeiQuote() {
        const c = state.cyc || 0, t = state.cycleTarget;
        if (state.mantra && c > 0 && c % 3 === 0) return state.mantra;   // la frase de Transforma vuelve cada 3 ciclos
        let g;
        if (t !== Infinity && t - c <= 1) g = 'final';             // último ciclo del objetivo
        else if (c < 2) g = 'inicio';                               // los primeros ciclos: llegar
        else if (c >= 8 && Math.random() < 0.2) g = 'final';        // sesiones largas: algún cierre suave
        else g = 'medio';
        if (g === 'medio' && typeof esNavidad === 'function' && esNavidad() && Math.random() < 0.25)
            return FRASES_NAVIDAD[Math.floor(Math.random() * FRASES_NAVIDAD.length)];   // en Navidad, alguna de las nuestras
        if (g === 'medio') {
            const r = Math.random();
            if (r < 0.15) return masterQuotes[Math.floor(Math.random() * masterQuotes.length)];   // citas clásicas
            if (r < 0.45) {                                                                     // las de siempre (sujeto + acción + cierre)
                const rnd = a => a[Math.floor(Math.random() * a.length)];
                return `${rnd(pSubjects)} ${rnd(pActions)}. ${rnd(pConclusions)}`;
            }
        }
        return pickFrase(g);
    }

    // STATE V1.3.0 Quotes ENABLED by default
    let state = {pk:null, data:[], dur:0, tempo:1.0, run:false, paused:false, startAudioTime:0, cyc:0, met:false, quotesEnabled: true, music: false, cycleTarget: Infinity, goalReached: false};

    let audioCtx = null;
    let nextNoteTime = 0.0;
    let currentBeatIndex = 0;
    let scheduleTimerID = null;
    const lookahead = 25.0;
    const scheduleAheadTime = 0.1;

    // --- DOM REFERENCES ---
    const els = {
        menu: document.getElementById('selectionMenu'),
        sph: document.getElementById('sphere'),
        ph: document.getElementById('phaseText'),
        cnt: document.getElementById('counterText'),
        qt: document.getElementById('phraseContent'),
        cvs: document.getElementById('breathGraph'),
        ctx: document.getElementById('breathGraph').getContext('2d'),
        cyc: document.getElementById('cycleBadge'),
        pat: document.getElementById('patternDisplay'),
        load: document.getElementById('loadingOverlay'),
        shareModal: document.getElementById('shareModal'),
        shareText: document.getElementById('shareText'),
        customOverlay: document.getElementById('customOverlay'),
        customInput: document.getElementById('customPatternInput'),
        shareConfigOverlay: document.getElementById('shareConfigOverlay'),
        pillPatternInput: document.getElementById('pillPatternInput'),
        pillNameInput: document.getElementById('pillNameInput'),
        btnWa: document.getElementById('btnWa'),
        pillMessageInput: document.getElementById('pillMessageInput'),
        modeIcon: document.getElementById('modeIcon')
    };

    function formatPatternInput(input) {
        let raw = input.value.replace(/[^0-9bBg]/g, '').toLowerCase();
        let formatted = '';
        for(let i=0; i < raw.length; i++) {
            const char = raw[i];
            const isDigit = /[0-9]/.test(char);
            if(isDigit) {
                if(formatted.length > 0) formatted += '-';
                formatted += char;
            } else {
                if(formatted.length > 0 && formatted.slice(-1) !== 'b') formatted += char;
            }
        }
        input.value = formatted;
    }

    if(els.customInput) {
        els.customInput.addEventListener('input', e => formatPatternInput(e.target));
    }

    if(els.pillPatternInput) {
        els.pillPatternInput.addEventListener('input', e => formatPatternInput(e.target));
        els.pillPatternInput.addEventListener('input', () => scheduleCoverWarm());
        if (els.pillNameInput) els.pillNameInput.addEventListener('input', () => scheduleCoverWarm());
    }

    window.toggleTooltip = function(el) {
        const tip = el.querySelector('.info-tooltip');
        if(tip) tip.classList.toggle('visible');
    };

    let deferredPrompt;
    const installBtn = document.getElementById('installBtn');

    // ¿Está ya la app de Google Play en este móvil? (Chrome Android, vía related_applications del manifest).
    // Si lo está, no ofrecemos instalar la versión del navegador: evita tener dos «Respira».
    let playAppInstalled = false;
    (async () => {
        try {
            if (!navigator.getInstalledRelatedApps) return;
            const apps = await navigator.getInstalledRelatedApps();
            playAppInstalled = apps.some(a => a.platform === 'play');
            if (playAppInstalled) {
                installBtn.style.display = 'none';
                const pe = document.getElementById('pillEndInstall');
                if (pe) pe.style.display = 'none';
            }
        } catch (e) {}
    })();

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (!playAppInstalled) installBtn.style.display = 'flex';
    });

    // Cuando el sistema confirma la instalación, guardamos el flag
    window.addEventListener('appinstalled', () => {
        localStorage.setItem('respira_installed', '1');
        deferredPrompt = null;
        installBtn.style.display = 'none';
    });

    async function installApp() {
        if (playAppInstalled) {
            alert('Ya tienes Respira de Google Play en este móvil 🌿\nÁbrela desde tu pantalla de inicio.');
            return;
        }
        const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
                      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        if (isIOS) {
            alert('Para instalar en iPhone/iPad:\n\n1. Pulsa el botón compartir ↑ (barra inferior de Safari)\n2. Pulsa "Añadir a pantalla de inicio"\n3. Pulsa "Añadir"\n\n💡 Si ya la tienes instalada, ábrela desde tu pantalla de inicio.');
            return;
        }
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            deferredPrompt = null;
            if (outcome === 'accepted') {
                localStorage.setItem('respira_installed', '1');
                installBtn.style.display = 'none';
            }
            return;
        }
        // Standalone: abierta desde la app instalada
        if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
            alert('¡La app ya está instalada en tu dispositivo! 🎉');
            return;
        }
        // Flag local: instaló en este navegador/dispositivo
        if (localStorage.getItem('respira_installed') === '1') {
            alert('¡La app ya está instalada! 🎉\nÁbrela desde el menú Inicio, escritorio o barra de tareas.');
            return;
        }
        // Sin señal clara — mensaje neutro sin bucle
        alert('Si ya tienes la app instalada, ábrela desde el menú Inicio o escritorio.\n\nSi no la tienes aún, recarga la página y pulsa de nuevo.');
    }

    function openCustomModal() {
        els.customOverlay.style.display = 'flex';
        els.customInput.value = '';
        els.customInput.focus();
    }

    function parsePatternString(str) {
        const chunks = str.split('-');
        const defs = [
            {t:'INHALA', y:'rise', c:C_INHALE},
            {t:'MANTÉN', y:'holdhigh', c:C_HOLD},
            {t:'EXHALA', y:'fall', c:C_EXHALE},
            {t:'SOSTÉN', y:'holdlow', c:C_PAUSE},
            {t:'PAUSA', y:'holdlow', c:C_PAUSE}
        ];
        let newPattern = [];
        chunks.forEach((chunk, i) => {
            let beats = parseInt(chunk.replace(/[^0-9]/g, ''));
            if(!isNaN(beats) && beats > 0) {
                let mode = 'nose';
                if(chunk.toLowerCase().includes('b')) mode = 'mouth';
                let defIdx = i % defs.length;
                newPattern.push({t: defs[defIdx].t, b: beats, y: defs[defIdx].y, c: defs[defIdx].c, m: mode});
            }
        });
        return newPattern;
    }
    // Exponer al scope global para que startWinterMode pueda usarla
    window._parsePatternString = parsePatternString;
    window._patterns = patterns;

    function startCustom() {
        const val = els.customInput.value.trim();
        const newPattern = parsePatternString(val);
        if(newPattern.length < 2) {
            alert('Introduce al menos 2 fases válidas.');
            return;
        }
        patterns['custom'] = newPattern;
        els.customOverlay.style.display = 'none';
        start('custom');
    }

    function initAudio() {
        if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if(audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    }

    function playTone(freq, type, dur, time, direction) {
        if(!state.met) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            // Barrido direccional suave: sube en inhala, baja en exhala, estable en mantén
            let f0 = freq, f1 = freq;
            if(direction === 'up')   { f0 = freq * 0.85; f1 = freq * 1.15; }
            if(direction === 'down') { f0 = freq * 1.15; f1 = freq * 0.85; }
            osc.frequency.setValueAtTime(f0, time);
            osc.frequency.exponentialRampToValueAtTime(f1, time + dur * 0.8);
            const vol = 0.05;
            // Ataque suave (no encendido brusco) para evitar el "blip"
            gain.gain.setValueAtTime(0.0001, time);
            gain.gain.exponentialRampToValueAtTime(vol, time + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(time);
            osc.stop(time + dur + 0.02);
        } catch(e) {}
    }

    function playTok(isDownbeat, time) {
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            const startFreq = isDownbeat ? 800 : 500;
            const endFreq   = isDownbeat ? 200 : 150;
            osc.frequency.setValueAtTime(startFreq, time);
            osc.frequency.exponentialRampToValueAtTime(endFreq, time + 0.08);
            const vol = isDownbeat ? 0.18 : 0.10;
            gain.gain.setValueAtTime(vol, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(time);
            osc.stop(time + 0.15);
        } catch(e) {}
    }

    function scheduleNote(beatNumber, time) {
        if(state.paused) return;
        let accumulatedBeats = 0;
        let phase = null;
        let beatInPhase = 0;
        for(let p of state.data) {
            if(beatNumber >= accumulatedBeats && beatNumber < accumulatedBeats + p.b) {
                phase = p;
                beatInPhase = beatNumber - accumulatedBeats + 1;
                break;
            }
            accumulatedBeats += p.b;
        }
        if(phase) {
            if(beatInPhase === 1) {
                let freq = 440, direction = 'steady';
                if(phase.y === 'rise')          { freq = 300; direction = 'up'; }
                else if(phase.y === 'holdhigh') { freq = 450; direction = 'steady'; }
                else if(phase.y === 'fall')     { freq = 400; direction = 'down'; }
                else                            { freq = 250; direction = 'steady'; }
                playTone(freq, 'sine', 0.25, time, direction);
            }
            if(state.met) {
                playTok(beatInPhase === 1, time);
            }
        }
    }

    function nextBeat() {
        if(state.paused) return;
        const secondsPerBeat = state.tempo;
        nextNoteTime += secondsPerBeat;
        currentBeatIndex++;
        const totalBeats = state.data.reduce((acc, p) => acc + p.b, 0);
        if(currentBeatIndex >= totalBeats) {
            currentBeatIndex = 0;
            state.cyc++;
            if(state.quotesEnabled) updateQuote();
        }
    }

    function updateQuote() {
        const rawQuote = getWuWeiQuote();
        els.qt.innerHTML = rawQuote.replace('. ', '.<br>');
    }

    function scheduler() {
        if(state.run) {
            if(!state.paused) {
                while(nextNoteTime < audioCtx.currentTime + scheduleAheadTime) {
                    scheduleNote(currentBeatIndex, nextNoteTime);
                    nextBeat();
                }
            } else {
                nextNoteTime = audioCtx.currentTime;
            }
            scheduleTimerID = setTimeout(scheduler, lookahead);
        }
    }

    function togglePause() {
        if(!state.run) return;
        state.paused = !state.paused;
        if(state.paused) {
            els.ph.textContent = 'PAUSA';
            els.ph.style.color = 'rgba(78,52,46,0.55)';   // «PAUSA» en tinta suave
            els.modeIcon.style.opacity = 0.5;
            if (state.pk !== 'nadi') setBreathIcon('pause');
            state.pauseStartTime = audioCtx.currentTime;
            // Pausar música junto con la sesión
            if(state.music && !state.winterMode) ambientAudio.pause();
        } else {
            els.modeIcon.style.opacity = '';   // al reanudar, el icono vuelve a verse entero
            // Compensar el tiempo de pausa para que el visual no se desincronice
            state.startAudioTime += audioCtx.currentTime - state.pauseStartTime;
            // Recalcular currentBeatIndex y nextNoteTime desde posición visual
            {
                const _el  = audioCtx.currentTime - state.startAudioTime;
                const _cyc = Math.floor(_el / state.dur);
                const _tc  = _el % state.dur;
                let _bi = 0, _beatStart = 0;
                for (const _ph of state.data) {
                    if (_tc >= _ph.start && _tc < _ph.end) {
                        const _n = Math.floor((_tc - _ph.start) / state.tempo);
                        _bi += _n;
                        _beatStart = _ph.start + _n * state.tempo;
                        break;
                    }
                    _bi += _ph.b;
                }
                const _tot = state.data.reduce((s, p) => s + p.b, 0);
                // currentBeatIndex apunta al próximo beat (el que sonará en nextNoteTime)
                currentBeatIndex = (_bi + 1) % _tot;
                // nextNoteTime = tiempo exacto de ese próximo beat
                nextNoteTime = state.startAudioTime + _cyc * state.dur + _beatStart + state.tempo;
            }
            // Reanudar música si estaba activa
            if(state.music && !state.winterMode) ambientAudio.play().catch(e => console.log(e));
        }
    }

    // --- CAJITA DE AJUSTES: estado claro + etiqueta que explica el toque ---
    function ajSet(id, on) {
        const b = document.getElementById(id); if (!b) return;
        b.classList.toggle('active', !!on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    let _ajTipT = null;
    function ajTip(btnId, txt, hint) {
        const tip = document.getElementById('ajTip'), btn = document.getElementById(btnId);
        if (!tip || !btn) return;
        let n = 0; try { n = +localStorage.getItem('respira_aj_tips') || 0; } catch (e) {}
        const larga = n < 3;   // las 3 primeras veces explica cómo se usa
        try { localStorage.setItem('respira_aj_tips', String(n + 1)); } catch (e) {}
        tip.textContent = larga && hint ? txt + ' · ' + hint : txt;
        const r = btn.getBoundingClientRect(), pr = tip.parentElement.getBoundingClientRect();
        tip.style.setProperty('--ax', Math.max(10, Math.round(pr.right - (r.left + r.width / 2) - 6)) + 'px');
        tip.classList.add('show');
        clearTimeout(_ajTipT); _ajTipT = setTimeout(() => tip.classList.remove('show'), larga ? 2200 : 1500);
    }

    // --- V1.3.0 LOGICA TOGGLE FRASES ---
    function toggleQuotes() {
        state.quotesEnabled = !state.quotesEnabled;
        const btn = document.getElementById('quoteToggleBtn');
        if(state.quotesEnabled) {
            // ENCENDIDO: Botón brilla, frase aparece y se actualiza
            btn.classList.add('active');
            updateQuote(); // Cargar nueva frase al encender
            els.qt.style.opacity = '1';
        } else {
            // APAGADO: Botón normal, frase se desvanece pero el hueco queda
            btn.classList.remove('active');
            els.qt.style.opacity = '0';
        }
        ajSet('quoteToggleBtn', state.quotesEnabled);
        ajTip('quoteToggleBtn', state.quotesEnabled ? 'Frases activadas' : 'Frases apagadas',
              state.quotesEnabled ? 'toca otra vez para quitarlas' : 'toca para activarlas');
    }

    // --- NADI SHODHANA: mapeo de imagen por fase ---
    // Iconos de fase con trazo a mano (mismo estilo que Nadi Shodhana). viewBox 0 0 100 112
    const BREATH_ICONS = (() => {
        const NOSE = '<path d="M37 6 C38 28 37 44 31 56 C25 68 21 74 23 80 C25 85 31 86 35 84"/>'
                   + '<path d="M63 6 C62 28 64 44 70 56 C76 68 79 74 77 80 C75 86 68 87 64 83"/>'
                   + '<path d="M35 84 C39 80 44 80 46 84 C48 88 52 88 54 84 C56 80 60 80 64 83"/>';
        const MOUTH = '<path d="M16 50 C26 38 40 36 50 43 C60 36 74 38 84 50"/>'
                    + '<path d="M16 50 C30 70 70 70 84 50"/><path d="M23 51 C38 55 62 55 77 51"/>';
        const arrow = (d, tip) => '<path d="' + d + '"/><path d="' + tip + '"/>';
        return {
            // Respiración normal: el aire entra y sale por los dos orificios (flechas simétricas)
            noseIn:   NOSE + arrow('M4 104 C12 104 18 102 23 98', 'M14 99 L24 96 L26 106')
                           + arrow('M96 104 C88 104 82 102 77 98', 'M86 99 L76 96 L74 106'),   // punta con aire hasta la nariz
            noseOut:  NOSE + arrow('M28 92 C22 101 14 104 4 104', 'M13 98 L3 104 L12 110')
                           + arrow('M72 92 C78 101 86 104 96 104', 'M87 98 L97 104 L88 110'),
            mouthIn:  MOUTH + arrow('M50 102 C50 92 50 84 50 74', 'M43 81 L50 72 L57 81'),
            mouthOut: MOUTH + arrow('M50 72 C50 82 50 92 50 102', 'M43 95 L50 104 L57 95')
                    + '<path d="M36 76 C34 84 32 90 28 96" opacity=".45"/><path d="M64 76 C66 84 68 90 72 96" opacity=".45"/>',
            hold:     NOSE + '<path d="M40 97 C46 95 54 95 60 97" opacity=".55"/><path d="M44 103 C48 102 52 102 56 103" opacity=".35"/>',
            pause:    NOSE + '<path d="M44 94 L44 108"/><path d="M56 94 L56 108"/>',
        };
    })();
    function setBreathIcon(key) {
        if (els.modeIcon._iconKey === key) return;
        els.modeIcon._iconKey = key;
        els.modeIcon.innerHTML = '<svg class="breath-svg" viewBox="0 0 100 112" aria-hidden="true">' + BREATH_ICONS[key] + '</svg>';
        els.modeIcon.classList.add('visible');
    }

    function getNadiImg(nostril, t) {
        const map = {
            'left:INHALA':  'nadi-assets/mage_dertap_izqinh.png',
            'left:EXHALA':  'nadi-assets/mage_dertap_izqexh.png',
            'right:INHALA': 'nadi-assets/mage_izqtap_derinh.png',
            'right:EXHALA': 'nadi-assets/mage_izqtap_derexh.png',
        };
        const src = map[(nostril||'both') + ':' + (t||'')] || 'nadi-assets/mage_izqtap_dertap.png';
        return '<img src="' + src + '" class="nadi-img" alt="">';
    }

        function draw() {
        if(!state.run) return;
        if(state.paused) {
            requestAnimationFrame(draw);
            return;
        }
        // Compensar la latencia de salida de audio: el click se oye
        // outputLatency segundos DESPUÉS del "time" programado, así que
        // atrasamos la barra visual esa misma cantidad para que coincidan.
        const outLatency = (audioCtx.outputLatency || audioCtx.baseLatency || 0);
        const currentTime = audioCtx.currentTime - outLatency;
        const elapsed = currentTime - state.startAudioTime;
        const totalCycleDur = state.dur;
        const cycleCountVisual = Math.floor(elapsed / totalCycleDur);
        const cycShown = cycleCountVisual + (state.cycBase || 0);
        updateCycleBadge(cycShown);

        // Auto-pausa al alcanzar el objetivo de ciclos
        if(state.cycleTarget !== Infinity && !state.goalReached && cycShown >= state.cycleTarget) {
            state.goalReached = true;
            if(!state.paused) togglePause();
        }
        const timeInCycle = (elapsed % totalCycleDur);
        const p = state.data.find(x => timeInCycle >= x.start && timeInCycle < x.end);
        
        if(p) {
            // Actualizar textos y colores si cambian
            if(els.ph.textContent !== p.t) {
                els.ph.textContent = p.t;
                els.ph.style.color = p.c;
            }
            
            // Iconos
            if (state.pk === 'nadi') {
                // Nadi Shodhana: imagen nariz+dedo según fase
                const nadiKey = (p.nostril || 'both') + ':' + (p.t || '');
                if (els.modeIcon._nadiKey !== nadiKey) {
                    els.modeIcon._nadiKey = nadiKey;
                    els.modeIcon.innerHTML = getNadiImg(p.nostril, p.t);
                    els.modeIcon.classList.add('visible');
                }
            } else {
                const isHold = (p.y === 'holdhigh' || p.y === 'holdlow');
                const isIn = (p.y === 'rise');
                if (isHold) setBreathIcon('hold');
                else if (p.m === 'mouth') setBreathIcon(isIn ? 'mouthIn' : 'mouthOut');
                else setBreathIcon(isIn ? 'noseIn' : 'noseOut');
            }
            els.sph.style.setProperty('--c-phase', p.c);

            // Indicador de pasos (puntos abajo)
            const currentPhaseIdx = state.data.indexOf(p);
            state.data.forEach((_, idx) => {
                const el = document.getElementById(`p-step-${idx}`);
                if(el) {
                    if(idx === currentPhaseIdx) el.classList.add('active');
                    else el.classList.remove('active');
                }
            });
            
            // Contador numérico
            const timeInPhase = timeInCycle - p.start;
            let currentBeat = Math.floor(timeInPhase / state.tempo) + 1;
            currentBeat = Math.min(currentBeat, p.b);
            els.cnt.textContent = currentBeat;
            
            // --- CORRECCIÓN MATEMÁTICA ---
            const progress = timeInPhase / p.dur;
            // Esta fórmula va suavemente de 0 a 1 (sin negativos)
            const ease = (1 - Math.cos(Math.PI * progress)) / 2;
            
            let maxScale = 1.45;
            if(window.innerWidth < 400) maxScale = 1.35;
            let rawScale = 1;
            
            if(p.y === 'rise') rawScale = 0.8 + (maxScale - 0.8) * ease;
            else if(p.y === 'fall') rawScale = maxScale - (maxScale - 0.8) * ease;
            else if(p.y === 'holdhigh') rawScale = maxScale;
            else rawScale = 0.8;
            
            els.sph.style.transform = `scale(${rawScale})`;
        }
        
        // --- DIBUJADO DE CANVAS (Línea de tiempo) ---
        const w = els.cvs.width / (window.devicePixelRatio||1);
        const h = els.cvs.height / (window.devicePixelRatio||1);
        els.ctx.clearRect(0, 0, w, h);
        const centerX = w / 2;
        const trackY = h / 2;
        // --- TREN DE RITMO EN OLA: sube al inhalar, arriba al mantener, baja al exhalar, abajo en la pausa ---
        const amp = Math.min(22, h * 0.3);
        const yHigh = trackY - amp, yLow = trackY + amp;
        const easeIO = f => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, f)))) / 2;
        const waveY = (phase, f) => {
            if (phase.y === 'rise') return yLow + (yHigh - yLow) * easeIO(f);
            if (phase.y === 'fall') return yHigh + (yLow - yHigh) * easeIO(f);
            if (phase.y === 'holdhigh') return yHigh;
            if (phase.y === 'holdlow') return yLow;
            return trackY;
        };
        const pxPerSec = (w / 7) / state.tempo;
        const INK = 'rgba(78,52,46,0.55)';
        for(let c = cycleCountVisual - 1; c <= cycleCountVisual + 1; c++) {
            const cycleStartTime = c * totalCycleDur;
            state.data.forEach(phase => {
                const pStartAbs = cycleStartTime + phase.start;
                const pEndAbs = cycleStartTime + phase.end;
                const xStart = centerX + (pStartAbs - elapsed) * pxPerSec;
                const xEnd = centerX + (pEndAbs - elapsed) * pxPerSec;
                if(xEnd < 0 || xStart > w) return;
                const dur = Math.max(0.001, phase.end - phase.start);
                const steps = Math.max(2, Math.ceil((xEnd - xStart) / 3));
                const trace = () => {
                    els.ctx.beginPath();
                    for (let i = 0; i <= steps; i++) {
                        const f = i / steps;
                        const x = xStart + (xEnd - xStart) * f;
                        const y = waveY(phase, f);
                        if (i === 0) els.ctx.moveTo(x, y); else els.ctx.lineTo(x, y);
                    }
                };
                els.ctx.lineCap = 'round'; els.ctx.lineJoin = 'round';
                trace(); els.ctx.strokeStyle = phase.c; els.ctx.lineWidth = 7; els.ctx.stroke();      // tramo de color
                trace(); els.ctx.strokeStyle = INK; els.ctx.lineWidth = 1.6; els.ctx.stroke();        // hilo de tinta
                // un puntito por cada tiempo
                els.ctx.fillStyle = INK;
                for(let b = 0; b <= phase.b; b++) {
                    const tRel = (b * state.tempo) / dur;
                    const markX = xStart + (xEnd - xStart) * Math.min(1, tRel);
                    els.ctx.beginPath();
                    els.ctx.arc(markX, waveY(phase, tRel), 1.8, 0, Math.PI * 2);
                    els.ctx.fill();
                }
            });
        }
        // Marcador: línea de puntos vertical y punto blanco a la altura de la ola
        let markerY = trackY;
        const tInCycle = ((elapsed % totalCycleDur) + totalCycleDur) % totalCycleDur;
        const cur = state.data.find(p => tInCycle >= p.start && tInCycle < p.end) || state.data[0];
        if (cur) markerY = waveY(cur, (tInCycle - cur.start) / Math.max(0.001, cur.end - cur.start));
        els.ctx.save();
        els.ctx.setLineDash([3, 4]);
        els.ctx.strokeStyle = 'rgba(78,52,46,0.3)';
        els.ctx.lineWidth = 1.2;
        els.ctx.beginPath(); els.ctx.moveTo(centerX, 2); els.ctx.lineTo(centerX, h - 2); els.ctx.stroke();
        els.ctx.restore();
        els.ctx.beginPath();
        els.ctx.fillStyle = '#FFFFFF';
        els.ctx.arc(centerX, markerY, 8, 0, Math.PI * 2);
        els.ctx.fill();
        els.ctx.strokeStyle = '#4e342e';
        els.ctx.lineWidth = 2.4;
        els.ctx.stroke();
        requestAnimationFrame(draw);
    }

    function prepareData(k) {
        if(!patterns[k]) return false;
        state.pk = k;
        state.data = [];
        let acc = 0;
        patterns[k].forEach(x => {
            const d = x.b * state.tempo;
            state.data.push({...x, start:acc, end:acc+d, dur:d});
            acc += d;
        });
        state.dur = acc;
        return true;
    }

    function initCanvas() {
        if(!els.cvs) return;
        const dpr = window.devicePixelRatio || 1;
        const rect = els.cvs.getBoundingClientRect();
        els.cvs.width = rect.width * dpr;
        els.cvs.height = rect.height * dpr;
        els.ctx.scale(dpr, dpr);
    }

    // Tren de ritmo: en el móvil en vertical va DEBAJO DE LA ESFERA (lejos de las barras del navegador,
    // que en algunos móviles tapan el borde inferior); en horizontal y en el PC, abajo como siempre.
    function placeTrain() {
        const viz = document.querySelector('.bottom-viz');
        const stage = document.querySelector('.stage-container');
        if (!viz || !stage) return;
        const portrait = window.matchMedia('(max-width: 767px) and (orientation: portrait)').matches;
        const inStage = viz.parentElement === stage;
        if (portrait && !inStage) {
            stage.insertBefore(viz, stage.lastElementChild);   // entre la esfera y la frase
            viz.classList.add('in-stage');
            stage.classList.add('train-in-stage');
        } else if (!portrait && inStage) {
            stage.parentElement.insertBefore(viz, stage.nextSibling);
            viz.classList.remove('in-stage');
            stage.classList.remove('train-in-stage');
        } else return;
        initCanvas();
    }
    placeTrain();
    window.addEventListener('resize', () => { clearTimeout(placeTrain._t); placeTrain._t = setTimeout(() => { placeTrain(); initCanvas(); }, 150); });

    function renderPattern(k) {
        if(!patterns[k]) return;
        els.pat.innerHTML = '';
        // Para nadi, mostrar solo el semi-ciclo (3 fases) en lugar de las 6
        const displaySteps = k === 'nadi' ? patterns[k].slice(0, 3) : patterns[k];
        displaySteps.forEach((step, idx) => {
            const numSpan = document.createElement('span');
            numSpan.textContent = step.b;
            if(step.m === 'mouth') {
                const sub = document.createElement('span');
                sub.textContent = 'b';
                sub.className = 'p-mode-sub';
                numSpan.appendChild(sub);
            }
            numSpan.className = 'p-num';
            numSpan.id = `p-step-${idx}`;
            els.pat.appendChild(numSpan);
            if(idx < displaySteps.length - 1) {
                const sep = document.createElement('span');
                sep.textContent = '—';
                sep.className = 'p-sep';
                els.pat.appendChild(sep);
            }
        });
    }

    function start(k, keep) {
        // keep = true al cambiar el ritmo: se reajusta el reloj pero se conserva lo que la persona tenía
        const prev = keep ? { music: state.music, quotes: state.quotesEnabled, target: state.cycleTarget, cyc: state.cyc } : null;
        state.fromPill = (k === 'pill');
        const stopBtn = document.getElementById('stopBtn');
        if (stopBtn) stopBtn.textContent = (state.fromPill || _fromReframe || (typeof _fromNiyama !== 'undefined' && _fromNiyama) || (typeof _fromCielo !== 'undefined' && _fromCielo) || (typeof _fromHome !== 'undefined' && _fromHome) || (typeof _fromCamino !== 'undefined' && _fromCamino)) ? 'Terminar' : '← Volver';   // «Terminar» si al acabar hay algo más
        if(!prepareData(k)) {
            alert('Error: Patrón no encontrado');
            return;
        }
        // MÚSICA: Solo arranca ambient si NO estamos en modo Paisaje Sonoro
        if (!keep) {
            ambientAudio.pause();
            ambientAudio.currentTime = 0;
        }
        initAudio();
        renderPattern(k);
        els.menu.style.opacity = '0';
        setTimeout(() => els.menu.style.display='none', 400);

        if (keep) {
            // Cambio de ritmo: música y frases se quedan como estaban
            ajSet('musicBtn', prev.music);
            ajSet('quoteToggleBtn', prev.quotes);
        } else {
        // Reset música: siempre arranca en silencio, sin importar sesión anterior
        state.music = false;
        const musicBtnEl = document.getElementById('musicBtn');
        if (musicBtnEl) ajSet('musicBtn', false);
        state.quotesEnabled = true;
        const btn = document.getElementById('quoteToggleBtn');
        ajSet('quoteToggleBtn', true); // Botón encendido
        els.qt.style.opacity = '1'; // Frase visible
        // Si venimos de Transforma, la frase elegida para esa reflexión abre la sesión (y vuelve cada 3 ciclos)
        state.mantra = (typeof _fromReframe !== 'undefined' && _fromReframe && _lastReframeData && _lastReframeData.frase) ? _lastReframeData.frase : null;
        if (INVIERNO_GUIA[k]) state.mantra = INVIERNO_GUIA[k];   // especial invierno: la guía abre y vuelve cada 3 ciclos
        els.qt.innerHTML = (state.mantra || pickFrase('inicio')).replace('. ', '.<br>'); // Frase inicial
        }

        // Reset indicador nadi al arrancar
        els.modeIcon._nadiKey = null;
        els.modeIcon._iconKey = null;
        if (k !== 'nadi') els.modeIcon.innerHTML = '';
        // Clase nadi-session en stage-container para CSS específico de Nadi
        const stageEl = document.querySelector('.stage-container');
        if (k === 'nadi') stageEl.classList.add('nadi-session');
        else stageEl.classList.remove('nadi-session');
        // Botón ℹ Nasagra Mudra — solo visible en Nadi
        const nadiBtn = document.getElementById('nadiInfoBtn');
        if (nadiBtn) nadiBtn.style.display = k === 'nadi' ? 'flex' : 'none';

        setTimeout(() => {
            initCanvas();
            state.run = true;
            state.paused = false;
            state.startAudioTime = audioCtx ? audioCtx.currentTime : 0;
            nextNoteTime = state.startAudioTime;
            currentBeatIndex = 0;
            state.cyc = keep ? prev.cyc : 0;
            state.cycBase = keep ? prev.cyc : 0;          // ciclos ya hechos antes de cambiar el ritmo
            state.cycleTarget = keep ? prev.target : Infinity;
            state.goalReached = false;
            updateCycleBadge();
            if(audioCtx) scheduler();
            requestAnimationFrame(draw);
        }, 100);
    }

    function stop() {
        // --- LIMPIEZA MODO INVIERNO ---
        const wasWinterMode = document.querySelector('.app-layout').classList.contains('winter-mode');
        document.querySelector('.app-layout').classList.remove('winter-mode');

        // Apagamos vídeo y audio de invierno
        const vid = document.getElementById('bgVideo');
        const aud = document.getElementById('winterAudio');
        if(vid) vid.pause();
        if(aud) { aud.pause(); aud.currentTime = 0; }
        // --------------------------------------
        ambientAudio.pause();
        const pillCycles = state.cyc;
        try { if (pillCycles >= 1) caminoRegistrar(state.pk, pillCycles * state.dur); } catch (e) {}   // Tu camino (solo en este móvil)
        state.run = false;
        clearTimeout(scheduleTimerID);
        els.sph.style.transform = 'scale(0.8)';
        els.ph.textContent = 'LISTO';
        els.ph.style.color = 'var(--accent)';
        els.modeIcon.classList.remove('visible');
        els.modeIcon.innerHTML = '';
        els.modeIcon._nadiKey = null;
        els.modeIcon._iconKey = null;
        document.querySelector('.stage-container').classList.remove('nadi-session');
        const nadiBtnStop = document.getElementById('nadiInfoBtn');
        if (nadiBtnStop) nadiBtnStop.style.display = 'none';
        els.cnt.textContent = '';
        els.cyc.textContent = '0';
        els.sph.style.setProperty('--c-phase', '#4CAF50');
        els.pat.innerHTML = '';
        els.ctx.clearRect(0, 0, els.cvs.width, els.cvs.height);

        state.winterMode = false;

        // Si veníamos del Paisaje Sonoro, volvemos a su pantalla intermedia
        if (state.fromPill) {
            state.fromPill = false;
            const stopBtn = document.getElementById('stopBtn');
            if (stopBtn) stopBtn.textContent = '← Volver';
            openPillEnd(pillCycles);
        } else if (wasWinterMode) {
            openSoundscapeSettings();
        } else if (_fromReframe) {
            _fromReframe = false;
            restoreReframeOrigin();                       // lo que había debajo (menú o la pantalla donde se abrió la nube)
            // «Solo necesito calmarme» sin un ciclo completo: no hay nada que preguntar, volvemos sin más
            if (!(_lastReframeData && _lastReframeData.calm && pillCycles < 1)) reopenReframeOverlay(pillCycles);
        } else if (typeof _fromCamino !== 'undefined' && _fromCamino) {
            _fromCamino = false;
            openCamino();                        // de vuelta a tu camino, ya con esta sesión sumada
        } else if (typeof _fromHome !== 'undefined' && _fromHome) {
            _fromHome = false;                   // desde «Respirar ahora»: de vuelta al inicio
            const menu = document.getElementById('selectionMenu');
            menu.style.display = 'flex'; menu.style.opacity = '1';
            renderHome(); renderCaminoTile();
        } else if (typeof _fromCielo !== 'undefined' && _fromCielo) {
            _fromCielo = false;
            openCieloSemana();                   // de vuelta al cielo de la semana
        } else if (typeof _fromNiyama !== 'undefined' && _fromNiyama) {
            _fromNiyama = false;
            openPildoraOverlay(currentNiyama);   // de vuelta a la lección
        } else {
            // Volver al overlay de Respiración
            openBreathingOverlay();
        }
    }

    function toggleTempo() {
        const t = [1.0, 1.5, 2.0];
        const idx = t.indexOf(state.tempo);
        const next = t[(idx+1)%t.length];
        state.tempo = next;
        const tName = next===1.0?'1x':next===1.5?'Lento':'Zen';
        document.getElementById('tempoTxt').textContent = tName;
        document.querySelectorAll('#tempoBtn .aj-dots i').forEach((d,i)=>d.classList.toggle('f', i===(idx+1)%t.length));
        ajTip('tempoBtn', next===1.0 ? 'Ritmo normal' : 'Ritmo: ' + tName, 'toca para cambiar');
        if(state.run) start(state.pk, true);   // conserva música, frases, ciclos y objetivo
    }

    function toggleHeart() {
        state.met = !state.met;
        ajSet('heartBtn', state.met);
        ajTip('heartBtn', state.met ? 'Metrónomo activado' : 'Metrónomo apagado',
              state.met ? 'toca otra vez para quitarlo' : 'toca para activarlo');
    }

    // --- CONTADOR DE CICLOS CON OBJETIVO ---
    function updateCycleBadge(n) {
        if(!els.cyc) return;
        const count = (n === undefined) ? state.cyc : n;
        els.cyc.textContent = (state.cycleTarget === Infinity)
            ? count
            : `${count}/${state.cycleTarget}`;
    }

    function openCycleTargetSheet() {
        const input = document.getElementById('cycleTargetInput');
        input.value = (state.cycleTarget === Infinity) ? '' : state.cycleTarget;
        document.getElementById('cycleTargetOverlay').style.display = 'flex';
        input.focus();
    }

    function closeCycleTargetSheet(e) {
        document.getElementById('cycleTargetOverlay').style.display = 'none';
    }

    function setCycleTarget(n) {
        state.cycleTarget = n;
        state.goalReached = false;
        updateCycleBadge();
        closeCycleTargetSheet();
    }

    function setCycleTargetFromInput() {
        const input = document.getElementById('cycleTargetInput');
        const n = parseInt(input.value, 10);
        if(!Number.isInteger(n) || n < 1 || n > 999) {
            input.style.borderColor = '#e53935';
            setTimeout(() => { input.style.borderColor = ''; }, 1200);
            return;
        }
        input.value = '';
        setCycleTarget(n);
    }

    function toggleMusic() {
    state.music = !state.music;
    const audPaisaje = document.getElementById('winterAudio');
    const musicBtn = document.getElementById('musicBtn');

    // Feedback visual en el botón
    ajSet('musicBtn', state.music);
    ajTip('musicBtn', state.music ? 'Música activada' : 'Música apagada',
          state.music ? 'toca otra vez para quitarla' : 'toca para activarla');

    if (state.music) {
        if (state.winterMode) {
            if (audPaisaje) audPaisaje.play().catch(e => console.log(e));
        } else {
            if (typeof ambientAudio !== 'undefined') ambientAudio.play().catch(e => console.log(e));
        }
    } else {
        if (state.winterMode) {
            if (audPaisaje) audPaisaje.pause();
        } else {
            if (typeof ambientAudio !== 'undefined') ambientAudio.pause();
        }
    }
}

    function openShareConfig() {
        let lastP = state.pk;
        if(lastP && lastP !== 'custom' && lastP !== 'pill') {
            els.pillPatternInput.value = lastP;
        }
        els.shareConfigOverlay.style.display = 'flex';
        els.pillPatternInput.focus();
        scheduleCoverWarm();   // con el patrón ya propuesto, empieza a calentar la funda
    }

    function generateShareLink() {
        let pString = els.pillPatternInput.value.trim();
        if(!pString) {
            alert('Falta el patrón.');
            return;
        }
        const testP = parsePatternString(pString);
        if(testP.length < 2) {
            alert('Patrón inválido. Ej: 4-7-8b');
            return;
        }
        const n = els.pillNameInput.value.trim() || 'Amigo';
        const m = els.pillMessageInput.value.trim();   // opcional: solo va si se escribe
        els.shareConfigOverlay.style.display = 'none';
        const { finalUrl } = pillShareInfo(pString, n);
        // Mensaje mínimo: la funda (imagen naif con nombre y patrón) hace el trabajo visual.
        // Sin emojis ni símbolos: vía wa.me llegan rotos (�), incluso el trébol ☘️ (probado 19/12/2026).
        const conNombre = (n && n !== 'Amigo');
        // Con mensaje personal, ese mensaje es el gancho (la funda ya dice «para ti»).
        // Sin mensaje, una frase corta para que la notificación no sea solo un enlace.
        els.shareText.value = m
            ? `_"${m}"_\n${finalUrl}`
            : `${conNombre ? n + ', dale' : 'Dale'} cuando quieras...\n${finalUrl}`;
        els.shareModal.style.display = 'flex';
        // FUNDA CALIENTE: el botón de WhatsApp espera a que la funda esté generada (máx. 6 s),
        // para que WhatsApp la encuentre al instante y no envíe la tarjeta sin imagen.
        const btn = els.btnWa;
        const token = ++coverWarm.token;
        if (btn) { btn.disabled = true; btn.textContent = 'Preparando la funda…'; }
        Promise.race([warmCover(pString, n), new Promise(r => setTimeout(r, 6000))]).then(() => {
            if (btn && token === coverWarm.token) { btn.disabled = false; btn.textContent = '📱 WhatsApp'; }
        });
    }

    // --- FUNDA CALIENTE: datos del enlace y precarga de la funda ---
    const coverWarm = { key: '', promise: null, token: 0, timer: null };
    function pillShareInfo(pString, n) {
        // Enlace directo a nuestro propio dominio — sin shorteners de terceros
        // (cleanuri.com empezó a redirigir a paginas de parking de GoDaddy sin aviso).
        // Enlace corto: /p/<patrón>[/<nombre>] — vercel.json lo redirige a /?p=...&to=...
        // El mensaje NO va en la URL: ya viaja en el texto de WhatsApp.
        // Dominio corto para compartir. Solo las URL de prueba de una rama (web-pranayama-git-...) usan su propia
        // dirección; las de despliegue con código (web-pranayama-a1b2c3-...) son protegidas → siempre respirabien.app.
        const isPreview = location.hostname.startsWith('web-pranayama-git-') && location.hostname.endsWith('.vercel.app');
        const shareOrigin = isPreview ? location.origin : 'https://respirabien.app';
        // Nombre legible en el enlace: espacios → guiones, tildes tal cual (María-José).
        // Plan B si WhatsApp corta el enlace en la tilde: poner KEEP_ACCENTS = false (→ Maria-Jose).
        const KEEP_ACCENTS = true;
        let slug = n.replace(/[\/?#&<>"'\\%]/g, '').trim().slice(0, 24).replace(/\s+/g, '-');
        if (!KEEP_ACCENTS) slug = slug.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const conSlug = slug && n !== 'Amigo';
        const path = `/p/${pString}${conSlug ? '/' + slug : ''}`;
        // Texto visible: CON https:// (sin él WhatsApp enlaza pero no genera la funda) y sin %-códigos
        const finalUrl = `${shareOrigin}${path}`;
        // URL de la funda: debe coincidir con la og:image que genera api/pill.js (nombre con espacios).
        const nombreReal = conSlug ? slug.replace(/-/g, ' ') : '';
        const qs = `p=${encodeURIComponent(pString)}${nombreReal ? '&to=' + encodeURIComponent(nombreReal) : ''}`;
        return { shareOrigin, path, finalUrl, ogUrl: `${shareOrigin}/api/og?${qs}`, key: shareOrigin + path };
    }
    // Pide la página de la píldora y su funda para que Vercel las genere y las guarde en caché.
    // Devuelve una promesa que se resuelve cuando ambas han respondido (o fallado).
    function warmCover(pString, n) {
        try {
            const info = pillShareInfo(pString, n);
            if (coverWarm.key === info.key && coverWarm.promise) return coverWarm.promise;
            const req = u => fetch(u, { mode: 'no-cors' }).catch(() => {});
            coverWarm.key = info.key;
            coverWarm.promise = Promise.all([req(info.shareOrigin + encodeURI(info.path)), req(info.ogUrl)]);
            return coverWarm.promise;
        } catch (e) { return Promise.resolve(); }
    }
    // Mientras se escribe: cuando patrón y nombre llevan 0,6 s sin cambiar, se precalienta la funda.
    function scheduleCoverWarm() {
        clearTimeout(coverWarm.timer);
        coverWarm.timer = setTimeout(() => {
            const p = els.pillPatternInput.value.trim();
            if (!p || parsePatternString(p).length < 2) return;
            warmCover(p, els.pillNameInput.value.trim() || 'Amigo');
        }, 600);
    }

    function sendWhatsapp() {
        window.open(`https://wa.me/?text=${encodeURIComponent(els.shareText.value)}`, '_blank');
    }

    function copyToClipboard() {
        els.shareText.select();
        els.shareText.setSelectionRange(0, 99999);
        try {
            navigator.clipboard.writeText(els.shareText.value).then(() => alert('¡Copiado!'));
        } catch(e) {
            document.execCommand('copy');
            alert('¡Copiado!');
        }
    }

    // --- PANTALLA COMPLETA para la píldora abierta en el navegador (oculta la barra). Requiere un toque. ---
    function isStandaloneApp() {
        return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    }
    function enterPillFullscreen() {
        try {
            if (isStandaloneApp() || document.fullscreenElement || document.webkitFullscreenElement) return;
            const el = document.documentElement;
            const req = el.requestFullscreen || el.webkitRequestFullscreen;
            if (!req) return;                                   // iPhone: Safari no lo permite
            const r = req.call(el, { navigationUI: 'hide' });
            if (r && r.catch) r.catch(() => {});
        } catch (e) {}
    }
    function exitPillFullscreen() {
        try {
            if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
            else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen();
        } catch (e) {}
    }

    // --- PÍLDORA REGALO: sobre -> explosión de color -> revelación con esfera ---
    const pillGift = (() => {
        const COLORS = ['#4CAF50', '#81c784', '#FF9800', '#ffb74d', '#2196F3', '#64b5f6', '#00acc1', '#ffffff'];
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let raf = null, orbTimer = null, opened = false, pattern = null;

        function label(ph) {
            const verbo = ph.t.charAt(0) + ph.t.slice(1).toLowerCase();
            const boca = (ph.m === 'mouth' && (ph.y === 'rise' || ph.y === 'fall')) ? ' <small>boca</small>' : '';
            return `${verbo} ${ph.b}${boca}`;
        }

        // Apertura naif: la cápsula se parte y suelta hojitas, burbujas y puntos que suben flotando
        // sobre el papel crema (sin estelas ni modo 'lighter', que se pierden sobre fondo claro).
        function burst(onGather) {
            const cv = document.getElementById('pillFx');
            if (!cv || reduce) { onGather && onGather(); return; }
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const W = cv.clientWidth, H = cv.clientHeight;
            cv.width = W * dpr; cv.height = H * dpr;
            const ctx = cv.getContext('2d');
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const seed = document.querySelector('.pill-seed').getBoundingClientRect();
            const sx = seed.left + seed.width / 2, sy = seed.top + seed.height / 2;
            const ov = document.getElementById('pillOverlay');
            ov.style.setProperty('--seed-x', sx + 'px'); ov.style.setProperty('--seed-y', sy + 'px');
            ov.style.setProperty('--burst-x', sx + 'px'); ov.style.setProperty('--burst-y', sy + 'px');

            const INK = '#4e342e';
            const LEAF = ['#a5d6a7', '#81c784', '#ffcc80', '#ffb74d', '#90caf9'];
            const DOTS = ['#7cb342', '#f4a43b', '#4fa3c7', '#ef9a9a'];
            // Sprites dibujados una vez (hoja con trazo y nervio, burbuja)
            const sprite = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2;
                const g = c.getContext('2d'); g.scale(2, 2); draw(g); return c; };
            const leaves = LEAF.map(col => sprite(40, 24, g => {
                g.beginPath(); g.moveTo(3, 12); g.quadraticCurveTo(20, -4, 37, 12); g.quadraticCurveTo(20, 28, 3, 12); g.closePath();
                g.fillStyle = col; g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke();
                g.beginPath(); g.moveTo(9, 12); g.lineTo(31, 12); g.lineWidth = 1.4; g.stroke(); }));
            const bubble = sprite(30, 30, g => {
                g.beginPath(); g.arc(15, 15, 12, 0, Math.PI * 2); g.fillStyle = 'rgba(187,222,251,.35)'; g.fill();
                g.lineWidth = 2; g.strokeStyle = '#4fa3c7'; g.stroke();
                g.beginPath(); g.arc(11, 11, 3.5, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill(); });

            const parts = [];
            const R = Math.min(W, H);
            for (let i = 0; i < 90; i++) {
                const kind = i < 42 ? 'leaf' : i < 66 ? 'bubble' : 'dot';
                const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.7;   // abanico hacia arriba
                const v = R * (0.012 + Math.random() * 0.022);
                parts.push({ kind, x: sx + (Math.random() - .5) * 30, y: sy + (Math.random() - .5) * 16,
                    vx: Math.cos(a) * v, vy: Math.sin(a) * v - R * 0.004,
                    rot: Math.random() * 6.28, vr: (Math.random() - .5) * 0.12,
                    s: kind === 'leaf' ? 0.7 + Math.random() * 0.8 : kind === 'bubble' ? 0.5 + Math.random() * 0.9 : 3 + Math.random() * 4,
                    img: kind === 'leaf' ? leaves[i % leaves.length] : bubble, col: DOTS[i % DOTS.length],
                    ph: Math.random() * 6.28, life: 2.2 + Math.random() * 1.4 });
            }
            const GATHER_AT = 0.85;   // s: la revelación aparece mientras las hojas siguen flotando
            let t0 = null, gathered = false;
            const tick = now => {
                if (t0 === null) t0 = now;
                const t = (now - t0) / 1000;
                ctx.clearRect(0, 0, W, H);
                let alive = 0;
                for (const p of parts) {
                    if (t > p.life) continue;
                    alive++;
                    p.vx *= 0.975; p.vy = p.vy * 0.975 - 0.035;                 // frenan y suben despacio (flotan)
                    p.x += p.vx + Math.sin(t * 2.4 + p.ph) * 0.6;               // vaivén
                    p.y += p.vy; p.rot += p.vr;
                    const fade = Math.min(1, (p.life - t) / 0.6);
                    ctx.globalAlpha = Math.max(0, fade);
                    if (p.kind === 'dot') {
                        ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 6.283); ctx.fill();
                    } else {
                        const w = p.img.width / 2 * p.s, h = p.img.height / 2 * p.s;
                        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.kind === 'leaf' ? p.rot : 0);
                        ctx.drawImage(p.img, -w / 2, -h / 2, w, h); ctx.restore();
                    }
                }
                ctx.globalAlpha = 1;
                if (!gathered && t >= GATHER_AT) { gathered = true; onGather && onGather(); }
                if (alive) raf = requestAnimationFrame(tick); else { ctx.clearRect(0, 0, W, H); raf = null; }
            };
            raf = requestAnimationFrame(tick);
        }

        function breatheOrb() {
            const orb = document.getElementById('pillOrb');
            const lbl = document.getElementById('pillOrbLabel');
            const chips = document.querySelectorAll('#pillSteps .pill-step');
            if (!orb || !pattern || !pattern.length) return;
            let i = 0;
            const step = () => {
                const ph = pattern[i];
                const big = ph.y === 'rise' || ph.y === 'holdhigh';
                orb.style.transition = `transform ${ph.b}s ease-in-out, background-color 0.8s ease, box-shadow 0.8s ease`;
                orb.style.transform = `scale(${big ? 1 : 0.55})`;
                orb.style.backgroundColor = ph.c;
                orb.style.boxShadow = `0 0 50px ${ph.c}88, inset -12px -14px 30px rgba(0,0,0,0.12), inset 10px 12px 26px rgba(255,255,255,0.45)`;
                lbl.textContent = ph.t;
                chips.forEach((c, k) => c.classList.toggle('active', k === i));
                orbTimer = setTimeout(step, ph.b * 1000);
                i = (i + 1) % pattern.length;
            };
            step();
        }

        function open() {
            if (opened) return;
            opened = true;
            const ov = document.getElementById('pillOverlay');
            enterPillFullscreen();                               // en el mismo toque que abre la cápsula
            if (reduce) { ov.classList.add('opened'); setTimeout(breatheOrb, 600); return; }
            ov.classList.add('inhaling');                        // 1. inhala: la esfera se hincha
            setTimeout(() => {
                ov.classList.add('bursting');                    // 2. exhala: suelta las luces
                if (navigator.vibrate) { try { navigator.vibrate(40); } catch (e) {} }
                burst(() => {                                    // 3. se recogen en la esfera
                    ov.classList.add('opened');
                    if (navigator.vibrate) { try { navigator.vibrate([15, 30, 15]); } catch (e) {} }
                    setTimeout(breatheOrb, 900);
                });
            }, 520);
        }

        function init(pat, to) {
            pattern = pat;
            const env = document.getElementById('pillEnvelope');
            if (!env) return;
            const name = (to && to !== 'Amigo') ? to : '';
            document.getElementById('pillEnvTo').textContent = name ? `${name}, tienes una píldora` : 'Tienes una píldora';
            document.getElementById('pillSteps').innerHTML = (pat || []).map(ph =>
                `<span class="pill-step" style="--step-c:${ph.c}">${label(ph)}</span>`).join('');
            env.addEventListener('click', open);
            env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
        }

        function stop() {
            if (raf) cancelAnimationFrame(raf);
            clearTimeout(orbTimer);
            raf = null; orbTimer = null;
        }

        return { init, stop, open };
    })();
    window._pillGift = pillGift;

    function closePill() {
        pillGift.stop();
        document.getElementById('pillOverlay').style.display = 'none';
        document.documentElement.classList.remove('has-pill');
    }

    // CHECK SHARE
    window.addEventListener('load', () => {
        const params = new URLSearchParams(window.location.search);
        if(params.has('p')) {
            const pString = params.get('p');
            const to = params.get('to') || 'Amigo';
            const msg = params.get('msg') || '';
            document.getElementById('pillRecipient').textContent = `Para ${to}`;
            document.getElementById('pillMessage').textContent = msg;
            const newPattern = parsePatternString(pString);
            if(newPattern.length >= 2) {
                patterns['pill'] = newPattern;
                // pillOverlay ya visible via CSS has-pill — solo rellenamos datos
            }
            pillGift.init(newPattern.length >= 2 ? newPattern : [], to);
            window._pillInfo = { p: pString, phases: newPattern };
            // Dirección limpia: al recargar no vuelve a salir el sobre (el enlace de WhatsApp sigue entero)
            try { history.replaceState(null, '', location.pathname); } catch (e) {}
        }
    });

    // --- AVISO DE MUDANZA: app instalada desde web-pranayama.vercel.app (no la TWA de Play Store) ---
    (function showMoveNotice() {
        try {
            // App instalada en cualquier dirección de Vercel (dominio viejo o URL de un despliegue concreto)
            if (!location.hostname.endsWith('.vercel.app')) return;
            const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
            if (!standalone || sessionStorage.getItem('respira_twa') === '1') return;
            const until = parseInt(localStorage.getItem('respira_move_later') || '0', 10);
            if (Date.now() < until) return;
            setTimeout(() => { const n = document.getElementById('moveNotice'); if (n) n.style.display = 'block'; }, 1500);
        } catch (e) {}
    })();
    function dismissMoveNotice() {
        document.getElementById('moveNotice').style.display = 'none';
        try { localStorage.setItem('respira_move_later', String(Date.now() + 3 * 24 * 3600 * 1000)); } catch (e) {}   // vuelve en 3 días
    }
    window.dismissMoveNotice = dismissMoveNotice;

    // --- CIERRE DE PÍLDORA ---
    function isAppInstalled() {
        return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
            || playAppInstalled || localStorage.getItem('respira_installed') === '1';
    }
    function openPillEnd(cycles) {
        const info = window._pillInfo || { phases: patterns['pill'] || [] };
        const n = cycles || 0;
        document.getElementById('pillEndSummary').textContent =
            n > 0 ? `Has respirado ${n} ${n === 1 ? 'ciclo' : 'ciclos'}` : 'Tu píldora de respiración';
        document.getElementById('pillEndSteps').innerHTML = (info.phases || []).map(ph => {
            const verbo = ph.t.charAt(0) + ph.t.slice(1).toLowerCase();
            const bg = ph.y === 'rise' ? '#c5e1a5' : ph.y === 'fall' ? '#bbdefb' : '#ffe0b2';
            return `<span class="pill-end-step" style="background:${bg}">${verbo} ${ph.b}</span>`;
        }).join('');
        let installed = false;
        try { installed = isAppInstalled(); } catch (e) {}
        document.getElementById('pillEndInstall').style.display = installed ? 'none' : '';
        els.menu.style.display = 'none';
        exitPillFullscreen();                                    // al cerrar, la persona vuelve a su navegador
        document.getElementById('pillEndOverlay').style.display = 'flex';
    }
    function closePillEnd() { document.getElementById('pillEndOverlay').style.display = 'none'; }
    function pillEndAgain() { enterPillFullscreen(); closePillEnd(); start('pill'); }
    function pillEndSend() {
        closePillEnd();
        els.menu.style.display = 'flex'; els.menu.style.opacity = '1';
        openShareConfig();
        const p = window._pillInfo && window._pillInfo.p;
        if (p) els.pillPatternInput.value = p;   // propone el mismo patrón que acaba de respirar
    }
    function pillEndExplore() {
        closePillEnd();
        els.menu.style.display = 'flex'; els.menu.style.opacity = '1';
    }
    Object.assign(window, { pillEndAgain, pillEndSend, pillEndExplore });
// --- LÓGICA TRANSFORMA TUS PENSAMIENTOS ---

function openLecturaOverlay() {
    const menu = document.getElementById('selectionMenu');
    menu.style.opacity = '0';
    setTimeout(() => menu.style.display = 'none', 400);
    document.getElementById('lecturaSelectOverlay').style.display = 'flex';
    cargarLecturas();
}

// --- RINCÓN DE LECTURA VIVO: últimos artículos gratuitos (api/lecturas, con caché en Vercel) ---
let _lecturasOk = false;
const escAttr = s => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function fechaCorta(iso) {
    if (!iso) return '';
    const d = new Date(iso), dias = Math.floor((Date.now() - d) / 86400000);
    if (dias <= 0) return 'hoy';
    if (dias === 1) return 'ayer';
    if (dias < 7) return 'hace ' + dias + ' días';
    return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}
function tarjetaLectura(a, fija) {
    return `<div class="refugio-card${fija ? ' lectura-fija' : ''}">
        ${fija ? `<span class="lectura-sticker">Lo último de ${escAttr((a.autor || '').split(' ')[0])}</span>` : ''}
        <div class="refugio-title">${escAttr(a.titulo)}</div>
        <div class="refugio-author">${escAttr(a.autor)}${a.fecha ? ' · ' + fechaCorta(a.fecha) : ''}</div>
        ${a.extracto ? `<div class="refugio-excerpt">${escAttr(a.extracto)}</div>` : ''}
        <a href="${escAttr(a.link)}" target="_blank" rel="noopener noreferrer" class="refugio-btn">📖 Leer en Substack</a>
    </div>`;
}
async function cargarLecturas() {
    if (_lecturasOk) return;
    const box = document.getElementById('lecturaCards');
    if (!box) return;
    try {
        const r = await fetch('/api/lecturas');
        if (!r.ok) return;
        const d = await r.json();
        const otras = (d && d.otras) || [];
        if (!d || (!d.fija && !otras.length)) return;
        box.innerHTML = (d.fija ? tarjetaLectura(d.fija, true) : '') + otras.map(a => tarjetaLectura(a, false)).join('');
        _lecturasOk = true;
    } catch (e) { /* sin conexión: se quedan las fichas de siempre */ }
}

function closeLecturaOverlay() {
    document.getElementById('lecturaSelectOverlay').style.display = 'none';
    const menu = document.getElementById('selectionMenu');
    menu.style.display = 'flex';
    setTimeout(() => menu.style.opacity = '1', 10);
}

// --- CONSENTIMIENTO de Transforma (RGPD art. 9: lo que se escribe puede ser dato de salud) ---
// Se pide una vez y se recuerda en el dispositivo. Si cambia el aviso, subir la versión y vuelve a pedirse.
const REFRAME_CONSENT_KEY = 'respira_transforma_ok';
const REFRAME_CONSENT_V = 'v1';
let _reframeConsentSession = false;   // por si el navegador no deja guardar (incógnito estricto)
function hasReframeConsent() {
    if (_reframeConsentSession) return true;
    try {
        const v = JSON.parse(localStorage.getItem(REFRAME_CONSENT_KEY) || 'null');
        return !!(v && v.v === REFRAME_CONSENT_V);
    } catch (e) { return false; }
}
function showReframeConsent(show) {
    document.getElementById('reframeConsent').style.display = show ? 'block' : 'none';
    document.getElementById('reframeMain').style.display = show ? 'none' : 'flex';
    if (show) {
        document.getElementById('reframeConsentCheck').checked = false;
        document.getElementById('reframeConsentBtn').disabled = true;
    }
}
function acceptReframeConsent() {
    if (!document.getElementById('reframeConsentCheck').checked) return;
    _reframeConsentSession = true;
    try {
        localStorage.setItem(REFRAME_CONSENT_KEY, JSON.stringify({ v: REFRAME_CONSENT_V, fecha: new Date().toISOString() }));
    } catch (e) {}
    showReframeConsent(false);
    setTimeout(() => document.getElementById('reframeInput').focus(), 100);
}
function revokeReframeConsent(ev) {
    if (ev) ev.preventDefault();
    _reframeConsentSession = false;
    try { localStorage.removeItem(REFRAME_CONSENT_KEY); } catch (e) {}
    resetReframe();
    showReframeConsent(true);
}
function useReframeChip(el) {
    const input = document.getElementById('reframeInput');
    input.value = el.dataset.text || '';
    input.focus();
    const end = input.value.length;
    try { input.setSelectionRange(end, end); } catch (e) {}
}

// --- LA NUBECITA ---
// Saludo según la hora (modo nube)
function nubeGreeting() {
    const h = new Date().getHours();
    if (h >= 6 && h < 13) return '¿Qué te ronda hoy?';
    if (h >= 13 && h < 20) return '¿Cómo va el día?';
    return '¿Algo que no te deja descansar?';
}
// ===================== TU NUBE (acompañante) =====================
// Primer toque: se presenta y pregunta el nombre (opcional, el mismo de «Tu camino», solo en el móvil).
// Después: saludo, tu camino en una línea, «Respirar un momento» (protagonista) y «Escribir lo que siento» (Transforma).
const NUBE_HOLA_KEY = 'respira_nube_hola';
function openNube() {
    const ov = document.getElementById('nubeOverlay'); if (!ov) return openReframeOverlay(true);
    let preguntado = false; try { preguntado = localStorage.getItem(NUBE_HOLA_KEY) === '1'; } catch (e) {}
    const d = caminoLeer(), primera = !preguntado && !d.nombre;
    if (primera) nubeModoNombre(false);
    document.getElementById('nbHola').style.display = primera ? '' : 'none';
    document.getElementById('nbMain').style.display = primera ? 'none' : '';
    if (!primera) nubePintar();
    ov.style.display = 'flex'; updateNube();
    if (primera) setTimeout(() => { const i = document.getElementById('nbNombre'); if (i) i.focus(); }, 150);
}
function closeNube() { const ov = document.getElementById('nubeOverlay'); if (ov) ov.style.display = 'none'; }
function nubePintar(recien) {
    const st = caminoStats(), h = new Date().getHours();
    const saludo = h >= 6 && h < 13 ? 'Buenos días' : h >= 13 && h < 21 ? 'Buenas tardes' : 'Buenas noches';
    const n = st.d.nombre ? escAttr(st.d.nombre) : '';
    // El nombre se puede tocar para cambiarlo (o ponerlo si no lo diste)
    const nm = n ? `<button class="nb-nm" onclick="nubeEditarNombre()" aria-label="Cambiar tu nombre">${n}</button>` : '';
    document.getElementById('nbSaludo').innerHTML = n ? `${recien ? 'Encantada' : saludo}, ${nm} 🌿`
        : `${saludo} 🌿<br><button class="nb-nm nb-ask" onclick="nubeEditarNombre()">¿Cómo te llamas?</button>`;
    const hoy = st.porDia[diaKey(new Date())];
    document.getElementById('nbSub').textContent = hoy ? 'Ya respiraste hoy ✨ ¿Otro momento?' : '¿Respiramos un momento?';
    const min = Math.round(st.minSemana);
    // Sin sesiones no hay camino que enseñar: la línea aparece tras la primera respiración (solo datos)
    document.getElementById('nbCamBtn').style.display = st.sesiones ? '' : 'none';
    document.getElementById('nbCam').innerHTML = st.racha ? `🌱 <b>${st.racha} ${st.racha === 1 ? 'día' : 'días seguidos'}</b> · ${min} min`
        : `🌱 <b>${min} min</b> esta semana`;
}
let _nbEditar = false;
function nubeModoNombre(editar) {
    _nbEditar = editar; const d = caminoLeer(), set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('nbHolaT', editar ? '¿Cómo quieres que te llame?' : '¡Hola! Soy tu nube');
    document.getElementById('nbHolaS').style.display = editar ? 'none' : '';
    document.querySelector('#nbHola .nb-q').style.display = editar ? 'none' : '';
    set('nbGo', editar ? 'Guardar' : 'Encantada →');
    set('nbSkip', editar ? (d.nombre ? 'Quitar mi nombre' : 'Cancelar') : 'Prefiero no decirlo');
    document.getElementById('nbNombre').value = editar ? (d.nombre || '') : '';
}
function nubeEditarNombre() {
    nubeModoNombre(true);
    document.getElementById('nbMain').style.display = 'none'; document.getElementById('nbHola').style.display = '';
    setTimeout(() => { const i = document.getElementById('nbNombre'); if (i) { i.focus(); i.select(); } }, 100);
}
function nubeVolverMain(recien) {
    try { localStorage.setItem(NUBE_HOLA_KEY, '1'); } catch (e) {}
    document.getElementById('nbHola').style.display = 'none'; document.getElementById('nbMain').style.display = ''; nubePintar(recien);
}
function nubeGuardarNombre() {
    const v = (document.getElementById('nbNombre').value || '').trim().slice(0, 24);
    if (!v) return nubeSaltarNombre();
    const d = caminoLeer(), nuevo = v !== d.nombre; d.nombre = v; caminoEscribir(d);
    nubeVolverMain(nuevo);
}
function nubeSaltarNombre() {
    if (_nbEditar) { const d = caminoLeer(); if (d.nombre) { d.nombre = ''; caminoEscribir(d); } }   // «Quitar mi nombre» / vaciar
    nubeVolverMain(false);
}
function nubeRespirar() {
    closeNube(); _fromHome = true; start('5-5');
    setTimeout(() => { try { setCycleTarget(12); } catch (e) {} }, 250);   // 12 × 10 s = 2 minutos
}
function nubeRespiroHoy() { try { const k = diaKey(new Date()); return caminoLeer().s.some(x => x.d === k); } catch (e) { return false; } }
// «Solo necesito calmarme»: respiración coherente 5-5, sin IA y sin enviar nada
function nubeCalm() {
    // Igual que Transforma: primero la tarjeta (qué vas a respirar y con qué frase); empiezas tú. Sin IA.
    _lastReframeData = { structured: true, calm: true, pattern: 'evitación', thought: '',
        opening: '', points: [], closing: '',
        breath: { key: '5-5', technique: 'Coherencia', rhythm: '5-5',
                  reason: 'Inhala y exhala al mismo ritmo, sin retener. Es la forma más suave de volver a la calma.' },
        frase: pickFrase('inicio') };   // de la colección, sin IA
    document.getElementById('reframeConsent').style.display = 'none';   // no se envía nada: no hace falta permiso
    document.getElementById('reframeMain').style.display = 'flex';
    const rfLabel = document.querySelector('#reframeResult .reframe-label');
    if (rfLabel) rfLabel.textContent = '✦ Un momento de calma';
    document.getElementById('reframeText').innerHTML = renderStructuredReframe(_lastReframeData);
    document.getElementById('reframeResult').classList.add('visible');
    document.getElementById('reframeError').classList.remove('visible');
    ['reframeInput', 'reframeBtn', 'reframeChips', 'reframeTrust', 'reframeShareBtn', 'reframeDownloadBtn', 'reframeCheckin']
        .forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
    const nb = document.getElementById('reframeNewBtn'); if (nb) { nb.textContent = '✍️ Prefiero escribir lo que siento'; nb.style.display = 'block'; }
    const res = document.getElementById('reframeResult');
    if (res && res.scrollIntoView) res.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
// La nube solo aparece cuando no hay una sesión ni una pantalla «de momento especial» encima
const NUBE_HIDE_ON = ['reframeOverlay', 'pillOverlay', 'pillEndOverlay', 'psOverlay', 'loadingOverlay', 'guideOverlay',
    'nadiInfoOverlay', 'cycleTargetOverlay', 'focusSessionOverlay', 'focusPadOverlay', 'shareModal',
    'shareConfigOverlay', 'customOverlay', 'moveNotice', 'pildoraOverlay', 'cieloSemanaOverlay', 'caminoOverlay', 'nubeOverlay'];
function updateNube() {
    const fab = document.getElementById('nubeFab');
    if (!fab) return;
    let show = !(typeof state !== 'undefined' && state.run);
    if (show) for (const id of NUBE_HIDE_ON) {
        const el = document.getElementById(id);
        if (el && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden') { show = false; break; }
    }
    fab.style.display = show ? 'block' : 'none';
    if (show) fab.classList.toggle('hoy', nubeRespiroHoy());   // estrellita: ya respiraste hoy
}
setInterval(updateNube, 600);
document.addEventListener('DOMContentLoaded', () => {
    const ov = document.getElementById('reframeOverlay');
    // En modo nube, tocar fuera del panel lo cierra
    if (ov) ov.addEventListener('click', e => { if (ov.classList.contains('as-sheet') && e.target === ov) closeReframeOverlay(); });
});

function openReframeOverlay(asSheet) {
    const overlay = document.getElementById('reframeOverlay');
    if (overlay) {
        overlay.classList.toggle('as-sheet', !!asSheet);
        _reframeOrigin = null;
        document.getElementById('reframeTitle').textContent = asSheet ? nubeGreeting() : 'Transforma tus Pensamientos';
        overlay.style.display = 'flex';
        updateNube();
        resetReframe();
        const ok = hasReframeConsent();
        showReframeConsent(!ok);
        if (ok) setTimeout(() => document.getElementById('reframeInput').focus(), 100);
    }
}

function closeReframeOverlay() {
    const overlay = document.getElementById('reframeOverlay');
    if (overlay) overlay.style.display = 'none';
}

function resetReframe() {
    document.getElementById('reframeInput').value = '';
    document.getElementById('reframeInput').style.display = 'block';
    document.getElementById('reframeBtn').style.display = 'block';
    document.getElementById('reframeBtn').disabled = false;
    document.getElementById('reframeBtn').textContent = 'Transformar';
    document.getElementById('reframeSpinner').classList.remove('visible');
    document.getElementById('reframeResult').classList.remove('visible');
    document.getElementById('reframeError').classList.remove('visible');
    document.getElementById('reframeNewBtn').style.display = 'none';
    document.getElementById('reframeShareBtn').style.display = 'none';
    document.getElementById('reframeDownloadBtn').style.display = 'none';
    const _sh = document.getElementById('reframeSaveHint'); if (_sh) _sh.style.display = 'none';
    document.getElementById('reframeCheckin').style.display = 'none';
    document.getElementById('reframeTitle').style.display = '';
    document.getElementById('reframeChips').style.display = '';
    document.getElementById('reframeTrust').style.display = '';
    const _os = document.getElementById('reframeOpenSaved'); if (_os) _os.style.display = '';
    document.getElementById('reframeInput').focus();
}

let _lastReframeData = null;

// Texto del reencuadre (sin lo que escribió la persona: eso solo va en su propia descarga)
function reframeAsText(d) {
    const lines = [];
    if (d.opening) lines.push(d.opening);
    if (d.points && d.points.length) d.points.forEach(p => lines.push('• ' + p));
    if (d.closing) lines.push('\n' + d.closing);
    if (d.breath && d.breath.technique) {
        lines.push('\n🌬 ' + d.breath.technique + ' · ' + d.breath.rhythm);
        if (d.frase) lines.push('«' + d.frase + '»');
        // Enlace a la misma respiración (píldora sin nombre) para repetirla o regalarla
        try {
            const key = d.breath.key || BREATH_PATTERN_MAP[d.pattern] || 'box';
            const p = ({ box: '4-4-4-4', nadi: '4-2-4' })[key] || key;
            lines.push('Respíralo aquí: ' + pillShareInfo(p, 'Amigo').finalUrl);
        } catch (e) {}
    }
    return lines.join('\n').replace(/\*([^*]+)\*/g, '$1');   // sin los asteriscos de la cursiva
}

// Descarga un .txt generado en el propio dispositivo (no pasa por ningún servidor).
function downloadReframe() {
    if (!_lastReframeData) return;
    const d = _lastReframeData;
    const now = new Date();
    const fecha = now.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    const parts = ['Respira · Mi reencuadre', fecha, ''];
    if (d.thought) parts.push('Lo que escribí:', d.thought, '');
    parts.push('Nueva perspectiva:', reframeAsText(d));
    const feelTxt = { mejor: 'mejor', igual: 'igual', peor: 'peor' }[d.checkin];
    if (feelTxt) parts.push('', 'Después de respirar: me he quedado ' + feelTxt + '.');
    parts.push('', '—', 'respirabien.app');
    const text = parts.join('\r\n').replace(/\r?\n/g, '\r\n');   // saltos de línea que entiende también el Bloc de notas
    const blob = new Blob(['\uFEFF' + text], { type: 'text/plain;charset=utf-8' });   // BOM: tildes bien en Windows
    const pad = n => String(n).padStart(2, '0');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `respira-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    // Cómo encontrarlo después (la mayoría no sabe dónde va una descarga en el móvil)
    const ua = navigator.userAgent || '';
    const donde = /android/i.test(ua) ? 'En el móvil: app <b>Archivos</b> › <b>Descargas</b>.'
        : /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? 'En el iPhone: app <b>Archivos</b> › <b>Descargas</b> (o «En mi iPhone»).'
        : 'Lo encontrarás en tu carpeta <b>Descargas</b>.';
    const hint = document.getElementById('reframeSaveHint');
    if (hint) { hint.innerHTML = '✓ Guardado como <b>' + a.download + '</b><br>' + donde; hint.style.display = 'block'; }
}

function shareReframe() {
    if (!_lastReframeData) return;
    const text = reframeAsText(_lastReframeData);

    if (navigator.share) {
        navigator.share({ title: 'Mi reencuadre · Respira', text }).catch(() => {});
    } else {
        // Sin compartir nativo: se copia y se confirma en el propio botón
        navigator.clipboard.writeText(text).then(() => {
            const btn = document.getElementById('reframeShareBtn');
            btn.textContent = '✓ Copiado';
            setTimeout(() => btn.textContent = '↑ Compartir', 2000);
        }).catch(() => {});
    }
}

// Mapa patrón ACT → clave de patrón respiratorio disponible en la app
const BREATH_PATTERN_MAP = {
    'fusión':       'box',
    'rumia':        '4-7-8b',
    'anticipación': '4-4-6-2',
    'evitación':    '5-5',
    'autocrítica':  'nadi',
};

let _fromReframe = false;

let _lastBreathKey = 'box';

// Pantallas «de fondo» desde las que se puede abrir la nube: al respirar se cierran y al terminar se vuelve a ellas
const REFRAME_BASES = ['breathingOverlay', 'lecturaSelectOverlay', 'focusSelectOverlay', 'focusnautOverlay'];
let _reframeOrigin = null;
function restoreReframeOrigin() {
    const menu = document.getElementById('selectionMenu');
    if (_reframeOrigin === 'breathingOverlay') { openBreathingOverlay(); return; }
    menu.style.display = 'flex'; menu.style.opacity = '1';
    if (_reframeOrigin) { const e = document.getElementById(_reframeOrigin); if (e) e.style.display = 'flex'; }
}

function launchBreath(patternKey) {
    const o = REFRAME_BASES.find(id => { const e = document.getElementById(id); return e && getComputedStyle(e).display !== 'none'; });
    if (o) _reframeOrigin = o;
    REFRAME_BASES.forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
    _fromReframe = true;
    _lastBreathKey = patternKey || 'box';
    closeReframeOverlay();
    if (typeof start === 'function') start(patternKey);
}

function reopenReframeOverlay(cycles) {
    const overlay = document.getElementById('reframeOverlay');
    if (!overlay) return;
    overlay.style.display = 'flex';
    // Solo se pregunta si ha respirado al menos un ciclo completo
    const checkin = document.getElementById('reframeCheckin');
    if (checkin && _lastReframeData && cycles >= 1) {
        document.querySelectorAll('#reframeCheckin .rf-feel button').forEach(b => b.classList.remove('chosen'));
        document.getElementById('reframeFeelAnswer').innerHTML = '';
        checkin.style.display = 'block';
        // Si venía de «Solo necesito calmarme» (sin texto), ocultamos caja y chips: solo la pregunta
        if (_lastReframeData.calm) ['reframeInput', 'reframeChips', 'reframeBtn', 'reframeTrust'].forEach(id => {
            const el = document.getElementById(id); if (el) el.style.display = 'none'; });
        // En la nube, al volver de respirar solo queda una pregunta: «¿Cómo te has quedado?»
        if (overlay.classList.contains('as-sheet')) document.getElementById('reframeTitle').style.display = 'none';
        overlay.scrollTop = 0;
        const sheet = document.getElementById('reframeSheet');
        if (sheet) sheet.scrollTop = 0;
    } else if (checkin) {
        checkin.style.display = 'none';
    }
}

// --- «¿Cómo te has quedado?»: respuestas escritas por nosotros (sin IA, sin enviar nada) ---
function reframeCheckin(feel) {
    try { caminoSentir(feel); } catch (e) {}
    document.querySelectorAll('#reframeCheckin .rf-feel button').forEach(b =>
        b.classList.toggle('chosen', b.dataset.feel === feel));
    if (_lastReframeData) _lastReframeData.checkin = feel;
    const other = _lastBreathKey === '5-5' ? '4-4-6-2' : '5-5';
    const html = {
        mejor: `<p>Qué bien. Esa calma también es tuya: puedes volver a ella cuando quieras.</p>
            <div class="rf-feel-actions">
                <button onclick="downloadReframe()">⬇ Guardar</button>
                <button onclick="giftReframeBreath()">🎁 Regalar esta respiración</button>
            </div>`,
        igual: `<p>A veces el cuerpo necesita un poco más de tiempo. No pasa nada.</p>
            <div class="rf-feel-actions">
                <button onclick="launchBreath('${_lastBreathKey}')">🔁 Repetir unos minutos más</button>
                <button onclick="launchBreath('${other}')">🌬️ Probar otra respiración</button>
                <button onclick="reframeWriteAgain('Sigo sintiendo ')">✍️ Escribir lo que queda</button>
            </div>`,
        peor: `<p>Gracias por decírmelo. No tienes que poder con todo tú solo/a.</p>
            <div class="rf-feel-actions">
                <button onclick="reframeWriteAgain('Ahora mismo ')">✍️ Contar qué está pasando</button>
                <button onclick="launchBreath('5-5')">🌬️ Una respiración lenta y sencilla</button>
            </div>
            <p class="rf-help">Hablar con alguien de confianza o con tu centro de salud también ayuda.<br>
            Si te sientes desbordado/a o tienes pensamientos de hacerte daño: <a href="tel:024">024</a> (gratuito, 24&nbsp;h) · emergencia: <a href="tel:112">112</a></p>`,
    }[feel] || '';
    document.getElementById('reframeFeelAnswer').innerHTML = html;
}
function reframeWriteAgain(prefix) {
    resetReframe();
    const input = document.getElementById('reframeInput');
    input.value = prefix || '';
    input.focus();
    try { input.setSelectionRange(input.value.length, input.value.length); } catch (e) {}
}
function giftReframeBreath() {
    const p = ({ box: '4-4-4-4', nadi: '4-2-4' })[_lastBreathKey] || _lastBreathKey;
    closeReframeOverlay();
    openShareConfig();
    els.pillPatternInput.value = p;
    scheduleCoverWarm();
}

function renderStructuredReframe(data) {
    let html = '';
    // Apertura — Cinzel, color accent
    if (data.opening) {
        html += `<p class="rf-opening">${escapeHtml(data.opening)}</p>`;
    }
    // Puntos — bullets con dot de color
    if (data.points && data.points.length) {
        data.points.forEach(p => {
            html += `<div class="rf-bullet"><span class="rf-bullet-dot">•</span><span>${applyInlineMarkdown(escapeHtml(p))}</span></div>`;
        });
    }
    // Cierre — cursiva sutil
    if (data.closing) {
        html += `<p class="rf-closing">${applyInlineMarkdown(escapeHtml(data.closing))}</p>`;
    }
    // Sugerencia respiratoria — al final, tras leer la respuesta completa
    if (data.breath && data.breath.technique) {
        const patternKey = (data.breath.key && patterns[data.breath.key]) ? data.breath.key : (BREATH_PATTERN_MAP[data.pattern] || 'box');
        html += `
        <div class="rf-breath">
            <div class="rf-breath-header">
                <span class="rf-breath-title">🌬 ${escapeHtml(data.breath.technique)}</span>
                <span class="rf-breath-rhythm">${escapeHtml(data.breath.rhythm)}</span>
            </div>
            <p class="rf-breath-reason">${escapeHtml(data.breath.reason)}</p>
            ${data.frase ? `<p class="rf-breath-frase">${escapeHtml(data.frase).replace('. ', '.<br>')}</p><p class="rf-breath-frase-note">Te acompañará mientras respiras</p>` : ''}
            <button class="rf-breath-btn" onclick="launchBreath('${patternKey}')">Respirar ahora →</button>
        </div>`;
    }
    return html;
}

// Respuesta ante riesgo: mensaje cálido + recursos de ayuda (España), sin respiración ni compartir
function renderCrisis(data) {
    return `
    <div class="rf-crisis">
        <p class="rf-opening">${escapeHtml(data.opening || '')}</p>
        <p class="rf-crisis-text">Si estás pensando en hacerte daño o en quitarte la vida, por favor habla ahora con alguien:</p>
        <a class="rf-crisis-btn" href="tel:024">Llamar al 024 <small>Línea de atención a la conducta suicida · 24 h · gratuita</small></a>
        <a class="rf-crisis-btn rf-crisis-btn--urgent" href="tel:112">Llamar al 112 <small>Si estás en peligro inmediato</small></a>
        <p class="rf-crisis-note">También puedes escribir o llamar a alguien de confianza ahora mismo. Si no estás en España, contacta con los servicios de emergencia de tu país.</p>
    </div>`;
}

function escapeHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function applyInlineMarkdown(str) {
    return str
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

function formatReframe(text) {
    // Seguridad HTML
    let t = text
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // Markdown inline
    t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\*(.+?)\*/g, '<em>$1</em>');
    // Procesar línea a línea
    const lines = t.split('\n');
    let html = '';
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        if (/^[•\-\u2013]\s+/.test(trimmed)) {
            // Bullet — div con punto de color
            const body = trimmed.replace(/^[•\-\u2013]\s+/, '');
            html += `<div class="rf-bullet"><span class="rf-bullet-dot">•</span><span>${body}</span></div>`;
        } else {
            html += `<p>${trimmed}</p>`;
        }
    }
    return html;
}

async function reframeThought() {
    const input = document.getElementById('reframeInput');
    const thought = input.value.trim();

    if (!thought) {
        input.focus();
        return;
    }
    // Nunca se envía nada sin permiso
    if (!hasReframeConsent()) { showReframeConsent(true); return; }

    const btn      = document.getElementById('reframeBtn');
    const spinner  = document.getElementById('reframeSpinner');
    const result   = document.getElementById('reframeResult');
    const errorEl  = document.getElementById('reframeError');
    const newBtn   = document.getElementById('reframeNewBtn');
    const textEl   = document.getElementById('reframeText');

    // Estado: cargando
    btn.disabled = true;
    btn.textContent = 'Transformando…';
    spinner.classList.add('visible');
    result.classList.remove('visible');
    errorEl.classList.remove('visible');

    try {
        const response = await fetch('/api/reframe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ thought })
        });

        const data = await response.json();

        if (!response.ok) {
            const e = new Error(data.error || 'Error desconocido');
            e.userMessage = (response.status === 429 || response.status === 413) ? data.error : null;
            throw e;
        }

        // Mostrar resultado — crisis, estructurado (JSON) o fallback texto plano
        const rfLabel = document.querySelector('#reframeResult .reframe-label');
        if (rfLabel) rfLabel.textContent = data.crisis ? '✦ Aquí contigo' : '✦ Nueva perspectiva';
        if (data.crisis) {
            _lastReframeData = null;
            textEl.innerHTML = renderCrisis(data);
        } else if (data.structured) {
            _lastReframeData = Object.assign({}, data, { thought });
            try { caminoReflexion(); } catch (e) {}
            textEl.innerHTML = renderStructuredReframe(data);
        } else {
            _lastReframeData = null;
            textEl.innerHTML = formatReframe(data.reframed || '');
        }
        result.classList.add('visible');
        input.style.display = 'none';
        btn.style.display = 'none';
        document.getElementById('reframeChips').style.display = 'none';
        document.getElementById('reframeTrust').style.display = 'none';
        newBtn.textContent = '→ Transformar otro pensamiento';
        newBtn.style.display = 'block';
        // En crisis no se ofrece compartir: el foco es pedir ayuda
        document.getElementById('reframeShareBtn').style.display = data.crisis ? 'none' : 'block';
        document.getElementById('reframeDownloadBtn').style.display = (data.crisis || !data.structured) ? 'none' : 'block';

    } catch (err) {
        console.error('Reframe error:', err);
        errorEl.textContent = err.userMessage || 'Algo ha ido mal. Comprueba tu conexión e inténtalo de nuevo.';
        errorEl.classList.add('visible');
        btn.disabled = false;
        btn.textContent = 'Transformar';
    } finally {
        spinner.classList.remove('visible');
    }
}

// --- ABRIR UNA REFLEXIÓN GUARDADA (.txt de «⬇ Guardar») ---
// Se lee en el propio dispositivo: no se sube a ningún sitio ni se usa la IA.
const RHYTHM_TO_KEY = { '4-4-4-4': 'box', '4-7-8': '4-7-8b', '4-7-8b': '4-7-8b', '4-4-6-2': '4-4-6-2', '5-5': '5-5', '4-2-4': 'nadi', '4-4-4': 'nadi' };
const KEY_TO_NAME = { 'suave': ['Respira suave', '3-5'], 'abeja': ['Zumbido de abeja', '4-6'], 'tos': ['Cuando llega la tos', '2-4'], 'box': ['Cuadrada · Enfoque', '4-4-4-4'], '4-7-8b': ['Pausa relajante', '4-7-8'], '4-4-6-2': ['Relax profundo', '4-4-6-2'], '5-5': ['Coherencia', '5-5'], 'nadi': ['Nadi Shodhana', '4-2-4'] };

function parseSavedReframe(text) {
    const L = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
    if (!/^Respira\b/.test(L[0] || '')) return null;
    const iThought = L.indexOf('Lo que escribí:'), iNew = L.indexOf('Nueva perspectiva:');
    if (iNew < 0) return null;
    let iEnd = L.findIndex((l, i) => i > iNew && l.trim() === '—'); if (iEnd < 0) iEnd = L.length;
    const d = { structured: true, saved: true, fecha: (L[1] || '').trim(), pattern: '', opening: '', points: [], closing: '', breath: null, frase: '',
                thought: iThought >= 0 ? L.slice(iThought + 1, iNew).join('\n').trim() : '' };
    const before = [], after = [];
    let seenBreath = false;
    for (const raw of L.slice(iNew + 1, iEnd)) {
        const l = raw.trim();
        let m;
        if (!l || /^Respíralo aquí:/i.test(l)) continue;
        if (l.startsWith('🌬')) {
            const body = l.replace(/^🌬\s*/, ''); const k = body.lastIndexOf(' · ');
            const technique = k > 0 ? body.slice(0, k).trim() : body, rhythm = k > 0 ? body.slice(k + 3).trim() : '';
            let key = RHYTHM_TO_KEY[rhythm] || Object.keys(KEY_TO_NAME).find(x => KEY_TO_NAME[x][0] === technique) || 'box';
            d.breath = { key, technique: KEY_TO_NAME[key][0], rhythm: KEY_TO_NAME[key][1], reason: '' };
            seenBreath = true; continue;
        }
        if ((m = l.match(/^«(.+)»$/))) { d.frase = m[1]; continue; }
        if ((m = l.match(/^Después de respirar: me he quedado (\w+)/))) { d.checkinPrev = m[1]; continue; }
        (seenBreath ? after : before).push(l);
    }
    // Antes de la respiración: apertura, viñetas «• » y cierre
    let i = 0;
    if (before[i] && !before[i].startsWith('• ')) d.opening = before[i++];
    while (before[i] && before[i].startsWith('• ')) d.points.push(before[i++].slice(2));
    d.closing = before.slice(i).join(' ');
    if (!d.opening && !d.points.length && !d.breath) return null;
    if (!d.opening && !d.points.length) d.calm = true;
    if (d.breath && !d.frase) d.frase = pickFrase('medio');   // archivos de antes de tener frase: le ponemos una de la colección
    return d;
}

function openSavedReframe(input) {
    const file = input.files && input.files[0];
    input.value = '';                                  // para poder abrir el mismo archivo otra vez
    if (!file) return;
    const errorEl = document.getElementById('reframeError');
    const fail = msg => {
        document.getElementById('reframeConsent').style.display = 'none';
        document.getElementById('reframeMain').style.display = 'flex';
        errorEl.textContent = msg; errorEl.classList.add('visible');
    };
    if (file.size > 60000) { fail('Ese archivo es demasiado grande para ser una reflexión de Respira.'); return; }
    const reader = new FileReader();
    reader.onload = () => {
        const d = parseSavedReframe(String(reader.result || ''));
        if (!d) { fail('Este archivo no parece una reflexión guardada con Respira. Busca uno que empiece por «respira-».'); return; }
        _lastReframeData = d;
        document.getElementById('reframeConsent').style.display = 'none';   // leer un archivo propio no envía nada
        document.getElementById('reframeMain').style.display = 'flex';
        const rfLabel = document.querySelector('#reframeResult .reframe-label');
        if (rfLabel) rfLabel.textContent = '✦ Tu reflexión' + (d.fecha ? ' · ' + d.fecha : '');
        let html = '';
        if (d.thought) html += `<div class="rf-saved-thought"><span>Lo que escribiste</span><p>${escapeHtml(d.thought).replace(/\n/g, '<br>')}</p></div>`;
        html += renderStructuredReframe(d);
        document.getElementById('reframeText').innerHTML = html;
        document.getElementById('reframeResult').classList.add('visible');
        errorEl.classList.remove('visible');
        ['reframeInput', 'reframeBtn', 'reframeChips', 'reframeTrust', 'reframeCheckin', 'reframeOpenSaved']
            .forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
        const nb = document.getElementById('reframeNewBtn'); if (nb) { nb.textContent = '✍️ Escribir algo nuevo'; nb.style.display = 'block'; }
        document.getElementById('reframeShareBtn').style.display = d.calm ? 'none' : 'block';
        document.getElementById('reframeDownloadBtn').style.display = 'none';   // ya lo tienes guardado
        const res = document.getElementById('reframeResult');
        if (res && res.scrollIntoView) res.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
    reader.onerror = () => fail('No he podido leer ese archivo.');
    reader.readAsText(file, 'utf-8');
}

// ===================== CIELO DE HOY (luna, sol, fecha y lugar) =====================
// Todo se calcula en el propio dispositivo: no se consulta ningún servicio ni sale ningún dato.
const CIELO_TZ = 'Africa/Abidjan|CI|5.3|-4;Africa/Accra|GH|5.5|-0.2;Africa/Addis_Ababa|ET|9|38.7;Africa/Algiers|DZ|36.8|3;Africa/Asmara|ER|15.3|38.9;Africa/Asmera|ER|15.3|38.9;Africa/Bamako|ML|12.7|-8;Africa/Bangui|CF|4.4|18.6;Africa/Banjul|GM|13.5|-16.6;Africa/Bissau|GW|11.8|-15.6;Africa/Blantyre|MW|-15.8|35;Africa/Brazzaville|CG|-4.3|15.3;Africa/Bujumbura|BI|-3.4|29.4;Africa/Cairo|EG|30.1|31.2;Africa/Casablanca|MA|33.6|-7.6;Africa/Ceuta|ES|35.9|-5.3;Africa/Conakry|GN|9.5|-13.7;Africa/Dakar|SN|14.7|-17.4;Africa/Dar_es_Salaam|TZ|-6.8|39.3;Africa/Djibouti|DJ|11.6|43.1;Africa/Douala|CM|4|9.7;Africa/El_Aaiun|EH|27.1|-13.2;Africa/Freetown|SL|8.5|-13.2;Africa/Gaborone|BW|-24.6|25.9;Africa/Harare|ZW|-17.8|31.1;Africa/Johannesburg|ZA|-26.2|28;Africa/Juba|SS|4.8|31.6;Africa/Kampala|UG|0.3|32.4;Africa/Khartoum|SD|15.6|32.5;Africa/Kigali|RW|-1.9|30.1;Africa/Kinshasa|CD|-4.3|15.3;Africa/Lagos|NG|6.5|3.4;Africa/Libreville|GA|0.4|9.4;Africa/Lome|TG|6.1|1.2;Africa/Luanda|AO|-8.8|13.2;Africa/Lubumbashi|CD|-11.7|27.5;Africa/Lusaka|ZM|-15.4|28.3;Africa/Malabo|GQ|3.8|8.8;Africa/Maputo|MZ|-26|32.6;Africa/Maseru|LS|-29.5|27.5;Africa/Mbabane|SZ|-26.3|31.1;Africa/Mogadishu|SO|2.1|45.4;Africa/Monrovia|LR|6.3|-10.8;Africa/Nairobi|KE|-1.3|36.8;Africa/Ndjamena|TD|12.1|15.1;Africa/Niamey|NE|13.5|2.1;Africa/Nouakchott|MR|18.1|-15.9;Africa/Ouagadougou|BF|12.4|-1.5;Africa/Porto-Novo|BJ|6.5|2.6;Africa/Sao_Tome|ST|0.3|6.7;Africa/Timbuktu|ML|12.7|-8;Africa/Tripoli|LY|32.9|13.2;Africa/Tunis|TN|36.8|10.2;Africa/Windhoek|NA|-22.6|17.1;America/Adak|US|51.9|-176.7;America/Anchorage|US|61.2|-149.9;America/Anguilla|AI|18.2|-63.1;America/Antigua|AG|17.1|-61.8;America/Araguaina|BR|-7.2|-48.2;America/Argentina/Buenos_Aires|AR|-34.6|-58.5;America/Argentina/Catamarca|AR|-28.5|-65.8;America/Argentina/ComodRivadavia|AR|-28.5|-65.8;America/Argentina/Cordoba|AR|-31.4|-64.2;America/Argentina/Jujuy|AR|-24.2|-65.3;America/Argentina/La_Rioja|AR|-29.4|-66.8;America/Argentina/Mendoza|AR|-32.9|-68.8;America/Argentina/Rio_Gallegos|AR|-51.6|-69.2;America/Argentina/Salta|AR|-24.8|-65.4;America/Argentina/San_Juan|AR|-31.5|-68.5;America/Argentina/San_Luis|AR|-33.3|-66.3;America/Argentina/Tucuman|AR|-26.8|-65.2;America/Argentina/Ushuaia|AR|-54.8|-68.3;America/Aruba|AW|12.5|-70;America/Asuncion|PY|-25.3|-57.7;America/Atikokan|CA|48.8|-91.6;America/Atka|US|51.9|-176.7;America/Bahia|BR|-13|-38.5;America/Bahia_Banderas|MX|20.8|-105.2;America/Barbados|BB|13.1|-59.6;America/Belem|BR|-1.4|-48.5;America/Belize|BZ|17.5|-88.2;America/Blanc-Sablon|CA|51.4|-57.1;America/Boa_Vista|BR|2.8|-60.7;America/Bogota|CO|4.6|-74.1;America/Boise|US|43.6|-116.2;America/Buenos_Aires|AR|-34.6|-58.5;America/Cambridge_Bay|CA|69.1|-105.1;America/Campo_Grande|BR|-20.4|-54.6;America/Cancun|MX|21.1|-86.8;America/Caracas|VE|10.5|-66.9;America/Catamarca|AR|-28.5|-65.8;America/Cayenne|GF|4.9|-52.3;America/Cayman|KY|19.3|-81.4;America/Chicago|US|41.9|-87.7;America/Chihuahua|MX|28.6|-106.1;America/Ciudad_Juarez|MX|31.7|-106.5;America/Coral_Harbour|CA|48.8|-91.6;America/Cordoba|AR|-31.4|-64.2;America/Costa_Rica|CR|9.9|-84.1;America/Coyhaique|CL|-45.6|-72.1;America/Creston|CA|49.1|-116.5;America/Cuiaba|BR|-15.6|-56.1;America/Curacao|CW|12.2|-69;America/Danmarkshavn|GL|76.8|-18.7;America/Dawson|CA|64.1|-139.4;America/Dawson_Creek|CA|55.8|-120.2;America/Denver|US|39.7|-105;America/Detroit|US|42.3|-83;America/Dominica|DM|15.3|-61.4;America/Edmonton|CA|53.5|-113.5;America/Eirunepe|BR|-6.7|-69.9;America/El_Salvador|SV|13.7|-89.2;America/Ensenada|MX|32.5|-117;America/Fort_Nelson|CA|58.8|-122.7;America/Fort_Wayne|US|39.8|-86.2;America/Fortaleza|BR|-3.7|-38.5;America/Glace_Bay|CA|46.2|-60;America/Godthab|GL|64.2|-51.7;America/Goose_Bay|CA|53.3|-60.4;America/Grand_Turk|TC|21.5|-71.1;America/Grenada|GD|12.1|-61.8;America/Guadeloupe|GP|16.2|-61.5;America/Guatemala|GT|14.6|-90.5;America/Guayaquil|EC|-2.2|-79.8;America/Guyana|GY|6.8|-58.2;America/Halifax|CA|44.6|-63.6;America/Havana|CU|23.1|-82.4;America/Hermosillo|MX|29.1|-111;America/Indiana/Indianapolis|US|39.8|-86.2;America/Indiana/Knox|US|41.3|-86.6;America/Indiana/Marengo|US|38.4|-86.3;America/Indiana/Petersburg|US|38.5|-87.3;America/Indiana/Tell_City|US|38|-86.8;America/Indiana/Vevay|US|38.7|-85.1;America/Indiana/Vincennes|US|38.7|-87.5;America/Indiana/Winamac|US|41.1|-86.6;America/Indianapolis|US|39.8|-86.2;America/Inuvik|CA|68.3|-133.7;America/Iqaluit|CA|63.7|-68.5;America/Jamaica|JM|18|-76.8;America/Jujuy|AR|-24.2|-65.3;America/Juneau|US|58.3|-134.4;America/Kentucky/Louisville|US|38.3|-85.8;America/Kentucky/Monticello|US|36.8|-84.8;America/Knox_IN|US|41.3|-86.6;America/Kralendijk|BQ|12.2|-68.3;America/La_Paz|BO|-16.5|-68.2;America/Lima|PE|-12.1|-77;America/Los_Angeles|US|34.1|-118.2;America/Louisville|US|38.3|-85.8;America/Lower_Princes|SX|18.1|-63;America/Maceio|BR|-9.7|-35.7;America/Managua|NI|12.2|-86.3;America/Manaus|BR|-3.1|-60;America/Marigot|MF|18.1|-63.1;America/Martinique|MQ|14.6|-61.1;America/Matamoros|MX|25.8|-97.5;America/Mazatlan|MX|23.2|-106.4;America/Mendoza|AR|-32.9|-68.8;America/Menominee|US|45.1|-87.6;America/Merida|MX|21|-89.6;America/Metlakatla|US|55.1|-131.6;America/Mexico_City|MX|19.4|-99.2;America/Miquelon|PM|47|-56.3;America/Moncton|CA|46.1|-64.8;America/Monterrey|MX|25.7|-100.3;America/Montevideo|UY|-34.9|-56.2;America/Montreal|CA|43.6|-79.4;America/Montserrat|MS|16.7|-62.2;America/Nassau|BS|25.1|-77.3;America/New_York|US|40.7|-74;America/Nipigon|CA|43.6|-79.4;America/Nome|US|64.5|-165.4;America/Noronha|BR|-3.9|-32.4;America/North_Dakota/Beulah|US|47.3|-101.8;America/North_Dakota/Center|US|47.1|-101.3;America/North_Dakota/New_Salem|US|46.8|-101.4;America/Nuuk|GL|64.2|-51.7;America/Ojinaga|MX|29.6|-104.4;America/Panama|PA|9|-79.5;America/Pangnirtung|CA|63.7|-68.5;America/Paramaribo|SR|5.8|-55.2;America/Phoenix|US|33.4|-112.1;America/Port-au-Prince|HT|18.5|-72.3;America/Port_of_Spain|TT|10.7|-61.5;America/Porto_Acre|BR|-10|-67.8;America/Porto_Velho|BR|-8.8|-63.9;America/Puerto_Rico|PR|18.5|-66.1;America/Punta_Arenas|CL|-53.1|-70.9;America/Rainy_River|CA|49.9|-97.2;America/Rankin_Inlet|CA|62.8|-92.1;America/Recife|BR|-8.1|-34.9;America/Regina|CA|50.4|-104.7;America/Resolute|CA|74.7|-94.8;America/Rio_Branco|BR|-10|-67.8;America/Rosario|AR|-31.4|-64.2;America/Santa_Isabel|MX|32.5|-117;America/Santarem|BR|-2.4|-54.9;America/Santiago|CL|-33.5|-70.7;America/Santo_Domingo|DO|18.5|-69.9;America/Sao_Paulo|BR|-23.5|-46.6;America/Scoresbysund|GL|70.5|-22;America/Shiprock|US|39.7|-105;America/Sitka|US|57.2|-135.3;America/St_Barthelemy|BL|17.9|-62.9;America/St_Johns|CA|47.6|-52.7;America/St_Kitts|KN|17.3|-62.7;America/St_Lucia|LC|14|-61;America/St_Thomas|VI|18.4|-64.9;America/St_Vincent|VC|13.2|-61.2;America/Swift_Current|CA|50.3|-107.8;America/Tegucigalpa|HN|14.1|-87.2;America/Thule|GL|76.6|-68.8;America/Thunder_Bay|CA|43.6|-79.4;America/Tijuana|MX|32.5|-117;America/Toronto|CA|43.6|-79.4;America/Tortola|VG|18.4|-64.6;America/Vancouver|CA|49.3|-123.1;America/Virgin|VI|18.4|-64.9;America/Whitehorse|CA|60.7|-135.1;America/Winnipeg|CA|49.9|-97.2;America/Yakutat|US|59.5|-139.7;America/Yellowknife|CA|53.5|-113.5;Antarctica/Casey|AQ|-66.3|110.5;Antarctica/Davis|AQ|-68.6|78;Antarctica/DumontDUrville|AQ|-66.7|140;Antarctica/Macquarie|AU|-54.5|158.9;Antarctica/Mawson|AQ|-67.6|62.9;Antarctica/McMurdo|AQ|-77.8|166.6;Antarctica/Palmer|AQ|-64.8|-64.1;Antarctica/Rothera|AQ|-67.6|-68.1;Antarctica/South_Pole|AQ|-77.8|166.6;Antarctica/Syowa|AQ|-69|39.6;Antarctica/Troll|AQ|-72|2.5;Antarctica/Vostok|AQ|-78.4|106.9;Arctic/Longyearbyen|SJ|78|16;Asia/Aden|YE|12.8|45.2;Asia/Almaty|KZ|43.2|77;Asia/Amman|JO|31.9|35.9;Asia/Anadyr|RU|64.8|177.5;Asia/Aqtau|KZ|44.5|50.3;Asia/Aqtobe|KZ|50.3|57.2;Asia/Ashgabat|TM|38|58.4;Asia/Ashkhabad|TM|38|58.4;Asia/Atyrau|KZ|47.1|51.9;Asia/Baghdad|IQ|33.4|44.4;Asia/Bahrain|BH|26.4|50.6;Asia/Baku|AZ|40.4|49.9;Asia/Bangkok|TH|13.8|100.5;Asia/Barnaul|RU|53.4|83.8;Asia/Beirut|LB|33.9|35.5;Asia/Bishkek|KG|42.9|74.6;Asia/Brunei|BN|4.9|114.9;Asia/Calcutta|IN|22.5|88.4;Asia/Chita|RU|52|113.5;Asia/Choibalsan|MN|47.9|106.9;Asia/Chongqing|CN|31.2|121.5;Asia/Chungking|CN|31.2|121.5;Asia/Colombo|LK|6.9|79.8;Asia/Dacca|BD|23.7|90.4;Asia/Damascus|SY|33.5|36.3;Asia/Dhaka|BD|23.7|90.4;Asia/Dili|TL|-8.6|125.6;Asia/Dubai|AE|25.3|55.3;Asia/Dushanbe|TJ|38.6|68.8;Asia/Famagusta|CY|35.1|34;Asia/Gaza|PS|31.5|34.5;Asia/Harbin|CN|31.2|121.5;Asia/Hebron|PS|31.5|35.1;Asia/Ho_Chi_Minh|VN|10.8|106.7;Asia/Hong_Kong|HK|22.3|114.2;Asia/Hovd|MN|48|91.7;Asia/Irkutsk|RU|52.3|104.3;Asia/Istanbul|TR|41|29;Asia/Jakarta|ID|-6.2|106.8;Asia/Jayapura|ID|-2.5|140.7;Asia/Jerusalem|IL|31.8|35.2;Asia/Kabul|AF|34.5|69.2;Asia/Kamchatka|RU|53|158.7;Asia/Karachi|PK|24.9|67;Asia/Kashgar|CN|43.8|87.6;Asia/Kathmandu|NP|27.7|85.3;Asia/Katmandu|NP|27.7|85.3;Asia/Khandyga|RU|62.7|135.6;Asia/Kolkata|IN|22.5|88.4;Asia/Krasnoyarsk|RU|56|92.8;Asia/Kuala_Lumpur|MY|3.2|101.7;Asia/Kuching|MY|1.6|110.3;Asia/Kuwait|KW|29.3|48;Asia/Macao|MO|22.2|113.5;Asia/Macau|MO|22.2|113.5;Asia/Magadan|RU|59.6|150.8;Asia/Makassar|ID|-5.1|119.4;Asia/Manila|PH|14.6|121;Asia/Muscat|OM|23.6|58.6;Asia/Nicosia|CY|35.2|33.4;Asia/Novokuznetsk|RU|53.8|87.1;Asia/Novosibirsk|RU|55|82.9;Asia/Omsk|RU|55|73.4;Asia/Oral|KZ|51.2|51.4;Asia/Phnom_Penh|KH|11.6|104.9;Asia/Pontianak|ID|-0|109.3;Asia/Pyongyang|KP|39|125.8;Asia/Qatar|QA|25.3|51.5;Asia/Qostanay|KZ|53.2|63.6;Asia/Qyzylorda|KZ|44.8|65.5;Asia/Rangoon|MM|16.8|96.2;Asia/Riyadh|SA|24.6|46.7;Asia/Saigon|VN|10.8|106.7;Asia/Sakhalin|RU|47|142.7;Asia/Samarkand|UZ|39.7|66.8;Asia/Seoul|KR|37.5|127;Asia/Shanghai|CN|31.2|121.5;Asia/Singapore|SG|1.3|103.8;Asia/Srednekolymsk|RU|67.5|153.7;Asia/Taipei|TW|25.1|121.5;Asia/Tashkent|UZ|41.3|69.3;Asia/Tbilisi|GE|41.7|44.8;Asia/Tehran|IR|35.7|51.4;Asia/Tel_Aviv|IL|31.8|35.2;Asia/Thimbu|BT|27.5|89.7;Asia/Thimphu|BT|27.5|89.7;Asia/Tokyo|JP|35.7|139.7;Asia/Tomsk|RU|56.5|85;Asia/Ujung_Pandang|ID|-5.1|119.4;Asia/Ulaanbaatar|MN|47.9|106.9;Asia/Ulan_Bator|MN|47.9|106.9;Asia/Urumqi|CN|43.8|87.6;Asia/Ust-Nera|RU|64.6|143.2;Asia/Vientiane|LA|18|102.6;Asia/Vladivostok|RU|43.2|131.9;Asia/Yakutsk|RU|62|129.7;Asia/Yangon|MM|16.8|96.2;Asia/Yekaterinburg|RU|56.9|60.6;Asia/Yerevan|AM|40.2|44.5;Atlantic/Azores|PT|37.7|-25.7;Atlantic/Bermuda|BM|32.3|-64.8;Atlantic/Canary|ES|28.1|-15.4;Atlantic/Cape_Verde|CV|14.9|-23.5;Atlantic/Faeroe|FO|62|-6.8;Atlantic/Faroe|FO|62|-6.8;Atlantic/Jan_Mayen|NO|59.9|10.8;Atlantic/Madeira|PT|32.6|-16.9;Atlantic/Reykjavik|IS|64.2|-21.9;Atlantic/South_Georgia|GS|-54.3|-36.5;Atlantic/St_Helena|SH|-15.9|-5.7;Atlantic/Stanley|FK|-51.7|-57.9;Australia/ACT|AU|-33.9|151.2;Australia/Adelaide|AU|-34.9|138.6;Australia/Brisbane|AU|-27.5|153;Australia/Broken_Hill|AU|-31.9|141.4;Australia/Canberra|AU|-33.9|151.2;Australia/Currie|AU|-42.9|147.3;Australia/Darwin|AU|-12.5|130.8;Australia/Eucla|AU|-31.7|128.9;Australia/Hobart|AU|-42.9|147.3;Australia/LHI|AU|-31.6|159.1;Australia/Lindeman|AU|-20.3|149;Australia/Lord_Howe|AU|-31.6|159.1;Australia/Melbourne|AU|-37.8|145;Australia/NSW|AU|-33.9|151.2;Australia/North|AU|-12.5|130.8;Australia/Perth|AU|-31.9|115.8;Australia/Queensland|AU|-27.5|153;Australia/South|AU|-34.9|138.6;Australia/Sydney|AU|-33.9|151.2;Australia/Tasmania|AU|-42.9|147.3;Australia/Victoria|AU|-37.8|145;Australia/West|AU|-31.9|115.8;Australia/Yancowinna|AU|-31.9|141.4;Brazil/Acre|BR|-10|-67.8;Brazil/DeNoronha|BR|-3.9|-32.4;Brazil/East|BR|-23.5|-46.6;Brazil/West|BR|-3.1|-60;Canada/Atlantic|CA|44.6|-63.6;Canada/Central|CA|49.9|-97.2;Canada/Eastern|CA|43.6|-79.4;Canada/Mountain|CA|53.5|-113.5;Canada/Newfoundland|CA|47.6|-52.7;Canada/Pacific|CA|49.3|-123.1;Canada/Saskatchewan|CA|50.4|-104.7;Canada/Yukon|CA|60.7|-135.1;Chile/Continental|CL|-33.5|-70.7;Chile/EasterIsland|CL|-27.1|-109.4;Europe/Amsterdam|NL|52.4|4.9;Europe/Andorra|AD|42.5|1.5;Europe/Astrakhan|RU|46.4|48;Europe/Athens|GR|38|23.7;Europe/Belfast|GB|51.5|-0.1;Europe/Belgrade|RS|44.8|20.5;Europe/Berlin|DE|52.5|13.4;Europe/Bratislava|SK|48.1|17.1;Europe/Brussels|BE|50.8|4.3;Europe/Bucharest|RO|44.4|26.1;Europe/Budapest|HU|47.5|19.1;Europe/Busingen|DE|47.7|8.7;Europe/Chisinau|MD|47|28.8;Europe/Copenhagen|DK|55.7|12.6;Europe/Dublin|IE|53.3|-6.2;Europe/Gibraltar|GI|36.1|-5.3;Europe/Guernsey|GG|49.5|-2.5;Europe/Helsinki|FI|60.2|25;Europe/Isle_of_Man|IM|54.1|-4.5;Europe/Istanbul|TR|41|29;Europe/Jersey|JE|49.2|-2.1;Europe/Kaliningrad|RU|54.7|20.5;Europe/Kiev|UA|50.4|30.5;Europe/Kirov|RU|58.6|49.6;Europe/Kyiv|UA|50.4|30.5;Europe/Lisbon|PT|38.7|-9.1;Europe/Ljubljana|SI|46|14.5;Europe/London|GB|51.5|-0.1;Europe/Luxembourg|LU|49.6|6.2;Europe/Madrid|ES|40.4|-3.7;Europe/Malta|MT|35.9|14.5;Europe/Mariehamn|AX|60.1|19.9;Europe/Minsk|BY|53.9|27.6;Europe/Monaco|MC|43.7|7.4;Europe/Moscow|RU|55.8|37.6;Europe/Nicosia|CY|35.2|33.4;Europe/Oslo|NO|59.9|10.8;Europe/Paris|FR|48.9|2.3;Europe/Podgorica|ME|42.4|19.3;Europe/Prague|CZ|50.1|14.4;Europe/Riga|LV|57|24.1;Europe/Rome|IT|41.9|12.5;Europe/Samara|RU|53.2|50.1;Europe/San_Marino|SM|43.9|12.5;Europe/Sarajevo|BA|43.9|18.4;Europe/Saratov|RU|51.6|46;Europe/Simferopol|UA|45|34.1;Europe/Skopje|MK|42|21.4;Europe/Sofia|BG|42.7|23.3;Europe/Stockholm|SE|59.3|18.1;Europe/Tallinn|EE|59.4|24.8;Europe/Tirane|AL|41.3|19.8;Europe/Tiraspol|MD|47|28.8;Europe/Ulyanovsk|RU|54.3|48.4;Europe/Uzhgorod|UA|50.4|30.5;Europe/Vaduz|LI|47.1|9.5;Europe/Vatican|VA|41.9|12.5;Europe/Vienna|AT|48.2|16.3;Europe/Vilnius|LT|54.7|25.3;Europe/Volgograd|RU|48.7|44.4;Europe/Warsaw|PL|52.2|21;Europe/Zagreb|HR|45.8|16;Europe/Zaporozhye|UA|50.4|30.5;Europe/Zurich|CH|47.4|8.5;Indian/Antananarivo|MG|-18.9|47.5;Indian/Chagos|IO|-7.3|72.4;Indian/Christmas|CX|-10.4|105.7;Indian/Cocos|CC|-12.2|96.9;Indian/Comoro|KM|-11.7|43.3;Indian/Kerguelen|TF|-49.4|70.2;Indian/Mahe|SC|-4.7|55.5;Indian/Maldives|MV|4.2|73.5;Indian/Mauritius|MU|-20.2|57.5;Indian/Mayotte|YT|-12.8|45.2;Indian/Reunion|RE|-20.9|55.5;Mexico/BajaNorte|MX|32.5|-117;Mexico/BajaSur|MX|23.2|-106.4;Mexico/General|MX|19.4|-99.2;Pacific/Apia|WS|-13.8|-171.7;Pacific/Auckland|NZ|-36.9|174.8;Pacific/Bougainville|PG|-6.2|155.6;Pacific/Chatham|NZ|-44|-176.6;Pacific/Chuuk|FM|7.4|151.8;Pacific/Easter|CL|-27.1|-109.4;Pacific/Efate|VU|-17.7|168.4;Pacific/Enderbury|KI|-2.8|-171.7;Pacific/Fakaofo|TK|-9.4|-171.2;Pacific/Fiji|FJ|-18.1|178.4;Pacific/Funafuti|TV|-8.5|179.2;Pacific/Galapagos|EC|-0.9|-89.6;Pacific/Gambier|PF|-23.1|-134.9;Pacific/Guadalcanal|SB|-9.5|160.2;Pacific/Guam|GU|13.5|144.8;Pacific/Honolulu|US|21.3|-157.9;Pacific/Johnston|US|21.3|-157.9;Pacific/Kanton|KI|-2.8|-171.7;Pacific/Kiritimati|KI|1.9|-157.3;Pacific/Kosrae|FM|5.3|163;Pacific/Kwajalein|MH|9.1|167.3;Pacific/Majuro|MH|7.2|171.2;Pacific/Marquesas|PF|-9|-139.5;Pacific/Midway|UM|28.2|-177.4;Pacific/Nauru|NR|-0.5|166.9;Pacific/Niue|NU|-19|-169.9;Pacific/Norfolk|NF|-29.1|168;Pacific/Noumea|NC|-22.3|166.4;Pacific/Pago_Pago|AS|-14.3|-170.7;Pacific/Palau|PW|7.3|134.5;Pacific/Pitcairn|PN|-25.1|-130.1;Pacific/Pohnpei|FM|7|158.2;Pacific/Ponape|FM|7|158.2;Pacific/Port_Moresby|PG|-9.5|147.2;Pacific/Rarotonga|CK|-21.2|-159.8;Pacific/Saipan|MP|15.2|145.8;Pacific/Samoa|AS|-14.3|-170.7;Pacific/Tahiti|PF|-17.5|-149.6;Pacific/Tarawa|KI|1.4|173;Pacific/Tongatapu|TO|-21.1|-175.2;Pacific/Truk|FM|7.4|151.8;Pacific/Wake|UM|19.3|166.6;Pacific/Wallis|WF|-13.3|-176.2;Pacific/Yap|FM|7.4|151.8;US/Alaska|US|61.2|-149.9;US/Aleutian|US|51.9|-176.7;US/Arizona|US|33.4|-112.1;US/Central|US|41.9|-87.7;US/East-Indiana|US|39.8|-86.2;US/Eastern|US|40.7|-74;US/Hawaii|US|21.3|-157.9;US/Indiana-Starke|US|41.3|-86.6;US/Michigan|US|42.3|-83;US/Mountain|US|39.7|-105;US/Pacific|US|34.1|-118.2;US/Samoa|AS|-14.3|-170.7';
const CIELO = (() => {
    const rad = Math.PI / 180, J1970 = 2440588, J2000 = 2451545;
    const toJ = d => d.valueOf() / 86400000 - 0.5 + J1970, fromJ = j => new Date((j + 0.5 - J1970) * 86400000);
    function sun(date, lat, lon) {
        const d = toJ(date) - J2000, lw = rad * -lon, n = Math.round(d - 0.0009 - lw / (2 * Math.PI));
        const ds = 0.0009 + lw / (2 * Math.PI) + n, M = rad * (357.5291 + 0.98560028 * ds);
        const C = rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
        const L = M + C + rad * 102.9372 + Math.PI, dec = Math.asin(Math.sin(L) * Math.sin(rad * 23.4397));
        const Jt = J2000 + ds + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L), phi = rad * lat;
        const cw = (Math.sin(rad * -0.833) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec));
        if (cw > 1 || cw < -1) return null;                       // noche o día polar
        const Js = J2000 + 0.0009 + (Math.acos(cw) + lw) / (2 * Math.PI) + n + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
        return { rise: fromJ(Jt - (Js - Jt)), set: fromJ(Js) };
    }
    function moon(date) {
        let p = (((date.valueOf() / 86400000 + 2440587.5) - 2451550.1) / 29.530588853) % 1; if (p < 0) p += 1;
        const n = p < 0.03 || p >= 0.97 ? 'Luna nueva' : p < 0.22 ? 'Luna creciente' : p < 0.28 ? 'Cuarto creciente'
            : p < 0.44 ? 'Creciente gibosa' : p < 0.47 ? 'Casi llena' : p < 0.53 ? 'Luna llena' : p < 0.72 ? 'Menguante gibosa'
            : p < 0.78 ? 'Cuarto menguante' : p < 0.94 ? 'Luna menguante' : 'Casi nueva';
        return { p, name: n };
    }
    function moonSVG(p, size) {
        const r = 10, ang = p * 2 * Math.PI, rx = Math.abs(r * Math.cos(ang)), waxing = p < 0.5, crescent = Math.cos(ang) > 0;
        const outer = waxing ? 1 : 0, inner = waxing ? (crescent ? 0 : 1) : (crescent ? 1 : 0);
        const lit = `M12 2 A10 10 0 0 ${outer} 12 22 A${rx.toFixed(2)} 10 0 0 ${inner} 12 2Z`;
        return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#d9cdbd"/><path d="${lit}" fill="#fff7dc"/><circle cx="12" cy="12" r="10" fill="none" stroke="#4e342e" stroke-width="1.8"/><circle cx="9" cy="9" r="1.3" fill="rgba(78,52,46,.12)"/><circle cx="14.5" cy="14" r="1.8" fill="rgba(78,52,46,.1)"/></svg>`;
    }
    const sunSVG = size => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#4e342e" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#ffcc80"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>`;
    const pinSVG = size => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#4e342e" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" fill="#f4b6c2"/><circle cx="12" cy="10" r="2.2" fill="#fff"/></svg>`;
    return { sun, moon, moonSVG, sunSVG, pinSVG };
})();

// Un solo día de luna llena por ciclo: el más cercano al momento de la llena (como en los calendarios)
function esLunaLlena(d) {
    const dist = o => Math.abs(CIELO.moon(new Date(d.getFullYear(), d.getMonth(), d.getDate() + o, 12)).p - 0.5);
    const h = dist(0); return h < 0.04 && h <= dist(-1) && h < dist(1);
}

const CIELO_LOC_KEY = 'respira_cielo_loc';
function cieloLugar() {
    try { const v = JSON.parse(localStorage.getItem(CIELO_LOC_KEY) || 'null'); if (v && isFinite(v.lat) && isFinite(v.lon)) return { lat: v.lat, lon: v.lon, label: 'Tu cielo', exact: true }; } catch (e) {}
    let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    const hit = CIELO_TZ.split(';').find(r => r.startsWith(tz + '|'));
    const [, cc, lat, lon] = (hit || 'Europe/Madrid|ES|40.4|-3.7').split('|');
    let pais = cc; try { pais = new Intl.DisplayNames(['es'], { type: 'region' }).of(cc); } catch (e) {}
    return { lat: +lat, lon: +lon, label: hit ? pais : '', exact: false };
}

const CIELO_FRASES = {
    'Luna llena': ['La luna llena no presume. Solo ilumina.', 'Esta noche el cielo está completo. Tú también.'],
    'Casi llena': ['La luna no se apura en llenarse. Tiene su tiempo.'],
    'Luna nueva': ['La luna también descansa. Oscuridad que prepara.', 'Noche sin luna. Buen momento para empezar.'],
    'Casi nueva': ['Lo que se va deja sitio. La luna lo sabe.'],
    creciente: ['La luna crece despacio. Sin forzar.', 'Cada noche un poco más de luz.'],
    menguante: ['La luna suelta luz sin miedo. Volverá.', 'Menguar también es parte del ciclo.'],
    sol: ['El sol sale sin pedir permiso. Tú también puedes llegar.', 'Respira con la luz que haya hoy.', 'El día tiene su ritmo. Y tú, el tuyo.']
};
let _cieloFraseT = null;
function cieloFrase(tipo) {
    const el = document.getElementById('cieloFrase'); if (!el) return;
    const m = CIELO.moon(new Date());
    const lista = tipo === 'sol' ? CIELO_FRASES.sol : (CIELO_FRASES[m.name] || (m.p < 0.5 ? CIELO_FRASES.creciente : CIELO_FRASES.menguante));
    el.textContent = lista[Math.floor(Math.random() * lista.length)];
    el.classList.add('show'); clearTimeout(_cieloFraseT); _cieloFraseT = setTimeout(() => el.classList.remove('show'), 4500);
}

function renderCielo() {
    const box = document.getElementById('cielo'); if (!box) return;
    const now = new Date(), m = CIELO.moon(now), loc = cieloLugar(), s = CIELO.sun(now, loc.lat, loc.lon);
    const hm = d => d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    const ap = loc.exact ? '' : '≈ ';
    const horas = s ? `↑ ${ap}${hm(s.rise)}<br>↓ ${ap}${hm(s.set)}` : '—';
    const fecha = now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    const pinTitle = loc.exact ? 'Actualizar mi ubicación' : 'Ver el amanecer de donde estás';
    box.innerHTML = `
        <div class="cielo-row">
            <button type="button" class="cielo-it" onclick="cieloFrase('luna')" aria-label="${m.name}">${CIELO.moonSVG(m.p, 28)}<span class="cielo-nm">${m.name}</span></button>
            <button type="button" class="cielo-it" onclick="cieloFrase('sol')" aria-label="Salida y puesta de sol">${CIELO.sunSVG(28)}<span class="cielo-hr">${horas}</span></button>
        </div>
        <div class="cielo-f">${fecha}${loc.label ? ' · <b>' + loc.label + '</b>' : ''}${loc.exact ? '<span class="cielo-temp" id="cieloTemp" title="Temperatura · datos de Open-Meteo.com"></span>' : ''}
            <button type="button" class="cielo-pin" onclick="cieloUbicar()" title="${pinTitle}" aria-label="${pinTitle}">${CIELO.pinSVG(15)}${loc.exact ? '' : '<span class="cielo-pin-txt">Ver temperatura</span>'}</button></div>
        <div class="cielo-frase" id="cieloFrase" aria-live="polite"></div>`;
    if (loc.exact) cieloTemperatura(loc);
}

// Temperatura (solo si la persona activó su ubicación): se pregunta a Open-Meteo con la posición
// redondeada a ~10 km, como mucho cada 30 minutos. Sin conexión, simplemente no se muestra.
const CIELO_TEMP_KEY = 'respira_cielo_temp';
function cieloTemperatura(loc) {
    const lat = Math.round(loc.lat * 10) / 10, lon = Math.round(loc.lon * 10) / 10;
    const show = t => { const e = document.getElementById('cieloTemp'); if (e && isFinite(t)) e.textContent = ' · ' + Math.round(t) + '°'; };
    let c = null; try { c = JSON.parse(localStorage.getItem(CIELO_TEMP_KEY) || 'null'); } catch (e) {}
    const same = c && c.lat === lat && c.lon === lon;
    if (same) show(c.t);                                           // la última conocida, al momento
    if (same && Date.now() - c.at < 30 * 60 * 1000) return;
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`, { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .then(d => {
            const t = d && d.current && d.current.temperature_2m;
            if (!isFinite(t)) return;
            try { localStorage.setItem(CIELO_TEMP_KEY, JSON.stringify({ t, at: Date.now(), lat, lon })); } catch (e) {}
            show(t);
        })
        .catch(() => {});
}

function cieloUbicar() {
    const el = () => document.getElementById('cieloFrase');
    const aviso = t => { const e = el(); if (!e) return; e.textContent = t; e.classList.add('show'); clearTimeout(_cieloFraseT); _cieloFraseT = setTimeout(() => e.classList.remove('show'), 4500); };
    if (!navigator.geolocation) { aviso('Este dispositivo no permite ubicarte. Usamos la hora de tu móvil.'); return; }
    aviso('Buscando tu cielo…');
    navigator.geolocation.getCurrentPosition(pos => {
        // Redondeado (~1 km) y guardado solo en este dispositivo
        try { localStorage.setItem(CIELO_LOC_KEY, JSON.stringify({ lat: Math.round(pos.coords.latitude * 100) / 100, lon: Math.round(pos.coords.longitude * 100) / 100 })); } catch (e) {}
        renderCielo(); aviso('Listo: ahora ves el amanecer y el atardecer de donde estás.');
    }, () => aviso('Sin permiso de ubicación: usamos la hora de tu móvil (horas aproximadas).'),
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 86400000 });
}
document.addEventListener('DOMContentLoaded', renderCielo);
setInterval(renderCielo, 10 * 60 * 1000);

// ===================== EL CIELO DE LA SEMANA =====================
// Fase lunar + signo del Sol y de la Luna (zodiaco tropical, calculado aquí) + breathwork y frase. Sin predicciones.
const SIGNOS = ['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'];
const ELEMENTO = ['fuego','tierra','aire','agua'];
const MATIZ = {
    fuego:  'Luna en signo de fuego: energía y ganas de hacer. Respira para no quemarte.',
    tierra: 'Luna en signo de tierra: buen momento para lo concreto y para el cuerpo.',
    aire:   'Luna en signo de aire: muchas ideas a la vez. Respira para aterrizarlas.',
    agua:   'Luna en signo de agua: emociones a flor de piel. Respira hacia ellas con cariño.'
};
const CIELO_SEMANA = {
    'Luna nueva':       { tema: 'Semana para sembrar: elige una intención pequeña y cuídala.', p: '5-5', c: 10, frase: 'Noche sin luna. Buen momento para empezar.' },
    'Luna creciente':   { tema: 'Semana para empezar despacio y dejar que las cosas crezcan.', p: 'box', c: 6, frase: 'La luna crece despacio. Sin forzar.' },
    'Cuarto creciente': { tema: 'Semana para decidir y dar el primer paso.', p: 'box', c: 8, frase: 'Un paso, un aliento. El camino ya empezó.' },
    'Creciente gibosa': { tema: 'Semana para ajustar sin forzar: ya casi está.', p: '4-4-6-2', c: 6, frase: 'La luna no se apura en llenarse. Tiene su tiempo.' },
    'Luna llena':       { tema: 'Semana para cerrar ciclos y soltar lo que pesa.', p: '4-7-8b', c: 5, frase: 'La luna llena no presume. Solo ilumina.' },
    'Menguante gibosa': { tema: 'Semana para agradecer lo que ya está.', p: '5-5', c: 8, frase: 'Lo que necesitas ya está aquí. Siempre lo estuvo.' },
    'Cuarto menguante': { tema: 'Semana para ordenar y soltar lo que sobra.', p: '4-4-6-2', c: 6, frase: 'Lo que sueltas deja espacio. Lo que llega, también.' },
    'Luna menguante':   { tema: 'Semana para descansar y escucharte.', p: '4-7-8b', c: 4, frase: 'La luna suelta luz sin miedo. Volverá.' }
};
CIELO_SEMANA['Casi llena'] = CIELO_SEMANA['Creciente gibosa'];
CIELO_SEMANA['Casi nueva'] = CIELO_SEMANA['Luna menguante'];
const BREATH_NOMBRE = { 'suave': ['Respira suave', '3-5'], 'abeja': ['Zumbido de abeja', '4-6'], 'tos': ['Cuando llega la tos', '2-4'], '5-5': ['Coherencia', '5-5'], 'box': ['Cuadrada · Enfoque', '4-4-4-4'], '4-4-6-2': ['Relax profundo', '4-4-6-2'], '4-7-8b': ['Pausa relajante', '4-7-8'] };

function eclipticas(date) {
    const rad = Math.PI / 180, d = (date.valueOf() - 946728000000) / 86400000;   // días desde J2000
    const M = rad * (357.5291 + 0.98560028 * d);
    const sol = M + rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) + rad * 102.9372 + Math.PI;
    const luna = rad * (218.316 + 13.176396 * d) + rad * 6.289 * Math.sin(rad * (134.963 + 13.064993 * d));
    const deg = x => ((x / rad) % 360 + 360) % 360;
    return { sol: deg(sol), luna: deg(luna) };
}
// Si en la semana (lunes–domingo) hay luna llena o nueva, se nombra como en los calendarios:
// con el signo del instante exacto de la llena/nueva (p. ej. 24/12/2026 02:28 → llena en Cáncer, aunque el 23 la Luna aún esté en Géminis)
function eventoLunarSemana(lunes) {
    const ini = new Date(lunes); ini.setHours(0, 0, 0, 0);
    let best = null;
    for (let h = 0; h < 7 * 24; h++) {
        const t = new Date(ini.valueOf() + h * 3600000), p = CIELO.moon(t).p;
        for (const [name, d] of [['Luna llena', Math.abs(p - 0.5)], ['Luna nueva', Math.min(p, 1 - p)]])
            if (!best || d < best.d) best = { name, d, t };
    }
    return best && best.d < 0.0025 ? best : null;   // ≈ 1,8 h del instante exacto: el evento cae dentro de la semana
}
function cieloSemana(date) {
    const lunes = new Date(date); lunes.setHours(12, 0, 0, 0); lunes.setDate(lunes.getDate() - ((lunes.getDay() + 6) % 7));
    const ev = eventoLunarSemana(lunes);
    let m = CIELO.moon(date); if (ev) m = { p: m.p, name: ev.name };
    const e = eclipticas(ev ? ev.t : date);
    const sLuna = Math.floor(e.luna / 30), sSol = Math.floor(e.sol / 30);
    const domingo = new Date(lunes); domingo.setDate(lunes.getDate() + 6);
    const f = (d, mes) => d.toLocaleDateString('es-ES', mes ? { day: 'numeric', month: 'long' } : { day: 'numeric' });
    const semana = 'Semana del ' + (lunes.getMonth() === domingo.getMonth() ? f(lunes) : f(lunes, true)) + ' al ' + f(domingo, true);
    const base = m.name.startsWith('Luna') || m.name.startsWith('Cuarto') ? m.name : 'Luna ' + m.name.toLowerCase();   // «Luna casi llena», «Luna creciente gibosa»…
    return { m, semana, lunaSigno: SIGNOS[sLuna], solSigno: SIGNOS[sSol], elemento: ELEMENTO[sLuna % 4],
             titulo: base + ' en ' + SIGNOS[sLuna], plan: CIELO_SEMANA[m.name] || CIELO_SEMANA['Luna creciente'] };
}
function renderCieloSemanaCard() {
    const el = document.getElementById('cieloSemanaSub'); if (!el) return;
    const c = cieloSemana(new Date());
    el.textContent = c.titulo + ' · ' + BREATH_NOMBRE[c.plan.p][1];
}
function openCieloSemana() {
    const c = cieloSemana(new Date()), b = BREATH_NOMBRE[c.plan.p];
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('csSemana', c.semana); set('csTitulo', c.titulo); set('csSol', 'Sol en ' + c.solSigno);
    set('csTema', c.plan.tema); set('csMatiz', MATIZ[c.elemento]);
    set('csBreathName', b[0]); set('csBreathRitmo', b[1] + ' · ' + c.plan.c + ' rondas'); set('csFrase', c.plan.frase);
    document.getElementById('csMoon').innerHTML = CIELO.moonSVG(c.m.p, 96);
    pintarArcoLunar(document.getElementById('csArco'), c.plan.p);
    pintarEstacion();
    // Navidad: si este año hay luna llena en Nochebuena, el cielo lo cuenta (solo la semana del 24)
    const esp = document.getElementById('csEsp');
    if (esp) {
        const hoy = new Date(), nb = new Date(hoy.getFullYear(), 11, 24, 22), lunes = new Date(hoy); lunes.setHours(0, 0, 0, 0); lunes.setDate(lunes.getDate() - ((lunes.getDay() + 6) % 7));
        const domingo = new Date(lunes); domingo.setDate(lunes.getDate() + 7);
        const llena = ['Luna llena', 'Casi llena'].includes(CIELO.moon(nb).name);
        esp.style.display = (esNavidad(hoy) && nb >= lunes && nb < domingo && llena) ? 'block' : 'none';
        esp.textContent = '✨ Este año hay luna llena en Nochebuena. No pasa todos los años: asómate a la ventana.';
    }
    const ov = document.getElementById('cieloSemanaOverlay'); ov.style.display = 'flex'; ov.scrollTop = 0;
}
// La constelación de la estación (cielo del anochecer, hemisferio norte). Coordenadas a mano en un lienzo de 200×200.
const ESTACIONES = {
    invierno: { k: 'El cielo de invierno', t: 'Orión reina en el cielo de invierno',
        p: 'Al anochecer, mira hacia el este: tres estrellas en fila forman su cinturón. Betelgeuse, rojiza, es su hombro; Rigel, azulada, su pie.',
        s: [[62,42,6,'#ffb38a'],[98,24,2.5],[136,50,3.5],[86,106,3.2],[100,100,3.4],[114,94,3.2],[74,166,3.2],[142,160,6,'#cfe3ff']],
        l: [[0,1],[1,2],[0,3],[2,5],[3,4],[4,5],[3,6],[5,7]] },
    primavera: { k: 'El cielo de primavera', t: 'Leo, el león, ruge en primavera',
        p: 'Busca hacia el sur una interrogación al revés: es su melena. Abajo brilla Regulus, su corazón.',
        s: [[58,142,6,'#cfe3ff'],[60,112,3],[74,86,4],[96,70,3],[118,74,3],[122,98,3],[140,104,3.5],[180,118,4.5],[142,128,3]],
        l: [[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[6,7],[7,8],[8,0]] },
    verano: { k: 'El cielo de verano', t: 'El triángulo de verano',
        p: 'Vega, Deneb y Altair: tres estrellas brillantes casi sobre tu cabeza al anochecer. Entre ellas pasa la Vía Láctea.',
        s: [[56,46,6.5,'#cfe3ff'],[154,58,5.5],[112,168,6]],
        l: [[0,1],[1,2],[2,0]] },
    otono: { k: 'El cielo de otoño', t: 'Pegaso, el gran cuadrado de otoño',
        p: 'Al anochecer, alto hacia el sureste, cuatro estrellas dibujan un gran cuadrado: el cuerpo del caballo alado.',
        s: [[64,138,4.5],[62,66,4.5],[136,60,5],[138,136,4],[34,160,3],[14,182,4.5,'#ffb38a']],
        l: [[0,1],[1,2],[2,3],[3,0],[0,4],[4,5]] }
};
function estacionAhora(d) {
    const md = (d.getMonth() + 1) * 100 + d.getDate();
    return md >= 1221 || md < 320 ? 'invierno' : md < 621 ? 'primavera' : md < 923 ? 'verano' : 'otono';
}
function pintarEstacion() {
    const e = ESTACIONES[estacionAhora(new Date())], set = (id, v) => { const x = document.getElementById(id); if (x) x.textContent = v; };
    set('csEstK', e.k); set('csEstT', e.t); set('csEstP', e.p);
    const box = document.getElementById('csConst'); if (!box) return;
    // estrellitas de fondo, siempre las mismas (semilla fija) para que el cielo no «baile» al abrir
    let seed = 7, rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280, fondo = '';
    for (let i = 0; i < 26; i++) fondo += `<circle cx="${(rnd() * 200).toFixed(1)}" cy="${(rnd() * 200).toFixed(1)}" r="${(0.5 + rnd() * 0.9).toFixed(2)}" fill="#fff7dc" opacity="${(0.3 + rnd() * 0.4).toFixed(2)}"/>`;
    const lineas = e.l.map(([a, b]) => `<line x1="${e.s[a][0]}" y1="${e.s[a][1]}" x2="${e.s[b][0]}" y2="${e.s[b][1]}"/>`).join('');
    const estrellas = e.s.map(([x, y, r, c], i) => `<g class="cs-star" style="animation-delay:${(i * 0.7) % 4}s"><circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${c || '#fff7dc'}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c || '#fff7dc'}"/></g>`).join('');
    box.innerHTML = `<svg viewBox="0 0 200 200" width="100%">${fondo}<g stroke="#fff7dc" stroke-width="1.2" stroke-dasharray="3 4" stroke-linecap="round" opacity=".55">${lineas}</g>${estrellas}</svg>`;
}
function closeCieloSemana() { document.getElementById('cieloSemanaOverlay').style.display = 'none'; }
let _fromCielo = false;
function practicarCielo() {
    const c = cieloSemana(new Date());
    closeCieloSemana();
    _fromCielo = true;
    start(c.plan.p);
    setTimeout(() => { try { setCycleTarget(c.plan.c); } catch (e) {} }, 250);
}
document.addEventListener('DOMContentLoaded', renderCieloSemanaCard);

// ===================== MÚSICA VIVA: una lista para este momento (rota cada semana) =====================
const MUSICA_MOMENTO = {
    manana: [
        { t: 'Happiness Morning', s: 'Piano luminoso para empezar el día con buen pie', u: 'https://open.spotify.com/playlist/4DJ44mcKvm01zo8XQ9C7jD' },
        { t: 'Morning Meditation', s: 'Shapes Of Solitude · calma serena para arrancar despacio', u: 'https://open.spotify.com/playlist/5KuPzUW897ZxbsiLdqRINh' }
    ],
    tarde: [
        { t: 'Hazy Dreamscape Ambience', s: 'Ambiente brumoso y suave para bajar el ritmo', u: 'https://open.spotify.com/playlist/1M04DezXAZ9yk5xiJsfWk9' },
        { t: 'Naruto para dormir', s: 'Versiones tranquilas de su banda sonora para soltar el día', u: 'https://open.spotify.com/playlist/3uLmiNkx9Ofv18JfErNNrA' }
    ],
    noche: [
        { t: 'Minecraft Sleep Music for ADHD', s: 'Melodías suaves y espaciosas para dormir', u: 'https://open.spotify.com/playlist/73t8uPov5HZGwDY59tzD1D' }
    ]
};
// De reserva (no se muestran): para dar entrada a una, muévela a su grupo de MUSICA_MOMENTO
const MUSICA_RESERVA = [
    { t: 'Chillout & Ambient · Morning Lights', s: 'Ambiente luminoso para empezar el día', u: 'https://open.spotify.com/playlist/0Np2ffgeX3Hghd5upk3ow0', momento: 'manana' }
];
const MUSICA_EMDR = [   // el hueco de EMDR se turna cada semana
    { t: 'EMDR Bilateral Stimulation', s: 'Sonido que alterna de un oído a otro, para calmarte y centrarte', u: 'https://open.spotify.com/playlist/27xRjpvJ6pIBg286fQnNdW' },
    { t: 'Calm – EMDR sounds', s: 'Sonidos bilaterales suaves para bajar revoluciones', u: 'https://open.spotify.com/playlist/6GGxthax54DPCMb1jZVsa6' }
];
const MUSICA_ICON = {
    manana: '<path d="M6 28h28"/><path d="M11 28a9 9 0 0 1 18 0" class="mu-fill"/><path d="M20 10v4M9 16l3 2.5M31 16l-3 2.5M5 23h3M32 23h3"/><path d="M10 33h20" class="mu-c"/>',
    tarde:  '<path d="M6 25h28"/><path d="M12 25a8 8 0 0 1 16 0" class="mu-fill"/><path d="M9 30q5.5 -3 11 0t11 0" class="mu-c"/><path d="M14 34q3 -2 6 0t6 0" class="mu-c"/><path d="M20 11v3M10 15l2 2M30 15l-2 2"/>',
    noche:  '<path d="M23 7 A13 13 0 1 0 33 27 A10 10 0 1 1 23 7 Z" class="mu-fill"/><path d="M30 8 l1 2.2 2.2 1 -2.2 1 -1 2.2 -1 -2.2 -2.2 -1 2.2 -1 Z"/><circle cx="9" cy="10" r="1.2" class="mu-c"/>'
};
function musicaSemana() { return Math.floor((Date.now() - new Date(2026, 0, 5).valueOf()) / (7 * 86400000)); }   // semanas desde un lunes
function musicaMomentoAhora() {
    const now = new Date(), h = now.getHours() + now.getMinutes() / 60;
    let finTarde = 20.5;   // por defecto; si sabemos tu cielo, hasta hora y media después del atardecer
    try { const loc = cieloLugar(), s = CIELO.sun(now, loc.lat, loc.lon); if (s) finTarde = Math.min(22, s.set.getHours() + s.set.getMinutes() / 60 + 1.5); } catch (e) {}
    if (h >= 5 && h < 13) return 'manana';
    if (h >= 13 && h < finTarde) return 'tarde';
    return 'noche';
}
function renderMusica() {
    const m = musicaMomentoAhora(), lista = MUSICA_MOMENTO[m], sem = musicaSemana();
    const x = lista[((sem % lista.length) + lista.length) % lista.length];
    const titulo = { manana: 'Para esta mañana', tarde: 'Para esta tarde', noche: 'Para esta noche' }[m];
    const tT = document.getElementById('musicaMomentoT'); if (tT) tT.textContent = titulo;
    const box = document.getElementById('musicaMomento');
    if (box) box.innerHTML = `<a class="focusnaut-card mu-momento mu-${m}" href="${x.u}" target="_blank" rel="noopener">
        <span class="mu-icbox"><svg class="mu-ic" viewBox="0 0 40 40" aria-hidden="true">${MUSICA_ICON[m]}</svg></span>
        <div class="mu-txt"><h3>${x.t}</h3><p>${x.s}</p><span class="focusnaut-badge"><i class="mu-dot"></i>Abrir en Spotify</span></div></a>`;
    const e = MUSICA_EMDR[((sem % 2) + 2) % 2], a = document.getElementById('musicaEmdr');
    if (a) { a.href = e.u; document.getElementById('musicaEmdrT').textContent = e.t; document.getElementById('musicaEmdrS').textContent = e.s; }
}

// ===================== TU CAMINO: sesiones, sensaciones e hitos (solo en este móvil) =====================
const CAMINO_KEY = 'respira_camino';
function caminoLeer() {
    try { const d = JSON.parse(localStorage.getItem(CAMINO_KEY) || 'null'); if (d && Array.isArray(d.s)) return Object.assign({ f: { mejor: 0, igual: 0, peor: 0 }, r: 0, nombre: '' }, d); } catch (e) {}
    return { v: 1, s: [], f: { mejor: 0, igual: 0, peor: 0 }, r: 0, nombre: '' };
}
function caminoEscribir(d) { try { d.s = d.s.slice(-600); localStorage.setItem(CAMINO_KEY, JSON.stringify(d)); } catch (e) {} }
const diaKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function caminoRegistrar(k, segundos) {
    if (!k || !(segundos > 20)) return;                 // al menos un ciclo de verdad
    const d = caminoLeer();
    d.s.push({ d: diaKey(new Date()), k: String(k), m: Math.round(segundos / 6) / 10 });
    caminoEscribir(d);
}
function caminoSentir(feel) { const d = caminoLeer(); if (d.f[feel] !== undefined) { d.f[feel]++; caminoEscribir(d); } }
function caminoReflexion() { const d = caminoLeer(); d.r = (d.r || 0) + 1; caminoEscribir(d); }

function caminoStats(now) {
    now = now || new Date();
    const d = caminoLeer(), porDia = {};
    d.s.forEach(x => { porDia[x.d] = (porDia[x.d] || 0) + x.m; });
    const lunes = new Date(now); lunes.setHours(12, 0, 0, 0); lunes.setDate(lunes.getDate() - ((lunes.getDay() + 6) % 7));
    const semana = [...Array(7)].map((_, i) => { const x = new Date(lunes); x.setDate(lunes.getDate() + i); return { k: diaKey(x), futuro: x > now && diaKey(x) !== diaKey(now) }; });
    const minSemana = semana.reduce((a, x) => a + (porDia[x.k] || 0), 0);
    // racha: días seguidos hasta hoy (o hasta ayer, si hoy aún no has respirado)
    let racha = 0; const c = new Date(now); c.setHours(12, 0, 0, 0);
    if (!porDia[diaKey(c)]) c.setDate(c.getDate() - 1);
    while (porDia[diaKey(c)]) { racha++; c.setDate(c.getDate() - 1); }
    // mejor racha de siempre (para el hito de la semana completa)
    const dias = Object.keys(porDia).sort(); let mejor = 0, run = 0, prev = null;
    dias.forEach(k => { const t = new Date(k + 'T12:00:00'); run = prev && (t - prev) / 86400000 === 1 ? run + 1 : 1; mejor = Math.max(mejor, run); prev = t; });
    const cuenta = {}; d.s.forEach(x => { cuenta[x.k] = (cuenta[x.k] || 0) + 1; });
    const fav = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a])[0] || null;
    const lunaLlena = dias.some(k => esLunaLlena(new Date(k + 'T12:00:00')));
    const totalF = d.f.mejor + d.f.igual + d.f.peor;
    return { d, porDia, semana, minSemana, racha, mejorRacha: mejor, fav, favN: fav ? cuenta[fav] : 0, cuenta, dias, lunaLlena, totalF, sesiones: d.s.length };
}
const CAMINO_NOMBRES = { 'suave': ['Respira suave', '3-5'], 'abeja': ['Zumbido de abeja', '4-6'], 'tos': ['Cuando llega la tos', '2-4'], 'box': ['Cuadrada · Enfoque', '4-4-4-4'], '4-7-8b': ['Pausa relajante', '4-7-8'], '4-4-6-2': ['Relax profundo', '4-4-6-2'], '5-5': ['Coherencia', '5-5'], 'nadi': ['Nadi Shodhana', '4-2-4'] };
function caminoNombre(k) { return CAMINO_NOMBRES[k] || (k === 'pill' ? ['Una píldora', ''] : k === 'custom' ? ['Tu respiración personalizada', ''] : ['Paisaje sonoro', k]); }

function renderCaminoTile() {
    const st = caminoStats(), t = document.getElementById('hbCmT'), p = document.getElementById('hbCmP'); if (!t) return;
    if (!st.sesiones) { t.textContent = 'Empieza hoy'; p.textContent = 'Tu primera respiración planta la semilla'; return; }
    const min = Math.round(st.minSemana);
    t.textContent = (st.racha ? st.racha + (st.racha === 1 ? ' día' : ' días seguidos') : 'Esta semana') + ' · ' + min + ' min';
    p.textContent = st.totalF >= 3 ? 'Te has quedado mejor ' + Math.round(st.d.f.mejor / st.totalF * 10) + ' de cada 10 veces' : 'Mira cómo va creciendo tu camino';
}
function openCamino() {
    const st = caminoStats(), now = new Date(), set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    const h = now.getHours(), saludo = h < 13 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches';
    const hola = document.getElementById('cmHola');
    hola.innerHTML = st.d.nombre ? `${saludo}, ${escAttr(st.d.nombre)} 🌿 <button class="cm-mini" onclick="caminoEditarNombre()">cambiar</button>`
        : `${saludo} 🌿 <button class="cm-mini" onclick="caminoEditarNombre()">¿Cómo te llamas?</button>`;
    // planta: crece con los minutos de la semana (0, 1, 2 o 3 hojas)
    const min = Math.round(st.minSemana), hojas = min >= 30 ? 3 : min >= 10 ? 2 : min > 0 ? 1 : 0;
    document.querySelectorAll('#caminoOverlay .cm-h1, #caminoOverlay .cm-h2, #caminoOverlay .cm-h3').forEach((e, i) => e.style.display = i < hojas ? '' : 'none');
    set('cmMin', min + (min === 1 ? ' minuto' : ' minutos'));
    set('cmMinS', hojas === 0 ? 'tu planta espera su primer aliento' : hojas === 3 ? 'respirando contigo · tu planta está preciosa' : 'respirando contigo · tu planta va creciendo');
    document.getElementById('cmWeek').innerHTML = st.semana.map((x, i) => `<div class="cm-d"><div class="cm-dot ${st.porDia[x.k] ? 'f' : ''} ${x.k === diaKey(now) && !st.porDia[x.k] ? 'hoy' : ''}"></div>${'LMXJVSD'[i]}</div>`).join('');
    set('cmRacha', st.racha + (st.racha === 1 ? ' día' : ' días'));
    set('cmRachaS', st.racha ? 'seguidos. Sin prisa: cada día cuenta.' : st.sesiones ? 'Bienvenido de vuelta: hoy es buen día para retomarlo.' : 'Cada día que respires, sumará aquí.');
    const f = st.d.f, T = st.totalF || 1;
    document.getElementById('cmBar').innerHTML = st.totalF ? `<i style="width:${f.mejor / T * 100}%;background:#ffcc80"></i><i style="width:${f.igual / T * 100}%;background:#e0d6c8"></i><i style="width:${f.peor / T * 100}%;background:#90caf9"></i>` : '';
    set('cmSent', st.totalF ? '☀️ Mejor ' + Math.round(f.mejor / T * 10) + ' de cada 10 veces' : 'Cuando respires desde Transforma, verás aquí cómo te quedas.');
    const favBox = document.getElementById('cmFavBox');
    if (st.fav) { const n = caminoNombre(st.fav); favBox.style.display = ''; set('cmFav', n[0] + (n[1] ? ' · ' + n[1] : '')); set('cmFavS', 'la has elegido ' + st.favN + (st.favN === 1 ? ' vez' : ' veces'));
        const go = document.getElementById('cmFavGo'); go.style.display = patterns[st.fav] ? '' : 'none'; go.onclick = () => { closeCamino(); _fromCamino = true; start(st.fav); }; }
    else favBox.style.display = 'none';
    // calendario del mes
    const y = now.getFullYear(), m = now.getMonth(), nd = new Date(y, m + 1, 0).getDate(), pad = (new Date(y, m, 1).getDay() + 6) % 7;
    set('cmMes', now.toLocaleDateString('es-ES', { month: 'long' }).replace(/^./, c => c.toUpperCase()));
    // columna de nº de semana (ISO) + cada día con su lunita de esa noche
    const semISO = d => { const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3 - (d.getDay() + 6) % 7), j = new Date(t.getFullYear(), 0, 4);
        return 1 + Math.round(((t - j) / 86400000 - 3 + (j.getDay() + 6) % 7) / 7); };
    let cal = '<span class="x w">sem</span>' + 'LMXJVSD'.split('').map(c => `<span class="x">${c}</span>`).join('');
    for (let fila = 0; fila * 7 - pad < nd; fila++) {
        const lunes = new Date(y, m, 1 + fila * 7 - pad); cal += `<span class="x w">${semISO(lunes)}</span>`;
        for (let c = 0; c < 7; c++) { const i = fila * 7 - pad + c + 1;
            if (i < 1 || i > nd) { cal += '<span class="x"></span>'; continue; }
            const k = diaKey(new Date(y, m, i)), lu = CIELO.moon(new Date(y, m, i, 21)), llena = esLunaLlena(new Date(y, m, i));
            cal += `<span class="${st.porDia[k] ? 'f' : ''} ${llena ? 'l' : ''} ${k === diaKey(now) ? 'hoy' : ''}" title="${lu.name}"><b>${i}</b>${CIELO.moonSVG(lu.p, 15)}</span>`; } }
    document.getElementById('cmCal').innerHTML = cal;
    const nadi = st.cuenta['nadi'] || 0;
    const hitos = [
        ['🌱 Primera respiración', st.sesiones >= 1, '#e8f5e9'],
        ['🌕 Respiraste con la luna llena', st.lunaLlena, '#fff7dc'],
        ['Primera semana completa', st.mejorRacha >= 7, '#e8f5e9'],
        ['10 reflexiones', (st.d.r || 0) >= 10, '#fde4ea'],
        ['Nadi × 10', nadi >= 10, '#e3f2fd'],
        ['30 días respirando', st.dias.length >= 30, '#f3e5f5'],
        ['100 minutos', st.d.s.reduce((a, x) => a + x.m, 0) >= 100, '#ffe0b2']
    ];
    document.getElementById('cmHitos').innerHTML = hitos.map(([t, ok, bg]) => `<span class="cm-st ${ok ? '' : 'off'}" style="${ok ? 'background:' + bg : ''}">${t}</span>`).join('');
    set('cmAviso', '');
    const ov = document.getElementById('caminoOverlay'); ov.style.display = 'flex'; ov.scrollTop = 0;
}
function closeCamino() { document.getElementById('caminoOverlay').style.display = 'none'; renderCaminoTile(); }
let _fromCamino = false;
function caminoEditarNombre() {
    const hola = document.getElementById('cmHola'), d = caminoLeer();
    hola.innerHTML = `<input class="cm-nombre" id="cmNombre" maxlength="24" placeholder="Tu nombre (opcional)" value="${escAttr(d.nombre || '')}"> <button class="cm-mini" onclick="caminoGuardarNombre()">Guardar</button>`;
    setTimeout(() => document.getElementById('cmNombre').focus(), 50);
}
function caminoGuardarNombre() { const d = caminoLeer(); d.nombre = (document.getElementById('cmNombre').value || '').trim().slice(0, 24); caminoEscribir(d); openCamino(); }
function caminoGuardar() {
    const d = caminoLeer(), blob = new Blob([JSON.stringify({ app: 'Respira', tipo: 'camino', ...d }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'respira-mi-camino-' + diaKey(new Date()) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    document.getElementById('cmAviso').textContent = '✓ Guardado como ' + a.download + '. Para recuperarlo en otro móvil, usa «📂 Abrir».';
}
function caminoAbrir(input) {
    const file = input.files && input.files[0]; input.value = ''; if (!file) return;
    const aviso = t => { document.getElementById('cmAviso').textContent = t; };
    if (file.size > 300000) { aviso('Ese archivo es demasiado grande para ser tu camino de Respira.'); return; }
    const r = new FileReader();
    r.onload = () => {
        try {
            const j = JSON.parse(String(r.result || ''));
            if (!j || j.app !== 'Respira' || !Array.isArray(j.s)) throw 0;
            const d = caminoLeer(), vistos = new Set(d.s.map(x => x.d + x.k + x.m));
            j.s.forEach(x => { if (x && x.d && x.k && isFinite(x.m) && !vistos.has(x.d + x.k + x.m)) d.s.push({ d: String(x.d).slice(0, 10), k: String(x.k).slice(0, 12), m: +x.m }); });
            d.s.sort((a, b) => a.d.localeCompare(b.d));
            ['mejor', 'igual', 'peor'].forEach(k => d.f[k] = Math.max(d.f[k] || 0, (j.f && +j.f[k]) || 0));
            d.r = Math.max(d.r || 0, +j.r || 0); if (!d.nombre && j.nombre) d.nombre = String(j.nombre).slice(0, 24);
            caminoEscribir(d); openCamino(); aviso('✓ Tu camino se ha recuperado.');
        } catch (e) { aviso('Este archivo no parece un camino guardado con Respira.'); }
    };
    r.readAsText(file, 'utf-8');
}
document.addEventListener('DOMContentLoaded', renderCaminoTile);

// ===================== ESPECIAL INVIERNO (enero y febrero: pico de gripes y catarros) =====================
// Respiraciones para acompañar los días de catarro. Sin promesas de salud: acompañan, no curan.
const INVIERNO_GUIA = {
    suave: 'Sin forzar nada. Inhala suave por la nariz. Suelta despacio con los labios entornados.',
    abeja: 'Boca cerrada. Al exhalar, un mmm suave, como una abeja. Nota cómo vibra.',
    tos: 'Si notas el cosquilleo: cierra la boca y traga. Aire suave por la nariz, sale lento por los labios.'
};
const esInvierno = (d = new Date()) => d.getMonth() <= 1;
function empezarInvierno(k, rondas) {
    closeBreathingOverlay(); start(k);
    if (rondas) setTimeout(() => { try { setCycleTarget(rondas); } catch (e) {} }, 250);
}
document.addEventListener('DOMContentLoaded', () => { const b = document.getElementById('brInvierno'); if (b) b.style.display = esInvierno() ? '' : 'none'; });

// ===================== NAVIDAD (del 20 de diciembre al 6 de enero, sola) =====================
function esNavidad(d) { d = d || new Date(); const m = d.getMonth(), x = d.getDate(); return (m === 11 && x >= 20) || (m === 0 && x <= 6); }
const NAVIDAD_DIAS = {   // respiraciones con sentido en los días señalados
    '11-24': { k: 'Nochebuena · para llegar en paz a la cena', p: '5-5', c: 8 },
    '11-25': { k: 'Navidad · para saborear el día', p: '4-4-6-2', c: 6 },
    '11-31': { k: 'Nochevieja · para soltar el año', p: '4-7-8b', c: 5 },
    '0-6':   { k: 'Reyes · para despertar con ilusión', p: 'box', c: 6 }
};
const FRASES_NAVIDAD = [
    'Esta noche, una respiración por quien no está. Y otra por quien sí.',
    'La mesa larga, el aire corto. Respira antes del brindis.',
    'El año se despide sin prisa. Tú tampoco la tengas.',
    'Entre tanto ruido, un aliento tuyo. Es tu regalo.',
    'La nieve cae despacio. Así también se puede vivir.',
    'No hace falta que todo sea perfecto. Basta con estar.',
    'Las luces parpadean. Tu respiración, no.',
    'Lo mejor de estos días cabe en una pausa.'
];
document.addEventListener('DOMContentLoaded', () => { if (esNavidad()) document.body.classList.add('navidad'); });

// ===================== INICIO EN MOSAICO: lo que toca hoy, de un vistazo =====================
function sugerenciaAhora() {
    const hoy = new Date(), esp = esNavidad(hoy) && NAVIDAD_DIAS[hoy.getMonth() + '-' + hoy.getDate()];
    if (esp) return esp;
    const m = musicaMomentoAhora();
    if (m === 'manana') return { k: 'Para esta mañana', p: 'box', c: 6 };
    if (m === 'noche') return { k: 'Para esta noche', p: '4-7-8b', c: 4 };
    const plan = cieloSemana(new Date()).plan;                 // por la tarde, la de la semana
    return { k: 'Para esta tarde', p: plan.p, c: plan.c };
}
let _fromHome = false;
function empezarSugerida() {
    const s = sugerenciaAhora();
    _fromHome = true;
    start(s.p);
    setTimeout(() => { try { setCycleTarget(s.c); } catch (e) {} }, 250);
}
// El arco del mes lunar (pantalla grande): el ciclo entero (~29,5 días) en un arco, nueva en los extremos y llena arriba.
// Los días ya vividos del ciclo, más tenues; la luna de hoy, grande, respira con su luz al ritmo de la semana.
const lunaSVG = (p, size) => CIELO.moonSVG(p, size).replace('fill="#d9cdbd"', 'fill="#8d7b6e"');   // lado oscuro con más contraste
function renderLunasSemana(pk) { pintarArcoLunar(document.getElementById('hbLunas'), pk); }
function pintarArcoLunar(box, pk) {
    if (!box) return;
    const SIN = 29.530588853, pHoy = CIELO.moon(new Date()).p, dHoy = Math.floor(pHoy * SIN);
    const W = 214, H = 126, cx = W / 2, cy = 112, rx = 94, ry = 96, N = 30;
    const pos = p => { const a = Math.PI * (1 - p); return [cx + rx * Math.cos(a), cy - ry * Math.sin(a)]; };
    let g = '';
    for (let k = 0; k < N; k++) {
        const p = Math.min((k + 0.5) / SIN, 0.999); if (k === dHoy) continue;
        const [x, y] = pos(p), sz = 12.5;
        g += lunaSVG(p, sz).replace('<svg ', `<svg x="${(x - sz / 2).toFixed(1)}" y="${(y - sz / 2).toFixed(1)}" opacity="${k < dHoy ? 0.45 : 1}" `);
    }
    const [hx, hy] = pos(pHoy), hs = 28;
    g += `<circle class="hb-luna-halo" cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="17" fill="#fff3c4"/>`
       + `<g class="hb-luna-hoy">` + lunaSVG(pHoy, hs).replace('<svg ', `<svg x="${(hx - hs / 2).toFixed(1)}" y="${(hy - hs / 2).toFixed(1)}" `) + '</g>';
    const fase = CIELO.moon(new Date()).name;
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" aria-hidden="true">${g}`
        + `<text x="${cx}" y="${cy - 26}" text-anchor="middle" class="hb-arco-k">día ${dHoy + 1} de 29</text>`
        + `<text x="${cx}" y="${cy - 8}" text-anchor="middle" class="hb-arco-f">${fase.toLowerCase()}</text>`
        + `<text x="${cx - rx}" y="${H - 1}" text-anchor="middle" class="hb-arco-l">nueva</text>`
        + `<text x="${cx + rx}" y="${H - 1}" text-anchor="middle" class="hb-arco-l">nueva</text></svg>`;
    const halo = box.querySelector('.hb-luna-halo'), luna = box.querySelector('.hb-luna-hoy');
    if (!halo || !halo.animate) return;
    try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    const fases = (typeof patterns !== 'undefined' && patterns[pk]) || patterns['5-5'];
    const total = fases.reduce((a, f) => a + f.b, 0);
    const mk = (on, off) => { let t = 0, e = off; const kf = [Object.assign({ offset: 0 }, off)];
        fases.forEach(f => { t += f.b; e = f.y === 'rise' ? on : f.y === 'fall' ? off : e; kf.push(Object.assign({ offset: t / total, easing: 'ease-in-out' }, e)); }); return kf; };
    const opt = { duration: total * 1000, iterations: Infinity };
    halo.animate(mk({ opacity: 0.95, transform: 'scale(1.25)' }, { opacity: 0.25, transform: 'scale(0.85)' }), opt);
    luna.animate(mk({ filter: 'brightness(1.12)' }, { filter: 'brightness(0.86)' }), opt);
}
let _homeLecturas = null;
function renderHome() {
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    try {
        const s = sugerenciaAhora(), b = BREATH_NOMBRE[s.p];
        set('hbHeroK', s.k); set('hbHeroP', b[0] + ' · ' + b[1] + ' · ' + s.c + ' rondas');
    } catch (e) {}
    try {
        const c = cieloSemana(new Date());
        set('hbCsT', c.titulo); set('hbCsP', c.plan.tema); set('hbCsB', BREATH_NOMBRE[c.plan.p][1] + ' · ' + c.plan.c + ' rondas');
        renderLunasSemana(c.plan.p);
    } catch (e) {}
    try {
        const m = musicaMomentoAhora(), lista = MUSICA_MOMENTO[m], sem = musicaSemana();
        const x = lista[((sem % lista.length) + lista.length) % lista.length];
        set('hbMuK', { manana: 'Esta mañana', tarde: 'Esta tarde', noche: 'Esta noche' }[m]); set('hbMuT', x.t);
    } catch (e) {}
    const pintarLectura = d => { if (d && d.fija) { set('hbLeK', 'Lo último de ' + (d.fija.autor || '').split(' ')[0]); set('hbLeT', '«' + d.fija.titulo + '»'); } };
    if (_homeLecturas) pintarLectura(_homeLecturas);
    else fetch('/api/lecturas').then(r => r.ok ? r.json() : null).then(d => { if (d) { _homeLecturas = d; pintarLectura(d); } }).catch(() => {});
}
document.addEventListener('DOMContentLoaded', renderHome);
setInterval(renderHome, 10 * 60 * 1000);

// --- LÓGICA DEFINITIVA PAISAJE SONORO ---

function openSoundscapeSettings(fromBreathing) {
    const overlay = document.getElementById('psOverlay');
    if(overlay) {
        overlay.style.display = 'flex';
        overlay._fromBreathing = !!fromBreathing;
        const input = document.getElementById('psPatternInput');
        if(input) input.value = ''; // Limpia textos anteriores
    }
}

function closeSoundscapeSettings() {
    const overlay = document.getElementById('psOverlay');
    const fromBreathing = overlay && overlay._fromBreathing;
    if(overlay) { overlay.style.display = 'none'; overlay._fromBreathing = false; }
    if (typeof state !== 'undefined' && !state.run) {
        if (fromBreathing) {
            openBreathingOverlay();
        } else {
            const menu = document.getElementById('selectionMenu');
            if(menu) { menu.style.display = 'flex'; menu.style.opacity = '1'; }
        }
    }
}

// Función exclusiva para los guiones de esta ventana
function formatPsPattern(inputCaja) {
    let val = inputCaja.value.replace(/[^0-9b]/g, '');
    if (val.length > 0) {
        let formatted = val[0];
        for (let i = 1; i < val.length; i++) {
            if (val[i] === 'b' || val[i-1] === 'b') formatted += val[i];
            else formatted += '-' + val[i];
        }
        inputCaja.value = formatted.substring(0, 10);
    }
}

function startWinterMode() {
    // 1. Recoger el ritmo desde el overlay del Paisaje Sonoro
    const psInput = document.getElementById('psPatternInput');
    let ritmo = psInput ? psInput.value.trim() : "4-4-4-4";
    if (!ritmo) ritmo = "4-4-4-4";

    // 2. SOLUCIÓN DEFINITIVA: construir el array del patrón directamente
    //    y asignarlo a patterns['custom'], sin pasar por el DOM.
    if (typeof window._parsePatternString !== 'function' || typeof window._patterns === 'undefined') {
        alert('Error interno: el motor aún no está listo. Inténtalo de nuevo.');
        return;
    }
    const newPattern = window._parsePatternString(ritmo);
    if (newPattern.length < 2) {
        alert('Introduce al menos 2 fases válidas, por ejemplo: 4-4-4-4');
        return;
    }
    window._patterns['custom'] = newPattern;

    // 3. Cerrar la ventana blanca directamente (sin tocar navegación)
    const psOverlay = document.getElementById('psOverlay');
    if(psOverlay) { psOverlay.style.display = 'none'; psOverlay._fromBreathing = false; }

    // 4. Iniciar el motor nativo y silenciar el ambient (no aplica en modo Paisaje)
    try {
        start('custom');
    } catch (e) {
        console.error("Error al arrancar:", e);
    }
    // start() puede haber arrancado ambientAudio — lo paramos de inmediato
    if (typeof ambientAudio !== 'undefined' && ambientAudio) {
        ambientAudio.pause();
        ambientAudio.currentTime = 0;
    }

    // 5. Activar modo paisaje y audio
    // Lo hacemos con un pequeño delay para que el motor esté estable
    setTimeout(() => {
        if (typeof state !== 'undefined' && state.run === true) {
            state.winterMode = true;
            document.querySelector('.app-layout').classList.add('winter-mode');
            
            const vid = document.getElementById('bgVideo');
            if(vid) { vid.currentTime = 0; vid.play().catch(e=>console.log(e)); }
            
            // El <audio id="winterAudio"> ya tiene el src fijo en el HTML, no lo reasignamos
            const aud = document.getElementById('winterAudio');
            if(aud) {
                aud.currentTime = 0;
                aud.volume = 0.5;
                if(state.music) aud.play().catch(e=>console.log(e));
            }

            document.documentElement.style.setProperty('--c-phase', '#ffffff');
        }
    }, 200);
}

// ══════════════════════════════════════════════
// HAZ FOCO — LÓGICA COMPLETA
// ══════════════════════════════════════════════

const FOCUS_CONFIG = {
    brown: {
        type: 'RUIDO MARRÓN',
        name: 'Tierra y Liberación',
        freq: '174 Hz · tono grave para soltar tensión',
        hz: 174,
        orbFrom: 'radial-gradient(circle at 35% 35%, #a1887f, #6d4c41)',
        noiseType: 'brown'
    },
    pink: {
        type: 'RUIDO ROSA',
        name: 'Claridad',
        freq: '528 Hz · tono claro y luminoso',
        hz: 528,
        orbFrom: 'radial-gradient(circle at 35% 35%, #f48fb1, #c2185b)',
        noiseType: 'pink'
    },
    green: {
        type: 'RUIDO VERDE',
        name: 'Calma Activa',
        freq: '396 Hz · tono sereno y estable',
        hz: 396,
        orbFrom: 'radial-gradient(circle at 35% 35%, #a5d6a7, #388e3c)',
        noiseType: 'green'
    }
};

let focusAudioCtx = null;
let focusAudioNodes = [];
let focusRunning = false;
let focusSeconds = 0;
let focusInterval = null;
let focusCurrentType = null;
let focusMasterGain = null;
let focusToneGain = null;   // ganancia independiente del tono
let focusNoiseGain = null;  // ganancia independiente del ruido
let focusCountdownTotal = 0;   // segundos totales elegidos (0 = sin límite)
let focusTimerIndex = 0;       // índice seleccionado en el scroll
let focusMode = 'both';     // 'both' | 'noise' | 'tone'

// ── ENTORNO PERSONALIZADO — PAD ──
const PAD_FREQ_DESCS = {
    0:   'Sin tono · solo ruido',
    174: '174 Hz · grave y envolvente',
    396: '396 Hz · sereno, como un suelo firme',
    528: '528 Hz · claro y luminoso',
    639: '639 Hz · cálido y abierto',
    741: '741 Hz · brillante y despierto',
};

let padPosX = 0.5;   // 0=marrón, 0.5=rosa, 1=verde
let padPosY = 0.6;   // 0=arriba(suave), 1=abajo(intenso)
let padFreqHz = 174;
let padRunning = false;
let padAudioCtx = null;
let padNoiseNode = null, padNoiseGain = null;
let padToneOsc = null, padToneGain = null;
let padAnimFrame = null;
let padCountdownTotal = 0;
let padSeconds = 0;
let padInterval = null;
let padTimerNotify = true;
let ptpIndex = 0;
let ptpInitialized = false;

function openNoisePad() {
    document.getElementById('focusSelectOverlay').style.display = 'none';
    const overlay = document.getElementById('focusPadOverlay');
    overlay.classList.add('open');
    initPadCanvas();
    updatePadCursor();
}

function closeNoisePad() {
    clearInterval(padInterval);
    stopPadAudio();
    document.getElementById('focusPadOverlay').classList.remove('open');
    document.getElementById('padTimerPanel').style.display = 'none';
    padRunning = false;
    padSeconds = 0;
    padCountdownTotal = 0;
    ptpIndex = 0;
    ptpInitialized = false;
    document.getElementById('padPlayBtn').textContent = 'Iniciar';
    document.getElementById('padTimerBtn').classList.remove('active', 'has-time');
    document.getElementById('padTimerBadge').textContent = '';
    document.getElementById('focusSelectOverlay').style.display = 'flex';
}

function initPadCanvas() {
    const canvas = document.getElementById('noisePadCanvas');
    const wrap = document.getElementById('padWrap');
    const size = wrap.offsetWidth;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Gradiente horizontal: marrón → rosa → verde
    const gX = ctx.createLinearGradient(0, 0, size, 0);
    gX.addColorStop(0,    '#8d6e63');
    gX.addColorStop(0.5,  '#f06292');
    gX.addColorStop(1,    '#66bb6a');
    ctx.fillStyle = gX;
    ctx.fillRect(0, 0, size, size);

    // Overlay vertical: arriba blanco (suave) → abajo oscuro (intenso)
    const gY = ctx.createLinearGradient(0, 0, 0, size);
    gY.addColorStop(0,   'rgba(255,255,255,0.7)');
    gY.addColorStop(0.5, 'rgba(255,255,255,0)');
    gY.addColorStop(1,   'rgba(0,0,0,0.45)');
    ctx.fillStyle = gY;
    ctx.fillRect(0, 0, size, size);

    // Eventos touch y mouse
    const onMove = (nx, ny) => {
        padPosX = Math.max(0, Math.min(1, nx));
        padPosY = Math.max(0, Math.min(1, ny));
        updatePadCursor();
        if (padRunning) applyPadAudio();
    };

    wrap.addEventListener('mousedown', (e) => {
        const r = wrap.getBoundingClientRect();
        onMove((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
        const onMM = (e) => {
            const r = wrap.getBoundingClientRect();
            onMove((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
        };
        window.addEventListener('mousemove', onMM);
        window.addEventListener('mouseup', () => window.removeEventListener('mousemove', onMM), { once: true });
    });

    wrap.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const r = wrap.getBoundingClientRect();
        const t = e.touches[0];
        onMove((t.clientX - r.left) / r.width, (t.clientY - r.top) / r.height);
    }, { passive: false });

    wrap.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const r = wrap.getBoundingClientRect();
        const t = e.touches[0];
        onMove((t.clientX - r.left) / r.width, (t.clientY - r.top) / r.height);
    }, { passive: false });
}

function updatePadCursor() {
    const wrap = document.getElementById('padWrap');
    const cursor = document.getElementById('padCursor');
    cursor.style.left = (padPosX * 100) + '%';
    cursor.style.top  = (padPosY * 100) + '%';
}

function setPadFreq(hz) {
    padFreqHz = hz;
    document.querySelectorAll('.pad-freq-btn').forEach(b => b.classList.toggle('active', parseInt(b.dataset.hz) === hz));
    document.getElementById('padFreqDesc').textContent = PAD_FREQ_DESCS[hz] || '';
    if (padRunning && padToneOsc) {
        if (hz === 0) {
            padToneGain.gain.setTargetAtTime(0, padAudioCtx.currentTime, 0.1);
        } else {
            padToneOsc.frequency.setValueAtTime(hz, padAudioCtx.currentTime);
            padToneGain.gain.setTargetAtTime(0.06, padAudioCtx.currentTime, 0.1);
        }
    }
}

function togglePadSession() {
    if (!padRunning) {
        padRunning = true;
        document.getElementById('padPlayBtn').textContent = 'Pausar';
        startPadAudio();
        padInterval = setInterval(() => {
            if (padCountdownTotal > 0) {
                const remaining = padCountdownTotal - padSeconds - 1;
                if (remaining <= 0) {
                    clearInterval(padInterval);
                    padRunning = false;
                    document.getElementById('padPlayBtn').textContent = 'Iniciar';
                    // Fade out suave 3 segundos
                    if (padAudioCtx && padNoiseGain) {
                        const t = padAudioCtx.currentTime;
                        padNoiseGain.gain.linearRampToValueAtTime(0, t + 3);
                        if (padToneGain) padToneGain.gain.linearRampToValueAtTime(0, t + 3);
                        setTimeout(() => {
                            stopPadAudio();
                            if (padTimerNotify) {
                                setTimeout(() => alert('✅ Sesión completada\n\n¡Bien hecho! Has completado tu sesión de foco.'), 200);
                            }
                        }, 3100);
                    }
                    return;
                }
                padSeconds++;
            } else {
                padSeconds++;
            }
        }, 1000);
    } else {
        padRunning = false;
        document.getElementById('padPlayBtn').textContent = 'Continuar';
        clearInterval(padInterval);
        if (padAudioCtx) padAudioCtx.suspend().catch(() => {});
    }
}

function startPadAudio() {
    if (!padAudioCtx) padAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (padAudioCtx.state === 'suspended') padAudioCtx.resume();

    // Nodo de ruido blanco (buffer)
    const bufSize = padAudioCtx.sampleRate * 2;
    const buf = padAudioCtx.createBuffer(1, bufSize, padAudioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

    padNoiseNode = padAudioCtx.createBufferSource();
    padNoiseNode.buffer = buf;
    padNoiseNode.loop = true;

    // Filtro para dar color al ruido según posX
    const filter = padAudioCtx.createBiquadFilter();
    padNoiseNode.connect(filter);

    padNoiseGain = padAudioCtx.createGain();
    filter.connect(padNoiseGain);
    padNoiseGain.connect(padAudioCtx.destination);
    padNoiseNode.start();

    // Tono Solfeggio
    padToneOsc = padAudioCtx.createOscillator();
    padToneOsc.type = 'sine';
    padToneOsc.frequency.value = padFreqHz || 174;
    padToneGain = padAudioCtx.createGain();
    padToneGain.gain.value = padFreqHz === 0 ? 0 : 0.06;
    padToneOsc.connect(padToneGain);
    padToneGain.connect(padAudioCtx.destination);
    padToneOsc.start();

    // Guardar referencia al filtro para applyPadAudio
    padNoiseNode._filter = filter;
    applyPadAudio();
}

function setPadVolume(val) {
    if (!padAudioCtx) return;
    const v = val / 100;
    const t = padAudioCtx.currentTime;
    if (padNoiseGain) padNoiseGain.gain.setTargetAtTime(v * (0.15 + padPosY * 0.45), t, 0.1);
    if (padToneGain && padFreqHz > 0) padToneGain.gain.setTargetAtTime(v * 0.06, t, 0.1);
}

function applyPadAudio() {
    if (!padAudioCtx || !padNoiseNode) return;
    const filter = padNoiseNode._filter;
    const t = padAudioCtx.currentTime;

    // Eje X → tipo de ruido via filtro pasa-bajos / pasa-altos
    // X=0 (marrón): freq baja, X=0.5 (rosa): media, X=1 (verde): alta
    const freq = 200 + padPosX * 2800;  // 200Hz → 3000Hz
    const Q = 0.8 + padPosX * 0.6;
    filter.type = padPosX < 0.5 ? 'lowpass' : 'bandpass';
    filter.frequency.setTargetAtTime(freq, t, 0.1);
    filter.Q.setTargetAtTime(Q, t, 0.1);

    // Eje Y → volumen base · modulado por el slider
    const sliderVal = (document.getElementById('padVolume')?.value || 60) / 100;
    const vol = sliderVal * (0.15 + padPosY * 0.45);
    padNoiseGain.gain.setTargetAtTime(vol, t, 0.1);
}

function stopPadAudio() {
    if (padNoiseNode) { try { padNoiseNode.stop(); } catch(e) {} padNoiseNode = null; }
    if (padToneOsc)   { try { padToneOsc.stop();   } catch(e) {} padToneOsc = null; }
    if (padAudioCtx)  { padAudioCtx.close().catch(() => {}); padAudioCtx = null; }
    padNoiseGain = null; padToneGain = null;
}

function togglePadTimerPanel() {
    const panel = document.getElementById('padTimerPanel');
    const isOpen = panel.style.display === 'flex';
    if (isOpen) {
        panel.style.display = 'none';
    } else {
        initPtpScroll();
        panel.style.display = 'flex';
    }
}

function initPtpScroll() {
    const track = document.getElementById('ptpTrack');
    if (!ptpInitialized) {
        track.innerHTML = '';
        FOCUS_DURATIONS.forEach((d, i) => {
            const el = document.createElement('div');
            el.className = 'ftp-item' + (i === ptpIndex ? ' sel' : '');
            el.textContent = d.label;
            el.dataset.index = i;
            track.appendChild(el);
        });
        const wrap = document.getElementById('ptpScrollWrap');
        wrap.addEventListener('wheel', (e) => {
            e.preventDefault();
            if (e.deltaY > 0 && ptpIndex < FOCUS_DURATIONS.length - 1) ptpIndex++;
            else if (e.deltaY < 0 && ptpIndex > 0) ptpIndex--;
            updatePtpScroll();
        }, { passive: false });
        let lastY = 0;
        wrap.addEventListener('touchstart', (e) => { lastY = e.touches[0].clientY; });
        wrap.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const dy = lastY - e.touches[0].clientY;
            lastY = e.touches[0].clientY;
            if (Math.abs(dy) > 10) {
                if (dy > 0 && ptpIndex < FOCUS_DURATIONS.length - 1) ptpIndex++;
                else if (dy < 0 && ptpIndex > 0) ptpIndex--;
                updatePtpScroll();
            }
        }, { passive: false });
        track.addEventListener('click', (e) => {
            const item = e.target.closest('.ftp-item');
            if (item) { ptpIndex = parseInt(item.dataset.index); updatePtpScroll(); }
        });
        ptpInitialized = true;
    }
    updatePtpScroll();
}

function updatePtpScroll() {
    document.querySelectorAll('#ptpTrack .ftp-item').forEach((el, i) => el.classList.toggle('sel', i === ptpIndex));
    const offset = -ptpIndex * 44 + 55;
    document.getElementById('ptpTrack').style.transform = `translateY(${offset}px)`;
}

function confirmPadTimer() {
    const d = FOCUS_DURATIONS[ptpIndex];
    padCountdownTotal = d.seconds;
    padTimerNotify = document.getElementById('ptpNotifyCheck').checked;
    document.getElementById('padTimerPanel').style.display = 'none';
    const btn = document.getElementById('padTimerBtn');
    const badge = document.getElementById('padTimerBadge');
    if (d.seconds > 0) {
        btn.classList.add('active', 'has-time');
        badge.textContent = d.label;
    } else {
        btn.classList.remove('active', 'has-time');
        badge.textContent = '';
    }
    padSeconds = 0;
}

function openFocusSelect() {
    document.getElementById('focusSelectOverlay').style.display = 'flex';
}

function closeFocusSelect() {
    document.getElementById('focusSelectOverlay').style.display = 'none';
}

// ── TEMPORIZADOR DE SESIÓN ──
const FOCUS_DURATIONS = [
    { label: 'Sin límite', seconds: 0 },
    { label: '5 min',  seconds: 5 * 60 },
    { label: '10 min', seconds: 10 * 60 },
    { label: '15 min', seconds: 15 * 60 },
    { label: '20 min', seconds: 20 * 60 },
    { label: '25 min', seconds: 25 * 60 },
    { label: '30 min', seconds: 30 * 60 },
    { label: '45 min', seconds: 45 * 60 },
    { label: '60 min', seconds: 60 * 60 },
    { label: '90 min', seconds: 90 * 60 },
];

let ftpIndex = 0;
let ftpNotify = true;
let ftpInitialized = false;

function toggleFocusTimerPanel() {
    const panel = document.getElementById('focusTimerPanel');
    const isOpen = panel.classList.contains('open');
    if (isOpen) {
        panel.classList.remove('open');
    } else {
        initFtpScroll();
        panel.classList.add('open');
    }
}

function initFtpScroll() {
    const track = document.getElementById('ftpTrack');
    if (!ftpInitialized) {
        track.innerHTML = '';
        FOCUS_DURATIONS.forEach((d, i) => {
            const el = document.createElement('div');
            el.className = 'ftp-item' + (i === ftpIndex ? ' sel' : '');
            el.textContent = d.label;
            el.dataset.index = i;
            track.appendChild(el);
        });
        // Rueda ratón
        const wrap = document.getElementById('ftpScrollWrap');
        wrap.addEventListener('wheel', (e) => {
            e.preventDefault();
            if (e.deltaY > 0 && ftpIndex < FOCUS_DURATIONS.length - 1) ftpIndex++;
            else if (e.deltaY < 0 && ftpIndex > 0) ftpIndex--;
            updateFtpScroll();
        }, { passive: false });
        // Touch
        let lastY = 0;
        wrap.addEventListener('touchstart', (e) => { lastY = e.touches[0].clientY; });
        wrap.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const dy = lastY - e.touches[0].clientY;
            lastY = e.touches[0].clientY;
            if (Math.abs(dy) > 10) {
                if (dy > 0 && ftpIndex < FOCUS_DURATIONS.length - 1) ftpIndex++;
                else if (dy < 0 && ftpIndex > 0) ftpIndex--;
                updateFtpScroll();
            }
        }, { passive: false });
        // Click
        track.addEventListener('click', (e) => {
            const item = e.target.closest('.ftp-item');
            if (item) { ftpIndex = parseInt(item.dataset.index); updateFtpScroll(); }
        });
        ftpInitialized = true;
    }
    updateFtpScroll();
}

function updateFtpScroll() {
    document.querySelectorAll('.ftp-item').forEach((el, i) => el.classList.toggle('sel', i === ftpIndex));
    const offset = -ftpIndex * 44 + 55;
    document.getElementById('ftpTrack').style.transform = `translateY(${offset}px)`;
}

function confirmFocusTimer() {
    const d = FOCUS_DURATIONS[ftpIndex];
    focusCountdownTotal = d.seconds;
    ftpNotify = document.getElementById('ftpNotifyCheck').checked;
    // Cerrar panel
    document.getElementById('focusTimerPanel').classList.remove('open');
    // Actualizar botón con badge
    const btn = document.getElementById('focusTimerBtn');
    const badge = document.getElementById('focusTimerBadge');
    if (d.seconds > 0) {
        btn.classList.add('active', 'has-time');
        badge.textContent = d.label;
        // Actualizar display del orbe
        const m = String(Math.floor(d.seconds / 60)).padStart(2, '0');
        const s = String(d.seconds % 60).padStart(2, '0');
        document.getElementById('focusTimer').textContent = `${m}:${s}`;
        document.getElementById('focusTimerLabel').textContent = 'restante';
    } else {
        btn.classList.remove('active', 'has-time');
        badge.textContent = '';
        if (!focusRunning) {
            document.getElementById('focusTimer').textContent = '00:00';
            document.getElementById('focusTimerLabel').textContent = 'en curso';
        }
    }
    focusSeconds = 0;
}

function initFocusTimerScroll() {}  // legacy — ya no se usa desde focusSelectOverlay
function updateFocusTimerScroll() {}

function startFocusSession(type) {
    focusCurrentType = type;
    const cfg = FOCUS_CONFIG[type];

    // Actualizar textos
    document.getElementById('focusSessionType').textContent = cfg.type;
    document.getElementById('focusSessionName').textContent = cfg.name;
    document.getElementById('focusSessionFreq').textContent = cfg.freq;

    // Color de la orb
    document.getElementById('focusOrb').style.background = cfg.orbFrom;

    // Reset estado
    focusRunning = false;
    focusSeconds = 0;
    focusCountdownTotal = 0;
    ftpIndex = 0;
    ftpInitialized = false;
    focusMode = 'both';
    document.getElementById('focusTimer').textContent = '00:00';
    document.getElementById('focusTimerLabel').textContent = 'en curso';
    document.getElementById('focusMainBtn').textContent = 'Iniciar';
    // Reset botón timer
    const timerBtn = document.getElementById('focusTimerBtn');
    timerBtn.classList.remove('active', 'has-time');
    document.getElementById('focusTimerBadge').textContent = '';
    document.getElementById('focusTimerPanel').classList.remove('open');
    document.getElementById('focusVolume').value = 70;
    // Reset selector de modo
    ['modeBtnBoth','modeBtnNoise','modeBtnTone'].forEach(id => document.getElementById(id).classList.remove('active'));
    document.getElementById('modeBtnBoth').classList.add('active');
    // Nota 174 Hz — solo en marrón
    document.getElementById('focus174note').style.display = (type === 'brown') ? 'block' : 'none';

    // Cerrar selección y abrir sesión
    closeFocusSelect();
    document.getElementById('focusSessionOverlay').style.display = 'flex';
}

function toggleFocusSession() {
    if (!focusRunning) {
        focusRunning = true;
        document.getElementById('focusMainBtn').textContent = 'Pausar';
        startFocusAudio(focusCurrentType);
        focusInterval = setInterval(() => {
            if (focusCountdownTotal > 0) {
                // Cuenta regresiva
                const remaining = focusCountdownTotal - focusSeconds - 1;
                if (remaining <= 0) {
                    clearInterval(focusInterval);
                    focusRunning = false;
                    document.getElementById('focusTimer').textContent = '00:00';
                    document.getElementById('focusTimerLabel').textContent = 'completado ✓';
                    document.getElementById('focusMainBtn').textContent = 'Iniciar';
                    // Fade out suave 3 segundos
                    if (focusAudioCtx && focusNoiseGain && focusToneGain) {
                        const t = focusAudioCtx.currentTime;
                        focusNoiseGain.gain.linearRampToValueAtTime(0, t + 3);
                        focusToneGain.gain.linearRampToValueAtTime(0, t + 3);
                        setTimeout(() => {
                            stopFocusAudio();
                            const orb = document.getElementById('focusOrb');
                            orb.style.background = 'radial-gradient(circle at 40% 35%, #a5d6a7, #43a047)';
                            if (ftpNotify) {
                                setTimeout(() => alert('✅ Sesión completada\n\n¡Bien hecho! Has completado tu sesión de foco.'), 200);
                            }
                        }, 3100);
                    }
                    return;
                }
                focusSeconds++;
                const m = String(Math.floor(remaining / 60)).padStart(2, '0');
                const s = String(remaining % 60).padStart(2, '0');
                document.getElementById('focusTimer').textContent = `${m}:${s}`;
            } else {
                // Cronómetro ascendente (sin límite)
                focusSeconds++;
                const m = String(Math.floor(focusSeconds / 60)).padStart(2, '0');
                const s = String(focusSeconds % 60).padStart(2, '0');
                document.getElementById('focusTimer').textContent = `${m}:${s}`;
            }
        }, 1000);
    } else {
        focusRunning = false;
        document.getElementById('focusMainBtn').textContent = 'Continuar';
        clearInterval(focusInterval);
        if (focusAudioCtx) focusAudioCtx.suspend().catch(() => {});
    }
}

function stopFocusSession() {
    clearInterval(focusInterval);
    focusRunning = false;
    stopFocusAudio();
    focusSeconds = 0;
    document.getElementById('focusTimerPanel').classList.remove('open');
    document.getElementById('focusSessionOverlay').style.display = 'none';
    document.getElementById('focusSelectOverlay').style.display = 'flex';
}

function setFocusVolume(val) {
    if (!focusAudioCtx) return;
    const v = val / 100;
    if (focusNoiseGain) focusNoiseGain.gain.setTargetAtTime(
        (focusMode === 'tone') ? 0 : v * 0.42, focusAudioCtx.currentTime, 0.1);
    if (focusToneGain) focusToneGain.gain.setTargetAtTime(
        (focusMode === 'noise') ? 0 : v * 0.18, focusAudioCtx.currentTime, 0.1);
}

function setFocusMode(mode) {
    focusMode = mode;
    // Actualizar botones
    ['modeBtnBoth','modeBtnNoise','modeBtnTone'].forEach(id => document.getElementById(id).classList.remove('active'));
    const map = { both:'modeBtnBoth', noise:'modeBtnNoise', tone:'modeBtnTone' };
    document.getElementById(map[mode]).classList.add('active');
    // Aplicar volumen inmediatamente si hay audio activo
    if (focusAudioCtx && focusRunning) {
        const v = document.getElementById('focusVolume').value / 100;
        const now = focusAudioCtx.currentTime;
        // Cancelar cualquier ramp pendiente antes de cambiar — esto es clave
        if (focusNoiseGain) {
            focusNoiseGain.gain.cancelScheduledValues(now);
            focusNoiseGain.gain.setTargetAtTime((mode === 'tone')  ? 0 : v * 0.42, now, 0.3);
        }
        if (focusToneGain) {
            focusToneGain.gain.cancelScheduledValues(now);
            focusToneGain.gain.setTargetAtTime((mode === 'noise') ? 0 : v * 0.18, now, 0.3);
        }
    }
}

// ── MOTOR DE AUDIO ──────────────────────────────

function startFocusAudio(type) {
    stopFocusAudio();
    try {
        focusAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (focusAudioCtx.state === 'suspended') focusAudioCtx.resume();
        focusAudioNodes = [];

        const v = document.getElementById('focusVolume').value / 100;

        // Ganancia independiente para el ruido
        focusNoiseGain = focusAudioCtx.createGain();
        focusNoiseGain.gain.setValueAtTime(0, focusAudioCtx.currentTime);
        const noiseTarget = (focusMode === 'tone') ? 0 : v * 0.42;
        focusNoiseGain.gain.linearRampToValueAtTime(noiseTarget, focusAudioCtx.currentTime + 3);
        focusNoiseGain.connect(focusAudioCtx.destination);

        // Ganancia independiente para el tono
        focusToneGain = focusAudioCtx.createGain();
        focusToneGain.gain.setValueAtTime(0, focusAudioCtx.currentTime);
        const toneTarget = (focusMode === 'noise') ? 0 : v * 0.18;
        focusToneGain.gain.linearRampToValueAtTime(toneTarget, focusAudioCtx.currentTime + 5);
        focusToneGain.connect(focusAudioCtx.destination);

        if (type === 'brown') createFocusBrownNoise();
        else if (type === 'pink') createFocusPinkNoise();
        else if (type === 'green') createFocusGreenNoise();

        addFocusTone(FOCUS_CONFIG[type].hz);
    } catch(e) { console.warn('Focus audio error', e); }
}

function stopFocusAudio() {
    if (focusAudioCtx) {
        focusAudioNodes.forEach(n => { try { n.stop?.(); } catch(e) {} });
        focusAudioCtx.close().catch(() => {});
        focusAudioCtx = null;
        focusAudioNodes = [];
        focusMasterGain = null;
        focusToneGain = null;
        focusNoiseGain = null;
    }
}

function createFocusBrownNoise() {
    const bufferSize = focusAudioCtx.sampleRate * 4;
    const buffer = focusAudioCtx.createBuffer(1, bufferSize, focusAudioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
    }
    const source = focusAudioCtx.createBufferSource();
    source.buffer = buffer; source.loop = true;
    const filter = focusAudioCtx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 600;
    source.connect(filter); filter.connect(focusNoiseGain);
    source.start();
    focusAudioNodes.push(source);
}

function createFocusPinkNoise() {
    const bufferSize = focusAudioCtx.sampleRate * 4;
    const buffer = focusAudioCtx.createBuffer(1, bufferSize, focusAudioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
    for (let i = 0; i < bufferSize; i++) {
        const w = Math.random() * 2 - 1;
        b0=0.99886*b0+w*0.0555179; b1=0.99332*b1+w*0.0750759;
        b2=0.96900*b2+w*0.1538520; b3=0.86650*b3+w*0.3104856;
        b4=0.55000*b4+w*0.5329522; b5=-0.7616*b5-w*0.0168980;
        data[i] = (b0+b1+b2+b3+b4+b5+b6+w*0.5362)*0.11;
        b6 = w*0.115926;
    }
    const source = focusAudioCtx.createBufferSource();
    source.buffer = buffer; source.loop = true;
    source.connect(focusNoiseGain);
    source.start();
    focusAudioNodes.push(source);
}

function createFocusGreenNoise() {
    const bufferSize = focusAudioCtx.sampleRate * 4;
    const buffer = focusAudioCtx.createBuffer(1, bufferSize, focusAudioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
    for (let i = 0; i < bufferSize; i++) {
        const w = Math.random() * 2 - 1;
        b0=0.99886*b0+w*0.0555179; b1=0.99332*b1+w*0.0750759;
        b2=0.96900*b2+w*0.1538520; b3=0.86650*b3+w*0.3104856;
        b4=0.55000*b4+w*0.5329522; b5=-0.7616*b5-w*0.0168980;
        data[i] = (b0+b1+b2+b3+b4+b5+b6+w*0.5362)*0.11;
        b6 = w*0.115926;
    }
    const source = focusAudioCtx.createBufferSource();
    source.buffer = buffer; source.loop = true;
    // Filtro bandpass para el tono "verde" — más cálido que el rosa puro
    const filter = focusAudioCtx.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = 1200; filter.Q.value = 0.8;
    source.connect(filter); filter.connect(focusNoiseGain);
    source.start();
    focusAudioNodes.push(source);
}

function addFocusTone(hz) {
    const osc = focusAudioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = hz;
    osc.connect(focusToneGain);
    osc.start();
    focusAudioNodes.push(osc);
}


function openBreathingOverlay() {
    // Asegurarse de que el menú principal esté visible detrás
    const menu = document.getElementById('selectionMenu');
    menu.style.display = 'flex';
    menu.style.opacity = '1';
    document.getElementById('breathingOverlay').style.display = 'flex';
}
function closeBreathingOverlay() {
    document.getElementById('breathingOverlay').style.display = 'none';
    // Restaurar menú principal explícitamente
    const menu = document.getElementById('selectionMenu');
    menu.style.display = 'flex';
    menu.style.opacity = '1';
}
function openFocusnautOverlay() {
    document.getElementById('focusnautOverlay').style.display = 'flex';
    renderMusica();
}
function closeFocusnautOverlay() {
    document.getElementById('focusnautOverlay').style.display = 'none';
}

// ── PÍLDORA DE SABIDURÍA — LOS NIYAMAS ──────────────────────────────────────
// Para añadir una serie nueva: crea un array similar a NIYAMAS y una función
// openPildoraOverlay que lo use. La arquitectura del overlay es reutilizable.

const NIYAMAS = [
    {
        nombre: 'Saucha',
        subtitulo: 'la limpieza que no ves en el espejo',
        cuerpo: [
            'Saucha es el primero de los niyamas — esa lista de cosas que el yoga te propone hacer contigo mismo antes de intentar arreglar el mundo. Y empieza por aquí: limpieza. Pureza. Pero no del tipo que vende la tele.',
            'La cocina puede brillar y la mente estar hecha un desastre de listas pendientes, rencores a medio digerir y pensamientos que llevan tres días rondando sin pagar alquiler. Saucha pregunta: <em>¿y eso, cuándo lo limpias?</em>',
            'No es perfeccionismo. No es hacerse el puro ni vivir en blanco y beige. Es más bien esto: notar qué entra en ti — por los ojos, por las palabras que dices, por lo que comes, por con quién te juntas — y preguntarte si eso te aclara o te enturbia.'
        ],
        cita: 'Una respiración consciente, por cierto, es Saucha pura.<br>Entra aire. Sale lo que ya no sirve.',
        practica: 'Tres rondas de <strong>4-7-8</strong> antes de dormir. Cuatro de entrada, siete de silencio, ocho de entrega. Deja salir lo que se acumuló.'
    },
    {
        nombre: 'Santosha',
        subtitulo: 'la paz que no espera a que todo esté bien',
        cuerpo: [
            'La aceptación serena no es resignación.',
            'Santosha es el segundo niyama, y quizás el más malinterpretado. No dice que te conformes, que no aspires, que te quedes quieto. Dice algo más difícil: que puedas estar bien ahora, con lo que hay, sin esperar a que llegue lo que falta.',
            'Vivimos aplazando la calma. Cuando acabe esto, cuando tenga aquello, cuando todo encaje. Santosha señala ese hábito con amabilidad y pregunta: <em>¿y si el momento de estar en paz fuera este?</em>',
            'No es fácil. Pero es posible practicarlo, un minuto cada vez.'
        ],
        cita: 'La respiración no espera al momento perfecto.<br>Ocurre ahora. Santosha también.',
        practica: 'Dos minutos de <strong>respiración caja</strong>: cuatro tiempos en cada fase. Sin prisa. Solo estar.'
    },
    {
        nombre: 'Tapas',
        subtitulo: 'el fuego que transforma sin destruir',
        cuerpo: [
            'Tapas no es castigo.',
            'La palabra sánscrita tapas viene de calor: el calor que transforma la arcilla en cerámica, el mineral en metal, lo crudo en algo útil. No el fuego que arrasa, sino el que forja.',
            'En la práctica, tapas es la disciplina que eliges. Levantarte aunque no apetezca. Respirar cuando el impulso es reaccionar. Mantener el compromiso contigo mismo cuando nadie mira.',
            'La diferencia con el autocastigo es sutil pero crucial: tapas viene del cuidado, no del miedo. Te exiges porque te importas, no porque no seas suficiente.'
        ],
        cita: 'Cada vez que respiras cuando querrías escapar,<br>tapas está ahí, trabajando.',
        practica: 'Elige un patrón que te cueste un poco: <strong>4-7-8</strong> o personalizado. Completa cinco rondas sin rendirte.'
    },
    {
        nombre: 'Svadhyaya',
        subtitulo: 'mirarte sin el juez dentro',
        cuerpo: [
            'Svadhyaya es autoestudio. Pero no del tipo que te pone nota.',
            'El cuarto niyama invita a observarte: tus patrones, tus reacciones, los pensamientos que se repiten. Con la misma curiosidad con la que observarías algo interesante, no con la lupa del tribunal interior.',
            '<em>¿Por qué reacciono así aquí?</em> <em>¿Esto que hago me acerca o me aleja de lo que quiero ser?</em> No para juzgar la respuesta, sino para conocerla.',
            'Svadhyaya dice que el conocimiento propio es un camino, no un destino. Cada día ves algo nuevo. Cada respiración, si la escuchas, te cuenta algo sobre cómo estás.'
        ],
        cita: 'Observa cómo respiras cuando nadie te ve.<br>Ahí está tu estado real.',
        practica: 'Antes de empezar, tómate 30 segundos: <em>¿cómo llego aquí?</em> Sin filtro. Solo nota. Luego respira con el patrón que elijas.'
    },
    {
        nombre: 'Ishvara Pranidhana',
        subtitulo: 'soltar el control y confiar en el rio',
        cuerpo: [
            'El quinto niyama es el más difícil de pronunciar y el más difícil de practicar.',
            'Ishvara Pranidhana se traduce a veces como rendición a lo divino. Pero no requiere ninguna religión. Requiere algo más extraño para la mente moderna: soltar la ilusión de que puedes controlarlo todo.',
            'Planificas, te preparas, te esfuerzas. Y luego hay cosas que pasan igualmente, o no pasan, o pasan de otra forma. Ishvara Pranidhana dice que puedes hacer tu parte con plena entrega, y soltar el resultado.',
            'No es pasividad. Es hacer bien lo que puedes hacer, y no aferrarte a cómo tiene que salir. El río sabe dónde va aunque tú no lo veas.'
        ],
        cita: 'Inhala: hago lo que puedo.<br>Exhala: suelto lo que no depende de mí.',
        practica: 'Respiración <strong>4-7-8</strong>: en los 7 de retención, visualiza algo que llevas cargando. En los 8 de exhale, déjalo ir. Repite tres veces.'
    }
];

let currentNiyama = 0;
// Práctica concreta de cada Niyama: patrón y rondas (null = la persona elige)
const NIYAMA_PRACTICA = [
    { p: '4-7-8b', c: 3, txt: 'Respirar 4-7-8 · 3 rondas →' },      // Saucha
    { p: 'box',    c: 8, txt: 'Respirar cuadrada · 2 min →' },      // Santosha
    { p: '4-7-8b', c: 5, txt: 'Respirar 4-7-8 · 5 rondas →' },      // Tapas
    null,                                                          // Svadhyaya: elegir
    { p: '4-7-8b', c: 3, txt: 'Respirar 4-7-8 · 3 rondas →' },      // Ishvara Pranidhana
];
let _fromNiyama = false;
function practicarNiyama() {
    const pr = NIYAMA_PRACTICA[currentNiyama];
    closePildoraOverlay();
    if (!pr) { openBreathingOverlay(); return; }
    _fromNiyama = true;
    start(pr.p);
    setTimeout(() => { try { setCycleTarget(pr.c); } catch (e) {} }, 250);   // tras el reinicio que hace start()
}

function openPildoraOverlay(index) {
    currentNiyama = (index === undefined ? 0 : index);
    renderNiyama();
    const overlay = document.getElementById('pildoraOverlay');
    overlay.style.display = 'flex';
    overlay.scrollTop = 0;
}

function navegarNiyama(dir) {
    currentNiyama = (currentNiyama + dir + NIYAMAS.length) % NIYAMAS.length;
    renderNiyama();
}

function renderNiyama() {
    const n = NIYAMAS[currentNiyama];
    if (!n) return;
    document.getElementById('pildoraSerieTag').textContent = 'Los Niyamas · ' + (currentNiyama + 1) + ' de 5';
    document.getElementById('pildoraTitulo').textContent = n.nombre;
    document.getElementById('pildoraSubtitulo').textContent = n.subtitulo;
    document.getElementById('pildoraCuerpo').innerHTML = n.cuerpo.map(function(p) { return '<p>' + p + '</p>'; }).join('');
    document.getElementById('pildoraCita').innerHTML = n.cita;
    document.getElementById('pildoraPractica').innerHTML = n.practica;
    const prBtn = document.getElementById('pildoraPracticaBtn');
    if (prBtn) prBtn.textContent = (NIYAMA_PRACTICA[currentNiyama] || { txt: 'Elegir mi respiración →' }).txt;

    var dots = '';
    for (var i = 0; i < NIYAMAS.length; i++) {
        dots += '<span class="pildora-dot' + (i === currentNiyama ? ' active' : '') + '" onclick="openPildoraOverlay(' + i + ')"></span>';
    }
    document.getElementById('pildoraNavDots').innerHTML = dots;

    document.getElementById('pildoraOverlay').scrollTop = 0;
}

function closePildoraOverlay() {
    document.getElementById('pildoraOverlay').style.display = 'none';
}

// -- REGISTRO DEL SERVICE WORKER ----------------------------------------------
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/service-worker.js', { scope: '/' })
            .then(function(reg) {
                console.log('[App] Service Worker registrado. Scope:', reg.scope);
            })
            .catch(function(err) { console.error('[App] SW error:', err); });

        // Nueva versión activa → recargar, pero nunca en la primera visita (no hay versión anterior)
        // y nunca mientras la persona está a mitad de algo: se aplaza hasta que esté tranquila en el menú.
        const hadController = !!navigator.serviceWorker.controller;
        let reloadPending = false;
        const BUSY_ON = ['reframeOverlay', 'pillOverlay', 'pillEndOverlay', 'shareConfigOverlay', 'shareModal', 'customOverlay', 'psOverlay'];
        function appBusy() {
            if (state.run) return true;
            const ae = document.activeElement;
            if (ae && (ae.tagName === 'TEXTAREA' || ae.tagName === 'INPUT')) return true;
            return BUSY_ON.some(id => { const el = document.getElementById(id); return el && getComputedStyle(el).display !== 'none'; });
        }
        navigator.serviceWorker.addEventListener('controllerchange', function() {
            if (!hadController) { console.log('[App] Primera visita: SW activo, sin recargar.'); return; }
            if (!appBusy()) { console.log('[App] Nuevo SW activo -- recargando.'); window.location.reload(); return; }
            console.log('[App] Nuevo SW activo -- recarga aplazada (la persona está ocupada).');
            reloadPending = true;
        });
        setInterval(function() { if (reloadPending && !appBusy()) window.location.reload(); }, 2000);
    });
}

// --- DIAGNÓSTICO DE ERRORES ---
window.onerror = function(msg, src, line, col, err) {
    console.error('[App] Error no capturado:', msg, 'en', src, line+':'+col, err);
};
window.onunhandledrejection = function(e) {
    console.error('[App] Promise rechazada:', e.reason);
};

    function openNadiInfo() {
        const ov = document.getElementById('nadiInfoOverlay');
        ov.style.display = 'flex';
    }
    function closeNadiInfo() {
        document.getElementById('nadiInfoOverlay').style.display = 'none';
    }

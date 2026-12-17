// 0 = entera (galleta2), 1 = agrietada (up + down unidas), 2 = partida y abierta
let fortuneStep = 0;
let fortunePaperTimer = null;
const FORTUNE_SOUNDS = {
    crack: new Audio('Sonidos/crunch1.mp3'), // Primer clic: agrietar
    split: new Audio('Sonidos/crunch2.mp3')   // Segundo clic: abrir en abanico
};

Object.values(FORTUNE_SOUNDS).forEach(audio => {
    audio.preload = 'auto';
    audio.volume = 0.7;
});

function playFortuneSound(key) {
    const sound = FORTUNE_SOUNDS[key];
    if (!sound) return;
    sound.currentTime = 0;
    sound.play().catch(() => { });
}

function spawnCookieCrumbs(count = 8) {
    const container = document.getElementById('fortune-crumbs');
    if (!container) return;
    container.innerHTML = '';

    for (let i = 0; i < count; i++) {
        const crumb = document.createElement('span');
        crumb.className = 'fortune-crumb';

        // Punto de nacimiento a lo largo de la grieta vertical (28% a 72% de alto)
        const startY = 10 + Math.random() * 55;
        const startX = 48 + Math.random() * 4;

        const size = 5 + Math.random() * 6;
        const tx = (Math.random() - 0.5) * 180;
        const ty = -20 + Math.random() * 140;
        const rot = (Math.random() - 0.5) * 360;

        crumb.style.top = `${startY}%`;
        crumb.style.left = `${startX}%`;
        crumb.style.width = `${size}px`;
        crumb.style.height = `${size * 0.75}px`;
        crumb.style.setProperty('--tx', `${tx}px`);
        crumb.style.setProperty('--ty', `${ty}px`);
        crumb.style.setProperty('--rot', `${rot}deg`);
        container.appendChild(crumb);
    }
}

// 1. Añadir en FORTUNE_SOUNDS (un MP3 silencioso válido embebido, sin archivos extra)
const SILENT_AUDIO = new Audio("data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCA//////////////////////////////8AAAAALGF2YzU4LjU0LjEwMAAAAAAAAAAAAAAAAAAAAAAAAAAA");

function unlockFortuneAudio() {
    // Desbloquea el audio silencioso y pre-calienta crunch1 y crunch2 en el gesto inicial
    [SILENT_AUDIO, FORTUNE_SOUNDS.crack, FORTUNE_SOUNDS.split].forEach(audio => {
        if (!audio) return;
        const prevVol = audio.volume;
        audio.volume = 0;
        const p = audio.play();
        if (p !== undefined) {
            p.then(() => {
                audio.pause();
                audio.currentTime = 0;
                audio.volume = prevVol;
            }).catch(() => {
                audio.volume = prevVol;
            });
        }
    });
}


function isFortuneModalOpen() {
    const modal = document.getElementById('fortune-modal');
    return modal && !modal.classList.contains('pointer-events-none');
}


function openFortuneCookie() {
    unlockFortuneAudio();

    const modal = document.getElementById('fortune-modal');
    const stage = document.getElementById('fortune-cookie-stage');
    const wholeImg = document.getElementById('fortune-whole');
    const layerUp = document.getElementById('fortune-layer-up');
    const layerDown = document.getElementById('fortune-layer-down');
    const glow = document.getElementById('fortune-glow');
    const crumbs = document.getElementById('fortune-crumbs');
    const hint = document.getElementById('fortune-tap-hint');
    const paper = document.getElementById('fortune-paper');
    const msgEl = document.getElementById('fortune-message-text');
    const closeBtn = paper?.querySelector('button');
    if (!modal || isFortuneModalOpen()) return;

    clearTimeout(fortunePaperTimer);

    // 1. Apagar transiciones temporalmente para reiniciar al instante sin animación inversa
    [layerUp, layerDown, paper, glow].forEach(el => { if (el) el.style.transition = 'none'; });

    wholeImg.classList.remove('hidden');
    layerUp.classList.add('hidden');
    layerDown.classList.add('hidden');
    layerUp.style.transform = 'translate(0, 0) rotate(0deg)';
    layerDown.style.transform = 'translate(0, 0) rotate(0deg)';

    glow.classList.add('scale-0', 'opacity-0');
    glow.classList.remove('scale-110', 'opacity-100');
    if (crumbs) crumbs.innerHTML = '';

    paper.classList.add('scale-50', 'translate-y-4', 'opacity-0', 'pointer-events-none');
    paper.classList.remove('scale-100', 'translate-y-0', 'opacity-100', 'z-30');
    if (msgEl) msgEl.textContent = '';

    void layerUp.offsetWidth;
    [layerUp, layerDown, paper, glow].forEach(el => { if (el) el.style.transition = ''; });

    // 2. Preparar estado inicial (paso 0)
    fortuneStep = 0;
    stage.classList.remove('animate-cookie-crack', 'scale-100');
    stage.classList.add('scale-50');

    const ui = FORTUNE_UI[currentLang] || FORTUNE_UI.es;
    hint.textContent = ui.hint1;
    hint.classList.remove('hidden');
    if (closeBtn) closeBtn.textContent = ui.close;

    // 3. Oscurecer fondo y centrar ampliando galleta2.png
    modal.classList.remove('opacity-0', 'pointer-events-none');
    document.body.classList.add('overflow-hidden');
    requestAnimationFrame(() => {
        stage.classList.remove('scale-50');
        stage.classList.add('scale-100');
    });

    pushOverlayHistory('fortune');
}

function handleFortuneScreenClick(event) {
    const stage = document.getElementById('fortune-cookie-stage');
    const wholeImg = document.getElementById('fortune-whole');
    const layerUp = document.getElementById('fortune-layer-up');
    const layerDown = document.getElementById('fortune-layer-down');
    const glow = document.getElementById('fortune-glow');
    const hint = document.getElementById('fortune-tap-hint');
    const paper = document.getElementById('fortune-paper');
    const msgEl = document.getElementById('fortune-message-text');
    const ui = FORTUNE_UI[currentLang] || FORTUNE_UI.es;

    // Si ya está abierta (paso 2) y pulsan en el fondo oscuro (fuera de la papeleta), cerrar
    if (fortuneStep === 2) {
        if (event.target === document.getElementById('fortune-modal')) {
            closeFortuneCookie();
        }
        return;
    }

    // PRIMER CLIC (Paso 0 -> Paso 1): Mostrar galleta agrietada (layer up + layer down unidas)
    if (fortuneStep === 0) {
        fortuneStep = 1;
        wholeImg.classList.add('hidden');
        layerUp.classList.remove('hidden');
        layerDown.classList.remove('hidden');

        // Pequeño temblor de crujido inicial
        stage.classList.remove('animate-cookie-crack');
        void stage.offsetWidth;
        stage.classList.add('animate-cookie-crack');
        spawnCookieCrumbs(50)
        playFortuneSound('crack');

        hint.textContent = ui.hint2;
        return;
    }

    // SEGUNDO CLIC (Paso 1 -> Paso 2): Partir las dos capas con rotación y sacar la papeleta
    if (fortuneStep === 1) {
        fortuneStep = 2;

        const pool = FORTUNE_MESSAGES[currentLang] || FORTUNE_MESSAGES.es;
        const randomMsg = pool[Math.floor(Math.random() * pool.length)];
        if (msgEl) msgEl.textContent = `“${randomMsg}”`;

        hint.classList.add('hidden');
        stage.classList.remove('animate-cookie-crack');
        void stage.offsetWidth;
        stage.classList.add('animate-cookie-crack');
        spawnCookieCrumbs(50);
        playFortuneSound('split');

        // Resplandor dorado interior
        glow.classList.remove('scale-0', 'opacity-0');
        glow.classList.add('scale-110', 'opacity-100');

        // Separación y rotación de las capas superior e inferior dejando espacio al mensaje
        layerUp.style.transform = 'translateX(80px) rotate(20deg)';
        layerDown.style.transform = 'translateX(-80px) rotate(-20deg)';

        // Emerger la papeleta desde el centro
        fortunePaperTimer = setTimeout(() => {
            paper.classList.remove('scale-50', 'translate-y-4', 'opacity-0', 'pointer-events-none');
            paper.classList.add('scale-100', 'translate-y-0', 'opacity-100', 'z-30');
        }, 160);
    }
}

function closeFortuneCookie(fromPopstate = false) {
    const modal = document.getElementById('fortune-modal');
    if (!modal || !isFortuneModalOpen()) return;

    modal.classList.add('opacity-0', 'pointer-events-none');
    document.body.classList.remove('overflow-hidden');
    popOverlayHistory('fortune', fromPopstate);
    clearTimeout(fortunePaperTimer);
}

function preloadFortuneCookieAssets() {
    const images = [
        'Imagenes/Platos/galleta2.png',
        'Imagenes/Platos/galleta layer up.png',
        'Imagenes/Platos/galleta layer down.png'
    ];
    images.forEach(src => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
    });

    Object.values(FORTUNE_SOUNDS).forEach(audio => {
        audio.load();
    });
}
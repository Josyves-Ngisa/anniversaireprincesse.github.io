/* ============================================================
   script.js — Joyeux Anniversaire Princesse Mangongolo ❤️
   ============================================================ */

/* ════════════════════════════════
   1. CANVAS PARTICULES DORÉES
   ════════════════════════════════ */
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let W, H, pts = [];

/** Redimensionne le canvas à la taille de la fenêtre */
function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

/** Génère 80 particules aléatoires */
for (let i = 0; i < 80; i++) {
  pts.push({
    x:  Math.random() * 9999,
    y:  Math.random() * 9999,
    r:  Math.random() * 1.5 + 0.3,
    vx: (Math.random() - 0.5) * 0.15,
    vy: (Math.random() - 0.5) * 0.15,
    a:  Math.random()
  });
}

/** Boucle d'animation des particules */
function drawParticles() {
  ctx.clearRect(0, 0, W, H);

  pts.forEach(p => {
    // Déplacement en boucle
    p.x = ((p.x + p.vx) % W + W) % W;
    p.y = ((p.y + p.vy) % H + H) % H;
    p.a += 0.005;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,168,76,${0.2 + 0.15 * Math.sin(p.a)})`;
    ctx.fill();
  });

  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ════════════════════════════════
   2. CŒURS FLOTTANTS — HERO
   ════════════════════════════════ */
const heroHearts  = document.getElementById('heroHearts');
const heartSymbols = ['❤️', '💖', '💗', '💓', '💕', '✨'];

for (let i = 0; i < 18; i++) {
  const h = document.createElement('div');
  h.className = 'h-heart';
  h.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  h.style.left              = Math.random() * 100 + '%';
  h.style.animationDuration = (6 + Math.random() * 8) + 's';
  h.style.animationDelay    = (Math.random() * 6) + 's';
  h.style.fontSize          = (0.7 + Math.random() * 1.2) + 'rem';
  heroHearts.appendChild(h);
}

/* ════════════════════════════════
   3. MUSIQUE (Web Audio API)
   ════════════════════════════════ */
let audioCtx  = null;
let playing   = false;
let oscNodes  = [];
let gainNode  = null;
let musicLoop = null;

const musicBtn = document.getElementById('musicBtn');

/**
 * Joue une séquence mélodique en boucle
 * via l'API Web Audio (aucun fichier externe requis)
 */
function startMusic() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  gainNode = audioCtx.createGain();
  gainNode.gain.value = 0.05;
  gainNode.connect(audioCtx.destination);

  // Notes : [fréquence Hz, démarrage (s), durée (s)]
  const notes = [
    [523.25, 0,    0.8],
    [659.25, 0.9,  0.8],
    [783.99, 1.8,  0.8],
    [1046.5, 2.7,  1.2],
    [880,    4.9,  0.8],
    [783.99, 5.8,  0.8],
    [659.25, 6.7,  0.8],
    [523.25, 7.6,  1.2],
    [392,    9.8,  0.8],
    [493.88, 10.7, 0.8],
    [587.33, 11.6, 0.8],
    [784,    12.5, 1.2]
  ];

  const loop = () => {
    if (!playing) return;

    const t0 = audioCtx.currentTime;
    oscNodes = [];

    notes.forEach(([freq, s, d]) => {
      const osc = audioCtx.createOscillator();
      const g   = audioCtx.createGain();

      osc.type          = 'sine';
      osc.frequency.value = freq;

      // Enveloppe douce
      g.gain.setValueAtTime(0,    t0 + s);
      g.gain.linearRampToValueAtTime(0.08, t0 + s + 0.05);
      g.gain.linearRampToValueAtTime(0,    t0 + s + d);

      osc.connect(g);
      g.connect(gainNode);

      osc.start(t0 + s);
      osc.stop(t0 + s + d + 0.1);
      oscNodes.push(osc);
    });

    // Relance la boucle toutes les 14 secondes
    musicLoop = setTimeout(loop, 14000);
  };

  loop();
}

/** Arrête proprement la musique */
function stopMusic() {
  clearTimeout(musicLoop);
  oscNodes.forEach(o => { try { o.stop(); } catch (e) {} });
  if (audioCtx) { audioCtx.close(); audioCtx = null; }
}

musicBtn.addEventListener('click', () => {
  if (!playing) {
    playing = true;
    startMusic();
    musicBtn.textContent = '🔇';
  } else {
    playing = false;
    stopMusic();
    musicBtn.textContent = '🎵';
  }
});

/* ════════════════════════════════
   4. SCROLL REVEAL (IntersectionObserver)
   ════════════════════════════════ */
const revealEls = document.querySelectorAll('.reveal');
const tlItems   = document.querySelectorAll('.tl-item');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));
tlItems.forEach(el   => revealObserver.observe(el));

/* ════════════════════════════════
   5. EFFET MACHINE À ÉCRIRE
   ════════════════════════════════ */
const letterText = `Ma très chère Princesse Mangongolo,

En ce jour si particulier, je veux que tu saches à quel point ta présence illumine chacune de mes journées. Tu es bien plus qu'une anniversaire à célébrer — tu es une célébration vivante, un miracle quotidien que je chéris de tout mon être.

On dit que le diamant Cullinan est la plus grande gemme jamais découverte. Mais moi, je sais que la plus précieuse des trouvailles, c'est toi. Tu as cette rareté absolue des êtres qui n'existent qu'une seule fois dans l'univers — unique, pure, éblouissante.

En ce jour d'anniversaire, je ne te souhaite pas seulement du bonheur. Je te souhaite cette paix profonde que l'on ressent quand on sait que l'on est aimée — vraiment, totalement, inconditionnellement.

Bonne anniversaire, ma Princesse. Mon Cullinan. Mon éternité. ❤️`;

const typedEl     = document.getElementById('typedText');
const cursorEl    = document.getElementById('typed-cursor');
let charIndex     = 0;
let typingStarted = false;

/** Ajoute un caractère à la fois */
function typeChar() {
  if (charIndex >= letterText.length) {
    cursorEl.style.display = 'none'; // Cache le curseur à la fin
    return;
  }

  const ch = letterText[charIndex++];

  if (ch === '\n') {
    typedEl.innerHTML += '<br>';
  } else {
    typedEl.innerHTML += ch;
  }

  setTimeout(typeChar, 22); // Vitesse de frappe (ms par caractère)
}

/** Démarre l'effet quand la lettre entre dans le viewport */
const letterBox = document.getElementById('letterBox');

const typingObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !typingStarted) {
      typingStarted = true;
      setTimeout(typeChar, 600); // Légère pause avant de commencer
      typingObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

typingObserver.observe(letterBox);

/* ════════════════════════════════
   6. BOUTON SURPRISE
   ════════════════════════════════ */
const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseMsg = document.getElementById('surpriseMsg');

surpriseBtn.addEventListener('click', () => {
  surpriseMsg.style.display = 'block';
  launchConfetti();
  launchHearts();
});

/**
 * Lance 120 confettis colorés depuis le haut de l'écran
 */
function launchConfetti() {
  const colors = ['#e8386d', '#c9a84c', '#f0d080', '#ff6b9d', '#ffffff', '#8B0000'];

  for (let i = 0; i < 120; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';

    c.style.left             = Math.random() * 100 + 'vw';
    c.style.background       = colors[Math.floor(Math.random() * colors.length)];
    c.style.width            = (6 + Math.random() * 10) + 'px';
    c.style.height           = (6 + Math.random() * 10) + 'px';
    c.style.borderRadius     = Math.random() > 0.5 ? '50%' : '0';
    c.style.animationDuration = (2 + Math.random() * 3) + 's';
    c.style.animationDelay   = (Math.random() * 1.5) + 's';

    document.body.appendChild(c);

    // Nettoyage automatique après l'animation
    setTimeout(() => c.remove(), 5500);
  }
}

/**
 * Lance 30 cœurs qui montent depuis le bas de l'écran
 */
function launchHearts() {
  const heartEmojis = ['❤️', '💖', '💕', '💗'];

  for (let i = 0; i < 30; i++) {
    const h = document.createElement('div');

    h.style.cssText = `
      position: fixed;
      font-size: ${1 + Math.random() * 2}rem;
      left: ${Math.random() * 100}vw;
      bottom: 0;
      z-index: 9999;
      pointer-events: none;
      animation: riseUp ${3 + Math.random() * 4}s linear forwards;
      animation-delay: ${Math.random() * 2}s;
    `;
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    document.body.appendChild(h);
    setTimeout(() => h.remove(), 7000);
  }
}

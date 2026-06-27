/* ============================================================
   ROMANTIC BIRTHDAY PAGE — JavaScript
   Partículas de fondo, pétalos, corazones flotantes y reproductor
   ============================================================ */

'use strict';

// ─────────────────────────────────────────────
// 1.  CANVAS — Partículas de luz + pétalos
// ─────────────────────────────────────────────

const canvas = document.getElementById('bgCanvas');
const ctx    = canvas.getContext('2d');

let W = 0, H = 0;
let particles = [];
let petals    = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

window.addEventListener('resize', () => { resize(); initScene(); });
resize();

/* ── Particle (light sparkle) ── */
class Particle {
  constructor() { this.reset(true); }

  reset(initial = false) {
    this.x  = Math.random() * W;
    this.y  = initial ? Math.random() * H : H + 10;
    this.r  = Math.random() * 1.6 + 0.4;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = -(Math.random() * 0.8 + 0.2);
    this.alpha   = 0;
    this.maxAlpha = Math.random() * 0.55 + 0.15;
    this.life    = 0;
    this.maxLife = Math.random() * 300 + 150;
    // Colour: white / gold / rose
    const palette = ['255,255,255', '212,175,55', '232,88,122', '240,208,96'];
    this.color = palette[Math.floor(Math.random() * palette.length)];
  }

  update() {
    this.life++;
    const t = this.life / this.maxLife;
    this.alpha = t < 0.2
      ? (t / 0.2) * this.maxAlpha
      : t > 0.8
        ? ((1 - t) / 0.2) * this.maxAlpha
        : this.maxAlpha;
    this.x += this.vx + Math.sin(this.life * 0.03) * 0.3;
    this.y += this.vy;
    if (this.life >= this.maxLife) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
    ctx.fill();
  }
}

/* ── Petal (falling rose petal) ── */
class Petal {
  constructor() { this.reset(true); }

  reset(initial = false) {
    this.x     = Math.random() * W;
    this.y     = initial ? Math.random() * H : -30;
    this.size  = Math.random() * 12 + 6;
    this.vx    = (Math.random() - 0.5) * 1.2;
    this.vy    = Math.random() * 1.0 + 0.5;
    this.angle = Math.random() * Math.PI * 2;
    this.vAngle= (Math.random() - 0.5) * 0.04;
    this.alpha = Math.random() * 0.35 + 0.12;
    // Rose pink tones
    const hue = Math.random() * 20 + 340; // 340-360 → pink/rose
    const sat = Math.floor(Math.random() * 30 + 60);
    const lit = Math.floor(Math.random() * 20 + 60);
    this.color = `hsl(${hue},${sat}%,${lit}%)`;
  }

  update() {
    this.x     += this.vx + Math.sin(this.angle * 0.5) * 0.5;
    this.y     += this.vy;
    this.angle += this.vAngle;
    if (this.y > H + 40) this.reset();
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.globalAlpha = this.alpha;
    // Draw a simple ellipse as petal
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size * 0.45, this.size, 0, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    // Highlight shimmer
    ctx.beginPath();
    ctx.ellipse(-this.size * 0.12, -this.size * 0.25, this.size * 0.15, this.size * 0.45, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,0.25)`;
    ctx.fill();
    ctx.restore();
  }
}

function initScene() {
  const pCount = Math.min(Math.floor((W * H) / 6000), 110);
  const petalCount = Math.min(Math.floor(W / 30), 32);
  particles = Array.from({ length: pCount  }, () => new Particle());
  petals    = Array.from({ length: petalCount }, () => new Petal());
}

initScene();

/* ── Render loop ── */
function render() {
  ctx.clearRect(0, 0, W, H);

  // Radial vignette / glow
  const grad = ctx.createRadialGradient(W / 2, H / 2, H * 0.1, W / 2, H / 2, H * 0.85);
  grad.addColorStop(0, 'rgba(80,0,30,0.15)');
  grad.addColorStop(1, 'rgba(0,0,0,0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  petals.forEach(p => { p.update(); p.draw(); });
  particles.forEach(p => { p.update(); p.draw(); });

  requestAnimationFrame(render);
}

render();

// ─────────────────────────────────────────────
// 2.  FLOATING HEARTS
// ─────────────────────────────────────────────

const heartsContainer = document.getElementById('floatingHearts');
const HEART_SYMBOLS   = ['❤️', '🩷', '💕', '💗', '💖', '🌹', '✨', '💫'];

function spawnHeart() {
  const el   = document.createElement('span');
  el.className = 'f-heart';
  el.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];

  const size     = Math.random() * 16 + 10;
  const duration = Math.random() * 12 + 10;
  const delay    = Math.random() * 6;
  const left     = Math.random() * 98;
  const drift    = (Math.random() - 0.5) * 60;

  el.style.cssText = `
    left: ${left}%;
    font-size: ${size}px;
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
    --drift: ${drift}px;
  `;

  // Add horizontal drift via keyframes override
  el.style.setProperty('--drift', drift + 'px');

  heartsContainer.appendChild(el);

  // Remove after animation
  el.addEventListener('animationend', () => el.remove(), { once: true });
}

// Override floatUp to use drift
(function injectDriftKeyframes() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatUp {
      0%   { opacity: 0;   transform: translateY(0) translateX(0) scale(0.6) rotate(0deg); }
      10%  { opacity: 0.75; }
      50%  { transform: translateY(-55vh) translateX(var(--drift)) scale(0.95) rotate(12deg); }
      80%  { opacity: 0.35; }
      100% { opacity: 0;   transform: translateY(-110vh) translateX(calc(var(--drift) * 1.6)) scale(1.05) rotate(25deg); }
    }
  `;
  document.head.appendChild(style);
})();

// Spawn hearts at intervals
function startHearts() {
  spawnHeart();
  const interval = setInterval(() => {
    if (document.visibilityState !== 'hidden') spawnHeart();
  }, 1800);
  return interval;
}

// Stagger initial batch
for (let i = 0; i < 6; i++) {
  setTimeout(spawnHeart, i * 600);
}
setTimeout(startHearts, 4000);

// ─────────────────────────────────────────────
// 3.  MUSIC PLAYER
// ─────────────────────────────────────────────

const audio     = document.getElementById('audio');
const playBtn   = document.getElementById('playBtn');
const playIcon  = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const songTitle = document.getElementById('songTitle');
const playerHint = document.getElementById('playerHint');

let audioUnlocked = false;
let userWantsPlay = false;

/* Read song title from audio source filename if available */
function inferSongTitle() {
  const src = audio.querySelector('source');
  if (!src) return;
  const path = src.getAttribute('src') || '';
  const name = path.split('/').pop().replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
  if (name) songTitle.textContent = name;
}

inferSongTitle();

/* Toggle play/pause */
function setPlayingUI(playing) {
  playIcon.style.display  = playing ? 'none'  : 'block';
  pauseIcon.style.display = playing ? 'block' : 'none';
  playBtn.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproducir música');
}

function playAudio() {
  if (!audio.querySelector('source') && !audio.src) {
    showNoAudioHint();
    return;
  }
  audio.play().then(() => {
    audioUnlocked = true;
    setPlayingUI(true);
    playerHint.style.display = 'none';
  }).catch(() => {
    setPlayingUI(false);
  });
}

function pauseAudio() {
  audio.pause();
  setPlayingUI(false);
}

playBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (audio.paused) {
    userWantsPlay = true;
    playAudio();
  } else {
    userWantsPlay = false;
    pauseAudio();
  }
});

/* First-interaction autoplay on page click/touch (browser policy) */
function handleFirstInteraction() {
  if (!audioUnlocked && audio.querySelector('source')) {
    audioUnlocked = true;
    playAudio();
    document.removeEventListener('click', handleFirstInteraction);
    document.removeEventListener('touchstart', handleFirstInteraction);
    document.removeEventListener('keydown', handleFirstInteraction);
  }
}

document.addEventListener('click',      handleFirstInteraction, { once: false });
document.addEventListener('touchstart', handleFirstInteraction, { once: false });
document.addEventListener('keydown',    handleFirstInteraction, { once: false });

/* Audio events */
audio.addEventListener('ended', () => setPlayingUI(false));
audio.addEventListener('pause', () => setPlayingUI(false));
audio.addEventListener('play',  () => setPlayingUI(true));

/* Hint when no audio source configured */
function showNoAudioHint() {
  playerHint.textContent = '🎵 Añade tu canción en index.html';
  playerHint.style.display = 'block';
}

// ─────────────────────────────────────────────
// 4.  PARALLAX SUBTLE on scroll
// ─────────────────────────────────────────────

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const hero    = document.querySelector('.hero-content');
  if (hero) {
    hero.style.transform = `translateY(${scrollY * 0.18}px)`;
    hero.style.opacity   = Math.max(0, 1 - scrollY / 420);
  }
}, { passive: true });

// ─────────────────────────────────────────────
// 5.  INTERSECTION OBSERVER — letter card
// ─────────────────────────────────────────────

const letterCard = document.querySelector('.letter-card');

if ('IntersectionObserver' in window && letterCard) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animationPlayState = 'running';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  letterCard.style.animationPlayState = 'paused';
  observer.observe(letterCard);
}

// ─────────────────────────────────────────────
// 6.  SHIMMER GLOW on hero title (mouse follow)
// ─────────────────────────────────────────────

document.addEventListener('mousemove', (e) => {
  const title = document.querySelector('.hero-title');
  if (!title) return;
  const rect = title.getBoundingClientRect();
  const cx   = rect.left + rect.width  / 2;
  const cy   = rect.top  + rect.height / 2;
  const dx   = ((e.clientX - cx) / (W / 2)).toFixed(3);
  const dy   = ((e.clientY - cy) / (H / 2)).toFixed(3);
  title.style.transform = `perspective(800px) rotateY(${dx * 3}deg) rotateX(${-dy * 2}deg)`;
}, { passive: true });

document.querySelector('.hero-title')?.addEventListener('mouseleave', () => {
  const title = document.querySelector('.hero-title');
  if (title) title.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
});

// ─────────────────────────────────────────────
// 7.  SEPARATION COUNTER — desde el 22 de junio de 2026
// ─────────────────────────────────────────────

(function initCounter() {
  // Fecha de separación: 22 de junio de 2026 a las 00:00:00 hora local
  const START = new Date('2026-06-22T00:00:00');

  const elDays    = document.getElementById('cDays');
  const elHours   = document.getElementById('cHours');
  const elMinutes = document.getElementById('cMinutes');
  const elSeconds = document.getElementById('cSeconds');

  if (!elDays) return; // Si el elemento no existe, salir

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function animateTick(el) {
    el.classList.remove('tick');
    // Forzar reflow para reiniciar la animación
    void el.offsetWidth;
    el.classList.add('tick');
    setTimeout(() => el.classList.remove('tick'), 150);
  }

  let lastSecond = -1;

  function update() {
    const now     = new Date();
    const diff    = Math.max(0, now - START); // ms transcurridos

    const totalSeconds = Math.floor(diff / 1000);
    const seconds      = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes      = totalMinutes % 60;
    const totalHours   = Math.floor(totalMinutes / 60);
    const hours        = totalHours % 24;
    const days         = Math.floor(totalHours / 24);

    elDays.textContent    = pad(days);
    elHours.textContent   = pad(hours);
    elMinutes.textContent = pad(minutes);
    elSeconds.textContent = pad(seconds);

    // Micro-bounce solo cuando cambia el segundo
    if (seconds !== lastSecond) {
      animateTick(elSeconds);
      if (seconds === 0) {
        animateTick(elMinutes);
        if (minutes === 0) {
          animateTick(elHours);
          if (hours === 0) animateTick(elDays);
        }
      }
      lastSecond = seconds;
    }
  }

  update();
  setInterval(update, 500); // Actualizar cada 500ms para mayor precisión
})();

const SURPRISES = [
  { id: 'ornament-1', order: 1, shortLabel: 'Rest', kind: 'ornament', title: 'You do not always have to be strong', message: 'I know life has been exhausting lately, and you keep carrying everything with so much quiet strength. Please remember that it is okay to feel tired, to slow down, and to put everything down for a little while. Even the strongest hearts deserve a soft place to rest.', whisper: 'Please rest whenever your heart feels heavy.' },
  { id: 'ornament-2', order: 2, shortLabel: 'Gr. 10', kind: 'ornament', title: 'Where our story started', message: 'Whenever I look back to Grade 10, I still smile and laugh about how I had a crush on you and you actually knew the whole time. Back then I thought we would just become distant memories after you told me I would find someone else. Funny how life saved a better chapter for later.', whisper: 'Some people were never meant to stay strangers.' },
  { id: 'ornament-3', order: 3, shortLabel: 'Return', kind: 'ornament', title: 'The message I never expected', message: 'Four quiet years passed, and I truly thought our paths had gone their separate ways forever. Then out of nowhere, during my second year in college, you were the one who reached out first. I still remember how genuinely surprised and glad my heart felt that day.', whisper: 'Thank you for finding your way back.' },
  { id: 'ornament-4', order: 4, shortLabel: 'Story', kind: 'ornament', title: 'Thank you for trusting me', message: 'Hearing your side of the story and finally understanding what really happened back then meant more to me than you realize. Thank you for opening up, for letting me know what you have been going through, and for trusting me with pieces of your life you could have kept hidden.', whisper: 'Your feelings and your story always matter.' },
  { id: 'ornament-5', order: 5, shortLabel: 'Dimple', kind: 'ornament', title: 'Look at little Ireneo', message: 'Every time the world feels cold or unfair, I hope you remember that smiling kid with the dimple. He deserves peace. He deserves gentle mornings, honest laughter, and a life that finally feels as kind to him as he has been to everyone else.', whisper: 'Be gentle with the kid who grew up to survive so much.' },
  { id: 'ornament-6', order: 6, shortLabel: '4 Years', kind: 'ornament', title: 'Four years and still hoping', message: 'It still amazes me that it has been around four years since we last saw each other in person, and yet we still found our way back into real conversations. I truly hope we finally find the time to meet again soon, laugh without a screen between us, and catch up properly.', whisper: 'Until our paths finally cross in person again.' },
  { id: 'velvet-gift', order: 7, shortLabel: 'Open Me', kind: 'gift', title: 'My real wish wrapped just for you', message: 'Since you made a website for me, I wanted to give you something you could hold onto on your quietest nights. If I could truly wrap one gift inside this velvet box for you this Christmas, it would be deep peace of mind, restful sleep, lighter days, and the certainty that you are never walking through life alone. You deserve to be loved, appreciated, and celebrated in ways that make your eyes tear up for happy reasons.', whisper: 'Here is to softer days, real smiles, and beautiful beginnings ahead.' },
  { id: 'star-1', order: 8, shortLabel: 'Kindness', kind: 'star', title: 'Give that kindness back to yourself', message: 'You have a rare way of being understanding and kind to the people around you, even on days when you are quietly hurting inside. This Christmas, please save some of that exact same patience and tenderness for yourself. You deserve good things too.', whisper: 'Take care of yourself the way you care for others.' },
  { id: 'star-2', order: 9, shortLabel: 'Proud', kind: 'star', title: 'I am so proud of you', message: 'You have made it through so many days you once thought you could not handle. Even when everything felt heavy and uncertain, you kept showing up and kept moving forward. Please never forget that someone sees how hard you try — and is endlessly proud of you.', whisper: 'Brighter days are already making their way to you.' },
  { id: 'star-3', order: 10, shortLabel: 'Always', kind: 'star', title: 'I hate you, but not hating you', message: 'A lot has changed since Grade 10, and we both grew into completely different people. Yet I am so grateful we got to know each other all over again. No matter how busy life gets, I hope this little site reminds you that someone appreciates you deeply and is always wishing you nothing but peace and happiness.', whisper: 'Merry Christmas and an early Happy New Year, Ren.' },
];

const BALLOON_COLORS = ['#c43642', '#e8be6b', '#f2a7b0', '#f7efe0', '#2d7a5f'];
const FIREWORK_COLORS = ['#f2dda8', '#e3c072', '#fcfaf5', '#f2959d', '#9cc6f2'];

const discovered = new Set();
let activeId = null;

/* --- Background Music ("Look After You") --- */
const song = document.getElementById('bg-song');
const pillBtn = document.getElementById('pill-play-btn');
const heroMusicBtn = document.getElementById('hero-music-btn');
const volumeSlider = document.getElementById('pill-volume');
let userWantsMusic = true;
let manualPause = false;
let videoOpen = false;

function syncMusicUI() {
  const playing = song && !song.paused;
  if (pillBtn) pillBtn.textContent = playing ? '❚❚' : '▶';
  if (heroMusicBtn) heroMusicBtn.textContent = playing ? '❚❚ Pause Look After You' : '♪ Play Look After You';
}

function playSong() {
  if (!song) return;
  song.volume = Number(volumeSlider?.value ?? 0.55);
  song.play().then(syncMusicUI).catch(() => syncMusicUI());
}

function toggleMusic() {
  if (!song) return;
  if (song.paused) {
    manualPause = false;
    userWantsMusic = true;
    playSong();
  } else {
    manualPause = true;
    userWantsMusic = false;
    song.pause();
    syncMusicUI();
  }
}

pillBtn?.addEventListener('click', toggleMusic);
heroMusicBtn?.addEventListener('click', toggleMusic);
volumeSlider?.addEventListener('input', () => {
  if (song) song.volume = Number(volumeSlider.value);
});

['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach((evt) => {
  window.addEventListener(evt, () => {
    if (userWantsMusic && !manualPause && !videoOpen && song && song.paused) playSong();
  }, { once: true, passive: true });
});

document.getElementById('begin-btn')?.addEventListener('click', () => {
  if (!manualPause) playSong();
  document.getElementById('envelope')?.scrollIntoView({ behavior: 'smooth' });
});

/* --- Envelope --- */
const envelopeClosed = document.getElementById('envelope-closed');
const envelopeOpen = document.getElementById('envelope-open');
const envelopeFlap = document.getElementById('envelope-flap');

document.getElementById('wax-seal-btn')?.addEventListener('click', () => {
  if (!manualPause && !videoOpen) playSong();
  envelopeFlap?.classList.add('open');
  setTimeout(() => {
    envelopeClosed?.classList.add('hidden');
    envelopeOpen?.classList.remove('hidden');
  }, 480);
});

document.getElementById('fold-letter-btn')?.addEventListener('click', () => {
  envelopeFlap?.classList.remove('open');
  envelopeOpen?.classList.add('hidden');
  envelopeClosed?.classList.remove('hidden');
});

/* --- Polaroid Lightbox --- */
const lightbox = document.getElementById('lightbox');
const lightboxBody = document.getElementById('lightbox-body');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxSub = document.getElementById('lightbox-sub');

function closeLightbox() {
  lightbox?.classList.add('hidden');
  if (lightboxBody) lightboxBody.innerHTML = '';
  videoOpen = false;
  if (userWantsMusic && !manualPause) playSong();
}

document.querySelectorAll('.polaroid').forEach((card) => {
  card.addEventListener('click', () => {
    const type = card.getAttribute('data-media-type');
    const src = card.getAttribute('data-src');
    if (lightboxCaption) lightboxCaption.textContent = card.getAttribute('data-caption') || '';
    if (lightboxSub) lightboxSub.textContent = card.getAttribute('data-sub') || '';
    if (lightboxBody && src) {
      if (type === 'photo') {
        lightboxBody.innerHTML = `<img src="${src}" alt="Memory photo" />`;
      } else {
        videoOpen = true;
        song?.pause();
        syncMusicUI();
        lightboxBody.innerHTML = `<video src="${src}" controls autoplay playsinline></video>`;
      }
    }
    lightbox?.classList.remove('hidden');
  });
});

document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

/* --- Surprises: Hearts, Balloons & Mini Fireworks --- */
const emotionLayer = document.getElementById('emotion-layer');
const burstCanvas = document.getElementById('burst-canvas');
const burstCtx = burstCanvas?.getContext('2d');
const burstParticles = [];

function resizeBurstCanvas() {
  if (!burstCanvas || !burstCanvas.parentElement) return;
  burstCanvas.width = burstCanvas.parentElement.clientWidth;
  burstCanvas.height = burstCanvas.parentElement.clientHeight;
}
resizeBurstCanvas();
window.addEventListener('resize', resizeBurstCanvas);

function fireMiniBurst(cxRatio, cyRatio, count) {
  if (!burstCanvas) return;
  const cx = burstCanvas.width * cxRatio;
  const cy = burstCanvas.height * cyRatio;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
    const speed = 1.6 + Math.random() * 4.2;
    burstParticles.push({
      x: cx, y: cy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 0.6,
      alpha: 1, decay: 0.015 + Math.random() * 0.015,
      color: FIREWORK_COLORS[i % FIREWORK_COLORS.length], size: 2 + Math.random() * 2,
    });
  }
}

function tickBurst() {
  if (burstCtx && burstCanvas) {
    burstCtx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.alpha -= p.decay;
      if (p.alpha <= 0.01) { burstParticles.splice(i, 1); continue; }
      burstCtx.globalAlpha = p.alpha;
      burstCtx.beginPath();
      burstCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      burstCtx.fillStyle = p.color;
      burstCtx.fill();
    }
    burstCtx.globalAlpha = 1;
  }
  requestAnimationFrame(tickBurst);
}
tickBurst();

function spawnHeartsAndBalloons(isGift) {
  if (!emotionLayer) return;
  const balloonCount = isGift ? 9 : 4;
  const heartCount = isGift ? 9 : 10;

  for (let i = 0; i < balloonCount; i++) {
    const b = document.createElement('span');
    b.className = 'floating-item floating-balloon';
    b.style.left = `${isGift ? 52 + Math.random() * 38 : 16 + Math.random() * 68}%`;
    b.style.bottom = `${12 + Math.random() * 14}%`;
    b.style.setProperty('--drift', `${(Math.random() - 0.5) * 68}px`);
    b.style.animationDelay = `${i * 110}ms`;
    const color = BALLOON_COLORS[i % BALLOON_COLORS.length];
    b.innerHTML = `<svg width="34" height="50" viewBox="0 0 36 52"><path d="M18 34 Q16 42 20 50" fill="none" stroke="rgba(255,248,230,0.75)" stroke-width="1.2"/><ellipse cx="18" cy="17" rx="14" ry="16" fill="${color}"/><polygon points="15,32 21,32 18,36" fill="${color}"/></svg>`;
    emotionLayer.appendChild(b);
    setTimeout(() => b.remove(), 4200);
  }

  for (let i = 0; i < heartCount; i++) {
    const h = document.createElement('span');
    h.className = 'floating-item floating-heart';
    h.textContent = i % 3 === 0 ? '✦' : '♥';
    h.style.color = i % 2 === 0 ? '#f49ca5' : '#f2dda8';
    h.style.left = `${14 + Math.random() * 72}%`;
    h.style.bottom = `${16 + Math.random() * 30}%`;
    h.style.setProperty('--drift', `${(Math.random() - 0.5) * 56}px`);
    h.style.animationDelay = `${i * 80}ms`;
    emotionLayer.appendChild(h);
    setTimeout(() => h.remove(), 2900);
  }
}

function renderSurpriseGrid() {
  const grid = document.getElementById('surprise-grid');
  if (!grid) return;
  grid.innerHTML = '';
  SURPRISES.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    if (discovered.has(item.id)) btn.classList.add('opened');
    if (activeId === item.id) btn.classList.add('active');
    btn.textContent = (discovered.has(item.id) && activeId !== item.id ? '✓ ' : '') + item.shortLabel;
    btn.addEventListener('click', () => openSurprise(item.id));
    grid.appendChild(btn);
  });
}

function openSurprise(id) {
  const note = SURPRISES.find((s) => s.id === id);
  if (!note) return;
  activeId = note.id;
  discovered.add(note.id);

  const counter = document.getElementById('surprise-counter');
  if (counter) counter.textContent = `Discovered ${discovered.size} of ${SURPRISES.length} surprises`;

  spawnHeartsAndBalloons(note.kind === 'gift');
  if (note.kind === 'gift') {
    document.getElementById('gift-lid')?.classList.add('open');
    const tag = document.getElementById('gift-tag-text');
    if (tag) tag.textContent = 'Unwrapped!';
    const lbl = document.getElementById('gift-bottom-label');
    if (lbl) lbl.textContent = 'TAP AGAIN FOR BALLOONS';
    fireMiniBurst(0.76, 0.52, 38);
    setTimeout(() => fireMiniBurst(0.68, 0.3, 32), 220);
  } else {
    fireMiniBurst(0.36, 0.4, 24);
  }

  const card = document.getElementById('note-card');
  if (card) {
    card.className = 'note-card-open paper-texture';
    card.innerHTML = `
      <p class="note-meta">${note.shortLabel} · ${String(note.order).padStart(2, '0')} of 10</p>
      <h3 class="note-title">${note.title}</h3>
      <p class="note-text">${note.message}</p>
      <p class="note-whisper">${note.whisper}</p>
      <div class="note-actions">
        <span>${discovered.size === SURPRISES.length ? 'You discovered all 10 notes' : `${SURPRISES.length - discovered.size} more tucked inside`}</span>
        <button type="button" id="next-note-btn" class="btn-velvet">${discovered.size === SURPRISES.length ? 'Read another note' : 'Next hidden note'} →</button>
      </div>
    `;
    document.getElementById('next-note-btn')?.addEventListener('click', () => {
      const next = SURPRISES.find((s) => !discovered.has(s.id)) || SURPRISES[note.order % SURPRISES.length];
      openSurprise(next.id);
    });
  }
  renderSurpriseGrid();
}

document.querySelectorAll('[data-surprise-id]').forEach((el) => {
  el.addEventListener('click', () => openSurprise(el.getAttribute('data-surprise-id')));
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openSurprise(el.getAttribute('data-surprise-id'));
    }
  });
});
document.getElementById('open-first-btn')?.addEventListener('click', () => openSurprise('ornament-1'));
renderSurpriseGrid();

/* --- Ambient Falling Snow & Stars --- */
const ambCanvas = document.getElementById('ambient-sky');
const ambCtx = ambCanvas?.getContext('2d');
let snow = [];
function resizeAmb() {
  if (!ambCanvas) return;
  ambCanvas.width = window.innerWidth;
  ambCanvas.height = window.innerHeight;
  snow = Array.from({ length: 48 }, () => ({
    x: Math.random() * ambCanvas.width,
    y: Math.random() * ambCanvas.height,
    r: Math.random() * 1.8 + 0.6,
    vy: Math.random() * 0.45 + 0.2,
  }));
}
resizeAmb();
window.addEventListener('resize', resizeAmb);
function tickAmb() {
  if (ambCtx && ambCanvas) {
    ambCtx.clearRect(0, 0, ambCanvas.width, ambCanvas.height);
    for (const f of snow) {
      f.y += f.vy;
      if (f.y > ambCanvas.height) { f.y = -5; f.x = Math.random() * ambCanvas.width; }
      ambCtx.beginPath();
      ambCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ambCtx.fillStyle = 'rgba(244,247,255,0.28)';
      ambCtx.fill();
    }
  }
  requestAnimationFrame(tickAmb);
}
tickAmb();

/* --- Final Fireworks & Shooting Stars --- */
const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fwCanvas?.getContext('2d');
const fwParticles = [];
const stars = [];

function resizeFw() {
  if (!fwCanvas || !fwCanvas.parentElement) return;
  fwCanvas.width = fwCanvas.parentElement.clientWidth;
  fwCanvas.height = fwCanvas.parentElement.clientHeight;
}
resizeFw();
window.addEventListener('resize', resizeFw);

function spawnFirework(x, y) {
  const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
  for (let i = 0; i < 48; i++) {
    const a = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.2;
    const s = 1.6 + Math.random() * 3.8;
    fwParticles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, alpha: 1, decay: 0.012 + Math.random() * 0.01, color });
  }
}

function launchSalvo() {
  if (!fwCanvas) return;
  for (let i = 0; i < 4; i++) {
    setTimeout(() => spawnFirework(fwCanvas.width * (0.2 + i * 0.2), fwCanvas.height * (0.22 + Math.random() * 0.25)), i * 200);
  }
}

function sendShootingStar() {
  if (!fwCanvas) return;
  stars.push({ x: fwCanvas.width * 0.1, y: fwCanvas.height * 0.12, vx: 11, vy: 4, alpha: 1 });
}

document.getElementById('launch-fireworks-btn')?.addEventListener('click', launchSalvo);
document.getElementById('shooting-star-btn')?.addEventListener('click', sendShootingStar);
document.getElementById('replay-btn')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.getElementById('finale')?.addEventListener('click', (e) => {
  if (e.target.closest('button')) return;
  const r = e.currentTarget.getBoundingClientRect();
  spawnFirework(e.clientX - r.left, e.clientY - r.top);
});

function tickFw() {
  if (fwCtx && fwCanvas) {
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    for (let i = fwParticles.length - 1; i >= 0; i--) {
      const p = fwParticles[i];
      p.x += p.vx; p.y += p.vy; p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.05; p.alpha -= p.decay;
      if (p.alpha <= 0.01) { fwParticles.splice(i, 1); continue; }
      fwCtx.globalAlpha = p.alpha;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
      fwCtx.fillStyle = p.color;
      fwCtx.fill();
    }
    for (let i = stars.length - 1; i >= 0; i--) {
      const s = stars[i];
      s.x += s.vx; s.y += s.vy; s.alpha -= 0.016;
      if (s.alpha <= 0.01) { stars.splice(i, 1); continue; }
      fwCtx.globalAlpha = s.alpha;
      fwCtx.beginPath();
      fwCtx.moveTo(s.x, s.y);
      fwCtx.lineTo(s.x - 110, s.y - 40);
      fwCtx.strokeStyle = '#f9ebc5';
      fwCtx.lineWidth = 2.4;
      fwCtx.stroke();
    }
    fwCtx.globalAlpha = 1;
  }
  requestAnimationFrame(tickFw);
}
tickFw();

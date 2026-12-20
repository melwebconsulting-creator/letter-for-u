import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Gift, Heart, Sparkles, Star } from 'lucide-react';
import { SURPRISES_CONTENT, type SurpriseNote } from '../data/keepsakeContent';

const ORNAMENT_FILLS: Record<string, { main: string; highlight: string; rim: string; text: string }> = {
  gold: { main: '#d8ad56', highlight: '#fae8b6', rim: '#8f6820', text: '#1e1608' },
  crimson: { main: '#9f2833', highlight: '#f2959d', rim: '#581016', text: '#fcfaf5' },
  pearl: { main: '#ece4d5', highlight: '#ffffff', rim: '#a19580', text: '#241e18' },
  emerald: { main: '#24634e', highlight: '#85d2b8', rim: '#113428', text: '#fcfaf5' },
};

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface FloatingEmotion {
  id: number;
  kind: 'heart' | 'sparkle' | 'balloon';
  left: number;
  bottom: number;
  drift: number;
  delay: number;
  color: string;
  size: number;
}

const FIREWORK_COLORS = ['#f2dda8', '#f59aa4', '#fcfaf5', '#e3c072', '#f7b267', '#a6d8c3'];
const BALLOON_COLORS = ['#c43642', '#e8be6b', '#f2a7b0', '#f7efe0', '#2d7a5f'];

export function SurprisesSection() {
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [activeNote, setActiveNote] = useState<SurpriseNote | null>(null);
  const [giftUnwrapped, setGiftUnwrapped] = useState(false);
  const [emotions, setEmotions] = useState<FloatingEmotion[]>([]);

  const burstCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<BurstParticle[]>([]);
  const emotionIdRef = useRef(0);

  const ornaments = SURPRISES_CONTENT.items.filter((i) => i.kind === 'ornament');
  const giftNote = SURPRISES_CONTENT.items.find((i) => i.kind === 'gift')!;
  const leftStar = SURPRISES_CONTENT.items.find((i) => i.id === 'star-1')!;
  const topStar = SURPRISES_CONTENT.items.find((i) => i.id === 'star-2')!;
  const rightStar = SURPRISES_CONTENT.items.find((i) => i.id === 'star-3')!;

  const fireCanvasBurst = useCallback((cxRatio: number, cyRatio: number, count: number) => {
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const width = canvas.clientWidth || 560;
    const height = canvas.clientHeight || 480;
    const cx = width * cxRatio;
    const cy = height * cyRatio;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = 1.6 + Math.random() * 4.4;
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.7,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.014,
        color,
        size: 1.8 + Math.random() * 2.4,
      });
    }
  }, []);

  const spawnFloatingEmotions = useCallback((note: SurpriseNote) => {
    const batch: FloatingEmotion[] = [];
    if (note.kind === 'gift') {
      for (let i = 0; i < 9; i++) {
        emotionIdRef.current += 1;
        batch.push({
          id: emotionIdRef.current,
          kind: 'balloon',
          left: 54 + Math.random() * 38,
          bottom: 14 + Math.random() * 14,
          drift: (Math.random() - 0.5) * 70,
          delay: i * 110,
          color: BALLOON_COLORS[i % BALLOON_COLORS.length],
          size: 34 + Math.floor(Math.random() * 12),
        });
      }
      for (let i = 0; i < 9; i++) {
        emotionIdRef.current += 1;
        batch.push({
          id: emotionIdRef.current,
          kind: 'heart',
          left: 48 + Math.random() * 44,
          bottom: 18 + Math.random() * 20,
          drift: (Math.random() - 0.5) * 60,
          delay: 140 + i * 90,
          color: i % 2 === 0 ? '#f2959d' : '#f2dda8',
          size: 17 + Math.floor(Math.random() * 11),
        });
      }
    } else {
      const isStar = note.kind === 'star';
      for (let i = 0; i < 4; i++) {
        emotionIdRef.current += 1;
        batch.push({
          id: emotionIdRef.current,
          kind: 'balloon',
          left: 18 + Math.random() * 64,
          bottom: 16 + Math.random() * 18,
          drift: (Math.random() - 0.5) * 58,
          delay: i * 150,
          color: BALLOON_COLORS[(i + note.order) % BALLOON_COLORS.length],
          size: 28 + Math.floor(Math.random() * 10),
        });
      }
      for (let i = 0; i < 10; i++) {
        emotionIdRef.current += 1;
        batch.push({
          id: emotionIdRef.current,
          kind: isStar && i % 2 === 0 ? 'sparkle' : 'heart',
          left: 14 + Math.random() * 72,
          bottom: 18 + Math.random() * 34,
          drift: (Math.random() - 0.5) * 52,
          delay: i * 80,
          color: i % 3 === 0 ? '#f2dda8' : i % 3 === 1 ? '#f497a3' : '#fcfaf5',
          size: 16 + Math.floor(Math.random() * 11),
        });
      }
    }

    setEmotions((prev) => [...prev.slice(-22), ...batch]);
    const idsToClear = new Set(batch.map((item) => item.id));
    window.setTimeout(() => {
      setEmotions((prev) => prev.filter((item) => !idsToClear.has(item.id)));
    }, 4200);
  }, []);

  useEffect(() => {
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const tick = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.965;
        p.vy = p.vy * 0.965 + 0.06;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const openSurprise = (note: SurpriseNote) => {
    setActiveNote(note);
    setOpenedIds((prev) => (prev.includes(note.id) ? prev : [...prev, note.id]));
    spawnFloatingEmotions(note);

    if (note.kind === 'gift') {
      setGiftUnwrapped(true);
      fireCanvasBurst(0.76, 0.52, 42);
      window.setTimeout(() => fireCanvasBurst(0.68, 0.3, 38), 220);
      window.setTimeout(() => fireCanvasBurst(0.84, 0.28, 38), 430);
    } else if (note.kind === 'star') {
      fireCanvasBurst(note.id === 'star-1' ? 0.16 : note.id === 'star-3' ? 0.68 : 0.39, 0.18, 28);
    } else {
      fireCanvasBurst(0.39, 0.48, 24);
    }
  };

  const openNextUnopened = () => {
    const next = SURPRISES_CONTENT.items.find((item) => !openedIds.includes(item.id));
    if (next) {
      openSurprise(next);
    } else if (activeNote) {
      const idx = SURPRISES_CONTENT.items.findIndex((item) => item.id === activeNote.id);
      const wrap = SURPRISES_CONTENT.items[(idx + 1) % SURPRISES_CONTENT.items.length];
      openSurprise(wrap);
    }
  };

  const discoveredCount = openedIds.length;
  const totalCount = SURPRISES_CONTENT.items.length;

  return (
    <section
      id="surprises"
      className="relative z-10 scroll-mt-14 overflow-x-clip bg-gradient-to-b from-[#041413] via-[#06181a] to-[#081322] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            className="font-serif text-[clamp(2rem,4.2vw,3.3rem)] font-medium leading-tight text-parchment-50"
            style={{ textWrap: 'balance' }}
          >
            {SURPRISES_CONTENT.sectionHeading}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.78] text-parchment-100/82 sm:text-base">
            {SURPRISES_CONTENT.instruction}
          </p>
          <p className="mt-4 text-xs font-medium tracking-[0.18em] uppercase text-gold-300/90 tabular-nums">
            Discovered {discoveredCount} of {totalCount} surprises
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Previous Cozy Tree + Big Velvet Gift Box Next to It + Hearts & Balloons Animation */}
          <div className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-2xl border border-gold-400/20 bg-gradient-to-b from-[#091c22]/88 via-[#07181d]/85 to-[#040d13]/94 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:p-5">
            <canvas
              ref={burstCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            />

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
              {emotions.map((item) => (
                <span
                  key={item.id}
                  style={{
                    left: `${item.left}%`,
                    bottom: `${item.bottom}%`,
                    animationDelay: `${item.delay}ms`,
                    ['--drift' as string]: `${item.drift}px`,
                  }}
                  className={`absolute ${
                    item.kind === 'balloon' ? 'animate-balloon-rise' : 'animate-float-heart'
                  }`}
                >
                  {item.kind === 'balloon' ? (
                    <svg
                      width={item.size}
                      height={item.size * 1.45}
                      viewBox="0 0 36 52"
                      className="drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
                    >
                      <path
                        d="M18 34 Q16 42 20 50"
                        fill="none"
                        stroke="rgba(255,248,230,0.75)"
                        strokeWidth="1.2"
                      />
                      <ellipse cx="18" cy="17" rx="14" ry="16" fill={item.color} />
                      <polygon points="15,32 21,32 18,36" fill={item.color} />
                      <ellipse
                        cx="13"
                        cy="11"
                        rx="3.2"
                        ry="5.5"
                        fill="#ffffff"
                        opacity="0.35"
                        transform="rotate(-18 13 11)"
                      />
                    </svg>
                  ) : item.kind === 'heart' ? (
                    <Heart
                      style={{ width: item.size, height: item.size, color: item.color }}
                      className="fill-current drop-shadow-[0_0_8px_rgba(242,149,157,0.65)]"
                    />
                  ) : (
                    <Sparkles
                      style={{ width: item.size, height: item.size, color: item.color }}
                      className="drop-shadow-[0_0_8px_rgba(242,221,168,0.8)]"
                    />
                  )}
                </span>
              ))}
            </div>

            <svg
              viewBox="0 0 540 490"
              className="relative z-10 h-auto w-full select-none"
              role="group"
              aria-label="Interactive Christmas tree with labeled ornaments, twinkling stars, and big velvet gift box next to it"
            >
              <defs>
                <radialGradient id="treeAura" cx="35%" cy="44%" r="48%">
                  <stop offset="0%" stopColor="#e3c072" stopOpacity="0.22" />
                  <stop offset="65%" stopColor="#1a3c30" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#060b14" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="giftAura" cx="76%" cy="72%" r="28%">
                  <stop offset="0%" stopColor="#f2dda8" stopOpacity={giftUnwrapped ? '0.35' : '0.16'} />
                  <stop offset="100%" stopColor="#060b14" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="pineTop" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2f6954" />
                  <stop offset="100%" stopColor="#193d31" />
                </linearGradient>
                <linearGradient id="pineMid" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#245342" />
                  <stop offset="100%" stopColor="#133126" />
                </linearGradient>
                <linearGradient id="pineBase" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1d4637" />
                  <stop offset="100%" stopColor="#0d231c" />
                </linearGradient>
                <linearGradient id="snowGround" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#e6ecf5" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#0b1323" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="velvetBig" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#b12d39" />
                  <stop offset="55%" stopColor="#7f1c25" />
                  <stop offset="100%" stopColor="#521016" />
                </linearGradient>
              </defs>

              <circle cx="186" cy="220" r="200" fill="url(#treeAura)" />
              <circle cx="412" cy="340" r="145" fill="url(#giftAura)" />
              <ellipse cx="270" cy="442" rx="242" ry="26" fill="url(#snowGround)" />

              <rect x="168" y="392" width="36" height="46" rx="4" fill="#4f3524" />
              <rect x="175" y="392" width="8" height="46" fill="#63442e" opacity="0.55" />

              <path
                d="M186 188 L56 396 Q186 420 316 396 Z"
                fill="url(#pineBase)"
                stroke="#0f251d"
                strokeWidth="1.2"
              />
              <path
                d="M186 130 L80 302 Q186 324 292 302 Z"
                fill="url(#pineMid)"
                stroke="#143227"
                strokeWidth="1.2"
              />
              <path
                d="M186 82 L106 218 Q186 238 266 218 Z"
                fill="url(#pineTop)"
                stroke="#1a4032"
                strokeWidth="1.2"
              />

              <path
                d="M130 186 Q186 218 242 184"
                fill="none"
                stroke="#e3c072"
                strokeWidth="1.8"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />
              <path
                d="M104 276 Q186 318 270 274"
                fill="none"
                stroke="#e3c072"
                strokeWidth="2"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />
              <path
                d="M76 366 Q186 408 296 364"
                fill="none"
                stroke="#e3c072"
                strokeWidth="2.1"
                strokeOpacity="0.62"
                strokeLinecap="round"
              />

              {[
                [144, 198],
                [172, 206],
                [200, 206],
                [226, 196],
                [122, 288],
                [154, 299],
                [186, 304],
                [220, 298],
                [252, 286],
                [98, 378],
                [138, 390],
                [184, 396],
                [230, 390],
                [272, 376],
              ].map(([lx, ly], i) => (
                <circle
                  key={i}
                  cx={lx}
                  cy={ly}
                  r="3"
                  fill={i % 3 === 0 ? '#f6a8b8' : '#fae8b6'}
                  className="animate-bulb-glow"
                  style={{ animationDelay: `${(i * 0.25).toFixed(2)}s` }}
                />
              ))}

              {/* Twinkling Sky Star Left */}
              <g
                role="button"
                tabIndex={0}
                aria-label={leftStar.label}
                onClick={() => openSurprise(leftStar)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openSurprise(leftStar);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx="62" cy="108" r="30" fill="transparent" />
                <g
                  className="animate-star-twinkle"
                  style={{ transformOrigin: '62px 108px', animationDelay: '0.2s' }}
                >
                  <path
                    d="M62 82 L68 101 L88 108 L68 115 L62 134 L56 115 L36 108 L56 101 Z"
                    fill={openedIds.includes(leftStar.id) ? '#fcfaf5' : '#f2dda8'}
                  />
                </g>
                <text
                  x="62"
                  y="150"
                  textAnchor="middle"
                  fill="#f2dda8"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="0.04em"
                >
                  {leftStar.shortLabel}
                </text>
              </g>

              {/* Twinkling Tree-Topper Star */}
              <g
                role="button"
                tabIndex={0}
                aria-label={topStar.label}
                onClick={() => openSurprise(topStar)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openSurprise(topStar);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx="186" cy="58" r="38" fill="#e3c072" fillOpacity="0.18" />
                <path
                  d="M186 18 L196 45 L226 58 L196 71 L186 98 L176 71 L146 58 L176 45 Z"
                  fill={openedIds.includes(topStar.id) ? '#fcfaf5' : '#f2dda8'}
                  stroke="#c9a050"
                  strokeWidth="1"
                  className="animate-ornament-glow"
                />
                <text
                  x="186"
                  y="62"
                  textAnchor="middle"
                  fill="#241b09"
                  fontSize="10.2"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {topStar.shortLabel}
                </text>
              </g>

              {/* Twinkling Sky Star Right */}
              <g
                role="button"
                tabIndex={0}
                aria-label={rightStar.label}
                onClick={() => openSurprise(rightStar)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openSurprise(rightStar);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx="386" cy="108" r="32" fill="transparent" />
                <g
                  className="animate-star-twinkle"
                  style={{ transformOrigin: '386px 108px', animationDelay: '0.8s' }}
                >
                  <path
                    d="M386 80 L392 100 L414 108 L392 116 L386 136 L380 116 L358 108 L380 100 Z"
                    fill={openedIds.includes(rightStar.id) ? '#fcfaf5' : '#f2dda8'}
                  />
                </g>
                <text
                  x="386"
                  y="152"
                  textAnchor="middle"
                  fill="#f2dda8"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="0.04em"
                >
                  {rightStar.shortLabel}
                </text>
              </g>

              {/* 6 Interactive Swinging Glowing Ornaments */}
              {ornaments.map((orn, idx) => {
                const fill = ORNAMENT_FILLS[orn.color ?? 'gold'];
                const cx = orn.x ?? 186;
                const cy = orn.y ?? 200;
                const isOpened = openedIds.includes(orn.id);
                const isActive = activeNote?.id === orn.id;

                return (
                  <g
                    key={orn.id}
                    role="button"
                    tabIndex={0}
                    aria-label={orn.label}
                    onClick={() => openSurprise(orn)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openSurprise(orn);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <g
                      className="animate-ornament-sway"
                      style={{
                        transformOrigin: `${cx}px ${cy - 30}px`,
                        animationDelay: `${(idx * 0.45).toFixed(2)}s`,
                      }}
                    >
                      <line
                        x1={cx}
                        y1={cy - 34}
                        x2={cx}
                        y2={cy - 22}
                        stroke="#e3c072"
                        strokeWidth="1.3"
                      />
                      <rect x={cx - 5} y={cy - 25} width="10" height="5" rx="1.2" fill="#c9a050" />

                      {isActive && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r="27"
                          fill="none"
                          stroke="#fcfaf5"
                          strokeWidth="2"
                          strokeOpacity="0.92"
                        />
                      )}

                      <circle
                        cx={cx}
                        cy={cy}
                        r="22.5"
                        fill={fill.main}
                        stroke={isOpened ? '#fcfaf5' : fill.rim}
                        strokeWidth={isOpened ? 2 : 1.3}
                        className={isOpened ? '' : 'animate-ornament-glow'}
                      />

                      <ellipse
                        cx={cx - 6}
                        cy={cy - 10}
                        rx="6"
                        ry="3.2"
                        fill={fill.highlight}
                        opacity="0.42"
                        transform={`rotate(-24 ${cx - 6} ${cy - 10})`}
                      />

                      <text
                        x={cx}
                        y={cy + 3.5}
                        textAnchor="middle"
                        fill={fill.text}
                        fontSize="9.8"
                        fontWeight="700"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {orn.shortLabel}
                      </text>

                      {isOpened && (
                        <g transform={`translate(${cx + 15}, ${cy - 16})`}>
                          <circle r="6.5" fill="#183d30" stroke="#f2dda8" strokeWidth="1" />
                          <path
                            d="M-3 0.2 L-0.8 2.4 L3.2 -2"
                            fill="none"
                            stroke="#fcfaf5"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      )}
                    </g>
                  </g>
                );
              })}

              {/* BIG Velvet Gift Box Next to the Tree */}
              <g
                role="button"
                tabIndex={0}
                aria-label={giftNote.label}
                onClick={() => openSurprise(giftNote)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openSurprise(giftNote);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <g
                  className={giftUnwrapped ? '' : 'animate-gift-wiggle'}
                  style={{ transformOrigin: '412px 432px' }}
                >
                  <ellipse cx="412" cy="436" rx="76" ry="12" fill="rgba(0,0,0,0.45)" />

                  {giftUnwrapped && (
                    <ellipse cx="412" cy="316" rx="70" ry="26" fill="#f9ebc5" fillOpacity="0.34" />
                  )}

                  <rect
                    x="336"
                    y="314"
                    width="152"
                    height="120"
                    rx="7"
                    fill="url(#velvetBig)"
                    stroke="#e3c072"
                    strokeWidth="2"
                  />

                  <rect x="401" y="314" width="22" height="120" fill="#e3c072" />
                  <rect x="336" y="366" width="152" height="18" fill="#e3c072" fillOpacity="0.9" />
                  <rect x="344" y="320" width="12" height="106" rx="3" fill="#ffffff" opacity="0.08" />

                  <rect
                    x="362"
                    y="357"
                    width="100"
                    height="36"
                    rx="6"
                    fill="#f8f1e4"
                    stroke="#b98e3b"
                    strokeWidth="1.5"
                  />
                  <text
                    x="412"
                    y="380"
                    textAnchor="middle"
                    fill="#5c131a"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {giftUnwrapped ? 'Unwrapped!' : giftNote.shortLabel}
                  </text>

                  <g
                    style={{
                      transform: giftUnwrapped
                        ? 'translate(22px, -58px) rotate(18deg)'
                        : 'translate(0px, 0px) rotate(0deg)',
                      transformOrigin: '412px 314px',
                      transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <rect
                      x="324"
                      y="286"
                      width="176"
                      height="32"
                      rx="6"
                      fill="#a82c37"
                      stroke="#e3c072"
                      strokeWidth="2"
                    />
                    <rect x="401" y="286" width="22" height="32" fill="#e3c072" />
                    <path
                      d="M412 286 C378 242 350 264 382 286 Z"
                      fill="#e8c373"
                      stroke="#9f7932"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M412 286 C446 242 474 264 442 286 Z"
                      fill="#e8c373"
                      stroke="#9f7932"
                      strokeWidth="1.4"
                    />
                    <circle cx="412" cy="285" r="10" fill="#f5de9c" stroke="#9f7932" strokeWidth="1.2" />
                  </g>
                </g>

                <text
                  x="412"
                  y="468"
                  textAnchor="middle"
                  fill="#f2dda8"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="0.06em"
                >
                  {giftUnwrapped ? 'TAP AGAIN FOR BALLOONS' : 'BIG GIFT BOX'}
                </text>
              </g>
            </svg>
          </div>

          {/* Right Panel: Emotional English Note Card */}
          <div className="flex flex-col gap-6">
            {activeNote ? (
              <div
                key={activeNote.id}
                className="animate-note-pop paper-texture relative overflow-hidden rounded-xl border border-parchment-300 p-7 text-ink-900 shadow-[0_26px_76px_rgba(0,0,0,0.52)] sm:p-9"
              >
                <div className="flex items-center justify-between gap-3 border-b border-ink-900/12 pb-4">
                  <span className="text-xs font-medium tracking-[0.16em] uppercase text-velvet-700 tabular-nums">
                    {activeNote.shortLabel} · {String(activeNote.order).padStart(2, '0')} of 10
                  </span>

                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-velvet-700/10 text-velvet-700">
                    {activeNote.emotion === 'balloons' ? (
                      <Gift className="h-4 w-4 animate-heart-beat" aria-hidden="true" />
                    ) : activeNote.emotion === 'heart' ? (
                      <Heart className="h-4 w-4 fill-current animate-heart-beat" aria-hidden="true" />
                    ) : activeNote.emotion === 'sparkle' ? (
                      <Sparkles className="h-4 w-4 text-gold-600 animate-heart-beat" aria-hidden="true" />
                    ) : (
                      <Star className="h-4 w-4 fill-current text-gold-600 animate-heart-beat" aria-hidden="true" />
                    )}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl font-semibold italic leading-tight text-ink-900">
                  {activeNote.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.85] text-ink-700 sm:text-base">
                  {activeNote.message}
                </p>

                <p className="mt-5 font-[family-name:var(--font-script)] text-2xl font-semibold text-velvet-700">
                  {activeNote.closingWhisper}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/10 pt-5">
                  <span className="text-xs font-medium text-ink-500">
                    {discoveredCount === totalCount
                      ? 'You discovered all 10 notes'
                      : `${totalCount - discoveredCount} more tucked inside`}
                  </span>
                  <button
                    type="button"
                    onClick={openNextUnopened}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-velvet-700 px-5 py-2 text-xs font-semibold text-parchment-50 transition-colors hover:bg-velvet-800 whitespace-nowrap cursor-pointer"
                  >
                    <span>
                      {discoveredCount === totalCount ? 'Read another note' : 'Next hidden note'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-gold-400/22 bg-midnight-950/55 p-7 text-center backdrop-blur-sm sm:p-10">
                <Heart
                  className="animate-heart-beat mx-auto h-7 w-7 fill-rose-300/80 text-rose-300"
                  aria-hidden="true"
                />
                <p className="mt-4 font-serif text-2xl italic text-gold-300">
                  Tap any ornament, the big velvet gift box, or a twinkling star.
                </p>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-parchment-200/78">
                  Each one opens a heartfelt note written just for you, complete with floating
                  hearts, balloons, and sparkles.
                </p>
                <button
                  type="button"
                  onClick={() => openSurprise(SURPRISES_CONTENT.items[0])}
                  className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#f0d898] to-[#c99b46] px-6 py-2 text-sm font-semibold text-midnight-950 transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Open first surprise</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {SURPRISES_CONTENT.items.map((item) => {
                const isOpened = openedIds.includes(item.id);
                const isActive = activeNote?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openSurprise(item)}
                    className={`flex min-h-[42px] items-center justify-center gap-1 rounded-lg border px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'border-gold-300 bg-gold-400 text-midnight-950 font-semibold'
                        : isOpened
                        ? 'border-gold-400/45 bg-forest-850/90 text-gold-300 hover:border-gold-300/70'
                        : 'border-parchment-200/18 bg-midnight-950/50 text-parchment-200/80 hover:border-gold-400/45 hover:text-parchment-50'
                    }`}
                  >
                    {isOpened && !isActive && <Check className="h-3 w-3 shrink-0" aria-hidden="true" />}
                    <span className="truncate">{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

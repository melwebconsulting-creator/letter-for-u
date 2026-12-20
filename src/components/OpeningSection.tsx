import { Music, Sparkles } from 'lucide-react';
import { OPENING_CONTENT } from '../data/keepsakeContent';

interface OpeningSectionProps {
  onBeginJourney: () => void;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
}

const STRING_BULBS = [
  { x: 4, y: 24, color: '#f2dda8', glow: 'rgba(242,221,168,0.65)', delay: '0s' },
  { x: 11, y: 31, color: '#e8a87c', glow: 'rgba(232,168,124,0.55)', delay: '0.6s' },
  { x: 18, y: 36, color: '#f2dda8', glow: 'rgba(242,221,168,0.68)', delay: '1.1s' },
  { x: 25, y: 38, color: '#e78fa8', glow: 'rgba(231,143,168,0.58)', delay: '0.3s' },
  { x: 32, y: 36, color: '#f2dda8', glow: 'rgba(242,221,168,0.62)', delay: '1.5s' },
  { x: 39, y: 31, color: '#f6d28b', glow: 'rgba(246,210,139,0.65)', delay: '0.8s' },
  { x: 46, y: 27, color: '#f2dda8', glow: 'rgba(242,221,168,0.7)', delay: '0.2s' },
  { x: 54, y: 27, color: '#e78fa8', glow: 'rgba(231,143,168,0.55)', delay: '1.3s' },
  { x: 61, y: 32, color: '#f2dda8', glow: 'rgba(242,221,168,0.68)', delay: '0.5s' },
  { x: 68, y: 37, color: '#f6d28b', glow: 'rgba(246,210,139,0.62)', delay: '1.7s' },
  { x: 75, y: 38, color: '#e78fa8', glow: 'rgba(231,143,168,0.58)', delay: '0.9s' },
  { x: 82, y: 34, color: '#f2dda8', glow: 'rgba(242,221,168,0.68)', delay: '0.4s' },
  { x: 89, y: 28, color: '#e8a87c', glow: 'rgba(232,168,124,0.58)', delay: '1.2s' },
  { x: 96, y: 22, color: '#f2dda8', glow: 'rgba(242,221,168,0.68)', delay: '0.7s' },
];

export function OpeningSection({
  onBeginJourney,
  isPlayingMusic,
  onToggleMusic,
}: OpeningSectionProps) {
  return (
    <section
      id="top"
      className="relative z-10 flex min-h-[100svh] flex-col justify-between overflow-hidden bg-gradient-to-b from-[#060d1b] via-[#0a1529] to-[#051514]"
    >
      {/* Delicate Hanging String Fairy Lights */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20">
        <svg viewBox="0 0 1000 70" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0 16 Q250 48 500 22 Q750 48 1000 14"
            fill="none"
            stroke="rgba(227, 192, 114, 0.22)"
            strokeWidth="1.2"
          />
        </svg>
        {STRING_BULBS.map((bulb, i) => (
          <span
            key={i}
            style={{
              left: `${bulb.x}%`,
              top: `${bulb.y}%`,
              backgroundColor: bulb.color,
              boxShadow: `0 0 16px 5px ${bulb.glow}`,
              animationDelay: bulb.delay,
            }}
            className="animate-bulb-glow absolute h-2.5 w-2 rounded-full -translate-x-1/2"
          />
        ))}
      </div>

      {/* Glowing Crescent Moon & Tiny Stars */}
      <div
        aria-hidden="true"
        className="animate-moon-glow pointer-events-none absolute right-[5%] top-[14%] z-0 hidden opacity-95 sm:block md:right-[8%]"
      >
        <svg viewBox="0 0 180 180" className="h-28 w-28 md:h-36 md:w-36 lg:h-44 lg:w-44">
          <defs>
            <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f9ebc5" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#e3c072" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#e3c072" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="90" cy="90" r="82" fill="url(#moonHalo)" />
          <path
            d="M112 36 A54 54 0 1 0 112 144 A42 42 0 1 1 112 36 Z"
            fill="#f4e2b2"
          />
          <circle cx="128" cy="68" r="2.6" fill="#fcfaf5" opacity="0.9" />
          <circle cx="140" cy="112" r="1.8" fill="#f9ebc5" opacity="0.75" />
          <circle cx="62" cy="48" r="1.7" fill="#fcfaf5" opacity="0.8" />
        </svg>
      </div>

      {/* Centered Hero Copy */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8 sm:pt-32">
        <p className="text-xs font-medium tracking-[0.22em] uppercase text-gold-400/95 sm:text-[13px]">
          {OPENING_CONTENT.smallHeading}
        </p>

        <h1
          className="mt-5 font-serif text-[clamp(2.6rem,6vw,4.7rem)] font-medium leading-[1.06] tracking-tight text-parchment-50 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
          style={{ textWrap: 'balance' }}
        >
          {OPENING_CONTENT.mainHeading}
        </h1>

        <div className="mx-auto mt-9 max-w-2xl space-y-5 text-[15px] leading-[1.82] text-parchment-100/90 sm:text-[17px]">
          {OPENING_CONTENT.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === OPENING_CONTENT.paragraphs.length - 1
                  ? 'pt-2 font-serif text-2xl italic text-gold-300 sm:text-[1.7rem]'
                  : ''
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBeginJourney}
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#f0d898] via-[#d7ad5a] to-[#c4923f] px-7 py-3 text-sm font-semibold text-midnight-950 shadow-[0_12px_32px_rgba(200,157,72,0.32)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 whitespace-nowrap cursor-pointer"
          >
            <span>{OPENING_CONTENT.ctaPrimary}</span>
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-parchment-200/28 bg-midnight-950/60 px-6 py-3 text-sm font-medium text-parchment-100/92 backdrop-blur-sm transition-colors hover:border-gold-400/60 hover:text-gold-300 whitespace-nowrap cursor-pointer"
          >
            <Music className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
            <span>{isPlayingMusic ? 'Pause Look After You' : OPENING_CONTENT.ctaSecondary}</span>
          </button>
        </div>
      </div>

      {/* Painterly Snowy Pine Valley & Distant Village Silhouette */}
      <div aria-hidden="true" className="pointer-events-none relative z-10 -mt-10 w-full select-none">
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="xMidYMax slice"
          className="block h-36 w-full sm:h-48 lg:h-56"
        >
          <defs>
            <linearGradient id="valleyMist" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#12233d" stopOpacity="0" />
              <stop offset="60%" stopColor="#091d1d" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#041412" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="snowRidge" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#263b57" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#051614" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Distant snowy mountain ridge */}
          <path
            d="M0 155 Q210 92 430 148 Q690 88 940 150 Q1200 94 1440 145 L1440 240 L0 240 Z"
            fill="url(#snowRidge)"
          />

          {/* Tiny distant cozy church steeple & village lights */}
          <g opacity="0.88">
            <path d="M842 152 L849 124 L856 152 Z" fill="#13222b" />
            <rect x="836" y="152" width="26" height="22" fill="#0f1d24" />
            <rect x="846" y="158" width="6" height="10" rx="2" fill="#f6cf84" opacity="0.88" />
            <rect x="810" y="160" width="18" height="14" fill="#0d1a20" />
            <rect x="815" y="164" width="4" height="4" fill="#f6cf84" opacity="0.75" />
            <rect x="874" y="158" width="20" height="16" fill="#0d1a20" />
            <rect x="880" y="163" width="4" height="4" fill="#f6cf84" opacity="0.8" />
            <rect x="888" y="163" width="3" height="4" fill="#f6cf84" opacity="0.65" />
          </g>

          {/* Rolling snow hills */}
          <path
            d="M0 185 Q320 132 690 180 Q1050 135 1440 176 L1440 240 L0 240 Z"
            fill="#0a2024"
          />

          {/* Clustered evergreen pines left */}
          <g fill="#071717">
            <polygon points="48,200 72,115 96,200" />
            <polygon points="88,206 116,96 144,206" />
            <polygon points="130,210 156,125 182,210" />
            <polygon points="184,212 210,104 236,212" />
            <polygon points="228,215 248,142 268,215" />
            <polygon points="300,216 320,148 340,216" />
          </g>

          {/* Clustered evergreen pines right */}
          <g fill="#071717">
            <polygon points="1110,212 1134,132 1158,212" />
            <polygon points="1162,214 1188,108 1214,214" />
            <polygon points="1220,210 1252,92 1284,210" />
            <polygon points="1276,212 1304,122 1332,212" />
            <polygon points="1334,212 1364,104 1394,212" />
            <polygon points="1386,215 1412,135 1438,215" />
          </g>

          {/* Warm tiny fairy lights dotted inside pines */}
          <g fill="#f6d591" opacity="0.72">
            <circle cx="116" cy="140" r="1.8" />
            <circle cx="109" cy="162" r="1.5" />
            <circle cx="124" cy="174" r="1.6" />
            <circle cx="210" cy="144" r="1.7" />
            <circle cx="204" cy="168" r="1.5" />
            <circle cx="1252" cy="136" r="1.8" />
            <circle cx="1242" cy="162" r="1.5" />
            <circle cx="1264" cy="176" r="1.6" />
            <circle cx="1364" cy="146" r="1.7" />
            <circle cx="1356" cy="172" r="1.4" />
          </g>

          {/* Ground blend into Envelope forest-midnight section */}
          <rect x="0" y="196" width="1440" height="44" fill="url(#valleyMist)" />
          <path
            d="M0 208 Q360 182 720 204 Q1080 184 1440 208 L1440 240 L0 240 Z"
            fill="#041412"
          />
        </svg>
      </div>
    </section>
  );
}

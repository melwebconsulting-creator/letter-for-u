import { useState } from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { ENVELOPE_CONTENT } from '../data/keepsakeContent';

interface EnvelopeSectionProps {
  onFirstInteract?: () => void;
}

export function EnvelopeSection({ onFirstInteract }: EnvelopeSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpen || isOpening) return;
    setIsOpening(true);
    onFirstInteract?.();
    window.setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);
    }, 520);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsOpening(false);
  };

  return (
    <section
      id="envelope"
      className="relative z-10 scroll-mt-14 bg-gradient-to-b from-[#041412] via-[#051815] to-[#041614] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2
            className="font-serif text-[clamp(2.2rem,4.6vw,3.75rem)] font-medium leading-tight text-parchment-50"
            style={{ textWrap: 'balance' }}
          >
            {ENVELOPE_CONTENT.sectionHeading}
          </h2>
        </div>

        <div className="mt-14 flex flex-col items-center">
          {!isOpen ? (
            <div className="perspective-1200 w-full max-w-[520px]">
              <div className="relative mx-auto overflow-hidden rounded-xl border border-parchment-300/50 bg-gradient-to-br from-[#f6eedb] via-[#f0e4cb] to-[#e6d5b5] shadow-[0_34px_90px_rgba(0,0,0,0.62)] transition-transform duration-300 hover:-translate-y-1">
                {/* Animated top triangular flap */}
                <div
                  aria-hidden="true"
                  style={{
                    transformOrigin: 'top center',
                    transform: isOpening ? 'rotateX(165deg)' : 'rotateX(0deg)',
                    transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="pointer-events-none relative z-10 h-32 w-full sm:h-40"
                >
                  <svg
                    viewBox="0 0 520 180"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_6px_12px_rgba(62,42,18,0.12)]"
                  >
                    <polygon points="0,0 520,0 260,170" fill="#e8dac0" />
                    <polyline
                      points="0,0 260,170 520,0"
                      fill="none"
                      stroke="#cdb894"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                {/* Clickable Crimson Wax Seal with 4-point Gold Star Emblem */}
                <div
                  className="relative z-20 -mt-14 flex justify-center sm:-mt-16"
                  style={{
                    opacity: isOpening ? 0 : 1,
                    transform: isOpening ? 'scale(0.8)' : 'scale(1)',
                    transition: 'opacity 260ms ease, transform 260ms ease',
                  }}
                >
                  <button
                    type="button"
                    onClick={handleOpen}
                    aria-label="Click the wax seal to open your letter"
                    className="animate-seal-pulse group relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#a92f3b] via-[#7f1c25] to-[#561117] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold-400/70 sm:h-26 sm:w-26 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-[72px] w-[72px] items-center justify-center rounded-full border border-gold-400/45 bg-velvet-700/40 sm:h-[78px] sm:w-[78px]"
                    >
                      <svg viewBox="0 0 60 60" className="h-9 w-9 transition-transform duration-300 group-hover:rotate-12">
                        <path
                          d="M30 8 L35 25 L52 30 L35 35 L30 52 L25 35 L8 30 L25 25 Z"
                          fill="#e7c77d"
                        />
                        <circle cx="30" cy="30" r="3.5" fill="#7f1c25" />
                      </svg>
                    </span>
                  </button>
                </div>

                {/* Tiny crescent moon + dots ornament below wax seal */}
                <div aria-hidden="true" className="mt-2.5 flex items-center justify-center gap-2 text-gold-600">
                  <span className="h-1 w-1 rounded-full bg-gold-500/80" />
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-gold-600">
                    <path d="M14.5 3.5 A8.5 8.5 0 1 0 20.5 16 A6.8 6.8 0 1 1 14.5 3.5 Z" />
                  </svg>
                  <span className="h-1 w-1 rounded-full bg-gold-500/80" />
                </div>

                {/* Recipient & Playful Hint */}
                <div className="relative z-10 px-6 pb-10 pt-3 text-center sm:px-10 sm:pb-12">
                  <p className="font-[family-name:var(--font-script)] text-4xl font-semibold text-ink-900 sm:text-[2.75rem]">
                    {ENVELOPE_CONTENT.recipient}
                  </p>
                  <p className="mx-auto mt-2 max-w-sm font-serif text-base italic text-ink-700 sm:text-[17px]">
                    {ENVELOPE_CONTENT.hint}
                  </p>
                </div>
              </div>

              <p className="mt-8 text-center font-serif text-lg italic text-gold-300/85">
                {ENVELOPE_CONTENT.instruction}
              </p>
            </div>
          ) : (
            <div className="animate-letter-reveal w-full max-w-3xl">
              <article className="paper-texture relative rounded-xl border border-parchment-300 px-6 py-10 text-ink-900 shadow-[0_32px_90px_rgba(0,0,0,0.6)] sm:px-12 sm:py-14 md:px-16 md:py-16">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-900/12 pb-6">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-velvet-600 to-velvet-800 text-gold-300 shadow"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-gold-300">
                        <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" />
                      </svg>
                    </span>
                    <span className="font-[family-name:var(--font-script)] text-2xl font-semibold text-ink-700">
                      {ENVELOPE_CONTENT.recipient}
                    </span>
                  </div>
                  <time className="font-serif text-base italic text-ink-500">
                    {ENVELOPE_CONTENT.letterDate}
                  </time>
                </div>

                <div className="mt-8 text-center sm:mt-10">
                  <h3 className="font-serif text-[clamp(2rem,3.8vw,2.9rem)] font-semibold italic leading-tight text-velvet-800">
                    {ENVELOPE_CONTENT.letterHeading}
                  </h3>
                </div>

                <div className="mt-8 space-y-5 font-sans text-[15px] leading-[1.85] text-ink-900 sm:text-[16px]">
                  <p className="font-serif text-2xl font-medium text-ink-900">
                    {ENVELOPE_CONTENT.salutation}
                  </p>

                  {ENVELOPE_CONTENT.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}

                  <div className="border-t border-ink-900/12 pt-7">
                    <p className="font-serif text-2xl italic text-velvet-800">
                      {ENVELOPE_CONTENT.closingLine}
                    </p>
                    <p className="mt-3 font-[family-name:var(--font-script)] text-5xl font-semibold text-ink-900">
                      {ENVELOPE_CONTENT.signature}
                    </p>
                  </div>
                </div>

                <div className="mt-10 flex justify-end border-t border-ink-900/10 pt-5">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-ink-900/18 px-4 py-1.5 text-xs font-medium text-ink-700 transition-colors hover:border-velvet-700/40 hover:text-velvet-800 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Fold Envelope</span>
                  </button>
                </div>
              </article>

              <div className="mt-9 flex flex-col items-center gap-3 text-center">
                <p className="max-w-md text-sm leading-relaxed text-gold-300/92 sm:text-[15px]">
                  {ENVELOPE_CONTENT.additionalInstruction}
                </p>
                <a
                  href="#gallery"
                  aria-label="Scroll to gallery"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/35 text-gold-300 transition-colors hover:bg-gold-400/12"
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

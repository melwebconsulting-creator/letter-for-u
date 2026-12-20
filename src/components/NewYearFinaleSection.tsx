import { useCallback, useEffect, useRef } from 'react';
import { ArrowUp, Sparkles, Star } from 'lucide-react';
import { FINALE_CONTENT, NEW_YEAR_CONTENT } from '../data/keepsakeContent';

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  decay: number;
}

const PALETTE = ['#f2dda8', '#e3c278', '#fcfaf5', '#e8999e', '#c9a050', '#9cc6f2'];

export function NewYearFinaleSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rocketsRef = useRef<FireworkRocket[]>([]);
  const particlesRef = useRef<FireworkParticle[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const sizeRef = useRef<{ width: number; height: number }>({ width: 1000, height: 640 });

  const spawnBurstAt = useCallback((x: number, y: number) => {
    const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    const secondary = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    const count = 42 + Math.floor(Math.random() * 24);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.6 + Math.random() * 3.8;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.012,
        color: i % 3 === 0 ? secondary : color,
        size: 1.5 + Math.random() * 1.9,
      });
    }
  }, []);

  const launchRocket = useCallback((targetX?: number, targetY?: number) => {
    const { width, height } = sizeRef.current;
    const x = targetX ?? width * (0.15 + Math.random() * 0.7);
    const y = targetY ?? height * (0.16 + Math.random() * 0.42);
    const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    rocketsRef.current.push({
      x,
      y: height + 10,
      targetY: y,
      vy: -(7.5 + Math.random() * 3.2),
      color,
    });
  }, []);

  const handleLaunchSalvo = useCallback(() => {
    const { width, height } = sizeRef.current;
    const bursts = 4;
    for (let i = 0; i < bursts; i++) {
      window.setTimeout(() => {
        const rx = width * (0.18 + (0.64 * i) / (bursts - 1) + (Math.random() - 0.5) * 0.08);
        const ry = height * (0.18 + Math.random() * 0.28);
        launchRocket(rx, ry);
      }, i * 190);
    }
  }, [launchRocket]);

  const handleSendShootingStar = useCallback(() => {
    const { width, height } = sizeRef.current;
    const count = 2;
    for (let i = 0; i < count; i++) {
      window.setTimeout(() => {
        shootingStarsRef.current.push({
          x: width * (0.05 + Math.random() * 0.45),
          y: height * (0.04 + Math.random() * 0.25),
          vx: 10 + Math.random() * 4.5,
          vy: 3.4 + Math.random() * 2.2,
          length: 110 + Math.random() * 70,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.008,
        });
      }, i * 240);
    }
  }, []);

  const handleSkyClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    spawnBurstAt(x, y);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      const width = parent ? parent.clientWidth : window.innerWidth;
      const height = parent ? parent.clientHeight : 640;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { width, height };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const loop = () => {
      const { width, height } = sizeRef.current;
      ctx.clearRect(0, 0, width, height);

      // Update rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.y += r.vy;
        r.vy *= 0.985;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        const tail = ctx.createLinearGradient(r.x, r.y, r.x, r.y + 28);
        tail.addColorStop(0, r.color);
        tail.addColorStop(1, 'rgba(242, 221, 168, 0)');
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x, r.y + 28);
        ctx.strokeStyle = tail;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        if (r.y <= r.targetY || r.vy >= -1.2) {
          spawnBurstAt(r.x, r.y);
          rocketsRef.current.splice(i, 1);
        }
      }

      // Update firework particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.968;
        p.vy = p.vy * 0.968 + 0.055;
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

      // Update shooting stars
      for (let i = shootingStarsRef.current.length - 1; i >= 0; i--) {
        const s = shootingStarsRef.current[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.01 || s.x > width + 200 || s.y > height + 200) {
          shootingStarsRef.current.splice(i, 1);
          continue;
        }

        const mag = Math.hypot(s.vx, s.vy) || 1;
        const tx = s.x - (s.vx / mag) * s.length;
        const ty = s.y - (s.vy / mag) * s.length;

        const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
        grad.addColorStop(0, `rgba(255, 250, 232, ${s.alpha})`);
        grad.addColorStop(0.35, `rgba(242, 221, 168, ${s.alpha * 0.65})`);
        grad.addColorStop(1, 'rgba(242, 221, 168, 0)');

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 252, 240, ${s.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [spawnBurstAt]);

  // Launch a gentle celebratory welcome salvo the first time the finale comes into view.
  useEffect(() => {
    const finaleEl = canvasRef.current?.parentElement;
    if (!finaleEl || typeof IntersectionObserver === 'undefined') return;

    let fired = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!fired && entries.some((entry) => entry.isIntersecting)) {
          fired = true;
          handleLaunchSalvo();
          window.setTimeout(() => handleSendShootingStar(), 550);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(finaleEl);
    return () => observer.disconnect();
  }, [handleLaunchSalvo, handleSendShootingStar]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="new-year" className="relative z-10 scroll-mt-14 bg-gradient-to-b from-[#081322] via-[#050b16] to-[#020409]">
      {/* New Year 2027 Note */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold-400/90">
            {NEW_YEAR_CONTENT.sectionKicker}
          </p>

          <h2 className="mt-4 font-serif text-3xl font-medium italic text-parchment-200/90 sm:text-4xl">
            {NEW_YEAR_CONTENT.transitionHeading}
          </h2>

          <div className="mx-auto my-8 h-px w-24 bg-gradient-to-r from-transparent via-gold-400/65 to-transparent" />

          <div className="rounded-2xl border border-gold-400/22 bg-gradient-to-b from-midnight-850/75 via-midnight-900/80 to-midnight-950/90 px-6 py-12 shadow-[0_30px_90px_rgba(0,0,0,0.48)] sm:px-12 sm:py-16">
            <p className="font-serif text-xl italic text-gold-300 sm:text-2xl">
              {NEW_YEAR_CONTENT.letterHeading}
            </p>

            <h3
              className="mt-4 font-serif text-[clamp(2.2rem,5vw,3.75rem)] font-medium leading-[1.08] text-parchment-50"
              style={{ textWrap: 'balance' }}
            >
              {NEW_YEAR_CONTENT.mainHeading}
            </h3>

            <p className="mx-auto mt-7 max-w-xl text-[15px] leading-[1.85] text-parchment-100/88 sm:text-[17px]">
              {NEW_YEAR_CONTENT.message}
            </p>

            <div className="mt-10">
              <p className="text-sm text-parchment-200/75">{NEW_YEAR_CONTENT.signatureIntro}</p>
              <p className="mt-2 font-serif text-4xl font-semibold italic text-gold-300 sm:text-5xl">
                {NEW_YEAR_CONTENT.signature}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Midnight Sky Fireworks Finale */}
      <section
        id="finale"
        onClick={handleSkyClick}
        className="relative flex min-h-[78vh] w-full cursor-crosshair flex-col items-center justify-center overflow-hidden border-t border-gold-400/12 bg-gradient-to-b from-midnight-950/80 via-[#040812] to-[#020409] px-5 py-20 text-center sm:px-8"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleLaunchSalvo}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-gold-400 px-6 py-2.5 text-sm font-semibold text-midnight-950 transition-colors hover:bg-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 cursor-pointer"
            >
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{FINALE_CONTENT.fireworksButton}</span>
            </button>

            <button
              type="button"
              onClick={handleSendShootingStar}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-gold-400/45 bg-midnight-900/75 px-6 py-2.5 text-sm font-medium text-gold-300 transition-colors hover:border-gold-300 hover:bg-midnight-850 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 cursor-pointer"
            >
              <Star className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{FINALE_CONTENT.shootingStarButton}</span>
            </button>
          </div>

          <p className="mt-6 text-sm text-parchment-200/75">{FINALE_CONTENT.instruction}</p>

          <div className="mx-auto my-12 h-px w-20 bg-gold-400/30" />

          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-medium italic text-parchment-50">
            {FINALE_CONTENT.finalTitle}
          </h2>

          <button
            type="button"
            onClick={scrollToTop}
            className="mt-8 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-parchment-200/25 px-5 py-2 text-xs font-medium tracking-wide uppercase text-parchment-100/90 transition-colors hover:border-gold-400/60 hover:text-gold-300 cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{FINALE_CONTENT.replayButton}</span>
          </button>
        </div>
      </section>
    </div>
  );
}

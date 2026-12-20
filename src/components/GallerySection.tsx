import { useEffect, useState } from 'react';
import { Play, X } from 'lucide-react';
import { GALLERY_CONTENT, type PolaroidItem } from '../data/keepsakeContent';

interface GallerySectionProps {
  onMediaPlayingChange: (playing: boolean) => void;
}

function PolaroidCornerSticker({ sticker }: { sticker: 'moon' | 'star' }) {
  if (sticker === 'moon') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 fill-none stroke-gold-500 drop-shadow-sm"
        strokeWidth="1.7"
      >
        <path d="M14.5 3.5 A8.5 8.5 0 1 0 20.5 16 A6.8 6.8 0 1 1 14.5 3.5 Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 fill-gold-400 drop-shadow-sm"
    >
      <path d="M12 2 L14.4 9.2 L22 12 L14.4 14.8 L12 22 L9.6 14.8 L2 12 L9.6 9.2 Z" />
    </svg>
  );
}

export function GallerySection({ onMediaPlayingChange }: GallerySectionProps) {
  const [activeMedia, setActiveMedia] = useState<PolaroidItem | null>(null);
  const [photoFailed, setPhotoFailed] = useState(false);

  const topRow = GALLERY_CONTENT.polaroids.slice(0, 3);
  const bottomRow = GALLERY_CONTENT.polaroids.slice(3, 5);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMedia(null);
        onMediaPlayingChange(false);
      }
    };
    if (activeMedia) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeMedia, onMediaPlayingChange]);

  // If user scrolls away from gallery while a lightbox isn't open, ensure music resumes cleanly.
  useEffect(() => {
    const section = document.getElementById('gallery');
    if (!section || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries.some((entry) => entry.isIntersecting);
        if (!inView && !activeMedia) {
          onMediaPlayingChange(false);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [activeMedia, onMediaPlayingChange]);

  const openMedia = (item: PolaroidItem) => {
    setActiveMedia(item);
    if (item.kind === 'video') {
      onMediaPlayingChange(true);
    }
  };

  const closeMedia = () => {
    setActiveMedia(null);
    onMediaPlayingChange(false);
  };

  const renderPolaroid = (item: PolaroidItem) => (
    <button
      key={item.id}
      type="button"
      onClick={() => openMedia(item)}
      style={{ ['--tilt' as string]: `${item.rotation}deg` }}
      className="group relative flex w-full max-w-[330px] flex-col rounded-[3px] bg-gradient-to-b from-[#f9f3e7] to-[#efe5d2] p-3.5 pb-6 text-left shadow-[0_24px_60px_rgba(0,0,0,0.58)] transition-all duration-300 [transform:rotate(var(--tilt))] hover:z-20 hover:-translate-y-2 hover:scale-[1.03] hover:[transform:rotate(0deg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 cursor-pointer"
    >
      <span
        aria-hidden="true"
        className="masking-tape pointer-events-none absolute -top-3.5 left-1/2 z-20 h-7 w-24 -translate-x-1/2 rotate-[-1.5deg] rounded-[1px]"
      />

      <span className="pointer-events-none absolute right-2.5 top-2 z-20 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
        <PolaroidCornerSticker sticker={item.sticker} />
      </span>

      <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[2px] bg-midnight-950">
        {item.kind === 'photo' ? (
          !photoFailed ? (
            <img
              src={item.src}
              alt="Childhood photo of little Ireneo smiling with a dimple"
              referrerPolicy="no-referrer"
              onError={() => setPhotoFailed(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-parchment-200 font-serif italic text-ink-700">
              Little Ireneo
            </div>
          )
        ) : (
          <>
            <video
              src={item.src}
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-black/22 transition-colors duration-300 group-hover:bg-black/10" />
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-300/75 bg-midnight-950/65 text-gold-200 shadow-lg backdrop-blur-[2px] transition-transform duration-200 group-hover:scale-110">
                <Play className="h-5 w-5 translate-x-[1px] fill-current" />
              </span>
            </span>
          </>
        )}
      </div>

      <div className="mt-4 px-1 text-center">
        <p className="font-[family-name:var(--font-script)] text-[1.55rem] font-semibold leading-[1.15] text-ink-900 sm:text-[1.7rem]">
          {item.caption}
        </p>
      </div>
    </button>
  );

  return (
    <section
      id="gallery"
      className="relative z-10 scroll-mt-14 bg-gradient-to-b from-[#041614] via-[#051a17] to-[#041413] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2
            className="font-serif text-[clamp(2.2rem,4.6vw,3.65rem)] font-medium leading-[1.08] text-parchment-50"
            style={{ textWrap: 'balance' }}
          >
            {GALLERY_CONTENT.sectionHeading}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-parchment-100/82 sm:text-base">
            {GALLERY_CONTENT.subtitle}
          </p>
        </div>

        <div className="mt-16 grid justify-items-center gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {topRow.map(renderPolaroid)}
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl justify-items-center gap-12 sm:grid-cols-2 lg:mt-16 lg:gap-14">
          {bottomRow.map(renderPolaroid)}
        </div>
      </div>

      {activeMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMedia.caption}
          onClick={closeMedia}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-note-pop relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-gold-400/25 bg-midnight-900 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-gold-400/15 px-5 py-3.5">
              <p className="font-[family-name:var(--font-script)] text-2xl font-semibold text-gold-200 truncate">
                {activeMedia.caption}
              </p>
              <button
                type="button"
                onClick={closeMedia}
                aria-label="Close viewer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-parchment-200/20 text-parchment-100 transition-colors hover:border-gold-400/60 hover:text-gold-300 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-midnight-950 p-4">
              {activeMedia.kind === 'photo' ? (
                <img
                  src={activeMedia.src}
                  alt={activeMedia.caption}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto rounded object-contain"
                />
              ) : (
                <video
                  src={activeMedia.src}
                  controls
                  autoPlay
                  playsInline
                  onPlay={() => onMediaPlayingChange(true)}
                  onPause={() => onMediaPlayingChange(false)}
                  onEnded={() => onMediaPlayingChange(false)}
                  className="max-h-[72vh] w-auto max-w-full rounded object-contain"
                />
              )}
            </div>

            <div className="border-t border-gold-400/15 px-5 py-3.5">
              <p className="text-sm leading-relaxed text-parchment-200/88">
                {activeMedia.subCaption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

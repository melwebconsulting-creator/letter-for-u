/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientSkyCanvas } from './components/AmbientSkyCanvas';
import { EnvelopeSection } from './components/EnvelopeSection';
import { FloatingMusicPill } from './components/FloatingMusicPill';
import { GallerySection } from './components/GallerySection';
import { HeaderNav } from './components/HeaderNav';
import { NewYearFinaleSection } from './components/NewYearFinaleSection';
import { OpeningSection } from './components/OpeningSection';
import { SurprisesSection } from './components/SurprisesSection';
import { MEDIA_ASSETS } from './data/keepsakeContent';

export default function App() {
  const songRef = useRef<HTMLVideoElement | null>(null);
  const autoStartArmedRef = useRef(true);
  const manualPauseRef = useRef(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [userWantsMusic, setUserWantsMusic] = useState(true);
  const [galleryMediaPlaying, setGalleryMediaPlaying] = useState(false);

  const playSong = useCallback(async () => {
    const el = songRef.current;
    if (!el) return;
    try {
      el.volume = volume;
      await el.play();
      setIsPlayingMusic(true);
      setUserWantsMusic(true);
      manualPauseRef.current = false;
      autoStartArmedRef.current = false;
    } catch {
      setIsPlayingMusic(false);
    }
  }, [volume]);

  const pauseSong = useCallback((isManual = false) => {
    const el = songRef.current;
    if (!el) return;
    el.pause();
    setIsPlayingMusic(false);
    if (isManual) {
      setUserWantsMusic(false);
      manualPauseRef.current = true;
      autoStartArmedRef.current = false;
    }
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (isPlayingMusic) {
      pauseSong(true);
    } else {
      void playSong();
    }
  }, [isPlayingMusic, pauseSong, playSong]);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    if (songRef.current) {
      songRef.current.volume = nextVolume;
    }
  }, []);

  const handleBeginJourney = useCallback(() => {
    if (!isPlayingMusic && !manualPauseRef.current) {
      void playSong();
    }
    const target = document.getElementById('envelope');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isPlayingMusic, playSong]);

  const handleEnvelopeInteract = useCallback(() => {
    if (!isPlayingMusic && !galleryMediaPlaying && !manualPauseRef.current) {
      void playSong();
    }
  }, [galleryMediaPlaying, isPlayingMusic, playSong]);

  const handleMediaPlayingChange = useCallback((playing: boolean) => {
    setGalleryMediaPlaying(playing);
  }, []);

  // Immediately try starting "Look After You" on open, and fall back to the very first
  // pointer/key/scroll gesture so it starts right as he opens the first letter.
  useEffect(() => {
    void playSong();

    const tryAutoStart = () => {
      if (!autoStartArmedRef.current || manualPauseRef.current || galleryMediaPlaying) {
        return;
      }
      const el = songRef.current;
      if (el && el.paused) {
        el.volume = volume;
        el.play()
          .then(() => {
            setIsPlayingMusic(true);
            setUserWantsMusic(true);
            autoStartArmedRef.current = false;
          })
          .catch(() => {
            // Browser still awaiting explicit click/tap — listener stays armed.
          });
      }
    };

    const events: Array<keyof WindowEventMap> = ['pointerdown', 'touchstart', 'keydown', 'scroll'];
    for (const evt of events) {
      window.addEventListener(evt, tryAutoStart, { passive: true });
    }
    return () => {
      for (const evt of events) {
        window.removeEventListener(evt, tryAutoStart);
      }
    };
  }, [galleryMediaPlaying, playSong, volume]);

  // Pause background song automatically while watching a gallery video, and resume softly
  // once the video pauses, ends, closes, or when he scrolls on to keep reading.
  useEffect(() => {
    const el = songRef.current;
    if (!el) return;

    if (galleryMediaPlaying) {
      if (!el.paused) {
        el.pause();
        setIsPlayingMusic(false);
      }
    } else if (userWantsMusic && !manualPauseRef.current && el.paused) {
      el.volume = volume;
      el.play()
        .then(() => setIsPlayingMusic(true))
        .catch(() => setIsPlayingMusic(false));
    }
  }, [galleryMediaPlaying, userWantsMusic, volume]);

  return (
    <div className="relative min-h-screen overflow-x-clip text-parchment-50">
      {/* Original uploaded soundtrack: "Look After You" by The Fray */}
      <video
        ref={songRef}
        src={MEDIA_ASSETS.backgroundSong}
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0 opacity-0"
      />

      <AmbientSkyCanvas />

      <HeaderNav />

      <main className="relative z-10">
        <OpeningSection
          onBeginJourney={handleBeginJourney}
          isPlayingMusic={isPlayingMusic}
          onToggleMusic={handleToggleMusic}
        />

        <EnvelopeSection onFirstInteract={handleEnvelopeInteract} />

        <GallerySection onMediaPlayingChange={handleMediaPlayingChange} />

        <SurprisesSection />

        <NewYearFinaleSection />
      </main>

      <FloatingMusicPill
        isPlaying={isPlayingMusic}
        volume={volume}
        onTogglePlay={handleToggleMusic}
        onVolumeChange={handleVolumeChange}
      />
    </div>
  );
}

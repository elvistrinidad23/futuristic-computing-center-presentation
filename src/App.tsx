import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import ParticleBackground from './components/ParticleBackground';
import SlideWrapper from './components/SlideWrapper';
import ProgressBar from './components/ProgressBar';
import NavigationControls from './components/NavigationControls';

import Slide01Cover from './slides/Slide01Cover';
import Slide02WhatIs from './slides/Slide02WhatIs';
import Slide03Types from './slides/Slide03Types';
import Slide04Centralized from './slides/Slide04Centralized';
import Slide05Decentralized from './slides/Slide05Decentralized';
import Slide06Mixed from './slides/Slide06Mixed';
import Slide07Classification from './slides/Slide07Classification';
import Slide08Activity from './slides/Slide08Activity';
import Slide09OrgChart from './slides/Slide09OrgChart';
import Slide10Infrastructure from './slides/Slide10Infrastructure';
import Slide11Processes from './slides/Slide11Processes';
import Slide12Conclusions from './slides/Slide12Conclusions';

const slides = [
  Slide01Cover,
  Slide02WhatIs,
  Slide03Types,
  Slide04Centralized,
  Slide05Decentralized,
  Slide06Mixed,
  Slide07Classification,
  Slide08Activity,
  Slide09OrgChart,
  Slide10Infrastructure,
  Slide11Processes,
  Slide12Conclusions,
];

const TOTAL = slides.length;

// Simple click sound using Web Audio API
function playClickSound(type: 'next' | 'prev') {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(type === 'next' ? 800 : 600, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(type === 'next' ? 1200 : 400, ctx.currentTime + 0.1);
    gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.15);
  } catch {
    // silently ignore if audio isn't available
  }
}

export default function App() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    if (isTransitioning || index === current) return;
    setIsTransitioning(true);
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [current, isTransitioning]);

  const goNext = useCallback(() => {
    if (current < TOTAL - 1) {
      playClickSound('next');
      goTo(current + 1);
    }
  }, [current, goTo]);

  const goPrev = useCallback(() => {
    if (current > 0) {
      playClickSound('prev');
      goTo(current - 1);
    }
  }, [current, goTo]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  // Touch swipe navigation
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartX.current === null) return;
      const dx = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 50) {
        if (dx > 0) goNext();
        else goPrev();
      }
      touchStartX.current = null;
    };
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [goNext, goPrev]);

  const CurrentSlide = slides[current];

  return (
    <div
      className="fixed inset-0 w-full h-full overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 50%, #020f2e 0%, #010812 100%)',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Particle background */}
      <ParticleBackground />

      {/* Top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5">
        <motion.div
          className="h-full"
          style={{
            background: 'linear-gradient(90deg, #00d4ff, #0066ff, #7b2fff)',
            boxShadow: '0 0 10px rgba(0,212,255,0.5)',
          }}
          animate={{ width: `${((current + 1) / TOTAL) * 100}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>

      {/* Top header bar */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-3">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-2"
        >
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(0,100,255,0.2))',
              border: '1px solid rgba(0,212,255,0.3)',
            }}
          >
            💻
          </div>
          <span
            className="text-xs font-semibold tracking-wider text-white/60 hidden sm:block"
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            Centro de Cómputos
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-2 text-white/40 text-xs font-mono"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="hidden sm:block">Sistemas de Información</span>
          <span className="ml-1 text-cyan-400/60">{String(current + 1).padStart(2, '0')}/{String(TOTAL).padStart(2, '0')}</span>
        </motion.div>
      </div>

      {/* Main slide area */}
      <div className="relative w-full h-full pt-8 pb-20">
        <SlideWrapper slideKey={current} direction={direction}>
          <CurrentSlide />
        </SlideWrapper>
      </div>

      {/* Side progress dots */}
      <ProgressBar current={current} total={TOTAL} onGoTo={goTo} />

      {/* Bottom navigation */}
      <NavigationControls
        current={current}
        total={TOTAL}
        onPrev={goPrev}
        onNext={goNext}
      />

      {/* Keyboard hint - show only on first slide */}
      {current === 0 && (
        <motion.div
          className="fixed bottom-20 left-1/2 -translate-x-1/2 text-white/30 text-xs font-mono flex items-center gap-2 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ delay: 2.5, duration: 4, times: [0, 0.2, 0.8, 1] }}
        >
          <kbd className="px-1.5 py-0.5 rounded border border-white/15 text-xs">←→</kbd>
          <span>Teclado · Botones · Deslizar</span>
        </motion.div>
      )}

      {/* Bottom watermark */}
      <div className="fixed bottom-6 left-6 z-30 text-white/10 text-xs font-mono hidden lg:block tracking-widest">
        SISTEMAS DE INFORMACIÓN · 2025
      </div>
    </div>
  );
}

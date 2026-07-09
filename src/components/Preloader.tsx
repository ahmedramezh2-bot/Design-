'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Wordmark from './Wordmark';

/**
 * Cinematic loading sequence — a counter climbs to 100 while the HEBRA
 * wordmark and a hairline sacred-geometry frame settle in, then the whole
 * curtain lifts to reveal the hero. No spinner, ever.
 */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
    lenis?.stop();
    document.body.style.overflow = 'hidden';

    const counter = { v: 0 };
    const tl = gsap.timeline();

    tl.to(counter, {
      v: 100,
      duration: 2.1,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, '0');
      },
    })
      .to('.pl-wordmark', { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, 0.2)
      .to('.pl-frame', { opacity: 1, scale: 1, duration: 1.6, ease: 'expo.out' }, 0.1)
      .to('.pl-meta', { opacity: 1, duration: 0.8 }, 0.6)
      .to('.pl-bar-fill', { scaleX: 1, duration: 2.1, ease: 'power2.inOut' }, 0)
      .to(['.pl-wordmark', '.pl-meta', '.pl-frame', '.pl-count'], {
        opacity: 0,
        y: -14,
        duration: 0.7,
        ease: 'power2.in',
        stagger: 0.04,
      })
      .to(
        root.current,
        {
          yPercent: -100,
          duration: 1.1,
          ease: 'expo.inOut',
          onComplete: () => {
            document.body.style.overflow = '';
            lenis?.start();
            setDone(true);
          },
        },
        '-=0.1'
      );

    return () => {
      tl.kill();
      document.body.style.overflow = '';
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[10001] flex flex-col items-center justify-center bg-void"
      aria-hidden
    >
      {/* sacred-geometry hairline frame */}
      <svg
        className="pl-frame absolute h-[min(70vw,70vh)] w-[min(70vw,70vh)] opacity-0"
        style={{ transform: 'scale(0.9)' }}
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="92" stroke="rgba(237,237,237,0.14)" strokeWidth="0.5" />
        <rect x="26" y="26" width="148" height="148" stroke="rgba(237,237,237,0.1)" strokeWidth="0.5" />
        <line x1="100" y1="8" x2="100" y2="192" stroke="rgba(237,237,237,0.06)" strokeWidth="0.5" />
        <line x1="8" y1="100" x2="192" y2="100" stroke="rgba(237,237,237,0.06)" strokeWidth="0.5" />
      </svg>

      <div className="pl-wordmark relative translate-y-4 opacity-0">
        <Wordmark className="text-4xl md:text-6xl" />
      </div>

      <p className="pl-meta mt-6 text-[0.6rem] uppercase tracking-luxe text-silver opacity-0">
        Design · Experience · Impact
      </p>

      <div className="pl-count absolute bottom-10 right-[var(--shell-x)] font-display text-2xl text-bone md:text-4xl">
        <span ref={countRef}>000</span>
      </div>

      <div className="absolute bottom-[3.2rem] left-[var(--shell-x)] h-px w-40 bg-white/10 md:w-72">
        <div className="pl-bar-fill h-full origin-left scale-x-0 bg-bone" />
      </div>
    </div>
  );
}

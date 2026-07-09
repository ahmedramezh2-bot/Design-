'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Button from '../ui/Button';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>('.hero-line .line-inner');
      if (reduce) {
        gsap.set(['.hero-line .line-inner', '.hero-fade'], { y: 0, opacity: 1 });
        return;
      }
      const tl = gsap.timeline({ delay: 3.1 }); // begins as the preloader lifts
      tl.from(lines, {
        yPercent: 120,
        opacity: 0,
        duration: 1.3,
        ease: 'expo.out',
        stagger: 0.12,
      }).from(
        '.hero-fade',
        { y: 26, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.12 },
        '-=0.7'
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={wrap} className="relative min-h-[100svh] w-full overflow-hidden">
      {/* 3D layer */}
      <div className="absolute inset-0 z-0">{mounted && <HeroScene />}</div>

      {/* Legibility scrim */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-obsidian/50 via-transparent to-obsidian/50" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-center">
        <div className="shell w-full pt-24">
          <div className="hero-fade mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-white/30" />
            <span className="eyebrow">Premium Digital Studio · Cairo</span>
          </div>

          <h1 className="font-display text-display-lg font-light text-bone">
            <span className="hero-line block overflow-hidden">
              <span className="line-inner block">Design that</span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="line-inner block italic text-gradient">outlives</span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="line-inner block">the trend.</span>
            </span>
          </h1>

          <div className="mt-10 flex max-w-5xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <p className="hero-fade max-w-md text-base leading-relaxed text-mist">
              HEBRA is a creative studio building digital experiences that blend design, technology,
              and storytelling — engineered to make a brand feel inevitable.
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-4">
              <Button href="#contact" cursor="Start">
                Start your project
              </Button>
              <Button href="#work" variant="ghost" cursor="View">
                View our work
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        data-cursor="true"
        className="hero-fade absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        aria-label="Scroll to explore"
      >
        <span className="text-[0.6rem] uppercase tracking-luxe text-silver">Scroll</span>
        <span className="relative flex h-10 w-5 justify-center overflow-hidden rounded-full border border-white/20">
          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-bone animate-scrollpulse" />
        </span>
      </a>
    </section>
  );
}

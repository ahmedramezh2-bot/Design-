'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS } from '@/lib/data';
import RevealText from '../ui/RevealText';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>('.proc-step');

      // Progress line draws as you scroll the timeline
      if (!reduce) {
        gsap.fromTo(
          '.proc-line-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.proc-track',
              start: 'top 60%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      steps.forEach((s) => {
        gsap.from(s, {
          opacity: reduce ? 1 : 0,
          x: reduce ? 0 : -40,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: s, start: 'top 82%', once: true },
        });
        const dot = s.querySelector('.proc-dot');
        if (dot && !reduce) {
          gsap.from(dot, {
            scale: 0,
            duration: 0.6,
            ease: 'back.out(2)',
            scrollTrigger: { trigger: s, start: 'top 78%', once: true },
          });
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={root} className="section relative">
      <div className="shell">
        <div className="mb-16 flex items-center gap-4">
          <span className="h-px w-10 bg-white/20" />
          <span className="eyebrow">The Process</span>
        </div>
        <RevealText
          as="h2"
          className="mb-20 max-w-2xl font-display text-display-sm font-light text-bone"
        >
          A calm, deliberate path from idea to impact.
        </RevealText>

        <div className="proc-track relative ml-2 md:ml-0">
          {/* rail */}
          <div className="absolute bottom-0 left-0 top-0 w-px bg-white/[0.08] md:left-[8.5rem]" />
          <div className="proc-line-fill absolute bottom-0 left-0 top-0 w-px origin-top bg-bone md:left-[8.5rem]" />

          <div className="flex flex-col gap-14">
            {PROCESS.map((step) => (
              <div key={step.no} className="proc-step relative flex flex-col gap-4 pl-10 md:flex-row md:gap-0 md:pl-0">
                <div className="hidden w-[8.5rem] shrink-0 pr-10 text-right md:block">
                  <span className="font-display text-5xl font-light text-white/10">{step.no}</span>
                </div>
                <span className="proc-dot absolute left-[-4px] top-2 h-2.5 w-2.5 rounded-full bg-bone md:left-[8.5rem] md:-translate-x-1/2" />
                <div className="md:pl-12">
                  <h3 className="font-display text-2xl font-light text-bone md:text-3xl">
                    <span className="mr-3 text-sm text-smoke md:hidden">{step.no}</span>
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-silver">{step.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

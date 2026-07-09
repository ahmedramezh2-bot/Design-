'use client';

import { INDUSTRIES } from '@/lib/data';
import RevealText from '../ui/RevealText';
import Reveal from '../ui/Reveal';

export default function Industries() {
  return (
    <section id="industries" className="section relative">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-white/20" />
              <span className="eyebrow">Industries</span>
            </div>
            <RevealText
              as="h2"
              className="mt-6 font-display text-display-sm font-light text-bone"
            >
              Built for brands that refuse to blend in.
            </RevealText>
            <Reveal className="mt-8 max-w-md text-mist" y={24}>
              <p className="leading-relaxed">
                From clinics to law firms, restaurants to real estate — we adapt our craft to the
                language of each industry while holding a single, uncompromising standard of quality.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-wrap content-start gap-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind} delay={i * 0.04}>
                <span
                  data-cursor="true"
                  className="inline-block rounded-full border border-white/[0.08] bg-graphite/40 px-6 py-3 text-sm text-mist transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-white/25 hover:text-bone"
                >
                  {ind}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

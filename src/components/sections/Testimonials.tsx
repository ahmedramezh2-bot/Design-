'use client';

import { TESTIMONIALS } from '@/lib/data';
import RevealText from '../ui/RevealText';
import Reveal from '../ui/Reveal';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section relative overflow-hidden">
      <div className="shell">
        <div className="mb-14 flex items-center gap-4">
          <span className="h-px w-10 bg-white/20" />
          <span className="eyebrow">Trusted By</span>
        </div>
        <RevealText
          as="h2"
          className="mb-16 max-w-2xl font-display text-display-sm font-light text-bone"
        >
          The work speaks. So do the people behind it.
        </RevealText>

        <div className="grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.08} className={i % 2 === 1 ? 'md:mt-10' : ''}>
              <figure className="glass card-sheen h-full rounded-card p-9">
                <span className="font-display text-5xl leading-none text-white/15">“</span>
                <blockquote className="mt-2 text-lg leading-relaxed text-mist">{t.quote}</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-graphite font-display text-sm text-bone">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm text-bone">{t.name}</span>
                    <span className="block text-xs text-smoke">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

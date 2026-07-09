'use client';

import { PRINCIPLES } from '@/lib/data';
import RevealText from '../ui/RevealText';
import Reveal from '../ui/Reveal';
import VitruvianMark from '../VitruvianMark';

export default function About() {
  return (
    <section id="about" className="section relative">
      <div className="shell">
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-white/20" />
          <span className="eyebrow">The Studio</span>
        </div>

        <div className="mt-10 grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
          <div>
            <RevealText
              as="h2"
              mode="word"
              className="font-display text-display-md font-light text-bone"
            >
              We don’t build websites. We build the reason people trust a brand before they’ve said a word.
            </RevealText>

            <Reveal className="mt-10 max-w-xl space-y-6 text-mist" y={30}>
              <p className="leading-relaxed">
                HEBRA is a premium creative studio. Not a freelancer, not a template factory — a
                small, obsessive team that treats every project like a flagship. We work at the
                intersection of design, engineering, and story.
              </p>
              <p className="leading-relaxed">
                Our philosophy is restraint. Luxury is what remains once everything unnecessary is
                removed. Every pixel earns its place, every motion has intent, and every detail is
                tuned until it feels inevitable.
              </p>
            </Reveal>
          </div>

          {/* Vitruvian panel — the identity motif as a quiet visual anchor */}
          <Reveal y={40} delay={0.1}>
            <div className="glass relative flex aspect-square items-center justify-center rounded-card p-10">
              <VitruvianMark className="h-full w-full text-mist opacity-80" />
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[0.6rem] uppercase tracking-luxe text-smoke">
                Proportion · Balance · Craft
              </span>
            </div>
          </Reveal>
        </div>

        {/* Principles */}
        <div className="mt-24 grid gap-px overflow-hidden rounded-card border border-white/[0.06] bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.08}
              className="group relative bg-obsidian p-8 transition-colors duration-500 hover:bg-carbon"
            >
              <span className="font-display text-sm text-smoke">0{i + 1}</span>
              <h3 className="mt-6 font-display text-2xl font-light text-bone">{p.title}</h3>
              <p className="mt-1 text-sm text-silver">{p.line}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-bone transition-all duration-700 ease-expo group-hover:w-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

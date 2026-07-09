'use client';

import { useRef } from 'react';
import { SERVICES } from '@/lib/data';
import RevealText from '../ui/RevealText';
import Reveal from '../ui/Reveal';

function ServiceCard({ service }: { service: (typeof SERVICES)[number] }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <Reveal className="h-full">
      <div
        ref={ref}
        onMouseMove={onMove}
        data-cursor="true"
        className="card-sheen group relative h-full overflow-hidden rounded-card border border-white/[0.06] bg-graphite/40 p-8 transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-white/15"
      >
        <div className="flex items-start justify-between">
          <span className="font-display text-sm text-smoke">{service.index}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-mist transition-all duration-500 group-hover:rotate-45 group-hover:border-white/30">
            ↗
          </span>
        </div>

        <h3 className="mt-16 font-display text-2xl font-light text-bone">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-silver">{service.copy}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {service.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/[0.08] px-3 py-1 text-[0.68rem] tracking-wide text-smoke"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="section relative">
      <div className="shell">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-white/20" />
              <span className="eyebrow">Capabilities</span>
            </div>
            <RevealText
              as="h2"
              className="mt-6 max-w-2xl font-display text-display-sm font-light text-bone"
            >
              A full studio, under one roof.
            </RevealText>
          </div>
          <p className="max-w-sm text-sm text-silver">
            Strategy, identity, interface, motion, and engineering — delivered as one continuous
            craft, never handed between disconnected teams.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <ServiceCard key={s.index} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { PROJECTS } from '@/lib/data';
import RevealText from '../ui/RevealText';
import Reveal from '../ui/Reveal';

function ProjectCard({ project, i }: { project: (typeof PROJECTS)[number]; i: number }) {
  const media = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = media.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / r.width;
    const y = (e.clientY - (r.top + r.height / 2)) / r.height;
    el.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) scale(1.02)`;
  };
  const onLeave = () => {
    if (media.current) media.current.style.transform = '';
  };

  return (
    <Reveal delay={(i % 2) * 0.08}>
      <a
        href="#contact"
        data-cursor="View"
        className="group block"
        aria-label={`${project.title} — ${project.category}`}
      >
        <div
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="relative aspect-[4/3] overflow-hidden rounded-card border border-white/[0.06] transition-[transform] duration-500 ease-expo will-change-transform"
          style={{
            background: `radial-gradient(120% 120% at 30% 20%, ${project.accent}, #0b0b0b 75%)`,
          }}
        >
          {/* tonal texture + oversized initial */}
          <span className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[13rem] font-light leading-none text-white/[0.05] transition-all duration-700 ease-expo group-hover:text-white/[0.09]">
            {project.title.charAt(0)}
          </span>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />

          {/* hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-bone/95 text-xs font-medium uppercase tracking-wide text-obsidian">
              View
            </span>
          </div>

          <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-obsidian/40 px-3 py-1 text-[0.65rem] uppercase tracking-wide text-mist backdrop-blur">
            {project.category}
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between">
          <div>
            <h3 className="font-display text-2xl font-light text-bone transition-colors group-hover:text-pure">
              {project.title}
            </h3>
            <p className="mt-1 max-w-xs text-sm text-silver">{project.summary}</p>
          </div>
          <span className="font-display text-sm text-smoke">{project.year}</span>
        </div>
      </a>
    </Reveal>
  );
}

export default function Work() {
  return (
    <section id="work" className="section relative">
      <div className="shell">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-white/20" />
              <span className="eyebrow">Selected Work</span>
            </div>
            <RevealText
              as="h2"
              className="mt-6 max-w-2xl font-display text-display-sm font-light text-bone"
            >
              Proof, not promises.
            </RevealText>
          </div>
          <p className="max-w-sm text-sm text-silver">
            A selection of concepts and engagements across industries — each built to make its
            category feel a size too small.
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <div key={p.slug} className={i % 2 === 1 ? 'md:mt-20' : ''}>
              <ProjectCard project={p} i={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

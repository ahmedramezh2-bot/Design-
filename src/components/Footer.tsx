'use client';

import { SITE, NAV } from '@/lib/data';
import Wordmark from './Wordmark';
import VitruvianMark from './VitruvianMark';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian pt-24">
      <div className="shell">
        <div className="grid gap-14 pb-20 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark className="text-3xl" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-silver">
              A premium digital creative studio crafting timeless experiences that blend design,
              technology, and storytelling.
            </p>
            <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-wide2 text-smoke">
              <VitruvianMark className="h-8 w-8 text-mist" />
              <span>{SITE.location}</span>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            <span className="eyebrow mb-2">Navigate</span>
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                data-cursor="true"
                className="w-fit text-sm text-mist transition-colors hover:text-bone"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="eyebrow mb-2">Connect</span>
            <a
              href={`mailto:${SITE.email}`}
              data-cursor="true"
              className="w-fit text-sm text-mist transition-colors hover:text-bone"
            >
              {SITE.email}
            </a>
            <a
              href={SITE.whatsappHref}
              data-cursor="true"
              className="w-fit text-sm text-mist transition-colors hover:text-bone"
            >
              WhatsApp
            </a>
            <a href="#" data-cursor="true" className="w-fit text-sm text-mist transition-colors hover:text-bone">
              Instagram
            </a>
            <a href="#" data-cursor="true" className="w-fit text-sm text-mist transition-colors hover:text-bone">
              Behance
            </a>
            <a href="#" data-cursor="true" className="w-fit text-sm text-mist transition-colors hover:text-bone">
              LinkedIn
            </a>
          </div>
        </div>

        {/* Oversized wordmark watermark */}
        <div className="pointer-events-none select-none pb-8 text-center">
          <span
            className="metal-text block font-display text-[19vw] font-light leading-none opacity-30"
            style={{ letterSpacing: '0.06em' }}
          >
            HEBRA
          </span>
        </div>

        <div className="hairline" />
        <div className="flex flex-col items-center justify-between gap-3 py-8 text-xs text-smoke sm:flex-row">
          <span>© {year} HEBRA Studio. All rights reserved.</span>
          <span className="tracking-wide2">Design · Experience · Impact</span>
        </div>
      </div>
    </footer>
  );
}

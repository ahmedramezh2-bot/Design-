'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV, SITE } from '@/lib/data';
import Wordmark from './Wordmark';
import Magnetic from './ui/Magnetic';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[9000] transition-all duration-500 ease-expo ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div
          className={`shell flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'rounded-full border border-white/[0.06] bg-obsidian/60 py-2.5 backdrop-blur-xl'
              : 'bg-transparent'
          }`}
          style={scrolled ? { paddingInline: 'clamp(1rem,4vw,2rem)' } : undefined}
        >
          <a href="#top" data-cursor="true" aria-label="HEBRA — home">
            <Wordmark className="text-xl md:text-[1.6rem]" />
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="true"
                className="group relative text-sm text-mist transition-colors duration-300 hover:text-bone"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-bone transition-all duration-500 ease-expo group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Magnetic strength={0.3} className="hidden md:block">
              <a
                href="#contact"
                data-cursor="Contact"
                className="rounded-full bg-bone px-6 py-2.5 text-sm font-medium text-obsidian transition-transform"
              >
                Start a project
              </a>
            </Magnetic>

            <button
              onClick={() => setOpen((v) => !v)}
              className="relative z-[9100] flex h-11 w-11 items-center justify-center rounded-full border border-white/10 lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              data-cursor="true"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-px w-full bg-bone transition-all duration-300 ${
                    open ? 'top-1.5 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-full bg-bone transition-all duration-300 ${
                    open ? 'bottom-1.5 -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9050] flex flex-col justify-between bg-obsidian px-[var(--shell-x)] pb-12 pt-32 lg:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-5xl font-light text-bone sm:text-6xl"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex flex-col gap-1 text-sm text-silver"
            >
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <span>{SITE.location}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

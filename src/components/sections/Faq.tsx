'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '@/lib/data';
import RevealText from '../ui/RevealText';

function Item({ faq, isOpen, onToggle }: { faq: (typeof FAQS)[number]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-white/[0.08]">
      <button
        onClick={onToggle}
        data-cursor="true"
        aria-expanded={isOpen}
        className="group flex w-full items-center justify-between gap-6 py-7 text-left"
      >
        <span className="font-display text-xl font-light text-bone transition-colors group-hover:text-pure md:text-2xl">
          {faq.q}
        </span>
        <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10">
          <span className="absolute h-px w-3.5 bg-bone" />
          <span
            className={`absolute h-3.5 w-px bg-bone transition-transform duration-500 ease-expo ${
              isOpen ? 'scale-y-0' : 'scale-y-100'
            }`}
          />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-8 text-sm leading-relaxed text-silver">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section relative">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-white/20" />
              <span className="eyebrow">Questions</span>
            </div>
            <RevealText
              as="h2"
              className="mt-6 font-display text-display-sm font-light text-bone"
            >
              Everything you might ask.
            </RevealText>
          </div>

          <div>
            {FAQS.map((faq, i) => (
              <Item
                key={faq.q}
                faq={faq}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

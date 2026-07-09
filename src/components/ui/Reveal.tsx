'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  once?: boolean;
};

/** Generic scroll-in reveal for blocks, cards, and media. */
export default function Reveal({ children, className = '', y = 40, delay = 0, once = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    gsap.set(el, { opacity: 0, y });
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once,
      onEnter: () =>
        gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', delay }),
    });
    return () => st.kill();
  }, [y, delay, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

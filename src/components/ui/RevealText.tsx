'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  /** stagger words for masked reveal */
  mode?: 'word' | 'char';
  delay?: number;
};

/**
 * Masked, scroll-triggered text reveal. Splits into words (or chars),
 * wraps each in an overflow-hidden line and animates from below with blur.
 */
export default function RevealText({
  children,
  as = 'span',
  className = '',
  mode = 'word',
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const units = Array.from(el.querySelectorAll<HTMLElement>('.reveal-unit'));
    if (reduce) {
      gsap.set(units, { y: 0, opacity: 1, filter: 'blur(0px)' });
      return;
    }

    gsap.set(units, { yPercent: 120, opacity: 0, filter: 'blur(6px)' });
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(units, {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.1,
          ease: 'expo.out',
          stagger: mode === 'char' ? 0.02 : 0.06,
          delay,
        });
      },
    });
    return () => st.kill();
  }, [children, mode, delay]);

  const tokens =
    mode === 'char'
      ? children.split('')
      : children.split(' ').map((w, i, arr) => (i < arr.length - 1 ? w + ' ' : w));

  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} className={className} aria-label={children}>
      {tokens.map((tok, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-baseline"
          style={{ verticalAlign: 'baseline' }}
        >
          <span className="reveal-unit inline-block whitespace-pre will-change-transform">{tok}</span>
        </span>
      ))}
    </Tag>
  );
}

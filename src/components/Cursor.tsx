'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Premium custom cursor.
 * - A precise dot that tracks 1:1.
 * - A soft ring that interpolates behind it (lag = weight).
 * - Magnetic expansion + contextual label on interactive elements.
 * Rendered only for fine pointers; falls back to native cursor on touch.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pos };
    let raf = 0;
    let hovering = false;

    const move = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
    };

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${hovering ? 1 : 1})`;
      }
      raf = requestAnimationFrame(loop);
    };

    const setState = (state: 'hover' | 'label' | 'none', text = '') => {
      const r = ring.current;
      const l = label.current;
      if (!r || !l) return;
      hovering = state !== 'none';
      r.dataset.state = state;
      l.textContent = text;
    };

    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement)?.closest('[data-cursor]') as HTMLElement | null;
      if (t) {
        const custom = t.getAttribute('data-cursor');
        if (custom && custom !== 'true' && custom !== 'hover') {
          setState('label', custom);
        } else {
          setState('hover');
        }
      } else {
        setState('none');
      }
    };

    const down = () => ring.current && (ring.current.dataset.press = '1');
    const up = () => ring.current && (ring.current.dataset.press = '0');
    const leave = () => {
      if (dot.current) dot.current.style.opacity = '0';
      if (ring.current) ring.current.style.opacity = '0';
    };
    const enter = () => {
      if (dot.current) dot.current.style.opacity = '1';
      if (ring.current) ring.current.style.opacity = '1';
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[10000] hidden md:block">
      <div
        ref={dot}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-bone transition-opacity duration-300"
      />
      <div
        ref={ring}
        data-state="none"
        data-press="0"
        className="cursor-ring fixed left-0 top-0 flex items-center justify-center rounded-full transition-opacity duration-300"
      >
        <span ref={label} className="cursor-label" />
      </div>
      <style jsx>{`
        .cursor-ring {
          height: 42px;
          width: 42px;
          border: 1px solid rgba(237, 237, 237, 0.5);
          transition: height 0.4s var(--ease-expo), width 0.4s var(--ease-expo),
            background-color 0.4s var(--ease-expo), border-color 0.4s var(--ease-expo),
            opacity 0.3s ease;
        }
        .cursor-ring[data-state='hover'] {
          height: 64px;
          width: 64px;
          background: rgba(237, 237, 237, 0.08);
          border-color: rgba(237, 237, 237, 0.2);
        }
        .cursor-ring[data-state='label'] {
          height: 92px;
          width: 92px;
          background: #ededed;
          border-color: #ededed;
          mix-blend-mode: difference;
        }
        .cursor-ring[data-press='1'] {
          transform: translate3d(var(--x), var(--y), 0) scale(0.82);
        }
        .cursor-label {
          font-size: 0.6rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #0b0b0b;
          opacity: 0;
          font-weight: 600;
          transition: opacity 0.3s ease;
        }
        .cursor-ring[data-state='label'] .cursor-label {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}

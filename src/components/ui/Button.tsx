'use client';

import { ReactNode } from 'react';
import Magnetic from './Magnetic';

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'ghost';
  cursor?: string;
  className?: string;
};

/**
 * Tactile, magnetic CTA. Solid = bone fill with light sweep on hover.
 * Ghost = hairline outline that fills on hover.
 */
export default function Button({
  children,
  href,
  onClick,
  variant = 'solid',
  cursor = 'true',
  className = '',
}: Props) {
  const base =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 text-sm tracking-wide transition-colors duration-500 ease-expo';
  const styles =
    variant === 'solid'
      ? 'bg-bone text-obsidian'
      : 'border border-white/15 text-bone hover:text-obsidian';

  const inner = (
    <span className={`${base} ${styles} ${className}`} data-cursor={cursor}>
      {variant === 'ghost' && (
        <span className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-bone transition-transform duration-500 ease-expo group-hover:scale-y-100" />
      )}
      {variant === 'solid' && (
        <span className="absolute inset-0 -z-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 ease-expo group-hover:translate-x-[120%]" />
      )}
      <span className="relative z-10 flex items-center gap-2 font-medium">{children}</span>
    </span>
  );

  const el = href ? (
    <a href={href} aria-label={typeof children === 'string' ? children : undefined}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick}>
      {inner}
    </button>
  );

  return <Magnetic strength={0.35}>{el}</Magnetic>;
}

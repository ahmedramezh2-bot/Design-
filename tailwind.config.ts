import type { Config } from 'tailwindcss';

/**
 * HEBRA Design System
 * Monochrome luxury palette — derived from the brand guide.
 * 0B0B0B · 111111 · 1A1A1A · 2A2A2A · EDEDED · FFFFFF
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#000000',
        obsidian: '#0B0B0B', // primary background
        carbon: '#111111', // secondary background
        graphite: '#1A1A1A', // cards
        surface: '#2A2A2A', // raised surface
        ash: '#3A3A3A',
        smoke: '#6E6E6E',
        silver: '#9A9A9A',
        mist: '#C4C4C4',
        bone: '#EDEDED', // primary text
        pure: '#FFFFFF',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Fluid editorial scale
        'display-xl': ['clamp(3.2rem, 13vw, 15rem)', { lineHeight: '0.92', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.6rem, 8vw, 8rem)', { lineHeight: '0.98', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(2rem, 5vw, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.6rem, 3.4vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.005em' }],
      },
      letterSpacing: {
        luxe: '0.35em',
        wide2: '0.22em',
      },
      spacing: {
        '18': '4.5rem',
        '30': '7.5rem',
        '38': '9.5rem',
        '50': '12.5rem',
      },
      maxWidth: {
        shell: '1600px',
      },
      borderRadius: {
        card: '24px',
        soft: '18px',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
        power: 'cubic-bezier(0.7, 0, 0.2, 1)',
        smooth: 'cubic-bezier(0.65, 0.05, 0, 1)',
      },
      keyframes: {
        scrollpulse: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0' },
          '35%': { opacity: '1' },
          '70%': { transform: 'translateY(120%)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        scrollpulse: 'scrollpulse 2.4s cubic-bezier(0.16,1,0.3,1) infinite',
        shimmer: 'shimmer 6s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

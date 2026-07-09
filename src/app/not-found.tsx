import Link from 'next/link';
import VitruvianMark from '@/components/VitruvianMark';

export const metadata = { title: 'Lost in space' };

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-obsidian px-6 text-center">
      <div className="grain" aria-hidden />
      <div className="vignette" aria-hidden />

      <VitruvianMark className="mb-10 h-28 w-28 animate-floaty text-mist opacity-70" />

      <h1 className="metal-text font-display text-[24vw] font-light leading-none md:text-[16rem]">404</h1>
      <p className="mt-4 max-w-sm text-mist">
        This page slipped beyond the frame. Even perfect proportion has its edges.
      </p>

      <Link
        href="/"
        className="group mt-10 inline-flex items-center gap-3 rounded-full bg-bone px-8 py-4 text-sm font-medium text-obsidian"
      >
        Return home
        <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
      </Link>
    </main>
  );
}

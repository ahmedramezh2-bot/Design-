'use client';

const WORDS = ['Design', 'Experience', 'Impact', 'Precision', 'Motion', 'Craft', 'Strategy'];

/** Continuous editorial marquee — a breath between sections. */
export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="marquee-group relative overflow-hidden border-y border-white/[0.06] py-8">
      <div className="marquee">
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="whitespace-nowrap px-8 font-display text-4xl font-light text-mist md:text-6xl">
              {w}
            </span>
            <span className="text-2xl text-smoke">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

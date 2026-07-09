/**
 * Minimal Vitruvian mark — the studio icon distilled to hairlines:
 * a figure inscribed in circle and square. Used in nav, footer, loaders.
 */
export default function VitruvianMark({
  className = '',
  stroke = 'currentColor',
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden>
      <g stroke={stroke} strokeWidth="1" opacity="0.9">
        <circle cx="50" cy="52" r="40" strokeWidth="0.8" opacity="0.55" />
        <rect x="16" y="18" width="68" height="68" strokeWidth="0.8" opacity="0.4" />
        {/* head */}
        <circle cx="50" cy="28" r="6" />
        {/* torso */}
        <line x1="50" y1="34" x2="50" y2="62" />
        {/* arms — spread + level, echoing the dual-pose motif */}
        <line x1="50" y1="40" x2="20" y2="30" />
        <line x1="50" y1="40" x2="80" y2="30" />
        <line x1="50" y1="42" x2="22" y2="46" />
        <line x1="50" y1="42" x2="78" y2="46" />
        {/* legs — together + apart */}
        <line x1="50" y1="62" x2="40" y2="86" />
        <line x1="50" y1="62" x2="60" y2="86" />
        <line x1="50" y1="62" x2="50" y2="86" opacity="0.5" />
      </g>
    </svg>
  );
}

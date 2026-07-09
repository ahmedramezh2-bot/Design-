/**
 * HEBRA wordmark — thin, wide-tracked display letterforms echoing the
 * brand guide. The raised dot on the H is the signature detail.
 */
export default function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex select-none items-start font-display font-light leading-none text-bone ${className}`}
      style={{ letterSpacing: '0.28em' }}
    >
      <span className="relative">
        H
        <span
          aria-hidden
          className="absolute -right-[0.12em] top-[0.12em] block h-[0.09em] w-[0.09em] rounded-full bg-bone"
        />
      </span>
      <span>EBRA</span>
    </span>
  );
}

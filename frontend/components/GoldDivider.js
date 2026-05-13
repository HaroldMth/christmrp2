export default function GoldDivider({ className = "" }) {
  return (
    <div
      className={`relative my-10 flex items-center justify-center ${className}`}
      role="separator"
      aria-hidden
    >
      <span className="h-px w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      <span className="absolute inline-flex h-8 w-8 items-center justify-center rounded-sm border border-gold/35 bg-parchment text-gold">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden>
          <path
            d="M12 3v18M8 6h8M8 18h8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
        </svg>
      </span>
    </div>
  );
}

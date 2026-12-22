// Le « a » sur carré noir avec le point vert : le même que dans l'app et dans les vidéos.
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#111113" />
      <circle cx="18" cy="23" r="7.5" fill="none" stroke="#fff" strokeWidth="4" />
      <path d="M25.5 15.5V31" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="31" cy="9" r="4.5" fill="#22C55E" />
    </svg>
  );
}

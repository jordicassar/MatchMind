export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="16 16 96 96" className={className} aria-hidden="true">
      <circle cx="56" cy="56" r="36" fill="none" stroke="currentColor" strokeWidth="8" />
      <line x1="56" y1="24" x2="56" y2="88" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="56" cy="56" r="12" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="56" cy="56" r="4" fill="#D7263D" />
      <path d="M32 46A26 26 0 0 1 46 31" fill="none" stroke="#F2B134" strokeWidth="4" strokeLinecap="round" />
      <line x1="83" y1="83" x2="106" y2="106" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}

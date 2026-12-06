/** Jay's mark: a J with a terminal caret and a spark. Matches public/favicon.svg. */
export function Logo({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#151419" />
      <rect x="0.5" y="0.5" width="63" height="63" rx="15.5" fill="none" stroke="#a99bff" strokeOpacity=".28" />
      <path d="M40 15v21a11 11 0 0 1-22 0" fill="none" stroke="#ecebe8" strokeWidth="7.5" strokeLinecap="round" />
      <rect className="logo__caret" x="14" y="13" width="13" height="6.5" rx="1.5" fill="#d2f53c" />
      <path
        className="logo__spark"
        d="M49 11.5c.6 3.2 1.6 4.2 4.8 4.8-3.2.6-4.2 1.6-4.8 4.8-.6-3.2-1.6-4.2-4.8-4.8 3.2-.6 4.2-1.6 4.8-4.8z"
        fill="#a99bff"
      />
    </svg>
  );
}

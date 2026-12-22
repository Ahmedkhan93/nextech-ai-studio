export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      role="img"
      aria-label="NEXTECH logo"
    >
      <defs>
        <linearGradient id="ntx-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#2B6BFF" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="13"
        fill="#0A1738"
        stroke="url(#ntx-mark)"
        strokeWidth="1.6"
      />
      <path
        d="M14 33V15h3.6l12.8 12.2V15H34v18h-3.6L17.6 20.8V33H14Z"
        fill="url(#ntx-mark)"
      />
      <circle cx="37.5" cy="11" r="2.4" fill="#22D3EE" />
    </svg>
  );
}

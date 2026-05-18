// PerilIcons — 6 stroked 24×24 icons for the PRICE peril taxonomy.
// All inherit color via stroke="currentColor". Default size 24.
// Style: Lucide / Feather / Phosphor — clean, modern, illustrative.

type IconProps = {
  size?: number;
  className?: string;
};

/* ---------- Political — classical column with capital & pediment ---------- */
export function IconPolitical({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Pediment (triangular roof) */}
      <path d="M4 6 L12 3 L20 6" />
      {/* Entablature */}
      <path d="M4 6 L20 6" />
      {/* Capital (top of column) */}
      <path d="M6 8 L18 8" />
      {/* Column shaft — two fluted lines */}
      <path d="M9 8 L9 19" />
      <path d="M15 8 L15 19" />
      {/* Base of column */}
      <path d="M6 19 L18 19" />
      {/* Stylobate / ground */}
      <path d="M3 21 L21 21" />
    </svg>
  );
}

/* ---------- Reputation — concentric rings radiating from a central dot ---------- */
export function IconReputation({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Central solid dot */}
      <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
      {/* Inner ring */}
      <circle cx="12" cy="12" r="4" />
      {/* Outer ring */}
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}

/* ---------- Innovation — upward arrow with question mark (R&D risk) ---------- */
export function IconInnovation({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Upward trending arrow */}
      <path d="M4 17 L9 12 L12 14 L16 8" />
      {/* Arrowhead */}
      <path d="M13 8 L16 8 L16 11" />
      {/* Question mark — curve */}
      <path d="M18 15 C 18 14.2, 18.7 13.5, 19.5 13.5 C 20.3 13.5, 21 14.2, 21 15 C 21 15.8, 19.5 16, 19.5 17" />
      {/* Question mark — dot */}
      <circle cx="19.5" cy="19.25" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---------- Cyber — shield with circuit pattern inside ---------- */
export function IconCyber({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Shield outline */}
      <path d="M12 3 L20 6 V12 C 20 16.5, 16.5 19.5, 12 21 C 7.5 19.5, 4 16.5, 4 12 V6 Z" />
      {/* Circuit trace — horizontal with node */}
      <path d="M8 11 L10.5 11" />
      <path d="M13.5 11 L16 11" />
      <circle cx="12" cy="11" r="1.5" />
      {/* Circuit trace — vertical leg down with node */}
      <path d="M12 12.5 L12 15" />
      <circle cx="12" cy="15.75" r="0.75" fill="currentColor" stroke="none" />
      {/* Circuit trace — top stub */}
      <path d="M12 9.5 L12 8" />
      <circle cx="12" cy="7.25" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---------- Climate — cloud with lightning bolt below ---------- */
export function IconClimate({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Cloud */}
      <path d="M7 13 C 4.8 13, 3 11.4, 3 9.5 C 3 7.6, 4.8 6, 7 6 C 7.5 4.3, 9.2 3, 11.2 3 C 13.7 3, 15.7 4.9, 16 7.2 C 18.2 7.4, 20 9, 20 11 C 20 12.7, 18.7 13, 17 13 Z" />
      {/* Lightning bolt below cloud */}
      <path d="M13 14 L9.5 18.5 L12 18.5 L10.5 22" />
    </svg>
  );
}

/* ---------- Equity — descending candlestick chart ---------- */
export function IconEquity({ size = 24, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Baseline */}
      <path d="M3 21 L21 21" />
      {/* Candle 1 — tallest, leftmost */}
      <path d="M6 4 L6 16" />
      <path d="M4.5 7 L7.5 7 L7.5 13 L4.5 13 Z" />
      {/* Candle 2 — mid height */}
      <path d="M12 7 L12 18" />
      <path d="M10.5 10 L13.5 10 L13.5 16 L10.5 16 Z" />
      {/* Candle 3 — shortest, rightmost (descending) */}
      <path d="M18 11 L18 19" />
      <path d="M16.5 13 L19.5 13 L19.5 17.5 L16.5 17.5 Z" />
    </svg>
  );
}

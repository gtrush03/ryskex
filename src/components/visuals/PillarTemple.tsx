// PillarTemple — 3D-feel Greek/Roman temple illustration.
// Used inside the "Business" / "For Cedents & Captives" use-case card.
// All vector SVG with linear gradients to fake depth.
//
// 320×280 viewBox. Lavender + purple-bloom palette. Single grouped <g>.
// Drop into any card; scales via width prop.

type Props = {
  width?: number | string;
  className?: string;
  /** Decorative title for screen readers. */
  title?: string;
};

const LAVENDER_LIGHT = "#D6CAEC";
const LAVENDER = "#6E9CC8";
const LAVENDER_MID = "#A595C8";
const PURPLE_DEEP = "#0B5199";
const PURPLE_SHADOW = "#4E3F73";
const PAPER = "#F4F1EA";
const INK_SOFT = "#2A1F4A";

export default function PillarTemple({
  width = 320,
  className,
  title = "Institutional temple building, columns and pediment",
}: Props) {
  return (
    <svg
      className={className}
      width={width}
      viewBox="0 0 320 280"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        {/* Pediment (triangular roof) — light-from-top-left */}
        <linearGradient id="pt-pediment" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={LAVENDER_LIGHT} />
          <stop offset="55%" stopColor={LAVENDER} />
          <stop offset="100%" stopColor={LAVENDER_MID} />
        </linearGradient>

        {/* Entablature (horizontal beam atop columns) */}
        <linearGradient id="pt-entablature" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={LAVENDER_LIGHT} />
          <stop offset="100%" stopColor={LAVENDER_MID} />
        </linearGradient>
        <linearGradient id="pt-entablature-shadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={LAVENDER_MID} />
          <stop offset="100%" stopColor={PURPLE_DEEP} />
        </linearGradient>

        {/* Column body — vertical light→shadow */}
        <linearGradient id="pt-column" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={LAVENDER_LIGHT} />
          <stop offset="45%" stopColor={LAVENDER} />
          <stop offset="100%" stopColor={PURPLE_DEEP} />
        </linearGradient>

        {/* Column capital — small top block */}
        <linearGradient id="pt-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={LAVENDER_LIGHT} />
          <stop offset="100%" stopColor={LAVENDER_MID} />
        </linearGradient>

        {/* Stylobate / base steps */}
        <linearGradient id="pt-base-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={LAVENDER} />
          <stop offset="100%" stopColor={LAVENDER_MID} />
        </linearGradient>
        <linearGradient id="pt-base-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={LAVENDER_MID} />
          <stop offset="100%" stopColor={PURPLE_DEEP} />
        </linearGradient>
        <linearGradient id="pt-base-bot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PURPLE_DEEP} />
          <stop offset="100%" stopColor={PURPLE_SHADOW} />
        </linearGradient>

        {/* Side (depth) faces — darker */}
        <linearGradient id="pt-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PURPLE_DEEP} />
          <stop offset="100%" stopColor={PURPLE_SHADOW} />
        </linearGradient>

        {/* Subtle ground shadow */}
        <radialGradient id="pt-shadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={PURPLE_SHADOW} stopOpacity="0.35" />
          <stop offset="100%" stopColor={PURPLE_SHADOW} stopOpacity="0" />
        </radialGradient>
      </defs>

      <g>
        {/* Ground shadow ellipse */}
        <ellipse
          cx="160"
          cy="262"
          rx="120"
          ry="8"
          fill="url(#pt-shadow)"
        />

        {/* ── Pediment (triangular roof) ──────────────────────────── */}
        {/* Right-side depth sliver */}
        <polygon
          points="262,82 270,90 270,108 262,108"
          fill="url(#pt-depth)"
        />
        {/* Front face of pediment */}
        <polygon
          points="58,108 160,40 262,108"
          fill="url(#pt-pediment)"
          stroke={PURPLE_DEEP}
          strokeWidth="0.5"
          strokeOpacity="0.4"
        />
        {/* Pediment top edge depth */}
        <polygon
          points="160,40 168,46 270,108 262,108"
          fill={LAVENDER_MID}
          opacity="0.7"
        />
        {/* Pediment under-shadow (cornice) */}
        <rect
          x="54"
          y="105"
          width="212"
          height="6"
          fill={LAVENDER_MID}
          opacity="0.85"
        />

        {/* Decorative roundel in pediment */}
        <circle
          cx="160"
          cy="80"
          r="6"
          fill={PURPLE_DEEP}
          opacity="0.45"
        />

        {/* ── Entablature (horizontal beam over columns) ──────────── */}
        {/* Depth slab */}
        <rect
          x="50"
          y="115"
          width="220"
          height="4"
          fill="url(#pt-entablature-shadow)"
        />
        {/* Front face */}
        <rect
          x="50"
          y="111"
          width="220"
          height="14"
          fill="url(#pt-entablature)"
        />
        {/* Architrave shadow band */}
        <rect
          x="50"
          y="123"
          width="220"
          height="2"
          fill={PURPLE_DEEP}
          opacity="0.35"
        />

        {/* ── Columns (5) ─────────────────────────────────────────── */}
        {/* Spacing: columns centered at 76, 116, 160, 204, 244 ; width 18 */}
        {[76, 116, 160, 204, 244].map((cx) => (
          <g key={cx}>
            {/* Column capital */}
            <rect
              x={cx - 12}
              y="128"
              width="24"
              height="6"
              fill="url(#pt-cap)"
            />
            <rect
              x={cx - 10}
              y="134"
              width="20"
              height="3"
              fill={LAVENDER_MID}
            />
            {/* Column shaft */}
            <rect
              x={cx - 9}
              y="137"
              width="18"
              height="68"
              fill="url(#pt-column)"
            />
            {/* Fluting — thin vertical highlights */}
            <line
              x1={cx - 5}
              y1="139"
              x2={cx - 5}
              y2="203"
              stroke={LAVENDER_LIGHT}
              strokeWidth="0.75"
              opacity="0.75"
            />
            <line
              x1={cx - 1}
              y1="139"
              x2={cx - 1}
              y2="203"
              stroke={LAVENDER_LIGHT}
              strokeWidth="0.5"
              opacity="0.55"
            />
            <line
              x1={cx + 3}
              y1="139"
              x2={cx + 3}
              y2="203"
              stroke={PURPLE_DEEP}
              strokeWidth="0.5"
              opacity="0.35"
            />
            {/* Column base */}
            <rect
              x={cx - 11}
              y="205"
              width="22"
              height="4"
              fill={LAVENDER_MID}
            />
            <rect
              x={cx - 12}
              y="209"
              width="24"
              height="3"
              fill={PURPLE_DEEP}
              opacity="0.7"
            />
          </g>
        ))}

        {/* ── Stylobate / steps ───────────────────────────────────── */}
        {/* Top step */}
        <rect x="44" y="212" width="232" height="10" fill="url(#pt-base-top)" />
        {/* Top step shadow */}
        <rect x="44" y="220" width="232" height="2" fill={PURPLE_DEEP} opacity="0.45" />
        {/* Middle step */}
        <rect x="36" y="222" width="248" height="12" fill="url(#pt-base-mid)" />
        <rect x="36" y="232" width="248" height="2" fill={PURPLE_SHADOW} opacity="0.55" />
        {/* Bottom step */}
        <rect x="28" y="234" width="264" height="14" fill="url(#pt-base-bot)" />
        {/* Bottom step front highlight */}
        <line
          x1="28"
          y1="234.5"
          x2="292"
          y2="234.5"
          stroke={LAVENDER_MID}
          strokeWidth="0.75"
          opacity="0.55"
        />

        {/* Tiny inscription mark (decorative) */}
        <rect
          x="148"
          y="240"
          width="24"
          height="2"
          fill={PAPER}
          opacity="0.6"
        />
        <rect
          x="148"
          y="240"
          width="24"
          height="2"
          fill={INK_SOFT}
          opacity="0.15"
        />
      </g>
    </svg>
  );
}

// Single-row monochrome wordmark strip. No SVG marks — clean wordmarks only,
// equal-tracked so the eye reads it as one continuous register line.
type Props = {
  partners?: string[];
  caption?: string;
  className?: string;
};

const DEFAULT_PARTNERS = [
  "Lloyd's Lab",
  "Munich Re America",
  "Aon",
  "Guy Carpenter",
  "VCIA",
  "Redbelly",
  "Vermont DFR",
  "ARX Veritas",
];

export default function LogoTrustStrip({
  partners = DEFAULT_PARTNERS,
  caption = "TRUSTED BY",
  className = "",
}: Props) {
  return (
    <div className={`w-full ${className}`.trim()}>
      <div
        className="mono"
        style={{
          fontSize: 11,
          letterSpacing: "0.18em",
          color: "var(--color-muted, #6B7384)",
          textAlign: "center",
          marginBottom: 24,
          fontWeight: 500,
        }}
      >
        {caption}
      </div>

      {/* Desktop: single row, equal spacing. Mobile: 2-col grid. */}
      <div className="hidden md:flex items-center justify-between gap-6">
        {partners.map((p) => (
          <span
            key={p}
            className="sans"
            style={{
              color: "var(--color-ink, #0B0F1E)",
              fontWeight: 500,
              fontSize: 13,
              letterSpacing: "-0.005em",
              whiteSpace: "nowrap",
            }}
          >
            {p}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4 md:hidden">
        {partners.map((p) => (
          <span
            key={p}
            className="sans"
            style={{
              color: "var(--color-ink, #0B0F1E)",
              fontWeight: 500,
              fontSize: 13,
              letterSpacing: "-0.005em",
              textAlign: "center",
            }}
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

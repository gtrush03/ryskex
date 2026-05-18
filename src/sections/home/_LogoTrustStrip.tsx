// LogoTrustStrip — 8 mono partner names on a single row.
// Wordmarks rendered as text, not images. All ink-colored on paper.
// Hairlines top/bottom; small TRUSTED BY caption on the left.

type Partner = {
  name: string;
  /** Optional 3-letter dot prefix character (e.g. crest icon). */
  glyph?: string;
};

type Props = {
  partners: Partner[];
  /** Caption — default "TRUSTED BY". */
  caption?: string;
  /** Render on ink ground. Default paper. */
  onInk?: boolean;
};

const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

export default function LogoTrustStrip({
  partners,
  caption = "TRUSTED BY",
  onInk = false,
}: Props) {
  const ink = onInk ? "#F4F1EA" : "#0B0F1E";
  const muted = onInk ? "rgba(244,241,234,0.55)" : "#6B7384";
  const rule = onInk ? "rgba(244,241,234,0.12)" : "#D4CCBC";

  return (
    <div
      style={{
        borderTop: `1px solid ${rule}`,
        borderBottom: `1px solid ${rule}`,
      }}
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10 py-9">
          {/* Caption */}
          <div
            className="shrink-0"
            style={{
              fontFamily: mono,
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: muted,
              whiteSpace: "nowrap",
            }}
          >
            {caption}
          </div>

          {/* Divider — vertical hairline on lg */}
          <div
            aria-hidden
            className="hidden lg:block"
            style={{ width: 1, height: 22, background: rule }}
          />

          {/* Partner names — even spacing */}
          <ul
            className="flex flex-wrap items-center justify-center lg:justify-between gap-x-7 gap-y-3 w-full"
            style={{ listStyle: "none", padding: 0, margin: 0 }}
          >
            {partners.map((p) => (
              <li
                key={p.name}
                style={{
                  fontFamily: mono,
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: ink,
                  opacity: 0.78,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                {p.glyph && (
                  <span aria-hidden style={{ color: muted }}>
                    {p.glyph}
                  </span>
                )}
                {p.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

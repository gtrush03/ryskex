// TestimonialCard — single named quote in a hairline-bordered card.
// Mono initials medallion (instead of photo — no stock photos per spec §6),
// 28px serif quote, attribution block with name, title, firm.

type Props = {
  quote: string;
  name: string;
  title: string;
  firm: string;
  /** 2-letter monogram. Falls back to name initials. */
  initials?: string;
  /** Mono ID line (e.g. "Lloyd's Lab · Innovation Cohort 11"). */
  badge?: string;
};

const sans = "'Geist Variable', Inter, system-ui, sans-serif";
const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

const COBALT = "#0B5199";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const PAPER = "#F4F1EA";

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function TestimonialCard({
  quote,
  name,
  title,
  firm,
  initials,
  badge,
}: Props) {
  const mono2 = initials ?? initialsOf(name);
  return (
    <figure
      style={{
        background: PAPER,
        border: `1px solid ${RULE}`,
        borderRadius: 8,
        padding: "48px 56px",
        maxWidth: 980,
        margin: "0 auto",
        fontFamily: sans,
      }}
    >
      {/* Mono badge above */}
      {badge && (
        <div
          style={{
            fontFamily: mono,
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
            marginBottom: 24,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            aria-hidden
            style={{
              width: 5,
              height: 5,
              borderRadius: 999,
              background: "#2E9A53",
            }}
          />
          {badge}
        </div>
      )}

      {/* Opening quote mark */}
      <div
        aria-hidden
        className="serif-display"
        style={{
          fontSize: 48,
          lineHeight: 1,
          color: COBALT,
          marginBottom: 4,
        }}
      >
        “
      </div>

      <blockquote
        className="serif-display"
        style={{
          fontSize: 28,
          lineHeight: 1.35,
          letterSpacing: "-0.018em",
          fontWeight: 400,
          color: INK,
          margin: 0,
          maxWidth: "44ch",
        }}
      >
        {quote}
      </blockquote>

      {/* Attribution block */}
      <figcaption
        style={{
          marginTop: 36,
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Monogram medallion */}
        <div
          aria-hidden
          style={{
            width: 52,
            height: 52,
            borderRadius: 999,
            border: `1px solid ${RULE}`,
            background:
              "linear-gradient(135deg, rgba(11, 81, 153,0.10), rgba(28, 106, 176,0.10))",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: mono,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: COBALT,
          }}
        >
          {mono2}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <div
            style={{
              fontFamily: sans,
              fontSize: 15,
              fontWeight: 600,
              color: INK,
              letterSpacing: "-0.005em",
            }}
          >
            {name}
          </div>
          <div
            style={{
              fontFamily: mono,
              fontSize: 12,
              letterSpacing: "0.04em",
              color: MUTED,
            }}
          >
            {title} · {firm}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

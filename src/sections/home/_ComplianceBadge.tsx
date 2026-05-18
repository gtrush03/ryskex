import type { ReactNode } from "react";

// ComplianceBadge — hairline pill mark with code + description.
// Used in the dark compliance band. Mono code (ticker register), short
// one-line description below. Optional SVG glyph inline at left.

type Props = {
  code: string;
  description: string;
  glyph?: ReactNode;
  /** Render against dark ink ground. Default true (this badge lives in §10). */
  onInk?: boolean;
};

const sans = "'Geist Variable', Inter, system-ui, sans-serif";
const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

export default function ComplianceBadge({
  code,
  description,
  glyph,
  onInk = true,
}: Props) {
  const text = onInk ? "#F4F1EA" : "#0B0F1E";
  const muted = onInk ? "rgba(244,241,234,0.62)" : "#6B7384";
  const rule = onInk ? "rgba(244,241,234,0.16)" : "#D4CCBC";
  return (
    <div className="flex flex-col">
      {/* Pill — hairline */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 14px",
          border: `1px solid ${rule}`,
          borderRadius: 999,
          alignSelf: "flex-start",
          backdropFilter: "blur(6px)",
          background: onInk ? "rgba(244,241,234,0.04)" : "transparent",
        }}
      >
        {glyph && (
          <span aria-hidden style={{ display: "inline-flex", color: text }}>
            {glyph}
          </span>
        )}
        <span
          style={{
            fontFamily: mono,
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: text,
          }}
        >
          {code}
        </span>
      </div>

      {/* Description */}
      <p
        style={{
          marginTop: 16,
          fontFamily: sans,
          fontSize: 14,
          lineHeight: 1.55,
          color: muted,
          maxWidth: "28ch",
        }}
      >
        {description}
      </p>
    </div>
  );
}

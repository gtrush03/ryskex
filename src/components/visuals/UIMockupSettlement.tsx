// UIMockupSettlement — HTML/CSS dashboard tile (NOT SVG).
// FIG. 03 — Settled Deal Record. Institutional terminal aesthetic with
// chrome bar, title strip, six hairline-separated sections, and footer rail.

type Props = {
  className?: string;
};

const COBALT = "#0B5199";
const SAGE = "#1FA971";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const PAPER = "#F4F1EA";

const sans =
  "'Satoshi Variable', Satoshi, Inter, system-ui, -apple-system, sans-serif";
const mono =
  "'Satoshi Variable', Satoshi, ui-monospace, SFMono-Regular, Menlo, monospace";

type Section = {
  label: string;
  value: string;
  detail?: string;
  /** Optional inline trailing meta on the same row as the label (right-aligned) */
  labelMeta?: string;
  emphasis?: "default" | "value" | "settlement";
  valueColor?: string;
};

const SECTIONS: Section[] = [
  {
    label: "PERIL",
    value: "Cat-4 Hurricane",
    detail: "Florida · 25.7N 80.2W",
  },
  {
    label: "TRIGGER",
    value: "USGS landfall confirm.",
    detail: "Parametric · windspeed ≥ 130mph",
  },
  {
    label: "ORACLE SET",
    value: "3 / 3 attested",
    detail: "Chainlink · Pyth · UMA",
    valueColor: SAGE,
  },
  {
    label: "VALUE",
    value: "$24.6m",
    detail: "Full notional · USDC",
    emphasis: "value",
    valueColor: COBALT,
  },
  {
    label: "SETTLEMENT",
    labelMeta: "43h 12m",
    value: "Cleared on event T+0",
    detail: "Redbelly L1 · finalized",
    emphasis: "settlement",
  },
  {
    label: "BLOCK",
    value: "#4,182,309",
    detail: "on-chain · public",
  },
];

function LabelText({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: mono,
        fontSize: 10,
        fontWeight: 500,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: MUTED,
        fontFeatureSettings: "'tnum' 1, 'ss01' 1",
      }}
    >
      {children}
    </div>
  );
}

export default function UIMockupSettlement({ className }: Props) {
  return (
    <div
      className={className}
      style={{
        width: "100%",
        maxWidth: 560,
        background: PAPER,
        border: `1px solid ${RULE}`,
        borderRadius: 10,
        overflow: "hidden",
        fontFamily: sans,
        color: INK,
        boxSizing: "border-box",
        boxShadow: "0 8px 24px rgba(11,15,30,0.06)",
      }}
    >
      {/* Scoped responsive rules — tighten padding and let value/detail
          rows wrap on narrow phones so nothing overflows 375px. */}
      <style>{`
        .rx-um-pad { padding-left: 14px; padding-right: 14px; }
        .rx-um-row { flex-wrap: wrap; row-gap: 2px; }
        .rx-um-detail { text-align: left; }
        @media (min-width: 480px) {
          .rx-um-pad { padding-left: 20px; padding-right: 20px; }
          .rx-um-row { flex-wrap: nowrap; }
          .rx-um-detail { text-align: right; }
        }
      `}</style>

      {/* ---- Chrome bar ---- */}
      <div
        className="flex items-center gap-3"
        style={{
          padding: "10px 14px",
          borderBottom: `1px solid ${RULE}`,
        }}
      >
        <div className="flex" style={{ gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              aria-hidden
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                background: "rgba(107,115,132,0.28)",
              }}
            />
          ))}
        </div>

        <div
          className="flex-1 flex items-center justify-center"
          style={{
            gap: 8,
            padding: "5px 14px",
            border: `1px solid ${RULE}`,
            borderRadius: 999,
            background: "rgba(11, 81, 153,0.04)",
            fontFamily: mono,
            fontSize: 11,
            letterSpacing: "0.02em",
            color: INK,
          }}
        >
          <span
            aria-hidden
            style={{
              width: 5,
              height: 5,
              borderRadius: 999,
              background: COBALT,
              display: "inline-block",
            }}
          />
          <span style={{ color: INK, opacity: 0.85 }}>
            ryskex.ai/cells/
          </span>
          <span style={{ color: COBALT, fontWeight: 600 }}>0x82a…3f1</span>
        </div>

        <div style={{ width: 36 }} aria-hidden />
      </div>

      {/* ---- Title strip ---- */}
      <div
        className="flex items-center justify-between"
        style={{
          padding: "11px 18px",
          borderBottom: `1px solid ${RULE}`,
        }}
      >
        <div
          style={{
            fontFamily: mono,
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: INK,
          }}
        >
          FIG. 03 — Settled Deal Record
        </div>
        <div
          className="flex items-center"
          style={{
            gap: 6,
            fontFamily: mono,
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: SAGE,
          }}
        >
          <span
            aria-hidden
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: SAGE,
              display: "inline-block",
            }}
          />
          Settled · Apr 2026
        </div>
      </div>

      {/* ---- Cell ID header ---- */}
      <div
        className="rx-um-pad"
        style={{
          paddingTop: 16,
          paddingBottom: 14,
          borderBottom: `1px solid ${RULE}`,
        }}
      >
        <div className="flex items-center" style={{ gap: 8, marginBottom: 6 }}>
          <LabelText>Cell ID</LabelText>
          <span
            aria-hidden
            style={{
              fontFamily: mono,
              fontSize: 10,
              color: MUTED,
              opacity: 0.7,
            }}
          >
            ↓
          </span>
        </div>
        <div
          style={{
            fontFamily: sans,
            fontSize: 19,
            fontWeight: 500,
            letterSpacing: "-0.005em",
            color: INK,
            lineHeight: 1.2,
          }}
        >
          RX-NAT-FL-24
        </div>
        <div
          style={{
            marginTop: 4,
            fontFamily: mono,
            fontSize: 11.5,
            color: MUTED,
            letterSpacing: "0.02em",
            fontFeatureSettings: "'tnum' 1",
          }}
        >
          2026-04-21 · 14:08 UTC
        </div>
      </div>

      {/* ---- Body sections ---- */}
      <div>
        {SECTIONS.map((s, i) => {
          const isValue = s.emphasis === "value";
          const isSettlement = s.emphasis === "settlement";
          const isLast = i === SECTIONS.length - 1;
          return (
            <div
              key={s.label}
              className="rx-um-pad"
              style={{
                paddingTop: 13,
                paddingBottom: 13,
                borderBottom: isLast ? "none" : `1px solid ${RULE}`,
              }}
            >
              {/* Label row (with optional right-aligned meta for SETTLEMENT) */}
              <div
                className="flex items-center justify-between"
                style={{ marginBottom: 5 }}
              >
                <LabelText>{s.label}</LabelText>
                {s.labelMeta && (
                  <div
                    style={{
                      fontFamily: sans,
                      fontSize: 18,
                      fontWeight: 500,
                      letterSpacing: "-0.005em",
                      color: INK,
                      fontFeatureSettings: "'tnum' 1, 'lnum' 1",
                    }}
                  >
                    {s.labelMeta}
                  </div>
                )}
              </div>

              {/* Value + detail row — wraps on narrow phones */}
              <div
                className="rx-um-row flex items-baseline justify-between"
                style={{ gap: 16 }}
              >
                <div
                  style={{
                    fontFamily: sans,
                    fontSize: isValue ? 28 : 19,
                    fontWeight: 500,
                    letterSpacing: isValue ? "-0.02em" : "-0.005em",
                    color: s.valueColor ?? INK,
                    lineHeight: 1.15,
                    fontFeatureSettings: isValue
                      ? "'tnum' 1, 'lnum' 1, 'ss01' 1"
                      : "'tnum' 1",
                    minWidth: 0,
                  }}
                >
                  {s.value}
                </div>
                {s.detail && (
                  <div
                    className="rx-um-detail"
                    style={{
                      fontFamily: sans,
                      fontSize: 12.5,
                      fontWeight: 400,
                      color: MUTED,
                      letterSpacing: "0.005em",
                      lineHeight: 1.35,
                      paddingTop: isValue ? 10 : 4,
                      fontFeatureSettings: "'tnum' 1",
                      minWidth: 0,
                    }}
                  >
                    {s.detail}
                  </div>
                )}
              </div>

              {/* Inline secondary line for SETTLEMENT (the 'Cleared on event T+0' value sits above) */}
              {isSettlement && (
                <div
                  aria-hidden
                  style={{ height: 0 }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* ---- Footer rail ---- */}
      <div
        className="flex items-center justify-between"
        style={{
          padding: "11px 18px",
          borderTop: `1px solid ${RULE}`,
          background: "rgba(11,15,30,0.015)",
          fontFamily: mono,
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: MUTED,
        }}
      >
        <span style={{ color: INK, opacity: 0.78 }}>
          TX · <span style={{ color: INK }}>0X402E_A89C</span>
        </span>
        <span
          className="inline-flex items-center"
          style={{ gap: 6, color: COBALT }}
        >
          <span
            aria-hidden
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: COBALT,
              display: "inline-block",
            }}
          />
          Redbelly L1 · 12s block
        </span>
      </div>
    </div>
  );
}

// DiagramFourLayers — RYSKEX 4-layer architecture, COMPACT spec-sheet card.
// Fits in a 480×420 container max. Tighter typography, denser cards.
// Header strip · 4 short layer cards · cobalt ↓ flow arrows · footer strip.

type Props = {
  className?: string;
  /** Reserved for future scale variants. */
  compact?: boolean;
};

type Layer = {
  index: string;
  title: string;
  caption: string;
};

const COBALT = "#0B5199";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const PAPER = "#F4F1EA";

const LAYERS: Layer[] = [
  {
    index: "01",
    title: "Risk Structuring",
    caption: "PARAMETRIC CELLS · ISDA",
  },
  {
    index: "02",
    title: "Data & Triggers",
    caption: "ORACLE SET · 3-OF-N",
  },
  {
    index: "03",
    title: "Risk Transfer",
    caption: "CEDENT ↔ CAPITAL",
  },
  {
    index: "04",
    title: "Capital Layer",
    caption: "REDBELLY L1 · INSTL.",
  },
];

export default function DiagramFourLayers({ className }: Props) {
  return (
    <div
      className={className}
      role="img"
      aria-label="RYSKEX four-layer architecture: Risk Structuring, Data and Triggers, Risk Transfer, Capital Layer."
      style={{
        fontFamily: '"Satoshi", system-ui, sans-serif',
        background: PAPER,
        color: INK,
        border: `1px solid ${RULE}`,
        borderRadius: 8,
        overflow: "hidden",
        width: "100%",
        maxWidth: 480,
        boxSizing: "border-box",
      }}
    >
      {/* ── Header strip ────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 14px",
          borderBottom: `1px solid ${RULE}`,
          gap: 12,
        }}
      >
        <span
          className="mono"
          style={{
            fontSize: 9,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          FIG.&nbsp;01 — ARCHITECTURE
        </span>
        <span
          className="mono"
          style={{
            fontSize: 9,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          4&nbsp;LAYERS
        </span>
      </div>

      {/* ── Body: 4 compact layer cards ────────────────────────── */}
      <div
        style={{
          padding: "14px 14px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {LAYERS.map((layer, i) => {
          const isLast = i === LAYERS.length - 1;
          return (
            <div key={layer.index}>
              {/* Layer card — ~60px tall, dense */}
              <div
                style={{
                  position: "relative",
                  border: `1px solid ${RULE}`,
                  borderRadius: 6,
                  background: PAPER,
                  padding: "10px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  minHeight: 60,
                  boxSizing: "border-box",
                }}
              >
                {/* Left rail — layer eyebrow + status dot */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: 4,
                    minWidth: 64,
                  }}
                >
                  <span
                    className="mono"
                    style={{
                      fontSize: 9,
                      fontWeight: 500,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: COBALT,
                      lineHeight: 1,
                    }}
                  >
                    LAYER&nbsp;{layer.index}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: COBALT,
                      display: "inline-block",
                    }}
                  />
                </div>

                {/* Divider */}
                <div
                  aria-hidden
                  style={{
                    width: 1,
                    height: 32,
                    background: RULE,
                  }}
                />

                {/* Headline + tag */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      fontFamily: '"Satoshi", system-ui, sans-serif',
                      fontWeight: 500,
                      fontSize: 14,
                      lineHeight: 1.15,
                      letterSpacing: "-0.005em",
                      color: INK,
                    }}
                  >
                    {layer.title}
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: 9,
                      fontWeight: 500,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: MUTED,
                      lineHeight: 1.2,
                    }}
                  >
                    {layer.caption}
                  </div>
                </div>
              </div>

              {/* Flow arrow */}
              {!isLast && (
                <div
                  aria-hidden="true"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: 16,
                  }}
                >
                  <svg
                    width="10"
                    height="14"
                    viewBox="0 0 10 14"
                    fill="none"
                    style={{ display: "block" }}
                  >
                    <line
                      x1="5"
                      y1="0"
                      x2="5"
                      y2="10"
                      stroke={COBALT}
                      strokeWidth="1"
                    />
                    <path
                      d="M1.5 9 L5 13 L8.5 9"
                      stroke={COBALT}
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Footer strip ────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 14px",
          borderTop: `1px solid ${RULE}`,
          gap: 12,
        }}
      >
        <span
          className="mono"
          style={{
            fontSize: 9,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ color: COBALT, fontWeight: 600 }}>↓</span>
          FLOW · TOP-DOWN
        </span>
        <span
          className="mono"
          style={{
            fontSize: 9,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: COBALT,
              display: "inline-block",
            }}
          />
          SYSTEM
        </span>
      </div>
    </div>
  );
}

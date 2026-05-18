// DiagramSettlementFlow — informational HTML/CSS diagram in the same register as
// DiagramFourLayers (FIG. 02). A header strip ("FIG. 02 — SETTLEMENT FLOW · 5 NODES"),
// a horizontal row of 5 numbered nodes connected by cobalt arrows, four lines of
// left-aligned metadata under each node, and a footer strip with flow direction
// and a live indicator. All type is Satoshi. Hairline borders, no shadows.
//
// Mobile (<1024px): the 5 nodes stack vertically as a numbered list with a
// cobalt ↓ connector between rows — zero horizontal overflow at 375px.
// Desktop (≥1024px): the original 5-column left-to-right row.

type Props = {
  className?: string;
};

const COBALT = "#0B5199";
const SAGE = "#1FA971";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const PAPER = "#F4F1EA";

type Node = {
  index: string;
  name: string;
  tstamp: string;
  sub: string;
  detail: string;
};

const NODES: Node[] = [
  { index: "01", name: "CEDENT",     tstamp: "T-0",   sub: "captive",     detail: "programme"     },
  { index: "02", name: "CELL",       tstamp: "T+0",   sub: "Vermont",     detail: "sponsored"     },
  { index: "03", name: "ORACLE",     tstamp: "T+19h", sub: "3 of 3",      detail: "attested"      },
  { index: "04", name: "SETTLEMENT", tstamp: "T+43h", sub: "Redbelly L1", detail: "block 4,182k"  },
  { index: "05", name: "CAPITAL",    tstamp: "T+48h", sub: "144A QIB",    detail: "distribution"  },
];

export default function DiagramSettlementFlow({ className }: Props) {
  return (
    <div
      className={className}
      role="img"
      aria-label="Settlement flow: cedent at T-0, cell at T+0, oracle attested at T+19h, settlement on Redbelly L1 at T+43h, capital distribution at T+48h."
      style={{
        background: PAPER,
        border: `1px solid ${RULE}`,
        borderRadius: 8,
        fontFamily: '"Satoshi", system-ui, sans-serif',
        color: INK,
        overflow: "hidden",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Scoped responsive rules */}
      <style>{`
        .rx-sf-body { display: grid; grid-template-columns: 1fr; row-gap: 0; padding: 8px 14px 14px; }
        .rx-sf-node { display: flex; flex-direction: row; gap: 14px; min-width: 0; }
        .rx-sf-noderow { display: flex; flex-direction: column; align-items: center; }
        .rx-sf-arrow-h { display: none; }
        .rx-sf-arrow-v { display: flex; }
        .rx-sf-meta { padding: 4px 0 16px; }
        @media (min-width: 1024px) {
          .rx-sf-body { grid-template-columns: repeat(5, minmax(0, 1fr)); column-gap: 16px; row-gap: 0; padding: 32px 20px 28px; }
          .rx-sf-node { flex-direction: column; gap: 0; }
          .rx-sf-noderow { flex-direction: row; align-items: center; margin-bottom: 16px; }
          .rx-sf-arrow-h { display: flex; }
          .rx-sf-arrow-v { display: none; }
          .rx-sf-meta { padding: 0; }
        }
      `}</style>

      {/* HEADER STRIP */}
      <div
        className="flex items-center justify-between"
        style={{
          padding: "14px 16px",
          borderBottom: `1px solid ${RULE}`,
          gap: 12,
        }}
      >
        <span
          style={{
            fontFamily: '"Satoshi", system-ui, sans-serif',
            fontWeight: 500,
            fontSize: 10.5,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          FIG. 02 — SETTLEMENT FLOW
        </span>
        <span
          style={{
            fontFamily: '"Satoshi", system-ui, sans-serif',
            fontWeight: 500,
            fontSize: 10.5,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: INK,
            whiteSpace: "nowrap",
          }}
        >
          5 NODES
        </span>
      </div>

      {/* BODY — 5 NODES (vertical on mobile, 5-col row on desktop) */}
      <div className="rx-sf-body">
        {NODES.map((node, i) => {
          const isFirst = i === 0;
          const isLast = i === NODES.length - 1;
          const isNotLast = !isLast;

          // Node square fill colors
          const squareBg = isFirst ? COBALT : isLast ? SAGE : PAPER;
          const squareNumColor = isFirst || isLast ? PAPER : INK;
          const squareBorder = isFirst ? COBALT : isLast ? SAGE : RULE;

          return (
            <div key={node.index} className="rx-sf-node">
              {/* NODE ROW — numbered square + arrow to next */}
              <div className="rx-sf-noderow">
                {/* Numbered square */}
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 4,
                    background: squareBg,
                    border: `1px solid ${squareBorder}`,
                    fontFamily: '"Satoshi", ui-monospace, monospace',
                    fontFeatureSettings: '"tnum" 1',
                    fontWeight: 500,
                    fontSize: 13,
                    letterSpacing: "0.06em",
                    color: squareNumColor,
                  }}
                >
                  {node.index}
                </div>

                {/* Vertical connector — mobile only */}
                {isNotLast && (
                  <div
                    aria-hidden
                    className="rx-sf-arrow-v"
                    style={{
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 3,
                      paddingTop: 4,
                      paddingBottom: 4,
                    }}
                  >
                    <div
                      style={{
                        width: 1,
                        flex: 1,
                        minHeight: 14,
                        background: COBALT,
                        opacity: 0.85,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: '"Satoshi", system-ui, sans-serif',
                        fontWeight: 500,
                        fontSize: 13,
                        lineHeight: 1,
                        color: COBALT,
                      }}
                    >
                      ↓
                    </span>
                  </div>
                )}

                {/* Horizontal connector — desktop only */}
                {isNotLast && (
                  <div
                    aria-hidden
                    className="rx-sf-arrow-h items-center"
                    style={{
                      flex: 1,
                      marginLeft: 10,
                      marginRight: -8,
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        height: 1,
                        background: COBALT,
                        opacity: 0.85,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: '"Satoshi", system-ui, sans-serif',
                        fontWeight: 500,
                        fontSize: 14,
                        lineHeight: 1,
                        color: COBALT,
                        transform: "translateY(-1px)",
                      }}
                    >
                      →
                    </span>
                  </div>
                )}
              </div>

              {/* METADATA COLUMN — 4 lines, left-aligned */}
              <div className="rx-sf-meta flex flex-col" style={{ gap: 4, minWidth: 0, flex: 1 }}>
                {/* Line 1 — NAME, mono uppercase tracked, ink, 11px */}
                <div
                  style={{
                    fontFamily: '"Satoshi", ui-monospace, monospace',
                    fontFeatureSettings: '"tnum" 1',
                    fontWeight: 600,
                    fontSize: 11,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: INK,
                    lineHeight: 1.2,
                  }}
                >
                  {node.name}
                </div>

                {/* Line 2 — T-stamp, Satoshi 500, cobalt, 12px tabular */}
                <div
                  style={{
                    fontFamily: '"Satoshi", system-ui, sans-serif',
                    fontFeatureSettings: '"tnum" 1',
                    fontVariantNumeric: "tabular-nums",
                    fontWeight: 500,
                    fontSize: 12,
                    letterSpacing: "0.02em",
                    color: COBALT,
                    lineHeight: 1.35,
                  }}
                >
                  {node.tstamp}
                </div>

                {/* Line 3 — Sub-label, Satoshi 400, muted, 12px */}
                <div
                  style={{
                    fontFamily: '"Satoshi", system-ui, sans-serif',
                    fontWeight: 400,
                    fontSize: 12,
                    color: MUTED,
                    lineHeight: 1.35,
                  }}
                >
                  {node.sub}
                </div>

                {/* Line 4 — Detail, Satoshi 400, muted, 12px */}
                <div
                  style={{
                    fontFamily: '"Satoshi", system-ui, sans-serif',
                    fontWeight: 400,
                    fontSize: 12,
                    color: MUTED,
                    lineHeight: 1.35,
                  }}
                >
                  {node.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FOOTER STRIP */}
      <div
        className="flex items-center justify-between"
        style={{
          padding: "12px 16px",
          borderTop: `1px solid ${RULE}`,
          gap: 12,
        }}
      >
        <span
          style={{
            fontFamily: '"Satoshi", system-ui, sans-serif',
            fontWeight: 500,
            fontSize: 10.5,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          <span style={{ color: COBALT, marginRight: 6 }}>→</span>
          FLOW
        </span>
        <span
          className="flex items-center"
          style={{
            fontFamily: '"Satoshi", system-ui, sans-serif',
            fontWeight: 500,
            fontSize: 10.5,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: INK,
            gap: 8,
            whiteSpace: "nowrap",
          }}
        >
          <span
            aria-hidden
            style={{
              display: "inline-block",
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: SAGE,
            }}
          />
          LIVE · ARX VERITAS
        </span>
      </div>
    </div>
  );
}

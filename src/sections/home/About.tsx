import { useEffect, useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Section — About RYSKEX
// Desktop (≥1024px):
//   LEFT  (4/12): eyebrow dot + caption, h2 (serif-display 500, 44px)
//   RIGHT (8/12): paragraph + 4-stat grid (mono caption + 32-40px value +
//                 small descriptor), hairline dividers between cells.
// Mobile  (<1024px): single column, stat grid → 2×2.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const COBALT = "#0B5199";

type Stat = {
  caption: string;
  value: string;
  descriptor: string;
};

const STATS: Stat[] = [
  {
    caption: "LIVE",
    value: "14",
    descriptor: "Cells in market",
  },
  {
    caption: "LAST",
    value: "$24.6m",
    descriptor: "Settlement cleared",
  },
  {
    caption: "SLA",
    value: "48h",
    descriptor: "Trigger to payout",
  },
  {
    caption: "POOL",
    value: "350×",
    descriptor: "Ratio vs. traditional",
  },
];

// Small local media-query hook — no shared file edits.
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true,
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isDesktop;
}

export default function About() {
  const isDesktop = useIsDesktop();

  return (
    <section
      data-section="home-about"
      aria-label="About RYSKEX"
      style={{
        background: "transparent",
        padding: isDesktop ? "24px" : "20px",
      }}
    >
      <div
        style={{
          background: "var(--color-mist)",
          borderRadius: 28,
          padding: isDesktop ? "80px 56px" : "44px 24px",
          maxWidth: "100%",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isDesktop ? "repeat(12, minmax(0, 1fr))" : "1fr",
          columnGap: 32,
          rowGap: isDesktop ? 40 : 36,
          alignItems: "start",
        }}
      >
        {/* LEFT — eyebrow + h2 */}
        <div
          style={{
            gridColumn: isDesktop ? "span 4 / span 4" : "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "var(--font-mono, var(--font-sans))",
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: INK,
              opacity: 0.7,
              marginBottom: isDesktop ? 28 : 20,
            }}
          >
            <span
              aria-hidden
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                background: COBALT,
                boxShadow: `0 0 10px ${COBALT}`,
                flexShrink: 0,
              }}
            />
            About
          </div>

          <h2
            className="serif-display"
            style={{
              fontSize: isDesktop ? "clamp(34px, 3.4vw, 44px)" : "clamp(30px, 8vw, 36px)",
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: INK,
              margin: 0,
              maxWidth: "14ch",
            }}
          >
            About RYSKEX
          </h2>
        </div>

        {/* RIGHT — paragraph + stat grid */}
        <div
          style={{
            gridColumn: isDesktop ? "span 8 / span 8" : "auto",
            display: "flex",
            flexDirection: "column",
            gap: isDesktop ? 48 : 36,
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: isDesktop ? 18 : 16,
              lineHeight: 1.55,
              fontWeight: 400,
              color: INK,
              opacity: 0.82,
              letterSpacing: "-0.005em",
              margin: 0,
              maxWidth: "60ch",
            }}
          >
            RYSKEX is the Digital Risk Exchange — the structuring and
            execution layer between captive structures, the insurance and
            reinsurance markets, and 144A capital. Cells close in days, not
            months, and settle within 48 hours of trigger.
          </p>

          {/* Stat grid — 4-up on desktop, 2×2 on mobile */}
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gridTemplateColumns: isDesktop
                ? "repeat(4, minmax(0, 1fr))"
                : "repeat(2, minmax(0, 1fr))",
              borderTop: `1px solid ${RULE}`,
              borderBottom: `1px solid ${RULE}`,
            }}
          >
            {STATS.map((s, i) => {
              const cols = isDesktop ? 4 : 2;
              const isFirstInRow = i % cols === 0;
              const isFirstRow = i < cols;
              return (
                <li
                  key={s.caption}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    padding: isDesktop ? "24px 20px" : "20px 16px",
                    borderLeft: isFirstInRow ? "none" : `1px solid ${RULE}`,
                    borderTop: !isDesktop && !isFirstRow ? `1px solid ${RULE}` : "none",
                  }}
                >
                  {/* Mono caption above */}
                  <div
                    style={{
                      fontFamily: "var(--font-mono, var(--font-sans))",
                      fontSize: 11,
                      fontWeight: 500,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: MUTED,
                    }}
                  >
                    {s.caption}
                  </div>

                  {/* Value — cobalt */}
                  <div
                    className="serif-display"
                    style={{
                      fontSize: isDesktop ? "clamp(32px, 2.8vw, 40px)" : "clamp(26px, 7vw, 32px)",
                      fontWeight: 500,
                      lineHeight: 1.0,
                      letterSpacing: "-0.025em",
                      color: COBALT,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {s.value}
                  </div>

                  {/* Descriptor */}
                  <div
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 13,
                      lineHeight: 1.4,
                      color: INK,
                      opacity: 0.7,
                      letterSpacing: "-0.003em",
                    }}
                  >
                    {s.descriptor}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

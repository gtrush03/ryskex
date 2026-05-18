import { Link } from "react-router-dom";

// ─────────────────────────────────────────────────────────────────────────────
// Section — What is RYSKEX?
// 2-col split on paper bg, 96px top/bottom.
//   LEFT  (6/12)  h1 + black pill CTA
//   RIGHT (5/12, offset 1)  4-line dek
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const ON_INK = "#F4F1EA";

export default function WhatIs() {
  return (
    <section
      style={{
        background: "var(--color-paper)",
        padding: "96px 32px",
      }}
    >
      <div
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          columnGap: 32,
          rowGap: 40,
          alignItems: "start",
        }}
      >
        {/* LEFT — h1 + pill */}
        <div
          style={{
            gridColumn: "span 6 / span 6",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <h2
            className="serif-display"
            style={{
              fontSize: "clamp(36px, 4vw, 48px)",
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: INK,
              margin: 0,
            }}
          >
            What is RYSKEX?
          </h2>

          <Link
            to="/platform"
            className="sans inline-flex items-center gap-2 font-medium rounded-full"
            style={{
              marginTop: 32,
              background: INK,
              color: ON_INK,
              padding: "13px 22px",
              fontSize: 14,
              letterSpacing: "-0.005em",
              transition: "background 200ms ease-out",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#050814";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = INK;
            }}
          >
            Explore now
            <span aria-hidden style={{ opacity: 0.85 }}>→</span>
          </Link>
        </div>

        {/* RIGHT — dek, offset by 1 col */}
        <div
          style={{
            gridColumn: "8 / span 5",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 18,
              lineHeight: 1.55,
              fontWeight: 400,
              color: INK,
              opacity: 0.82,
              letterSpacing: "-0.005em",
              margin: 0,
              maxWidth: "44ch",
            }}
          >
            RYSKEX is the structuring and execution layer for parametric risk
            transfer. It connects captive structures, insurance and
            reinsurance markets, and institutional capital — settled on-chain
            in 48 hours, not adjusted for nine months.
          </p>
        </div>
      </div>
    </section>
  );
}

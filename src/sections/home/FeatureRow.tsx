import { Link } from "react-router-dom";
import { IMG } from "@/lib/assets";

// ─────────────────────────────────────────────────────────────────────────────
// Section — Feature Row (3-card value row)
// 3-up grid; ~24px radius, ~32px padding, equal min-height 280px.
//   Card 1 (light)  → cream bg, ink type, small boardroom thumb top-right
//   Card 2 (dark)   → deep purple, paper type
//   Card 3 (dark)   → deep purple, paper type
//
// Home-level framing only: what RYSKEX delivers to a cedent or allocator.
// The mechanics behind each line — cells, triggers, settlement rail — are
// detailed on the Platform page, which this section links through to.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const PAPER = "#F4F1EA";

type Card = {
  variant: "light" | "dark";
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
};

const CARDS: Card[] = [
  {
    variant: "light",
    title: "Cover bound in days.",
    body:
      "A parametric cell is placed against a defined trigger in days, not the months a traditional reinsurance placement and adjustment cycle requires.",
    image: IMG.editorial.boardroom,
    imageAlt: "Institutional structuring",
  },
  {
    variant: "dark",
    title: "Payout on trigger, not on adjustment.",
    body:
      "Settlement follows a measurable trigger. When the parameter is met, the cell pays — no loss adjuster, no dispute cycle, no delay.",
  },
  {
    variant: "dark",
    title: "Institutional-grade distribution.",
    body:
      "Cells are structured for 144A distribution to reinsurance balance sheets, ILS funds, and institutional capital through a single rail.",
  },
];

export default function FeatureRow() {
  return (
    <section
      className="feature-row"
      style={{
        background: "var(--color-paper)",
      }}
    >
      <style>{`
        .feature-row { padding: 0 20px 64px; }
        .feature-row-grid { grid-template-columns: minmax(0, 1fr); }
        @media (min-width: 1024px) {
          .feature-row { padding: 0 32px 96px; }
          .feature-row-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
      `}</style>
      <div
        style={{
          maxWidth: 1320,
          margin: "0 auto",
        }}
      >
        <div
          className="feature-row-grid"
          style={{
            display: "grid",
            gap: 24,
          }}
        >
        {CARDS.map((card, i) => {
          const isDark = card.variant === "dark";
          const bg = isDark
            ? "var(--color-card-dark)"
            : "var(--color-card-light)";
          const titleColor = isDark ? PAPER : INK;
          const bodyColor = isDark ? PAPER : INK;
          const bodyOpacity = isDark ? 0.8 : 0.72;

          return (
            <article
              key={i}
              style={{
                position: "relative",
                background: bg,
                borderRadius: 24,
                padding: 32,
                minHeight: 280,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
              }}
            >
              {/* Top: title + optional thumb */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <h3
                  className="serif-display"
                  style={{
                    fontSize: 22,
                    fontWeight: 500,
                    lineHeight: 1.18,
                    letterSpacing: "-0.015em",
                    color: titleColor,
                    margin: 0,
                    maxWidth: card.image ? "16ch" : "22ch",
                  }}
                >
                  {card.title}
                </h3>

                {card.image && (
                  <div
                    style={{
                      flexShrink: 0,
                      width: 120,
                      height: 120,
                      borderRadius: 16,
                      overflow: "hidden",
                      background: "var(--color-mist)",
                      boxShadow:
                        "0 12px 24px -10px rgba(11,15,30,0.25), 0 0 0 1px rgba(11,15,30,0.04)",
                    }}
                  >
                    <img
                      src={card.image}
                      alt={card.imageAlt ?? ""}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Body */}
              <p
                style={{
                  marginTop: 24,
                  marginBottom: 0,
                  fontFamily: "var(--font-sans)",
                  fontSize: 14,
                  lineHeight: 1.55,
                  fontWeight: 400,
                  color: bodyColor,
                  opacity: bodyOpacity,
                  letterSpacing: "-0.003em",
                  maxWidth: "40ch",
                }}
              >
                {card.body}
              </p>
            </article>
          );
        })}
        </div>

        {/* Handoff to the Platform deep-dive */}
        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span
            aria-hidden
            style={{ height: 1, width: 32, background: "#D4CCBC" }}
          />
          <Link
            to="/platform"
            className="group"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "var(--font-sans)",
              fontSize: 14,
              fontWeight: 500,
              color: INK,
              textDecoration: "none",
            }}
          >
            <span
              style={{
                textDecoration: "underline",
                textDecorationThickness: 1,
                textUnderlineOffset: 6,
              }}
            >
              See how the platform works
            </span>
            <span
              aria-hidden
              className="transition-transform duration-150 group-hover:translate-x-1"
              style={{ display: "inline-block", opacity: 0.75 }}
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

import { IMG } from "@/lib/assets";

// ─────────────────────────────────────────────────────────────────────────────
// Section — How we work
// Adapted from the Russian "Как мы работаем" reference. Layout:
//   LEFT  (5/12): eyebrow dot + h2 + dek + 6 numbered cobalt-bullet items
//   RIGHT (7/12): large building photo (Canary Wharf), 4:3, ~20px radius
//                 with a FLOATING lavender pill card overlay (top-right inset),
//                 2-line content: small-caps mono dot tag + Satoshi 500
//                 CTA-style line with arrow glyph.
// Section padding: 112px top/bottom. Paper bg.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const MUTED = "#6B7384";
const COBALT = "#0B5199";
const LAVENDER = "#6E9CC8";

const STEPS: string[] = [
  "Scope the exposure with your captive manager.",
  "Design the parametric trigger against measurable feeds.",
  "Size collateral and structure a Vermont sponsored cell.",
  "Distribute to 144A buyers, ILS funds, and re/insurers.",
  "Listen for the trigger via 3-of-N oracle attestation.",
  "Settle the cell on Redbelly L1 in 48 hours, finalized.",
];

export default function HowWeWork() {
  return (
    <section
      data-section="home-how-we-work"
      aria-label="How RYSKEX works"
      style={{
        background: "transparent",
        padding: "0 24px 24px 24px",
      }}
    >
      <div
        style={{
          background: "var(--color-mist)",
          borderRadius: 28,
          padding: "96px 56px",
          maxWidth: "100%",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          columnGap: 40,
          rowGap: 56,
          alignItems: "start",
        }}
      >
        {/* LEFT — eyebrow, h2, dek, bullets */}
        <div
          style={{
            gridColumn: "span 5 / span 5",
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
              marginBottom: 28,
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
              }}
            />
            Method
          </div>

          <h2
            className="serif-display"
            style={{
              fontSize: "clamp(34px, 3.4vw, 44px)",
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: INK,
              margin: 0,
              maxWidth: "16ch",
            }}
          >
            How it works
          </h2>

          <p
            style={{
              marginTop: 24,
              fontFamily: "var(--font-sans)",
              fontSize: 17,
              lineHeight: 1.55,
              fontWeight: 400,
              color: INK,
              opacity: 0.78,
              letterSpacing: "-0.005em",
              maxWidth: "38ch",
            }}
          >
            Six steps from peril to settled capital, on a single rail. Your
            captive manager keeps the relationship; the exchange handles
            structuring, distribution, and settlement.
          </p>

          {/* Bullets */}
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "40px 0 0 0",
              display: "flex",
              flexDirection: "column",
              gap: 18,
              width: "100%",
            }}
          >
            {STEPS.map((step) => (
              <li
                key={step}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 14,
                  fontFamily: "var(--font-sans)",
                  fontSize: 16,
                  lineHeight: 1.5,
                  color: INK,
                  letterSpacing: "-0.005em",
                }}
              >
                <span
                  aria-hidden
                  style={{
                    flex: "none",
                    width: 7,
                    height: 7,
                    borderRadius: 999,
                    background: COBALT,
                    boxShadow: `0 0 8px ${COBALT}`,
                    marginTop: 9,
                  }}
                />
                <span style={{ maxWidth: "44ch" }}>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT — photo with floating pill card */}
        <div
          style={{
            gridColumn: "span 7 / span 7",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "relative",
              borderRadius: 20,
              overflow: "hidden",
              aspectRatio: "4 / 3",
              background: "#0B0F1E",
              boxShadow:
                "0 24px 60px -24px rgba(11,15,30,0.28), 0 8px 20px -8px rgba(11,15,30,0.14)",
            }}
          >
            <img
              src={IMG.offices.london}
              alt="Canary Wharf — institutional financial district"
              loading="lazy"
              decoding="async"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />

            {/* Floating lavender pill card overlay */}
            <a
              href="/contact"
              aria-label="Schedule a 30-minute walkthrough"
              style={{
                position: "absolute",
                top: 24,
                right: 24,
                display: "inline-flex",
                flexDirection: "column",
                gap: 6,
                background: LAVENDER,
                color: INK,
                borderRadius: 999,
                padding: "16px 22px",
                textDecoration: "none",
                boxShadow:
                  "0 8px 20px rgba(11,15,30,0.18), 0 2px 6px rgba(11,15,30,0.10)",
                maxWidth: 280,
                transition:
                  "transform 200ms ease-out, box-shadow 200ms ease-out",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 12px 28px rgba(11,15,30,0.22), 0 4px 10px rgba(11,15,30,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 8px 20px rgba(11,15,30,0.18), 0 2px 6px rgba(11,15,30,0.10)";
              }}
            >
              {/* Top line: dot + small-caps mono tag */}
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: "var(--font-mono, var(--font-sans))",
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: INK,
                  opacity: 0.85,
                }}
              >
                <span
                  aria-hidden
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: 999,
                    background: COBALT,
                    boxShadow: `0 0 6px ${COBALT}`,
                  }}
                />
                Free intro call
              </span>
              {/* Bottom line: CTA */}
              <span
                className="serif-display"
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                  lineHeight: 1.25,
                  letterSpacing: "-0.01em",
                  color: INK,
                  whiteSpace: "nowrap",
                }}
              >
                Schedule a 30-min walkthrough{" "}
                <span aria-hidden style={{ opacity: 0.75 }}>
                  →
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

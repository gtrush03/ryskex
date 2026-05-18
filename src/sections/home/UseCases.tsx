import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { EASE } from "../../lib/motion";
import PillarTemple from "../../components/visuals/PillarTemple";

// ─────────────────────────────────────────────────────────────────────────────
// Section — Use cases (BloomFi-pivot layout)
// LEFT 5/12: mono caption + h1 "Use cases" + dek
// RIGHT 7/12: large card with title "For Cedents & Captives" + arrow → +
//             body copy + "→ Learn more" link + PillarTemple at the bottom.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const PAPER = "#F4F1EA";
const CARD_LIGHT = "#F4F0E8";
const GOLD = "#2E9A53";

export default function UseCases() {
  const reduce = useReducedMotion();

  return (
    <section
      data-section="home-use-cases"
      style={{
        background: PAPER,
        paddingTop: 112,
        paddingBottom: 128,
      }}
      aria-label="RYSKEX use cases"
    >
      <style>{`
        @media (min-width: 1024px) {
          .use-cases-h2 { font-size: 56px !important; }
          .use-cases-card { padding: 32px 36px 0 36px !important; min-height: 520px !important; }
        }
      `}</style>
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-start">
          {/* ── LEFT: caption + h1 + dek ───────────────────────── */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="col-span-12 md:col-span-5 md:pr-4"
          >
            {/* Mono caption with gold dot */}
            <div
              className="mono"
              style={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: MUTED,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: 999,
                  background: GOLD,
                }}
              />
              RYSKEX in Action
            </div>

            {/* H1 */}
            <h2
              className="serif-display use-cases-h2"
              style={{
                marginTop: 18,
                fontSize: 36,
                lineHeight: 1.02,
                letterSpacing: "-0.028em",
                fontWeight: 500,
                color: INK,
              }}
            >
              Use cases
            </h2>

            {/* Dek */}
            <p
              style={{
                marginTop: 20,
                fontSize: 16,
                lineHeight: 1.55,
                color: "#3F4658",
                maxWidth: "42ch",
                fontWeight: 400,
              }}
            >
              RYSKEX serves captives, cedents, reinsurers and institutional
              allocators across parametric risk transfer and capital
              placement.
            </p>
          </motion.div>

          {/* ── RIGHT: feature card with temple ───────────────── */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="col-span-12 md:col-span-7"
          >
            <article
              className="use-cases-card"
              style={{
                background: CARD_LIGHT,
                border: `1px solid ${RULE}`,
                borderRadius: 24,
                padding: "28px 24px 0 24px",
                position: "relative",
                overflow: "hidden",
                minHeight: 420,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Title row: "For Cedents & Captives" + arrow top-right */}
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
                    fontSize: 28,
                    lineHeight: 1.1,
                    letterSpacing: "-0.018em",
                    fontWeight: 500,
                    color: INK,
                  }}
                >
                  For Cedents &amp; Captives
                </h3>

                {/* Top-right outward arrow */}
                <Link
                  to="/how-it-works"
                  aria-label="Open use case detail"
                  style={{
                    flexShrink: 0,
                    width: 36,
                    height: 36,
                    borderRadius: 999,
                    background: "transparent",
                    border: `1px solid ${RULE}`,
                    color: INK,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background 150ms ease-out, color 150ms ease-out",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = INK;
                    e.currentTarget.style.color = PAPER;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = INK;
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 10.5 L10.5 3.5 M5 3.5 H10.5 V9"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>

              {/* Body copy */}
              <p
                style={{
                  marginTop: 18,
                  fontSize: 15,
                  lineHeight: 1.55,
                  color: "#3F4658",
                  maxWidth: "52ch",
                }}
              >
                Place perils the reinsurance market is repricing or declining.
                Captives and cedents bind parametric cover in days, not months,
                with every step audit-ready and ISDA-compatible.
              </p>

              {/* Learn more link */}
              <Link
                to="/how-it-works"
                style={{
                  marginTop: 18,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14,
                  fontWeight: 500,
                  color: INK,
                  textDecoration: "none",
                  alignSelf: "flex-start",
                }}
                className="group"
              >
                <span
                  aria-hidden
                  className="transition-transform duration-150 group-hover:translate-x-1"
                  style={{ display: "inline-block" }}
                >
                  →
                </span>
                <span
                  style={{
                    textDecoration: "underline",
                    textDecorationThickness: 1,
                    textUnderlineOffset: 6,
                  }}
                >
                  Learn more
                </span>
              </Link>

              {/* Pillar Temple — sits at bottom, centered */}
              <div
                style={{
                  marginTop: "auto",
                  paddingTop: 32,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "flex-end",
                }}
              >
                <div style={{ width: "100%", maxWidth: 300 }}>
                  <PillarTemple width="100%" />
                </div>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { EASE } from "../../lib/motion";
import HeroAurora from "./_HeroAurora";

// ─────────────────────────────────────────────────────────────────────────────
// Section 11 — CTA band (45vh, aurora ground)
// Centered repeat of hero CTA. "Move one peril this quarter."
// ─────────────────────────────────────────────────────────────────────────────

const COBALT = "#0B5199";
const COBALT_300 = "#6E9CC8";
const ON_INK = "#F4F1EA";
const MUTED_DARK = "rgba(244,241,234,0.62)";
const GOLD = "#2E9A53";

const sans = "'Geist Variable', Inter, system-ui, sans-serif";
const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

export default function CtaBand() {
  const reduce = useReducedMotion();

  return (
    <HeroAurora
      intensity={2}
      style={{ paddingTop: 112, paddingBottom: 112, minHeight: "45vh" }}
    >
      <style>{`
        @media (min-width: 1024px) {
          .cta-band-h2 { font-size: 60px !important; }
        }
        .cta-band-primary {
          background: ${COBALT};
          color: ${ON_INK};
          transition: background 200ms ease-out, transform 200ms ease-out, box-shadow 200ms ease-out;
          box-shadow: 0 22px 50px -18px rgba(11, 81, 153,0.6);
        }
        .cta-band-primary:hover {
          background: ${COBALT_300};
          transform: translateY(-1px);
          box-shadow: 0 28px 60px -18px rgba(11, 81, 153,0.8);
        }
      `}</style>

      <section
        data-section="home-cta"
        aria-label="Primary call to action"
        className="text-center"
      >
        <div className="mx-auto max-w-[1100px] px-5 md:px-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{
              fontFamily: mono,
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED_DARK,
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
                boxShadow: `0 0 10px ${GOLD}`,
              }}
            />
            Request a cell
          </motion.div>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className="serif-display cta-band-h2"
            style={{
              marginTop: 22,
              fontSize: 36,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              fontWeight: 400,
              color: ON_INK,
              maxWidth: "20ch",
              marginInline: "auto",
            }}
          >
            Move one peril this quarter.
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.18 }}
            style={{
              marginTop: 22,
              fontFamily: sans,
              fontSize: 18,
              lineHeight: 1.55,
              color: ON_INK,
              opacity: 0.82,
              maxWidth: "58ch",
              marginInline: "auto",
            }}
          >
            Bring the peril your reinsurance market is repricing to RYSKEX.
            We return a trigger design, collateral sizing, and a distribution
            path — and place the cell on your book within the quarter.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.28 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-7"
          >
            <Link
              to="/contact"
              className="cta-band-primary inline-flex items-center gap-2 rounded-full"
              style={{
                fontFamily: sans,
                fontSize: 14,
                fontWeight: 500,
                padding: "13px 22px",
                letterSpacing: "-0.005em",
              }}
            >
              Request a cell
              <span aria-hidden style={{ opacity: 0.85 }}>
                →
              </span>
            </Link>
            <Link
              to="/how-it-works"
              style={{
                fontFamily: sans,
                fontSize: 14,
                fontWeight: 500,
                color: ON_INK,
                textDecoration: "underline",
                textDecorationColor: "rgba(244,241,234,0.4)",
                textDecorationThickness: 1,
                textUnderlineOffset: 6,
              }}
            >
              How it works →
            </Link>
          </motion.div>
        </div>
      </section>
    </HeroAurora>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Container } from "../../components/ui/Container";
import { EASE } from "../../lib/motion";

/**
 * HOW IT WORKS — Hero (paper ground, v3).
 * Eyebrow with sage dot · 72px DM Serif Display h1 with italic cobalt "settled"
 * · 18px lede · cobalt pill CTA + text link.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative bg-paper" data-section="hiw-hero">
      <Container size="wide" className="pt-[112px] pb-[88px] md:pt-[128px] md:pb-[112px]">
        <div className="max-w-[920px]">
          {/* Eyebrow — lavender dot */}
          <div
            className="mono uppercase flex items-center gap-2"
            style={{
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              color: "#6B7384",
            }}
          >
            <span
              aria-hidden
              className="inline-block rounded-full"
              style={{ width: 6, height: 6, background: "#0B5199" }}
            />
            <span>04 STEPS &middot; FROM PERIL TO SETTLED CAPITAL</span>
          </div>

          {/* h1 — DM Serif Display, scale up to 72px, cobalt italic on "settled" */}
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="serif-display mt-7 text-[34px] sm:text-[44px] md:text-[60px] lg:text-[72px]"
            style={{
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              fontWeight: 400,
              color: "#0B0F1E",
              maxWidth: "16ch",
            }}
          >
            From peril to{" "}
            <em
              style={{
                fontStyle: "italic",
                color: "#0B5199",
                fontWeight: 400,
              }}
            >
              settled
            </em>{" "}
            capital in four steps.
          </motion.h1>

          {/* Lede — 18px Geist */}
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
            className="sans mt-8 text-[16px] md:text-[18px]"
            style={{
              lineHeight: 1.5,
              color: "#0B0F1E",
              maxWidth: "60ch",
              letterSpacing: "-0.005em",
            }}
          >
            A deterministic, on-chain path from a measurable exposure on your
            balance sheet to institutional capital taking the risk. The trigger
            is code; the rail is Redbelly; the collateral is pre-funded.
          </motion.p>

          {/* CTA row — cobalt pill + text link */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.24 }}
            className="mt-10 flex flex-col items-start gap-y-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7"
          >
            <Link
              to="/contact"
              className="sans inline-flex items-center gap-2 rounded-full transition-colors duration-150"
              style={{
                background: "#000000",
                color: "#F4F1EA",
                padding: "12px 22px",
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: 0,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1A1A1A";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#000000";
              }}
            >
              <span>Request a cell</span>
              <span aria-hidden style={{ marginLeft: 2, opacity: 0.9 }}>
                →
              </span>
            </Link>
            <Link
              to="/platform"
              className="sans inline-flex items-center gap-2 underline underline-offset-[6px] decoration-1 hover:decoration-2 transition-all"
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: "#0B0F1E",
              }}
            >
              <span>See the platform</span>
              <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

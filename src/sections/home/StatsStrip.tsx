import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import HeroAurora from "./_HeroAurora";

// ─────────────────────────────────────────────────────────────────────────────
// Section 06 — Stats strip (38vh, ink with aurora)
// 4 stats in DM Serif Display 64px, cobalt underline beneath each value.
// ─────────────────────────────────────────────────────────────────────────────

const COBALT = "#0B5199";
const ON_INK = "#F4F1EA";
const MUTED_DARK = "rgba(244,241,234,0.62)";
const GOLD = "#2E9A53";

const sans = "'Geist Variable', Inter, system-ui, sans-serif";
const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

const STATS = [
  {
    value: "$175T",
    label: "Insured property at risk globally",
    sub: "Lloyd’s · Swiss Re sigma 2024",
  },
  {
    value: "83%",
    label: "Of CFOs report capacity withdrawal",
    sub: "Aon Captives Survey · 2025",
  },
  {
    value: "48h",
    label: "Settlement target from trigger event",
    sub: "vs. 6–9 months industry average",
  },
  {
    value: "350×",
    label: "Faster claim cycle on parametric",
    sub: "ARX Veritas pilot · 2025",
  },
];

export default function StatsStrip() {
  const reduce = useReducedMotion();
  return (
    <HeroAurora
      intensity={2}
      rule
      style={{ paddingTop: 88, paddingBottom: 88, minHeight: "38vh" }}
    >
      <section
        data-section="home-stats"
        aria-label="Headline market statistics"
      >
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          {/* Section eyebrow */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-center"
            style={{
              fontFamily: mono,
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED_DARK,
              marginBottom: 48,
              display: "flex",
              justifyContent: "center",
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
            By the numbers
          </motion.div>

          <ul
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
            style={{ listStyle: "none", padding: 0, margin: 0 }}
          >
            {STATS.map((s, i) => (
              <motion.li
                key={s.value}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  paddingLeft: 20,
                  borderLeft: `1px solid rgba(244,241,234,0.16)`,
                }}
              >
                <div
                  className="serif-display"
                  style={{
                    fontSize: 64,
                    lineHeight: 1.0,
                    letterSpacing: "-0.025em",
                    fontWeight: 400,
                    color: ON_INK,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {s.value}
                </div>
                {/* Cobalt underline 24px */}
                <div
                  aria-hidden
                  style={{
                    marginTop: 14,
                    width: 24,
                    height: 2,
                    background: COBALT,
                  }}
                />
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: sans,
                    fontSize: 14,
                    lineHeight: 1.5,
                    color: ON_INK,
                    opacity: 0.92,
                    maxWidth: "26ch",
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: mono,
                    fontSize: 11,
                    letterSpacing: "0.06em",
                    color: MUTED_DARK,
                  }}
                >
                  {s.sub}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </HeroAurora>
  );
}

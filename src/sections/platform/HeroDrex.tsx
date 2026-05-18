import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import Button from "@/components/ui/Button";
import { LAYERS } from "@/lib/content";

// ─────────────────────────────────────────────────────────────────────────────
// Platform Hero — DREX. Two-column: LEFT copy, RIGHT a glass panel rendering
// the exchange as a 4-layer node-chain (echoes the brand node-motif).
// ─────────────────────────────────────────────────────────────────────────────

const PAPER = "#F4F1EA";
const GREEN = "#2E9A53";
const P72 = "rgba(244,241,234,0.72)";
const P82 = "rgba(244,241,234,0.82)";
const P55 = "rgba(244,241,234,0.55)";
const HAIR = "rgba(244,241,234,0.14)";

export default function HeroDrex() {
  const reduce = useReducedMotion();

  return (
    <section
      data-section="platform-hero"
      className="hero-cobalt"
      style={{ padding: "clamp(88px, 12vh, 140px) 20px", color: PAPER }}
    >
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-14 items-center">
          {/* ── LEFT — copy ── */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: GREEN }}
              />
              <span
                className="mono uppercase font-medium"
                style={{ fontSize: 11, letterSpacing: "0.18em", color: P72 }}
              >
                DREX · DIGITAL RISK EXCHANGE
              </span>
            </div>

            <h1
              className="serif-display mt-7 text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px]"
              style={{
                lineHeight: 1.05,
                letterSpacing: "-0.027em",
                fontWeight: 500,
                color: PAPER,
                maxWidth: "16ch",
              }}
            >
              Where captive risk meets institutional capital.
            </h1>

            <p
              className="sans mt-7"
              style={{
                fontSize: 17,
                lineHeight: 1.6,
                color: P82,
                maxWidth: "50ch",
                letterSpacing: "-0.005em",
              }}
            >
              DREX is the structuring and execution layer for data-driven risk
              transfer — connecting captive structures, insurance and
              reinsurance markets, and capital markets participants. Risk is
              structured, priced and settled in one place.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button to="/contact" variant="primary" size="lg" arrow>
                Request a cell
              </Button>
              <a
                href="/how-it-works"
                className="sans text-[14px] font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2 transition-all"
                style={{ color: PAPER }}
              >
                How it works →
              </a>
            </div>

            <div
              className="mt-12 mono uppercase font-medium"
              style={{ fontSize: 11, letterSpacing: "0.18em", color: P55 }}
            >
              LLOYD&apos;S LAB · VERMONT CAPTIVE · REDBELLY L1 · 144A-ELIGIBLE
            </div>
          </motion.div>

          {/* ── RIGHT — exchange as a 4-layer node-chain ── */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
            className="lg:col-span-6"
          >
            <div
              style={{
                background: "rgba(244,241,234,0.045)",
                border: `1px solid ${HAIR}`,
                borderRadius: 22,
                padding: "clamp(28px, 3vw, 40px)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
              }}
            >
              {/* panel header */}
              <div
                className="mono uppercase"
                style={{
                  fontSize: 10.5,
                  letterSpacing: "0.2em",
                  color: P55,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <span>The exchange · four layers</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span
                    aria-hidden
                    style={{ width: 5, height: 5, borderRadius: 999, background: GREEN }}
                  />
                  LIVE
                </span>
              </div>

              {/* node chain */}
              <div style={{ marginTop: 28 }}>
                {LAYERS.map((L, i) => {
                  const last = i === LAYERS.length - 1;
                  return (
                    <div key={L.n} style={{ display: "flex", gap: 18 }}>
                      {/* node rail */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          paddingTop: 4,
                        }}
                      >
                        <span
                          aria-hidden
                          style={{
                            width: 13,
                            height: 13,
                            borderRadius: 999,
                            background: GREEN,
                            boxShadow: `0 0 0 4px rgba(46,154,83,0.18)`,
                            flexShrink: 0,
                          }}
                        />
                        {!last && (
                          <span
                            aria-hidden
                            style={{
                              width: 1.5,
                              flexGrow: 1,
                              minHeight: 30,
                              background: `linear-gradient(${GREEN}, ${HAIR})`,
                              marginTop: 4,
                              marginBottom: 4,
                            }}
                          />
                        )}
                      </div>
                      {/* content */}
                      <div style={{ paddingBottom: last ? 0 : 26, minWidth: 0 }}>
                        <span
                          className="mono"
                          style={{ fontSize: 11, letterSpacing: "0.16em", color: GREEN }}
                        >
                          {L.n}
                        </span>
                        <div
                          className="sans"
                          style={{
                            marginTop: 4,
                            fontSize: 18,
                            fontWeight: 600,
                            color: PAPER,
                            letterSpacing: "-0.01em",
                          }}
                        >
                          {L.name}
                        </div>
                        <div
                          className="mono uppercase"
                          style={{
                            marginTop: 6,
                            fontSize: 10,
                            letterSpacing: "0.14em",
                            color: P55,
                          }}
                        >
                          {L.tag}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* panel footer */}
              <div
                style={{
                  marginTop: 8,
                  paddingTop: 20,
                  borderTop: `1px solid ${HAIR}`,
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <span className="sans" style={{ fontSize: 13, color: P72, flex: "1 1 160px" }}>
                  Risk in, capital out — settled on Redbelly L1.
                </span>
                <span
                  className="ticker tabular"
                  style={{ fontSize: 20, color: PAPER, letterSpacing: "-0.01em" }}
                >
                  48h
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

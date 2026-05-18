import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import { Container, Eyebrow } from "@/components/ui/Container";
import PhotoBlock from "@/components/brand/PhotoBlock";
import StatusPill from "@/components/ui/StatusPill";
import { IMG } from "@/lib/assets";

// ─────────────────────────────────────────────────────────────────────────────
// Section — Featured deal (Arx Veritas · climate cell).
// A large peril-context PhotoBlock paired with a settled-cell dossier. The
// photo gives the deal a "face" — a real storm event behind a real cell —
// while the dossier on the right reports notional, trigger, finality.
// Mist ground, hairline borders, cobalt accent.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const MUTED = "#3F4658";
const COBALT = "#0B5199";
const RULE = "#D4CCBC";
const MIST = "#E8E4DA";
const SAGE = "#1FA971";

const DEAL_ROWS: Array<[string, string]> = [
  ["CELL", "RX-NAT-FL-24"],
  ["DOMICILE", "Vermont · Series LLC"],
  ["TRIGGER", "USGS Cat ≥ 4 landfall · FL"],
  ["ATTESTORS", "Chainlink · Pyth · UMA"],
  ["NOTIONAL", "$60M USDC"],
  ["FINALITY", "43h · settled"],
];

export default function FeaturedDeal() {
  const reduce = useReducedMotion();

  return (
    <section
      data-section="home-featured-deal"
      data-density="airy"
      style={{
        background: MIST,
        paddingTop: 128,
        paddingBottom: 128,
        borderTop: `1px solid ${RULE}`,
      }}
      aria-label="Featured deal — Arx Veritas climate cell"
    >
      <Container size="default">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-[760px]"
        >
          <Eyebrow>FEATURED · SETTLED Q2 2025</Eyebrow>
          <h2
            className="serif-display mt-5"
            style={{
              fontSize: 44,
              lineHeight: 1.08,
              letterSpacing: "-0.022em",
              fontWeight: 500,
              color: INK,
              maxWidth: "22ch",
            }}
          >
            Florida hurricane parametric — settled in 43 hours.
          </h2>
          <p
            className="sans mt-5"
            style={{
              fontSize: 17,
              lineHeight: 1.55,
              color: MUTED,
              maxWidth: "60ch",
              letterSpacing: "-0.005em",
            }}
          >
            The Arx Veritas climate cell paid full notional when wind speed
            and landfall thresholds cleared. Three oracles attested inside
            the 12-hour window. No adjuster, no dispute — capital moved on
            chain.
          </p>
        </motion.div>

        <div
          className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* PHOTO — full peril context, scrim treatment for caption overlay. */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-7"
          >
            <PhotoBlock
              src={IMG.hero.hurricane}
              alt="Atlantic hurricane vortex photographed from orbit — eye-wall and outer rain-bands visible above dark ocean."
              aspect="16:9"
              tone="scrim"
              caption={{
                eyebrow: "ARX VERITAS PARAMETRICS · CLIMATE · APR 2025",
                title: "Cat-4 landfall, Florida coast.",
                meta: "Oracle attestation cleared T+11h · settlement cleared T+43h",
              }}
            />
          </motion.div>

          {/* DOSSIER — settled-cell record, hairline card. */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div
              style={{
                background: "#F4F1EA",
                border: `1px solid ${RULE}`,
                borderRadius: 12,
                padding: 28,
              }}
            >
              <div className="flex items-center justify-between">
                <Eyebrow>DEAL DOSSIER</Eyebrow>
                <StatusPill status="settled" />
              </div>

              <h3
                className="serif-display mt-5"
                style={{
                  fontSize: 26,
                  lineHeight: 1.12,
                  letterSpacing: "-0.018em",
                  fontWeight: 500,
                  color: INK,
                }}
              >
                Arx Veritas · climate cell
              </h3>

              <div
                className="mt-5"
                style={{ borderTop: `1px solid ${RULE}` }}
              >
                {DEAL_ROWS.map(([k, v], i) => (
                  <div
                    key={k}
                    className="grid"
                    style={{
                      gridTemplateColumns: "120px 1fr",
                      padding: "12px 0",
                      borderBottom:
                        i === DEAL_ROWS.length - 1
                          ? "none"
                          : `1px solid ${RULE}`,
                      alignItems: "baseline",
                    }}
                  >
                    <span
                      className="mono uppercase font-medium"
                      style={{
                        fontSize: 10,
                        letterSpacing: "0.18em",
                        color: "#6B7384",
                      }}
                    >
                      {k}
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontSize: 13,
                        color: INK,
                        letterSpacing: "0.02em",
                      }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="mt-6 flex items-center gap-2"
                style={{ color: SAGE }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: SAGE,
                  }}
                />
                <span
                  className="mono uppercase font-medium"
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.18em",
                  }}
                >
                  USDC cleared · Vermont DFR notified
                </span>
              </div>

              <a
                href="/platform"
                className="mt-6 inline-flex items-center gap-2"
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: COBALT,
                }}
              >
                <span style={{ borderBottom: `1px solid ${COBALT}` }}>
                  Read the settlement record
                </span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

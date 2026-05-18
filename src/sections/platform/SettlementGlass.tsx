import { motion } from "framer-motion";
import { EASE } from "../../lib/motion";
import { Container, Eyebrow } from "@/components/ui/Container";
import { UIMockupSettlement } from "@/components/visuals";
import StickyDeepDive from "@/components/brand/StickyDeepDive";

// ─────────────────────────────────────────────────────────────────────────────
// Settlement deep-dive — mist ground, sticky UIMockupSettlement on the right,
// 5 callouts on the left explaining each annotated part of the surface.
// ─────────────────────────────────────────────────────────────────────────────

const CALLOUTS = [
  {
    label: "Cell identifier",
    body:
      "Every settled record carries its sponsored-cell address. RX-NAT-FL-24 is a single, ring-fenced Vermont vehicle — collateralised independently, audit-trailed end-to-end, and queryable on-chain at cells/0x82a…3f1.",
  },
  {
    label: "Peril and trigger",
    body:
      "The peril row binds the exposure to a measurable parametric. Florida Cat-4, USGS landfall, windspeed ≥130 mph — pre-agreed, machine-readable, and independently verifiable. No claims theatre, no discretion.",
  },
  {
    label: "Oracle attestation",
    body:
      "Three-of-three across Chainlink, Pyth, and UMA. Each oracle stakes capital against false readings; consensus is enforced in code, not in committee. The sage pill confirms the quorum has fired.",
  },
  {
    label: "Value and settlement",
    body:
      "Full notional in USDC, wired inside the SLA. 43 hours 12 minutes from event T0 to cedent wallet — every settled record carries this latency so the SLA is empirical, not aspirational.",
  },
  {
    label: "Block finality",
    body:
      "Cleared on Redbelly L1, a compliance-native blockchain with full identity layer. Block #4,182,309 is the on-chain receipt — immutable, time-stamped, and provable to a regulator without a separate disclosure pack.",
  },
];

export default function SettlementGlass() {
  return (
    <section
      data-section="platform-settlement-deepdive"
      data-density="airy"
      className="bg-mist text-ink"
      style={{
        paddingTop: "clamp(72px, 12vw, 128px)",
        paddingBottom: "clamp(72px, 12vw, 128px)",
      }}
    >
      <Container size="default">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-[720px]"
        >
          <Eyebrow>SETTLEMENT</Eyebrow>
          <h2
            className="serif-display mt-5 text-[32px] md:text-[42px] lg:text-[48px]"
            style={{
              lineHeight: 1.05,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: "#0B0F1E",
              maxWidth: "22ch",
            }}
          >
            Anatomy of a settled cell.
          </h2>
          <p
            className="sans mt-5"
            style={{
              fontSize: 18,
              lineHeight: 1.55,
              color: "#3F4658",
              maxWidth: "60ch",
              letterSpacing: "-0.005em",
            }}
          >
            One real RYSKEX record, annotated. Each row of the surface maps to a
            primitive of the protocol — cell, trigger, oracle, settlement, block.
            Scroll to read each part.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="mt-16"
        >
          <StickyDeepDive
            callouts={CALLOUTS}
            media={
              <div
                className="rounded-[12px]"
                style={{
                  boxShadow:
                    "0 30px 60px -20px rgba(11,15,30,0.25), 0 1px 2px rgba(0,0,0,0.10)",
                }}
              >
                <UIMockupSettlement />
              </div>
            }
            stickyTop={96}
          />
        </motion.div>
      </Container>
    </section>
  );
}

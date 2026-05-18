import { motion } from "framer-motion";
import { EASE } from "../../lib/motion";
import { Container, Eyebrow } from "@/components/ui/Container";
import { UIMockupSettlement } from "@/components/visuals";

// ─────────────────────────────────────────────────────────────────────────────
// Live settlement UI mockup — centered, max-width 720px.
// Below: 4-row mono caption explaining each field.
// Padding 96/96.
// ─────────────────────────────────────────────────────────────────────────────

const FIELDS = [
  {
    k: "PERIL",
    v: "The exposure being covered — class, geography, and indexing reference.",
  },
  {
    k: "TRIGGER",
    v: "Pre-agreed parametric condition. Machine-readable. Independently verifiable.",
  },
  {
    k: "ORACLE SET",
    v: "3-of-N attestation across independent data providers. On-chain, time-stamped.",
  },
  {
    k: "SETTLEMENT",
    v: "Time from event T0 to capital wired. SLA-bound at 48 hours.",
  },
];

export default function DrexExpanded() {
  return (
    <section
      data-section="platform-live-mockup"
      data-density="airy"
      className="bg-paper text-ink"
      style={{ paddingTop: 96, paddingBottom: 96 }}
    >
      <Container size="default">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center mx-auto"
          style={{ maxWidth: 720 }}
        >
          <div className="flex justify-center">
            <Eyebrow>LIVE</Eyebrow>
          </div>
          <h2
            className="serif-display mt-4 mx-auto"
            style={{
              fontSize: 32,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              fontWeight: 400,
              color: "#1C1A17",
              maxWidth: "24ch",
            }}
          >
            Settlement clearing on Redbelly L1.
          </h2>
          <p
            className="sans mt-4 mx-auto"
            style={{
              fontSize: 15,
              lineHeight: 1.55,
              color: "#6B6259",
              maxWidth: "56ch",
            }}
          >
            A real settled cell record. Triggered by oracle quorum, cleared
            on-chain, wired to the cedent inside the SLA.
          </p>
        </motion.div>

        {/* Centered mockup */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="mt-12 mx-auto"
          style={{ maxWidth: 720 }}
        >
          <UIMockupSettlement />
        </motion.div>

        {/* 4-row mono caption */}
        <div
          className="mt-10 mx-auto rounded-[12px] border"
          style={{ maxWidth: 720, borderColor: "#D4CCBC" }}
        >
          {FIELDS.map((f, i) => (
            <div
              key={f.k}
              className="grid grid-cols-12 items-baseline gap-4 px-6 py-4"
              style={{
                borderTop: i === 0 ? "none" : "1px solid #D4CCBC",
              }}
            >
              <div
                className="col-span-12 sm:col-span-3 mono uppercase font-medium"
                style={{
                  fontSize: 10,
                  letterSpacing: "0.18em",
                  color: "#2C5282",
                }}
              >
                {f.k}
              </div>
              <div
                className="col-span-12 sm:col-span-9 sans"
                style={{
                  fontSize: 13,
                  lineHeight: 1.55,
                  color: "#1C1A17",
                }}
              >
                {f.v}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

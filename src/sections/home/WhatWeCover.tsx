import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import { Container, Eyebrow } from "@/components/ui/Container";
import PhotoMontage from "@/components/brand/PhotoMontage";
import { IMG } from "@/lib/assets";

// ─────────────────────────────────────────────────────────────────────────────
// Section 04.5 — What we cover.
// Inserted AFTER the three-layer showcase. Editorial photo moment that gives
// the abstract platform copy a concrete face: this is what these perils LOOK
// like. Hurricane from space + wildfire ridge + server rack — climate twice,
// then cyber. Asymmetric institutional montage (one big left, two stacked
// right) followed by a caption that links peril → cell record.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const MUTED = "#3F4658";

export default function WhatWeCover() {
  const reduce = useReducedMotion();

  return (
    <section
      data-section="home-what-we-cover"
      data-density="airy"
      className="bg-paper text-ink"
      style={{
        paddingTop: 128,
        paddingBottom: 128,
        borderTop: "1px solid #D4CCBC",
      }}
      aria-label="What parametric risk transfer covers"
    >
      <Container size="default">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-[720px]"
        >
          <Eyebrow>PERILS · 6 CATEGORIES</Eyebrow>
          <h2
            className="serif-display mt-5"
            style={{
              fontSize: 48,
              lineHeight: 1.06,
              letterSpacing: "-0.022em",
              fontWeight: 500,
              color: INK,
              maxWidth: "20ch",
            }}
          >
            What parametric risk transfer covers.
          </h2>
          <p
            className="sans mt-5"
            style={{
              fontSize: 18,
              lineHeight: 1.55,
              color: MUTED,
              maxWidth: "60ch",
              letterSpacing: "-0.005em",
            }}
          >
            Climate cat-bonds. Cyber breach attestation. Sovereign sanctions
            risk. Every cell on the exchange parametrises a measurable event
            against an auditable feed — and pays in USDC the moment the
            trigger fires.
          </p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
          className="mt-14"
        >
          <PhotoMontage
            images={[
              {
                src: IMG.perils.climate,
                alt: "Hurricane vortex photographed from low Earth orbit — cloud bands and eye visible against the Atlantic.",
                label: "CLIMATE · CAT BOND",
              },
              {
                src: IMG.perils.wildfire,
                alt: "Wildfire ridge at dusk, orange flame line tracing the crest of a forested slope under heavy smoke.",
                label: "CLIMATE · WILDFIRE",
              },
              {
                src: IMG.perils.cyber,
                alt: "Data-centre cold aisle with dense server racks and ambient cobalt indicator lighting.",
                label: "CYBER · BREACH",
              },
            ]}
            caption="Three perils, one framework. Each event is observed by three independent oracles before any settlement function executes."
          />
        </motion.div>
      </Container>
    </section>
  );
}

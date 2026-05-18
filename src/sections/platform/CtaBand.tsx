import { motion } from "framer-motion";
import { EASE } from "../../lib/motion";
import Button from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import HeroAurora from "@/components/brand/HeroAurora";

// ─────────────────────────────────────────────────────────────────────────────
// CTA band — aurora ink ground, repeat hero CTA.
// Gold-dot eyebrow + display-l h2 + cobalt CTA + text link.
// ─────────────────────────────────────────────────────────────────────────────

export default function CtaBand() {
  return (
    <HeroAurora as="section" className="text-[#F4F1EA]">
      <div
        data-section="platform-cta"
        data-density="cta"
        className="py-20 lg:py-32"
      >
        <Container size="default">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10 items-end"
          >
            <div className="lg:col-span-8">
              {/* Eyebrow with gold dot */}
              <div className="inline-flex items-center gap-2">
                <span
                  aria-hidden
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ background: "#2E9A53" }}
                />
                <span
                  className="mono uppercase font-medium"
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.18em",
                    color: "rgba(244,241,234,0.72)",
                  }}
                >
                  REQUEST A CELL
                </span>
              </div>

              <h2
                className="serif-display mt-6 text-[34px] md:text-[56px] lg:text-[64px]"
                style={{
                  lineHeight: 1.05,
                  letterSpacing: "-0.025em",
                  fontWeight: 400,
                  color: "#F4F1EA",
                  maxWidth: "18ch",
                }}
              >
                Move one peril off your balance sheet this quarter.
              </h2>

              <p
                className="sans mt-6 text-[16px] lg:text-[18px]"
                style={{
                  lineHeight: 1.55,
                  color: "rgba(244,241,234,0.82)",
                  maxWidth: "56ch",
                  letterSpacing: "-0.005em",
                }}
              >
                Send us the exposure. We come back with a trigger design, collateral
                sizing, cell structure, and an indicative 144A distribution path in
                ten business days.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start gap-y-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-6 lg:gap-y-3 lg:justify-end">
              <Button to="/contact" variant="primary" size="lg" arrow>
                Request a cell
              </Button>
              <a
                href="/contact"
                className="sans text-[14px] font-medium underline underline-offset-[6px] decoration-1 hover:decoration-2 transition-all"
                style={{ color: "#F4F1EA" }}
              >
                Talk to risk modelling →
              </a>
            </div>
          </motion.div>
        </Container>
      </div>
    </HeroAurora>
  );
}

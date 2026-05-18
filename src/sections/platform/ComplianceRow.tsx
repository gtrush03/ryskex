import { motion } from "framer-motion";
import { EASE } from "../../lib/motion";
import { Container, Eyebrow } from "@/components/ui/Container";
import ComplianceBadge from "@/components/brand/ComplianceBadge";

// ─────────────────────────────────────────────────────────────────────────────
// Compliance band — ink ground, 4 monochrome ComplianceBadge components.
// SOC 2 · ISO 27001 · 144A-eligible · Vermont DFR.
// ─────────────────────────────────────────────────────────────────────────────

const CREDS = [
  {
    label: "SOC 2 Type II",
    caption:
      "Continuous controls over security, availability and confidentiality, audited on a recurring cycle.",
  },
  {
    label: "ISO 27001",
    caption:
      "Information security management certified across infrastructure, oracles and cell data.",
  },
  {
    label: "144A-eligible",
    caption:
      "Distribution structured for QIB participation. Restricted-securities ready out of the box.",
  },
  {
    label: "Vermont DFR",
    caption:
      "Sponsored captive licensed by the Vermont Department of Financial Regulation.",
  },
];

export default function ComplianceRow() {
  return (
    <section
      data-section="platform-compliance"
      data-density="airy"
      className="text-[#F4F1EA] relative py-20 lg:py-32"
      style={{
        background: "#0B0F1E",
      }}
    >
      <Container size="default">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-[760px]"
        >
          <Eyebrow onDark>COMPLIANCE</Eyebrow>
          <h2
            className="serif-display mt-5 text-[32px] lg:text-[48px]"
            style={{
              lineHeight: 1.05,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: "#F4F1EA",
              maxWidth: "22ch",
            }}
          >
            Built to the standards your compliance team requires.
          </h2>
          <p
            className="sans mt-5 text-[16px] lg:text-[18px]"
            style={{
              lineHeight: 1.55,
              color: "rgba(244,241,234,0.72)",
              maxWidth: "60ch",
              letterSpacing: "-0.005em",
            }}
          >
            Institutional rails, audited at every layer. No retail mixing, no
            opaque oracles, no off-chain side-letters.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="mt-10 lg:mt-16 pt-8 lg:pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10 lg:gap-y-12"
          style={{
            borderTop: "1px solid rgba(244,241,234,0.12)",
          }}
        >
          {CREDS.map((c) => (
            <ComplianceBadge
              key={c.label}
              label={c.label}
              caption={c.caption}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

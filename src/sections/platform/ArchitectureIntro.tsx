import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import { Container, Eyebrow } from "@/components/ui/Container";
import { LAYERS, COUNTERPARTIES } from "@/lib/content";

// ─────────────────────────────────────────────────────────────────────────────
// Platform — architecture introduction.
//
// Opens the Platform page directly on the four-layer architecture. This is the
// page-specific intro that replaces the reused Home "About" section: it states
// what the platform is as operating infrastructure, indexes the four layers,
// and carries an institutional counterparty strip. Paper ground, 96/72 padding.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const MUTED = "#3F4658";
const RULE = "#D4CCBC";
const COBALT = "#0B5199";

export default function ArchitectureIntro() {
  const reduce = useReducedMotion();

  return (
    <section
      data-section="platform-architecture-intro"
      data-density="airy"
      className="bg-paper text-ink"
      style={{ paddingTop: 96, paddingBottom: 72 }}
    >
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-12">
          {/* LEFT — framing copy */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-7"
          >
            <Eyebrow>HOW THE PLATFORM IS BUILT</Eyebrow>
            <h2
              className="serif-display mt-5 text-[32px] md:text-[42px] lg:text-[48px]"
              style={{
                lineHeight: 1.05,
                letterSpacing: "-0.022em",
                fontWeight: 400,
                color: INK,
                maxWidth: "18ch",
              }}
            >
              An exchange in four operating layers.
            </h2>
            <p
              className="sans mt-5"
              style={{
                fontSize: 18,
                lineHeight: 1.55,
                color: MUTED,
                maxWidth: "58ch",
                letterSpacing: "-0.005em",
              }}
            >
              RYSKEX structures, prices, transfers and settles parametric risk
              across one continuous infrastructure. Each layer is a defined
              function within insurance, reinsurance and capital markets —
              independently auditable and operated to institutional standards.
            </p>
          </motion.div>

          {/* RIGHT — layer index */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <dl style={{ borderTop: `1px solid ${RULE}` }}>
              {LAYERS.map((layer) => (
                <div
                  key={layer.n}
                  className="flex items-baseline gap-4 py-4"
                  style={{ borderBottom: `1px solid ${RULE}` }}
                >
                  <dt
                    className="mono font-medium"
                    style={{
                      fontSize: 12,
                      letterSpacing: "0.16em",
                      color: COBALT,
                      minWidth: 28,
                    }}
                  >
                    {layer.n}
                  </dt>
                  <dd className="flex-1">
                    <div
                      className="sans"
                      style={{
                        fontSize: 16,
                        fontWeight: 500,
                        color: INK,
                        letterSpacing: "-0.005em",
                      }}
                    >
                      {layer.name}
                    </div>
                    <div
                      className="mono mt-1 uppercase"
                      style={{
                        fontSize: 10,
                        letterSpacing: "0.16em",
                        color: "#6B7384",
                      }}
                    >
                      {layer.tag}
                    </div>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        {/* Counterparty strip */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
          className="mt-16"
          style={{ paddingTop: 28, borderTop: `1px solid ${RULE}` }}
        >
          <div
            className="mono uppercase font-medium"
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              color: "#6B7384",
            }}
          >
            Operated alongside
          </div>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {COUNTERPARTIES.map((c) => (
              <span
                key={c}
                className="sans"
                style={{
                  fontSize: 14,
                  color: INK,
                  letterSpacing: "-0.005em",
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

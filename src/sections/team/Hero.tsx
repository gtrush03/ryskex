import { motion, useReducedMotion } from "framer-motion";
import { Container } from "../../components/ui/Container";
import { EASE } from "../../lib/motion";

/**
 * TEAM — paper hero (master-rebuild-v3 §5).
 * Eyebrow `● NINE OPERATORS · TWO OFFICES`, h1 64px serif with cobalt italic
 * "cell", lede, mono key-value strip.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative bg-paper">
      <Container size="default" className="py-24 md:py-28 lg:py-32">
        {/* Eyebrow with dot */}
        <div className="mono inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          <span
            aria-hidden
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: "#0B5199" }}
          />
          <span>NINE OPERATORS · TWO OFFICES</span>
        </div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="serif-display mt-6 max-w-[920px] text-[44px] font-normal leading-[1.04] tracking-[-0.025em] text-ink md:text-[56px] lg:text-[64px]"
        >
          The operators behind the{" "}
          <em
            style={{
              fontStyle: "italic",
              color: "#0B5199",
              fontFeatureSettings: '"tnum" 1, "ss01" 1',
            }}
          >
            cell
          </em>
          .
        </motion.h1>

        <p className="mt-6 max-w-[640px] text-[18px] leading-[1.55] text-ink/85">
          Captive insiders, exchange engineers, institutional researchers. The
          desk that built RYSKEX is the same desk that runs every placement —
          no broker layer, no outsourced underwriting.
        </p>

        {/* Mono key-value strip */}
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
          {[
            "9 operators",
            "2 offices",
            "6 Lloyd's Lab alumni",
            "since 2018",
          ].map((item, i, arr) => (
            <span key={item} className="flex items-center gap-x-4">
              <span className="mono text-[12px] font-medium uppercase tracking-[0.16em] text-muted">
                {item}
              </span>
              {i < arr.length - 1 && (
                <span aria-hidden className="text-rule">·</span>
              )}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}

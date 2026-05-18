import { motion, useReducedMotion } from "framer-motion";
import Button from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { TEAM } from "../../lib/content";
import { EASE } from "../../lib/motion";

/**
 * ABOUT — Hero (BloomFi pivot).
 * Nested gradient card on paper. LEFT: lavender wash with copy. RIGHT: portrait
 * in a 24px rounded card.
 */
export default function HeroOperator() {
  const schmalbach = TEAM[0];
  const reduce = useReducedMotion();

  return (
    <section className="relative bg-paper" style={{ paddingTop: 48, paddingBottom: 48 }}>
      <Container size="default">
        <div
          className="nested-card px-6 py-12 md:px-14 md:py-[72px]"
          style={{
            background:
              "linear-gradient(155deg, #6E9CC8 0%, #CDDEEF 38%, #E8E4DA 78%, #F4F1EA 100%)",
            border: "1px solid rgba(11,15,30,0.06)",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-12 items-center">
            {/* LEFT — copy (7 cols) */}
            <div className="md:col-span-7">
              <div className="max-w-[560px]">
                {/* Eyebrow with lavender dot */}
                <div
                  className="mono inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em]"
                  style={{ color: "rgba(11,15,30,0.62)" }}
                >
                  <span
                    aria-hidden
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: "#0B5199" }}
                  />
                  <span>LLOYD&apos;S LAB · COHORTS 2 &amp; 5 · 2019–2024</span>
                </div>

                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="serif-display mt-8 text-[34px] font-normal leading-[1.06] tracking-[-0.025em] md:text-[56px] lg:text-[64px]"
                  style={{ color: "#0B0F1E" }}
                >
                  Built by operators.{" "}
                  <em
                    style={{
                      fontStyle: "italic",
                      color: "#0B5199",
                      fontFeatureSettings: '"tnum" 1, "ss01" 1',
                    }}
                  >
                    Trusted
                  </em>{" "}
                  by underwriters.
                </motion.h1>

                <p
                  className="lede mt-8 max-w-[480px]"
                  style={{ color: "rgba(11,15,30,0.74)" }}
                >
                  RYSKEX is the structuring and execution layer between captive
                  programmes, the insurance and reinsurance markets, and
                  institutional capital. We engineer triggers, ring-fence cells,
                  and clear settlement inside 48 hours.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Button to="/contact" variant="primary" size="lg" arrow>
                    Request a cell
                  </Button>
                  <a
                    href="/how-it-works"
                    className="sans inline-flex items-center gap-2 text-[13px] underline decoration-1 underline-offset-[6px] hover:decoration-2"
                    style={{ color: "#0B0F1E" }}
                  >
                    <span>How it works</span>
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT — portrait in 24px rounded card (5 cols) */}
            <div className="md:col-span-5">
              <div className="flex justify-center md:justify-end">
                <div className="relative w-full max-w-[400px]">
                  <div
                    className="relative w-full overflow-hidden bg-ink"
                    style={{
                      aspectRatio: "5 / 7",
                      borderRadius: 24,
                      border: "1px solid rgba(11,15,30,0.06)",
                    }}
                  >
                    <img
                      src={schmalbach.image}
                      alt="Dr. Marcus Schmalbach, CEO and Co-Founder of RYSKEX."
                      className="absolute inset-0 h-full w-full object-cover object-center"
                      loading="eager"
                      decoding="async"
                    />
                  </div>

                  {/* Caption card */}
                  <div
                    className="absolute -bottom-6 right-3 max-w-[240px] bg-paper px-5 py-4 md:-right-6"
                    style={{
                      borderRadius: 24,
                      border: "1px solid #D4CCBC",
                    }}
                  >
                    <div className="mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                      CEO · Lloyd&apos;s Lab
                    </div>
                    <div className="serif mt-2 text-[16px] leading-[1.25] tracking-[-0.01em] text-ink">
                      Dr. Marcus Schmalbach
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

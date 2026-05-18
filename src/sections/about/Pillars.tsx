import { Container, Eyebrow } from "../../components/ui/Container";
import Card from "../../components/ui/Card";
import { PILLARS } from "../../lib/content";

const EXAMPLES = [
  "PCyCO · cyber downtime",
  "Index series · CAL-FIRE acreage",
  "Distribution · 144A buyers",
  "Vermont sponsored cell",
];

// Cobalt-led palette (with semantic neighbours). Replaces oxblood register.
const ACCENTS = ["#0B5199", "#2E9A53", "#2E9A53", "#1C6AB0"];

/**
 * Four pillars — 2×2 grid (master-rebuild-v3 §5).
 * Each: mono number, headline, body, accent example chip.
 */
export default function Pillars() {
  return (
    <section className="relative bg-paper">
      <Container size="wide" className="py-24 md:py-32">
        <div className="mb-12 md:mb-16">
          <Eyebrow>OPERATING MODEL</Eyebrow>
          <h2 className="serif-display mt-4 text-[28px] font-normal leading-[1.1] tracking-[-0.025em] text-ink md:text-[40px] lg:text-[48px]">
            Four pillars.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PILLARS.map((p, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            const example = EXAMPLES[i] ?? "";
            return (
              <Card key={p.title} tone="paper" padding="lg" className="flex flex-col">
                <div className="flex items-baseline justify-between">
                  <span className="mono text-[12px] font-medium tracking-[0.16em] text-muted">
                    {`0${i + 1}`}
                  </span>
                  <span
                    aria-hidden
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: accent }}
                  />
                </div>

                <h3 className="serif mt-5 text-[22px] font-normal leading-[1.25] tracking-[-0.01em] text-ink">
                  {p.title}
                </h3>

                <p className="sans mt-3 text-[15px] leading-[1.55] text-ink/80">
                  {p.body}
                </p>

                {example && (
                  <div className="mt-6">
                    <span className="mono inline-flex items-center gap-2 rounded-full border border-rule px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                      <span
                        aria-hidden
                        className="inline-block h-1 w-1 rounded-full"
                        style={{ background: accent }}
                      />
                      <span>{example}</span>
                    </span>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

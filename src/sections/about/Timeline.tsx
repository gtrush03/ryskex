import { Container, Eyebrow } from "../../components/ui/Container";
import { TIMELINE } from "../../lib/content";

// Extra interim milestones woven into the timeline.
const EXTRA: Array<{ year: string; event: string }> = [
  {
    year: "2020",
    event: "PCyCO parametric cyber product specified, first index backtested.",
  },
  {
    year: "2022",
    event:
      "BVA (Bundesverband der Versicherungsmakler) partnership signed — desk access to German captive market.",
  },
  {
    year: "2025",
    event:
      "Political-exposure programme bound — sponsored cell settled on Redbelly L1.",
  },
];

const MILESTONES = [...TIMELINE, ...EXTRA].sort((a, b) =>
  a.year.localeCompare(b.year),
);

const SAGE = "#5A7F5C";

/**
 * Timeline — compact horizontal flex (master-rebuild-v3 §5).
 * Year, dot on hairline, event below. Sage dot marks 2026.
 */
export default function Timeline() {
  return (
    <section className="relative bg-paper">
      <Container size="wide" className="py-24 md:py-32">
        <div className="mb-12 md:mb-16">
          <Eyebrow>MILESTONES</Eyebrow>
          <h2 className="serif-display mt-4 text-[28px] font-normal leading-[1.1] tracking-[-0.025em] text-ink md:text-[40px] lg:text-[48px]">
            Since 2018.
          </h2>
        </div>

        {/* Desktop horizontal */}
        <div className="relative hidden md:block">
          <div className="flex items-start gap-3">
            {MILESTONES.map((m, i) => {
              const isCurrent = m.year === "2026";
              return (
                <div
                  key={`${m.year}-${i}`}
                  className="flex min-w-0 flex-1 flex-col"
                >
                  <div className="mono text-[13px] font-medium uppercase tracking-[0.14em] text-ink">
                    {m.year}
                  </div>

                  <div className="relative mt-3 h-[11px]">
                    <div
                      aria-hidden
                      className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-rule"
                    />
                    <span
                      aria-hidden
                      className="absolute left-0 top-1/2 block h-[9px] w-[9px] -translate-y-1/2 rounded-full ring-2 ring-paper"
                      style={{
                        background: isCurrent ? SAGE : "#0B0F1E",
                      }}
                    />
                  </div>

                  <p className="sans mt-4 pr-3 text-[13px] leading-[1.5] text-ink/80">
                    {m.event}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile vertical */}
        <ol className="relative md:hidden">
          <div
            aria-hidden
            className="absolute left-[4px] bottom-2 top-2 w-px bg-rule"
          />
          {MILESTONES.map((m, i) => {
            const isCurrent = m.year === "2026";
            return (
              <li key={`${m.year}-${i}`} className="relative pb-10 pl-8 last:pb-0">
                <span
                  aria-hidden
                  className="absolute left-0 top-[6px] block h-[9px] w-[9px] rounded-full ring-2 ring-paper"
                  style={{ background: isCurrent ? SAGE : "#0B0F1E" }}
                />
                <div className="mono text-[13px] font-medium uppercase tracking-[0.14em] text-ink">
                  {m.year}
                </div>
                <p className="sans mt-2 max-w-[480px] text-[13px] leading-[1.5] text-ink/80">
                  {m.event}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

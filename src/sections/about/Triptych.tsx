import { Container, Eyebrow } from "../../components/ui/Container";

type Commitment = {
  caption: "MISSION" | "VISION" | "TECH";
  dot: string;
  title: string;
  body: string;
  examples: Array<{ k: string; v: string }>;
};

const COMMITMENTS: Commitment[] = [
  {
    caption: "MISSION",
    dot: "#2E9A53", // gold
    title: "Price what carriers won't.",
    body: "Indemnity cover was built for tangible assets. We put a measurable price on intangibles and move them off the cedent's balance sheet.",
    examples: [
      { k: "Intangibles", v: "83% of S&P 500" },
      { k: "Mechanism", v: "Parametric trigger" },
      { k: "Vehicle", v: "Ring-fenced cell" },
    ],
  },
  {
    caption: "VISION",
    dot: "#0B5199", // cobalt
    title: "A risk exchange. Not a broker.",
    body: "The rail on which parametric risk trades like a commodity — defined triggers, indexed pricing, institutional buyers.",
    examples: [
      { k: "Counterparties", v: "Captives ↔ ILS" },
      { k: "Distribution", v: "144A-eligible" },
      { k: "Clearing", v: "On-chain" },
    ],
  },
  {
    caption: "TECH",
    dot: "#2E9A53", // cyan
    title: "Index engine. Cells. Ledger.",
    body: "Three stacks: indexed pricing against measured data, Vermont sponsored cells, Redbelly L1 settlement.",
    examples: [
      { k: "Index", v: "Measured data" },
      { k: "Cell", v: "Vermont captive" },
      { k: "Ledger", v: "Redbelly L1" },
    ],
  },
];

/**
 * Mission / Vision / Tech — triptych of hairline cards on paper.
 * Per master-rebuild-v3 §5: 3 cards on paper.
 */
export default function Triptych() {
  return (
    <section className="relative bg-paper">
      <Container size="wide" className="py-24 md:py-32">
        <div className="mb-12 md:mb-16">
          <Eyebrow>PRINCIPLES</Eyebrow>
          <h2 className="serif-display mt-4 text-[28px] font-normal leading-[1.1] tracking-[-0.025em] text-ink md:text-[40px] lg:text-[48px]">
            Three commitments.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {COMMITMENTS.map((c, i) => {
            // BloomFi pattern: 1 light + 2 dark
            const isDark = i > 0;
            const bg = isDark ? "#0B2F52" : "#F4F0E8";
            const text = isDark ? "#F4F1EA" : "#0B0F1E";
            const muted = isDark ? "rgba(244,241,234,0.62)" : "#6B7384";
            const ruleColor = isDark ? "rgba(244,241,234,0.12)" : "#D4CCBC";
            return (
              <div
                key={c.caption}
                className="flex flex-col p-8"
                style={{
                  background: bg,
                  color: text,
                  borderRadius: 24,
                  border: isDark ? "none" : `1px solid ${ruleColor}`,
                }}
              >
                <div
                  className="mono inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em]"
                  style={{ color: muted }}
                >
                  <span
                    aria-hidden
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: c.dot }}
                  />
                  <span>{c.caption}</span>
                </div>

                <h3
                  className="serif mt-4 text-[22px] font-normal leading-[1.2] tracking-[-0.01em]"
                  style={{ color: text }}
                >
                  {c.title}
                </h3>

                <p
                  className="sans mt-3 text-[15px] leading-[1.55]"
                  style={{ color: isDark ? "rgba(244,241,234,0.82)" : "rgba(11,15,30,0.80)" }}
                >
                  {c.body}
                </p>

                <ul
                  className="mt-6"
                  style={{ borderTop: `1px solid ${ruleColor}` }}
                >
                  {c.examples.map((ex) => (
                    <li
                      key={ex.k}
                      className="flex items-baseline justify-between gap-4 py-2.5"
                      style={{ borderBottom: `1px solid ${ruleColor}` }}
                    >
                      <span
                        className="mono text-[10px] uppercase tracking-[0.16em]"
                        style={{ color: muted }}
                      >
                        {ex.k}
                      </span>
                      <span className="sans text-[13px]" style={{ color: text }}>
                        {ex.v}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

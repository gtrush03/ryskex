import { Container, Eyebrow, Hairline } from "../../components/ui/Container";
import { DiagramSettlementFlow } from "../../components/visuals";

/**
 * SETTLEMENT FLOW — DiagramSettlementFlow full-width on paper.
 * Timestamp strip beneath: T-0 → T+48H.
 */

const TIMESTAMPS: Array<{ t: string; label: string }> = [
  { t: "T-0", label: "TRIGGER EVENT OBSERVED" },
  { t: "T+12H", label: "ORACLE QUORUM (3-OF-N)" },
  { t: "T+19H", label: "CONTRACT FIRES ON L1" },
  { t: "T+48H", label: "CEDENT PAID · AUDIT CLOSED" },
];

export default function RedbellyRail() {
  return (
    <section className="relative bg-paper" data-section="hiw-flow">
      <Container size="wide" className="py-[96px] md:py-[128px]">
        <div className="mb-12 max-w-[760px] md:mb-16">
          <Eyebrow>DATA FLOW &middot; CEDENT → CAPITAL</Eyebrow>
          <h2
            className="serif-display mt-4 text-[32px] md:text-[48px]"
            style={{
              lineHeight: 1.05,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: "#0B0F1E",
            }}
          >
            Cedent to capital, one rail.
          </h2>
        </div>

        <div
          className="rounded-[8px] border bg-paper p-4 md:p-12"
          style={{ borderColor: "#D4CCBC" }}
        >
          {/* The diagram stacks its 5 nodes vertically on narrow screens via
              its own CSS; keep a contained scroller as a safety net so any
              wide internal content never forces page-level sideways scroll. */}
          <div className="overflow-x-auto">
            <DiagramSettlementFlow className="w-full" />
          </div>
        </div>

        {/* Timestamps strip */}
        <div className="mt-10">
          <Hairline />
          <dl className="grid grid-cols-2 gap-y-6 pt-6 md:grid-cols-4 md:gap-x-8">
            {TIMESTAMPS.map((stamp) => (
              <div key={stamp.t}>
                <dt
                  className="mono uppercase tabular"
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "#0B5199",
                  }}
                >
                  {stamp.t}
                </dt>
                <dd
                  className="mono uppercase mt-2"
                  style={{
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: "0.18em",
                    color: "#6B7384",
                  }}
                >
                  {stamp.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

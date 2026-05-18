import Card from "../../components/ui/Card";
import { Container, Eyebrow } from "../../components/ui/Container";
import { OFFICES, BRAND } from "../../lib/content";

const ABBR: Record<string, string> = {
  London: "LON",
  Hartford: "HRT",
};

/**
 * Offices — 2-col cards (master-rebuild-v3 §5).
 * City name 32px serif-display, mono address.
 */
export default function Offices() {
  return (
    <section className="relative bg-paper">
      <Container size="default" className="py-24 md:py-32">
        <div className="mb-12 max-w-[640px]">
          <Eyebrow>OFFICES · LONDON · HARTFORD</Eyebrow>
          <h2 className="serif-display mt-4 text-[28px] font-normal leading-[1.1] tracking-[-0.025em] text-ink md:text-[40px] lg:text-[48px]">
            Two desks. Two markets.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {OFFICES.map((o) => (
            <Card key={o.city} padding="lg" className="flex flex-col">
              <div
                className="mono text-[12px] font-medium uppercase tracking-[0.18em]"
                style={{ color: "#0B5199" }}
              >
                {ABBR[o.city] ?? o.city.slice(0, 3).toUpperCase()}
              </div>

              <h3 className="serif-display mt-3 text-[32px] font-normal leading-[1.05] tracking-[-0.025em] text-ink">
                {o.city}.
              </h3>

              <div className="mono mt-5 text-[13px] uppercase tracking-[0.14em] leading-[1.6] text-muted">
                {o.address}
              </div>

              <div className="mono mt-4 text-[13px] uppercase tracking-[0.14em] leading-[1.6] text-ink/80">
                {o.role}
              </div>

              <div className="mono mt-4 text-[13px] uppercase tracking-[0.14em] text-ink/80">
                {o.phone}
              </div>

              <div className="mt-6">
                <a
                  href={`mailto:${BRAND.email.desk}?subject=${encodeURIComponent(
                    `RYSKEX ${o.city} desk`,
                  )}`}
                  className="sans inline-flex items-center gap-2 text-[13px] text-ink underline decoration-1 underline-offset-[6px] hover:decoration-2"
                >
                  <span>Email this desk</span>
                  <span aria-hidden>→</span>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

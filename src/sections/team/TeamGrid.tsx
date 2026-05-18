import { Container, Eyebrow } from "../../components/ui/Container";
import { TEAM } from "../../lib/content";

/**
 * Team grid — 3×3 of hairline cards (master-rebuild-v3 §5).
 * Portrait 4:5 max 280px. Name 18px Geist. Title 12px mono.
 */
export default function TeamGrid() {
  return (
    <section className="relative bg-paper">
      <Container size="default" className="py-24 md:py-32">
        <div className="mb-12 max-w-[640px]">
          <Eyebrow>OPERATORS · 09</Eyebrow>
          <h2 className="serif-display mt-4 text-[28px] font-normal leading-[1.1] tracking-[-0.025em] text-ink md:text-[40px] lg:text-[48px]">
            Nine operators across two desks.
          </h2>
        </div>

        <ul
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
          style={{ columnGap: "24px", rowGap: "32px" }}
        >
          {TEAM.map((m) => (
            <li key={m.name}>
              <div
                className="group h-full overflow-hidden"
                style={{
                  borderRadius: 24,
                  border: "1px solid #D4CCBC",
                  background: "#F4F0E8",
                  transition: "border-color 150ms ease-out",
                }}
              >
                <figure
                  className="relative w-full overflow-hidden bg-ink/5"
                  style={{ aspectRatio: "4 / 5", maxWidth: 280 }}
                >
                  <img
                    src={m.image}
                    alt={`${m.name}, ${m.title} at RYSKEX.`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center grayscale-[8%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </figure>
                <div className="p-5">
                  <div className="sans text-[18px] font-medium leading-[1.25] tracking-[-0.01em] text-ink">
                    {m.name}
                  </div>
                  <div className="mono mt-2 text-[12px] uppercase tracking-[0.16em] text-muted">
                    {m.title}
                  </div>
                  <div className="mono mt-1 text-[12px] uppercase tracking-[0.16em] text-ink/55">
                    {m.focus}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

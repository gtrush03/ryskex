import { Container } from "../../components/ui/Container";
import { TEAM } from "../../lib/content";

/**
 * Featured Schmalbach — single card, max-w 800px (master-rebuild-v3 §5).
 * Portrait 200px on left, 22px serif quote on right, mono attribution.
 */
export default function FeaturedSchmalbach() {
  const s = TEAM[0];
  return (
    <section className="relative bg-paper">
      <Container size="default" className="py-24 md:py-32">
        <div className="mb-10">
          <div className="mono inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: "#0B5199" }}
            />
            <span>FOUNDER · OPERATOR PROFILE</span>
          </div>
        </div>

        <div
          className="mx-auto max-w-[800px] p-8"
          style={{
            borderRadius: 24,
            background:
              "linear-gradient(145deg, #6E9CC8 0%, #B7CEE6 38%, #DCE8F3 70%, #F4F0E8 100%)",
            border: "1px solid rgba(11,15,30,0.06)",
          }}
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-[200px_1fr] md:items-center">
            <figure
              className="relative w-full overflow-hidden bg-ink/5"
              style={{ aspectRatio: "4 / 5", maxWidth: 200, borderRadius: 24 }}
            >
              <img
                src={s.image}
                alt={`${s.name}, ${s.title}.`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </figure>

            <div>
              <blockquote>
                <p className="serif-display text-[22px] font-normal italic leading-[1.3] tracking-[-0.01em] text-ink">
                  &ldquo;{s.quote}&rdquo;
                </p>
                <footer className="mono mt-6 text-[12px] font-medium uppercase tracking-[0.16em] text-muted">
                  {s.name.toUpperCase()} · {s.title.toUpperCase()}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

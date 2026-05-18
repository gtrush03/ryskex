import { Container } from "../../components/ui/Container";
import Card from "../../components/ui/Card";
import { FOUNDER_QUOTE, TEAM } from "../../lib/content";

/**
 * Founder quote — compact card (product-clarity reset).
 * Card max 960px, 24px serif quote, portrait thumbnail + mono attribution.
 */
export default function FounderQuote() {
  const schmalbach = TEAM[0];
  return (
    <section className="relative bg-paper">
      <Container size="wide" className="py-24 md:py-32">
        <div className="mx-auto max-w-[960px]">
          <Card tone="paper" padding="lg">
            <div className="mono inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "#5C1A1F" }}
              />
              <span>FOUNDER NOTE</span>
            </div>

            <blockquote className="mt-6">
              <p
                className="serif text-[22px] font-normal leading-[1.35] tracking-[-0.01em] text-ink md:text-[24px]"
                style={{ fontStyle: "italic" }}
              >
                &ldquo;{FOUNDER_QUOTE.quote}&rdquo;
              </p>

              <footer className="mt-8 flex items-center gap-4 border-t border-rule pt-6">
                <img
                  src={schmalbach.image}
                  alt={schmalbach.name}
                  className="h-12 w-12 flex-none rounded-full border border-rule object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="mono text-[11px] font-medium uppercase leading-[1.55] tracking-[0.16em] text-muted">
                  {FOUNDER_QUOTE.attribution}
                </div>
              </footer>
            </blockquote>
          </Card>
        </div>
      </Container>
    </section>
  );
}

import { Container, Eyebrow } from "../../components/ui/Container";
import Card from "../../components/ui/Card";
import { PRESS } from "../../lib/content";
import { IMG } from "@/lib/assets";

// Cobalt-led semantic accent rotation.
const ACCENTS = ["#0B5199", "#2E9A53", "#2E9A53", "#1C6AB0"];

// Thumbnail register — boardroom + financial-document photography rotated
// per press card. Hairline-bordered, 8px radius, square thumb beside quote.
type Thumb = { src: string; alt: string };
const PRESS_THUMBS: Thumb[] = [
  {
    src: IMG.press.captiveIntl,
    alt: "Financial document spread with parametric trigger schedule.",
  },
  {
    src: IMG.product.boardroom,
    alt: "Institutional boardroom — Lloyd's of London market floor.",
  },
  {
    src: IMG.about.boardroom,
    alt: "Boardroom photography, capital markets panel session.",
  },
  {
    src: IMG.press.reinsuranceNews,
    alt: "Reinsurance broker desk with treaty wording on display.",
  },
];

/**
 * Press — 2×2 card grid (master-rebuild-v3 §5).
 * Date eyebrow, serif quote, outlet, arrow link.
 * Augmented with a small institutional photo thumb beside each quote
 * (boardroom / financial-document register).
 */
export default function PressGallery() {
  return (
    <section className="relative bg-paper">
      <Container size="wide" className="py-24 md:py-32">
        <div className="mb-12 md:mb-16">
          <Eyebrow>IN PRINT</Eyebrow>
          <h2 className="serif-display mt-4 text-[28px] font-normal leading-[1.1] tracking-[-0.025em] text-ink md:text-[40px] lg:text-[48px]">
            Coverage.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PRESS.map((p, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            const thumb = PRESS_THUMBS[i % PRESS_THUMBS.length];
            return (
              <Card key={p.quote} tone="paper" padding="lg" className="flex flex-col">
                <div className="mono inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                  <span
                    aria-hidden
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: accent }}
                  />
                  <span>{p.date}</span>
                </div>

                <div className="mt-4 flex items-start gap-4 sm:gap-5">
                  {/* Small institutional thumbnail — hairline border, 8px radius. */}
                  <figure
                    className="w-[72px] flex-shrink-0 sm:w-24"
                    style={{
                      aspectRatio: "1 / 1",
                      border: "1px solid #D4CCBC",
                      borderRadius: 8,
                      overflow: "hidden",
                      background: "#E8E4DA",
                      margin: 0,
                    }}
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </figure>

                  <p className="serif text-[18px] font-normal leading-[1.35] tracking-[-0.005em] text-ink">
                    &ldquo;{p.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-rule pt-4">
                  <span className="mono text-[10px] uppercase tracking-[0.18em] text-ink">
                    {p.source}
                  </span>
                  <a
                    href="#"
                    className="sans inline-flex items-center gap-1.5 text-[12px] text-ink underline decoration-1 underline-offset-[5px] hover:decoration-2"
                  >
                    <span>Read</span>
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import { Link } from "react-router-dom";
import HeroAurora from "../../components/brand/HeroAurora";
import { Container } from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import { CTA_BAND } from "../../lib/content";

/**
 * CTA — aurora band (master-rebuild-v3 §5).
 * Ink + multi-stop aurora ground, cobalt CTA, paper text link.
 */
export default function CtaBand() {
  return (
    <HeroAurora>
      <Container size="default" className="py-24 md:py-32">
        <div className="grid grid-cols-1 gap-y-8 md:grid-cols-12 md:items-end md:gap-x-8">
          <div className="md:col-span-7">
            <div
              className="mono inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em]"
              style={{ color: "rgba(244,241,234,0.75)" }}
            >
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "#2E9A53" }}
              />
              <span>{CTA_BAND.eyebrow.toUpperCase()}</span>
            </div>

            <h2
              className="serif-display mt-4 text-[36px] font-normal leading-[1.05] tracking-[-0.025em] md:text-[48px]"
              style={{ color: "#F4F1EA" }}
            >
              {CTA_BAND.headline}
            </h2>

            <p
              className="mt-5 max-w-[560px] text-[15px] leading-[1.6]"
              style={{ color: "rgba(244,241,234,0.82)" }}
            >
              {CTA_BAND.dek}
            </p>
          </div>

          <div className="md:col-span-5 md:text-right">
            <Button to="/contact" variant="primary" size="lg" arrow>
              {CTA_BAND.primary}
            </Button>
            <div className="mt-5">
              <Link
                to="/contact"
                className="sans inline-flex items-center gap-2 text-[13px] underline decoration-1 underline-offset-[6px] hover:decoration-2"
                style={{ color: "rgba(244,241,234,0.9)" }}
              >
                <span>{CTA_BAND.secondary}</span>
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </HeroAurora>
  );
}

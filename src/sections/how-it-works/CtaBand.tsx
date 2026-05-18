import { Link } from "react-router-dom";
import HeroAurora from "../../components/brand/HeroAurora";
import { Container } from "../../components/ui/Container";
import { CTA_BAND } from "../../lib/content";

/**
 * CTA — Aurora ground band. Repeats the hero cobalt CTA.
 * Headline + dek + cobalt pill + text link, on engineered aurora gradient.
 */
export default function CtaBand() {
  return (
    <HeroAurora as="section">
      <Container size="default" className="py-[96px] md:py-[128px]">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-7">
            <div
              className="mono uppercase flex items-center gap-2"
              style={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.18em",
                color: "rgba(244,241,234,0.7)",
              }}
            >
              <span
                aria-hidden
                className="inline-block rounded-full"
                style={{ width: 6, height: 6, background: "#1FA971" }}
              />
              <span>{CTA_BAND.eyebrow.toUpperCase()}</span>
            </div>

            <h2
              className="serif-display mt-6 text-[32px] md:text-[48px]"
              style={{
                lineHeight: 1.05,
                letterSpacing: "-0.022em",
                fontWeight: 400,
                color: "#F4F1EA",
                maxWidth: "22ch",
              }}
            >
              Move one peril this quarter.
            </h2>
            <p
              className="sans mt-6 text-[16px] md:text-[18px]"
              style={{
                lineHeight: 1.5,
                color: "rgba(244,241,234,0.78)",
                maxWidth: "62ch",
                letterSpacing: "-0.005em",
              }}
            >
              {CTA_BAND.dek}
            </p>
          </div>

          <div className="flex flex-col items-start gap-y-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 md:col-span-5 md:pt-2">
            <Link
              to="/contact"
              className="sans inline-flex items-center gap-2 rounded-full transition-colors duration-150"
              style={{
                background: "#0B5199",
                color: "#F4F1EA",
                padding: "12px 22px",
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: 0,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1d3ae6";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#0B5199";
              }}
            >
              <span>{CTA_BAND.primary}</span>
              <span aria-hidden style={{ marginLeft: 2, opacity: 0.9 }}>
                →
              </span>
            </Link>
            <a
              href="mailto:desk@ryskex.ai"
              className="sans inline-flex items-center gap-2 underline underline-offset-[6px] decoration-1 hover:decoration-2 transition-all"
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: "#F4F1EA",
              }}
            >
              <span>{CTA_BAND.secondary}</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </Container>
    </HeroAurora>
  );
}

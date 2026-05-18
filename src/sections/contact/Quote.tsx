import Reveal from "../../components/Reveal";
import { FOUNDER_QUOTE } from "../../lib/content";

/**
 * Section 4 — Schmalbach pull-quote (v3 cobalt register).
 *
 * Single Card max-width 720px on paper. Quote 20px serif italic, mono attribution.
 */

const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";

export default function Quote() {
  return (
    <section
      className="relative py-16 px-5 md:py-24 md:px-10"
      style={{ background: "var(--color-paper, #F4F1EA)" }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div
          className="mono"
          style={{
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          ON RECORD
        </div>

        <Reveal>
          <div className="mt-8 max-w-[720px]">
            <div
              className="p-6 sm:p-8"
              style={{
                borderRadius: 24,
                background:
                  "linear-gradient(140deg, #6E9CC8 0%, #B7CEE6 35%, #DCE8F3 70%, #F4F0E8 100%)",
                border: "1px solid rgba(11,15,30,0.06)",
              }}
            >
              <blockquote
                className="serif italic"
                style={{
                  color: INK,
                  fontWeight: 400,
                  fontSize: 20,
                  lineHeight: 1.5,
                  letterSpacing: "-0.005em",
                }}
              >
                <span className="not-italic" style={{ color: "#0B5199" }}>“</span>
                {FOUNDER_QUOTE.quote}
                <span className="not-italic" style={{ color: "#0B5199" }}>”</span>
              </blockquote>

              <div className="mt-6 flex items-center gap-3">
                <span aria-hidden className="h-px w-8" style={{ background: RULE }} />
                <cite
                  className="mono not-italic"
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: MUTED,
                  }}
                >
                  {FOUNDER_QUOTE.attribution}
                </cite>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

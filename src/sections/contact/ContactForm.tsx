import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";

/**
 * Section 3 — FAQ pivot (v3 cobalt register).
 *
 * "BEFORE YOU WRITE" — single Card pointing readers to /how-it-works.
 * The form lives in ContactHero. This section diverts pre-form questions.
 */

const COBALT = "#0B5199";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";

export default function ContactForm() {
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
          BEFORE YOU WRITE
        </div>

        <div className="mt-8 max-w-[720px]">
          <Card padding="lg" className="!p-6 sm:!p-8">
            <p
              className="sans"
              style={{
                fontSize: 18,
                lineHeight: 1.55,
                fontWeight: 400,
                color: INK,
                letterSpacing: "-0.005em",
              }}
            >
              Most questions — settlement timing, trigger design, basis risk,
              collateral sizing, 144A distribution — are answered in{" "}
              <Link
                to="/how-it-works"
                style={{
                  color: COBALT,
                  textDecoration: "underline",
                  textUnderlineOffset: 6,
                  textDecorationThickness: 1,
                }}
              >
                How It Works
              </Link>
              .
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span aria-hidden className="h-px w-8" style={{ background: RULE }} />
              <Link
                to="/how-it-works"
                className="mono"
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: INK,
                  textDecoration: "underline",
                  textUnderlineOffset: 6,
                  textDecorationThickness: 1,
                  transition: "color 180ms",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = COBALT)}
                onMouseLeave={(e) => (e.currentTarget.style.color = INK)}
              >
                READ THE PROCESS →
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import Meta from "../components/Meta";
import LogoMark from "../components/brand/LogoMark";

/**
 * RYSKEX v3 — 404 (Off-ledger).
 *
 *   - min-h 80vh, paper bg
 *   - LogoMark large at top (40px cobalt)
 *   - Eyebrow `● 404 · OFF-LEDGER` (warning dot)
 *   - h1 serif-display 56px "This contract has not been written." (cobalt italic)
 *   - Body + cobalt pill CTA + text link
 */

const PAPER = "#F4F1EA";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const WARNING = "#E89B2C";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function NotFound() {
  return (
    <>
      <Meta
        title="Off-ledger · 404 · RYSKEX"
        description="The page you requested does not resolve on the current exchange."
      />
      <section
        className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-5 py-16 md:px-10 md:py-24"
        style={{ background: PAPER }}
        aria-labelledby="nf-heading"
      >
        {/* Faint concentric hairlines behind the type */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 md:h-[560px] md:w-[560px]"
          viewBox="0 0 400 400"
          fill="none"
          style={{ opacity: 0.06 }}
        >
          <g stroke={INK} strokeWidth="0.5" fill="none">
            <circle cx="200" cy="200" r="196" />
            <circle cx="200" cy="200" r="160" />
            <circle cx="200" cy="200" r="124" />
            <circle cx="200" cy="200" r="88" />
            <circle cx="200" cy="200" r="52" />
            <circle cx="200" cy="200" r="16" />
            <line x1="200" y1="4" x2="200" y2="396" />
            <line x1="4" y1="200" x2="396" y2="200" />
          </g>
        </svg>

        <div
          className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center px-6 py-10 text-center md:px-8 md:py-14"
          style={{
            background: PAPER,
            borderRadius: 24,
            border: `1px solid ${RULE}`,
          }}
        >
          {/* LogoMark — black for new BloomFi register */}
          <div style={{ color: INK }}>
            <LogoMark size={40} title="RYSKEX" />
          </div>

          {/* Eyebrow — warning dot + mono caption */}
          <div
            className="mono mt-7 flex items-center gap-2"
            style={{
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{
                background: WARNING,
                boxShadow: `0 0 0 3px ${WARNING}26`,
              }}
            />
            <span>404 · OFF-LEDGER</span>
          </div>

          {/* h1 — display 56px, cobalt italic emphasis */}
          <h1
            id="nf-heading"
            className="serif-display mt-6 text-balance"
            style={{
              color: INK,
              fontWeight: 400,
              fontSize: "clamp(34px, 8vw, 56px)",
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
            }}
          >
            This contract has not been{" "}
            <span
              className="italic"
              style={{ color: "#0B5199" }}
            >
              written
            </span>
            .
          </h1>

          {/* Lede */}
          <p
            className="sans mt-5 max-w-[520px]"
            style={{
              fontSize: 16,
              lineHeight: 1.55,
              color: MUTED,
            }}
          >
            The page you requested doesn't resolve on the current exchange.
            Return to the desk, or talk to us about the structure you were
            looking for.
          </p>

          {/* CTA row — cobalt pill + text link */}
          <div className="mt-9 flex flex-col items-center gap-5 sm:flex-row sm:gap-7">
            <Link
              to="/"
              className="sans inline-flex items-center gap-2"
              style={{
                background: "#000000",
                color: PAPER,
                fontWeight: 500,
                fontSize: 14,
                letterSpacing: 0,
                padding: "12px 22px",
                borderRadius: 999,
                lineHeight: 1,
                transition: `background-color 180ms ${EASE}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#1A1A1A")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#000000")}
            >
              <span>Return to home</span>
              <span aria-hidden style={{ opacity: 0.7 }}>→</span>
            </Link>
            <Link
              to="/contact"
              className="sans"
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: INK,
                borderBottom: `1px solid ${INK}`,
                paddingBottom: 2,
                lineHeight: 1,
              }}
            >
              Talk to us
            </Link>
          </div>

          {/* Mono signature divider */}
          <div className="mt-14 flex w-full max-w-[420px] items-center gap-4">
            <span aria-hidden className="h-px flex-1" style={{ background: RULE }} />
            <span
              className="mono"
              style={{
                fontSize: 10,
                fontWeight: 500,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: MUTED,
              }}
            >
              RYSKEX · DIGITAL RISK EXCHANGE
            </span>
            <span aria-hidden className="h-px flex-1" style={{ background: RULE }} />
          </div>
        </div>
      </section>
    </>
  );
}

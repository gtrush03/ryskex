import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import ComplianceBadge from "./_ComplianceBadge";

// ─────────────────────────────────────────────────────────────────────────────
// Section 10 — Compliance band (55vh, ink)
// 4 ComplianceBadge with one-line descriptions on solid ink ground.
// ─────────────────────────────────────────────────────────────────────────────

const INK_GROUND = "#0B0F1E";
const DEEP = "#050814";
const ON_INK = "#F4F1EA";
const MUTED_DARK = "rgba(244,241,234,0.62)";
const GOLD = "#2E9A53";

const sans = "'Geist Variable', Inter, system-ui, sans-serif";
const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

// Minimal hairline glyphs — drawn inline; small, on-dark color inherited.
const STROKE = { stroke: "currentColor", strokeWidth: 1.3, fill: "none" } as const;

const GlyphSOC = (
  <svg width="16" height="16" viewBox="0 0 24 24" {...STROKE}>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);
const GlyphISO = (
  <svg width="16" height="16" viewBox="0 0 24 24" {...STROKE}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17" />
    <path d="M12 3.5c2.5 2.4 4 5.4 4 8.5s-1.5 6.1-4 8.5c-2.5-2.4-4-5.4-4-8.5s1.5-6.1 4-8.5z" />
  </svg>
);
const Glyph144A = (
  <svg width="16" height="16" viewBox="0 0 24 24" {...STROKE}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
    <path d="M3.5 9.5h17" />
    <path d="M7 14h3" />
    <path d="M13 14h4" />
  </svg>
);
const GlyphDFR = (
  <svg width="16" height="16" viewBox="0 0 24 24" {...STROKE}>
    <path d="M4 9l8-5 8 5v9a2 2 0 01-2 2H6a2 2 0 01-2-2V9z" />
    <path d="M9 20v-6h6v6" />
  </svg>
);

const BADGES = [
  {
    code: "SOC 2 · Type II",
    description:
      "Annual independent attestation of security, availability, and confidentiality controls.",
    glyph: GlyphSOC,
  },
  {
    code: "ISO 27001",
    description:
      "Certified information security management system across the platform and operations.",
    glyph: GlyphISO,
  },
  {
    code: "144A · QIB-eligible",
    description:
      "Cell securities are 144A-eligible and offered exclusively to Qualified Institutional Buyers.",
    glyph: Glyph144A,
  },
  {
    code: "Vermont DFR",
    description:
      "Cells domiciled and supervised under Vermont Department of Financial Regulation captive law.",
    glyph: GlyphDFR,
  },
];

export default function Compliance() {
  const reduce = useReducedMotion();
  return (
    <section
      data-section="home-compliance"
      aria-label="Compliance and standards"
      className="relative isolate overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${INK_GROUND} 0%, ${DEEP} 100%)`,
        color: ON_INK,
        paddingTop: 112,
        paddingBottom: 112,
        minHeight: "55vh",
        borderTop: "1px solid rgba(244,241,234,0.08)",
        borderBottom: "1px solid rgba(244,241,234,0.08)",
      }}
    >
      {/* Subtle aurora wash so this doesn't read as flat black */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 12% 110%, rgba(11, 81, 153,0.18) 0%, transparent 55%)," +
            "radial-gradient(circle at 92% -10%, rgba(28, 106, 176,0.10) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <style>{`
        @media (min-width: 1024px) {
          .compliance-h2 { font-size: 44px !important; }
        }
      `}</style>
      <div className="mx-auto max-w-[1320px] px-5 md:px-10 relative">
        {/* Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-14 md:mb-16 max-w-[820px]"
        >
          <div
            style={{
              fontFamily: mono,
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED_DARK,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span
              aria-hidden
              style={{
                width: 5,
                height: 5,
                borderRadius: 999,
                background: GOLD,
                boxShadow: `0 0 10px ${GOLD}`,
              }}
            />
            Compliance · controls
          </div>
          <h2
            className="serif-display compliance-h2"
            style={{
              marginTop: 18,
              fontSize: 32,
              lineHeight: 1.08,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: ON_INK,
              maxWidth: "22ch",
            }}
          >
            Built to the standards your compliance team requires.
          </h2>
          <p
            style={{
              marginTop: 16,
              fontFamily: sans,
              fontSize: 17,
              lineHeight: 1.55,
              color: ON_INK,
              opacity: 0.78,
              maxWidth: "52ch",
            }}
          >
            Every cell, settlement and record is built to pass institutional
            review. Audit artifacts are produced as standard, not on request.
          </p>
        </motion.div>

        {/* Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {BADGES.map((b, i) => (
            <motion.div
              key={b.code}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
            >
              <ComplianceBadge
                code={b.code}
                description={b.description}
                glyph={b.glyph}
                onInk
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

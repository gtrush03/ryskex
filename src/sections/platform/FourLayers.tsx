import { motion } from "framer-motion";
import { EASE } from "../../lib/motion";
import StatusPill from "@/components/ui/StatusPill";
import { Container, Eyebrow } from "@/components/ui/Container";

// ─────────────────────────────────────────────────────────────────────────────
// Architecture detail — 4 stacked subsections, one per layer.
// Each: hero text LEFT (5) + visual mockup RIGHT (7). Alternating ground.
// Paper for product detail. Padding 96/96 per subsection.
// ─────────────────────────────────────────────────────────────────────────────

type Pill = "live" | "settled" | "trigger" | "planned";

type Layer = {
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  features: { k: string; v: string }[];
  pill: Pill;
  accent: string;   // headline-rule + dot accent
  visual: "cell" | "trigger" | "match" | "rail";
};

const LAYERS: Layer[] = [
  {
    index: "01",
    eyebrow: "LAYER 01 · RISK STRUCTURING",
    title: "Sponsored cells in Vermont. Ring-fenced and ready on commit.",
    body:
      "Each programme lives inside its own protected cell company — ISDA-compatible, audit-ready, separately collateralised. We sponsor the captive; you bring the exposure and the mandate.",
    features: [
      { k: "Domicile", v: "Vermont DFR" },
      { k: "Vehicle", v: "Sponsored cell" },
      { k: "Wrappers", v: "ISDA · PPU · 144A" },
      { k: "Spin-up", v: "< 10 business days" },
    ],
    pill: "live",
    accent: "#0B5199", // cobalt
    visual: "cell",
  },
  {
    index: "02",
    eyebrow: "LAYER 02 · DATA & TRIGGERS",
    title: "Parametric logic written against measurable, auditable feeds.",
    body:
      "Pre-agreed thresholds, machine-readable. Three-of-N oracle attestation across independent data providers. No claims theatre — the trigger either fires or it doesn't.",
    features: [
      { k: "Oracle set", v: "3-of-N attestation" },
      { k: "Feeds", v: "Audited indices" },
      { k: "Latency", v: "< 4 hours" },
      { k: "Verification", v: "On-chain · time-stamped" },
    ],
    pill: "trigger",
    accent: "#E89B2C", // warning amber
    visual: "trigger",
  },
  {
    index: "03",
    eyebrow: "LAYER 03 · RISK TRANSFER",
    title: "Direct connection between cedents and institutional capital.",
    body:
      "Tokenised participation rights matched on-chain. ILS funds, pension mandates, ESG allocators — counterparties verified, KYC-cleared, fully disclosed.",
    features: [
      { k: "Counterparties", v: "Insurers · Reinsurers" },
      { k: "Match", v: "On-chain order book" },
      { k: "Rail", v: "Redbelly L1" },
      { k: "Disclosure", v: "Full · pre-trade" },
    ],
    pill: "live",
    accent: "#1FA971", // sage success
    visual: "match",
  },
  {
    index: "04",
    eyebrow: "LAYER 04 · CAPITAL LAYER",
    title: "Structured for 144A-grade distribution, settled in 48 hours.",
    body:
      "Cleared on Redbelly's compliance-native L1. Institutional rails, no retail mixing, complete audit trail. From trigger event to wired capital inside the SLA, every time.",
    features: [
      { k: "Distribution", v: "144A-eligible" },
      { k: "Takers", v: "ILS · Pension · ESG" },
      { k: "Settlement", v: "48h SLA" },
      { k: "Network", v: "Redbelly · compliance L1" },
    ],
    pill: "settled",
    accent: "#2E9A53", // gold
    visual: "rail",
  },
];

// Mini visual mockups — each one is a small product-clarity diagram in HTML.
// They're tuned to read as "a real RYSKEX surface" without duplicating the
// big UIMockupSettlement (which lives in the deep-dive below).
function LayerVisual({ kind, accent }: { kind: Layer["visual"]; accent: string }) {
  const PAPER = "#F4F1EA";
  const RULE = "#D4CCBC";
  const INK = "#0B0F1E";
  const MUTED = "#6B7384";
  const mono =
    '"Geist Mono Variable", ui-monospace, SFMono-Regular, Menlo, monospace';

  if (kind === "cell") {
    // Cell record card
    return (
      <div
        style={{
          width: "100%",
          background: PAPER,
          border: `1px solid ${RULE}`,
          borderRadius: 24,
          padding: 24,
          color: INK,
          boxShadow: "0 24px 60px -28px rgba(11,15,30,0.20)",
        }}
      >
        <div className="flex items-center justify-between">
          <div
            style={{
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            Cell · RX-CYB-EU-26 · Sponsored
          </div>
          <StatusPill status="live" />
        </div>
        <div
          className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3"
          style={{ paddingTop: 16, borderTop: `1px solid ${RULE}` }}
        >
          {[
            ["Notional", "$24.6m"],
            ["Domicile", "Vermont"],
            ["Wrapper", "ISDA · 144A"],
            ["Inception", "2026-04-21"],
            ["Collateral", "USDC · 100%"],
            ["Status", "Bound"],
          ].map(([k, v]) => (
            <div key={k as string}>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: MUTED,
                  marginBottom: 4,
                }}
              >
                {k}
              </div>
              <div style={{ fontFamily: mono, fontSize: 14, color: INK }}>
                {v}
              </div>
            </div>
          ))}
        </div>
        <div
          className="mt-5 flex items-center justify-between"
          style={{ paddingTop: 14, borderTop: `1px solid ${RULE}` }}
        >
          <span
            style={{
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            CELL · 0x82a…3f1
          </span>
          <span
            style={{
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: accent,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              aria-hidden
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                background: accent,
              }}
            />
            Ring-fenced
          </span>
        </div>
      </div>
    );
  }

  if (kind === "trigger") {
    // Trigger logic block — code-style
    return (
      <div
        style={{
          width: "100%",
          background: "#0B0F1E",
          border: `1px solid rgba(244,241,234,0.10)`,
          borderRadius: 24,
          padding: 24,
          color: "#F4F1EA",
          fontFamily: mono,
          fontSize: 13,
          lineHeight: 1.7,
          boxShadow: "0 24px 60px -28px rgba(11,15,30,0.35)",
        }}
      >
        <div className="flex items-center justify-between">
          <span
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(244,241,234,0.5)",
            }}
          >
            TRIGGER · RX-NAT-FL-24
          </span>
          <StatusPill status="trigger" />
        </div>
        <pre
          style={{
            margin: "20px 0 0",
            background: "transparent",
            color: "#F4F1EA",
            fontFamily: mono,
            fontSize: 13,
            whiteSpace: "pre",
            overflowX: "auto",
          }}
        >
{`if (
  hurricane.category >= 4
  && landfall.region === "FL"
  && oracle.quorum >= 3
) {
  cell.settle(notional);
}`}
        </pre>
        <div
          className="mt-5 grid grid-cols-3 gap-3"
          style={{ paddingTop: 16, borderTop: `1px solid rgba(244,241,234,0.10)` }}
        >
          {[
            ["CHAINLINK", "READY"],
            ["PYTH", "READY"],
            ["UMA", "READY"],
          ].map(([k, v]) => (
            <div key={k as string}>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: "0.18em",
                  color: "rgba(244,241,234,0.5)",
                }}
              >
                {k}
              </div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  color: accent,
                  marginTop: 2,
                }}
              >
                ● {v}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "match") {
    // Order-book match visualization
    const rows = [
      { side: "Cedent", party: "Munich Re America", amt: "$24.6m", color: "#0B5199" },
      { side: "Capital", party: "Aon ILS Fund III", amt: "$12.3m", color: "#1FA971" },
      { side: "Capital", party: "Vermont Pension", amt: "$8.2m", color: "#1FA971" },
      { side: "Capital", party: "ESG Allocator IV", amt: "$4.1m", color: "#1FA971" },
    ];
    return (
      <div
        style={{
          width: "100%",
          background: PAPER,
          border: `1px solid ${RULE}`,
          borderRadius: 24,
          padding: 24,
          color: INK,
          boxShadow: "0 24px 60px -28px rgba(11,15,30,0.20)",
        }}
      >
        <div className="flex items-center justify-between">
          <span
            style={{
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            Match · Order book · 2026-04-21
          </span>
          <StatusPill status="settled" />
        </div>
        <div className="mt-5">
          {rows.map((r, i) => (
            <div
              key={r.party}
              className="grid grid-cols-12 items-center gap-3 py-3"
              style={{
                borderTop: i === 0 ? `1px solid ${RULE}` : `1px solid ${RULE}`,
                borderBottom: i === rows.length - 1 ? `1px solid ${RULE}` : "none",
              }}
            >
              <div
                className="col-span-3"
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: r.color,
                }}
              >
                <span
                  aria-hidden
                  className="inline-block mr-2"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: r.color,
                  }}
                />
                {r.side}
              </div>
              <div className="col-span-6" style={{ fontSize: 14, color: INK }}>
                {r.party}
              </div>
              <div
                className="col-span-3 text-right"
                style={{
                  fontFamily: mono,
                  fontSize: 14,
                  color: INK,
                  letterSpacing: "-0.005em",
                }}
              >
                {r.amt}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span
            style={{
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            Cleared · 14:08 UTC
          </span>
          <span
            style={{
              fontFamily: mono,
              fontSize: 12,
              color: INK,
              letterSpacing: "-0.005em",
            }}
          >
            Σ $24.6m matched
          </span>
        </div>
      </div>
    );
  }

  // rail — capital wire / block confirmation
  return (
    <div
      style={{
        width: "100%",
        background: PAPER,
        border: `1px solid ${RULE}`,
        borderRadius: 24,
        padding: 24,
        color: INK,
        boxShadow: "0 24px 60px -28px rgba(11,15,30,0.20)",
      }}
    >
      <div className="flex items-center justify-between">
        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          Wire · Redbelly L1 · Final
        </span>
        <StatusPill status="settled" />
      </div>

      {/* Timeline */}
      <div className="mt-6 space-y-4">
        {[
          { t: "T+00h", label: "Trigger event", value: "Cat-4 landfall", done: true },
          { t: "T+12h", label: "Oracle quorum", value: "3-of-3 attested", done: true },
          { t: "T+24h", label: "Match cleared", value: "$24.6m bound", done: true },
          { t: "T+43h", label: "Capital wired", value: "USDC · cedent", done: true },
        ].map((step, i, arr) => (
          <div key={step.t} className="flex items-start gap-4">
            <div
              className="flex flex-col items-center"
              style={{ minWidth: 12, marginTop: 4 }}
            >
              <span
                aria-hidden
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: step.done ? accent : "transparent",
                  border: `1px solid ${step.done ? accent : RULE}`,
                }}
              />
              {i < arr.length - 1 && (
                <span
                  aria-hidden
                  style={{
                    width: 1,
                    flex: 1,
                    minHeight: 20,
                    background: RULE,
                    marginTop: 4,
                  }}
                />
              )}
            </div>
            <div className="flex-1 grid grid-cols-12 gap-3 items-baseline">
              <span
                className="col-span-3"
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: MUTED,
                }}
              >
                {step.t}
              </span>
              <span className="col-span-5" style={{ fontSize: 14, color: INK }}>
                {step.label}
              </span>
              <span
                className="col-span-4 text-right"
                style={{
                  fontFamily: mono,
                  fontSize: 12,
                  color: INK,
                  letterSpacing: "0.02em",
                }}
              >
                {step.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div
        className="mt-6 flex items-center justify-between"
        style={{ paddingTop: 14, borderTop: `1px solid ${RULE}` }}
      >
        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          Block · #4,182,309
        </span>
        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: accent,
          }}
        >
          ● Finalized
        </span>
      </div>
    </div>
  );
}

export default function FourLayers() {
  return (
    <section
      data-section="platform-architecture"
      data-density="airy"
      className="bg-paper text-ink"
    >
      {/* Section header — paper ground */}
      <div style={{ paddingTop: 128, paddingBottom: 48 }}>
        <Container size="default">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="max-w-[720px]"
          >
            <Eyebrow>ARCHITECTURE</Eyebrow>
            <h2
              className="serif-display mt-5 text-[32px] md:text-[42px] lg:text-[48px]"
              style={{
                lineHeight: 1.05,
                letterSpacing: "-0.022em",
                fontWeight: 400,
                color: "#0B0F1E",
                maxWidth: "18ch",
              }}
            >
              Four layers. One exchange.
            </h2>
            <p
              className="sans mt-5"
              style={{
                fontSize: 18,
                lineHeight: 1.55,
                color: "#3F4658",
                maxWidth: "60ch",
                letterSpacing: "-0.005em",
              }}
            >
              From peril definition to capital release — each layer is independently
              auditable, swappable, and instrumented. We sponsor the cells, encode
              the triggers, run the match, and clear the settlement.
            </p>
          </motion.div>
        </Container>
      </div>

      {/* 4 stacked layer detail subsections — alternate light/dark card grounds */}
      {LAYERS.map((layer, i) => {
        const reversed = i % 2 === 1; // alternate L/R placement
        const isDark = i % 2 === 1;
        const subBg = isDark ? "#0B2F52" : "#F4F0E8";
        const subText = isDark ? "#F4F1EA" : "#0B0F1E";
        const subMuted = isDark ? "rgba(244,241,234,0.62)" : "#3F4658";
        const subRule = isDark ? "rgba(244,241,234,0.10)" : "#D4CCBC";
        return (
          <div
            key={layer.index}
            data-subsection={layer.index}
            className="bg-paper"
            style={{ paddingTop: 32, paddingBottom: 32 }}
          >
            <Container size="default">
              <div
                className="nested-card"
                style={{
                  background: subBg,
                  color: subText,
                  padding: "clamp(32px, 6vw, 72px) clamp(20px, 5vw, 56px)",
                  border: isDark ? "none" : "1px solid #D4CCBC",
                }}
              >
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-12 items-center ${reversed ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                {/* LEFT — copy (5 cols) */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="lg:col-span-5"
                >
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      aria-hidden
                      style={{
                        display: "inline-block",
                        width: 24,
                        height: 1,
                        background: layer.accent,
                      }}
                    />
                    <span
                      className="mono uppercase font-medium"
                      style={{
                        fontSize: 11,
                        letterSpacing: "0.18em",
                        color: layer.accent,
                      }}
                    >
                      {layer.eyebrow}
                    </span>
                  </div>

                  <h3
                    className="serif-display mt-5 text-[28px] md:text-[32px] lg:text-[36px]"
                    style={{
                      lineHeight: 1.1,
                      letterSpacing: "-0.018em",
                      fontWeight: 400,
                      color: subText,
                      maxWidth: "20ch",
                    }}
                  >
                    {layer.title}
                  </h3>

                  <p
                    className="sans mt-5"
                    style={{
                      fontSize: 16,
                      lineHeight: 1.6,
                      color: subMuted,
                      maxWidth: "52ch",
                    }}
                  >
                    {layer.body}
                  </p>

                  {/* Key-value list */}
                  <dl
                    className="mt-7"
                    style={{ borderTop: `1px solid ${subRule}` }}
                  >
                    {layer.features.map((f) => (
                      <div
                        key={f.k}
                        className="flex items-baseline justify-between py-3"
                        style={{ borderBottom: `1px solid ${subRule}` }}
                      >
                        <dt
                          className="mono uppercase font-medium"
                          style={{
                            fontSize: 11,
                            letterSpacing: "0.18em",
                            color: subMuted,
                          }}
                        >
                          {f.k}
                        </dt>
                        <dd
                          className="mono"
                          style={{
                            fontSize: 13,
                            color: subText,
                            letterSpacing: "0.02em",
                          }}
                        >
                          {f.v}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6">
                    <StatusPill status={layer.pill} />
                  </div>
                </motion.div>

                {/* RIGHT — visual mockup (7 cols) */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
                  className="lg:col-span-7"
                >
                  <LayerVisual kind={layer.visual} accent={layer.accent} />
                </motion.div>
              </div>
              </div>
            </Container>
          </div>
        );
      })}
    </section>
  );
}

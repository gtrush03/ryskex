import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { EASE } from "../../lib/motion";
import { UIMockupSettlement } from "@/components/visuals";

// ─────────────────────────────────────────────────────────────────────────────
// Section 04 — Three-layer product showcase
// 3 stacked subsections (Cells / Triggers / Settlement), each ~60vh.
// LEFT or RIGHT alternation. Header above the 3 with section title.
// ─────────────────────────────────────────────────────────────────────────────

const COBALT = "#0B5199";
const VIOLET = "#1C6AB0";
const CYAN = "#2E9A53";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const GOLD = "#2E9A53";
const SAGE = "#1FA971";
const PAPER = "#F4F1EA";
const MIST = "#E8E4DA";

const sans = "'Geist Variable', Inter, system-ui, sans-serif";
const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

// ── Cell record mockup (subsection A) ───────────────────────────────────────
function CellRecord() {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 560,
        background: PAPER,
        border: `1px solid ${RULE}`,
        borderRadius: 12,
        overflow: "hidden",
        fontFamily: sans,
        boxShadow: "0 30px 70px -32px rgba(11,15,30,0.35)",
      }}
    >
      {/* Browser bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 16px",
          borderBottom: `1px solid ${RULE}`,
        }}
      >
        <div style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              aria-hidden
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                border: `1px solid ${RULE}`,
              }}
            />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            textAlign: "center",
            fontFamily: mono,
            fontSize: 11,
            color: MUTED,
            letterSpacing: "0.04em",
          }}
        >
          ryskex.ai/cells/RX-NAT-FL-24
        </div>
        <div
          style={{
            fontFamily: mono,
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: COBALT,
            border: `1px solid ${COBALT}`,
            padding: "4px 10px",
            borderRadius: 999,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span
            aria-hidden
            style={{ width: 6, height: 6, borderRadius: 999, background: COBALT }}
          />
          Live
        </div>
      </div>

      {/* Header */}
      <div style={{ padding: "22px 24px 14px" }}>
        <div
          style={{
            fontFamily: mono,
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
            marginBottom: 8,
          }}
        >
          Cell · RX-NAT-FL-24 · Vermont DFR
        </div>
        <div
          className="serif-display"
          style={{
            fontSize: 24,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            color: INK,
          }}
        >
          Florida hurricane parametric
        </div>
      </div>

      {/* Capacity ring */}
      <div
        style={{
          margin: "8px 24px 20px",
          padding: "16px",
          border: `1px solid ${RULE}`,
          borderRadius: 8,
          background: "rgba(11, 81, 153,0.04)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: MUTED,
              fontWeight: 500,
            }}
          >
            Capacity committed
          </span>
          <span
            style={{
              fontFamily: mono,
              fontSize: 12,
              fontWeight: 600,
              color: INK,
              letterSpacing: "0.04em",
            }}
          >
            $48.2M / $60M
          </span>
        </div>
        <div
          style={{
            height: 6,
            borderRadius: 999,
            background: RULE,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "80%",
              height: "100%",
              background: `linear-gradient(90deg, ${COBALT}, ${VIOLET})`,
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 10,
            fontFamily: mono,
            fontSize: 10,
            color: MUTED,
            letterSpacing: "0.06em",
          }}
        >
          <span>4 cedents · 7 capital LPs</span>
          <span>commits close T-7d</span>
        </div>
      </div>

      {/* Rows */}
      <div style={{ borderTop: `1px solid ${RULE}` }}>
        {[
          ["DOMICILE", "Vermont · Series LLC"],
          ["TRIGGER", "USGS Cat ≥ 4 landfall"],
          ["ORACLE SET", "Chainlink · Pyth · UMA"],
          ["MATURITY", "2026-11-30 (180d)"],
        ].map(([k, v], i) => (
          <div
            key={k}
            style={{
              display: "grid",
              gridTemplateColumns: "140px 1fr",
              padding: "11px 24px",
              borderBottom: i === 3 ? "none" : `1px solid ${RULE}`,
              alignItems: "baseline",
            }}
          >
            <div
              style={{
                fontFamily: mono,
                fontSize: 10,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: MUTED,
              }}
            >
              {k}
            </div>
            <div
              style={{
                fontFamily: mono,
                fontSize: 13,
                fontWeight: 500,
                color: INK,
                letterSpacing: "-0.005em",
              }}
            >
              {v}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Trigger logic visual (subsection B) ─────────────────────────────────────
function TriggerLogic() {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 620,
        background: INK,
        border: `1px solid rgba(244,241,234,0.10)`,
        borderRadius: 12,
        padding: "28px 32px",
        fontFamily: mono,
        color: "#F4F1EA",
        boxShadow: "0 40px 80px -32px rgba(11,15,30,0.55)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* aurora glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 80% 0%, rgba(11, 81, 153,0.20) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative" }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(244,241,234,0.55)",
            fontWeight: 500,
            marginBottom: 18,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>trigger.ts · /cells/RX-NAT-FL-24</span>
          <span style={{ color: SAGE }}>● compiled</span>
        </div>

        <pre
          style={{
            margin: 0,
            fontFamily: "inherit",
            fontSize: 13,
            lineHeight: 1.75,
            color: "#F4F1EA",
            letterSpacing: 0,
          }}
        >
{`if `}<span style={{ color: CYAN }}>hurricane</span>{`.`}<span style={{ color: "#6E9CC8" }}>category</span>{` >= `}<span style={{ color: GOLD }}>4</span>{` and
   `}<span style={{ color: CYAN }}>hurricane</span>{`.`}<span style={{ color: "#6E9CC8" }}>landfall</span>{`("FL") {
     attest: [`}<span style={{ color: GOLD }}>"chainlink"</span>{`, `}<span style={{ color: GOLD }}>"pyth"</span>{`, `}<span style={{ color: GOLD }}>"uma"</span>{`],
     `}<span style={{ color: SAGE }}>settle</span>{`: notional,
     `}<span style={{ color: SAGE }}>finality</span>{`: `}<span style={{ color: GOLD }}>48</span>{`h
}`}
        </pre>

        <div
          style={{
            marginTop: 24,
            paddingTop: 18,
            borderTop: "1px solid rgba(244,241,234,0.10)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 16,
          }}
        >
          {[
            { label: "ATTESTORS", value: "3 / 3", color: SAGE },
            { label: "WINDOW", value: "12h", color: COBALT },
            { label: "GAS PER SETTLE", value: "≤ $0.04", color: "#F4F1EA" },
          ].map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(244,241,234,0.55)",
                  marginBottom: 6,
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: s.color,
                  letterSpacing: 0,
                }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Section header ──────────────────────────────────────────────────────────
function Header() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="mx-auto max-w-[1320px] px-6 md:px-10 text-center"
      style={{ marginBottom: 96 }}
    >
      <div
        style={{
          fontFamily: mono,
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: MUTED,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          aria-hidden
          style={{ width: 5, height: 5, borderRadius: 999, background: GOLD }}
        />
        Architecture · L1 — L3
      </div>
      <h2
        className="serif-display"
        style={{
          marginTop: 18,
          fontSize: 48,
          lineHeight: 1.08,
          letterSpacing: "-0.022em",
          fontWeight: 400,
          color: INK,
          maxWidth: "20ch",
          marginInline: "auto",
        }}
      >
        Three layers. One exchange.
      </h2>
      <p
        style={{
          marginTop: 18,
          fontFamily: sans,
          fontSize: 18,
          lineHeight: 1.55,
          color: "#3F4658",
          maxWidth: "58ch",
          marginInline: "auto",
        }}
      >
        Cells hold the risk. Triggers fire the contract. Settlement moves
        capital in 48 hours. Each layer is auditable and runs in production
        today.
      </p>
    </motion.div>
  );
}

// ── Generic split-row for each layer ────────────────────────────────────────
function LayerRow({
  index,
  eyebrow,
  title,
  body,
  bullets,
  visual,
  reverse,
  ground = "paper",
}: {
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  visual: React.ReactNode;
  reverse?: boolean;
  ground?: "paper" | "mist";
}) {
  const reduce = useReducedMotion();
  return (
    <div
      style={{
        background: ground === "mist" ? MIST : PAPER,
        borderTop: `1px solid ${RULE}`,
        paddingTop: 112,
        paddingBottom: 112,
        minHeight: "60vh",
      }}
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
            reverse ? "lg:[direction:rtl]" : ""
          }`}
        >
          {/* TEXT */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className={`lg:col-span-5 ${reverse ? "lg:[direction:ltr]" : ""}`}
          >
            <div
              style={{
                fontFamily: mono,
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: MUTED,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 999,
                  border: `1px solid ${COBALT}`,
                  background: "transparent",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: COBALT,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 0,
                }}
              >
                {index}
              </span>
              {eyebrow}
            </div>

            <h3
              className="serif-display"
              style={{
                marginTop: 22,
                fontSize: 36,
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                fontWeight: 400,
                color: INK,
                maxWidth: "18ch",
              }}
            >
              {title}
            </h3>

            <p
              style={{
                marginTop: 16,
                fontFamily: sans,
                fontSize: 17,
                lineHeight: 1.55,
                color: "#3F4658",
                maxWidth: "44ch",
              }}
            >
              {body}
            </p>

            <ul
              style={{
                marginTop: 28,
                listStyle: "none",
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {bullets.map((b) => (
                <li
                  key={b}
                  style={{
                    display: "flex",
                    gap: 12,
                    fontSize: 15,
                    lineHeight: 1.55,
                    color: "#3F4658",
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      marginTop: 9,
                      width: 12,
                      height: 1,
                      background: COBALT,
                      flexShrink: 0,
                    }}
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/platform"
              style={{
                marginTop: 28,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: sans,
                fontSize: 14,
                fontWeight: 500,
                color: COBALT,
              }}
            >
              <span style={{ borderBottom: `1px solid ${COBALT}` }}>
                Explore the layer
              </span>
              <span aria-hidden>→</span>
            </Link>
          </motion.div>

          {/* VISUAL */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className={`lg:col-span-7 flex ${
              reverse ? "lg:[direction:ltr] lg:justify-start" : "lg:justify-end"
            }`}
          >
            {visual}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function LayerShowcase() {
  return (
    <section
      data-section="home-layers"
      style={{ paddingTop: 112 }}
      aria-label="Three-layer product showcase"
    >
      <Header />

      <LayerRow
        index="L1"
        eyebrow="The Cell"
        title="Sponsored cells in Vermont. Ready on commit."
        body="A protected cell is a fenced balance sheet — domiciled, regulated, and ringfenced from every other cell on the exchange. Spin one up in days, not quarters."
        bullets={[
          "Series LLC structure under Vermont DFR captive law",
          "Single peril, single cedent, single capital stack — fully isolated",
          "144A-eligible securities issued from the cell on close",
        ]}
        visual={<CellRecord />}
        ground="paper"
      />

      <LayerRow
        index="L2"
        eyebrow="The Trigger"
        title="Parametric logic, attested by three oracles."
        body="The contract fires when measurable conditions are met — wind speed, ground motion, basis points, attack vectors. Three independent oracle networks attest. No claims adjuster, no dispute, no delay."
        bullets={[
          "Trigger logic compiled and signed before issuance",
          "Chainlink + Pyth + UMA — three-of-three attestation required",
          "Average finality window: 12 hours from event",
        ]}
        visual={<TriggerLogic />}
        reverse
        ground="mist"
      />

      <LayerRow
        index="L3"
        eyebrow="The Settlement"
        title="Capital moves in 48 hours, on chain, with receipts."
        body="When the trigger fires, the settlement function executes. USDC moves from cell to cedent on Redbelly L1 with finality. A regulator-readable record is published immediately."
        bullets={[
          "USDC native — no FX, no wires, no Fedwire window",
          "Block-level receipts for every leg of the settlement",
          "Vermont DFR reporting auto-generated from chain state",
        ]}
        visual={<UIMockupSettlement />}
        ground="paper"
      />
    </section>
  );
}

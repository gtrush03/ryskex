import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";

// ─────────────────────────────────────────────────────────────────────────────
// Section 09 — Partner grid (60vh, paper)
// 4×2 grid of partner cards. Hover state reveals one-line integration role.
// ─────────────────────────────────────────────────────────────────────────────

const COBALT = "#0B5199";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const GOLD = "#2E9A53";
const PAPER = "#F4F1EA";

const sans = "'Geist Variable', Inter, system-ui, sans-serif";
const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

type Partner = {
  name: string;
  role: string;
  category: string;
};

const PARTNERS: Partner[] = [
  { name: "Redbelly", role: "L1 settlement rail · regulator-readable blocks", category: "Infrastructure" },
  { name: "Lloyd’s Lab", role: "Innovation cohort 11 · structuring partner", category: "Market" },
  { name: "ARX Veritas", role: "Parametric meteorology oracle network", category: "Oracle" },
  { name: "VCIA", role: "Vermont Captive Insurance Association", category: "Association" },
  { name: "Vermont DFR", role: "Domicile · captive cell regulation", category: "Regulator" },
  { name: "Munich Re America", role: "Reinsurance capacity · pilot cedent", category: "Reinsurer" },
  { name: "Aon", role: "Broker channel · placement workflow", category: "Broker" },
  { name: "Guy Carpenter", role: "Treaty reinsurance · capital introduction", category: "Broker" },
];

function PartnerCard({ partner, delay }: { partner: Partner; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      className="group relative overflow-hidden"
      style={{
        background: PAPER,
        border: `1px solid ${RULE}`,
        borderRadius: 8,
        padding: 28,
        minHeight: 160,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        cursor: "default",
        transition: "border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = COBALT;
        e.currentTarget.style.boxShadow =
          "0 24px 50px -28px rgba(11, 81, 153,0.22)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = RULE;
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Category tag */}
      <div
        style={{
          fontFamily: mono,
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: MUTED,
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          aria-hidden
          style={{ width: 5, height: 5, borderRadius: 999, background: GOLD }}
        />
        {partner.category}
      </div>

      {/* Name — mono ticker register */}
      <div
        style={{
          fontFamily: mono,
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: INK,
          marginTop: 28,
        }}
      >
        {partner.name}
      </div>

      {/* Role — only visible on hover */}
      <div
        className="absolute inset-0 flex flex-col justify-between pointer-events-none transition-opacity duration-300 ease-out opacity-0 group-hover:opacity-100"
        style={{
          padding: 28,
          background: PAPER,
          borderRadius: 8,
        }}
      >
        <div
          style={{
            fontFamily: mono,
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: COBALT,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            aria-hidden
            style={{ width: 5, height: 5, borderRadius: 999, background: COBALT }}
          />
          {partner.category}
        </div>
        <div>
          <div
            style={{
              fontFamily: mono,
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: INK,
              marginBottom: 10,
            }}
          >
            {partner.name}
          </div>
          <div
            style={{
              fontFamily: sans,
              fontSize: 14,
              lineHeight: 1.5,
              color: "#3F4658",
            }}
          >
            {partner.role}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function PartnerGrid() {
  const reduce = useReducedMotion();
  return (
    <section
      data-section="home-partners"
      className="bg-paper"
      style={{ paddingTop: 128, paddingBottom: 128, minHeight: "60vh" }}
      aria-label="Integrated partner network"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-14 md:mb-16"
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
            Integrated with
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
              maxWidth: "24ch",
            }}
          >
            An exchange is a network. Here is the network.
          </h2>
        </motion.div>

        {/* 4×2 grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {PARTNERS.map((p, i) => (
            <PartnerCard key={p.name} partner={p} delay={i * 0.04} />
          ))}
        </div>
      </div>
    </section>
  );
}

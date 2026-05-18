import { motion } from "framer-motion";
import type { ComponentType, SVGProps } from "react";
import { EASE } from "../../lib/motion";
import StatusPill from "@/components/ui/StatusPill";
import { Container, Eyebrow } from "@/components/ui/Container";
import {
  IconPolitical,
  IconReputation,
  IconInnovation,
  IconCyber,
  IconClimate,
  IconEquity,
} from "@/components/visuals";

// ─────────────────────────────────────────────────────────────────────────────
// Peril taxonomy — paper ground, 6 cards in 3×2 grid.
// PRICE: Political · Reputation · Innovation · Cyber · Climate · Equity.
// Accent colors rotate: cobalt / sage / warning / gold / cobalt-300 / violet.
// ─────────────────────────────────────────────────────────────────────────────

type PerilStatus = "live" | "settled" | "trigger" | "planned";
type IconCmp = ComponentType<{ size?: number } & SVGProps<SVGSVGElement>>;

type Peril = {
  letter: string;
  name: string;
  description: string;
  status: PerilStatus;
  example: string;
  Icon: IconCmp;
  accent: string;
  ground: string; // accent at 8% for icon chip
};

// Cobalt #0B5199 · sage success #1FA971 · warning #E89B2C · gold #2E9A53
const PERILS: Peril[] = [
  {
    letter: "P",
    name: "Political",
    description:
      "Sovereign action, sanctions, expropriation. Parametric against measurable policy events and sanction-list snapshots.",
    status: "trigger",
    example: "Sanction-list freeze · 24h trigger",
    Icon: IconPolitical,
    accent: "#E89B2C", // warning
    ground: "rgba(232,155,44,0.10)",
  },
  {
    letter: "R",
    name: "Reputation",
    description:
      "Crisis-driven equity drawdowns and headline-volatility coverage indexed to GDELT media signal and IV floors.",
    status: "live",
    example: "GDELT × volatility floor",
    Icon: IconReputation,
    accent: "#0B5199", // cobalt
    ground: "rgba(11, 81, 153,0.08)",
  },
  {
    letter: "I",
    name: "Innovation",
    description:
      "Capex write-downs from product launch failure or regulatory rejection — pre-priced against milestone calendars.",
    status: "planned",
    example: "EMA non-approval window",
    Icon: IconInnovation,
    accent: "#2E9A53", // gold
    ground: "rgba(46, 154, 83,0.12)",
  },
  {
    letter: "C",
    name: "Cyber",
    description:
      "Parametric cyber: incident severity, dwell-time, and verified breach attestation against PCyCO indices.",
    status: "live",
    example: "PCyCO · breach attestation",
    Icon: IconCyber,
    accent: "#0B5199", // cobalt
    ground: "rgba(11, 81, 153,0.08)",
  },
  {
    letter: "C",
    name: "Climate",
    description:
      "Cat-bond-style triggers — windspeed, rainfall, temperature anomaly, sovereign hurricane and wildfire indices.",
    status: "settled",
    example: "Arx Veritas · climate cell",
    Icon: IconClimate,
    accent: "#1FA971", // sage success
    ground: "rgba(31,169,113,0.10)",
  },
  {
    letter: "E",
    name: "Equity",
    description:
      "Tail-risk parametric on indexed drawdowns, currency moves, and ESG-shock baskets across capital structures.",
    status: "trigger",
    example: "ESG-shock basket · indexed drawdown",
    Icon: IconEquity,
    accent: "#E89B2C", // warning
    ground: "rgba(232,155,44,0.10)",
  },
];

export default function PerilCatalog() {
  return (
    <section
      data-section="platform-peril-catalog"
      data-density="airy"
      className="bg-paper text-ink py-20 lg:py-32"
    >
      <Container size="default">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-[720px]"
        >
          <Eyebrow>PERIL TAXONOMY · PRICE</Eyebrow>
          <h2
            className="serif-display mt-5 text-[32px] lg:text-[48px]"
            style={{
              lineHeight: 1.05,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: "#0B0F1E",
              maxWidth: "20ch",
            }}
          >
            Six categories. One framework.
          </h2>
          <p
            className="sans mt-5 text-[16px] lg:text-[18px]"
            style={{
              lineHeight: 1.55,
              color: "#3F4658",
              maxWidth: "60ch",
              letterSpacing: "-0.005em",
            }}
          >
            Political · Reputation · Innovation · Cyber · Climate · Equity. Each
            peril is parametrised against measurable, auditable data feeds.
          </p>
        </motion.div>

        {/* 3 × 2 grid */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PERILS.map((p) => {
            const Icon = p.Icon;
            return (
              <motion.article
                key={`${p.letter}-${p.name}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: EASE }}
                className="card-halo group flex flex-col p-6 lg:p-7"
                style={{
                  background: "#F4F1EA",
                  border: "1px solid #D4CCBC",
                  borderRadius: 12,
                }}
              >
                {/* Top — icon chip + index + pill */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex items-center justify-center rounded-[10px]"
                      style={{
                        width: 44,
                        height: 44,
                        background: p.ground,
                        color: p.accent,
                      }}
                    >
                      <Icon size={22} />
                    </span>
                    <span
                      className="mono uppercase font-medium"
                      style={{
                        fontSize: 11,
                        letterSpacing: "0.18em",
                        color: p.accent,
                      }}
                    >
                      [{p.letter}]
                    </span>
                  </div>
                  <StatusPill status={p.status} />
                </div>

                {/* Name */}
                <h3
                  className="serif-display mt-6"
                  style={{
                    fontSize: 28,
                    lineHeight: 1.1,
                    letterSpacing: "-0.018em",
                    fontWeight: 400,
                    color: "#0B0F1E",
                  }}
                >
                  {p.name}
                </h3>

                {/* Description */}
                <p
                  className="sans mt-3"
                  style={{
                    fontSize: 15,
                    lineHeight: 1.55,
                    color: "#3F4658",
                  }}
                >
                  {p.description}
                </p>

                {/* Spacer to push example to bottom */}
                <div className="flex-1" />

                {/* Hairline + example */}
                <div
                  className="my-5"
                  style={{ height: 1, background: "#D4CCBC" }}
                />
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className="mono uppercase font-medium"
                    style={{
                      fontSize: 10,
                      letterSpacing: "0.18em",
                      color: "#6B7384",
                    }}
                  >
                    EXAMPLE
                  </span>
                  <span
                    className="mono text-right"
                    style={{
                      fontSize: 12,
                      color: "#0B0F1E",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {p.example}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

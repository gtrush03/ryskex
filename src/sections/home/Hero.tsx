import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { EASE } from "../../lib/motion";
import { IMG } from "@/lib/assets";

// ─────────────────────────────────────────────────────────────────────────────
// Section 02 — Hero (photo-overlay).
//
//   Desktop (≥1024px): photo well ~88vh. Cream card down the LEFT (copy only).
//                       Stat figures float on the RIGHT of the photo, in white,
//                       animated in with a stagger.
//   Mobile  (<1024px):  shorter photo well with the stat row across its base;
//                       cream card in normal flow below.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const ON_INK = "#F4F1EA";
const PAPER = "#F4F1EA";
const RULE = "#D4CCBC";
const BLUE = "#0B5199";

type Stat = { label: string; value: string };
const STATS: Stat[] = [
  { label: "Live cells",  value: "14" },
  { label: "Settlement",  value: "48h" },
  { label: "Capacity",    value: "$1.4B" },
  { label: "Settled YTD", value: "$612M" },
];

const PROVENANCE = "LLOYD'S LAB · VERMONT CAPTIVE · REDBELLY L1 · 144A-ELIGIBLE";

// Small local media-query hook — no shared file edits.
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true,
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return isDesktop;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();

  // ── Cream copy card (left) — eyebrow → h1 → dek → CTA, provenance at base ──
  const card = (
    <motion.div
      initial={reduce ? false : { opacity: 0, x: isDesktop ? -16 : 0, y: isDesktop ? 8 : 12 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      style={
        isDesktop
          ? {
              position: "absolute",
              top: 40,
              bottom: 40,
              left: 40,
              width: "min(560px, calc(100% - 80px))",
              background: PAPER,
              border: `1px solid ${RULE}`,
              borderRadius: 24,
              padding: "clamp(40px, 4vw, 60px)",
              boxShadow: "0 40px 80px rgba(0,0,0,0.16)",
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 40,
            }
          : {
              position: "relative",
              width: "100%",
              background: PAPER,
              border: `1px solid ${RULE}`,
              borderRadius: 20,
              padding: "32px 22px",
              marginTop: 16,
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }
      }
    >
      {/* ── Top group ── */}
      <div>
        {/* Eyebrow */}
        <div
          className="mono"
          style={{
            fontSize: 11,
            letterSpacing: "0.16em",
            color: "var(--color-muted)",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            aria-hidden
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: BLUE,
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          RYSKEX · INSTITUTIONAL RISK TRANSFER
        </div>

        {/* Headline */}
        <h1
          className="serif-display"
          style={{
            marginTop: isDesktop ? 28 : 18,
            fontSize: isDesktop ? "clamp(42px, 4.6vw, 64px)" : "clamp(30px, 8.4vw, 36px)",
            fontWeight: 500,
            lineHeight: 1.05,
            letterSpacing: "-0.027em",
            color: INK,
          }}
        >
          Cede captive risk.
          <br />
          Settle in 48 hours.
        </h1>

        {/* Dek */}
        <p
          style={{
            marginTop: isDesktop ? 24 : 16,
            fontFamily: "var(--font-sans)",
            fontSize: isDesktop ? 17 : 15,
            lineHeight: 1.55,
            fontWeight: 400,
            color: INK,
            opacity: 0.74,
            letterSpacing: "-0.005em",
            maxWidth: "42ch",
          }}
        >
          RYSKEX is the Digital Risk Exchange — it places captive cell risk
          with insurance, reinsurance and 144A capital markets. Structured
          transfer, settled on the Redbelly L1.
        </p>

        {/* CTA */}
        <div style={{ marginTop: isDesktop ? 32 : 24, display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <Link
            to="/contact"
            className="sans inline-flex items-center gap-2 font-medium rounded-full"
            style={{
              background: INK,
              color: ON_INK,
              padding: "15px 26px",
              fontSize: 15,
              letterSpacing: "-0.005em",
              transition: "background 200ms ease-out",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#050814";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = INK;
            }}
          >
            Request a cell
            <span aria-hidden style={{ opacity: 0.85 }}>→</span>
          </Link>
          <Link
            to="/how-it-works"
            className="sans font-medium"
            style={{
              fontSize: 14,
              color: INK,
              textDecoration: "underline",
              textUnderlineOffset: 6,
              textDecorationThickness: 1,
            }}
          >
            How it works →
          </Link>
        </div>
      </div>

      {/* ── Base — mono provenance strip ── */}
      <div>
        <div style={{ height: 1, background: RULE, marginBottom: 18 }} />
        <div
          className="mono"
          style={{
            fontSize: isDesktop ? 10.5 : 9.5,
            letterSpacing: "0.16em",
            lineHeight: 1.7,
            color: "var(--color-muted)",
          }}
        >
          {PROVENANCE}
        </div>
      </div>
    </motion.div>
  );

  // ── Stat figures — outside the card, white, on/over the photo, animated ──
  const stats = (
    <div
      style={
        isDesktop
          ? {
              position: "absolute",
              right: "clamp(36px, 4%, 64px)",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              gap: 30,
              alignItems: "flex-end",
              textAlign: "right",
            }
          : {
              position: "absolute",
              left: 22,
              bottom: 22,
              zIndex: 2,
              display: "grid",
              gridTemplateColumns: "auto auto",
              rowGap: 16,
              columnGap: 36,
            }
      }
    >
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={reduce ? false : { opacity: 0, x: isDesktop ? 26 : 0, y: isDesktop ? 0 : 12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.35 + i * 0.13 }}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            alignItems: isDesktop ? "flex-end" : "flex-start",
          }}
        >
          <span
            className="ticker tabular"
            style={{
              fontSize: isDesktop ? 40 : 20,
              lineHeight: 1,
              color: "#FFFFFF",
              letterSpacing: "-0.012em",
              textShadow: "0 2px 18px rgba(0,0,0,0.6)",
            }}
          >
            {s.value}
          </span>
          <span
            className="mono"
            style={{
              fontSize: isDesktop ? 10 : 8.5,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.82)",
              textShadow: "0 1px 10px rgba(0,0,0,0.7)",
            }}
          >
            {s.label}
          </span>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section style={{ background: PAPER, padding: isDesktop ? "32px" : "20px" }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          borderRadius: 24,
          overflow: isDesktop ? "hidden" : "visible",
          isolation: "isolate",
        }}
      >
        {/* Photo well */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: isDesktop ? "clamp(760px, 88vh, 980px)" : "clamp(260px, 36vh, 360px)",
            borderRadius: isDesktop ? 24 : 20,
            overflow: "hidden",
          }}
        >
          {/* Photo — institutional architecture */}
          <img
            src={IMG.editorial.cityFinancialDistrict}
            alt="Canary Wharf financial district — institutional capital"
            loading="eager"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
            }}
          />

          {/* Cool scrim — deeper on the right so the white stats read */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(11,15,30,0.34) 0%, rgba(11,15,30,0.12) 46%, rgba(11,15,30,0.46) 100%)",
              zIndex: 1,
            }}
          />

          {/* White animated stat figures — right side of the photo */}
          {stats}

          {/* Desktop: overlay copy card inside the photo well */}
          {isDesktop && card}
        </div>

        {/* Mobile: copy card sits in normal flow below the photo */}
        {!isDesktop && card}
      </div>
    </section>
  );
}

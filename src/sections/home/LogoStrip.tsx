import { useEffect, useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// LogoStrip — Compact partner row (Russian reference adaptation)
// Desktop (≥1024px): single 5-up row of partner pills.
// Mobile  (<1024px): pills wrap to multiple lines — no page sideways scroll.
// Each partner is a pill with hairline border, square monogram + mono wordmark.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const RULE = "#D4CCBC";
const PAPER = "#F4F1EA";
const COBALT = "#0B5199";

type Partner = {
  name: string;
  // 2-char monogram for the icon square
  mark: string;
};

const PARTNERS: Partner[] = [
  { name: "Lloyd's Lab",   mark: "LL" },
  { name: "Munich Re",     mark: "MR" },
  { name: "Aon",           mark: "AO" },
  { name: "Guy Carpenter", mark: "GC" },
  { name: "Redbelly",      mark: "RB" },
];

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

export default function LogoStrip() {
  const isDesktop = useIsDesktop();

  return (
    <section
      data-section="home-trust"
      aria-label="Working across leading insurance and infrastructure markets"
      style={{
        background: "transparent",
        padding: isDesktop ? "0 24px 24px 24px" : "0 20px 20px 20px",
      }}
    >
      <div
        style={{
          background: "var(--color-mist)",
          borderRadius: 28,
          padding: isDesktop ? "40px 56px" : "28px 22px",
          maxWidth: "100%",
          margin: "0 auto",
        }}
      >
        <ul
          style={
            isDesktop
              ? {
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "grid",
                  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                  gap: 16,
                }
              : {
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                }
          }
        >
          {PARTNERS.map((p) => (
            <li
              key={p.name}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 12,
                height: 52,
                padding: "0 16px",
                border: `1px solid ${RULE}`,
                borderRadius: 999,
                background: PAPER,
                flex: isDesktop ? undefined : "0 0 auto",
                maxWidth: "100%",
              }}
            >
              {/* Square icon placeholder — cobalt accent */}
              <span
                aria-hidden
                style={{
                  flexShrink: 0,
                  width: 26,
                  height: 26,
                  borderRadius: 6,
                  background: INK,
                  color: PAPER,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-mono, var(--font-sans))",
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  boxShadow: `inset 0 0 0 1px ${COBALT}33`,
                }}
              >
                {p.mark}
              </span>

              {/* Wordmark */}
              <span
                style={{
                  fontFamily: "var(--font-mono, var(--font-sans))",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: INK,
                  opacity: 0.82,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {p.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

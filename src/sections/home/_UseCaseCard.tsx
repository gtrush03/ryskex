import { Link } from "react-router-dom";
import type { ReactNode } from "react";

// UseCaseCard — hairline-bordered card on paper.
// Slot: icon (SVG), eyebrow, headline, 3 bullets, "Learn more →" link.
// Hover: hairline darkens to cobalt + subtle cobalt halo.

type Props = {
  icon: ReactNode;
  eyebrow: string;
  title: string;
  bullets: string[];
  to: string;
  cta?: string;
};

const sans = "'Geist Variable', Inter, system-ui, sans-serif";
const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

const COBALT = "#0B5199";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const PAPER = "#F4F1EA";

export default function UseCaseCard({
  icon,
  eyebrow,
  title,
  bullets,
  to,
  cta = "Learn more",
}: Props) {
  return (
    <Link
      to={to}
      className="group block h-full"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        className="h-full flex flex-col transition-all duration-200 ease-out group-hover:-translate-y-0.5"
        style={{
          background: PAPER,
          border: `1px solid ${RULE}`,
          borderRadius: 8,
          padding: 32,
          fontFamily: sans,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = COBALT;
          e.currentTarget.style.boxShadow =
            "0 30px 60px -28px rgba(11, 81, 153,0.22)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = RULE;
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: 44,
            height: 44,
            border: `1px solid ${RULE}`,
            borderRadius: 8,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: COBALT,
            marginBottom: 24,
          }}
        >
          {icon}
        </div>

        {/* Eyebrow with gold dot */}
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
            gap: 8,
            marginBottom: 12,
          }}
        >
          <span
            aria-hidden
            style={{
              width: 5,
              height: 5,
              borderRadius: 999,
              background: "#2E9A53",
              display: "inline-block",
            }}
          />
          {eyebrow}
        </div>

        {/* Title — serif */}
        <h3
          className="serif-display"
          style={{
            fontSize: 28,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            fontWeight: 400,
            color: INK,
            marginBottom: 18,
          }}
        >
          {title}
        </h3>

        {/* Bullets */}
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            marginBottom: 28,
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
                  flexShrink: 0,
                  width: 12,
                  height: 1,
                  background: COBALT,
                }}
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div
          className="mt-auto inline-flex items-center gap-2"
          style={{
            fontFamily: sans,
            fontSize: 14,
            fontWeight: 500,
            color: COBALT,
          }}
        >
          <span style={{ borderBottom: `1px solid ${COBALT}` }}>{cta}</span>
          <span
            className="transition-transform duration-200 ease-out group-hover:translate-x-1"
            aria-hidden
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

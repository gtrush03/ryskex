import type { ReactNode } from "react";

// Card for the tri-card section "For Cedents / For Capital / For Advisors".
// Hairline border, 24px padding, icon top, headline 22px Geist, 3 bullet rows
// with mono dot, "Learn more →" text link with arrow micro-anim on hover.
type Props = {
  icon?: ReactNode;
  title: string;
  bullets: string[];
  cta?: string;
  href?: string;
  className?: string;
};

export default function UseCaseCard({
  icon,
  title,
  bullets,
  cta = "Learn more",
  href = "#",
  className = "",
}: Props) {
  return (
    <article
      className={`group card-halo flex flex-col p-5 lg:p-6 ${className}`.trim()}
      style={{
        border: "1px solid var(--color-rule, #D4CCBC)",
        borderRadius: 12,
        background: "transparent",
        transition:
          "border-color 200ms ease-out, box-shadow 200ms ease-out, transform 200ms ease-out",
        height: "100%",
      }}
    >
      {icon && (
        <div
          aria-hidden="true"
          style={{
            color: "#0B5199",
            marginBottom: 20,
            width: 32,
            height: 32,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </div>
      )}

      <h3
        className="sans text-[19px] lg:text-[22px]"
        style={{
          fontWeight: 600,
          letterSpacing: "-0.01em",
          lineHeight: 1.25,
          color: "var(--color-ink, #0B0F1E)",
          margin: 0,
          marginBottom: 16,
        }}
      >
        {title}
      </h3>

      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          flex: 1,
        }}
      >
        {bullets.map((b, i) => (
          <li
            key={i}
            className="sans"
            style={{
              fontSize: 15,
              lineHeight: 1.5,
              color: "var(--color-muted, #6B7384)",
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
            }}
          >
            <span
              className="mono"
              aria-hidden="true"
              style={{
                color: "#0B5199",
                fontSize: 13,
                lineHeight: 1.5,
                marginTop: 1,
                flexShrink: 0,
              }}
            >
              ·
            </span>
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {cta && (
        <a
          href={href}
          className="sans"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            marginTop: 24,
            color: "var(--color-ink, #0B0F1E)",
            fontSize: 13,
            fontWeight: 500,
            textDecoration: "none",
            alignSelf: "flex-start",
          }}
        >
          {cta}
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              transition: "transform 200ms ease-out",
            }}
            className="group-hover:translate-x-1"
          >
            →
          </span>
        </a>
      )}
    </article>
  );
}

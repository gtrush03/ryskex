import { Link } from "react-router-dom";
import Logo from "../brand/Logo";
import StatusFooter from "../brand/StatusFooter";
import { BRAND } from "../../lib/content";

/**
 * RYSKEX v3 footer — deep #050814 ground, 5-column grid with Status column.
 *
 *   pt-20 pb-12 px-6 md:px-10
 *
 *   Col 1-3   : Brand (RYSKEX logo lockup, white variant + 1-line + paragraph)
 *   Col 4-5   : Platform (How it works · Architecture · Compliance · API docs)
 *   Col 6-7   : Company (About · Team · Press · Careers)
 *   Col 8-9   : Resources (Insights · Documentation · Status · Brand assets)
 *   Col 10-12 : StatusFooter
 *
 *   Hairline rule + copyright row.
 */

const DEEP = "#050814";
const PAPER = "#F4F1EA";
const PAPER_70 = "rgba(244,241,234,0.70)";
const PAPER_55 = "rgba(244,241,234,0.55)";
const PAPER_45 = "rgba(244,241,234,0.45)";
const HAIRLINE = "rgba(244,241,234,0.12)";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type DirItem = { to?: string; href?: string; label: string };
type Col = { heading: string; items: DirItem[] };

const PLATFORM_COL: Col = {
  heading: "Platform",
  items: [
    { to: "/how-it-works", label: "How it works" },
    { to: "/platform", label: "Architecture" },
    { to: "/platform#compliance", label: "Compliance" },
    { to: "/docs/api", label: "API docs" },
  ],
};

const COMPANY_COL: Col = {
  heading: "Company",
  items: [
    { to: "/about", label: "About" },
    { to: "/about#press", label: "Press" },
    { to: "/careers", label: "Careers" },
  ],
};

const RESOURCES_COL: Col = {
  heading: "Resources",
  items: [
    { to: "/insights", label: "Insights" },
    { to: "/docs", label: "Documentation" },
    { to: "/status", label: "Status" },
    { to: "/brand", label: "Brand assets" },
  ],
};

function DirectoryLink({
  to,
  href,
  children,
}: DirItem & { children: React.ReactNode }) {
  const baseStyle: React.CSSProperties = {
    fontSize: 13,
    fontWeight: 400,
    color: PAPER_70,
    lineHeight: 1.85,
    letterSpacing: 0,
    transition: `color 180ms ${EASE}`,
    display: "inline-block",
  };
  const onEnter = (e: React.MouseEvent<HTMLElement>) =>
    (e.currentTarget.style.color = PAPER);
  const onLeave = (e: React.MouseEvent<HTMLElement>) =>
    (e.currentTarget.style.color = PAPER_70);

  if (to) {
    return (
      <Link to={to} className="sans" style={baseStyle} onMouseEnter={onEnter} onMouseLeave={onLeave}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="sans"
        style={baseStyle}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        {children}
      </a>
    );
  }
  return <span className="sans" style={baseStyle}>{children}</span>;
}

function DirectoryColumn({ col }: { col: Col }) {
  return (
    <div>
      <div
        className="mono"
        style={{
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: PAPER,
          marginBottom: 14,
        }}
      >
        {col.heading}
      </div>
      <ul className="flex flex-col">
        {col.items.map((it) => (
          <li key={it.label}>
            <DirectoryLink to={it.to} href={it.href} label={it.label}>
              {it.label}
            </DirectoryLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        background: DEEP,
        color: PAPER,
      }}
      className="pt-14 pb-10 px-5 md:pt-20 md:pb-12 md:px-10"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        {/* 12-col grid */}
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          {/* cols 1-3 — brand block */}
          <div className="lg:col-span-3">
            <Link
              to="/"
              aria-label="RYSKEX — home"
              className="inline-flex items-center"
            >
              {/* Footer ground is dark #050814 → white variant */}
              {/* Cap mobile height so the wide lockup never overflows 375px. */}
              <Logo
                variant="white"
                height={34}
                className="h-7 w-auto md:h-[34px]"
                title="RYSKEX"
              />
            </Link>
            <div
              className="sans mt-5"
              style={{
                fontWeight: 500,
                fontSize: 13,
                lineHeight: 1.5,
                maxWidth: "36ch",
                color: PAPER,
                letterSpacing: 0,
              }}
            >
              The Digital Risk Exchange — institutional parametric risk transfer.
            </div>
            <p
              className="sans mt-4"
              style={{
                fontWeight: 400,
                fontSize: 13,
                lineHeight: 1.6,
                maxWidth: "36ch",
                color: PAPER_70,
                letterSpacing: 0,
              }}
            >
              The structuring and execution layer connecting captive structures,
              insurance and reinsurance markets, and institutional capital.
              Settled in 48 hours.
            </p>
          </div>

          {/* cols 4-5 — Platform */}
          <div className="lg:col-span-2">
            <DirectoryColumn col={PLATFORM_COL} />
          </div>

          {/* cols 6-7 — Company */}
          <div className="lg:col-span-2">
            <DirectoryColumn col={COMPANY_COL} />
          </div>

          {/* cols 8-9 — Resources */}
          <div className="lg:col-span-2">
            <DirectoryColumn col={RESOURCES_COL} />
          </div>

          {/* cols 10-12 — Status column */}
          <div className="lg:col-span-3">
            <StatusFooter />
          </div>
        </div>

        {/* Hairline rule */}
        <div
          style={{
            height: 1,
            background: HAIRLINE,
            width: "100%",
            marginTop: "3.5rem",
            marginBottom: "1.5rem",
          }}
        />

        {/* Copyright row */}
        <div className="flex w-full max-w-full flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Left — copyright + cities. Stacks vertically on mobile so the
              meta never depends on horizontal room; inline row from md up. */}
          <div className="flex w-full max-w-full min-w-0 flex-col gap-y-2 md:w-auto md:flex-row md:flex-wrap md:items-center md:gap-x-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span
                className="sans"
                style={{
                  fontSize: 12,
                  fontWeight: 400,
                  color: PAPER_70,
                  letterSpacing: 0,
                }}
              >
                © 2026 RYSKEX Inc.
              </span>
              <span className="mono" style={{ color: PAPER_45, fontSize: 12 }}>·</span>
              <span
                className="mono"
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: PAPER_55,
                }}
              >
                London · Hartford
              </span>
            </div>
            <span className="mono hidden md:inline" style={{ color: PAPER_45, fontSize: 12 }}>·</span>
            <a
              href={`https://${BRAND.domain}`}
              className="sans"
              style={{
                fontSize: 12,
                fontWeight: 400,
                color: PAPER_70,
                letterSpacing: 0,
                transition: `color 180ms ${EASE}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = PAPER)}
              onMouseLeave={(e) => (e.currentTarget.style.color = PAPER_70)}
            >
              {BRAND.domain}
            </a>
          </div>

          {/* Right — privacy · terms */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Link
              to="/privacy"
              className="sans"
              style={{
                fontSize: 12,
                fontWeight: 400,
                color: PAPER_70,
                letterSpacing: 0,
                transition: `color 180ms ${EASE}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = PAPER)}
              onMouseLeave={(e) => (e.currentTarget.style.color = PAPER_70)}
            >
              Privacy
            </Link>
            <span className="mono" style={{ color: PAPER_45, fontSize: 12 }}>·</span>
            <Link
              to="/terms"
              className="sans"
              style={{
                fontSize: 12,
                fontWeight: 400,
                color: PAPER_70,
                letterSpacing: 0,
                transition: `color 180ms ${EASE}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = PAPER)}
              onMouseLeave={(e) => (e.currentTarget.style.color = PAPER_70)}
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

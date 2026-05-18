import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "../brand/Logo";
import MobileSheet from "./MobileSheet";

/**
 * RYSKEX v3 production header — cobalt register, ticker wordmark.
 *
 *   LEFT   : RYSKEX logo lockup (color variant — header sits on paper)
 *   CENTER : 5 NavLinks (Platform · How it works · About · Team · Insights)
 *   RIGHT  : ● OPERATING (cobalt pip + mono) · EN · "Request a cell" cobalt pill
 *
 *   Default state: paper bg with bottom hairline.
 *   Scrolled state: paper bg with stronger drop shadow.
 *
 *   Padding: px-6 md:px-10, py-3 md:py-4
 */

const PAPER = "#F4F1EA";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const COBALT = "#0B5199";
const COBALT_HOVER = "#08407A";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

// 5-item nav (per v3 spec — adds Insights to the lib/content NAV of 4)
const NAV_LINKS = [
  { to: "/platform", label: "Platform" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about", label: "About" },
  { to: "/insights", label: "Insights" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const surfaceStyle: React.CSSProperties = scrolled
    ? {
        backgroundColor: "rgba(244, 241, 234, 0.92)",
        backdropFilter: "blur(20px) saturate(140%)",
        WebkitBackdropFilter: "blur(20px) saturate(140%)",
        border: `1px solid ${RULE}`,
        boxShadow: "0 16px 40px -16px rgba(11,15,30,0.28), 0 2px 8px -2px rgba(11,15,30,0.10)",
      }
    : {
        backgroundColor: PAPER,
        border: `1px solid ${RULE}`,
        boxShadow: "0 6px 24px -12px rgba(11,15,30,0.16)",
      };

  return (
    <>
      <div
        className="sticky top-0 z-50 w-full pt-4 px-6 xl:px-4"
        style={{ pointerEvents: "none" }}
      >
        <header
          className="mx-auto"
          style={{
            maxWidth: 1600,
            color: INK,
            borderRadius: 20,
            transition: `background-color 280ms ${EASE}, border-color 280ms ${EASE}, box-shadow 280ms ${EASE}`,
            pointerEvents: "auto",
            ...surfaceStyle,
          }}
        >
          <div className="grid grid-cols-[1fr_auto_1fr] items-center px-6 py-3 md:px-8 md:py-3.5 max-lg:flex max-lg:justify-between">
          {/* LEFT — RYSKEX logo lockup (header always sits on paper → color variant) */}
          <div className="flex items-center justify-start">
            <Link
              to="/"
              aria-label="RYSKEX — home"
              className="group inline-flex items-center"
            >
              {/* 24px mobile / 32px desktop — respects brand min-size */}
              <Logo variant="color" height={32} className="h-6 md:h-8" title="RYSKEX" />
            </Link>
          </div>

          {/* CENTER — primary nav (desktop) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8 justify-self-center"
          >
            {NAV_LINKS.map((item) => (
              <NavLink key={item.to} to={item.to} className="group relative inline-block">
                {({ isActive }) => (
                  <span
                    className="sans relative inline-block py-1"
                    style={{
                      fontWeight: 500,
                      fontSize: 13,
                      letterSpacing: 0,
                      color: INK,
                      lineHeight: 1,
                    }}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute left-0 right-0"
                      style={{
                        bottom: -3,
                        height: 1,
                        background: INK,
                        transformOrigin: "left center",
                        transform: isActive ? "scaleX(1)" : "scaleX(0)",
                        transition: `transform 200ms ${EASE}`,
                      }}
                    />
                    {!isActive && (
                      <span
                        aria-hidden
                        className="pointer-events-none absolute left-0 right-0 origin-left scale-x-0 group-hover:scale-x-100"
                        style={{
                          bottom: -3,
                          height: 1,
                          background: INK,
                          transition: `transform 200ms ${EASE}`,
                        }}
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT — status + EN + cobalt CTA pill */}
          <div className="hidden lg:flex items-center justify-end gap-5">
            {/* OPERATING pip */}
            <span
              className="inline-flex items-center gap-2"
              aria-label="System status: operating"
            >
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{
                  background: COBALT,
                  boxShadow: `0 0 0 3px ${COBALT}26`,
                }}
              />
              <span
                className="mono"
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: COBALT,
                  lineHeight: 1,
                }}
              >
                OPERATING
              </span>
            </span>

            <span
              aria-label="Language: English"
              className="mono"
              style={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: MUTED,
                lineHeight: 1,
              }}
            >
              EN
            </span>

            <Link
              to="/contact"
              className="sans inline-flex items-center"
              style={{
                background: COBALT,
                color: PAPER,
                fontWeight: 500,
                fontSize: 13,
                letterSpacing: 0,
                padding: "9px 18px",
                borderRadius: 999,
                lineHeight: 1,
                transition: `background-color 180ms ${EASE}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = COBALT_HOVER)}
              onMouseLeave={(e) => (e.currentTarget.style.background = COBALT)}
            >
              Request a cell
            </Link>
          </div>

          {/* MOBILE — Menu (≥44px tap target) */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="sans lg:hidden relative inline-flex items-center justify-end"
            style={{
              fontWeight: 500,
              fontSize: 13,
              color: INK,
              lineHeight: 1,
              minHeight: 44,
              minWidth: 44,
              padding: "0 2px",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                borderBottom: `1px solid ${INK}`,
                paddingBottom: 2,
                display: "inline-block",
              }}
            >
              Menu
            </span>
          </button>
          </div>
        </header>
      </div>

      <div id="mobile-nav">
        <MobileSheet open={open} onClose={() => setOpen(false)} navLinks={NAV_LINKS} />
      </div>
    </>
  );
}

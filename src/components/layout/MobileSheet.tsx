import { useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import Logo from "../brand/Logo";

/**
 * RYSKEX v3 mobile navigation sheet — right-slide on paper.
 *
 *   - Paper background, ink text
 *   - LogoMark + Wordmark at top (matches header)
 *   - NavLinks in DM Serif Display 32px
 *   - "Request a cell" COBALT pill at bottom
 */

type NavItem = { to: string; label: string };

type Props = {
  open: boolean;
  onClose: () => void;
  navLinks: NavItem[];
};

const PAPER = "#F4F1EA";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";
const COBALT = "#0B5199";
const COBALT_HOVER = "#08407A";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function MobileSheet({ open, onClose, navLinks }: Props) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open]);

  return (
    <>
      {/* Scrim */}
      <div
        aria-hidden={!open}
        onClick={onClose}
        className={`fixed inset-0 z-[60] lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          background: "rgba(11,15,30,0.55)",
          transition: `opacity 280ms ${EASE}`,
        }}
      />

      {/* Sheet */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-[420px] flex-col lg:hidden"
        style={{
          background: PAPER,
          color: INK,
          transition: `transform 360ms ${EASE}`,
          transform: open ? "translateX(0)" : "translateX(100%)",
          boxShadow: "-30px 0 80px rgba(11,15,30,0.18)",
        }}
      >
        {/* Top row — LogoMark + Wordmark + Close */}
        <div className="flex items-center justify-between px-6 py-4">
          <Link
            to="/"
            onClick={onClose}
            className="inline-flex items-center gap-2.5"
            aria-label="RYSKEX — home"
            style={{ color: INK }}
          >
            <Logo variant="color" height={22} title="RYSKEX" />
          </Link>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="sans inline-flex items-center justify-end"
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
              Close
            </span>
          </button>
        </div>

        {/* Hairline */}
        <div style={{ height: 1, background: RULE, margin: "0 1.5rem" }} />

        {/* Nav — DM Serif Display 32px, 5 items */}
        <nav className="flex flex-1 flex-col px-6 pt-8" aria-label="Primary">
          <ul className="flex flex-col">
            {navLinks.map((item, i) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={onClose}
                  className="group flex items-baseline gap-4 py-3"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className="mono"
                        style={{
                          fontSize: 11,
                          fontWeight: 500,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: MUTED,
                          minWidth: 28,
                          lineHeight: 1,
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="serif-display"
                        style={{
                          fontWeight: 400,
                          fontSize: 32,
                          lineHeight: 1.1,
                          letterSpacing: "-0.022em",
                          color: INK,
                          position: "relative",
                          display: "inline-block",
                        }}
                      >
                        {item.label}
                        {isActive && (
                          <span
                            aria-hidden
                            style={{
                              position: "absolute",
                              left: 0,
                              right: 0,
                              bottom: -3,
                              height: 1,
                              background: COBALT,
                              display: "block",
                            }}
                          />
                        )}
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom — meta + cobalt CTA pill */}
        <div className="px-6 pb-8 pt-6">
          {/* Status pip */}
          <div className="mb-5 flex items-center justify-between">
            <span className="inline-flex items-center gap-2">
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
                }}
              >
                OPERATING
              </span>
            </span>
            <span
              className="mono"
              style={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: MUTED,
              }}
            >
              EN · {new Date().getFullYear()}
            </span>
          </div>

          <Link
            to="/contact"
            onClick={onClose}
            className="sans block w-full text-center"
            style={{
              background: COBALT,
              color: PAPER,
              fontWeight: 500,
              fontSize: 14,
              letterSpacing: 0,
              padding: "16px 24px",
              borderRadius: 999,
              transition: `background-color 200ms ${EASE}`,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = COBALT_HOVER)}
            onMouseLeave={(e) => (e.currentTarget.style.background = COBALT)}
          >
            Request a cell
          </Link>
        </div>
      </aside>
    </>
  );
}

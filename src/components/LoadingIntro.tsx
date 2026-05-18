// RYSKEX — cinematic loading intro / splash.
//
// A full-viewport overlay shown ONCE on the very first mount of the app.
// It is deliberately brief: the gradient + logo animate in over ~280ms,
// hold for a beat, then the overlay unveils the site with a fast upward
// curtain wipe — total visible time well under ~0.5s.
//
// Gating: rendered only on the first mount (a module-level flag), so it
// never re-triggers on client-side route changes within the SPA.
//
// Reduced motion: collapses to a near-instant simple fade.
//
// Self-contained — all styling is inline / framer-motion, no shared CSS.

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import logoWhite from "../assets/brand/logo-white.png";

// Brand palette
const BLUE = "#0B5199";
const DEEP = "#04284D";
const EMERALD = "#2E9A53";

// Module-level flag — true after the intro has played once for this
// page load. Survives React re-mounts (incl. StrictMode double-invoke)
// but resets on a full page reload, which is exactly the desired scope.
let introHasPlayed = false;

// Logo lockup aspect ratio (width / height) — matches brand/Logo.tsx.
const ASPECT = 5.77;
const LOGO_HEIGHT = 56;

export default function LoadingIntro() {
  const reduceMotion = useReducedMotion();

  // Decide once, synchronously, whether this instance should render the
  // intro. Subsequent mounts (route changes) see introHasPlayed === true.
  const shouldPlay = useRef(!introHasPlayed);
  if (shouldPlay.current) introHasPlayed = true;

  const [visible, setVisible] = useState(shouldPlay.current);

  useEffect(() => {
    if (!shouldPlay.current) return;
    // Hold the splash briefly, then trigger the unveil. With reduced
    // motion we cut it even shorter — a near-instant flash.
    const holdMs = reduceMotion ? 120 : 300;
    const t = window.setTimeout(() => setVisible(false), holdMs);
    return () => window.clearTimeout(t);
  }, [reduceMotion]);

  if (!shouldPlay.current) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ryskex-intro"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          // Exit: fast upward curtain wipe (or plain fade if reduced motion).
          exit={
            reduceMotion
              ? { opacity: 0, transition: { duration: 0.18, ease: "easeOut" } }
              : {
                  y: "-100%",
                  transition: { duration: 0.42, ease: [0.76, 0, 0.24, 1] },
                }
          }
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            // Deep institutional radial gradient.
            background: `radial-gradient(120% 120% at 50% 38%, ${BLUE} 0%, ${DEEP} 62%, #021A33 100%)`,
            // Prevent any leftover interaction once it's animating out.
            pointerEvents: "none",
          }}
        >
          {/* Animated brand sheen — a soft gradient sweep across the panel. */}
          {!reduceMotion && (
            <motion.div
              initial={{ x: "-130%" }}
              animate={{ x: "130%" }}
              transition={{ duration: 0.62, ease: "easeInOut" }}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                width: "55%",
                background: `linear-gradient(105deg, transparent 0%, rgba(46,154,83,0.16) 45%, rgba(255,255,255,0.10) 55%, transparent 100%)`,
                filter: "blur(2px)",
              }}
            />
          )}

          {/* Logo + accent rule */}
          <motion.div
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={
              reduceMotion
                ? { duration: 0.12 }
                : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
            }
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              padding: "0 24px",
            }}
          >
            <img
              src={logoWhite}
              alt="RYSKEX"
              width={Math.round(LOGO_HEIGHT * ASPECT)}
              height={LOGO_HEIGHT}
              draggable={false}
              style={{
                width: "min(72vw, 320px)",
                height: "auto",
                display: "block",
                userSelect: "none",
              }}
            />

            {/* Hairline emerald accent rule that wipes in beneath the mark. */}
            <motion.span
              initial={
                reduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }
              }
              animate={{ scaleX: 1, opacity: 1 }}
              transition={
                reduceMotion
                  ? { duration: 0.12 }
                  : { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.06 }
              }
              style={{
                width: 64,
                height: 2,
                borderRadius: 2,
                transformOrigin: "center",
                background: `linear-gradient(90deg, transparent, ${EMERALD}, transparent)`,
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

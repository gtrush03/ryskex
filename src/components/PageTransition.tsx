import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { EASE } from "../lib/motion";

/**
 * PageTransition — opacity-only route fade.
 * Old route exits at 200ms; new route fades in over 400ms.
 * Single shared easing (ease-out-quart). No directional slide.
 * prefers-reduced-motion is handled globally in global.css.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

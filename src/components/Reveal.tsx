import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { REVEAL } from "../lib/motion";

/**
 * Reveal — the single scroll-reveal primitive.
 * Wraps children in the REVEAL variant (12px translate-up + opacity 0->1,
 * 700ms ease-out-quart, fires once at -120px margin).
 *
 * Per master spec: apply to HEADINGS or signature blocks only.
 * Never wrap body copy, card grids, or images.
 *
 * Honours `prefers-reduced-motion`: snaps content in without translate/opacity tween.
 */
export default function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div {...REVEAL} className={className}>
      {children}
    </motion.div>
  );
}

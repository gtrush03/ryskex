import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/**
 * SectionReveal — tasteful entrance animation wrapper.
 * Use sparingly: hero headlines, signature blocks. Not every section.
 * Honours `prefers-reduced-motion`.
 */
export default function SectionReveal({
  children,
  delay = 0,
  className,
}: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: reduce ? 0 : 0.5,
        ease: [0.2, 0.65, 0.3, 0.9],
        delay: reduce ? 0 : delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// RYSKEX v2 motion primitives — single easing curve, restrained vocabulary.
// All durations short, all easings the same. prefers-reduced-motion handled
// globally in global.css; consumers can additionally use useReducedMotion().

import type { Variants } from "framer-motion";

// Out-quart. The ONE site-wide curve. Do not import a different curve anywhere.
export const EASE = [0.22, 1, 0.36, 1] as const;

// Standard scroll-reveal — applied to HEADINGS ONLY, never body, never cards.
export const REVEAL = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: { duration: 0.7, ease: EASE },
} as const;

// Word-mask reveal for hero h1. Pass per-word delay to stagger.
// Wrap the <motion.span> in a parent with `overflow-hidden`.
export const MASK_WORD = (delay = 0) =>
  ({
    initial: { y: "100%" },
    animate: { y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  }) as const;

// Page-transition crossfade — old route fades out 200ms, new fades up 400ms.
export const PAGE_FADE: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE } },
};

// Stagger container for hero subhead — 60ms per child, applied once.
export const STAGGER_PARENT: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

export const STAGGER_CHILD: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

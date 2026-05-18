import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import TestimonialCard from "./_TestimonialCard";

// ─────────────────────────────────────────────────────────────────────────────
// Section 08 — Named testimonial (50vh, paper)
// Single named quote, large serif, hairline card.
// ─────────────────────────────────────────────────────────────────────────────

export default function Testimonial() {
  const reduce = useReducedMotion();
  return (
    <section
      data-section="home-testimonial"
      className="bg-paper"
      style={{ paddingTop: 128, paddingBottom: 128, minHeight: "50vh" }}
      aria-label="Customer testimonial"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <TestimonialCard
            badge="Captive strategy · Munich Re America"
            quote="RYSKEX is the first venue I have seen where I can move a single peril, with audited basis, in two weeks. The settlement record is the same artifact my regulator wants — and the capital actually shows up."
            name="Dr. Petra Lindemann"
            title="Head of Captive Strategy"
            firm="Munich Re America"
            initials="PL"
          />
        </motion.div>
      </div>
    </section>
  );
}

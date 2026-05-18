import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import { Container } from "@/components/ui/Container";
import PhotoBlock from "@/components/brand/PhotoBlock";
import { IMG } from "@/lib/assets";

// ─────────────────────────────────────────────────────────────────────────────
// CityBreaker — full-bleed editorial photo with a single caption strip.
// Acts as a tonal palate-cleanser between the dense PerilContext grid and
// the regulatory copy that follows. Establishes geography: London + Hartford,
// Lloyd's Lab cohort.
//
// 21:9 aspect for a full-bleed institutional register. Scrim treatment for
// readability of any text overlay on darker frames.
// ─────────────────────────────────────────────────────────────────────────────

export default function CityBreaker() {
  const reduce = useReducedMotion();

  return (
    <section
      data-section="platform-city-breaker"
      className="bg-paper text-ink py-12 lg:py-16"
      style={{
        borderTop: "1px solid #D4CCBC",
      }}
      aria-label="Operating geography"
    >
      <Container size="wide">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <PhotoBlock
            src={IMG.offices.london}
            alt="Canary Wharf and the City of London at twilight — bank towers, dock water, and ambient lights of the financial district."
            aspect="21:9"
            tone="scrim"
            caption={{
              eyebrow: "OPERATING FROM LONDON & HARTFORD",
              title: "Lloyd's Lab cohort 2 & 5.",
              meta: "Authorised by Vermont DFR · captive sponsor of record · Lloyd's Lab alumni",
            }}
          />
        </motion.div>
      </Container>
    </section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import { Container, Eyebrow } from "@/components/ui/Container";
import PhotoTile from "@/components/brand/PhotoTile";
import { IMG } from "@/lib/assets";

// ─────────────────────────────────────────────────────────────────────────────
// Peril context — 3×2 PhotoTile grid following the four-layer architecture.
// One peril per tile, with the matching reference photo. The PRICE taxonomy
// is the same one used by PerilCatalog below, but here we LEAD with image
// (what does this peril look like in the world?) rather than mechanic.
//
// Cobalt label chips, hairline borders, Satoshi captioning. Paper ground.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const MUTED = "#3F4658";

type PerilRef = {
  letter: string;
  name: string;
  caption: string;
  src: string;
  alt: string;
};

const PERILS: PerilRef[] = [
  {
    letter: "P",
    name: "Political",
    caption: "Sovereign action · sanction-list snapshots · 24h trigger.",
    src: IMG.perils.political,
    alt: "Neoclassical capitol building dome under clear sky — institutional symbol of sovereign action.",
  },
  {
    letter: "R",
    name: "Reputation",
    caption: "Crisis-driven equity drawdowns · GDELT × IV floors.",
    src: IMG.perils.reputation,
    alt: "Conference-room boardroom table with empty chairs and microphone — institutional crisis venue.",
  },
  {
    letter: "I",
    name: "Innovation",
    caption: "Capex write-downs · regulatory rejection · milestone calendars.",
    src: IMG.perils.innovation,
    alt: "Stack of bound regulatory and clinical documents on a desk, partially open to a typed page.",
  },
  {
    letter: "C",
    name: "Cyber",
    caption: "Incident severity · dwell-time · PCyCO breach attestation.",
    src: IMG.perils.cyber,
    alt: "Data-centre cold aisle with dense server racks and cobalt indicator lighting along the corridor.",
  },
  {
    letter: "C",
    name: "Climate",
    caption: "Windspeed · rainfall · sovereign hurricane and wildfire indices.",
    src: IMG.perils.climate,
    alt: "Hurricane vortex from low Earth orbit — cloud bands and eye-wall visible above the Atlantic.",
  },
  {
    letter: "E",
    name: "Equity",
    caption: "Indexed drawdowns · currency moves · ESG-shock baskets.",
    src: IMG.offices.london,
    alt: "Canary Wharf financial district at twilight — bank towers reflected in the dock water.",
  },
];

export default function PerilContext() {
  const reduce = useReducedMotion();

  return (
    <section
      data-section="platform-peril-context"
      data-density="airy"
      className="bg-paper text-ink py-20 lg:py-32"
      style={{
        borderTop: "1px solid #D4CCBC",
      }}
      aria-label="Six perils — visual reference"
    >
      <Container size="default">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-[720px]"
        >
          <Eyebrow>UNDER COVER</Eyebrow>
          <h2
            className="serif-display mt-5 text-[32px] lg:text-[48px]"
            style={{
              lineHeight: 1.06,
              letterSpacing: "-0.022em",
              fontWeight: 500,
              color: INK,
              maxWidth: "20ch",
            }}
          >
            Six perils. One framework.
          </h2>
          <p
            className="sans mt-5 text-[16px] lg:text-[18px]"
            style={{
              lineHeight: 1.55,
              color: MUTED,
              maxWidth: "60ch",
              letterSpacing: "-0.005em",
            }}
          >
            Every cell on the exchange parametrises one of these six event
            classes against a measurable, auditable feed. The mechanic is
            identical — the trigger is what changes.
          </p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
          className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PERILS.map((p) => (
            <PhotoTile
              key={`${p.letter}-${p.name}`}
              src={p.src}
              alt={p.alt}
              label={`[${p.letter}] ${p.name.toUpperCase()}`}
              caption={p.caption}
              aspect="4:5"
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

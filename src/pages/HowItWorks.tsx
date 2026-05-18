import Meta from "../components/Meta";
import Hero from "../sections/how-it-works/Hero";
import StepTrail from "../sections/how-it-works/StepTrail";
import RedbellyRail from "../sections/how-it-works/RedbellyRail";
import WorkedExample from "../sections/how-it-works/WorkedExample";
import Faq from "../sections/how-it-works/Faq";
import Compliance from "../sections/how-it-works/Compliance";
import CtaBand from "../sections/how-it-works/CtaBand";

/**
 * /how-it-works — v3 rebuild.
 * Order per master spec §5: hero (paper, cobalt CTA) → 4 step cards
 * (Define / Structure / Place / Settle) → settlement flow diagram
 * → 2 worked examples (Wildfire SETTLED + PCyCO TRIGGERED)
 * → 6-item FAQ accordion → compliance (ink) → CTA (aurora).
 */
export default function HowItWorks() {
  return (
    <main className="bg-paper text-ink">
      <Meta
        title="How it works — RYSKEX"
        description="From peril to settled capital in four deterministic steps. Define, structure, place, settle. Vermont sponsored cells, Redbelly settlement, 48-hour SLA."
      />
      <Hero />
      <StepTrail />
      <RedbellyRail />
      <WorkedExample />
      <Faq />
      <Compliance />
      <CtaBand />
    </main>
  );
}

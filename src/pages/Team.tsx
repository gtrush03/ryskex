import Meta from "../components/Meta";
import Hero from "../sections/team/Hero";
import TeamGrid from "../sections/team/TeamGrid";
import OfficeMontage from "../sections/team/OfficeMontage";
import FeaturedSchmalbach from "../sections/team/FeaturedSchmalbach";
import Offices from "../sections/team/Offices";
import AdvisoryNote from "../sections/team/AdvisoryNote";
import CtaBand from "../sections/team/CtaBand";

/**
 * /team — master-rebuild-v3 §5.
 * Paper hero → 3×3 portrait grid → featured Schmalbach card → 2-up offices →
 * advisory list → aurora CTA.
 */
export default function Team() {
  return (
    <main className="bg-paper text-ink">
      <Meta
        title="Team — RYSKEX"
        description="Captive insiders, exchange engineers, institutional researchers. Nine operators across London and Hartford."
      />
      <Hero />
      <TeamGrid />
      <OfficeMontage />
      <FeaturedSchmalbach />
      <Offices />
      <AdvisoryNote />
      <CtaBand />
    </main>
  );
}

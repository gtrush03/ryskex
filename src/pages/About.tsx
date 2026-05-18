import Meta from "../components/Meta";
import HeroOperator from "../sections/about/HeroOperator";
import OfficesPhotos from "../sections/about/OfficesPhotos";
import Triptych from "../sections/about/Triptych";
import Pillars from "../sections/about/Pillars";
import Timeline from "../sections/about/Timeline";
import PressGallery from "../sections/about/PressGallery";
import CtaBand from "../sections/about/CtaBand";

/**
 * /about — master-rebuild-v3 §5.
 * Split hero (portrait + ink aurora) → Mission/Vision/Tech triptych →
 * 4 pillars 2×2 → horizontal timeline (sage on 2026) → 2×2 press cards →
 * aurora CTA.
 */
export default function About() {
  return (
    <main className="bg-paper text-ink">
      <Meta
        title="About — RYSKEX"
        description="Built by operators. Trusted by underwriters. Lloyd's Lab Cohorts 2 & 5, Vermont captive infrastructure, Redbelly settlement."
      />
      <HeroOperator />
      <OfficesPhotos />
      <Triptych />
      <Pillars />
      <Timeline />
      <PressGallery />
      <CtaBand />
    </main>
  );
}

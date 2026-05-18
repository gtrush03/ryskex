import Meta from "../components/Meta";
import Hero from "../sections/home/Hero";
import About from "../sections/home/About";
import LogoStrip from "../sections/home/LogoStrip";
import CellCatalog from "../sections/home/CellCatalog";
import FeatureRow from "../sections/home/FeatureRow";
import UseCases from "../sections/home/UseCases";
import Compliance from "../sections/home/Compliance";
import CtaBand from "../sections/home/CtaBand";

// ─────────────────────────────────────────────────────────────────────────────
// HOME — institutional overview. The entry point.
//
// Home states the outcome and the case for RYSKEX; the Platform page owns the
// architecture detail (four layers, settlement mechanics, peril taxonomy). The
// step-by-step "How we work" deep-dive was removed from Home so it no longer
// restates Platform — FeatureRow now links through to Platform for that detail.
//
// Content sections (Nav + Footer handled by <Layout />):
//   02 · Hero        — photo-overlay hero
//   03 · About       — eyebrow + h1 + paragraph + 4-stat grid
//   04 · LogoStrip   — institutional trust strip
//   05 · CellCatalog — photo cards of live cells (proof of operation)
//   06 · FeatureRow  — 3-card value row, with a link to the Platform detail
//   07 · UseCases    — who RYSKEX is for
//   08 · Compliance  — SOC 2 / ISO / 144A / Vermont DFR
//   09 · CtaBand     — aurora CTA
// ─────────────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="bg-paper text-ink">
      <Meta
        title="RYSKEX — Parametric risk transfer for institutional capital"
        description="The Digital Risk Exchange — structuring and execution between captive cells, insurance markets, and institutional capital. Settled in 48 hours."
      />

      {/* §02 Hero — photo-overlay hero */}
      <Hero />

      {/* §03 About — eyebrow + h1 + 4-stat grid */}
      <About />

      {/* §04 Logo trust strip */}
      <LogoStrip />

      {/* §05 Cell catalog — photo cards of live cells */}
      <CellCatalog />

      {/* §06 Feature row — value cards, links through to the Platform detail */}
      <FeatureRow />

      {/* §07 Use cases tri-card */}
      <UseCases />

      {/* §08 Compliance band */}
      <Compliance />

      {/* §09 CTA band */}
      <CtaBand />
    </main>
  );
}

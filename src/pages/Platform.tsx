import Meta from "../components/Meta";
import HeroDrex from "../sections/platform/HeroDrex";
import ArchitectureIntro from "../sections/platform/ArchitectureIntro";
import FourLayers from "../sections/platform/FourLayers";
import SettlementGlass from "../sections/platform/SettlementGlass";
import PerilContext from "../sections/platform/PerilContext";
import PerilCatalog from "../sections/platform/PerilCatalog";
import CityBreaker from "../sections/platform/CityBreaker";
import ComplianceRow from "../sections/platform/ComplianceRow";
import CtaBand from "../sections/platform/CtaBand";

// ─────────────────────────────────────────────────────────────────────────────
// PLATFORM — v5 rebuild (de-duplicated).
//
// The Platform page now stands on its own — it does NOT import any section
// from src/sections/home. It is structured as an explicit architecture:
// what RYSKEX is, the four operating layers, the settlement surface, the
// peril taxonomy, operating geography, compliance, and the CTA.
//
// Section order:
//   01 · HeroDrex            — platform hero (Agent 1 owns this file)
//   02 · ArchitectureIntro   — platform-specific intro + 4-layer index
//   03 · FourLayers          — the four operating layers in detail (the spine)
//   04 · SettlementGlass     — annotated settlement surface deep-dive
//   05 · PerilContext        — six perils, visual reference grid
//   06 · PerilCatalog        — PRICE peril taxonomy (6 cards, mechanic)
//   07 · CityBreaker         — operating geography (London & Hartford)
//   08 · ComplianceRow       — compliance band
//   09 · CtaBand             — aurora CTA
//
// Previously this page reused HomeAbout, HomeLogoStrip, HomeCellCatalog and
// HomeHowWeWork from src/sections/home, which made it a near-clone of the
// Home page. Those imports are removed; the page leads with architecture.
// ─────────────────────────────────────────────────────────────────────────────

export default function Platform() {
  return (
    <main className="bg-paper text-ink">
      <Meta
        title="Platform — RYSKEX"
        description="The four-layer architecture for data-driven risk transfer: risk structuring, data and triggers, risk transfer, and the capital layer. Captive cells, parametric triggers, settlement on Redbelly L1."
      />
      <HeroDrex />
      <ArchitectureIntro />
      <FourLayers />
      <SettlementGlass />
      <PerilContext />
      <PerilCatalog />
      <CityBreaker />
      <ComplianceRow />
      <CtaBand />
    </main>
  );
}

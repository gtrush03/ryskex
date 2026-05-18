import { UIMockupSettlement } from "@/components/visuals";
import StickyDeepDive from "./_StickyDeepDive";

// ─────────────────────────────────────────────────────────────────────────────
// Section 07 — Settlement deep-dive (mist ground)
// Sticky right (UIMockupSettlement); 4 callouts on left scroll past it.
// ─────────────────────────────────────────────────────────────────────────────

const MIST = "#E8E4DA";

const CALLOUTS = [
  {
    index: "01",
    eyebrow: "Trigger attestation",
    title: "Three oracles. Three signatures.",
    body:
      "Chainlink, Pyth, and UMA each independently observe the event and post a signed attestation on chain. The settlement function will not execute unless all three agree within the trigger window.",
  },
  {
    index: "02",
    eyebrow: "Settlement value",
    title: "Notional fixed at issuance, paid in USDC.",
    body:
      "The cell holds the full notional in USDC from close. When the trigger fires, that capital moves to the cedent address — no actuarial adjustment, no claims negotiation, no FX leg.",
  },
  {
    index: "03",
    eyebrow: "Finality window",
    title: "From event T₀ to cleared funds in under 48 hours.",
    body:
      "Average across pilot cells: 43 hours from event timestamp to USDC clearing on the cedent's books. Bloomberg-style audit trail published immediately for the regulator.",
  },
  {
    index: "04",
    eyebrow: "Regulator-readable",
    title: "Vermont DFR sees the same record you do.",
    body:
      "Every leg of the settlement is a block on Redbelly L1. Vermont DFR reports are generated from chain state — no quarterly reconciliation, no paper schedules, no surprise findings.",
  },
];

export default function DeepDive() {
  return (
    <section
      data-section="home-deep-dive"
      aria-label="Settlement deep-dive"
      style={{
        background: MIST,
        paddingTop: 128,
        paddingBottom: 128,
        minHeight: "110vh",
        borderTop: "1px solid #D4CCBC",
      }}
    >
      <StickyDeepDive
        eyebrow="Settlement walkthrough"
        title="The settlement record, line by line."
        lede="Every cell on RYSKEX produces the same artifact: a settled deal record visible to the cedent, the capital, the advisor, and the regulator. Here is what each line means."
        callouts={CALLOUTS}
        visual={
          <div
            style={{
              borderRadius: 12,
              boxShadow:
                "0 50px 90px -30px rgba(11,15,30,0.35), 0 0 0 1px rgba(11,15,30,0.04)",
            }}
          >
            <UIMockupSettlement />
          </div>
        }
      />
    </section>
  );
}

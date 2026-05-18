import { Container, Eyebrow, Hairline } from "../../components/ui/Container";
import ComplianceBadge from "../../components/brand/ComplianceBadge";

/**
 * COMPLIANCE — Ink ground, ComplianceBadge row.
 * Headline, dek, 4 hairline pill badges with captions, footer mono rule.
 */
const BADGES = [
  { label: "SOC 2 TYPE II", caption: "Security, availability and confidentiality controls" },
  { label: "ISO 27001", caption: "Information security management" },
  { label: "144A-ELIGIBLE", caption: "Institutional distribution rule 144A" },
  { label: "VERMONT DFR", caption: "Sponsored captive · Department of Financial Regulation" },
];

export default function Compliance() {
  return (
    <section
      className="relative bg-ink"
      style={{ color: "#F4F1EA" }}
      data-section="hiw-compliance"
    >
      <Container size="default" className="py-[96px] md:py-[128px]">
        <div className="max-w-[760px]">
          <div
            className="mono uppercase flex items-center gap-2"
            style={{
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              color: "rgba(244,241,234,0.7)",
            }}
          >
            <span
              aria-hidden
              className="inline-block rounded-full"
              style={{ width: 6, height: 6, background: "#1FA971" }}
            />
            <span>COMPLIANCE &middot; 04 STANDARDS</span>
          </div>
          <h2
            className="serif-display mt-6 text-[30px] md:text-[48px]"
            style={{
              lineHeight: 1.05,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: "#F4F1EA",
              maxWidth: "24ch",
            }}
          >
            Built to the standards your compliance team requires.
          </h2>
          <p
            className="sans mt-6 text-[16px] md:text-[18px]"
            style={{
              lineHeight: 1.5,
              color: "rgba(244,241,234,0.78)",
              maxWidth: "60ch",
              letterSpacing: "-0.005em",
            }}
          >
            Vermont-domiciled sponsored captive infrastructure, Redbelly L1
            settlement, and 144A-grade distribution. Audited at every layer.
          </p>
        </div>

        <Hairline
          className="mt-14"
          // override hairline color to rule-dark on ink
        />
        <div
          aria-hidden
          className="-mt-px h-px w-full"
          style={{ background: "rgba(244,241,234,0.12)" }}
        />

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {BADGES.map((b) => (
            <div
              key={b.label}
              style={{ color: "#F4F1EA" }}
            >
              <ComplianceBadge label={b.label} caption={b.caption} />
            </div>
          ))}
        </div>

        <div
          aria-hidden
          className="mt-14 h-px w-full"
          style={{ background: "rgba(244,241,234,0.12)" }}
        />
        <Eyebrow onDark className="mt-6">
          LLOYD&apos;S LAB &middot; VERMONT CAPTIVE &middot; REDBELLY &middot; VCIA
        </Eyebrow>
      </Container>
    </section>
  );
}

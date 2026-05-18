import Reveal from "../../components/Reveal";
import { OFFICES } from "../../lib/content";

/**
 * Section 2 — Office pair (v3 cobalt register).
 *
 * 2-card grid. City names serif-display 32px. Address, role, phone, tz in mono.
 */

const COBALT = "#0B5199";
const INK = "#0B0F1E";
const SECONDARY = "#3F4658";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";

export default function OfficePair() {
  return (
    <section
      className="relative py-16 px-5 md:py-24 md:px-10"
      style={{ background: "var(--color-paper, #F4F1EA)" }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div
          className="mono"
          style={{
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          OFFICES · TWO DESKS
        </div>

        <Reveal>
          <h2
            className="serif-display mt-6"
            style={{
              color: INK,
              fontWeight: 400,
              fontSize: "clamp(28px, 6vw, 44px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            One exchange,{" "}
            <span className="italic" style={{ color: "#0B5199" }}>
              two time zones.
            </span>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 lg:grid-cols-2 lg:gap-8">
          {OFFICES.map((office, i) => (
            <OfficeCard
              key={office.city}
              city={office.city}
              country={office.country}
              address={office.address}
              role={office.role}
              phone={office.phone}
              tz={office.tz}
              dark={i === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function OfficeCard({
  city,
  country,
  address,
  role,
  phone,
  tz,
  dark = false,
}: {
  city: string;
  country: string;
  address: string;
  role: string;
  phone: string;
  tz: string;
  dark?: boolean;
}) {
  const bg = dark ? "#0B2F52" : "#F4F0E8";
  const text = dark ? "#F4F1EA" : INK;
  const muted = dark ? "rgba(244,241,234,0.62)" : MUTED;
  const secondary = dark ? "rgba(244,241,234,0.82)" : SECONDARY;
  const rule = dark ? "rgba(244,241,234,0.12)" : RULE;
  const accent = dark ? "#6E9CC8" : "#0B5199";
  return (
    <div
      className="p-6 sm:p-8"
      style={{
        background: bg,
        color: text,
        borderRadius: 24,
        border: dark ? "none" : `1px solid ${RULE}`,
      }}
    >
      <div
        className="mono"
        style={{
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: muted,
        }}
      >
        {country}
      </div>

      <h3
        className="serif-display mt-3"
        style={{
          color: text,
          fontWeight: 400,
          fontSize: 32,
          lineHeight: 1.05,
          letterSpacing: "-0.018em",
        }}
      >
        {city}
      </h3>

      <div className="mt-5 h-px w-12" style={{ background: accent }} />

      <p
        className="sans mt-5"
        style={{
          fontSize: 15,
          lineHeight: 1.55,
          color: secondary,
        }}
      >
        {role}
      </p>

      <p
        className="mono mt-5"
        style={{
          fontSize: 13,
          lineHeight: 1.65,
          letterSpacing: "0.02em",
          color: muted,
        }}
      >
        {address}
      </p>

      <dl
        className="mt-6 grid"
        style={{
          gridTemplateColumns: "88px 1fr",
          rowGap: 8,
          paddingTop: 20,
          borderTop: `1px solid ${rule}`,
        }}
      >
        <dt
          className="mono"
          style={{
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: muted,
          }}
        >
          Phone
        </dt>
        <dd
          className="mono"
          style={{
            fontSize: 13,
            letterSpacing: "0.03em",
            color: text,
          }}
        >
          {phone}
        </dd>
        <dt
          className="mono"
          style={{
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: muted,
          }}
        >
          Time zone
        </dt>
        <dd
          className="mono"
          style={{
            fontSize: 13,
            letterSpacing: "0.03em",
            color: text,
          }}
        >
          {tz}
        </dd>
      </dl>
    </div>
  );
}

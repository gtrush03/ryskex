import type { ReactNode } from "react";

// StickyDeepDive — visual sticks on the right, callouts scroll on the left.
// Pattern from Stripe's settlement walkthrough. Each callout is a numbered
// hairline block tied (visually) to a region of the visual.

type Callout = {
  index: string;
  eyebrow: string;
  title: string;
  body: string;
};

type Props = {
  /** The fixed visual on the right (e.g. <UIMockupSettlement />). */
  visual: ReactNode;
  /** Section eyebrow above the callout column. */
  eyebrow?: string;
  /** Section title above the callout column. */
  title: string;
  /** Section lede below title. */
  lede?: string;
  callouts: Callout[];
};

const sans = "'Geist Variable', Inter, system-ui, sans-serif";
const mono =
  "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

const COBALT = "#0B5199";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";

export default function StickyDeepDive({
  visual,
  eyebrow,
  title,
  lede,
  callouts,
}: Props) {
  return (
    <div className="mx-auto max-w-[1320px] px-6 md:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* LEFT — scrolling annotations */}
        <div className="lg:col-span-7">
          {eyebrow && (
            <div
              style={{
                fontFamily: mono,
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: MUTED,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 16,
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: 999,
                  background: "#2E9A53",
                  display: "inline-block",
                }}
              />
              {eyebrow}
            </div>
          )}

          <h2
            className="serif-display"
            style={{
              fontSize: 48,
              lineHeight: 1.08,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: INK,
              maxWidth: "16ch",
            }}
          >
            {title}
          </h2>

          {lede && (
            <p
              style={{
                marginTop: 20,
                fontFamily: sans,
                fontSize: 18,
                lineHeight: 1.55,
                color: "#3F4658",
                maxWidth: "48ch",
              }}
            >
              {lede}
            </p>
          )}

          {/* Callouts — vertical rail */}
          <ol
            style={{
              listStyle: "none",
              padding: 0,
              margin: "56px 0 0",
              borderLeft: `1px solid ${RULE}`,
              display: "flex",
              flexDirection: "column",
              gap: 56,
            }}
          >
            {callouts.map((c) => (
              <li key={c.index} style={{ position: "relative", paddingLeft: 32 }}>
                {/* Index marker */}
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: -16,
                    top: 2,
                    width: 32,
                    height: 32,
                    borderRadius: 999,
                    border: `1px solid ${COBALT}`,
                    background: "#F4F1EA",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: mono,
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    color: COBALT,
                  }}
                >
                  {c.index}
                </div>

                <div
                  style={{
                    fontFamily: mono,
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: MUTED,
                    marginBottom: 8,
                  }}
                >
                  {c.eyebrow}
                </div>

                <h3
                  className="serif-display"
                  style={{
                    fontSize: 28,
                    lineHeight: 1.18,
                    letterSpacing: "-0.018em",
                    fontWeight: 400,
                    color: INK,
                    marginBottom: 10,
                  }}
                >
                  {c.title}
                </h3>

                <p
                  style={{
                    fontFamily: sans,
                    fontSize: 15,
                    lineHeight: 1.6,
                    color: "#3F4658",
                    maxWidth: "52ch",
                    margin: 0,
                  }}
                >
                  {c.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* RIGHT — sticky visual */}
        <div className="lg:col-span-5">
          <div
            className="lg:sticky"
            style={{
              top: 120,
            }}
          >
            {visual}

            {/* Caption strip under visual */}
            <div
              style={{
                marginTop: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                fontFamily: mono,
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: MUTED,
              }}
            >
              <span>ryskex.ai · settlement</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span
                  aria-hidden
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: "#1FA971",
                  }}
                />
                Settled
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

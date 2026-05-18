import type { ComponentType, SVGProps } from "react";
import { Container, Eyebrow } from "../../components/ui/Container";
import {
  IconClimate,
  IconInnovation,
  IconCyber,
  IconEquity,
} from "../../components/visuals";
import { STEPS } from "../../lib/content";

/**
 * STEP TRAIL — 4 horizontal cards (Define / Structure / Place / Settle).
 * Each card: PerilIcon top-left (cobalt) + mono step index top-right
 * · 22px Geist headline · 15px body · hairline divider
 * · INPUTS / OUTPUTS key-value strip in mono.
 */

type StepIO = {
  inputs: string;
  outputs: string;
  Icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;
};

const STEP_IO: StepIO[] = [
  {
    inputs: "peril · captive · loss history",
    outputs: "parametric def · candidate trigger",
    Icon: IconClimate,
  },
  {
    inputs: "trigger · collateral · sponsor",
    outputs: "ring-fenced cell · on-chain ISIN",
    Icon: IconInnovation,
  },
  {
    inputs: "tokenised cell · taker book",
    outputs: "subscriptions cleared · cell live",
    Icon: IconCyber,
  },
  {
    inputs: "oracle attestation · trigger",
    outputs: "collateral released · cedent paid",
    Icon: IconEquity,
  },
];

export default function StepTrail() {
  return (
    <section className="relative bg-paper" data-section="hiw-steps">
      <Container size="wide" className="py-[96px] md:py-[128px]">
        <div className="mb-12 max-w-[760px] md:mb-16">
          <Eyebrow>WORKFLOW &middot; 04 STEPS</Eyebrow>
          <h2
            className="serif-display mt-4 text-[32px] md:text-[48px]"
            style={{
              lineHeight: 1.05,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: "#0B0F1E",
            }}
          >
            Four deterministic steps.
          </h2>
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const io = STEP_IO[i];
            const Icon = io.Icon;
            const isDark = i % 2 === 1;
            const bg = isDark ? "#0B2F52" : "#F4F0E8";
            const text = isDark ? "#F4F1EA" : "#0B0F1E";
            const muted = isDark ? "rgba(244,241,234,0.62)" : "#3F4658";
            const labelMuted = isDark ? "rgba(244,241,234,0.55)" : "#6B7384";
            const ruleColor = isDark ? "rgba(244,241,234,0.12)" : "#D4CCBC";
            const iconColor = isDark ? "#6E9CC8" : "#0B5199";
            return (
              <li
                key={s.n}
                className="group relative flex h-full flex-col rounded-[24px] border p-7 transition-colors duration-150"
                style={{ borderColor: isDark ? "transparent" : "#D4CCBC", background: bg, color: text }}
              >
                <div className="flex items-start justify-between">
                  <Icon
                    size={24}
                    aria-hidden
                    style={{ color: iconColor }}
                  />
                  <span
                    className="mono uppercase"
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      color: labelMuted,
                    }}
                  >
                    STEP {s.n}
                  </span>
                </div>

                <h3
                  className="sans mt-8"
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    lineHeight: 1.2,
                    letterSpacing: "-0.01em",
                    color: text,
                  }}
                >
                  {s.title}
                </h3>

                <p
                  className="sans mt-3"
                  style={{
                    fontSize: 15,
                    lineHeight: 1.55,
                    color: muted,
                  }}
                >
                  {s.body}
                </p>

                <div className="mt-auto pt-7">
                  <span
                    aria-hidden
                    className="block h-px w-full"
                    style={{ background: ruleColor }}
                  />
                  <dl className="mt-4 space-y-2">
                    <div className="flex items-baseline gap-x-3">
                      <dt
                        className="mono uppercase"
                        style={{
                          fontSize: 10,
                          fontWeight: 500,
                          letterSpacing: "0.18em",
                          color: labelMuted,
                          minWidth: 56,
                        }}
                      >
                        INPUTS
                      </dt>
                      <dd
                        className="mono"
                        style={{
                          fontSize: 11,
                          letterSpacing: "0.02em",
                          color: muted,
                        }}
                      >
                        {io.inputs}
                      </dd>
                    </div>
                    <div className="flex items-baseline gap-x-3">
                      <dt
                        className="mono uppercase"
                        style={{
                          fontSize: 10,
                          fontWeight: 500,
                          letterSpacing: "0.18em",
                          color: labelMuted,
                          minWidth: 56,
                        }}
                      >
                        OUTPUTS
                      </dt>
                      <dd
                        className="mono"
                        style={{
                          fontSize: 11,
                          letterSpacing: "0.02em",
                          color: text,
                        }}
                      >
                        {io.outputs}
                      </dd>
                    </div>
                  </dl>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

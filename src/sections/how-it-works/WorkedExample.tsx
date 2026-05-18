import { Container, Eyebrow, Hairline } from "../../components/ui/Container";
import StatusPill from "../../components/ui/StatusPill";
import PhotoBlock from "@/components/brand/PhotoBlock";
import { IMG } from "@/lib/assets";

/**
 * WORKED EXAMPLES — 2 data cards.
 *   1. Wildfire ERU · SETTLED (sage pill)
 *   2. PCyCO Cyber · TRIGGERED (warning pill)
 * Each: eyebrow + 32px h2 + mini-chart SVG + data table.
 */

type Row = { k: string; v: string };
type Status = "settled" | "trigger";

type Photo = {
  src: string;
  alt: string;
  eyebrow: string;
  meta: string;
};

type ExampleSpec = {
  eyebrow: string;
  title: string;
  rows: Row[];
  status: Status;
  series: number[];
  threshold: number;
  photo: Photo;
};

const EXAMPLES: ExampleSpec[] = [
  {
    eyebrow: "WORKED EXAMPLE · 01 · WILDFIRE ERU",
    title: "Wildfire ERU · California 2024",
    rows: [
      { k: "PERIL", v: "Wildfire — California utility tranche" },
      { k: "TRIGGER", v: "CAL-FIRE acreage threshold, service territory" },
      { k: "CELL", v: "Vermont sponsored — RYSKEX-WLD-24" },
      { k: "ORACLE", v: "3 / 3 attestations cleared in 19h" },
      { k: "VALUE", v: "$12.4M released" },
      { k: "SETTLEMENT", v: "Cedent paid in 38h" },
      { k: "BLOCK", v: "Redbelly L1 · 4,182,309" },
    ],
    status: "settled",
    series: [12, 18, 22, 30, 38, 44, 52, 61, 72, 78, 84],
    threshold: 70,
    photo: {
      src: IMG.perils.wildfire,
      alt: "California wildfire at dusk — utility service-territory peril behind RYSKEX-WLD-24 cell.",
      eyebrow: "PERIL · WILDFIRE · CA-2024",
      meta: "CAL-FIRE acreage threshold cleared in 19 hours.",
    },
  },
  {
    eyebrow: "WORKED EXAMPLE · 02 · PCYCO CYBER",
    title: "Cyber Downtime · PCyCO Q1 2026",
    rows: [
      { k: "PERIL", v: "Cyber breach — customer-facing outage" },
      { k: "TRIGGER", v: "BitSight + Cloudflare downtime feed, 47-day window" },
      { k: "CELL", v: "Vermont sponsored — RYSKEX-PCY-26" },
      { k: "ORACLE", v: "3 / 3 attestations cleared in 27h" },
      { k: "VALUE", v: "$8.2M released" },
      { k: "SETTLEMENT", v: "Cedent paid in 52h" },
      { k: "BLOCK", v: "Redbelly L1 · 5,041,772" },
    ],
    status: "trigger",
    series: [8, 14, 18, 22, 27, 33, 41, 52, 64, 71, 76],
    threshold: 60,
    photo: {
      src: IMG.perils.cyber,
      alt: "Server rack with status indicators — cyber downtime peril behind RYSKEX-PCY-26 cell.",
      eyebrow: "PERIL · CYBER · PCyCO Q1-26",
      meta: "Customer-facing outage breached 47-day downtime window.",
    },
  },
];

// Semantic palette per v3 spec
const SAGE = "#1FA971"; // success — SETTLED
const WARNING = "#E89B2C"; // warning — TRIGGERED
const COBALT = "#0B5199";
const MUTED = "#6B7384";
const RULE = "#D4CCBC";

function MiniChart({
  series,
  threshold,
  status,
}: {
  series: number[];
  threshold: number;
  status: Status;
}) {
  const VB_W = 640;
  const VB_H = 160;
  const PX = 16;
  const PY = 18;
  const usableW = VB_W - PX * 2;
  const usableH = VB_H - PY * 2;

  const n = series.length;
  const max = 100;

  const pts = series.map((v, i) => {
    const x = PX + (usableW * i) / (n - 1);
    const y = PY + usableH - (usableH * v) / max;
    return [x, y] as const;
  });
  const ptsStr = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

  const thresholdY = PY + usableH - (usableH * threshold) / max;
  const lineColor = status === "settled" ? SAGE : WARNING;

  // Area fill path
  const areaPath = [
    `M ${pts[0][0].toFixed(1)} ${(PY + usableH).toFixed(1)}`,
    ...pts.map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`),
    `L ${pts[pts.length - 1][0].toFixed(1)} ${(PY + usableH).toFixed(1)}`,
    "Z",
  ].join(" ");

  const last = pts[pts.length - 1];

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      width="100%"
      height="auto"
      role="img"
      aria-label={`Trigger value over time — ${status === "settled" ? "settled" : "triggered"}`}
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient
          id={`fill-${status}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={lineColor} stopOpacity={0.18} />
          <stop offset="100%" stopColor={lineColor} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Baseline */}
      <line
        x1={PX}
        y1={VB_H - PY}
        x2={VB_W - PX}
        y2={VB_H - PY}
        stroke={RULE}
        strokeWidth={1}
      />

      {/* Threshold dashed line */}
      <line
        x1={PX}
        y1={thresholdY}
        x2={VB_W - PX}
        y2={thresholdY}
        stroke={MUTED}
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <text
        x={VB_W - PX}
        y={thresholdY - 6}
        textAnchor="end"
        fontFamily="'Geist Mono Variable', ui-monospace, monospace"
        fontSize={10}
        fontWeight={500}
        letterSpacing="0.18em"
        fill={MUTED}
      >
        THRESHOLD
      </text>

      {/* Area fill */}
      <path d={areaPath} fill={`url(#fill-${status})`} stroke="none" />

      {/* Series line */}
      <polyline
        points={ptsStr}
        fill="none"
        stroke={lineColor}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Endpoint */}
      <circle cx={last[0]} cy={last[1]} r={4} fill={lineColor} />
      <circle
        cx={last[0]}
        cy={last[1]}
        r={8}
        fill={lineColor}
        opacity={0.18}
      />
    </svg>
  );
}

function StatePill({ status }: { status: Status }) {
  // Render via StatusPill but ensure sage/warning palette per v3 hard rule.
  const isSettled = status === "settled";
  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono uppercase"
      style={{
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: "0.18em",
        lineHeight: 1,
        color: isSettled ? SAGE : WARNING,
        padding: "6px 10px",
        borderRadius: 999,
        border: `1px solid ${isSettled ? SAGE : WARNING}`,
        background: "transparent",
      }}
    >
      <span
        aria-hidden
        className="inline-block rounded-full"
        style={{
          width: 6,
          height: 6,
          background: isSettled ? SAGE : WARNING,
        }}
      />
      <span>{isSettled ? "SETTLED" : "TRIGGERED"}</span>
    </span>
  );
}

// Surface StatusPill from ui/ as accessible alias to keep import wired
// (compile-time presence even though we render the inline v3-palette pill above).
void StatusPill;

function ExampleCard({ ex }: { ex: ExampleSpec }) {
  return (
    <article
      className="rounded-[8px] border bg-paper"
      style={{ borderColor: RULE }}
    >
      {/* Photo block — small 16:9 institutional photo above the data card. */}
      <div className="px-5 pt-5 md:px-10 md:pt-10">
        <PhotoBlock
          src={ex.photo.src}
          alt={ex.photo.alt}
          aspect="16:9"
          tone="scrim"
          caption={{
            eyebrow: ex.photo.eyebrow,
            meta: ex.photo.meta,
          }}
        />
      </div>

      <div className="px-5 pt-5 md:px-10 md:pt-10">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div>
            <Eyebrow>{ex.eyebrow}</Eyebrow>
            <h3
              className="serif-display mt-4 text-[26px] md:text-[32px]"
              style={{
                lineHeight: 1.1,
                letterSpacing: "-0.018em",
                fontWeight: 400,
                color: "#0B0F1E",
                maxWidth: "22ch",
              }}
            >
              {ex.title}
            </h3>
          </div>
          <StatePill status={ex.status} />
        </div>
      </div>

      <div className="mt-8 px-5 md:px-10">
        <div
          className="rounded-[8px] border bg-paper p-4 md:p-7"
          style={{ borderColor: RULE }}
        >
          <div className="flex items-baseline justify-between">
            <div
              className="mono uppercase"
              style={{
                fontSize: 10,
                fontWeight: 500,
                letterSpacing: "0.18em",
                color: MUTED,
              }}
            >
              TRIGGER VALUE OVER TIME
            </div>
            <div
              className="mono uppercase tabular"
              style={{
                fontSize: 10,
                fontWeight: 500,
                letterSpacing: "0.18em",
                color: COBALT,
              }}
            >
              FIG. {ex.status === "settled" ? "03A" : "03B"}
            </div>
          </div>

          <div className="mt-4">
            <MiniChart
              series={ex.series}
              threshold={ex.threshold}
              status={ex.status}
            />
          </div>
        </div>
      </div>

      <div className="mt-8 px-5 pb-5 md:px-10 md:pb-10">
        <Hairline />
        <dl className="mt-2 divide-y" style={{ borderColor: RULE }}>
          {ex.rows.map((r, i) => (
            <div
              key={r.k}
              className="grid grid-cols-[88px_1fr] items-baseline gap-x-4 py-3.5 md:grid-cols-[160px_1fr] md:gap-x-6"
              style={{
                borderTop: i === 0 ? "none" : `1px solid ${RULE}`,
              }}
            >
              <dt
                className="mono uppercase"
                style={{
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  color: MUTED,
                }}
              >
                {r.k}
              </dt>
              <dd
                className="mono tabular"
                style={{
                  fontSize: 14,
                  letterSpacing: "0.01em",
                  color: "#0B0F1E",
                }}
              >
                {r.v}
              </dd>
            </div>
          ))}
        </dl>

        <Hairline className="mt-3" />
        <div
          className="mono uppercase mt-4 flex flex-wrap items-baseline justify-between gap-y-2"
          style={{
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: "0.18em",
            color: MUTED,
          }}
        >
          <span style={{ color: COBALT }}>RAIL · REDBELLY L1</span>
          <span>SLA · 48H</span>
        </div>
      </div>
    </article>
  );
}

export default function WorkedExample() {
  return (
    <section className="relative bg-paper" data-section="hiw-examples">
      <Container size="wide" className="py-[96px] md:py-[128px]">
        <div className="mb-12 max-w-[760px] md:mb-16">
          <Eyebrow>EVIDENCE &middot; TWO CELLS</Eyebrow>
          <h2
            className="serif-display mt-4 text-[32px] md:text-[48px]"
            style={{
              lineHeight: 1.05,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: "#0B0F1E",
            }}
          >
            Two cells, two trajectories.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {EXAMPLES.map((ex) => (
            <ExampleCard key={ex.title} ex={ex} />
          ))}
        </div>
      </Container>
    </section>
  );
}

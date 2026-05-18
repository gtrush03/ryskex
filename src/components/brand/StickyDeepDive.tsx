import type { ReactNode } from "react";

// Two-column layout for the settlement UI deep-dive (section 07).
// LEFT (6 cols): callouts that scroll past.
// RIGHT (6 cols): media (e.g. UIMockupSettlement) that stays sticky to top.
// Each callout is a small hairline card with mono index + headline + body.
type Callout = {
  label: string;
  body: string;
};

type Props = {
  media: ReactNode;
  callouts: Callout[];
  className?: string;
  /** Override sticky top offset (default 80px to clear 72px nav + breathing room). */
  stickyTop?: number;
  /** Reverse so media is on the LEFT (default false → media RIGHT). */
  mediaLeft?: boolean;
};

export default function StickyDeepDive({
  media,
  callouts,
  className = "",
  stickyTop = 80,
  mediaLeft = false,
}: Props) {
  const mediaCol = (
    <div className="lg:col-span-6">
      <div
        className="lg:sticky"
        style={{
          top: stickyTop,
        }}
      >
        {media}
      </div>
    </div>
  );

  const calloutsCol = (
    <div className="lg:col-span-6 flex flex-col gap-7 lg:gap-12">
      {callouts.map((c, i) => (
        <article
          key={`${c.label}-${i}`}
          className="px-5 py-6 lg:px-8 lg:py-7"
          style={{
            border: "1px solid var(--color-rule, #D4CCBC)",
            borderRadius: 12,
            background: "transparent",
          }}
        >
          <div
            className="flex items-baseline"
            style={{ gap: 12, marginBottom: 12 }}
          >
            <span
              className="mono"
              style={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--color-muted, #6B7384)",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3
              className="sans text-[19px] lg:text-[22px]"
              style={{
                fontWeight: 600,
                letterSpacing: "-0.01em",
                lineHeight: 1.25,
                color: "var(--color-ink, #0B0F1E)",
                margin: 0,
              }}
            >
              {c.label}
            </h3>
          </div>
          <p
            className="sans"
            style={{
              fontSize: 15,
              lineHeight: 1.6,
              color: "var(--color-muted, #6B7384)",
              margin: 0,
            }}
          >
            {c.body}
          </p>
        </article>
      ))}
    </div>
  );

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 ${className}`.trim()}
    >
      {mediaLeft ? (
        <>
          {mediaCol}
          {calloutsCol}
        </>
      ) : (
        <>
          {calloutsCol}
          {mediaCol}
        </>
      )}
    </div>
  );
}

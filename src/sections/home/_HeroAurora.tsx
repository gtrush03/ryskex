import type { ReactNode, CSSProperties } from "react";

// HeroAurora — engineered aurora-gradient ink ground.
// Multi-radial cobalt + violet + cyan over deep ink. Reused by Hero, StatsStrip,
// CtaBand. The grain overlay is a very faint repeating noise to keep the
// gradient from banding on big surfaces.

const AURORA: CSSProperties = {
  background:
    "radial-gradient(circle at 22% 28%, rgba(11, 81, 153,0.42) 0%, transparent 52%)," +
    "radial-gradient(circle at 78% 62%, rgba(28, 106, 176,0.32) 0%, transparent 56%)," +
    "radial-gradient(circle at 52% 95%, rgba(46, 154, 83,0.18) 0%, transparent 48%)," +
    "linear-gradient(135deg, #050814 0%, #0B0F1E 100%)",
};

const GRAIN: CSSProperties = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  mixBlendMode: "overlay",
  opacity: 0.05,
  background:
    "repeating-linear-gradient(0deg, rgba(244,241,234,0.18) 0 1px, transparent 1px 3px)," +
    "repeating-linear-gradient(90deg, rgba(244,241,234,0.18) 0 1px, transparent 1px 3px)",
};

type Props = {
  children: ReactNode;
  className?: string;
  /** intensity 1 = default, 0 = solid ink, 2 = bloomier. */
  intensity?: 0 | 1 | 2;
  /** add a top/bottom hairline rule on ink */
  rule?: boolean;
  style?: CSSProperties;
};

export default function HeroAurora({
  children,
  className = "",
  intensity = 1,
  rule = false,
  style,
}: Props) {
  const ground =
    intensity === 0
      ? { background: "linear-gradient(135deg, #050814 0%, #0B0F1E 100%)" }
      : intensity === 2
        ? {
            background:
              "radial-gradient(circle at 20% 25%, rgba(11, 81, 153,0.55) 0%, transparent 55%)," +
              "radial-gradient(circle at 80% 60%, rgba(28, 106, 176,0.42) 0%, transparent 58%)," +
              "radial-gradient(circle at 50% 100%, rgba(46, 154, 83,0.26) 0%, transparent 50%)," +
              "linear-gradient(135deg, #050814 0%, #0B0F1E 100%)",
          }
        : AURORA;

  return (
    <div
      className={`relative isolate overflow-hidden text-[#F4F1EA] ${className}`.trim()}
      style={{
        ...ground,
        borderTop: rule ? "1px solid rgba(244,241,234,0.10)" : undefined,
        borderBottom: rule ? "1px solid rgba(244,241,234,0.10)" : undefined,
        ...style,
      }}
    >
      <div aria-hidden style={GRAIN} />
      <div className="relative">{children}</div>
    </div>
  );
}

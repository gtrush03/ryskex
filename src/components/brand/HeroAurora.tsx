import type { ReactNode } from "react";

// Section wrapper with the engineered aurora gradient ground.
// The actual gradient lives in global.css (`.hero-aurora`) so the multi-radial
// + linear stack can be tuned in one place. This component just stacks the
// content above it with proper z-indexing.
type Props = {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "header";
};

export default function HeroAurora({
  children,
  className = "",
  as: Tag = "section",
}: Props) {
  return (
    <Tag
      className={`hero-aurora relative isolate overflow-hidden ${className}`.trim()}
      style={{ color: "var(--color-paper, #F4F1EA)" }}
    >
      {/* z-0: gradient ground (from .hero-aurora background) */}
      {/* z-10: subtle grain/noise placeholder hook for future texture pass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at top, transparent 0%, rgba(5,8,20,0.25) 100%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </Tag>
  );
}

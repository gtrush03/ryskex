import type { ReactNode } from "react";

// Binary widths — per master spec §3. No universal "xl" default.
// Each section now picks the width that fits its content register.
type Size = "intimate" | "editorial" | "default" | "wide" | "bleed";

const widths: Record<Size, string> = {
  intimate: "max-w-[640px]",   // intimate prose
  editorial: "max-w-[960px]",  // editorial column
  default: "max-w-[1200px]",   // standard page width
  wide: "max-w-[1440px]",      // wider grids
  bleed: "max-w-none px-0",    // full-bleed (px-0 overrides outer padding)
};

export function Container({
  children,
  className = "",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: Size;
}) {
  const max = widths[size];
  // bleed sets its own px-0; others get the standard editorial padding.
  const pad = size === "bleed" ? "" : "px-6 md:px-10";
  return (
    <div className={`mx-auto ${pad} ${max} ${className}`.trim()}>
      {children}
    </div>
  );
}

// Eyebrow — IBM Plex Mono 11px uppercase, tracked 0.16em. Replaces inline duplicates.
export function Eyebrow({
  children,
  onDark,
  className = "",
}: {
  children: ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`mono uppercase tracking-[0.16em] text-[11px] font-medium leading-[1.2] ${className}`.trim()}
      style={{ color: onDark ? "rgba(237,230,216,0.7)" : "#6B6259" }}
    >
      {children}
    </div>
  );
}

// 1px hairline rule (D4CCBC). Can be inline (span) or block (default).
export function Hairline({
  className = "",
  inline = false,
  width,
}: {
  className?: string;
  inline?: boolean;
  width?: string | number;
}) {
  const Tag = inline ? "span" : "div";
  const style = width ? { width: typeof width === "number" ? `${width}px` : width } : undefined;
  return (
    <Tag
      role="separator"
      aria-orientation="horizontal"
      className={`bg-[#D4CCBC] ${inline ? "inline-block align-middle" : "block w-full"} h-px ${className}`.trim()}
      style={style}
    />
  );
}

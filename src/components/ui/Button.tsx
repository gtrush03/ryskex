import { Link } from "react-router-dom";
import type { ReactNode } from "react";

// Five variants — BloomFi-pivot spec:
//   primary   → BLACK pill, the single brand CTA (was cobalt)
//   cobalt    → cobalt pill, for places that still need brand-blue
//   secondary → ink ground, default solid for non-hero CTAs
//   ink       → legacy alias to secondary (kept so existing pages don't break)
//   text      → underlined text link with arrow micro-anim
type Variant = "primary" | "cobalt" | "secondary" | "ink" | "text";
type Size = "md" | "lg";

type Props = {
  to?: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
  type?: "button" | "submit" | "reset";
  /** Stretch to fill the container — useful for stacked mobile CTAs. */
  fullWidth?: boolean;
};

// Geist 500 for every button label — never serif.
// min-h-[44px] guarantees an accessible tap target on touch devices.
const base =
  "sans group items-center justify-center gap-2 font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5199]";

// Solid pill sizes carry a 44px min tap target. The `text` variant overrides
// padding/min-height itself, so the floor never affects inline links.
const sizes: Record<Size, string> = {
  md: "px-4 py-2 text-[13px] rounded-full min-h-[44px]",
  lg: "px-5 py-2.5 text-[14px] rounded-full min-h-[44px]",
};

// Primary — BLACK pill, the new brand CTA (BloomFi-style).
// Cobalt — opt-in brand-blue pill for places we explicitly want it.
// Secondary/ink — deep navy-black, default for every other CTA.
// Text — underlined link with arrow that translates 4px right on hover.
const variants: Record<Variant, string> = {
  primary:
    "bg-black text-[#F4F1EA] hover:bg-[#1A1A1A]",
  cobalt:
    "bg-[#0B5199] text-[#F4F1EA] hover:bg-[#6E9CC8]",
  secondary:
    "bg-[#0B0F1E] text-[#F4F1EA] hover:bg-[#050814]",
  ink:
    "bg-[#0B0F1E] text-[#F4F1EA] hover:bg-[#050814]",
  text:
    "!rounded-none !px-0 !py-1 !min-h-0 text-[#0B0F1E] underline underline-offset-[6px] decoration-1 hover:decoration-2",
};

export default function Button({
  to,
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
  type = "button",
  fullWidth = false,
}: Props) {
  const widthCls = fullWidth ? "flex w-full" : "inline-flex";
  const cls = `${base} ${widthCls} ${sizes[size]} ${variants[variant]} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden="true"
          className="opacity-80 -mt-px inline-block transition-transform duration-[160ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
        >
          →
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {content}
    </button>
  );
}

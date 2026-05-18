// RYSKEX v3 — "The Cell" logo mark.
// 4-quadrant SVG square with center dot. Used in nav (left of wordmark)
// and favicon. Uses currentColor so it can be re-tinted by parent.

type Props = {
  size?: number;
  className?: string;
  title?: string;
};

export default function LogoMark({
  size = 24,
  className = "",
  title = "RYSKEX",
}: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      role="img"
      aria-label={title}
      className={className}
    >
      <title>{title}</title>
      <rect x="3" y="3" width="18" height="18" />
      <line x1="12" y1="3" x2="12" y2="21" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

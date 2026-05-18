// RYSKEX v3 — Wordmark.
// Bloomberg ticker register: Geist Mono Variable, weight 600,
// 0.08em tracking, uppercase. NOT serif, NOT sans.

type Props = {
  size?: number;
  className?: string;
  color?: string;
};

export default function Wordmark({
  size = 18,
  className = "",
  color,
}: Props) {
  return (
    <span
      className={className}
      style={{
        fontFamily:
          '"Geist Mono Variable", ui-monospace, monospace',
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontSize: `${size}px`,
        lineHeight: 1,
        color: color ?? "currentColor",
        fontFeatureSettings: '"tnum" 1, "lnum" 1',
        whiteSpace: "nowrap",
      }}
    >
      RYSKEX
    </span>
  );
}

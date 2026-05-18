// RYSKEX — official logo lockup.
// Renders the prepared wordmark asset (node motif + "RYSKEX").
//   variant="color" — green node + ink wordmark, for LIGHT surfaces (paper).
//   variant="white" — green node + white wordmark, for DARK surfaces.
// `height` is the rendered logo height in px; width scales by the
// fixed brand aspect ratio (~5.77:1). Respects min-size: 32px desktop /
// 24px mobile is enforced by callers.

import logoColor from "../../assets/brand/logo-color.png";
import logoWhite from "../../assets/brand/logo-white.png";

const ASPECT = 5.77; // width / height — fixed brand lockup ratio

type Props = {
  variant?: "color" | "white";
  height?: number;
  className?: string;
  title?: string;
};

export default function Logo({
  variant = "color",
  height = 32,
  className = "",
  title = "RYSKEX",
}: Props) {
  const src = variant === "white" ? logoWhite : logoColor;
  return (
    <img
      src={src}
      alt={title}
      width={Math.round(height * ASPECT)}
      height={height}
      className={className}
      style={{
        width: "auto",
        display: "block",
        userSelect: "none",
      }}
      draggable={false}
    />
  );
}

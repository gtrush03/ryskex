// Curved smooth SVG path — full-width section divider ornament.
// Stroke inherits `currentColor`; tweak `amplitude` for flatness.

import type { FC, SVGProps } from "react";

export interface RibbonProps extends Omit<SVGProps<SVGSVGElement>, "width" | "height"> {
  width?: number | string;
  height?: number | string;
  amplitude?: number;
  strokeWidth?: number;
  filled?: boolean;
  className?: string;
}

export const Ribbon: FC<RibbonProps> = ({
  width = "100%",
  height = 80,
  amplitude = 24,
  strokeWidth = 1,
  filled = false,
  className,
  ...rest
}) => {
  const VW = 1200;
  const VH = 120;
  const mid = VH / 2;
  const a = amplitude;
  // Cubic-bezier sweep that returns symmetrically — gives the "ribbon" feel
  const path = `
    M0,${mid}
    C${VW * 0.2},${mid - a} ${VW * 0.35},${mid + a} ${VW * 0.5},${mid}
    C${VW * 0.65},${mid - a} ${VW * 0.8},${mid + a} ${VW},${mid}
  `;
  const fillPath = `
    M0,${mid}
    C${VW * 0.2},${mid - a} ${VW * 0.35},${mid + a} ${VW * 0.5},${mid}
    C${VW * 0.65},${mid - a} ${VW * 0.8},${mid + a} ${VW},${mid}
    L${VW},${VH} L0,${VH} Z
  `;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${VW} ${VH}`}
      width={width}
      height={height}
      preserveAspectRatio="none"
      role="presentation"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {filled ? (
        <path d={fillPath} fill="currentColor" opacity={0.08} />
      ) : null}
      <path d={path} fill="none" stroke="currentColor" strokeWidth={strokeWidth} opacity={0.5} />
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.5}
        opacity={0.2}
        transform={`translate(0,${a * 0.6})`}
      />
    </svg>
  );
};

// Thin geometric grid — background texture for editorial sections.
// Tiles via SVG <pattern> so any size renders crisp; inherits `currentColor`.

import type { FC, SVGProps } from "react";

export interface GridProps extends Omit<SVGProps<SVGSVGElement>, "size"> {
  size?: number | string;
  cell?: number;
  strokeWidth?: number;
  opacity?: number;
  className?: string;
}

export const Grid: FC<GridProps> = ({
  size = "100%",
  cell = 48,
  strokeWidth = 0.5,
  opacity = 0.25,
  className,
  ...rest
}) => {
  const pid = `grid-${cell}-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      role="presentation"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <defs>
        <pattern id={pid} width={cell} height={cell} patternUnits="userSpaceOnUse">
          <path
            d={`M ${cell} 0 L 0 0 0 ${cell}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            opacity={opacity}
          />
          {/* Quarter-cell tick marks for an 8×8 inner cadence */}
          <line
            x1={cell / 2}
            y1={0}
            x2={cell / 2}
            y2={2}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            opacity={opacity * 0.6}
          />
          <line
            x1={0}
            y1={cell / 2}
            x2={2}
            y2={cell / 2}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            opacity={opacity * 0.6}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${pid})`} />
    </svg>
  );
};

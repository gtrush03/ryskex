// Soft watercolor brush — Lazard-style powder-blue smear.
// Renders behind editorial type / numbers / headlines. Tintable via `fill`.

import type { FC, SVGProps } from "react";

export interface BrushStrokeProps extends Omit<SVGProps<SVGSVGElement>, "fill"> {
  width?: number | string;
  height?: number | string;
  fill?: string;
  opacity?: number;
  className?: string;
}

export const BrushStroke: FC<BrushStrokeProps> = ({
  width = 480,
  height = 200,
  fill = "#a9c4e8",
  opacity = 0.55,
  className,
  ...rest
}) => {
  const gid = `bs-grad-${Math.random().toString(36).slice(2, 8)}`;
  const bid = `bs-blur-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 480 200"
      width={width}
      height={height}
      role="presentation"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <defs>
        <radialGradient id={gid} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor={fill} stopOpacity={opacity} />
          <stop offset="55%" stopColor={fill} stopOpacity={opacity * 0.5} />
          <stop offset="100%" stopColor={fill} stopOpacity={0} />
        </radialGradient>
        <filter id={bid} x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {/* Three overlapping blobs to fake watercolor bleed */}
      <g filter={`url(#${bid})`}>
        <path
          d="M30,110 C90,40 200,30 280,70 C360,110 430,90 450,130 C420,165 320,170 220,150 C140,135 70,160 30,110 Z"
          fill={`url(#${gid})`}
        />
        <ellipse cx="150" cy="100" rx="100" ry="38" fill={fill} fillOpacity={opacity * 0.4} />
        <ellipse cx="320" cy="115" rx="120" ry="42" fill={fill} fillOpacity={opacity * 0.35} />
      </g>
    </svg>
  );
};

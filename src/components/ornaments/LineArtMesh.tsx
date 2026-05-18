// Concentric circles + intersecting lines. Anthropic-style line-art plate.
// Inherits color via `currentColor` — set the surrounding text color to tint it.

import type { FC, SVGProps } from "react";

export interface LineArtMeshProps extends Omit<SVGProps<SVGSVGElement>, "size"> {
  size?: number | string;
  strokeWidth?: number;
  className?: string;
  rings?: number;
  rays?: number;
}

export const LineArtMesh: FC<LineArtMeshProps> = ({
  size = 400,
  strokeWidth = 0.6,
  rings = 9,
  rays = 12,
  className,
  ...rest
}) => {
  const cx = 200;
  const cy = 200;
  const maxR = 188;

  const ringEls = Array.from({ length: rings }, (_, i) => {
    const r = ((i + 1) / rings) * maxR;
    return (
      <circle
        key={`r-${i}`}
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        opacity={0.35 + (i / rings) * 0.4}
      />
    );
  });

  const rayEls = Array.from({ length: rays }, (_, i) => {
    const a = (i / rays) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * 8;
    const y1 = cy + Math.sin(a) * 8;
    const x2 = cx + Math.cos(a) * maxR;
    const y2 = cy + Math.sin(a) * maxR;
    return (
      <line
        key={`l-${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        opacity={0.45}
      />
    );
  });

  // Two chord lines for the off-axis Anthropic feel
  const chords = (
    <>
      <line x1={20} y1={150} x2={380} y2={250} stroke="currentColor" strokeWidth={strokeWidth} opacity={0.25} />
      <line x1={120} y1={20} x2={280} y2={380} stroke="currentColor" strokeWidth={strokeWidth} opacity={0.25} />
    </>
  );

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
      width={size}
      height={size}
      role="presentation"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {chords}
      {ringEls}
      {rayEls}
      <circle cx={cx} cy={cy} r={2} fill="currentColor" />
    </svg>
  );
};

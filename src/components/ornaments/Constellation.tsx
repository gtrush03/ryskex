// Dots connected by thin lines — Glean-style abstract network graph.
// Deterministic node layout (seeded by `seed` prop) so it renders identically on SSR + client.

import type { FC, SVGProps } from "react";
import { useMemo } from "react";

export interface ConstellationProps extends Omit<SVGProps<SVGSVGElement>, "size"> {
  size?: number | string;
  nodes?: number;
  seed?: number;
  strokeWidth?: number;
  className?: string;
}

// Mulberry32 — small deterministic PRNG
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const Constellation: FC<ConstellationProps> = ({
  size = 400,
  nodes = 22,
  seed = 7,
  strokeWidth = 0.5,
  className,
  ...rest
}) => {
  const { pts, links } = useMemo(() => {
    const r = rng(seed);
    const W = 400;
    const H = 400;
    const pts = Array.from({ length: nodes }, () => ({
      x: 24 + r() * (W - 48),
      y: 24 + r() * (H - 48),
    }));
    // Connect each node to its 2 nearest neighbors
    const links: Array<[number, number]> = [];
    for (let i = 0; i < pts.length; i++) {
      const dists = pts
        .map((p, j) => ({ j, d: Math.hypot(p.x - pts[i].x, p.y - pts[i].y) }))
        .filter((x) => x.j !== i)
        .sort((a, b) => a.d - b.d);
      links.push([i, dists[0].j]);
      if (dists[1]) links.push([i, dists[1].j]);
    }
    return { pts, links };
  }, [nodes, seed]);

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
      <g stroke="currentColor" strokeWidth={strokeWidth} opacity={0.35}>
        {links.map(([a, b], i) => (
          <line key={`ln-${i}`} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} />
        ))}
      </g>
      <g fill="currentColor">
        {pts.map((p, i) => (
          <circle key={`pt-${i}`} cx={p.x} cy={p.y} r={1.6} />
        ))}
      </g>
    </svg>
  );
};

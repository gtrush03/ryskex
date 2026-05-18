// PhotoMontage — editorial 3-photo composition. Asymmetric institutional
// layout: 1 large left tile (8 cols, full height) + 2 stacked right tiles
// (4 cols × 2 rows). Hairline borders, 0 radius for editorial cohesion,
// optional caption line below the grid.
//
// Used for "why this matters" moments — clusters that show a peril from
// three angles (e.g., satellite shot + ground impact + capital flow).

import type { CSSProperties } from "react";

type MontageImage = {
  src: string;
  alt: string;
  label?: string;
};

type Props = {
  images: [MontageImage, MontageImage, MontageImage] | MontageImage[];
  caption?: string;
  className?: string;
};

function Tile({
  img,
  style,
}: {
  img: MontageImage;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        position: "relative",
        border: "1px solid var(--color-rule, #D4CCBC)",
        borderRadius: 0,
        overflow: "hidden",
        background: "var(--color-mist, #E8E4DA)",
        ...style,
      }}
    >
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        decoding="async"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />
      {img.label && (
        <span
          className="eyebrow"
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 8px",
            background: "var(--color-paper, #F4F1EA)",
            border: "1px solid var(--color-rule, #D4CCBC)",
            color: "var(--color-ink, #0B0F1E)",
            fontSize: 10,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "#0B5199",
              flexShrink: 0,
            }}
          />
          {img.label}
        </span>
      )}
    </div>
  );
}

export default function PhotoMontage({
  images,
  caption,
  className = "",
}: Props) {
  // Defensive: require exactly 3 images. Truncate or pad with the first.
  const safe: MontageImage[] = images.slice(0, 3);
  while (safe.length < 3) safe.push(images[0] ?? { src: "", alt: "" });
  const [left, topRight, bottomRight] = safe;

  return (
    <figure
      className={`w-full ${className}`.trim()}
      style={{ margin: 0 }}
    >
      {/* Mobile: stacked single column — one large tile + a 2-up row.
          No pinned overall aspect ratio so tiles never overflow 375px. */}
      <div className="grid gap-3 lg:hidden">
        <Tile img={left} style={{ aspectRatio: "3 / 2" }} />
        <div className="grid grid-cols-2 gap-3">
          <Tile img={topRight} style={{ aspectRatio: "1 / 1" }} />
          <Tile img={bottomRight} style={{ aspectRatio: "1 / 1" }} />
        </div>
      </div>

      {/* Desktop: asymmetric 12-col editorial montage, pinned to 3:2. */}
      <div
        className="hidden lg:grid"
        style={{
          gridTemplateColumns: "repeat(12, 1fr)",
          gridTemplateRows: "1fr 1fr",
          gap: 12,
          // Pin the overall montage to a 3:2 institutional editorial ratio.
          aspectRatio: "3 / 2",
        }}
      >
        <Tile
          img={left}
          style={{ gridColumn: "1 / span 8", gridRow: "1 / span 2" }}
        />
        <Tile
          img={topRight}
          style={{ gridColumn: "9 / span 4", gridRow: "1 / span 1" }}
        />
        <Tile
          img={bottomRight}
          style={{ gridColumn: "9 / span 4", gridRow: "2 / span 1" }}
        />
      </div>

      {caption && (
        <figcaption
          className="sans"
          style={{
            marginTop: 14,
            fontSize: 13,
            fontWeight: 400,
            lineHeight: 1.45,
            color: "var(--color-muted, #6B7384)",
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

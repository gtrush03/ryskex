// PhotoTile — smaller, gridable photo card. Used in 3-up or 4-up grids
// ("perils we cover", "offices", "case studies"). Hairline border, 8px
// radius (card register), optional top-left eyebrow label, and an
// optional caption line below the image.

type Aspect = "4:5" | "1:1" | "3:4";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  label?: string;
  aspect?: Aspect;
  className?: string;
};

const ASPECT_RATIO: Record<Aspect, string> = {
  "4:5": "4 / 5",
  "1:1": "1 / 1",
  "3:4": "3 / 4",
};

export default function PhotoTile({
  src,
  alt,
  caption,
  label,
  aspect = "4:5",
  className = "",
}: Props) {
  return (
    <figure
      className={`relative w-full ${className}`.trim()}
      style={{ margin: 0 }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: ASPECT_RATIO[aspect],
          border: "1px solid var(--color-rule, #D4CCBC)",
          borderRadius: 8,
          overflow: "hidden",
          background: "var(--color-mist, #E8E4DA)",
        }}
      >
        <img
          src={src}
          alt={alt}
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

        {/* Top-left eyebrow label — cobalt dot + mono caps over a paper chip. */}
        {label && (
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
              borderRadius: 4,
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
            {label}
          </span>
        )}
      </div>

      {caption && (
        <figcaption
          className="sans"
          style={{
            marginTop: 10,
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

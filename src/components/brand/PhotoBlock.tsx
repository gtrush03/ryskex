// PhotoBlock — large, hero-grade photo block for section breakers and
// "show what this peril looks like" editorial moments. Full-bleed feel:
// hairline border, 0 radius, optional scrim/duotone tone treatment, and
// an optional caption rail below with eyebrow (cobalt dot + mono caps),
// Satoshi 500 title, and muted meta line.
//
// Used by D7/D8 page composers. Standalone-renderable with sensible defaults.

type Aspect = "21:9" | "16:9" | "4:3" | "square";
type Tone = "scrim" | "duotone" | "plain";

type Caption = {
  eyebrow?: string;
  title?: string;
  meta?: string;
};

type Props = {
  src: string;
  alt: string;
  caption?: Caption;
  aspect?: Aspect;
  tone?: Tone;
  className?: string;
};

const ASPECT_RATIO: Record<Aspect, string> = {
  "21:9":   "21 / 9",
  "16:9":   "16 / 9",
  "4:3":    "4 / 3",
  "square": "1 / 1",
};

export default function PhotoBlock({
  src,
  alt,
  caption,
  aspect = "16:9",
  tone = "scrim",
  className = "",
}: Props) {
  const duotone = tone === "duotone";
  const scrim   = tone === "scrim";

  return (
    <figure
      className={`relative w-full ${className}`.trim()}
      style={{ margin: 0 }}
    >
      {/* Photo frame — hairline, 0 radius, institutional. */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: ASPECT_RATIO[aspect],
          border: "1px solid var(--color-rule, #D4CCBC)",
          borderRadius: 0,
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
            // Institutional cobalt-leaning duotone tint.
            filter: duotone
              ? "grayscale(0.6) sepia(0.1) hue-rotate(220deg)"
              : undefined,
          }}
        />

        {/* Scrim — ink → transparent bottom gradient, 30% → 0%. */}
        {scrim && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background:
                "linear-gradient(180deg, transparent 55%, rgba(11,15,30,0.30) 100%)",
            }}
          />
        )}
      </div>

      {/* Caption rail — eyebrow + title + meta. */}
      {caption && (caption.eyebrow || caption.title || caption.meta) && (
        <figcaption
          style={{
            marginTop: 16,
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          {caption.eyebrow && (
            <span
              className="eyebrow"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                color: "var(--color-muted, #6B7384)",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#0B5199",
                  flexShrink: 0,
                }}
              />
              {caption.eyebrow}
            </span>
          )}
          {caption.title && (
            <span
              className="sans"
              style={{
                fontSize: 20,
                fontWeight: 500,
                letterSpacing: "-0.01em",
                lineHeight: 1.3,
                color: "var(--color-ink, #0B0F1E)",
              }}
            >
              {caption.title}
            </span>
          )}
          {caption.meta && (
            <span
              className="sans"
              style={{
                fontSize: 13,
                fontWeight: 400,
                lineHeight: 1.45,
                color: "var(--color-muted, #6B7384)",
              }}
            >
              {caption.meta}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

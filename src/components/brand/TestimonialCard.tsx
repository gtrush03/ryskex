// Premium named testimonial — single quote, portrait, attribution.
// DM Serif Display 28px italic for the quote, Geist Mono for attribution metadata.
type Props = {
  quote: string;
  name: string;
  title: string;
  firm: string;
  imageUrl?: string;
  className?: string;
};

export default function TestimonialCard({
  quote,
  name,
  title,
  firm,
  imageUrl,
  className = "",
}: Props) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <figure
      className={`relative w-full px-6 py-8 lg:px-11 lg:py-10 ${className}`.trim()}
      style={{
        maxWidth: 720,
        background: "transparent",
        border: "1px solid var(--color-rule, #D4CCBC)",
        borderRadius: 12,
      }}
    >
      {/* Quote glyph — tiny editorial detail in cobalt */}
      <span
        aria-hidden="true"
        className="serif-display text-[40px] lg:text-[56px]"
        style={{
          position: "absolute",
          top: 12,
          left: 16,
          lineHeight: 1,
          color: "#0B5199",
          opacity: 0.18,
        }}
      >
        “
      </span>

      <blockquote
        className="serif-display text-[21px] lg:text-[28px]"
        style={{
          lineHeight: 1.35,
          fontStyle: "italic",
          letterSpacing: "-0.012em",
          color: "var(--color-ink, #0B0F1E)",
          margin: 0,
        }}
      >
        {quote}
      </blockquote>

      <figcaption
        className="flex items-center gap-4"
        style={{ marginTop: 28 }}
      >
        <div
          aria-hidden={imageUrl ? "true" : "false"}
          className="mono"
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            overflow: "hidden",
            flexShrink: 0,
            border: "1px solid var(--color-rule, #D4CCBC)",
            background: "var(--color-mist, #E8E4DA)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--color-ink, #0B0F1E)",
            fontSize: 13,
            letterSpacing: "0.04em",
            fontWeight: 600,
          }}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          ) : (
            initials
          )}
        </div>

        <div className="flex flex-col" style={{ gap: 2 }}>
          <span
            className="mono"
            style={{
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.02em",
              color: "var(--color-ink, #0B0F1E)",
              textTransform: "uppercase",
            }}
          >
            {name}
          </span>
          <span
            className="mono"
            style={{
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.04em",
              color: "var(--color-muted, #6B7384)",
            }}
          >
            {title} · {firm}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

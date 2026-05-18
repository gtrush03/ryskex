// Small monochrome compliance badge — hairline pill, SVG check + uppercase mono label.
// Used in compliance band (SOC 2 / ISO 27001 / 144A-eligible / Vermont DFR).
type Props = {
  label: string;
  caption?: string;
  className?: string;
};

export default function ComplianceBadge({
  label,
  caption,
  className = "",
}: Props) {
  return (
    <div
      className={`inline-flex flex-col items-start ${className}`.trim()}
      style={{ gap: 8 }}
    >
      <span
        className="mono"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "6px 12px",
          borderRadius: 999,
          border: "1px solid currentColor",
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          lineHeight: 1,
          color: "currentColor",
          background: "transparent",
        }}
      >
        <svg
          aria-hidden="true"
          width="11"
          height="11"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
          style={{ display: "block", flexShrink: 0 }}
        >
          <path d="M2 6.5L4.8 9.2L10 3.5" />
        </svg>
        {label}
      </span>

      {caption && (
        <span
          className="sans"
          style={{
            fontSize: 13,
            lineHeight: 1.45,
            color: "currentColor",
            opacity: 0.7,
            maxWidth: 220,
          }}
        >
          {caption}
        </span>
      )}
    </div>
  );
}

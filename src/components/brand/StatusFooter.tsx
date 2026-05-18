import ComplianceBadge from "./ComplianceBadge";

// Footer status column — operating signal, last block, build hash, badges.
// Lives in column 5 of the 12-section footer.
type Props = {
  status?: string;
  lastBlock?: string | number;
  buildHash?: string;
  className?: string;
};

const COBALT = "#0B5199";

export default function StatusFooter({
  status = "OPERATING",
  lastBlock = "4,182,309",
  buildHash = "a8b3f7e",
  className = "",
}: Props) {
  const formattedBlock =
    typeof lastBlock === "number"
      ? lastBlock.toLocaleString("en-US")
      : lastBlock;

  return (
    <div
      className={`flex flex-col ${className}`.trim()}
      style={{ gap: 16, color: "var(--color-paper, #F4F1EA)" }}
    >
      {/* Status line */}
      <div
        className="flex items-center"
        style={{ gap: 8 }}
      >
        <span
          aria-hidden="true"
          style={{
            display: "inline-block",
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: COBALT,
            boxShadow: `0 0 0 3px rgba(11, 81, 153,0.18)`,
            flexShrink: 0,
          }}
        />
        <span
          className="mono"
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "currentColor",
          }}
        >
          {status}
        </span>
      </div>

      {/* Key-value rows */}
      <dl
        className="grid"
        style={{
          gridTemplateColumns: "max-content 1fr",
          columnGap: 16,
          rowGap: 6,
          margin: 0,
        }}
      >
        <dt
          className="mono"
          style={{
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            opacity: 0.55,
          }}
        >
          Last block
        </dt>
        <dd
          className="mono tabular"
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: "currentColor",
            margin: 0,
          }}
        >
          {formattedBlock}
        </dd>

        <dt
          className="mono"
          style={{
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            opacity: 0.55,
          }}
        >
          Build
        </dt>
        <dd
          className="mono tabular"
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: "currentColor",
            margin: 0,
          }}
        >
          {buildHash}
        </dd>
      </dl>

      {/* Compliance badges */}
      <div
        className="flex flex-wrap"
        style={{ gap: 8, marginTop: 4 }}
      >
        <ComplianceBadge label="SOC 2" />
        <ComplianceBadge label="144A" />
      </div>
    </div>
  );
}

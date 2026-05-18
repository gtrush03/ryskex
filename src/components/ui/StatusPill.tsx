// Small status pill with semantic color. Per spec §4:
//   live=steel, settled=sage, trigger=amber, planned=muted.
//   Format: ● LABEL — mono 10-11px, uppercase, tracked.

type Status = "live" | "settled" | "trigger" | "planned";

type Props = {
  status: Status;
  /** Optional override label. Defaults to status name uppercased. */
  label?: string;
  className?: string;
};

const palette: Record<Status, { color: string; label: string }> = {
  live:    { color: "#2C5282", label: "LIVE" },     // steel
  settled: { color: "#5A7F5C", label: "SETTLED" },  // sage
  trigger: { color: "#A86F3D", label: "TRIGGER" },  // amber
  planned: { color: "#6B6259", label: "PLANNED" },  // muted
};

export default function StatusPill({ status, label, className = "" }: Props) {
  const { color, label: defaultLabel } = palette[status];
  const text = label ?? defaultLabel;

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] leading-none ${className}`.trim()}
      style={{ color }}
    >
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ background: color }}
      />
      <span>{text}</span>
    </span>
  );
}

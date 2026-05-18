import type { ReactNode, HTMLAttributes } from "react";

// Hairline-bordered card primitive. Per spec §6:
//   1px solid var(--color-rule), border-radius 12px, padding 24-32px,
//   hover transition to ink. No shadows — borders only.

type Tone = "paper" | "ink" | "parchment";
type Padding = "sm" | "md" | "lg";

type Props = {
  children: ReactNode;
  /** Enables hover state (border darkens to ink). Default true. */
  hover?: boolean;
  /** Background tone. paper = cream (default), ink = dark, parchment = warmer cream. */
  tone?: Tone;
  /** Internal padding. sm=20px, md=24px, lg=32px. Default lg. */
  padding?: Padding;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "children" | "className">;

const tones: Record<Tone, { bg: string; border: string; text: string; hoverBorder: string }> = {
  paper: {
    bg: "bg-[#F2EDE3]",
    border: "border-[#D4CCBC]",
    text: "text-[#1C1A17]",
    hoverBorder: "hover:border-[#1C1A17]",
  },
  ink: {
    bg: "bg-[#1C1A17]",
    border: "border-[#2A2825]",
    text: "text-[#F2EDE3]",
    hoverBorder: "hover:border-[#6B6259]",
  },
  parchment: {
    bg: "bg-[#EDE6D8]",
    border: "border-[#D4CCBC]",
    text: "text-[#1C1A17]",
    hoverBorder: "hover:border-[#1C1A17]",
  },
};

const paddings: Record<Padding, string> = {
  sm: "p-5",
  md: "p-6",
  lg: "p-8",
};

export default function Card({
  children,
  hover = true,
  tone = "paper",
  padding = "lg",
  className = "",
  ...rest
}: Props) {
  const t = tones[tone];
  const cls = [
    "border rounded-[12px] transition-colors duration-150 ease-out",
    t.bg,
    t.border,
    t.text,
    hover ? t.hoverBorder : "",
    paddings[padding],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
}

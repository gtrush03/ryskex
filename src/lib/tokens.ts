// RYSKEX v3 design tokens — synced with global.css @theme.
// Cobalt brand, 4-ground system (paper/mist/ink/deep), Bloomberg ticker
// wordmark register. Satoshi (Fontshare) is now THE single family across
// the entire system — weight + size differentiate, not face. Mono-effect
// is achieved via tabular-nums + tracking on Satoshi 500.

export { EASE } from "./motion";
export { IMG, TEAM_PORTRAITS, portraitFor } from "./assets";

export const COLORS = {
  // Grounds (4)
  paper: "#F4F1EA",
  mist:  "#E8E4DA",
  ink:   "#0B0F1E",
  deep:  "#050814",

  // Frame + nested cards (BloomFi outer/inner shell)
  frame:        "#8A9CB8",   // slate-blue outer body bg
  cardDark:     "#1A1530",   // deep purple feature card
  cardLight:    "#F4F0E8",   // warm cream feature card
  lavender:     "#C4B5E0",   // hero gradient mid + ambient
  skyblue:      "#B4C7DC",   // hero gradient top
  purpleBloom:  "#6B5B95",   // hero gradient bottom + 3D accent

  // Brand
  cobalt:     "#2547FF",
  cobalt300:  "#5B7BFF",
  violet:     "#7B5CFF",
  cyan:       "#3DD9D6",
  gold:       "#E4B53B",

  // Semantic
  success: "#1FA971",
  warning: "#E89B2C",
  info:    "#3DD9D6",
  error:   "#D8334A",

  // Text
  text:      "#0B0F1E",
  secondary: "#3F4658",
  muted:     "#6B7384",
  disabled:  "#A0A6B3",
  onInk:     "#F4F1EA",

  // Rules
  rule:     "#D4CCBC",
  ruleDark: "rgba(244,241,234,0.12)",

  // Legacy alias — points to cobalt now.
  accent: "#2547FF",

  // Photo overlay scrim
  scrim: "rgba(11, 15, 30, 0.55)",
} as const;

export const FONT = {
  sans:    '"Satoshi", system-ui, sans-serif',
  display: '"Satoshi", system-ui, sans-serif',
  mono:    '"Satoshi", ui-monospace, monospace',
  serif:   '"Satoshi", system-ui, sans-serif', // legacy alias
} as const;

// Type scale — Satoshi across all tokens. Weight + tracking differentiate.
export const TYPE_SCALE = {
  "display-l": { px: 72, family: FONT.display, weight: 500, tracking: "-0.025em" },
  "display-m": { px: 48, family: FONT.display, weight: 500, tracking: "-0.022em" },
  "display-s": { px: 32, family: FONT.display, weight: 500, tracking: "-0.018em" },
  headline:    { px: 22, family: FONT.sans,    weight: 600, tracking: "-0.01em" },
  lede:        { px: 18, family: FONT.sans,    weight: 400, tracking: "-0.005em" },
  body:        { px: 15, family: FONT.sans,    weight: 400, tracking: "0" },
  ui:          { px: 13, family: FONT.sans,    weight: 500, tracking: "0" },
  caption:     { px: 12, family: FONT.sans,    weight: 500, tracking: "0.04em" },
  eyebrow:     { px: 11, family: FONT.sans,    weight: 500, tracking: "0.18em" },
  ticker:      { px: 14, family: FONT.sans,    weight: 700, tracking: "0.08em" },
} as const;

export const RADIUS = {
  pill: "999px",
  field: "8px",
  card: "8px",
} as const;

// Gradient recipes — for inline-style usage where the utility class isn't enough.
export const GRADIENTS = {
  heroAurora: [
    "radial-gradient(circle at 25% 35%, rgba(37,71,255,0.35) 0%, transparent 50%)",
    "radial-gradient(circle at 75% 65%, rgba(123,92,255,0.30) 0%, transparent 55%)",
    "radial-gradient(circle at 50% 90%, rgba(61,217,214,0.20) 0%, transparent 45%)",
    "linear-gradient(135deg, #050814 0%, #0B0F1E 100%)",
  ].join(", "),
  cardHaloShadow: "0 0 0 1px #2547FF, 0 30px 60px -20px rgba(37,71,255,0.25)",
  sectionFade: "linear-gradient(180deg, transparent 0%, rgba(11,15,30,0.04) 100%)",
} as const;

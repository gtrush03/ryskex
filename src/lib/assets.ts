// RYSKEX — Image asset registry.
// Brand imagery generated 2026-05-18 with Nano Banana Pro (gemini-3-pro-image-preview),
// colour-graded to the RYSKEX institutional palette. Prompts: ~/Downloads/ryskex-imagegen/.
// 4K masters live outside the repo; these are web-optimised derivatives.
import city from "../assets/generated/city.jpg";
import climate from "../assets/generated/climate.jpg";
import wildfire from "../assets/generated/wildfire.jpg";
import cyber from "../assets/generated/cyber.jpg";
import political from "../assets/generated/political.jpg";
import innovation from "../assets/generated/innovation.jpg";
import reputation from "../assets/generated/reputation.jpg";
import equity from "../assets/generated/equity.jpg";
import london from "../assets/generated/london.jpg";
import hartford from "../assets/generated/hartford.jpg";
import boardroom from "../assets/generated/boardroom.jpg";
import archive from "../assets/generated/archive.jpg";
import desk from "../assets/generated/desk.jpg";
import press from "../assets/generated/press.jpg";
import facade from "../assets/generated/facade.jpg";

// Founder portrait — kept as-is per instruction (not regenerated).
const MARCUS = "https://i.imgur.com/ci1ZHOZ.png";

const SEED = (slug: string, w = 1600, h = 1000) =>
  `https://picsum.photos/seed/${slug}/${w}/${h}`;

export const IMG = {
  hero: {
    hurricane: climate,
    primary: city,
    secondary: facade,
  },
  perils: {
    climate,
    wildfire,
    cyber,
    political,
    innovation,
    reputation,
    equity,
  },
  offices: {
    london,
    hartford,
  },
  product: {
    abstract: facade,
    boardroom: desk,
  },
  // Legacy aliases (kept so consuming components don't break)
  platform: {
    abstract: facade,
    diagram: facade,
  },
  about: {
    schmalbach: MARCUS,
    boardroom: archive,
  },
  press: {
    captiveIntl: press,
    reinsuranceNews: facade,
  },
  ornament: {
    rail: facade,
    weather: climate,
  },
  team: { schmalbach: MARCUS },
  // Editorial register — large HQ photography for section breakers and montages.
  editorial: {
    hurricaneFromSpace: climate,
    wildfireRidge: wildfire,
    serverRack: cyber,
    capitolBuilding: political,
    cityFinancialDistrict: city,
    bridgeAtNight: london,
    boardroom,
    contractSigning: desk,
    globe: facade,
    documents: press,
  },
  fallback: {
    hero: city,
    office: london,
    abstract: facade,
    portrait: SEED("ryskex-portrait", 800, 1000),
  },
} as const;

// Team portrait lookup — mirrored from content.ts TEAM[].image
export const TEAM_PORTRAITS: Record<string, string> = {
  "marcus":     "https://i.imgur.com/ci1ZHOZ.png",
  "simon":      "https://i.imgur.com/Iq6jFPe.png",
  "tatjana":    "https://i.imgur.com/ljA5TSM.png",
  "yue":        "https://i.imgur.com/INZZaNg.png",
  "tobias":     "https://i.imgur.com/K7RUaMQ.png",
  "suneetha":   "https://i.imgur.com/m9QF9bZ.png",
  "nils":       "https://i.imgur.com/Vq7gnWL.png",
  "franziska":  "https://i.imgur.com/jSQwjCO.png",
  "sara":       "https://i.imgur.com/UAHWU0l.png",
};

// Convenience: resolve a TEAM[].name to its portrait URL with a safe fallback.
export function portraitFor(name: string): string {
  const first = name.split(/\s+/)[0]?.toLowerCase().replace(/^dr\.?$/, "") ?? "";
  const key = first || name.split(/\s+/)[1]?.toLowerCase() || "";
  return TEAM_PORTRAITS[key] ?? IMG.fallback.portrait;
}

export type ImageRegistry = typeof IMG;

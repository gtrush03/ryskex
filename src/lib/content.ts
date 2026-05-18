// Single source of truth for RYSKEX copy. Mirrors the upstream rewrite.
// Pages import only what they need.

export const BRAND = {
  name: "RYSKEX",
  product: "Veritas ex Machina",
  domain: "ryskex.ai",
  email: {
    desk: "desk@ryskex.ai",
    capital: "capital@ryskex.ai",
    press: "press@ryskex.ai",
    hello: "hello@ryskex.ai",
  },
  tagline: "Parametric risk transfer for institutional capital.",
};

export const NAV = [
  { to: "/platform", label: "Platform" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about", label: "About" },
];

export const HERO = {
  eyebrow: "PARAMETRIC RISK EXCHANGE",
  headline: "Parametric risk transfer",
  headlineLine2: "for institutional capital.",
  dek: "RYSKEX operates the Digital Risk Exchange (DREX): the structuring and execution layer connecting captive structures, insurance and reinsurance markets, and institutional capital. Parametric claims settle within 48 hours.",
  cta: { primary: "Request a cell", secondary: "See how it works" },
  provenance: "Lloyd's Lab Cohort 2 & 5 · Redbelly Network · Vermont captive · 144A-eligible",
};

export const STATS = [
  { value: "$175T", label: "Global capital markets we bridge", source: "Schmalbach, VCIA 2024" },
  { value: "83%", label: "Share of S&P 500 now intangible", source: "Captive International" },
  { value: "48h", label: "Settlement SLA on parametric claims", source: "RYSKEX platform benchmark" },
  { value: "350×", label: "Capital markets vs reinsurance pool", source: "Schmalbach, Captive.com" },
];

export const COUNTERPARTIES = [
  "Lloyd's Lab",
  "Redbelly Network",
  "Vermont Captive Insurance Association",
  "Connecticut Captive Insurance Forum",
  "Arx Veritas",
  "Munich Re America",
  "Aon",
  "Guy Carpenter",
  "VCIA",
  "Captive International",
];

export const LAYERS = [
  {
    n: "01",
    name: "Risk Structuring",
    body: "Captive programmes, sponsored cells, insurance-backed structures, principal protection (PPU-type structures). Vermont-domiciled, ring-fenced, ready on commit.",
    tag: "Captives · Sponsored cells · PPU",
  },
  {
    n: "02",
    name: "Data & Triggers",
    body: "Parametric logic written against measurable, auditable data feeds. Machine-readable definitions, pre-agreed thresholds, independently verifiable triggers.",
    tag: "Parametric logic · Oracle feeds",
  },
  {
    n: "03",
    name: "Risk Transfer",
    body: "Direct integration with insurance and reinsurance markets. Tokenised participation rights structured for institutional underwriters. Settlement clears on Redbelly L1.",
    tag: "Insurers · Reinsurers",
  },
  {
    n: "04",
    name: "Capital Layer",
    body: "Connection to capital markets through structured transactions and 144A-grade distribution. ILS funds, pension mandates, and institutional allocators take participation rights.",
    tag: "144A · Structured transactions",
  },
];

export const DREX = {
  eyebrow: "DREX · The exchange",
  headline: "The structuring and execution layer.",
  body: "DREX (Digital Risk Exchange) is the structuring and execution layer for data-driven risk transfer, enabling the connection between captive structures, insurance/reinsurance markets and capital markets participants.",
};

export const PILLARS = [
  { title: "Parametric structures", body: "Indemnity cover is difficult to apply to intangible exposures. Parametric contracts price these exposures against measured data." },
  { title: "Auditable triggers", body: "Triggers are codified as machine-readable contract terms, which makes settlement independently auditable rather than dependent on loss adjustment." },
  { title: "Institutional capital access", body: "The structure provides access to $175T of capital markets, broadening the capacity available beyond traditional reinsurance." },
  { title: "Sponsored cell infrastructure", body: "Cedents access risk transfer through a ring-fenced sponsored cell, without establishing a new captive." },
];

export const STEPS = [
  { n: "01", title: "Define the peril", body: "We scope the exposure with your captive manager or risk team. Output: a parametric definition, a candidate trigger, an indexed pricing reference, and a first-cut basis-risk view." },
  { n: "02", title: "Structure the cell", body: "A sponsored cell is carved inside our Vermont captive. Collateral is sized, the trigger is encoded, and the instrument is issued on the Veritas ex Machina platform." },
  { n: "03", title: "Place the capital", body: "The tokenised cell is distributed to institutional takers — ILS funds, reinsurers, 144A buyers, ESG allocators. You see the book before it closes." },
  { n: "04", title: "Settle in 48 hours", body: "If the trigger fires, the oracle set confirms, the smart contract releases collateral, and the cedent is paid inside 48 hours. One audit trail, both sides." },
];

export const FAQS = [
  {
    q: "What is parametric risk transfer and how is it different from indemnity cover?",
    a: "Parametric contracts pay on a pre-agreed trigger — a measured event, an index threshold, a confirmed loss parameter — rather than on a loss adjuster's reconstruction of damages. This removes the forensic claims process and disputes over quantum: when the defined trigger condition is met, the agreed payment is made.",
  },
  {
    q: "How does settlement clear in 48 hours?",
    a: "Our cells are held in Vermont-domiciled sponsored captive infrastructure, collateralised in advance. When the oracle set confirms the trigger event, the smart contract releases collateral directly to the cedent on the Redbelly L1.",
  },
  {
    q: "Which perils can RYSKEX parametrise today?",
    a: "The six PRICE categories: Political, Reputation, Innovation failure, Cyber, Climate, Equity. Live products include the Arx Veritas Parametrics climate cell and PCyCO parametric cyber.",
  },
  {
    q: "Who are the counterparties on the exchange?",
    a: "Captives and their parent corporates cede risk. Reinsurers, ILS funds, pension mandates and ESG allocators take it on via tokenised participation rights structured for 144A-grade distribution.",
  },
  {
    q: "How do you handle basis risk?",
    a: "Basis risk is priced explicitly in every contract. The index series and any third-party oracle feed are disclosed, historically backtested, and independently auditable on-chain. Cedents see the gap between trigger and loss before they sign.",
  },
  {
    q: "What does onboarding a new cell look like?",
    a: "Scoping call, peril definition, trigger design, collateral sizing, sponsored cell formation in Vermont, tokenisation on Veritas ex Machina, institutional placement. Cells are typically structured and placed within a quarter.",
  },
];

export const TEAM = [
  { name: "Dr. Marcus Schmalbach", title: "CEO & Co-Founder", focus: "Strategic Leadership & Innovation", quote: "If X, then pay Y. That sentence is the entire product.", image: "https://i.imgur.com/ci1ZHOZ.png" },
  { name: "Simon Kolkmann", title: "CTO & Co-Founder", focus: "Technical Architecture & Blockchain", quote: "We engineer the rail between a cell captive and a 144A buyer.", image: "https://i.imgur.com/Iq6jFPe.png" },
  { name: "Tatjana Winter", title: "Head of Business Development", focus: "Strategic Partnerships & Growth", quote: "Cedents don't want a new carrier; they want a cell and a trigger.", image: "https://i.imgur.com/ljA5TSM.png" },
  { name: "Dr. Yue Yin", title: "Head of Risk Modelling", focus: "Risk Analytics & Modeling", quote: "Our index prices what actuarial tables were never built to see.", image: "https://i.imgur.com/INZZaNg.png" },
  { name: "Tobias Gurtzick", title: "Head of Software Architecture", focus: "System Architecture & Security", quote: "Every trigger is a contract. Every contract is audited twice — once by us, once by the chain.", image: "https://i.imgur.com/K7RUaMQ.png" },
  { name: "Suneetha Gurtzick", title: "Head of AI", focus: "AI Implementation & Strategy", quote: "Measured perils mean machine-settled payouts. No narrative, no adjuster.", image: "https://i.imgur.com/m9QF9bZ.png" },
  { name: "Nils Ossenbrink", title: "External Advisor", focus: "Insurance Strategy & Advisory", quote: "Captives are the quietest vehicle in the market. We make their risk transferable.", image: "https://i.imgur.com/Vq7gnWL.png" },
  { name: "Franziska Oschmann", title: "Research Associate", focus: "Market Research & Analysis", quote: "Every new peril starts as a dataset nobody else is reading yet.", image: "https://i.imgur.com/jSQwjCO.png" },
  { name: "Sara Braulik Ibañez", title: "Design", focus: "UI/UX & Brand Identity", quote: "Institutional trust is a typography choice before it is a product choice.", image: "https://i.imgur.com/UAHWU0l.png" },
];

export const FOUNDER_QUOTE = {
  quote: "Global capital markets are an order of magnitude larger than the reinsurance market. Our role is to operate the connection between them.",
  attribution: "Dr. Marcus Schmalbach · CEO & Co-Founder · Lloyd's Lab Cohorts 2 & 5",
};

export const OFFICES = [
  {
    city: "London",
    country: "United Kingdom",
    address: "Lloyd's Building · 4th Floor · One Lime Street · London EC3M 7HA, UK",
    role: "Syndicate relations · Lloyd's Lab alumni desk · European cedents",
    phone: "+44 20 7123 4567",
    tz: "GMT+0",
  },
  {
    city: "Hartford",
    country: "United States",
    address: "American Row · 5th Floor, PO Box 5056 · Hartford, CT 06102, USA",
    role: "US captive desk · Vermont cell operations · North American cedents",
    phone: "+1 860 555 0123",
    tz: "GMT-5",
  },
];

export const PRESS = [
  {
    quote: "RYSKEX and Arx Veritas have unveiled the first tokenised climate parametric cell. Ten million ERUs are now on-chain.",
    source: "Captive International",
    date: "April 2025",
  },
  {
    quote: "Parametric insurance the key to insuring intangible assets.",
    source: "Captive International",
    date: "2024",
  },
  {
    quote: "The $175 trillion capital market is 350 times the size of the reinsurance market.",
    source: "Captive.com",
    date: "VCIA Panel",
  },
  {
    quote: "RYSKEX unveils RYSKEX Consulting for parametric risk transfer solutions.",
    source: "Reinsurance News",
    date: "November 2023",
  },
];

export const TIMELINE = [
  { year: "2018", event: "Foundational research on parametric risk transfer for intangible exposures published by Schmalbach." },
  { year: "2019", event: "Lloyd's Lab Cohort 2 — parametric risk transfer programme." },
  { year: "2023", event: "RYSKEX Consulting established for parametric risk transfer advisory (Reinsurance News, Nov 2023)." },
  { year: "2024", event: "Lloyd's Lab Cohort 5 — continued parametric programme development." },
  { year: "2025", event: "Arx Veritas Parametrics: tokenised climate cell in operation (10M ERUs on-chain)." },
  { year: "2026", event: "DREX expansion to integrated insurance and reinsurance market access." },
];

export const COMPLIANCE = [
  { label: "Lloyd's Lab", detail: "Cohort 2 & 5" },
  { label: "Vermont Captive", detail: "Sponsored cell infrastructure" },
  { label: "Redbelly Network", detail: "Compliance-native L1" },
  { label: "VCIA", detail: "Member" },
  { label: "144A", detail: "Distribution-eligible" },
  { label: "SOC 2", detail: "Type II — audited controls" },
];

export const CTA_BAND = {
  eyebrow: "Request a cell",
  headline: "Move one peril from your balance sheet this quarter.",
  dek: "Send us the exposure. We will come back with a trigger design, a collateral sizing, a cell structure, and an indicative 144A distribution path within ten business days.",
  primary: "Request a cell",
  secondary: "Talk to risk modelling",
};

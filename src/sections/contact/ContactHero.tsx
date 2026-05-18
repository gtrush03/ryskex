import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "../../components/Reveal";
import Card from "../../components/ui/Card";
import { EASE } from "../../lib/motion";
import { BRAND } from "../../lib/content";

/**
 * Section 1 — Contact hero (v3 cobalt register).
 *
 * 6:6 split.
 *   LEFT  : eyebrow + display-m 48px "Send us the exposure." (cobalt italic)
 *           + lede + mono response-time + 4 direct lines with hairlines
 *   RIGHT : form Card (hairline-underline inputs, cobalt focus, cobalt CTA)
 */

type FieldName =
  | "name"
  | "org"
  | "email"
  | "peril"
  | "size"
  | "message";

const PERILS = [
  "Political",
  "Reputation",
  "Innovation",
  "Cyber",
  "Climate",
  "Equity",
];

const SIZES = [
  "< $5m",
  "$5m – $25m",
  "$25m – $100m",
  "$100m – $500m",
  "> $500m",
];

const DIRECT_LINES: { label: string; email: string }[] = [
  { label: "RISK DESK", email: BRAND.email.desk },
  { label: "CAPITAL MARKETS", email: BRAND.email.capital },
  { label: "PRESS", email: BRAND.email.press },
  { label: "GENERAL", email: BRAND.email.hello },
];

const COBALT = "#0B5199";
const COBALT_HOVER = "#08407A";
const INK = "#0B0F1E";
const MUTED = "#6B7384";
const SECONDARY = "#3F4658";
const RULE = "#D4CCBC";

// ── Form primitives (hairline underline + cobalt focus) ─────────────────────

function FieldShell({
  label,
  required,
  focused,
  children,
}: {
  label: string;
  required?: boolean;
  focused: boolean;
  children: React.ReactNode;
}) {
  const labelColor = focused ? COBALT : MUTED;
  return (
    <label className="block">
      <span
        className="mono"
        style={{
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: labelColor,
          transition: "color 180ms",
        }}
      >
        {label}
        {required && <span style={{ marginLeft: 4, color: COBALT }}>*</span>}
      </span>
      <div className="relative mt-2">
        {children}
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-px"
          style={{ background: RULE }}
        />
        <motion.span
          aria-hidden
          initial={false}
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          style={{ transformOrigin: "left center", background: COBALT }}
          className="pointer-events-none absolute bottom-[-0.5px] left-0 right-0 h-[2px]"
        />
      </div>
    </label>
  );
}

function TextField({
  name,
  label,
  required,
  type = "text",
  value,
  onChange,
}: {
  name: FieldName;
  label: string;
  required?: boolean;
  type?: "text" | "email";
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <FieldShell label={label} required={required} focused={focused}>
      <input
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="sans w-full bg-transparent outline-none"
        style={{
          height: 44,
          fontSize: 15,
          lineHeight: 1.4,
          color: INK,
          fontWeight: 400,
        }}
      />
    </FieldShell>
  );
}

function SelectField({
  name,
  label,
  required,
  options,
  value,
  onChange,
  placeholder,
}: {
  name: FieldName;
  label: string;
  required?: boolean;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <FieldShell label={label} required={required} focused={focused}>
      <select
        name={name}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="sans w-full appearance-none bg-transparent outline-none"
        style={{
          height: 44,
          fontSize: 15,
          lineHeight: 1.4,
          color: INK,
          fontWeight: 400,
          paddingRight: 24,
        }}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <span
        aria-hidden
        className="mono pointer-events-none absolute right-1 top-1/2 -translate-y-1/2"
        style={{ fontSize: 11, color: MUTED }}
      >
        ↓
      </span>
    </FieldShell>
  );
}

function MessageField({
  name,
  label,
  required,
  value,
  onChange,
}: {
  name: FieldName;
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <FieldShell label={label} required={required} focused={focused}>
      <textarea
        name={name}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={3}
        className="sans w-full resize-none bg-transparent outline-none"
        style={{
          height: 88,
          fontSize: 15,
          lineHeight: 1.5,
          color: INK,
          fontWeight: 400,
          paddingTop: 8,
        }}
      />
    </FieldShell>
  );
}

function randomRefId() {
  const hex = "0123456789ABCDEF";
  let out = "";
  for (let i = 0; i < 8; i += 1) out += hex[Math.floor(Math.random() * hex.length)];
  return out;
}

export default function ContactHero() {
  const [submitted, setSubmitted] = useState(false);
  const refId = useMemo(() => randomRefId(), []);
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    org: "",
    email: "",
    peril: "",
    size: "",
    message: "",
  });

  const set = (k: FieldName) => (v: string) =>
    setValues((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const required: FieldName[] = ["name", "org", "email", "peril", "message"];
    if (required.some((k) => !values[k].trim())) return;
    setSubmitted(true);
  };

  return (
    <section
      className="relative pt-16 pb-16 px-5 md:pt-24 md:pb-24 md:px-10"
      style={{ background: "var(--color-paper, #F4F1EA)" }}
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — 6 cols — editorial pitch */}
          <div className="lg:col-span-6">
            {/* Eyebrow with cobalt dot */}
            <div
              className="mono flex items-center gap-2"
              style={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: MUTED,
              }}
            >
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{
                  background: "#0B5199",
                  boxShadow: `0 0 0 3px rgba(107,91,149,0.15)`,
                }}
              />
              <span>TWO OFFICES · ONE EXCHANGE</span>
            </div>

            {/* h1 — display-m 48px */}
            <Reveal>
              <h1
                className="serif-display mt-8"
                style={{
                  color: INK,
                  fontWeight: 400,
                  fontSize: "clamp(32px, 7vw, 48px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.022em",
                }}
              >
                Send us the{" "}
                <span className="italic" style={{ color: COBALT }}>
                  exposure
                </span>
                .
              </h1>
            </Reveal>

            {/* Lede */}
            <p
              className="sans mt-6 max-w-[520px]"
              style={{
                fontSize: 18,
                lineHeight: 1.55,
                color: SECONDARY,
                letterSpacing: "-0.005em",
              }}
            >
              We come back with a trigger design, collateral sizing, and an
              indicative 144A distribution path within ten business days.
            </p>

            {/* Mono response-time line */}
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span aria-hidden className="h-px w-8" style={{ background: RULE }} />
              <span
                className="mono"
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: MUTED,
                }}
              >
                RESPONSE · 2 BUSINESS DAYS
              </span>
              <span className="mono" style={{ fontSize: 11, color: RULE }}>·</span>
              <span
                className="mono"
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: MUTED,
                }}
              >
                STRUCTURING · 10 BUSINESS DAYS
              </span>
            </div>

            {/* Direct addresses — 4 rows w/ hairline rules */}
            <div className="mt-10 max-w-[480px]">
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: MUTED,
                }}
              >
                DIRECT LINES
              </div>
              <div className="mt-4 flex flex-col">
                {DIRECT_LINES.map((row) => (
                  <div
                    key={row.email}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    style={{ borderTop: `1px solid ${RULE}` }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: 11,
                        fontWeight: 500,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: MUTED,
                      }}
                    >
                      {row.label}
                    </span>
                    <a
                      href={`mailto:${row.email}`}
                      className="mono"
                      style={{
                        fontSize: 13,
                        letterSpacing: "0.02em",
                        color: INK,
                        textDecoration: "underline",
                        textUnderlineOffset: 6,
                        textDecorationThickness: 1,
                        transition: "color 180ms",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = COBALT)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = INK)}
                    >
                      {row.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — 6 cols — form Card */}
          <div className="lg:col-span-6">
            <Card padding="lg" hover={false} className="!p-5 sm:!p-8 !rounded-[24px]">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={false}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div
                      className="mono"
                      style={{
                        fontSize: 10,
                        fontWeight: 500,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: MUTED,
                      }}
                    >
                      FORM · CELL ENQUIRY
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-y-6 md:grid-cols-2 md:gap-x-6">
                      <div className="md:col-span-2">
                        <TextField
                          name="name"
                          label="FULL NAME"
                          required
                          value={values.name}
                          onChange={set("name")}
                        />
                      </div>
                      <TextField
                        name="org"
                        label="ORGANISATION"
                        required
                        value={values.org}
                        onChange={set("org")}
                      />
                      <TextField
                        name="email"
                        label="EMAIL"
                        type="email"
                        required
                        value={values.email}
                        onChange={set("email")}
                      />
                      <SelectField
                        name="peril"
                        label="PERIL CATEGORY"
                        required
                        placeholder="Select a peril"
                        options={PERILS}
                        value={values.peril}
                        onChange={set("peril")}
                      />
                      <SelectField
                        name="size"
                        label="CELL SIZE"
                        placeholder="Select a range"
                        options={SIZES}
                        value={values.size}
                        onChange={set("size")}
                      />
                      <div className="md:col-span-2">
                        <MessageField
                          name="message"
                          label="MESSAGE"
                          required
                          value={values.message}
                          onChange={set("message")}
                        />
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p
                        className="mono"
                        style={{
                          fontSize: 10,
                          fontWeight: 500,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: MUTED,
                        }}
                      >
                        <span style={{ color: COBALT }}>*</span> required
                      </p>
                      <button
                        type="submit"
                        className="sans inline-flex items-center gap-3"
                        style={{
                          background: "#000000",
                          color: "var(--color-paper, #F4F1EA)",
                          fontWeight: 500,
                          fontSize: 14,
                          padding: "12px 22px",
                          borderRadius: 999,
                          border: "none",
                          cursor: "pointer",
                          transition: "background-color 180ms",
                          lineHeight: 1,
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#1A1A1A")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "#000000")}
                      >
                        <span>Send the exposure</span>
                        <span aria-hidden style={{ opacity: 0.8 }}>→</span>
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="py-4"
                  >
                    <div
                      className="mono flex items-center gap-2"
                      style={{
                        fontSize: 10,
                        fontWeight: 500,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: COBALT,
                      }}
                    >
                      <span
                        aria-hidden
                        className="inline-block h-1.5 w-1.5 rounded-full"
                        style={{
                          background: COBALT,
                          boxShadow: `0 0 0 3px ${COBALT}26`,
                        }}
                      />
                      <span>RECEIVED · ON THE DESK</span>
                    </div>
                    <p
                      className="serif-display mt-6"
                      style={{
                        color: INK,
                        fontWeight: 400,
                        fontSize: "clamp(24px, 3vw, 32px)",
                        lineHeight: 1.15,
                        letterSpacing: "-0.018em",
                      }}
                    >
                      Thank you. The desk will reply within{" "}
                      <span className="italic" style={{ color: COBALT }}>
                        2 business days
                      </span>
                      .
                    </p>
                    <div className="mt-8 flex items-center gap-3">
                      <span aria-hidden className="h-px w-8" style={{ background: RULE }} />
                      <span
                        className="mono"
                        style={{
                          fontSize: 10,
                          fontWeight: 500,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: MUTED,
                        }}
                      >
                        REF · RYX-{refId}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

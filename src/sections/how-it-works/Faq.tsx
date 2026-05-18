import { useState, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Eyebrow } from "../../components/ui/Container";
import { FAQS } from "../../lib/content";
import { EASE } from "../../lib/motion";

/**
 * FAQ — Compact accordion (useState), 6 items, hairline dividers.
 * 18px question (Geist 500), 12px ± icon rotates 45° on open,
 * 15px answer body. First item open by default.
 */
export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  function toggle(i: number) {
    setOpenIdx((cur) => (cur === i ? null : i));
  }

  function handleKey(e: KeyboardEvent<HTMLDivElement>, i: number) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(i);
    }
  }

  return (
    <section className="relative bg-paper" data-section="hiw-faq">
      <Container size="editorial" className="py-[96px] md:py-[128px]">
        <div className="mb-12 max-w-[640px] md:mb-16">
          <Eyebrow>QUESTIONS &middot; 06</Eyebrow>
          <h2
            className="serif-display mt-4 text-[32px] md:text-[48px]"
            style={{
              lineHeight: 1.05,
              letterSpacing: "-0.022em",
              fontWeight: 400,
              color: "#0B0F1E",
            }}
          >
            Common questions.
          </h2>
        </div>

        <div
          role="list"
          className="border-t"
          style={{ borderColor: "#D4CCBC" }}
        >
          {FAQS.map((item, i) => {
            const open = openIdx === i;
            const panelId = `faq-panel-${i}`;
            const btnId = `faq-btn-${i}`;
            return (
              <div
                key={item.q}
                role="listitem"
                className="border-b"
                style={{ borderColor: "#D4CCBC" }}
              >
                <div
                  role="button"
                  id={btnId}
                  aria-expanded={open}
                  aria-controls={panelId}
                  tabIndex={0}
                  onClick={() => toggle(i)}
                  onKeyDown={(e) => handleKey(e, i)}
                  className="group flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-left"
                >
                  <div className="flex items-baseline gap-3 sm:gap-5">
                    <span
                      className="mono uppercase tabular"
                      style={{
                        fontSize: 11,
                        fontWeight: 500,
                        letterSpacing: "0.18em",
                        color: open ? "#0B5199" : "#6B7384",
                        minWidth: 22,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="sans text-[16px] md:text-[18px]"
                      style={{
                        fontWeight: 500,
                        lineHeight: 1.4,
                        letterSpacing: "-0.005em",
                        color: "#0B0F1E",
                      }}
                    >
                      {item.q}
                    </span>
                  </div>
                  <span
                    aria-hidden
                    className="relative mt-1 flex h-3 w-3 shrink-0 items-center justify-center transition-transform duration-300"
                    style={{
                      transform: open ? "rotate(45deg)" : "rotate(0deg)",
                      color: open ? "#0B5199" : "#0B0F1E",
                    }}
                  >
                    <svg viewBox="0 0 12 12" width="12" height="12">
                      <line
                        x1="6"
                        y1="1"
                        x2="6"
                        y2="11"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <line
                        x1="1"
                        y1="6"
                        x2="11"
                        y2="6"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                    </svg>
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="panel"
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p
                        className="sans pl-[34px] pr-2 pb-7 sm:pl-[42px] sm:pr-8"
                        style={{
                          fontSize: 15,
                          lineHeight: 1.55,
                          color: "#3F4658",
                          maxWidth: "62ch",
                        }}
                      >
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

import { IMG } from "@/lib/assets";

// ─────────────────────────────────────────────────────────────────────────────
// Section — Cell catalog (adapted from "Каталог объектов")
//   LEFT  (4/12): eyebrow + h1 + dek
//   RIGHT (8/12): 3-up photo cards in a row.
//     Each card: 4:5 photo, 24px radius, name overlay BOTTOM-LEFT on a cream
//     chip, mono caption below the photo.
// ─────────────────────────────────────────────────────────────────────────────

const INK = "#0B0F1E";
const PAPER = "#F4F1EA";
const MUTED = "#6B7384";
const COBALT = "#0B5199";

type Cell = {
  title: string;
  peril: string;
  caption: string;
  image: string;
  alt: string;
};

const CELLS: Cell[] = [
  {
    title: "ARX VERITAS",
    peril: "CLIMATE",
    caption: "Sponsored cell · APR 2025 · 10M ERUs",
    image: IMG.perils.climate,
    alt: "Hurricane viewed from space — climate parametric cell",
  },
  {
    title: "MERIDIAN GUARD",
    peril: "CORPORATE",
    caption: "Captive cell · MAR 2025 · 24M ERUs",
    image: IMG.editorial.boardroom,
    alt: "Boardroom — corporate captive cell",
  },
  {
    title: "BASTION ONE",
    peril: "CYBER",
    caption: "Sponsored cell · FEB 2025 · 18M ERUs",
    image: IMG.perils.cyber,
    alt: "Server rack — cyber parametric cell",
  },
];

export default function CellCatalog() {
  return (
    <section
      data-section="home-cell-catalog"
      aria-label="Live cells catalog"
      className="cell-catalog"
      style={{
        background: "transparent",
      }}
    >
      <style>{`
        .cell-catalog { padding: 0 20px 24px 20px; }
        .cell-catalog-inner {
          padding: 48px 24px;
          grid-template-columns: minmax(0, 1fr);
          column-gap: 0;
          row-gap: 32px;
        }
        .cell-catalog-left { grid-column: auto; }
        .cell-catalog-cards {
          grid-column: auto;
          grid-template-columns: minmax(0, 1fr);
        }
        @media (min-width: 1024px) {
          .cell-catalog { padding: 0 24px 24px 24px; }
          .cell-catalog-inner {
            padding: 80px 56px;
            grid-template-columns: repeat(12, minmax(0, 1fr));
            column-gap: 32px;
            row-gap: 40px;
          }
          .cell-catalog-left { grid-column: span 4 / span 4; }
          .cell-catalog-cards {
            grid-column: span 8 / span 8;
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
          .cell-catalog-h2 { font-size: clamp(34px, 3.4vw, 44px) !important; }
        }
      `}</style>
      <div
        className="cell-catalog-inner"
        style={{
          background: "var(--color-mist)",
          borderRadius: 28,
          maxWidth: "100%",
          margin: "0 auto",
          display: "grid",
          alignItems: "start",
        }}
      >
        {/* LEFT — eyebrow + h1 + dek */}
        <div
          className="cell-catalog-left"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "var(--font-mono, var(--font-sans))",
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: INK,
              opacity: 0.7,
              marginBottom: 28,
            }}
          >
            <span
              aria-hidden
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                background: COBALT,
                boxShadow: `0 0 10px ${COBALT}`,
              }}
            />
            Cells
          </div>

          <h2
            className="serif-display cell-catalog-h2"
            style={{
              fontSize: 32,
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: INK,
              margin: 0,
              maxWidth: "14ch",
            }}
          >
            Live cells
          </h2>

          <p
            style={{
              marginTop: 24,
              fontFamily: "var(--font-sans)",
              fontSize: 16,
              lineHeight: 1.55,
              fontWeight: 400,
              color: INK,
              opacity: 0.78,
              letterSpacing: "-0.003em",
              maxWidth: "32ch",
            }}
          >
            Sponsored cells placed for captives, corporates and allocators —
            in market today, across climate, corporate and cyber risk.
          </p>
        </div>

        {/* RIGHT — 3-up photo cards */}
        <ul
          className="cell-catalog-cards"
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "grid",
            gap: 16,
          }}
        >
          {CELLS.map((c) => (
            <li
              key={c.title}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {/* Photo + chip */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4 / 5",
                  borderRadius: 24,
                  overflow: "hidden",
                  background: "var(--color-mist)",
                  boxShadow:
                    "0 18px 32px -14px rgba(11,15,30,0.20), 0 0 0 1px rgba(11,15,30,0.04)",
                }}
              >
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                {/* Cream chip bottom-left */}
                <div
                  style={{
                    position: "absolute",
                    left: 16,
                    bottom: 16,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 14px",
                    borderRadius: 999,
                    background: PAPER,
                    color: INK,
                    fontFamily: "var(--font-mono, var(--font-sans))",
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    boxShadow:
                      "0 4px 12px -4px rgba(11,15,30,0.25), 0 0 0 1px rgba(11,15,30,0.06)",
                  }}
                >
                  <span>{c.title}</span>
                  <span
                    aria-hidden
                    style={{
                      width: 3,
                      height: 3,
                      borderRadius: 999,
                      background: COBALT,
                    }}
                  />
                  <span style={{ opacity: 0.65 }}>{c.peril}</span>
                </div>
              </div>

              {/* Mono caption below */}
              <div
                style={{
                  fontFamily: "var(--font-mono, var(--font-sans))",
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: MUTED,
                  paddingLeft: 4,
                }}
              >
                {c.caption}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { Container, Eyebrow } from "../../components/ui/Container";

const ADVISORS = [
  {
    name: "Nils Ossenbrink",
    firm: "Insurance Strategy & Advisory",
    href: "mailto:desk@ryskex.ai?subject=Advisory%20—%20Nils%20Ossenbrink",
  },
  {
    name: "James Thornberry",
    firm: "former Allianz",
    href: "mailto:desk@ryskex.ai?subject=Advisory%20—%20James%20Thornberry",
  },
  {
    name: "Dr. Petra Lindemann",
    firm: "former Hannover Re",
    href: "mailto:desk@ryskex.ai?subject=Advisory%20—%20Petra%20Lindemann",
  },
];

/**
 * Advisory — compact 3-row list.
 * Eyebrow "ADVISORY". Names in serif 15px, mono firm, arrow link.
 */
export default function AdvisoryNote() {
  return (
    <section className="relative bg-paper">
      <Container size="editorial" className="py-24 md:py-32">
        <Eyebrow>ADVISORY</Eyebrow>

        <ul className="mt-8 border-t border-rule">
          {ADVISORS.map((a) => (
            <li
              key={a.name}
              className="grid grid-cols-1 gap-y-2 border-b border-rule py-5 md:grid-cols-12 md:items-baseline md:gap-x-6 md:py-6"
            >
              <div className="md:col-span-5">
                <span className="serif text-[15px] leading-[1.4] text-ink">
                  {a.name}
                </span>
              </div>
              <div className="md:col-span-4 mono text-[12px] uppercase tracking-[0.16em] text-muted">
                {a.firm}
              </div>
              <div className="md:col-span-3 md:text-right">
                <a
                  href={a.href}
                  className="mono inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-ink underline decoration-1 underline-offset-[6px] hover:decoration-2"
                >
                  <span>Reach</span>
                  <span aria-hidden>→</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

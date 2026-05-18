import Meta from "../components/Meta";
import ContactHero from "../sections/contact/ContactHero";
import ContactForm from "../sections/contact/ContactForm";
import OfficePair from "../sections/contact/OfficePair";
import Quote from "../sections/contact/Quote";

/**
 * RYSKEX — Contact.
 *
 * Product-clarity rebuild (round 4):
 *  1. ContactHero — 6:6 split, form SIDE-BY-SIDE with hero text, 96/96 padding,
 *                   h1 ≤ 56px, 4 direct addresses, form in a Card with
 *                   Name / Organisation / Email / Peril / Cell size / Message.
 *  2. ContactForm — "BEFORE YOU WRITE" FAQ pivot, single card linking to
 *                   /how-it-works.
 *  3. OfficePair  — 2-col card grid, city names 32px (not 120), mono details.
 *  4. Quote       — Compact Schmalbach quote, 20px serif italic, single card
 *                   max-width 720px.
 *
 * Hard rules respected:
 *   - hero h1 max 56px (form occupies right half)
 *   - city names ≤ 32px
 *   - all sections use hairline-bordered Cards from @/components/ui
 *   - section padding 96px (not 256)
 *   - form is the CTA — no separate CTA band
 */
export default function Contact() {
  return (
    <>
      <Meta
        title="Contact — RYSKEX"
        description="Two offices, one exchange. Send the exposure: trigger design, collateral sizing, and an indicative 144A distribution path within ten business days."
      />
      <ContactHero />
      <ContactForm />
      <OfficePair />
      <Quote />
    </>
  );
}

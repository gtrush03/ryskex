import { Container, Eyebrow } from "../../components/ui/Container";
import PhotoTile from "@/components/brand/PhotoTile";
import { IMG } from "@/lib/assets";

/**
 * OfficesPhotos — 2-up institutional photo register placed directly after
 * the HeroOperator (master-rebuild-v3 §5, photo augmentation pass).
 *
 * Two PhotoTile cards (London + Hartford), each with a cobalt-dot mono
 * label and a Satoshi caption. Paper background, hairline borders.
 */
export default function OfficesPhotos() {
  return (
    <section className="relative bg-paper" data-section="about-offices-photos">
      <Container size="default" className="py-20 md:py-24 lg:py-28">
        <div className="mb-10 max-w-[760px] md:mb-14">
          <Eyebrow>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "#0B5199" }}
              />
              <span>TWO OFFICES &middot; LONDON &middot; HARTFORD</span>
            </span>
          </Eyebrow>
          <h2
            className="serif-display mt-4 text-[28px] font-normal leading-[1.08] tracking-[-0.025em] text-ink md:text-[36px] lg:text-[40px]"
          >
            Where the cells are placed.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <PhotoTile
            src={IMG.offices.london}
            alt="The City of London skyline at dusk — RYSKEX London desk, Lloyd's Building, EC3."
            aspect="4:5"
            label="LON · EC3"
            caption="London desk — Lloyd's Building, EC3. Syndicate placement and Lab cohort liaison."
          />
          <PhotoTile
            src={IMG.offices.hartford}
            alt="Institutional financial district building in Hartford, Connecticut — RYSKEX Hartford desk."
            aspect="4:5"
            label="HRT · 100 PEARL"
            caption="Hartford desk — 100 Pearl Street. US captive structuring and reinsurance broker coverage."
          />
        </div>
      </Container>
    </section>
  );
}

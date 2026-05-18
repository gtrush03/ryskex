import { Container, Eyebrow } from "../../components/ui/Container";
import PhotoMontage from "@/components/brand/PhotoMontage";
import { IMG } from "@/lib/assets";

/**
 * OfficeMontage — editorial 3-photo composition placed directly after the
 * TeamGrid (master-rebuild-v3 §5, photo augmentation pass).
 *
 * Layout: 1 large left tile (London skyline at night) + 2 stacked right
 * tiles (boardroom + bridge / signing). Hairline borders, paper bg.
 * Caption anchors the two desks since 2018.
 */
export default function OfficeMontage() {
  return (
    <section className="relative bg-paper" data-section="team-office-montage">
      <Container size="wide" className="py-20 md:py-24 lg:py-28">
        <div className="mb-10 max-w-[760px] md:mb-14">
          <Eyebrow>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "#0B5199" }}
              />
              <span>TWO DESKS &middot; SINCE 2018</span>
            </span>
          </Eyebrow>
          <h2 className="serif-display mt-4 text-[28px] font-normal leading-[1.08] tracking-[-0.025em] text-ink md:text-[36px] lg:text-[40px]">
            Where the operators sit.
          </h2>
        </div>

        <PhotoMontage
          images={[
            {
              src: IMG.offices.london,
              alt: "City of London skyline at night — Lloyd's Building exterior near the RYSKEX London desk.",
              label: "LON · LLOYD'S",
            },
            {
              src: IMG.about.boardroom,
              alt: "Institutional boardroom — quarterly cell governance session.",
              label: "BOARDROOM",
            },
            {
              src: IMG.offices.hartford,
              alt: "Hartford financial district building — RYSKEX US captive desk on American Row.",
              label: "HRT · AMERICAN ROW",
            },
          ]}
          caption="Operating from Lloyd's Building and American Row since 2018."
        />
      </Container>
    </section>
  );
}

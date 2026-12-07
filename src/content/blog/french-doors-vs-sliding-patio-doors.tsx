import Link from "next/link";
import { Lead, ArticleFigure, Opinion, Faq, ArticleCTA } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <Lead>
        Pick a sliding door if floor space is tight or you want the easiest door to keep
        sealed. Pick French doors if you want the whole opening clear to walk through and
        you have room for the doors to swing. Most of the decision comes down to those two
        things.
      </Lead>

      <h2>Floor space</h2>
      <p>
        A slider takes no floor space at all. The panel moves along the wall. A pair of
        French doors needs a clear arc as wide as both doors, inside the room if they swing
        in or on the deck if they swing out. Measure it with a tape before you fall for a
        photo. A table or a grill usually lives right where the door wants to go.
      </p>

      <h2>How wide the opening really is</h2>
      <p>
        A two-panel slider only ever opens half its width, because one panel is fixed.
        French doors open both sides. On a six-foot opening that is the difference between
        a three-foot path and a six-foot one. If you carry furniture, a wheelchair or trays
        of food through that door, French doors are easier to live with.
      </p>

      <ArticleFigure
        src="/photos/door-slider-pair-covered-patio.jpg"
        alt="Two newly installed white sliding patio doors side by side under a covered patio, factory stickers still on the glass"
        caption="Sliders under a covered patio. No swing space needed, and the furniture can sit close to the door."
      />

      <h2>Drafts and weather</h2>
      <p>
        A slider seals against its frame and against one fixed panel. French doors also have
        to seal against each other, down the middle. That center seam is the first place a
        French pair drafts when the seal wears or a door sags. They can be kept tight. They
        just ask for more attention over the years.
      </p>

      <h2>Locks</h2>
      <p>
        On French doors one side is held shut by bolts at the top and bottom, and the other
        side locks into it. A multipoint lock, which grabs the frame in several places with
        one turn of the handle, is worth paying for on a pair. A slider has a simpler latch.
        Add a foot bolt or a bar in the track and it is hard to force.
      </p>

      <h2>Upkeep</h2>
      <ul>
        <li>
          <strong>Sliders:</strong> the track fills with grit and the rollers wear. A door
          that gets heavy to push usually needs cleaning or new rollers. We cover that in{" "}
          <Link href="/blog/patio-sliding-door-repair">
            what to try when a sliding patio door won&apos;t slide
          </Link>
          .
        </li>
        <li>
          <strong>French doors:</strong> hinges carry a lot of weight and the two doors have
          to stay lined up. Expect an adjustment now and then, more often on wood.
        </li>
      </ul>

      <h2>The option in between</h2>
      <p>
        A hinged patio door looks like French doors, but only one side opens and the other
        is fixed glass. You get the look and one swinging door to keep aligned. You also
        get half the opening, same as a slider.
      </p>
      <p>
        For sizes, swing direction and how we hang a pair so it closes flush, see{" "}
        <Link href="/doors/replacement/french-doors">French door replacement</Link>.
      </p>

      <Opinion>
        On an exposed wall that takes wind and rain, we lean toward a slider. Under a porch
        roof, with room to swing, French doors are a pleasure to use and we&apos;re glad to
        hang them. The mistake we see is French doors bought for the look and then blocked
        by a couch.
      </Opinion>

      <Faq
        items={[
          {
            q: "Are French doors less energy efficient than sliding doors?",
            a: "A well-fitted pair can perform close to a slider, but French doors have more seams, so they are more likely to draft as seals and hinges wear. The glass package matters as much as the door style.",
          },
          {
            q: "Can I replace a sliding door with French doors?",
            a: "Usually yes. The rough opening is often a standard width that takes either one. We check the header, the sill and the swing clearance before quoting, because the swing space is what most often rules it out.",
          },
          {
            q: "Which is more secure?",
            a: "Either can be made secure. French doors need solid bolts on the fixed side and a good lock, ideally multipoint. Sliders need a strong latch plus a foot bolt or track bar, and anti-lift blocks so the panel can't be lifted out.",
          },
        ]}
      />

      <ArticleCTA
        heading="We measure the opening and the swing space first"
        body="Send a photo of the door you have now, inside and out, and we'll tell you which style fits before anyone talks price."
        href="/doors/replacement/french-doors"
        label="Get a Free Estimate"
      />
    </>
  );
}

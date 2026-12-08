import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>A small glass box that hangs off the wall</h2>

      <p>
        A garden window sticks out past the wall of the house. It has glass on
        the front, glass on both sides and a sloped glass top. Inside there is
        a deep shelf at sill height, and often a second shelf halfway up.
      </p>

      <p>
        Most of them go over a kitchen sink. Sun comes in from four
        directions, so herbs and houseplants do well there. The side panels
        usually open for air, most often as small casements.
      </p>

      <p>
        It is a different job from swapping a flat window. The box sits
        outside the wall, so the weight hangs off the house and the top is a
        small roof. Both of those need planning.
      </p>

      <h2>Will one fit your opening</h2>

      <p>
        Garden windows are made to order, to the size of the hole. If you have
        a flat window over the sink now, a garden window can usually be built
        to fit that same opening with no reframing.
      </p>

      <p>
        What we check is outside. The box projects roughly a foot or more, so
        we look at what is in front of it. A walkway close to the wall, a deck
        rail, a grill, an outdoor faucet or a gas meter can all be in the way.
      </p>

      <p>
        We also look up. The glass top has to sit below the soffit with room
        to flash it into the wall. On a ranch with low eaves and a tall
        kitchen window, that can be tight.
      </p>

      <p>
        And we look at reach. With a deep counter, a sink and then a deep
        shelf, the far glass can be an arm&apos;s length and a half away.
        Think about how you will water plants and wipe the glass back there.
      </p>

      <h2>Holding it up</h2>

      <p>
        The frame fastens to the wall framing on all four sides. On a small
        unit that is enough. On a larger one, or one that will hold heavy
        clay pots, we add support under the box. That can be a pair of
        brackets or knee braces fastened into the framing below the opening.
      </p>

      <p>
        The seat board, the bottom of the box, is the other detail. It hangs
        in the outdoor air with cold under it. A bare seat board gets cold
        enough to sweat in winter. We insulate under it and close it in, so
        the shelf stays near room temperature.
      </p>

      <h2>Keeping water out of the top</h2>

      <p>
        The sloped glass top sheds rain forward, away from the house. The
        joint where that top meets the wall is the part that matters. It gets
        flashed like a tiny roof, with the flashing tucked up behind the siding
        so water runs over it and out.
      </p>

      <p>
        Caulk alone at that joint is a leak waiting a few years to happen. If
        you have an older garden window that drips at the top corners in a
        hard rain, that joint is usually why.
      </p>

      <h2>Winter, and what to expect</h2>

      <p>
        A garden window has more glass and less wall than anything else in the
        kitchen. And it sits right over a sink full of hot water. On a very
        cold morning you may see some fog low on the glass. A little is
        normal.
      </p>

      <p>
        You cut it down with a good glass package, the insulated seat, and
        air movement. Running the range hood while you cook helps. So does
        leaving the shelf less than packed, so room air can reach the glass.
        Our guide on{" "}
        <Link href="/blog/window-condensation-ice-inside-winter">
          winter condensation
        </Link>{" "}
        explains what is normal and what is a warning sign.
      </p>

      <p>
        Fog that is between the two panes is a different thing. That is a
        failed seal, and the glass unit can be replaced. See{" "}
        <Link href="/windows/repair/fogged-glass">fogged glass repair</Link>.
      </p>

      <h2>Garden window or a small bay</h2>

      <p>
        People sometimes ask for a garden window when what they want is a{" "}
        <Link href="/windows/replacement/bay-and-bow">bay window</Link>, and
        the other way around. A bay is bigger, has a solid roof and a seat
        you can sit on. A garden window is all glass, shelf deep, and sized
        for a kitchen.
      </p>

      <p>
        If you want light and a place for plants over the sink, pick the
        garden window. If you want to change the shape of a room, pick a bay.
        And if you only want more air at the sink, a{" "}
        <Link href="/windows/replacement/casement">casement</Link> does that
        for less.
      </p>

      <Opinion>
        A garden window is one of the few window jobs that changes how a
        kitchen feels. We like them. We also tell people the truth about the
        upkeep. It is five panes of glass to keep clean, and the shelf
        collects whatever you set on it. If that sounds like a chore, a
        casement over the sink will make you happier.
      </Opinion>

      <Faq
        items={[
          {
            q: "Do garden windows leak?",
            a: "A properly flashed one doesn't. The leaks people remember come from old units sealed to the wall with caulk only, or from failed seals between panes. Flashing at the top is the detail to ask your installer about.",
          },
          {
            q: "Do I need a permit?",
            a: "Replacing a window in the same opening often doesn't need one, but rules differ by township, and a box that projects from the wall can be treated differently. We check with your township before we order.",
          },
          {
            q: "Can a garden window go somewhere other than the kitchen?",
            a: "Yes. We see them in bathrooms, laundry rooms and sunny dining nooks. The same checks apply: clearance outside, room under the soffit, and support below.",
          },
          {
            q: "How long does it take to get one?",
            a: "They are built to order, so lead time is longer than for a stock size window. We give you the maker's current lead time on the quote. The install itself is normally a one day job.",
          },
        ]}
      />
    </>
  );
}

import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>Glass in a frame, and nothing that moves</h2>

      <p>
        A picture window doesn&apos;t open. It is one sealed glass unit set in
        a frame. There are no sashes, no locks, no balances and no screens.
      </p>

      <p>
        That is the whole point. With nothing in the way you get the most
        glass for the opening and the clearest view. The frame is thinner than
        on an operating window because it only has to hold the glass.
      </p>

      <p>
        It is also the tightest window made. Air leaks happen where a sash
        meets a frame. A picture window has no such joint, so it has nowhere
        to leak. Size for size, it holds heat better than anything that opens.
      </p>

      <h2>You still need air from somewhere</h2>

      <p>
        A room with only a picture window has no fresh air. So most picture
        windows get paired with something that opens.
      </p>

      <p>
        The classic layout is a wide fixed center with a{" "}
        <Link href="/windows/replacement/casement">casement</Link> or a{" "}
        <Link href="/windows/replacement/double-hung">double-hung</Link> on
        each side. Another is an{" "}
        <Link href="/windows/replacement/awning">awning window</Link> under
        the fixed glass, which lets air in low and can stay open in light
        rain.
      </p>

      <p>
        These units come joined at the factory or get joined on site with a
        mullion between frames. Either way, the joint has to be flashed and
        sealed like any other seam in the wall. That joint is where a
        careless install leaks, years later.
      </p>

      <p>
        Bedrooms need one more check. Code wants a way out in a fire, and a
        fixed window isn&apos;t one. If the picture window is the only window
        in a bedroom, something else has to change. The{" "}
        <Link href="/windows/replacement/egress">egress page</Link> has the
        sizes.
      </p>

      <h2>Big glass is heavy glass</h2>

      <p>
        Double pane glass weighs a little over three pounds per square foot. A
        six by five foot unit is thirty square feet. With the frame, that is
        well over a hundred pounds, and it bends if you carry it wrong.
      </p>

      <p>
        So a large picture window is a two or three person lift, with suction
        cups and a clear path set up before the old one comes out. On an upper
        floor it can mean staging outside. We plan that at the measure and put
        it on the quote, so the price doesn&apos;t change on install day.
      </p>

      <p>
        The sill has to carry that weight without sagging. We set the unit on
        setting blocks near the corners and shim it so the frame isn&apos;t
        twisted. A twisted frame puts the glass under stress, and stressed
        glass is glass that cracks some cold morning for no clear reason.
      </p>

      <h2>When the glass has to be tempered</h2>

      <p>
        Building code calls for safety glass in spots where a person could
        fall into it. A large pane that sits close to the floor next to where
        people walk is one of those spots. So is glass beside a door, by a
        tub, or along a stair.
      </p>

      <p>
        Tempered glass breaks into small dull pieces, not long shards. It
        costs more and it has to be ordered that way, since it can&apos;t be
        cut after it is made. We check each opening against the rule at the
        measure so the right glass shows up the first time.
      </p>

      <h2>Sun, heat and the glass package</h2>

      <p>
        A big south or west window brings in a lot of sun. In January
        that&apos;s welcome. In August it can cook the room and fade the floor.
      </p>

      <p>
        The Low-E coating is what you tune. Some coatings block more summer
        heat. Others let more winter sun through. We look at which way the
        wall faces and what shades it before we suggest one. More on coatings
        and gas fill in our{" "}
        <Link href="/blog/gas-filled-window-panes-explained">
          guide to gas-filled panes
        </Link>
        .
      </p>

      <p>
        Grilles are your call. Between-the-glass grilles keep cleaning simple.
        No grilles at all gives the clearest view, which is why most people
        buying a picture window skip them.
      </p>

      <h2>Replacing only the glass</h2>

      <p>
        If the frame is sound and the only trouble is fog between the panes or
        a crack, you may not need a new window. The sealed glass unit can
        often be swapped on its own. See{" "}
        <Link href="/windows/repair/fogged-glass">fogged glass repair</Link>{" "}
        and{" "}
        <Link href="/windows/repair/cracked-glass">cracked glass repair</Link>
        .
      </p>

      <Opinion>
        We&apos;d put a picture window anywhere the view is good and
        there&apos;s another way to get air into the room. The mistake we see
        is a wall of fixed glass with nothing that opens, in a room that then
        needs the air conditioning from May on. One operating window beside
        the big one fixes that.
      </Opinion>

      <Faq
        items={[
          {
            q: "Are picture windows cheaper than windows that open?",
            a: "Per square foot, usually yes, because there is no hardware. A very large unit or one that needs tempered glass can cost more than a standard window just from the glass.",
          },
          {
            q: "How big can a picture window be?",
            a: "It depends on the maker and the frame material. Past a certain size the glass gets thicker and heavier and the price climbs fast. Sometimes two units side by side with a slim mullion is the better buy.",
          },
          {
            q: "Can you turn my old three-part window into one big pane?",
            a: "Often, yes. The opening is already framed with a header across the top, so taking out the center posts between units is usually just a matter of ordering one frame to fit. We confirm what is carrying the load before we promise it.",
          },
          {
            q: "How do I clean the outside on a second floor?",
            a: "From outside, with a ladder or a pole. That is the trade-off with fixed glass. If that bothers you, flanking windows that tilt in at least give you a way to reach part of it.",
          },
        ]}
      />
    </>
  );
}

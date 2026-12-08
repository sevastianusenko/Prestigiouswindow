import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>Windows that aren&apos;t rectangles</h2>

      <p>
        Half-rounds over a front door. A quarter-round on each side of a
        chimney. A triangle or a trapezoid high in a gable that follows the
        roof line. An octagon in a stairwell. A tall window with an arched
        top.
      </p>

      <p>
        The trade calls all of these specialty shapes. Nearly every one is
        fixed glass that doesn&apos;t open. And every one is built to order for
        the exact hole it goes in.
      </p>

      <p>
        That last part shapes the whole job. A rectangle that is a quarter
        inch off can be shimmed. A curved window that is a quarter inch off
        shows it along the whole arc, and it can&apos;t be sent back.
      </p>

      <h2>Measuring a curve</h2>

      <p>
        A rectangle needs a width and a height. An arch needs more. We measure
        the width at the base, the height at the center, and the height where
        the straight sides end and the curve begins.
      </p>

      <p>
        From those we can tell if the top is a true half circle or a flatter
        arc. They look alike from the driveway. They are different windows,
        and ordering one for the other is the classic mistake.
      </p>

      <p>
        On older houses the arch is often not a clean curve at all. A mason
        or a carpenter laid it out by hand ninety years ago. For those we make
        a full size template of the opening from cardboard or thin plywood and
        send the tracing with the order.
      </p>

      <p>
        Triangles and trapezoids in a gable come down to the roof pitch. We
        measure the long side, the short side and the base, then check the
        angle against the pitch of the roof. If the numbers don&apos;t agree,
        we measure again before anything is ordered.
      </p>

      <h2>Lead time, and why to start early</h2>

      <p>
        Standard windows come out of a factory line. A specialty shape gets
        built on its own, and curved frames have to be bent or cut from
        solid. That takes longer, often by several weeks.
      </p>

      <p>
        If you are doing a whole house, we order the specialty shapes first
        so everything arrives together. We give you the maker&apos;s current
        lead time on the quote.
      </p>

      <p>
        Because the window can&apos;t be returned or resized, we go over the
        order with you line by line before it is placed: shape, size, color
        inside and out, glass, and grille pattern.
      </p>

      <h2>Matching the windows below</h2>

      <p>
        A half-round usually sits over a{" "}
        <Link href="/windows/replacement/double-hung">double-hung</Link> or a{" "}
        <Link href="/windows/replacement/picture">picture window</Link>. The
        two should look like one unit. That means the same frame color, the
        same glass tint and coating, and sight lines that line up where they
        meet.
      </p>

      <p>
        The simplest way to get that is to buy both from the same maker at the
        same time. If the window below is staying, we match the new arch to it
        as closely as the catalogs allow and show you a sample first.
      </p>

      <p>
        Grilles in an arch are usually a sunburst, with spokes fanning out
        from the bottom center. Colonial houses often want that. Newer houses
        usually look better with clear glass.
      </p>

      <h2>Trim is half the work</h2>

      <p>
        The window is one part of the job. The trim around a curve is the
        other. Straight casing doesn&apos;t bend.
      </p>

      <p>
        Outside, we use flexible PVC trim or form aluminum capping around the
        arc. Inside, curved casing is either ordered to the radius or built up
        from thin strips. If your existing curved trim is in good shape, we
        work to keep it and set the new window behind it.
      </p>

      <p>
        Flashing gets the same care. Water running down a wall has to be
        steered around a curve. We use a flexible flashing tape that stretches
        to follow the arc without wrinkles, since a wrinkle is a channel for
        water.
      </p>

      <h2>High gable windows</h2>

      <p>
        Many of these windows sit twenty feet up in a great room or at the
        peak of a gable. Reaching them takes staging inside, outside or both.
        We sort out access at the measure and price it in.
      </p>

      <p>
        Attic gable windows have their own quirks, like venting and heat
        build-up. Our{" "}
        <Link href="/blog/attic-window-replacement">
          attic window guide
        </Link>{" "}
        covers them.
      </p>

      <h2>When you only need glass</h2>

      <p>
        If the frame is sound and the glass is fogged or cracked, the sealed
        unit can often be replaced without touching the frame. Shaped glass is
        made to order too, so it takes a while, but it costs a good deal less
        than a new window. See{" "}
        <Link href="/windows/repair/fogged-glass">fogged glass repair</Link>.
      </p>

      <Opinion>
        These windows are the ones that give a house its face. When an arched
        window gets swapped for a flat-topped one with a filler panel above,
        the house looks worse for it and everybody on the street can see it.
        We&apos;ll always quote the proper shape. It costs more and takes
        longer, and we think it is worth both.
      </Opinion>

      <Faq
        items={[
          {
            q: "Can an arched window open?",
            a: "A few can. Some makers build casements with an arched top, and a hung window can have an arched upper sash. Most half-rounds and gable shapes are fixed, with an operating window below for air.",
          },
          {
            q: "Why does a shaped window cost so much more?",
            a: "Each one is built by hand to a single size, the curved parts take more labor, and shaped glass is cut to order. There is no stock to pull from.",
          },
          {
            q: "Can you match a shape another company said was impossible?",
            a: "Often. Different makers build different shapes, and we can order from more than one. A photo and rough measurements are enough for us to tell you what is realistic.",
          },
          {
            q: "My old arch is wood and partly rotted. Replace or repair?",
            a: "If the rot is in the sill or a small section of frame, repair can make sense, mainly on a historic house. If the frame is soft in several places, a new unit in the same shape is the better money.",
          },
        ]}
      />
    </>
  );
}

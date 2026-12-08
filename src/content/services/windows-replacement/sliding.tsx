import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>A window that rolls sideways</h2>

      <p>
        A sliding window opens left to right. One sash rolls along a track at
        the bottom of the frame and passes in front of the other. There is no
        crank and there are no balances holding anything up against gravity.
      </p>

      <p>
        That makes it the simplest operating window you can buy. The sash sits
        on small rollers or glide blocks, a latch holds it shut, and that is
        the whole mechanism.
      </p>

      <p>
        Sliders come in two layouts. A two-lite has one moving sash and one
        fixed, or two that both move. A three-lite has a fixed pane in the
        middle with a moving sash on each end. The three-lite is the one for a
        long opening over a sofa or along a ranch house wall.
      </p>

      <h2>Openings that suit a slider</h2>

      <p>
        Any opening that is wider than it is tall. A hung window in a wide,
        short hole looks squat and the sashes get heavy. A slider fills that
        shape the way it was meant to be filled.
      </p>

      <p>
        Over a kitchen sink or a counter, a slider is easy to work. You push it
        sideways with one hand. You don&apos;t have to lean in and lift.
      </p>

      <p>
        Basements and ranch bedrooms from the 1950s through the 1970s often
        have sliders already. Replacing one with a new slider keeps the same
        look outside and avoids reframing.
      </p>

      <p>
        They also work next to a walkway, a deck or a patio. Nothing swings
        outward, so nobody walks into an open sash. A{" "}
        <Link href="/windows/replacement/casement">casement</Link> can&apos;t
        say that.
      </p>

      <h2>The track is the part to watch</h2>

      <p>
        The bottom track holds the sash, and it also catches water. Rain that
        hits the glass runs down into the track and leaves through small weep
        holes on the outside of the frame.
      </p>

      <p>
        When those weep holes plug with dirt or dead bugs, water sits in the
        track. In a hard rain it can spill over to the inside. Most &quot;my
        slider leaks&quot; calls turn out to be plugged weeps. A vacuum and a
        toothpick fix it.
      </p>

      <p>
        Grit in the track is the other enemy. It grinds the rollers flat over
        the years, and a sash that used to glide starts to drag. Rollers are a
        part we can swap. See{" "}
        <Link href="/windows/repair/rollers-and-tracks">
          roller and track repair
        </Link>{" "}
        before you assume the window is finished.
      </p>

      <h2>Sealing and wind</h2>

      <p>
        A slider seals with a brush or fin weatherstrip that the sash slides
        past. That kind of seal can&apos;t squeeze as tight as the gasket on a
        casement or an{" "}
        <Link href="/windows/replacement/awning">awning window</Link>, which
        close against the frame.
      </p>

      <p>
        On most walls you won&apos;t notice. On a wall that faces open
        farmland and takes the west wind all winter, you might. For that wall
        we&apos;ll usually suggest a casement, or a{" "}
        <Link href="/windows/replacement/picture">picture window</Link> with a
        smaller operating window beside it.
      </p>

      <p>
        Good sliders close the gap with an interlock, where the two sashes
        hook together at the meeting rail. Ask to see it on the sample. A
        slider without one will rattle in a gust.
      </p>

      <h2>Bedrooms and escape size</h2>

      <p>
        Only half of a two-lite slider opens. So the clear opening for getting
        out in a fire is half the frame width, less the sash frame. A slider
        that looks plenty big can still fall short of the code minimum for a
        bedroom.
      </p>

      <p>
        We check the real clear opening before quoting any bedroom. If it
        comes up short, the fix may be a wider slider, a casement in the same
        hole, or a true{" "}
        <Link href="/windows/replacement/egress">egress window</Link>.
      </p>

      <h2>How we install them</h2>

      <p>
        Level matters more on a slider than on any other window. If the sill
        runs downhill even a little, the sash rolls open or shut on its own
        and the latch stops lining up.
      </p>

      <p>
        We shim the sill dead level and support it along its length, so a wide
        frame can&apos;t sag in the middle later. Then we check that the weep
        holes are clear and not buried in caulk. Caulking over the weeps is a
        common mistake on rushed jobs, and it turns the track into a trough.
      </p>

      <Opinion>
        Sliders get a bad name from the thin aluminum ones built into houses
        fifty years ago. A modern vinyl or fiberglass slider with good rollers
        and an interlock is a solid window. We like them most where the
        opening is wide and you&apos;ll open it often. We like them least on a
        wall that takes hard wind.
      </Opinion>

      <Faq
        items={[
          {
            q: "Do sliding windows leak more than other windows?",
            a: "They let a little more air past than a casement because of how the seal works. Water leaks are nearly always plugged weep holes or a sill that wasn't set level. Both are avoidable.",
          },
          {
            q: "Can the sashes be taken out for cleaning?",
            a: "On most modern sliders, yes. You lift the sash up into the head track and swing the bottom out toward you. That lets you clean both sides from inside the room.",
          },
          {
            q: "Is a slider cheaper than a double-hung?",
            a: "For the same opening it's often close, and sometimes a little less because there are no balances. A wide three-lite costs more than a two-lite. We put real numbers on the written quote.",
          },
          {
            q: "My old slider is hard to move. Do I need a new one?",
            a: "Maybe not. Worn rollers and a dirty track cause most of that, and both can be fixed. If the frame is bent or the glass is fogged between the panes as well, replacement starts to make more sense.",
          },
        ]}
      />
    </>
  );
}

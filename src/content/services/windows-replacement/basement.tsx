import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>The small windows nobody looks at until they rust</h2>

      <p>
        Most basements around here have two to six small windows set in the
        top of the foundation wall. In houses built from the 1940s through the
        1970s they are usually single pane glass in a thin steel frame. The
        frame was set into the block or poured concrete when the wall was
        built.
      </p>

      <p>
        Sixty years later the steel has rusted, the glass is loose in its
        putty and the latch is painted shut. They leak cold air all winter and
        let in water, mice and bugs the rest of the year.
      </p>

      <p>
        Replacing them is not a big job. It is one of the cheaper ways to make
        a basement warmer and drier, and we often do a whole basement in a
        day.
      </p>

      <h2>How the old frame comes out</h2>

      <p>
        The old steel frame is locked into the masonry. We cut it at the
        middle of the top and bottom with a grinder or a saw, then fold the
        halves in and pull them free. Done with care, that leaves a clean
        masonry opening and doesn&apos;t chip the block.
      </p>

      <p>
        Then we see what we have. In block and poured walls the opening is
        usually square and close to a standard size. In an old stone
        foundation, and there are a lot of those in Lancaster County, no two
        openings match and none of them are square.
      </p>

      <p>
        For stone we often build a treated wood or PVC frame into the opening
        first, squared and sealed to the stone. The new window fastens to
        that. It gives the window a flat, true surface to sit against and
        gives us something to seal to.
      </p>

      <h2>Which kind of window goes back in</h2>

      <p>
        A hopper is the classic. It is hinged at the bottom and tips into the
        room. It seals well and opens wide for air. It is our usual pick for a
        utility basement.
      </p>

      <p>
        A small{" "}
        <Link href="/windows/replacement/sliding">sliding window</Link> works
        where something inside would block a hopper from tipping in, like a
        duct, a pipe or a shelf.
      </p>

      <p>
        An <Link href="/windows/replacement/awning">awning window</Link>{" "}
        swings outward. It needs a clear window well or an opening above
        grade.
      </p>

      <p>
        Glass block with a small vent is the choice when security and privacy
        matter more than a view. It is very hard to break through and needs
        almost no upkeep.
      </p>

      <p>
        Whatever goes in should be vinyl or another material that won&apos;t
        rot or rust. This spot is damp for a good part of the year. Double
        pane glass is standard, and it is a big step up from single pane in a
        steel frame.
      </p>

      <h2>Window wells and water</h2>

      <p>
        If the window is at or below ground level, it sits in a well. The
        window can only be as dry as the well is.
      </p>

      <p>
        A good well has gravel in the bottom that drains down to the footing
        drain, and the soil outside slopes away from it. The top of the gravel
        sits a few inches below the window sill. A well packed with leaves
        and mud will fill in a storm, and no window is built to hold back
        standing water.
      </p>

      <p>
        We look at every well when we measure. Sometimes the right fix is to
        dig out and regravel the well or add a cover. We&apos;ll say so,
        because a new window in a bad well will leak and you&apos;ll blame the
        window.
      </p>

      <h2>If someone sleeps down there</h2>

      <p>
        A basement bedroom needs a window big enough to climb out of and low
        enough to reach. A standard hopper is nowhere close.
      </p>

      <p>
        That is a different job. It means cutting the foundation for a larger
        opening and setting a bigger well with steps or a ladder. We cover it
        on the{" "}
        <Link href="/windows/replacement/egress">egress window page</Link>. If
        you are finishing a basement, sort this out before the drywall goes
        up.
      </p>

      <h2>Dryer vents and other things in the window</h2>

      <p>
        A lot of old basement windows have a dryer vent, a sump discharge pipe
        or a cable running through a pane. We plan for that. The common fix is
        a new window with one side filled by an insulated panel that the vent
        passes through, or moving the vent to a hole cored through the rim.
      </p>

      <p>
        For more on these jobs, including what can be repaired, read our{" "}
        <Link href="/blog/basement-window-installation-repair">
          basement window guide
        </Link>
        .
      </p>

      <Opinion>
        Basement windows are the least glamorous thing we install and one of
        the jobs customers thank us for most. The basement stops smelling
        damp, the floor above feels warmer, and the spiders move out. If your
        old ones are rusted steel, you don&apos;t need to think about it long.
      </Opinion>

      <Faq
        items={[
          {
            q: "Can you replace a basement window from the inside?",
            a: "Mostly, yes. We work from inside and outside both. If the window sits in a well, we need to get into the well to seal the outside, so we may need to lift a well cover or clear some mulch.",
          },
          {
            q: "Will new basement windows stop water from coming in?",
            a: "They stop rain and air that came through the old frame. They won't stop water from a well that floods or a wall that seeps. We tell you which problem you have when we look.",
          },
          {
            q: "Are glass block windows better?",
            a: "They are better for security and privacy and worse for light, view and air. A vented block panel gives a little airflow. For a storage basement they are a fair choice. For a finished room most people want a real window.",
          },
          {
            q: "How long does it take?",
            a: "In a block or poured wall, most basement windows take about an hour or two each. Stone foundations take longer because each opening has to be framed and squared first.",
          },
        ]}
      />
    </>
  );
}

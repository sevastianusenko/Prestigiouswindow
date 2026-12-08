import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>The one door in the house with a fire rule</h2>

      <p>
        The door between an attached garage and the house is not a normal
        interior door. A garage holds a car, gasoline, paint, a mower and
        often the furnace or water heater. If a fire starts there, that door
        is what stands between it and your kitchen.
      </p>

      <p>
        So the building code is specific about it. The residential code used
        in Pennsylvania allows three kinds of door in that opening: a solid
        wood door at least 1 3/8 inches thick, a steel door at least 1 3/8
        inches thick with a solid or honeycomb core, or a door with a 20
        minute fire rating.
      </p>

      <p>
        A hollow interior door doesn&apos;t qualify. Neither does a door with
        a pet flap cut into it. We see both quite often.
      </p>

      <h2>How to tell what you have now</h2>

      <p>
        Knock on it. A hollow core door sounds like a drum and feels light
        when you swing it. A solid or steel door sounds dull and has some
        weight.
      </p>

      <p>
        Open the door and look at the hinge edge. A fire rated door has a
        small metal or paper label there, or on the top edge. The frame may
        have one too. Painted-over labels still count, as long as they can be
        read.
      </p>

      <p>
        Look at the glass. Plain glass in this door is a red flag. Rated
        doors either have no glass or have a small pane of special fire
        glass.
      </p>

      <p>
        Then let go of the door when it is half open. Newer code editions call
        for this door to close and latch by itself. Not every township
        enforces that on an older house, but it is a good idea anywhere.
      </p>

      <h2>What we install</h2>

      <p>
        Most of the time it is a 20 minute rated steel door, prehung in its
        own frame. Steel is the simple choice here. It meets the rule, it
        doesn&apos;t care about the damp and the temperature swings in a
        garage, and it costs less than the other options. See{" "}
        <Link href="/doors/replacement/steel-doors">steel doors</Link>.
      </p>

      <p>
        Fire rated <Link href="/doors/replacement/fiberglass-doors">
          fiberglass
        </Link>{" "}
        doors exist too, if you want the house side to match your other
        doors.
      </p>

      <p>
        For closing, we fit spring hinges. They look like normal hinges with a
        spring inside the barrel, and we set the tension so the door swings
        shut and latches without slamming. Two spring hinges are usual on a
        standard door.
      </p>

      <p>
        The frame gets weatherstrip on all sides and a sweep at the bottom.
        That seal does two jobs. It keeps cold garage air out of the house.
        And it keeps car exhaust and fumes from drifting in, which matters
        just as much.
      </p>

      <h2>The step and the threshold</h2>

      <p>
        Most garages sit a step or two below the house floor. The door
        usually opens into the house, over the landing.
      </p>

      <p>
        The threshold has to seal to a floor that is concrete on one side and
        wood or tile on the other. We set it in sealant and adjust it so the
        sweep touches along its whole length. A gap here is the most common
        source of a cold mudroom floor.
      </p>

      <p>
        If the bottom of the old frame is soft, it is usually from snow melt
        off the car or a wet garage floor. We replace the frame with one that
        has composite bottoms so it can&apos;t wick water again. See{" "}
        <Link href="/doors/repair/jamb-rot">jamb and threshold rot</Link>.
      </p>

      <h2>Locks</h2>

      <p>
        Treat this door as an outside door. Garage doors get left open, and
        an overhead door can be forced. If someone gets into the garage, this
        door is the last lock.
      </p>

      <p>
        We fit a deadbolt and fasten the strike with long screws into the
        framing. A keypad lock is popular here, since this is the door most
        families come and go through. Any lock has to let you out from the
        inside without a key.
      </p>

      <h2>What not to do to this door</h2>

      <p>
        Don&apos;t cut a pet door into it. That hole cancels the fire rating
        and breaks the seal against fumes.
      </p>

      <p>
        Don&apos;t swap in a door with a big glass panel for light. If you
        want light in that hall, ask us about rated glass or another source.
      </p>

      <p>
        Don&apos;t take off the spring hinges because the door closing is a
        nuisance. We can turn the tension down so it shuts gently.
      </p>

      <p>
        And one layout rule: a garage isn&apos;t allowed to open straight into
        a bedroom. If a past owner turned part of the house into a bedroom
        with a door to the garage, that needs to change.
      </p>

      <h2>The other garage door</h2>

      <p>
        The walk-through door from the garage to the yard or driveway is an
        ordinary outside door with no fire rule. It tends to rot at the bottom
        and get forgotten. That one is covered under{" "}
        <Link href="/doors/replacement/side-and-back-doors">
          side and back doors
        </Link>
        .
      </p>

      <Opinion>
        This is the door we most often find wrong in a house, and the one the
        owner never thought about. Home inspectors flag it at sale time.
        Swapping it for a rated steel door with spring hinges is a small job,
        usually half a day. We think it is worth doing whether or not an
        inspector is about to look.
      </Opinion>

      <Faq
        items={[
          {
            q: "Does my garage door to the house have to be fire rated?",
            a: "It has to be one of three things: solid wood at least 1 3/8 inches thick, steel of that thickness with a solid or honeycomb core, or a 20 minute rated door. A rated door with a label is the easiest way to show an inspector it complies.",
          },
          {
            q: "Does it have to close by itself?",
            a: "Newer code editions call for it. How that applies to an existing house depends on your township and on what work is being done. We fit spring hinges by default because they cost little and add real safety.",
          },
          {
            q: "Can a fire rated door have a window?",
            a: "Only with fire rated glass, and usually a small pane. Ordinary door glass isn't allowed in this opening.",
          },
          {
            q: "Can you replace only the door and keep the frame?",
            a: "Sometimes. The frame has to be solid and square, and for a rated assembly the frame matters too. A prehung rated unit is usually simpler and seals better.",
          },
        ]}
      />
    </>
  );
}

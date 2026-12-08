import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>The glass around the door</h2>

      <p>
        A sidelight is a tall, narrow glass panel beside an entry door. A
        transom is a glass panel above one. A front entry can have one
        sidelight, two, a transom, or all three.
      </p>

      <p>
        They bring daylight into a hall that would be dark with a solid door.
        They also make a plain entry look wider and taller from the street.
      </p>

      <p>
        What surprises people is how they are built. The door, the sidelights
        and the transom are not separate items set in a row. On a modern unit
        they come as one frame, built and sealed together at the factory.
      </p>

      <h2>Replace the whole unit or only the door</h2>

      <p>
        This is the first question on every job like this.
      </p>

      <p>
        If the frame and the sidelights are sound, we can sometimes replace
        only the door. That works when the frame is square, the wood is solid
        and a new door is made in a size that fits. It costs less.
      </p>

      <p>
        More often the sidelights are as old as the door. The glass is single
        pane or fogged, the posts between door and sidelights are soft at the
        bottom, and the sill has worn through. Then the whole unit comes out
        and a new one goes in.
      </p>

      <p>
        Doing it all at once has a second benefit. The new door, sidelights
        and transom match in color, glass and trim. A new door between
        thirty year old sidelights rarely looks right.
      </p>

      <p>
        If the only trouble is one cracked or fogged sidelight, that is a
        glass job. See{" "}
        <Link href="/doors/repair/door-glass">
          door glass and sidelight repair
        </Link>
        .
      </p>

      <h2>Where these units rot</h2>

      <p>
        The posts between the door and each sidelight are called mullions.
        They sit on the sill, and their bottom ends take water from two
        sides. That is the first place rot shows.
      </p>

      <p>
        Next is the sill under the sidelights. People watch the threshold
        under the door and forget the sill runs the full width of the unit.
      </p>

      <p>
        When we order a new unit we ask for composite or PVC at the bottoms
        of the jambs and mullions, and we set the whole sill in a pan. For
        more on how this damage starts, see{" "}
        <Link href="/doors/repair/jamb-rot">jamb and threshold rot</Link>.
      </p>

      <h2>Safety glass and privacy glass</h2>

      <p>
        Glass in a sidelight has to be tempered safety glass. The rule covers
        glass beside a door that sits low enough for someone to fall into. Any
        new unit comes that way. Old sidelights often don&apos;t, which is one
        more reason to replace them.
      </p>

      <p>
        A sidelight is also right at eye level next to your lock. Clear glass
        lets a visitor see straight down the hall. Frosted, rain, reeded and
        decorative glass all blur the view and still pass light.
      </p>

      <p>
        A transom sits above eye level, so clear glass is fine there. Clear
        transom glass over frosted sidelights is a common mix.
      </p>

      <p>
        Some sidelights open for air, with a screen. These are called venting
        sidelights. They are handy in a house without a storm door.
      </p>

      <h2>Adding sidelights where there are none</h2>

      <p>
        Going from a plain door to a door with sidelights means a wider hole
        in the wall. The header over the door has to be replaced with a longer
        one, and the studs on each side move.
      </p>

      <p>
        It is real framing work, and in most townships it needs a permit. We
        look at what is in that wall first. Light switches, a doorbell wire
        and sometimes a heat duct sit right beside a front door.
      </p>

      <p>
        Adding a transom means a taller hole. There has to be room between the
        top of the door and the ceiling or the floor framing above. In houses
        with eight foot ceilings there often isn&apos;t.
      </p>

      <p>
        A simpler way to gain light is glass in the door itself. See{" "}
        <Link href="/doors/replacement/entry-doors">entry doors</Link>.
      </p>

      <h2>Old houses in Lancaster County</h2>

      <p>
        Many brick and stone houses here have a transom over the front door
        that is original to the house. Some still have old wavy glass. Some
        have the house number painted on it.
      </p>

      <p>
        We try to keep those. Often the transom can stay in place while a new
        door and frame go in below it. If the house sits in a historic
        district, the borough or township may have a say in what the new door
        looks like. We ask before we order. Our{" "}
        <Link href="/old-homes">old homes page</Link> covers how we work on
        these.
      </p>

      <h2>Layout choices</h2>

      <p>
        If the opening is wide, you can also fill it with a pair of doors and
        no sidelights. See{" "}
        <Link href="/doors/replacement/double-entry-doors">
          double entry doors
        </Link>{" "}
        for how the two compare.
      </p>

      <Opinion>
        If the sidelights are original and the door is being replaced, we
        nearly always suggest doing the full unit. It costs more on the day.
        It saves the second job a few years later when the old sidelights
        fog or the posts rot, and the entry looks like it was built at one
        time.
      </Opinion>

      <Faq
        items={[
          {
            q: "Are sidelights a security risk?",
            a: "Less than people think. Tempered glass is hard to break, and breaking it is loud. If the glass is within reach of the lock, a deadbolt that can't be turned from a broken pane, or laminated glass, adds protection.",
          },
          {
            q: "Can I have one sidelight only?",
            a: "Yes. A door with a single sidelight is common where the opening is too narrow for two. You choose which side, and it usually goes on the latch side.",
          },
          {
            q: "Do sidelights make the hall colder?",
            a: "Old single pane ones do. New sidelights use insulated double pane glass, the same as a modern window. A new unit is usually warmer than the solid old door and leaky frame it replaced.",
          },
          {
            q: "How long does it take to get a unit with sidelights?",
            a: "These are made to order in your color and glass, so they take longer than a stock door. We put the maker's current lead time on the quote. The install is normally done in a day.",
          },
        ]}
      />
    </>
  );
}

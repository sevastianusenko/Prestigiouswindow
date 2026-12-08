import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>The door your family really uses</h2>

      <p>
        The front door gets the wreath. The side or back door gets the
        traffic. It&apos;s the one the kids slam, the dog scratches and the
        groceries come through, several times a day.
      </p>

      <p>
        It also takes more weather. Front doors usually sit under a porch
        roof. A back door often has nothing above it but a light fixture, with
        a concrete stoop below that splashes rain back up at the bottom of the
        frame.
      </p>

      <p>
        So these doors wear out first, and they wear out from the bottom.
        When we look at a tired back door, the door itself is often fine. The
        frame around it is what has failed.
      </p>

      <h2>What we usually find</h2>

      <p>
        Soft wood at the bottom of both jambs. Push a screwdriver into the
        frame a few inches above the sill. If it sinks in, water has been
        getting in there for years.
      </p>

      <p>
        A threshold worn down in the middle, with a gap you can see daylight
        through. A sweep on the bottom of the door that has torn or gone
        missing.
      </p>

      <p>
        A steel door skin that has rusted through along the bottom edge, where
        water sat in the seam.
      </p>

      <p>
        A lock that only catches if you lift the handle, because the frame has
        moved or the hinges have pulled loose.
      </p>

      <p>
        Some of that can be repaired. If the door is sound and the damage is
        limited to the lower frame, see{" "}
        <Link href="/doors/repair/jamb-rot">jamb and threshold rot</Link> and{" "}
        <Link href="/doors/repair/door-weatherstripping">
          door draft repair
        </Link>
        . When the door and the frame are both gone, a new prehung unit is the
        better money.
      </p>

      <h2>What we put back</h2>

      <p>
        A prehung door comes hung in its own new frame with the hinges,
        threshold and weatherstrip already fitted. Everything that seals is
        new and made to work together. For a back door that is nearly always
        the right way to go.
      </p>

      <p>
        For the door itself we suggest{" "}
        <Link href="/doors/replacement/steel-doors">steel</Link> or{" "}
        <Link href="/doors/replacement/fiberglass-doors">fiberglass</Link>.
        Steel costs less and is very hard to kick in. Fiberglass won&apos;t
        rust or dent and handles a wet, sunny spot better. Our{" "}
        <Link href="/blog/entry-door-materials-steel-fiberglass-wood">
          door materials guide
        </Link>{" "}
        compares them in detail.
      </p>

      <p>
        For the frame we ask for jambs with composite or PVC bottoms, or a
        full composite frame. The lowest few inches are where wood frames rot.
        A frame that can&apos;t soak up water there takes away the main way
        these doors fail.
      </p>

      <p>
        Under the threshold we set a sill pan. It is a formed tray that
        catches any water that gets past the door and sends it back outside.
        You never see it once the door is in.
      </p>

      <h2>Glass, light and privacy</h2>

      <p>
        Many back halls and mudrooms are dark. A door with glass in the top
        half fixes that. A full glass door brings in even more.
      </p>

      <p>
        If the door faces a neighbor, blinds sealed between the panes give
        privacy with nothing to dust and no cords. Frosted glass is another
        answer.
      </p>

      <p>
        All glass in a door is tempered safety glass. That is code, and every
        door maker builds it that way.
      </p>

      <h2>Security on the door burglars prefer</h2>

      <p>
        Break-ins tend to happen at the back or side, out of view of the
        street. A few details make a real difference there.
      </p>

      <p>
        We fasten the strike plates and the top hinge with three inch screws
        that reach the wall framing, not just the thin jamb. A deadbolt with a
        full one inch throw goes above the handle. And the frame gets shimmed
        solid behind the lock, so the bolt has wood behind it and not air.
      </p>

      <p>
        If the door has glass near the lock, a double cylinder deadbolt is
        sometimes asked for. We talk through that with you, since a lock that
        needs a key from inside can slow you down in a fire.
      </p>

      <h2>Swing, and what is in the way</h2>

      <p>
        Most house doors swing in. On a tight landing at the top of basement
        stairs, or in a small mudroom, an out-swing door can free up the
        floor. Out-swing doors also seal well against wind, since the wind
        pushes them shut.
      </p>

      <p>
        They do need a stoop or landing outside that the door can swing over,
        and hinges with pins that can&apos;t be pulled from outside. We check
        both.
      </p>

      <p>
        A <Link href="/doors/replacement/storm-doors">storm door</Link> on a
        back door is worth a thought as well. It takes the weather before the
        main door does and gives you a screen in summer.
      </p>

      <p>
        If your side door leads from the garage into the house, that one has
        its own fire rules. See{" "}
        <Link href="/doors/replacement/garage-entry-doors">
          garage entry doors
        </Link>
        .
      </p>

      <Opinion>
        People spend on the front door and put the cheapest thing they can
        find on the back. We&apos;d do it the other way if we had to pick. The
        back door works harder, gets wetter and is the one somebody would try
        to force. A good frame with rot-proof bottoms is where the money
        should go.
      </Opinion>

      <Faq
        items={[
          {
            q: "Can you replace just the door and keep the frame?",
            a: "Yes, if the frame is square and solid. We check for rot at the bottom of the jambs first. If the frame is soft or out of square, a new slab in it will never seal right.",
          },
          {
            q: "How long does a back door replacement take?",
            a: "A prehung door in a sound opening usually takes half a day. If we find rot in the sill or the framing, that repair adds time, and we show it to you before going on.",
          },
          {
            q: "Can you add a pet door?",
            a: "In most doors, yes, or you can order a door with one built in. A pet door does let in some cold air, and it should never go in a door between the garage and the house.",
          },
          {
            q: "Will a new door fix the draft in my kitchen?",
            a: "If the draft comes from the door, yes. New weatherstrip, a tight threshold and foam around the frame stop most of it. If the draft comes from somewhere else, we tell you.",
          },
        ]}
      />
    </>
  );
}

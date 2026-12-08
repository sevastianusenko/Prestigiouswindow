import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>Two doors in one frame at the front of the house</h2>

      <p>
        A double entry door is a pair of doors that meet in the middle of one
        wide frame. Most are five or six feet across, made of two doors that
        are each thirty or thirty-six inches wide.
      </p>

      <p>
        You walk through one of them every day. That is the active door. The
        other, the inactive door, stays bolted shut until you need the full
        opening for a couch, a piano or a crowd at Thanksgiving.
      </p>

      <p>
        They look grand, and they are also the hardest entry door to keep
        tight. A single door seals against a solid frame on both sides. A
        pair seals against each other in the middle, and that joint is where
        the trouble starts if the install is off.
      </p>

      <h2>The middle joint</h2>

      <p>
        A strip called an astragal runs up the edge of the inactive door. The
        active door closes against it. The astragal carries the weatherstrip
        and covers the gap between the doors.
      </p>

      <p>
        The inactive door is held by bolts at the top and bottom. On basic
        sets these are flush bolts you slide by hand. They shoot up into the
        head of the frame and down into the sill.
      </p>

      <p>
        Those bolts are what the deadbolt is really locking into. If they are
        loose or not thrown, a firm shove on the middle of the pair can spring
        both doors open. So the bolts, and the holes they seat in, have to be
        solid.
      </p>

      <p>
        A multipoint lock is the upgrade worth asking about. One turn of the
        handle locks the active door at three points, and on many sets it
        drives the bolts on the inactive door too. The doors pull in tight
        along their whole height, which helps the seal as much as the
        security.
      </p>

      <h2>The sill carries more than you&apos;d think</h2>

      <p>
        A six foot sill is long enough to sag. If the floor under it dips in
        the middle, the doors drop with it, the gap at the center opens at the
        top, and the bolts stop lining up.
      </p>

      <p>
        We check the subfloor under the old sill with a straightedge before
        the new unit goes in. If it is low or soft, we fix that first. Then we
        set a sill pan, bed the sill in sealant and support it the full
        width.
      </p>

      <p>
        Older houses often show rot here. Water gets past a worn threshold for
        years and soaks the subfloor and the bottoms of the jambs. If we find
        it, we show you and price the repair before going further. See{" "}
        <Link href="/doors/repair/jamb-rot">jamb and threshold rot</Link> for
        what that looks like.
      </p>

      <h2>Double doors or one door with sidelights</h2>

      <p>
        A wide opening can be filled two ways. One is a pair of doors. The
        other is a single door with a fixed glass panel on one or both sides.
        See{" "}
        <Link href="/doors/replacement/sidelights-and-transoms">
          sidelights and transoms
        </Link>
        .
      </p>

      <p>
        The pair gives you the full opening when you want it. The single door
        with sidelights gives you more daylight and a tighter seal, since
        there is only one door and it closes against a solid post.
      </p>

      <p>
        We can swap one layout for the other in the same rough opening most
        of the time. The header above is already sized for the width. We
        measure to be sure the new unit fits without reframing.
      </p>

      <h2>Material and glass</h2>

      <p>
        Fiberglass is the most common choice now. It doesn&apos;t swell with
        humidity, which matters twice as much when two doors have to stay
        lined up with each other. See{" "}
        <Link href="/doors/replacement/fiberglass-doors">
          fiberglass doors
        </Link>
        .
      </p>

      <p>
        <Link href="/doors/replacement/wood-doors">Wood</Link> is the classic
        look for a pair, and it is the right one for some older houses. It
        needs a covered entry and regular finishing to stay stable.{" "}
        <Link href="/doors/replacement/steel-doors">Steel</Link> pairs are
        strong and cost less, with fewer style choices.
      </p>

      <p>
        Glass in the doors is safety glass by code. You can pick clear,
        frosted or decorative. With a pair, the two glass panels sit side by
        side, so pick a pattern you like seeing twice.
      </p>

      <h2>If your current pair has a gap</h2>

      <p>
        Daylight down the middle, a deadbolt that won&apos;t turn in summer,
        or one door that has dropped lower than the other are all common. They
        are often adjustments, not a reason to replace. Have a look at{" "}
        <Link href="/doors/repair/french-door-alignment">
          double door alignment
        </Link>{" "}
        and{" "}
        <Link href="/doors/repair/lock-alignment">
          lock and latch alignment
        </Link>{" "}
        first.
      </p>

      <p>
        Patio pairs at the back of the house are a related job with their own
        page:{" "}
        <Link href="/doors/replacement/french-doors">French doors</Link>.
      </p>

      <Opinion>
        A pair of front doors is worth having if you use the second door a few
        times a year or the house was designed around them. If you never open
        the inactive side, a wide single door with sidelights will seal
        better and give you more light. We&apos;ll price both and let you
        choose.
      </Opinion>

      <Faq
        items={[
          {
            q: "Are double front doors less secure than a single door?",
            a: "They can be if the inactive door is held by short, loose bolts. With solid bolts top and bottom, long screws into the framing and a multipoint lock, a pair is as hard to force as a good single door.",
          },
          {
            q: "Can I replace a single door with double doors?",
            a: "Only if the wall has room. Going wider means a longer header and reframing the opening, and sometimes moving a light switch or a doorbell. We can tell you at the measure what it involves.",
          },
          {
            q: "Do both doors have to match the old size?",
            a: "No. We order the unit to fit the rough opening. If the old pair was an odd size, we can often fit a standard pair with small changes to the trim.",
          },
          {
            q: "How long does the install take?",
            a: "Most pairs are a one day job, in and locked by evening. Rot repair in the sill or subfloor can add time, and we tell you before we start if we expect it.",
          },
        ]}
      />
    </>
  );
}

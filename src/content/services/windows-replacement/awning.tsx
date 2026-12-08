import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>Hinged at the top, open at the bottom</h2>

      <p>
        An awning window is hinged along its top edge. Turn the crank and the
        bottom swings out. The open sash sits over the opening like a small
        roof.
      </p>

      <p>
        That little roof is why people buy them. In a light rain you can leave
        an awning window open and the water runs off the glass and drips clear
        of the opening. Try that with a hung window and the sill gets wet.
      </p>

      <p>
        It closes the same way a{" "}
        <Link href="/windows/replacement/casement">casement</Link> does. The
        sash pulls in against a gasket that runs all the way around. So it
        seals tight, and wind pushing on the glass only presses it tighter.
      </p>

      <h2>The spots where they fit best</h2>

      <p>
        High on a wall. A bathroom is the usual case. An awning set above eye
        level lets steam out and keeps the room private. No one outside can
        see in, and you don&apos;t need a blind.
      </p>

      <p>
        Over a kitchen counter or a sink. The crank sits at the bottom of the
        frame, so you can reach it without leaning over the faucet.
      </p>

      <p>
        Under or over a{" "}
        <Link href="/windows/replacement/picture">picture window</Link>. A
        fixed pane gives the view and a short awning below it gives the air.
        This is a common layout in living rooms and on stair landings.
      </p>

      <p>
        In a basement above grade, where the window is wide and short. An
        awning seals better than the old slider or hopper it replaces. For
        below-grade openings, see{" "}
        <Link href="/windows/replacement/basement">basement windows</Link>.
      </p>

      <p>
        Bedrooms above a bed, set high in the wall, are another good spot. You
        get air through the night and nothing at a height where it gets in the
        way.
      </p>

      <h2>Where they don&apos;t work</h2>

      <p>
        Next to a walkway, a deck or a patio. The sash swings out at about
        waist or head height. Someone will walk into it.
      </p>

      <p>
        As a way out in a fire. The sash and its hardware block the opening,
        so an awning window almost never counts as an escape window for a
        bedroom. If the room needs one, a casement or a proper{" "}
        <Link href="/windows/replacement/egress">egress window</Link> has to
        do that job.
      </p>

      <p>
        Behind a window air conditioner. There is no way to set one in an
        awning opening.
      </p>

      <p>
        In tall, narrow openings. Awnings are built wider than they are tall.
        A tall opening wants a casement.
      </p>

      <h2>Hardware and screens</h2>

      <p>
        The operator is a crank with a pair of scissor arms that push the
        bottom of the sash out. Two hinges at the top carry the weight. Very
        wide sashes get heavy on those arms, so makers limit the width. For a
        long opening we use two or three units side by side.
      </p>

      <p>
        The screen is on the inside, because the sash opens outward. It pops
        out for cleaning. Some people like that the screen stays clean and out
        of the weather. Others don&apos;t like looking through it from the room
        side. See one in person before you order six.
      </p>

      <p>
        If a crank starts to slip or the sash won&apos;t pull in tight, that is
        usually the operator and not the window. Operators can be replaced.
        Ask us about a{" "}
        <Link href="/windows/repair">window repair</Link> first.
      </p>

      <h2>What we check at install</h2>

      <p>
        Clearance outside comes first. We look for shutters, downspouts, hose
        bibs, shrubs and deck rails in the swing path.
      </p>

      <p>
        The frame has to go in square. An awning sash closes against all four
        sides at once. If the frame is racked, one corner seats and the
        opposite one stays open a hair, and that hair whistles in the wind.
      </p>

      <p>
        Head flashing matters more than usual. The top of the frame is where
        the hinges sit and where water lands first. We lap the flashing so
        water that gets behind the siding is steered out over the top of the
        window, not into it.
      </p>

      <p>
        In a bathroom we also talk about glass. Obscure or frosted glass gives
        privacy on a lower window. Glass close to a tub or shower has to be
        tempered by code, and we order it that way.
      </p>

      <Opinion>
        Awning windows are the ones people forget to ask about. For a
        bathroom, a basement or the spot under a big fixed pane, they are
        often the best answer on the list. We would not fill a whole house
        with them. Two or three in the right places do a lot.
      </Opinion>

      <Faq
        items={[
          {
            q: "Can I really leave an awning window open in the rain?",
            a: "In a light, straight-down rain, yes. In a storm with wind, close it. Wind will drive rain up under the sash, and a hard gust puts strain on the crank arms.",
          },
          {
            q: "Are awning windows energy efficient?",
            a: "Yes. They seal by compression like a casement, which is the tightest kind of seal on a window that opens. With the same glass they test better for air leakage than a slider or a hung window.",
          },
          {
            q: "How are they different from a hopper window?",
            a: "A hopper is hinged at the bottom and tips into the room. An awning is hinged at the top and swings outward. Hoppers are common in older basements. Awnings shed rain better.",
          },
          {
            q: "Can an awning window go where a double-hung is now?",
            a: "Only if the shape suits it. Awnings are wider than tall. In a tall opening we would stack an awning under a fixed pane, or use a casement.",
          },
        ]}
      />
    </>
  );
}

import Link from "next/link";
import { Lead, ArticleFigure, Opinion, Faq, ArticleCTA } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <Lead>
        When French doors stop meeting evenly, the shape of the gap between them tells you
        what moved. Check the bolts on the fixed door first, because that is the cause about
        as often as the hinges are. Then read the gap from top to bottom.
      </Lead>

      <h2>Start with the bolts on the fixed door</h2>
      <p>
        One door of the pair is meant to stay shut most of the time. It is held by a bolt at
        the top and a bolt at the bottom, usually set into the edge of the door. If either
        one isn&apos;t pushed home, that door can flex. The other door then has nothing
        solid to close against, and the lock won&apos;t catch cleanly.
      </p>
      <ul>
        <li>Open the working door and find both bolts on the edge of the fixed door.</li>
        <li>Slide each one fully. It should go in without force.</li>
        <li>
          If the bottom bolt won&apos;t drop, look at the hole in the sill. Dirt and grit
          fill it over time. A vacuum and a screwdriver clear it.
        </li>
      </ul>

      <h2>Read the gap</h2>
      <p>Close both doors and look at the line where they meet.</p>
      <ul>
        <li>
          <strong>Tight at the top, wide at the bottom.</strong> One door has sagged on its
          top hinge and tipped toward the middle. Look for the door whose top corner sits
          lower than the other.
        </li>
        <li>
          <strong>Wide at the top, tight at the bottom.</strong> A lower hinge has moved or
          the frame is leaning. This one is harder to fix with screws alone.
        </li>
        <li>
          <strong>Even, but one door sticks out past the other.</strong> The fixed door
          isn&apos;t bolted, a door has warped, or a hinge is set too deep or too proud.
        </li>
        <li>
          <strong>Even and tight in summer, loose in winter.</strong> Wood doors swelling
          and shrinking with the humidity. Annoying, but normal for wood.
        </li>
      </ul>

      <ArticleFigure
        src="/photos/door-glass-sidelights.webp"
        alt="A traditional entry door with decorative glass and matching sidelights"
        caption="Any door with glass is heavy, and that weight hangs on the hinges. On a pair, a small sag shows up right in the middle."
      />

      <h2>What you can safely do</h2>
      <ul>
        <li>Seat both bolts and clean out the bolt holes.</li>
        <li>
          Snug up the hinge screws on both doors with a hand screwdriver. Stop if a screw
          spins.
        </li>
        <li>Wipe the seal on the meeting edge and check it for tears or flat spots.</li>
      </ul>
      <p>
        If the doors meet evenly after that, you&apos;re done. If they don&apos;t, stop
        there. Adjusting one hinge on a pair changes the gap in three places at once, and it
        is easy to chase it in circles.
      </p>

      <h2>How a proper adjustment goes</h2>
      <p>
        The fixed door gets set first: plumb, square and bolted solid. Only then is the
        working door adjusted to meet it. Done in the other order, you are lining up one
        moving door against another moving door. The details are on our{" "}
        <Link href="/doors/repair/french-door-alignment">French door alignment repair</Link>{" "}
        page.
      </p>

      <h2>A draft down the middle</h2>
      <p>
        The strip on the meeting edge does the sealing between the two doors. When it wears
        or the doors drift apart, you feel air there first. If you are still choosing a
        door and drafts worry you, our comparison of{" "}
        <Link href="/blog/french-doors-vs-sliding-patio-doors">
          French doors and sliding patio doors
        </Link>{" "}
        covers that trade-off.
      </p>

      <Opinion>
        A French pair that has drifted is almost always repairable. We rarely replace doors
        for alignment alone. We replace them when the frame has rotted or the doors
        themselves have warped past what hinges can correct.
      </Opinion>

      <Faq
        items={[
          {
            q: "Why is there a gap between my French doors?",
            a: "Most often the fixed door's top or bottom bolt is not engaged, or one door has sagged on its top hinge. A gap that changes with the seasons on wood doors is normal movement from humidity.",
          },
          {
            q: "Can I adjust French doors myself?",
            a: "You can seat the bolts, clean the bolt holes and tighten hinge screws. Shimming hinges or moving the frame on a pair is fiddly, because each change shifts the gap at the top, middle and bottom together.",
          },
          {
            q: "Why won't my French doors lock?",
            a: "On many pairs the lock catches the edge of the fixed door, not the frame. If the fixed door is loose or has dropped, the lock has no solid target. Fix the fixed door first.",
          },
        ]}
      />

      <ArticleCTA
        heading="Send us a photo of the gap from top to bottom"
        body="One photo of the closed doors from inside is usually enough for us to tell which door moved and what it will take."
        href="/doors/repair/french-door-alignment"
        label="Get a Free Estimate"
      />
    </>
  );
}

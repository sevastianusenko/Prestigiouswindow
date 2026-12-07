import Link from "next/link";
import { Lead, ArticleFigure, Opinion, Faq, ArticleCTA } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <Lead>
        A door that only sticks in July and August is usually swelling from humidity. A
        door that sticks all year has a hinge or frame problem. Work out which one you have
        before anybody takes a plane to it, because the fixes are different.
      </Lead>

      <h2>Why wood doors swell</h2>
      <p>
        Wood takes on moisture from the air and gets a little bigger. Pennsylvania summers
        are humid, so a wood door or a wood jamb can grow enough to rub. The usual way in
        for moisture is the top and bottom edge of the door. Those edges often left the
        factory, or the last paint job, with no finish on them at all.
      </p>
      <p>
        Fiberglass and steel doors don&apos;t swell this way. If one of those is sticking,
        skip ahead to the hinge checks. We compare the three in{" "}
        <Link href="/blog/entry-door-materials-steel-fiberglass-wood">
          steel vs. fiberglass vs. wood entry doors
        </Link>
        .
      </p>

      <h2>Three checks you can do in five minutes</h2>
      <ol>
        <li>
          <strong>Think back to February.</strong> If the door closed fine in winter and
          fights you now, humidity is the likely cause.
        </li>
        <li>
          <strong>Find the rub.</strong> Look along the edges for a strip where the paint is
          shiny, worn or scraped. That is exactly where the door touches the frame.
        </li>
        <li>
          <strong>Look at the gap.</strong> Close the door and look at the line between door
          and frame. It should be about even all the way around. A gap that is wide at one
          end and gone at the other means the door has dropped on its hinges.
        </li>
      </ol>

      <ArticleFigure
        src="/photos/detail-door-hinge.jpg"
        alt="A close-up of a door hinge and jamb during a hardware repair, with visible screws and exposed wood"
        caption="The top hinge carries most of the weight. Loose screws here cause more sticking doors than humidity does."
      />

      <h2>What you can do yourself</h2>
      <ul>
        <li>
          Tighten every hinge screw with a hand screwdriver. If one just spins, the hole is
          stripped and needs a real repair.
        </li>
        <li>
          Run the air conditioning or a dehumidifier for a few days and see if the door
          eases up. If it does, you&apos;ve confirmed the cause.
        </li>
        <li>
          When the door is dry and moving freely again, seal the top and bottom edges with
          primer and paint. That slows next summer&apos;s swelling.
        </li>
      </ul>

      <h2>Hold off on planing</h2>
      <p>
        Shaving the edge in August feels like the obvious fix. The door shrinks back in the
        fall, and now you have a gap you can see daylight through and a draft all winter.
        If wood has to come off, take off very little, and seal the bare edge the same day.
      </p>

      <h2>When it&apos;s time to call</h2>
      <ul>
        <li>The door rubs in winter too.</li>
        <li>It drags on the floor or the threshold.</li>
        <li>The gap is a wedge shape, or the latch no longer catches.</li>
        <li>A hinge screw spins and won&apos;t tighten.</li>
      </ul>
      <p>
        Those point to hinges or a frame that has moved. How we track that down and fix it
        is on our <Link href="/doors/repair/sticking-doors">sticking door repair</Link>{" "}
        page.
      </p>

      <Opinion>
        Most sticking doors we see are fixed with screws and shims, and no wood comes off
        the door. When we do plane one, we do it knowing what the gap will look like in
        January.
      </Opinion>

      <Faq
        items={[
          {
            q: "Will a door that swells in summer go back to normal?",
            a: "Usually, yes. Wood gives the moisture back when the air dries out in fall and winter. If it sticks worse each year, the edges are probably unsealed or water is getting into the frame.",
          },
          {
            q: "Should I sand or plane a sticking door?",
            a: "Only after you have ruled out loose hinges and only by a small amount. Remove too much in summer and the door will be loose and drafty in winter. Always prime and paint the bare wood afterward.",
          },
          {
            q: "Why does my door stick at the top corner?",
            a: "The top hinge has usually pulled loose, letting the door tip toward the latch side. Longer screws that reach the wall framing behind the jamb fix most of these.",
          },
        ]}
      />

      <ArticleCTA
        heading="We find where the door touches before we fix anything"
        body="Tell us where it rubs and whether it happens all year. A photo of the gap at the top corner helps."
        href="/doors/repair/sticking-doors"
        label="Get a Free Estimate"
      />
    </>
  );
}

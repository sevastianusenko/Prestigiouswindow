import Link from "next/link";
import { Lead, ArticleFigure, Opinion, Faq, ArticleCTA } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <Lead>
        Most door drafts come from one of four places: the bottom, the latch side, the top
        or the two bottom corners. You can find yours in about ten minutes with a
        flashlight and a dollar bill. Most of the time the fix is a cheap part, and the
        door stays.
      </Lead>

      <h2>The flashlight test</h2>
      <p>
        Wait until dark. Have someone stand outside and run a flashlight slowly around the
        edge of the closed door while you watch from inside with the lights off. Anywhere
        you see light, air is getting through. Pay attention to the bottom corners. They
        leak more often than any other spot.
      </p>

      <h2>The dollar bill test</h2>
      <p>
        Open the door, hold a bill across the seal and close the door on it. Pull. You
        should feel it drag. If it slides out with no effort, the seal isn&apos;t being
        squeezed at that spot. Repeat every foot or so up the latch side, across the top and
        down the hinge side.
      </p>

      <h2>The bottom of the door</h2>
      <p>
        If you can see daylight under the door, look at two things. First the sweep, the
        rubber or brush strip on the bottom edge of the door. It wears flat and tears.
        Second the threshold. Many metal thresholds have a row of screws along the top,
        sometimes under small caps. Turning them raises the center strip to meet the door
        again. Go a quarter turn at a time and keep it even from end to end.
      </p>

      <ArticleFigure
        src="/photos/door-glass-decorative.jpg"
        alt="A white entry door with a decorative diamond-patterned glass insert and black hardware"
        caption="A good door can still leak at the bottom corners, where the side seals meet the threshold."
      />

      <h2>The bottom corners</h2>
      <p>
        Where the side seal meets the threshold there is a small gap by design. A foam
        wedge called a corner pad is supposed to fill it. They fall off, get painted over or
        were never put in. If your flashlight test shows light only at the bottom corners,
        this is probably the whole problem.
      </p>

      <h2>When the seals look fine</h2>
      <ul>
        <li>
          <strong>The door doesn&apos;t close tight.</strong> If you can rattle the closed
          door, the latch plate is set too far out. The door never presses into the seal.
        </li>
        <li>
          <strong>The air comes from the trim.</strong> Hold your hand at the casing around
          the frame on a windy day. Air there means the gap between the door frame and the
          wall was never insulated.
        </li>
        <li>
          <strong>The door is bowed.</strong> Tight in the middle and open at the top and
          bottom of the latch side. Seals can&apos;t make up for much of that.
        </li>
      </ul>

      <h2>Repair or replace</h2>
      <p>
        Worn seals, a flat sweep and a low threshold are all repairs. So is a latch plate in
        the wrong spot. We list what we replace and how on our{" "}
        <Link href="/doors/repair/door-weatherstripping">
          door draft and weatherstripping repair
        </Link>{" "}
        page. A warped door or a rotted frame is a different conversation. If the door is
        sound and just exposed to the weather, a storm door is another way to cut the
        draft, and we weigh that up in{" "}
        <Link href="/blog/storm-doors-worth-it">are storm doors worth it</Link>.
      </p>

      <Opinion>
        Peel-and-stick foam from the hardware store is fine to get through one winter. It
        rarely lasts two. If your door frame has a slot for push-in weatherstrip, use that
        kind. It costs a little more and holds for years.
      </Opinion>

      <Faq
        items={[
          {
            q: "How do I know if my door weatherstripping is bad?",
            a: "Look for cracks, flat spots and tears, then do the dollar bill test. If the bill pulls out with no drag, or you can see light around the closed door at night, the seal is no longer doing its job.",
          },
          {
            q: "Can I adjust my door threshold myself?",
            a: "Often, yes. Many aluminum thresholds have adjustment screws along the top. Raise them a little at a time until the door sweep just touches. Too high and the door gets hard to close and the sweep wears fast.",
          },
          {
            q: "Is a drafty door a reason to replace it?",
            a: "Not by itself. New seals, a new sweep and a threshold adjustment fix most drafts. Replacement makes sense when the door is warped, the frame is rotted or the unit was never installed square.",
          },
        ]}
      />

      <ArticleCTA
        heading="Tell us where you feel the air"
        body="Bottom, latch side, top or corners. With that and a photo of the threshold we can usually say what the repair is."
        href="/doors/repair/door-weatherstripping"
        label="Get a Free Estimate"
      />
    </>
  );
}

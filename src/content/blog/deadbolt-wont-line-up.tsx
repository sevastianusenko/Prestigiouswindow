import Link from "next/link";
import { Lead, ArticleFigure, Opinion, Faq, ArticleCTA } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <Lead>
        If you have to lift the handle, lean on the door or pull it tight before the
        deadbolt will turn, the lock is almost never the broken part. The door has shifted
        in its frame and the bolt no longer meets its hole. Two quick tests will show you
        which problem you have.
      </Lead>

      <h2>Test one: turn the bolt with the door open</h2>
      <p>
        Open the door and turn the deadbolt. If it slides out and back smoothly, the lock
        works. Your problem is alignment. If it is stiff or gritty with the door open, the
        lock itself needs attention. Try a dry lock lubricant first. An old, worn lock may
        need replacing.
      </p>

      <h2>Test two: mark where the bolt lands</h2>
      <p>
        Rub chalk, a crayon or a dry-erase marker on the end of the bolt. Close the door and
        turn the lock until it stops. Open up and look at the metal plate on the frame. The
        mark shows you where the bolt is hitting.
      </p>
      <ul>
        <li>
          <strong>Mark below the hole.</strong> The door has dropped. The top hinge has
          usually pulled loose.
        </li>
        <li>
          <strong>Mark above the hole.</strong> Less common. The frame has settled or the
          bottom hinge has moved.
        </li>
        <li>
          <strong>You have to push or pull the door to lock it.</strong> The bolt is lined
          up in height but not in depth. Thick new weatherstrip, a swollen door or a plate
          set in the wrong spot will do this.
        </li>
        <li>
          <strong>The bolt goes in but stops short.</strong> The hole in the frame is too
          shallow or packed with debris.
        </li>
      </ul>

      <ArticleFigure
        src="/photos/door-black-hardware.jpg"
        alt="A door with black lever hardware, set in a stucco wall"
        caption="The hardware is rarely the cause. Where the door sits in the frame decides whether the bolt finds its hole."
      />

      <h2>A bolt that stops short is not locked</h2>
      <p>
        This one matters for security. A standard deadbolt throws about one inch. If it
        only goes in part way, many locks can be pushed back with a tool. If your key or
        thumb turn doesn&apos;t rotate all the way, treat the door as unlocked until
        it&apos;s fixed.
      </p>

      <h2>Why it changes with the seasons</h2>
      <p>
        Wood doors and frames swell in humid weather and shrink in dry weather. A lock that
        is perfect in October can bind in July. If that is your pattern, read{" "}
        <Link href="/blog/door-sticks-in-summer-humidity">
          why a door sticks in summer
        </Link>{" "}
        too, since the cause is the same.
      </p>

      <h2>Filing the plate is a small fix only</h2>
      <p>
        If the bolt misses by a hair, about an eighth of an inch or less, moving or filing
        the plate is reasonable. For anything more, fix the door, not the hole. Each bit of
        wood removed around that hole weakens the spot that has to hold if someone kicks
        the door. Our{" "}
        <Link href="/doors/repair/lock-alignment">lock and latch alignment repair</Link>{" "}
        page explains how we correct it at the hinges.
      </p>

      <Opinion>
        People often buy a new deadbolt first. It goes into the same door and the same
        frame, and it sticks the same way. Do the open-door test before you spend money on
        hardware.
      </Opinion>

      <Faq
        items={[
          {
            q: "Why do I have to lift my door to lock it?",
            a: "The door has sagged, usually at the top hinge, so the bolt sits lower than its hole. Lifting the handle raises the door back into line. Tightening or replacing the top hinge screws with longer ones often fixes it.",
          },
          {
            q: "Is it okay to make the strike hole bigger?",
            a: "For a very small miss, yes. For more than about an eighth of an inch, no. Enlarging the hole removes the wood that gives the lock its strength and leaves the real cause in place.",
          },
          {
            q: "Do I need a locksmith or a door repair?",
            a: "If the bolt is stiff with the door open, call a locksmith or replace the lock. If it works fine with the door open and binds only when closed, it is a door and frame problem.",
          },
        ]}
      />

      <ArticleCTA
        heading="We check the door before the lock"
        body="Tell us what you have to do to get it locked: lift, push or pull. That one detail usually tells us where to look."
        href="/doors/repair/lock-alignment"
        label="Get a Free Estimate"
      />
    </>
  );
}

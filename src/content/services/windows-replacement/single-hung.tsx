import Link from "next/link";
import { Faq, Opinion } from "@/components/blog/Article";

export default function Content() {
  return (
    <>
      <h2>One sash moves, one stays put</h2>

      <p>
        A single-hung window looks the same as a double-hung from the street.
        The difference is inside the frame. The bottom sash slides up and down.
        The top sash is fixed in place and never moves.
      </p>

      <p>
        That one change removes a set of balances, a second lock point and a
        second run of sliding weatherstrip. Fewer moving parts means fewer
        things to wear out, and it usually means a lower price for the same
        size and glass.
      </p>

      <p>
        It also means a slightly tighter window. A fixed top sash is sealed to
        the frame for good, so the only place air can work past a sliding seal
        is around the bottom sash. On a calm day you won&apos;t feel the
        difference. On a windy January night you might.
      </p>

      <h2>Where a single-hung makes sense</h2>

      <p>
        First floor rooms are the easy case. You can wash the outside of the
        top glass from the ground or a short step ladder, so you give up
        nothing by having it fixed.
      </p>

      <p>
        Rental houses and flips are another. When the goal is a sound, good
        looking window in every opening at the lowest fair cost, single-hungs
        get you there. The same goes for a garage, a shop, a sunroom or a
        porch enclosure with a long row of matching openings.
      </p>

      <p>
        Hallways, stair landings and rooms where the window rarely opens fit
        too. If a window gets opened five times a year, paying for a second
        moving sash is hard to justify.
      </p>

      <h2>Where we talk people out of it</h2>

      <p>
        Second floor bedrooms are the main one. With a{" "}
        <Link href="/windows/replacement/double-hung">double-hung</Link>, both
        sashes tilt into the room and you wash the outside glass standing on
        the carpet. With a single-hung, the top glass can only be reached from
        outside. That means a tall ladder or a hired window washer, every time.
      </p>

      <p>
        Airflow is the other reason. A double-hung can open at the top and the
        bottom at once. Warm air leaves high and cooler air comes in low, and
        the room clears faster. A single-hung only opens at the bottom. In a
        house without central air, that matters in July.
      </p>

      <p>
        Homes with small children are a third. Some parents like opening only
        the top sash so nothing is open at a child&apos;s height. A single-hung
        can&apos;t do that.
      </p>

      <h2>What to check on the quote</h2>

      <p>
        Ask whether the bottom sash tilts in. Many single-hungs have a tilt-in
        bottom sash, which lets you clean both sides of the lower glass from
        inside. Some budget lines don&apos;t, and the sash only lifts out with
        effort.
      </p>

      <p>
        Ask what kind of balance holds the sash up. Block and tackle and
        constant force coil balances are both common and both replaceable
        later. If a sash ever stops staying up, that is a{" "}
        <Link href="/windows/repair/sash-balance">balance repair</Link>, not a
        new window.
      </p>

      <p>
        Check the glass package against the rest of the house. The frame style
        is only half of what you are buying. Low-E coating, gas fill and spacer
        type do most of the work on a cold night, and they are the same options
        on a single-hung as on any other window in the line.
      </p>

      <p>
        Last, check egress on any bedroom. A hung window only opens half its
        height, so the clear opening is smaller than the frame suggests. We
        measure that against code before we quote a bedroom, the same way we
        do on the{" "}
        <Link href="/windows/replacement/egress">egress window page</Link>.
      </p>

      <h2>Mixing the two in one house</h2>

      <p>
        Most window lines sell a single-hung and a double-hung with the same
        frame depth, the same colors and the same grille patterns. From the
        yard nobody can tell which is which.
      </p>

      <p>
        So a common plan is double-hungs upstairs, where cleaning from inside
        matters, and single-hungs downstairs and in the garage. You get the
        convenience where you need it and keep the savings where you
        don&apos;t.
      </p>

      <p>
        We install both as inserts into a sound existing frame or as
        full-frame units when the old frame is soft or out of square. Our{" "}
        <Link href="/blog/insert-vs-full-frame-window-replacement">
          insert versus full-frame guide
        </Link>{" "}
        walks through how we decide.
      </p>

      <Opinion>
        We don&apos;t think single-hungs are a cheap window. A good one from the
        same line as its double-hung cousin has the same frame, the same glass
        and one less thing to break. What we push back on is putting them on a
        second floor to save a little per opening. You&apos;ll pay that back
        the first few times somebody has to climb a ladder to wash them.
      </Opinion>

      <Faq
        items={[
          {
            q: "Is a single-hung window less energy efficient than a double-hung?",
            a: "No, and it's often a touch tighter. The fixed top sash is sealed to the frame, so there is less sliding weatherstrip for air to slip past. With the same glass package the two test very close to each other.",
          },
          {
            q: "Can I replace a double-hung with a single-hung?",
            a: "Yes. They fit the same openings and install the same way. Before you do, think about which floor it's on and how you plan to clean the outside of the top glass.",
          },
          {
            q: "Do single-hung windows come with screens?",
            a: "Yes. Most come with a half screen that covers the bottom sash, since that is the only part that opens. That leaves the top glass clear with no screen in front of it.",
          },
          {
            q: "How much cheaper is a single-hung?",
            a: "It depends on the line and the size, so we give you both numbers on the written quote when you ask. The gap per window is modest. It adds up when you're doing a whole floor or a whole house.",
          },
        ]}
      />
    </>
  );
}

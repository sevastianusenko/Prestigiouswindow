export type BlogPost = {
  slug: string;
  title: string;
  /** Shorter <title> for search results when the headline runs past 60 characters. */
  seoTitle?: string;
  dek: string;
  description: string;
  date: string; // YYYY-MM-DD
  readMinutes: number;
  heroImage: string;
  heroAlt: string;
  keywords: string[];
  /** Narrow service pages this post supports, as `parent/slug`. Drives the
   *  links from the post to those pages and from those pages back to it. */
  services: string[];
};

export const posts: BlogPost[] = [
  {
    slug: "house-window-repair-guide",
    services: ["windows/repair/fogged-glass", "windows/repair/cracked-glass", "windows/repair/sash-balance", "windows/repair/weatherstripping"],
    title: "House Window Repair: How to Diagnose the Problem Before You Call Anyone",
    seoTitle: "House Window Repair: Diagnose the Problem Before You Call",
    dek: "Five ways a window actually fails, and how to tell which one you've got before you pick up the phone.",
    description:
      "A homeowner's guide to diagnosing window problems yourself: failed seals, bad balances, cracked glass, rot, and stuck screens, explained plainly.",
    date: "2026-09-18",
    readMinutes: 8,
    heroImage: "/photos/window-double-hung.jpg",
    heroAlt: "A newly installed double-hung window, trimmed and caulked",
    keywords: ["house window repair"],
  },
  {
    slug: "foggy-window-seal-repair",
    services: ["windows/repair/fogged-glass", "windows/repair/gas-fill"],
    title: "Foggy or Cloudy Windows: What a Failed Seal Actually Means",
    dek: "The haze between the panes isn't dirt, and it won't wipe off. Here's what's actually happening, and what it costs to fix.",
    description:
      "Why window glass fogs up between the panes, what a failed seal actually is, and whether it needs a new sash or a whole new window.",
    date: "2026-09-18",
    readMinutes: 8,
    heroImage: "/photos/window-tree-reflection.jpg",
    heroAlt:
      "A white double-hung window on a stucco home, the glass clearly reflecting the trees and sky outside",
    keywords: [
      "window seal repair",
      "residential window glass replacement",
      "double glazed window installers",
    ],
  },
  {
    slug: "window-wont-stay-up-balance-repair",
    services: ["windows/repair/sash-balance"],
    title: "Why Your Double-Hung Window Won't Stay Up",
    dek: "It isn't broken. It's unbalanced, and the fix is smaller than you'd think.",
    description:
      "The real reason a double-hung window falls shut or won't stay up on its own, and why it's usually a balance fix, not a new window.",
    date: "2026-09-18",
    readMinutes: 8,
    heroImage: "/photos/window-porch-rockers.webp",
    heroAlt: "Double-hung windows along a covered porch with rocking chairs",
    keywords: [
      "window balance repair",
      "vinyl double hung window repair",
      "double hung vinyl window repair",
    ],
  },
  {
    slug: "cracked-window-glass-repair-cost",
    services: ["windows/repair/cracked-glass", "doors/repair/door-glass", "doors/replacement/sidelights-and-transoms"],
    title: "Cracked Window Glass: What It Actually Costs to Fix, and How Fast",
    seoTitle: "Cracked Window Glass: What It Costs to Fix, and How Fast",
    dek: "A straight answer on price and timeline, plus how to tell a pane swap from a full replacement.",
    description:
      "What it actually costs to fix a cracked window, how long it takes, and how to tell whether you need a new pane or a whole new unit.",
    date: "2026-09-18",
    readMinutes: 9,
    heroImage: "/photos/door-glass-decorative.jpg",
    heroAlt:
      "A white door with a decorative diamond-patterned glass insert and black hardware",
    keywords: [
      "window glass repair",
      "house window crack repair",
      "front door glass repair",
    ],
  },
  {
    slug: "window-cost-guide",
    services: ["windows/replacement/vinyl", "windows/replacement/fiberglass", "windows/replacement/wood-clad", "windows/replacement/double-hung", "windows/replacement/single-hung", "windows/replacement/picture"],
    title: "What Windows Actually Cost: A Straight Answer for Budget-Conscious Homeowners",
    seoTitle: "What Windows Actually Cost: A Straight Answer",
    dek: "Real ranges, the variables that move them, and why nobody serious quotes a number over the phone.",
    description:
      "Real window replacement price ranges and the specific things that move them, from a company that measures before it quotes anything.",
    date: "2026-09-18",
    readMinutes: 9,
    heroImage: "/photos/house-multi-gable-blue.jpg",
    heroAlt:
      "A house exterior with multiple gabled dormers and many double-hung windows",
    keywords: ["budget windows", "affordable window installation", "cost to replace storm window glass"],
  },
  {
    slug: "single-pane-windows-repair-or-replace",
    services: ["windows/repair/storm-windows", "windows/repair/weatherstripping"],
    title: "Single-Pane Windows: Repair, Replace, or Add a Storm Window?",
    dek: "Three real options for an original sash, laid out without a sales pitch attached.",
    description:
      "Three honest options for an old single-pane window: repair it, replace it, or add a storm window. What actually decides which one is right.",
    date: "2026-09-18",
    readMinutes: 9,
    heroImage: "/photos/window-blue-shutters-gables.jpg",
    heroAlt:
      "A pale yellow colonial-style house with blue shutters and three dormer windows in the roofline",
    keywords: ["single pane window repair", "single pane window replacement"],
  },
  {
    slug: "replacing-windows-in-an-old-house",
    services: ["windows/replacement/wood-clad", "windows/repair/storm-windows", "windows/replacement/double-hung"],
    title: "Replacing (or Restoring) Windows in an Older Home",
    dek: "Before you assume the originals have to go, here's how to actually think about it.",
    description:
      "How to think through replacing versus restoring the original windows in an older home, before assuming replacement is the only option.",
    date: "2026-09-18",
    readMinutes: 9,
    heroImage: "/photos/house-knight-wood.jpg",
    heroAlt:
      "A craftsman-style bungalow with a covered front porch and a dormer window in the roof",
    keywords: [
      "replace windows old house",
      "install new window in old house",
      "restoring wood frame windows",
    ],
  },
  {
    slug: "basement-window-installation-repair",
    services: ["windows/replacement/egress", "windows/replacement/basement"],
    title: "Basement Windows: Installation, Repair, and Window Well Replacement",
    seoTitle: "Basement Windows: Installation, Repair, and Window Wells",
    dek: "Egress code, window wells, and the difference a bedroom makes.",
    description:
      "Basement window installation and repair explained, including when egress code applies and what a window well replacement actually involves.",
    date: "2026-09-18",
    readMinutes: 9,
    heroImage: "/photos/window-modern-house-2.jpg",
    heroAlt: "A house exterior with several windows of different sizes",
    keywords: [
      "basement window installation",
      "basement window repair",
      "basement window well replacement",
      "replacement basement window glass",
    ],
  },
  {
    slug: "window-screens-casings-small-jobs",
    services: ["windows/repair/screens", "windows/repair/rollers-and-tracks", "windows/replacement/sliding"],
    title: "Window Screens, Casings, and the Small Jobs Bigger Companies Skip",
    seoTitle: "Window Screens, Casings, and Other Small Window Jobs",
    dek: "Not every window problem needs a whole new window. Some of them just need someone willing to show up.",
    description:
      "Window screen repair, casing installation, and other small window jobs that many replacement-only companies won't take on.",
    date: "2026-09-18",
    readMinutes: 8,
    heroImage: "/photos/window-porch-pgt.jpg",
    heroAlt:
      "A newly installed window with the manufacturer's spec sticker still on the glass",
    keywords: [
      "who installs window screens",
      "window casing installation",
      "aluminum window installation",
    ],
  },
  {
    slug: "patio-sliding-door-repair",
    services: ["doors/repair/sliding-door-rollers", "doors/replacement/patio-doors", "doors/replacement/vinyl-sliding-doors"],
    title: "Sliding Patio Door Won't Slide? Common Fixes Before You Replace It",
    seoTitle: "Sliding Patio Door Won't Slide? Fixes Before You Replace",
    dek: "Rollers, tracks, and alignment: the usual suspects before you assume the whole door is done.",
    description:
      "The most common reasons a sliding patio door sticks or comes off track, and which ones are a repair instead of a full replacement.",
    date: "2026-09-18",
    readMinutes: 8,
    heroImage: "/photos/door-slider-white-patio.jpg",
    heroAlt: "A white multi-panel sliding patio door opening onto a brick patio",
    keywords: ["patio sliding door repair"],
  },
  {
    slug: "gas-filled-window-panes-explained",
    services: ["windows/repair/gas-fill", "windows/repair/fogged-glass", "windows/replacement/picture"],
    title: "Gas-Filled Window Panes: What \"Gas Window Repair\" Actually Means",
    seoTitle: "Gas-Filled Window Panes: What Gas Window Repair Means",
    dek: "Argon, krypton, and the quiet reason a modern window outperforms an old one.",
    description:
      "What the gas fill between window panes actually does, what happens when it leaks, and whether \"gas window repair\" is even a real repair.",
    date: "2026-09-18",
    readMinutes: 7,
    heroImage: "/photos/window-tree-reflection.jpg",
    heroAlt:
      "A white double-hung window on a stucco home, the glass clearly reflecting the trees and sky outside",
    keywords: ["gas window repair"],
  },
  {
    slug: "attic-window-replacement",
    services: ["windows/replacement/casement", "windows/replacement/double-hung", "windows/replacement/custom-shapes"],
    title: "Attic Windows: When Replacement Actually Makes Sense",
    dek: "Ventilation, heat, and the header question that doesn't come up in any other room.",
    description:
      "When it's worth replacing an attic window, what changes structurally versus other rooms, and how attic windows affect heat and ventilation.",
    date: "2026-09-18",
    readMinutes: 7,
    heroImage: "/photos/window-blue-shutters-gables.jpg",
    heroAlt:
      "A pale yellow colonial-style house with blue shutters and three dormer windows in the roofline",
    keywords: ["attic window replacement"],
  },
  {
    slug: "choosing-a-window-door-contractor",
    services: ["doors/replacement/garage-entry-doors"],
    title: "How to Choose a Window and Door Contractor in Lancaster County",
    seoTitle: "How to Choose a Window Contractor in Lancaster County",
    dek: "Registration, reviews, who actually does the install, and the pressure tactics worth walking away from.",
    description:
      "A checklist for choosing a window or door contractor in Lancaster County, PA: HIC registration, reviews, written quotes, deposits, lead-safe work.",
    date: "2026-10-13",
    readMinutes: 8,
    heroImage: "/photos/window-arched-shutters.jpg",
    heroAlt: "Large black-framed sliding glass doors set in a house under construction",
    keywords: [
      "window contractor lancaster pa",
      "how to choose a window installer",
      "window replacement company near me",
    ],
  },
  {
    slug: "window-condensation-ice-inside-winter",
    services: ["windows/repair/fogged-glass", "windows/repair/weatherstripping", "windows/repair/storm-windows", "windows/replacement/garden"],
    title: "Condensation and Ice on the Inside of Windows: What It Means",
    dek: "Where the water sits tells you whether it's the house, the window, or both.",
    description:
      "Why windows sweat or ice up on the inside in winter, how to tell humidity from a failed seal, and what to try before replacing anything.",
    date: "2026-10-13",
    readMinutes: 7,
    heroImage: "/photos/window-green-shutters.jpg",
    heroAlt: "A stucco Tudor-style house with green shutters and steep gables",
    keywords: [
      "condensation on inside of windows",
      "ice on inside of windows",
      "window condensation winter",
    ],
  },
  {
    slug: "replacing-windows-in-winter",
    services: ["doors/replacement/entry-doors", "doors/replacement/patio-doors", "windows/replacement/vinyl"],
    title: "Can You Replace Windows in Winter? Yes, and Here's How It Works",
    seoTitle: "Can You Replace Windows in Winter? Yes. Here's How",
    dek: "One opening at a time, cold-rated sealants, and why the off-season can be the easier time to do it.",
    description:
      "How window and door replacement works in cold weather, what changes in winter, and why it can be a better time to schedule than spring.",
    date: "2026-10-13",
    readMinutes: 7,
    heroImage: "/photos/window-green-shutters.jpg",
    heroAlt: "A stucco Tudor-style house with green shutters and steep gables",
    keywords: [
      "replacing windows in winter",
      "can windows be installed in cold weather",
      "winter window installation",
    ],
  },
  {
    slug: "entry-door-materials-steel-fiberglass-wood",
    services: ["doors/replacement/fiberglass-doors", "doors/replacement/steel-doors", "doors/replacement/wood-doors", "doors/replacement/entry-doors", "doors/repair/jamb-rot", "doors/replacement/side-and-back-doors", "doors/replacement/double-entry-doors"],
    title: "Steel vs. Fiberglass vs. Wood Entry Doors: Which Holds Up Best?",
    seoTitle: "Steel vs. Fiberglass vs. Wood Entry Doors: Which Lasts?",
    dek: "How the three compare after a few Pennsylvania winters, and why the frame matters as much as the slab.",
    description:
      "An honest comparison of steel, fiberglass and wood front doors: cost, maintenance, insulation, weather exposure, and which to choose for your entry.",
    date: "2026-10-13",
    readMinutes: 8,
    heroImage: "/photos/door-black-hardware.jpg",
    heroAlt: "A white entry door with a full-length glass panel",
    keywords: [
      "steel vs fiberglass entry door",
      "best front door material",
      "fiberglass vs wood door",
    ],
  },
  {
    slug: "storm-doors-worth-it",
    services: ["doors/replacement/storm-doors", "doors/repair/storm-door-hardware"],
    title: "Are Storm Doors Worth It? When They Help and When They Hurt",
    dek: "Great on an exposed wood door, risky on a full-sun entry. Here's how to tell which one you have.",
    description:
      "What a storm door actually does, the heat problem on sunny entries, the main styles, and when repairing the one you have makes more sense.",
    date: "2026-10-13",
    readMinutes: 7,
    heroImage: "/photos/door-porch-white.jpg",
    heroAlt: "A white front door on a covered porch",
    keywords: ["are storm doors worth it", "storm door installation", "storm door heat damage"],
  },
  {
    slug: "insert-vs-full-frame-window-replacement",
    services: ["windows/replacement/double-hung", "windows/replacement/casement", "windows/replacement/bay-and-bow", "windows/replacement/awning", "windows/replacement/single-hung"],
    title: "Insert vs. Full-Frame Window Replacement: Which Does Your House Need?",
    seoTitle: "Insert vs. Full-Frame Window Replacement: Which One?",
    dek: "Why two quotes for the same windows can be so far apart, and how to tell which method fits each opening.",
    description:
      "The difference between insert (pocket) and full-frame window replacement, the pros and cons of each, and when an old frame can't be trusted.",
    date: "2026-10-13",
    readMinutes: 8,
    heroImage: "/photos/process-rough-opening.jpg",
    heroAlt: "A large rough opening in a block wall before the new unit is installed",
    keywords: [
      "insert vs full frame window replacement",
      "pocket window replacement",
      "full frame window replacement",
    ],
  },
  {
    slug: "do-new-windows-increase-home-value",
    services: ["windows/replacement/vinyl", "windows/replacement/fiberglass", "doors/replacement/entry-doors"],
    title: "Do New Windows Increase Home Value? A Straight Answer",
    dek: "What comes back at resale, what doesn't, and what to fix if you're listing soon.",
    description:
      "How much new windows and doors add to resale value, what to repair before selling, and which upgrades buyers actually notice.",
    date: "2026-10-13",
    readMinutes: 7,
    heroImage: "/photos/house-multi-gable-blue.jpg",
    heroAlt: "A multi-gabled house with blue siding and many windows",
    keywords: [
      "do new windows increase home value",
      "replace windows before selling",
      "window replacement resale value",
    ],
  },
  {
    slug: "aluminum-vs-vinyl-windows",
    services: ["windows/replacement/aluminum", "windows/replacement/vinyl"],
    title: "Aluminum vs. Vinyl Windows: Which Fits a Pennsylvania Home?",
    dek: "Vinyl for most heated rooms. Aluminum for big glass, thin frames and spaces you don't heat.",
    description:
      "Aluminum vs. vinyl window frames compared for Pennsylvania winters: heat loss, condensation, thermal breaks, and the openings where each one fits.",
    date: "2026-12-07",
    readMinutes: 5,
    heroImage: "/photos/window-modern-house-2.jpg",
    heroAlt: "A house exterior with several windows of different sizes",
    keywords: ["aluminum vs vinyl windows", "are aluminum windows good in cold climates", "thermally broken aluminum windows"],
  },
  {
    slug: "french-doors-vs-sliding-patio-doors",
    services: ["doors/replacement/french-doors", "doors/replacement/patio-doors"],
    title: "French Doors vs. Sliding Patio Doors: How to Choose",
    dek: "Swing space and how wide you need the opening decide most of it.",
    description:
      "French doors vs. sliding patio doors: floor space, clear opening width, drafts, locks and upkeep, plus the hinged patio door that sits between them.",
    date: "2026-12-07",
    readMinutes: 5,
    heroImage: "/photos/door-slider-pair-covered-patio.jpg",
    heroAlt: "Two newly installed white sliding patio doors side by side under a covered patio, factory stickers still on the glass",
    keywords: ["french doors vs sliding doors", "patio door options", "replace sliding door with french doors"],
  },
  {
    slug: "door-sticks-in-summer-humidity",
    services: ["doors/repair/sticking-doors"],
    title: "Why Your Door Sticks in Summer and What to Check First",
    dek: "Humidity or hinges. Three checks tell you which, and why planing in August backfires.",
    description:
      "Why doors stick in humid weather, three quick checks to tell swelling from a hinge problem, what to do yourself, and why planing in summer backfires.",
    date: "2026-12-07",
    readMinutes: 5,
    heroImage: "/photos/detail-door-hinge.jpg",
    heroAlt: "A close-up of a door hinge and jamb during a hardware repair, with visible screws and exposed wood",
    keywords: ["door sticks in summer", "door swelling humidity", "door rubbing at top corner"],
  },
  {
    slug: "deadbolt-wont-line-up",
    services: ["doors/repair/lock-alignment"],
    title: "Deadbolt Won't Line Up? Check the Door Before the Lock",
    dek: "Two quick tests show if it's the lock or the door. It is usually the door.",
    description:
      "If you have to lift or push the door to lock it, the door has shifted. Two tests to find where the deadbolt misses, and when not to file the plate.",
    date: "2026-12-07",
    readMinutes: 5,
    heroImage: "/photos/door-black-hardware.jpg",
    heroAlt: "A door with black lever hardware, set in a stucco wall",
    keywords: ["deadbolt won't line up", "have to lift door to lock", "deadbolt hard to turn"],
  },
  {
    slug: "french-doors-gap-in-the-middle",
    services: ["doors/repair/french-door-alignment", "doors/replacement/double-entry-doors"],
    title: "French Doors Not Closing Evenly? Read the Gap in the Middle",
    dek: "The shape of the gap tells you which door moved. Check the bolts first.",
    description:
      "French doors with an uneven gap or a lock that won't catch: check the fixed door's bolts, read the gap top to bottom, and know what is safe to adjust.",
    date: "2026-12-07",
    readMinutes: 5,
    heroImage: "/photos/door-glass-sidelights.webp",
    heroAlt: "A traditional entry door with decorative glass and matching sidelights",
    keywords: ["french doors gap in middle", "french doors not closing properly", "french doors won't lock"],
  },
  {
    slug: "find-draft-around-front-door",
    services: ["doors/repair/door-weatherstripping", "doors/replacement/side-and-back-doors"],
    title: "How to Find a Draft Around Your Front Door in Ten Minutes",
    dek: "A flashlight and a dollar bill find most leaks. Most fixes are cheap parts.",
    description:
      "Find a door draft with a flashlight and a dollar bill. The four places doors leak, how to adjust a threshold, and when it is a repair or a new door.",
    date: "2026-12-07",
    readMinutes: 5,
    heroImage: "/photos/door-glass-decorative.jpg",
    heroAlt: "A white entry door with a decorative diamond-patterned glass insert and black hardware",
    keywords: ["door draft", "drafty front door fix", "adjust door threshold"],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAdjacentPosts(slug: string): {
  prev?: BlogPost;
  next?: BlogPost;
} {
  const idx = posts.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? posts[idx - 1] : undefined,
    next: idx < posts.length - 1 ? posts[idx + 1] : undefined,
  };
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** Posts that support a narrow service page. Topped up with posts about the
 *  same service group so every page gets at least a couple of guides. */
export function getPostsForService(parent: string, slug: string, limit = 4): BlogPost[] {
  const path = `${parent}/${slug}`;
  const direct = posts.filter((p) => p.services.includes(path));
  const sameGroup = posts.filter(
    (p) => !direct.includes(p) && p.services.some((s) => s.startsWith(`${parent}/`)),
  );
  const sameTrade = posts.filter(
    (p) =>
      !direct.includes(p) &&
      !sameGroup.includes(p) &&
      p.services.some((s) => s.startsWith(parent.split("/")[0])),
  );
  return [...direct, ...sameGroup, ...sameTrade].slice(0, limit);
}

/** Posts to show under a post: ones that share a service first, then the
 *  next posts in order, so links spread across the whole blog instead of
 *  piling onto the first three. */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) return posts.slice(0, limit);
  const current = posts[index];
  const shared = posts.filter(
    (p) => p.slug !== slug && p.services.some((s) => current.services.includes(s)),
  );
  const following = posts
    .map((_, i) => posts[(index + 1 + i) % posts.length])
    .filter((p) => p.slug !== slug && !shared.includes(p));
  return [...shared, ...following].slice(0, limit);
}

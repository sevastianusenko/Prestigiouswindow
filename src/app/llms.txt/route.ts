import { posts } from "@/lib/blog";
import { counties } from "@/lib/counties";
import { PARENT_LABEL, serviceCategories, type ServiceParent } from "@/lib/services";
import { site } from "@/lib/site";
import { towns } from "@/lib/towns";

export const dynamic = "force-static";

// Plain-text map of the site for AI assistants, built from the same data
// files as the pages so it cannot drift from them.
export function GET() {
  const { street, city, region, zip } = site.address;
  const parents = Object.keys(PARENT_LABEL) as ServiceParent[];
  const today = new Date().toISOString().slice(0, 10);
  const live = posts.filter((p) => p.date <= today);

  const lines = [
    `# ${site.name}`,
    "",
    `> Window and door replacement and repair for homes in ${site.serviceCounty} and neighboring counties. Based in ${site.baseTown}. Every job is measured on site before it is quoted.`,
    "",
    "## Business facts",
    "",
    `- Name: ${site.name}`,
    `- Address: ${street}, ${city}, ${region} ${zip}`,
    `- Phone: ${site.phoneDisplay}`,
    `- Email: ${site.email}`,
    `- Hours: ${site.hoursDisplay}, closed Sunday`,
    `- License: ${site.license} (Pennsylvania Home Improvement Contractor registration)`,
    `- Google Business Profile: ${site.social.google}`,
    `- Estimates: free, done in person`,
    "",
    "## Main pages",
    "",
    ...parents.map((p) => `- [${PARENT_LABEL[p]}](${site.url}/${p})`),
    `- [Repair or replace?](${site.url}/repair-or-replace): how to tell which one a window or door needs`,
    `- [Windows and doors on older homes](${site.url}/old-homes)`,
    `- [Service area](${site.url}/service-area)`,
    `- [About](${site.url}/about)`,
    `- [Contact and free estimate](${site.url}/contact)`,
    "",
    ...parents.flatMap((p) => [
      `## ${PARENT_LABEL[p]}`,
      "",
      ...serviceCategories
        .filter((c) => c.parent === p)
        .map((c) => `- [${c.h1}](${site.url}/${c.parent}/${c.slug}): ${c.cardDetail}`),
      "",
    ]),
    "## Counties served",
    "",
    ...counties.map((c) => `- [${c.name}, PA](${site.url}/service-area/county/${c.slug})`),
    "",
    "## Towns served",
    "",
    ...towns.map((t) => `- [${t.name}, PA](${site.url}/service-area/${t.slug}): ${t.county}, about ${t.minutesFromBase} minutes from the shop`),
    "",
    "## Guides",
    "",
    ...live.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

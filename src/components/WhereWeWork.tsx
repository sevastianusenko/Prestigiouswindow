import Link from "next/link";
import { Eyebrow, SectionHeading } from "@/components/ui/Type";
import { counties } from "@/lib/counties";
import { site } from "@/lib/site";
import { getTownsByCounty, towns } from "@/lib/towns";

// Every service page links every town page from here. The list is built from
// the town data, so a new town shows up on all service pages by itself.
export function WhereWeWork({ service }: { service: string }) {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
      <Eyebrow>Where we work</Eyebrow>
      <SectionHeading as="h2" className="text-xl sm:text-2xl max-w-2xl">
        {service} in {towns.length} towns around {site.baseTown}
      </SectionHeading>
      <p className="mt-4 text-ink/70 max-w-2xl">
        Each town page gives the drive time from our shop and notes on the
        houses we see there. Not on the list? Check the{" "}
        <Link href="/service-area" className="text-gold underline underline-offset-4">
          full service area
        </Link>{" "}
        or call {site.phoneDisplay}.
      </p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
        {counties.map((county) => (
          <div key={county.slug}>
            <Link
              href={`/service-area/county/${county.slug}`}
              className="font-display text-base font-semibold hover:text-gold transition-colors"
            >
              {county.name}
            </Link>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
              {getTownsByCounty(county.slug).map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/service-area/${t.slug}`}
                    className="text-ink/75 underline decoration-line underline-offset-4 hover:text-gold"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

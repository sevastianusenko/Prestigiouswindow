import Link from "next/link";
import { Logo } from "./Logo";
import { SocialIcons } from "./SocialIcons";
import { coreTowns } from "@/lib/towns";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-white mt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1fr_0.9fr_0.8fr_1.3fr] lg:gap-8 xl:gap-12">
        <div>
          <Logo className="h-14" />
          <p className="mt-4 text-base text-white/80 max-w-xs">
            Windows &amp; doors, replaced and repaired, in {site.serviceCounty}. Licensed,
            insured, and based in {site.baseTown}.
          </p>
        </div>

        <div>
          <h3 className="font-sans text-[13px] tracking-[0.18em] uppercase text-gold mb-4">
            Services
          </h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link href="/windows/replacement" className="hover:text-gold">Window Replacement</Link></li>
            <li><Link href="/windows/repair" className="hover:text-gold">Window Repair</Link></li>
            <li><Link href="/doors/replacement" className="hover:text-gold">Door Replacement</Link></li>
            <li><Link href="/doors/repair" className="hover:text-gold">Door Repair</Link></li>
            <li><Link href="/old-homes" className="hover:text-gold">Windows for Older Homes</Link></li>
            <li><Link href="/blog" className="hover:text-gold">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-[13px] tracking-[0.18em] uppercase text-gold mb-4">
            Service Area
          </h3>
          <ul className="space-y-2 text-sm text-white/80">
            {coreTowns.map((t) => (
              <li key={t.slug}>
                <Link href={`/service-area/${t.slug}`} className="hover:text-gold">
                  {t.name}, PA
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-[13px] tracking-[0.18em] uppercase text-gold mb-4">
            Contact
          </h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href={site.phoneHref} className="hover:text-gold font-sans">{site.phoneDisplay}</a></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a></li>
            <li>
              <a
                href={site.social.google}
                target="_blank"
                rel="noopener"
                className="text-white/80 hover:text-gold"
                title="Open in Google Maps"
              >
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.zip}
              </a>
            </li>
            <li className="text-white/80">{site.hoursDisplay}</li>
            <li className="text-white/80">
              <a href={site.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-gold">
                {site.license}
              </a>
            </li>
          </ul>
          <div className="mt-5">
            <SocialIcons />
          </div>
          <Link
            href="/contact"
            className="inline-block mt-5 rounded-full border-2 border-white bg-white px-6 py-2.5 text-base font-semibold text-ink hover:border-gold-bright hover:bg-gold-bright transition-colors"
          >
            Get a Free Estimate
          </Link>
        </div>
      </div>

      <div className="border-t border-white/15 max-lg:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-white/75">
          <p>© {new Date().getFullYear()} {site.name}. {site.license}.</p>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-gold">Privacy</Link>
            <Link href="/terms" className="hover:text-gold">Terms</Link>
            <Link href="/sitemap" className="hover:text-gold">Sitemap</Link>
          </nav>
          <p>
            Site by{" "}
            <a
              href="https://seva-web-studio.com"
              target="_blank"
              rel="noopener"
              className="hover:text-gold"
            >
              Seva Web Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

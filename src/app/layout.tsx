import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CallBar } from "@/components/CallBar";
import { RevealObserver } from "@/components/RevealObserver";
import { Analytics } from "@/components/Analytics";
import { site } from "@/lib/site";
import { counties } from "@/lib/counties";

// Fonts are files in the repo (variable woff2, latin). Fetching them from
// Google at build time failed on and off, and local files keep the privacy
// page's promise that no visit touches an outside font service.
const jost = localFont({
  src: "../fonts/jost-latin-wght-normal.woff2",
  variable: "--font-jost",
  weight: "500 700",
  display: "swap",
});

const openSans = localFont({
  src: "../fonts/open-sans-latin-wght-normal.woff2",
  variable: "--font-open-sans",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Short brand suffix keeps most titles under ~60 characters so Google
  // shows them whole; deep pages (blog, categories) opt out of it entirely.
  title: {
    default: `Window & Door Replacement in Lancaster County | ${site.shortName}`,
    template: `%s | ${site.shortName}`,
  },
  description:
    "Precision window and door replacement and repair in Lancaster County, PA. Licensed and insured, based in East Earl.",
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
};

// Sitewide business entity — tells Google who runs the site, where, and what
// area it serves. Page-level schema (FAQ, Article) sits alongside this.
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  telephone: site.phoneHref.replace("tel:", ""),
  email: site.email,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "18:00",
  },
  logo: `${site.url}/logo-real.png`,
  image: `${site.url}/og.jpg`,
  description:
    "Window and door replacement and repair for homes in Lancaster County, PA and neighboring counties.",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  hasMap: site.social.google,
  areaServed: counties.map((c) => ({
    "@type": "AdministrativeArea",
    name: `${c.name}, PA`,
  })),
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Pennsylvania Home Improvement Contractor Registration",
    identifier: site.license.replace("PA HIC #", ""),
  },
  sameAs: [...Object.values(site.social), ...Object.values(site.listings)],
  knowsAbout: [
    "Window replacement",
    "Window repair",
    "Door replacement",
    "Door repair",
    "Patio door repair",
    "Egress windows",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${openSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-paper text-ink font-sans">
        <Script id="js-anim" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js-anim')"}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CallBar />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}

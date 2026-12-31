import type { Metadata } from "next";
import { preload } from "react-dom";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { DevotionalsBand } from "@/components/DevotionalsBand";
import { HolidayNotice } from "@/components/HolidayNotice";
import { fasting, inRange } from "@/data/holidays";
import { austinToday } from "@/components/today";
import { eventsPageOn } from "@/data/pages";
import { Footer } from "@/components/Footer";
import { site } from "@/data/site";
import { metaFor } from "@/data/meta";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  ...metaFor("home"),
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Church",
  "@id": `${site.origin}/#church`,
  name: site.name,
  url: site.origin,
  email: site.email,
  slogan: "Come as you are",
  logo: `${site.origin}/icon.png`,
  image: `${site.origin}/opengraph-image.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", ...site.geo },
  hasMap: site.mapsUrl,
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "https://schema.org/Sunday", ...site.serviceHours },
  ],
  sameAs: [site.instagram.url, site.youtube.url],
};

/* Every page rebuilds hourly (2026-12-11) so the date-driven pieces (the holiday notice under the nav,
   the holiday board on / and /visit) switch on and off by the Austin date without a deploy. */
export const revalidate = 3600;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Both faces are self-hosted and small (41KB together). Preloading them means they are
  // usually in hand before first paint, so large type never reflows from a fallback font
  // (that reflow cost /about 0.19 CLS once the mission seal sat above the fold).
  preload("/fonts/jost-var-latin.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/spectral-italic-500-latin.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <a className="skip" href="#main">Skip to content</a>
        <Nav showEvents={eventsPageOn(austinToday())} />
        <HolidayNotice />
        {inRange(austinToday(), fasting.bandFrom, fasting.to) && <DevotionalsBand />}
        <main id="main">{children}</main>
        <Footer />
        {/* Vercel Web Analytics (2026-09-29): cookieless page views, so no consent banner */}
        <Analytics />
      </body>
    </html>
  );
}

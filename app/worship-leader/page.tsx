import { redirect } from "next/navigation";
import { metaFor } from "@/data/meta";
import { worshipLeadOn } from "@/data/pages";
import { worshipLead as r } from "@/data/roles";
import { site } from "@/data/site";
import { austinToday } from "@/components/today";
import { ChordChart } from "@/components/ChordChart";

export const metadata = metaFor("worship-leader");

/** The listing as JobPosting schema, so search can show it. No salary: John discusses pay at interview. */
const schema = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "Worship Leader",
  description: [r.intro, ...r.doing, ...r.being].join(" "),
  datePosted: "2026-12-17",
  employmentType: "PART_TIME",
  hiringOrganization: { "@type": "Organization", name: site.name, sameAs: site.origin },
  jobLocation: {
    "@type": "Place",
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, postalCode: site.address.postalCode, addressCountry: "US" },
  },
};

export default function WorshipLead() {
  if (!worshipLeadOn(austinToday())) redirect("/about");   // filled or closed: see data/pages.ts
  return (
    <section className="sec page-role">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ChordChart />
    </section>
  );
}

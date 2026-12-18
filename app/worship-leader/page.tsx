import Link from "next/link";
import { redirect } from "next/navigation";
import { metaFor } from "@/data/meta";
import { worshipLeadOn } from "@/data/pages";
import { worshipLead as r } from "@/data/roles";
import { site } from "@/data/site";
import { austinToday } from "@/components/today";
import { ConceptSwitch, ChordChart, Poster, HelpWanted } from "@/components/RoleConcepts";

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

export default async function WorshipLead({ searchParams }: { searchParams: Promise<{ v?: string | string[] }> }) {
  if (!worshipLeadOn(austinToday())) redirect("/about");   // filled or closed: see data/pages.ts
  /* PREVIEW ONLY: ?v=a|b|c shows a design concept (components/RoleConcepts.tsx). Remove once one is picked. */
  const raw = (await searchParams).v;
  const v = typeof raw === "string" && ["a", "b", "c"].includes(raw) ? raw : "";
  if (v) {
    const Concept = { a: ChordChart, b: Poster, c: HelpWanted }[v]!;
    return (
      <section className={`sec page-role rc-${v}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <ConceptSwitch v={v} />
        <Concept />
      </section>
    );
  }
  return (
    <section className="sec page-role">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ConceptSwitch v="" />
      <div className="wrap split s-even">
        {/* Left: what it is, the terms, and how to say yes. */}
        <div className="col">
          <span className="lbl">WE&rsquo;RE HIRING</span>
          <h1 className="h1" style={{ fontSize: "clamp(40px,5.6vw,62px)" }}>{r.title}</h1>
          <span className="lbl role-kind">{r.kind.toUpperCase()}</span>
          <p className="bl">{r.intro}</p>
          <dl className="role-facts">
            {r.facts.map((f) => (
              <div key={f.k} className="role-fact">
                <dt className="lbl">{f.k.toUpperCase()}</dt>
                <dd className="bd">{Array.isArray(f.v) ? f.v.map((line) => <span key={line} className="role-line">{line}</span>) : f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="role-apply">
            <p className="bl">{r.close}</p>
            <a href={r.applyHref} className="btn btn-v">Email us about the role</a>
            <p className="sm">Or write to <a href={r.applyHref}>{site.email}</a>.</p>
          </div>
        </div>

        {/* Right: the two lists, set like the values on /about, one line per row. */}
        <div className="col">
          <section className="role-list" aria-labelledby="role-doing">
            <h2 className="h3" id="role-doing">What you&rsquo;ll do</h2>
            <ul>{r.doing.map((t) => <li key={t} className="bd">{t}</li>)}</ul>
          </section>
          <section className="role-list" aria-labelledby="role-being">
            <h2 className="h3" id="role-being">Who you are</h2>
            <ul>{r.being.map((t) => <li key={t} className="bd">{t}</li>)}</ul>
          </section>
          <p className="sm">
            Want to know who you&rsquo;d be serving with? <Link href="/about">Meet our team</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

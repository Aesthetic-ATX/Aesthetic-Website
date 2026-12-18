/**
 * The worship leader listing as a band's chord chart (concept A of three, picked by the user 2026-12-17):
 * a header row like a chart's key and tempo, then each part of the role behind a section marker
 * (IN, V1, V2, BR, TAG) in the gutter. Copy lives in data/roles.ts.
 */
import { worshipLead as r } from "@/data/roles";

const lines = (v: string | string[]) => (Array.isArray(v) ? v.join(" ") : v);
const fact = (k: string) => lines(r.facts.find((f) => f.k === k)!.v);

export function ChordChart() {
  const head = [
    ["ROLE", "Paid · Part-time"],
    ["TEMPO", "6 to 10 hours a week"],
    ["CALL TIME", "Sundays, 9am to 1pm"],
    ["RUN", "3 months, then check in"],
  ];
  const sections: { tag: string; name: string; body: React.ReactNode }[] = [
    { tag: "IN", name: "Intro", body: <p className="bl">{r.intro}</p> },
    {
      tag: "V1", name: "What you\u2019ll do",
      body: <ol className="cc-list">{r.doing.map((t) => <li key={t}>{t}</li>)}</ol>,
    },
    {
      tag: "V2", name: "Who you are",
      body: <ol className="cc-list">{r.being.map((t) => <li key={t}>{t}</li>)}</ol>,
    },
    { tag: "BR", name: "The season", body: <p className="bd">{fact("Season")}. {fact("Pay")}.</p> },
    {
      tag: "TAG", name: "Say yes",
      body: (
        <div className="cc-tag">
          <p className="bl">{r.close}</p>
          <a href={r.applyHref} className="btn btn-v">Email us about the role</a>
        </div>
      ),
    },
  ];
  return (
    <div className="wrap">
      <article className="cc">
        <header className="cc-top">
          <span className="sp cc-wm">Aesthetic</span>
          <span className="lbl">WE&rsquo;RE HIRING &middot; CHART 01</span>
        </header>
        <h1 className="cc-h">Worship Leader</h1>
        <dl className="cc-head">
          {head.map(([k, v]) => (
            <div key={k}><dt className="lbl">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        {sections.map((s) => (
          <section key={s.tag} className="cc-sec" aria-labelledby={`cc-${s.tag}`}>
            <div className="cc-mark" aria-hidden="true">{s.tag}</div>
            <div className="cc-body">
              <h2 className="lbl" id={`cc-${s.tag}`}>{s.name.toUpperCase()}</h2>
              {s.body}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}

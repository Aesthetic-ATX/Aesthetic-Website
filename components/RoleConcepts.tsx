/**
 * Three design concepts for /worship-leader, compared with ?v=a|b|c (user, 2026-12-17).
 * PREVIEW ONLY: once one is picked, the others and the switcher are deleted.
 *   A  Chord chart: the role laid out like a band's chart, section markers in the gutter.
 *   B  Poster: the Instagram post (2026-11-19) as the page's banner, the terms as three big numbers.
 *   C  Help wanted: a flyer taped to the wall, check boxes, and pull tabs that open the email.
 */
import Link from "next/link";
import { worshipLead as r } from "@/data/roles";
import { site } from "@/data/site";

const lines = (v: string | string[]) => (Array.isArray(v) ? v.join(" ") : v);
const fact = (k: string) => lines(r.facts.find((f) => f.k === k)!.v);

export function ConceptSwitch({ v }: { v: string }) {
  const opts = [["", "Current"], ["a", "A · Chord chart"], ["b", "B · Poster"], ["c", "C · Help wanted"]];
  return (
    <nav className="rc-switch" aria-label="Design concepts (preview only)">
      <span className="lbl">CONCEPTS</span>
      {opts.map(([k, label]) => (
        <Link key={k} href={k ? `/worship-leader?v=${k}` : "/worship-leader"} aria-current={v === k ? "page" : undefined}>{label}</Link>
      ))}
    </nav>
  );
}

/* A ---------------------------------------------------------------------------------------- */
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

/* B ---------------------------------------------------------------------------------------- */
export function Poster() {
  const big = [
    ["6\u201310", "hours a week"],
    ["9am", "to 1pm on Sundays"],
    ["3", "month first season"],
  ];
  return (
    <>
      <div className="wrap">
        <div className="pb-band">
          <span className="sp pb-wm">Aesthetic</span>
          <span className="lbl pb-lbl">WE&rsquo;RE HIRING</span>
          <h1 className="pb-h">Worship<br />Leader</h1>
          <span className="pb-bar" aria-hidden="true" />
          <p className="pb-terms">Paid &middot; Part-time</p>
        </div>
        <div className="pb-nums">
          {big.map(([n, l]) => (
            <p key={l} className="pb-num"><b>{n}</b><span className="lbl">{l.toUpperCase()}</span></p>
          ))}
        </div>
        <div className="split s-even pb-body">
          <div className="col">
            <p className="bl">{r.intro}</p>
            <p className="bd">{fact("Season")}. {fact("Pay")}.</p>
          </div>
          <div className="col">
            <section className="role-list"><h2 className="h3">What you&rsquo;ll do</h2><ul>{r.doing.map((t) => <li key={t} className="bd">{t}</li>)}</ul></section>
            <section className="role-list"><h2 className="h3">Who you are</h2><ul>{r.being.map((t) => <li key={t} className="bd">{t}</li>)}</ul></section>
          </div>
        </div>
        <div className="pb-ask">
          <p className="h3">{r.close}</p>
          <a href={r.applyHref} className="btn btn-v">Email us about the role</a>
        </div>
      </div>
    </>
  );
}

/* C ---------------------------------------------------------------------------------------- */
export function HelpWanted() {
  return (
    <div className="wrap">
      <div className="hw">
        <div className="hw-paper">
          <div className="hw-ink" aria-hidden="true" />
          <article className="hw-sheet">
            <span className="tape" aria-hidden="true" />
            <p className="lbl hw-kicker">AESTHETIC CHURCH &middot; EAST AUSTIN</p>
            <h1 className="hw-h">Worship leader wanted</h1>
            <p className="hw-sub">Paid &middot; Part-time &middot; 6 to 10 hours a week, Sundays 9am to 1pm</p>
            <p className="bd hw-intro">{r.intro}</p>
            <div className="hw-cols">
              <section aria-labelledby="hw-do">
                <h2 className="lbl" id="hw-do">WHAT YOU&rsquo;LL DO</h2>
                <ul className="hw-boxes">{r.doing.map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
              <section aria-labelledby="hw-are">
                <h2 className="lbl" id="hw-are">WHO YOU ARE</h2>
                <ul className="hw-boxes">{r.being.map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
            </div>
            <p className="sm hw-fine">{fact("Season")}. {fact("Pay")}. {r.close}</p>
            {/* pull tabs: each one is the email, like the strips on a corkboard flyer */}
            <ul className="hw-tabs" aria-label="Email us about the role">
              {Array.from({ length: 7 }, (_, i) => (
                <li key={i}>
                  <a href={r.applyHref} tabIndex={i === 0 ? 0 : -1} aria-hidden={i === 0 ? undefined : true}>
                    <b>Worship leader</b>
                    <span>{site.email}</span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </div>
  );
}

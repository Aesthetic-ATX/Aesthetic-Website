import Link from "next/link";
import { devotionals } from "@/data/devotionals";

const part = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", ...o }).toUpperCase();
const passage = (ref: string) => `https://www.biblegateway.com/passage/?search=${encodeURIComponent(ref)}&version=NIV`;

/** One or more readings, each a link to the passage. */
export function Readings({ refs }: { refs: string[] }) {
  return refs.map((r, i) => (
    <span key={r}>{i > 0 && " and "}<a className="fp-ref" href={passage(r)} target="_blank" rel="noopener noreferrer">{r}</a></span>
  ));
}

/**
 * The Week of Prayer & Fasting, day by day, on /events (2026-12-30): the theme, the reading and one thing
 * to do. It replaced the bare seven-box strip there. Today's row prints in ink, days gone by on stone,
 * as on the homepage strip. Each theme opens that day's devotional. The words live in data/holidays.ts (fasting.plan).
 */
export function FastingPlan({ today }: { today: string }) {
  return (
    <div>
      <h3 className="lbl">DAY BY DAY</h3>
      <ol className="fp">
        {devotionals.map((p) => {
          const d = p.date;
          return (
            <li key={d} className={d < today ? "done" : d === today ? "today" : undefined} aria-current={d === today ? "date" : undefined}>
              <span className="fp-day"><span className="fw-n">{part(d, { weekday: "short" })}</span><span className="fp-n">{part(d, { day: "numeric" })}</span></span>
              <span className="fp-body">
                <Link className="fp-t" href={p.href}>{p.theme}</Link>
                <span className="fp-do">{p.todo}</span>
                <span className="fp-read">Read <Readings refs={p.read} /></span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

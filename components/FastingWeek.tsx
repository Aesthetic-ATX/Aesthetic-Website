import Link from "next/link";
import { devotionals } from "@/data/devotionals";
import { addDays, fasting } from "@/data/holidays";

const dayName = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short" }).toUpperCase();
const dayNum = (iso: string) => +iso.slice(8);

/**
 * The Week of Prayer & Fasting as a seven-day strip (variant F1, the user's pick, 2026-12-11), on the
 * homepage while the week runs. Days gone by print on stone, today prints in ink, the rest on white.
 * Today's theme prints under it, with a link to that day's devotional (2026-12-30).
 */
export function FastingWeek({ today }: { today: string }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(fasting.from, i));
  const n = days.indexOf(today) + 1;
  const p = n > 0 ? devotionals[n - 1] : null;
  return (
    <div className="fw">
      <div className="fw-head">
        <div>
          <p className="lbl">JANUARY 4 TO 10{n > 0 && <> &middot; DAY {n} OF 7</>}</p>
          <h2 className="fw-h">{fasting.name}</h2>
        </div>
        <p className="fw-line">{fasting.line}</p>
      </div>
      <ol className="fw-days">
        {days.map((d) => (
          <li key={d} className={d < today ? "done" : d === today ? "today" : undefined} aria-current={d === today ? "date" : undefined}>
            <span className="fw-n">{dayName(d)}</span>
            <span className="fw-d">{dayNum(d)}</span>
            {fasting.days[d] && <span className="fw-k">{fasting.days[d]}</span>}
          </li>
        ))}
      </ol>
      {/* phones: a day's plan does not fit in a seventh of the screen, so it prints under the strip */}
      <ul className="fw-notes">
        {days.filter((d) => fasting.days[d]).map((d) => <li key={d}><b>{dayName(d)} {dayNum(d)}</b> {fasting.days[d]}</li>)}
      </ul>
      {p && (
        <div className="fw-today">
          <p><b>Today: {p.theme}.</b> {p.todo}</p>
          <Link className="arrow-link" href={p.href}>Read today&rsquo;s devotional</Link>
        </div>
      )}
    </div>
  );
}

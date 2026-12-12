import { addDays, fasting } from "@/data/holidays";

const dayName = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short" }).toUpperCase();
const dayNum = (iso: string) => +iso.slice(8);

/**
 * The Week of Prayer & Fasting as a seven-day strip (variant F1, the user's pick, 2026-12-11), on the
 * homepage while the week runs. Days gone by print on stone, today prints in ink, the rest on white.
 * Each day's plan comes from data/holidays.ts (fasting.days) once John sends it.
 */
/** `strip` drops the heading, for /events where the feature already names the week. */
export function FastingWeek({ today, strip = false }: { today: string; strip?: boolean }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(fasting.from, i));
  const n = days.indexOf(today) + 1;
  return (
    <div className={`fw${strip ? " fw-strip" : ""}`}>
      {strip ? <h3 className="lbl">THE WEEK</h3> : <div className="fw-head">
        <div>
          <p className="lbl">JANUARY 4 TO 10{n > 0 && <> &middot; DAY {n} OF 7</>}</p>
          <h2 className="fw-h">{fasting.name}</h2>
        </div>
        <p className="fw-line">{fasting.line}</p>
      </div>}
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
    </div>
  );
}

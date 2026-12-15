import type { CSSProperties } from "react";
import Link from "next/link";
import { fasting, holidays, nextOpenSunday } from "@/data/holidays";
import { eventsPageOn } from "@/data/pages";

const part = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", ...o });
const tilt = ["-1.4deg", "1.2deg", "-.8deg"];

/**
 * The holiday schedule as calendar leaves on a wire (variant H1, the user's pick, 2026-12-11; it
 * replaced the letterboard the same day). The wire is the Groups page's 3px ink line; each Sunday is a
 * white leaf in a 3px key, clipped on and hung a degree or so off true. The closed Sunday prints on
 * stone in grey with an ink NO SERVICE stamp (the Groups stamp) under the date, so the date stays readable. The next Sunday with a service wears
 * a NEXT tag (TODAY on the day), so the board moves along by itself. Past Sundays print grey on stone.
 * Static: the homepage already has its motion moments. On phones the leaves stack and the wire runs
 * down behind them.
 */
export function HolidayBoard({ today, compact = false }: { today: string; compact?: boolean }) {
  const next = nextOpenSunday(today);
  return (
    <div className={`hw${compact ? " hw-sm" : ""}`}>
      <h2 className="lbl hw-lbl">HOLIDAY SCHEDULE</h2>
      <ol className="hw-wire">
        {holidays.rows.map((r, i) => {
          const tag = r.date === next ? (r.date === today ? "TODAY" : "NEXT") : null;
          return (
            <li key={r.date} className={`hw-leaf${r.closed ? " off" : r.date < today ? " past" : ""}`} style={{ "--t": tilt[i % 3] } as CSSProperties}>
              {tag && <span className="hw-next">{tag}</span>}
              <span className="hw-m">{part(r.date, { month: "long" }).toUpperCase()}</span>
              <span className="hw-d">{part(r.date, { day: "numeric" })}</span>
              {r.closed ? <span className="hw-stamp">NO SERVICE</span> : <span className="hw-w">SUNDAY &middot; 11AM</span>}
              <span className="hw-s sp">{r.closed ? `Back ${part(nextOpenSunday(r.date), { month: "long", day: "numeric" })}` : r.note}</span>
            </li>
          );
        })}
      </ol>
      {/* from Dec 21 the week has its poster and calendar file on /events, so the name links there */}
      <p className="hw-then">Then: {eventsPageOn(today) ? <Link href="/events"><b>{fasting.name}</b></Link> : <b>{fasting.name}</b>}, <span className="sp">January 4 to 10, 2027</span></p>
    </div>
  );
}

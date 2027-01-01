"use client";

import { FastingWeek } from "@/components/FastingWeek";
import { HolidayBoard } from "@/components/HolidayBoard";
import { ThisSunday } from "@/components/ThisSunday";
import { useAustin } from "@/components/useAustin";
import { fasting, holidays, inRange } from "@/data/holidays";
import { seriesWeeks } from "@/data/sunday";

/** Home, straight after the hero: the holiday schedule (Dec 14 to Jan 3), then the Week of Prayer & Fasting
 *  strip (Jan 4 to 10). The browser checks the date, so neither is ever a day behind. */
export function HomeSeason({ server }: { server: string }) {
  const { iso } = useAustin(server);
  return (
    <>
      {inRange(iso, holidays.from, holidays.to) && (
        <section className="sec sec-holidays" id="holidays">
          <div className="wrap"><HolidayBoard today={iso} /></div>
        </section>
      )}
      {inRange(iso, fasting.from, fasting.to) && (
        <section className="sec sec-holidays" id="fasting">
          <div className="wrap"><FastingWeek today={iso} /></div>
        </section>
      )}
    </>
  );
}

/** Home, below About: this Sunday and the series after it. Gone once the last week's service has ended. */
export function HomeSunday({ server }: { server: string }) {
  const { iso, min } = useAustin(server);
  if (!seriesWeeks(iso, min).length) return null;
  return (
    <section className="sec sec-sunday" id="sunday">
      <div className="wrap"><ThisSunday today={iso} min={min} /></div>
    </section>
  );
}

/** /visit: the compact holiday schedule, on the same clock. */
export function VisitHolidays({ server }: { server: string }) {
  const { iso } = useAustin(server);
  return inRange(iso, holidays.from, holidays.to) ? <div className="visit-hb"><HolidayBoard today={iso} compact /></div> : null;
}

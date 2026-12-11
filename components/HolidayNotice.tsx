import Link from "next/link";
import { holidayNotice } from "@/data/holidays";
import { austinToday } from "@/components/today";

/**
 * One line on a stone slip under the nav, on every page, while the holiday window is open
 * (2026-12-11). It catches people who land straight on /visit or /groups from a search. The dashed
 * edge is the site's tear line. Server-rendered from the Austin date; the layout rebuilds hourly.
 */
export function HolidayNotice() {
  const text = holidayNotice(austinToday());
  if (!text) return null;
  return (
    <aside className="hn" aria-label="Holiday schedule">
      <b className="hn-k">HOLIDAY SCHEDULE</b>
      <span>{text}</span>
      <Link href="/#holidays">See the schedule</Link>
    </aside>
  );
}

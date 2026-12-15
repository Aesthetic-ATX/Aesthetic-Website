/**
 * The holiday schedule and the Week of Prayer & Fasting (from the church's own graphics, 2026-12-11).
 * Everything here switches on and off by the Austin date, so nothing needs editing on the day:
 *  - `closedSundays` stops the footer countdown pointing people at a Sunday with no service.
 *  - `holidays` drives the notice under the nav (every page), the letterboard on the homepage
 *    straight after the hero, and the compact version on /visit, from `from` to `to` inclusive.
 *  - `fasting` takes the homepage slot from `from` to `to` as a seven-day strip.
 * Dates are Austin dates, yyyy-mm-dd. Copy rules: no em dashes.
 */

/** Sundays with no service. The footer countdown and the notice skip these. */
export const closedSundays: string[] = ["2026-12-27"];

export type HolidayRow = { date: string; note: string; closed?: boolean };

export const holidays = {
  from: "2026-12-14",
  to: "2027-01-03",
  /** The church's graphic, one leaf per Sunday. A closed Sunday is stamped NO SERVICE. */
  rows: [
    { date: "2026-12-20", note: "Last service of 2026" },
    { date: "2026-12-27", note: "No service", closed: true },
    { date: "2027-01-03", note: "First service of 2027" },
  ] as HolidayRow[],
};

export const fasting = {
  from: "2027-01-04",
  to: "2027-01-10",
  name: "Week of Prayer & Fasting",
  line: "Join us as we seek God together.",
  /** What happens each day, keyed by date, printed under the day in the strip. Empty until John
   *  sends the plan (asked 2026-12-11); a day with no entry shows just its date. */
  days: {
    "2027-01-10": "SERVICE 11AM",
  } as Record<string, string>,
};

/* ---------- date helpers (pure: the server and the browser both use them) ---------- */

const d = (iso: string) => new Date(`${iso}T00:00:00Z`);
const iso = (x: Date) => x.toISOString().slice(0, 10);
export const addDays = (isoDate: string, n: number) => { const x = d(isoDate); x.setUTCDate(x.getUTCDate() + n); return iso(x); };
export const isSunday = (isoDate: string) => d(isoDate).getUTCDay() === 0;
export const isClosed = (isoDate: string) => closedSundays.includes(isoDate);
export const inRange = (today: string, from: string, to: string) => today >= from && today <= to;

/** The first Sunday on or after `isoDate` that has a service. */
export function nextOpenSunday(isoDate: string) {
  let x = isoDate;
  while (!isSunday(x) || isClosed(x)) x = addDays(x, 1);
  return x;
}


/** "Sunday, December 27" */
const long = (isoDate: string) =>
  d(isoDate).toLocaleDateString("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).replace(/ (\d+)$/, "\u00a0$1");   // "December 27" never splits

/** "January 3, 2027", never split across lines */
const withYear = (isoDate: string) =>
  d(isoDate).toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" }).replace(/ /g, "\u00a0");

/** The notice under the nav while the holiday window is open, in full sentences (user, 2026-12-11), or null outside it. */
export function holidayNotice(today: string): string | null {
  if (!inRange(today, holidays.from, holidays.to)) return null;
  const upcoming = closedSundays.find((c) => c > today);
  if (upcoming) return `No service on ${long(upcoming)}. See you ${withYear(nextOpenSunday(upcoming))}, at\u00a011am.`;   // copy: user, 2026-12-14
  const back = nextOpenSunday(today);
  if (isClosed(today)) return `No service today. See you ${withYear(back)}, at\u00a011am.`;
  return back === today ? "We are back today at\u00a011am. See you there." : `See you ${withYear(back)}, at\u00a011am.`;
}

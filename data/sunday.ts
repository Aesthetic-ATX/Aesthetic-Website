import { site } from "@/data/site";

/**
 * This Sunday and the series after it, on the homepage (components/ThisSunday.tsx, 2026-12-31).
 * Facts come from the church's Partiful invite and its own slides; the wording is rewritten for the
 * site. Each Sunday leaves the page when its service ends, so nothing needs editing on the day.
 * Copy rules: no em dashes, and no heading that repeats the poster.
 */
export const thisSunday = {
  date: "2027-01-03",
  label: { before: "This Sunday is our first service of 2027.", today: "Today is our first service of 2027." },
  /** The question the message asks, from the invite. */
  question: "Where is my life headed?",
  body: "King Hezekiah took a hard look at where he was going, and changed course. Guest speaker Pastor Eric Bryant shares his story, and how small, wise choices can turn a whole year in a new direction.",
  details: [
    { k: "Message", v: "Eric Bryant", note: "Gateway Church South Austin" },
    { k: "Worship", v: "Nadia and Casper Shaheen" },
    { k: "Breakfast", v: "Tacos" },
  ] as { k: string; v: string; note?: string }[],
  ics: "/events/sunday-2027-01-03.ics",
  poster: {
    /* ~/Desktop/Trajectory January 3.png, the sides cropped and the sky made taller,
       as on the church's own square version, so it fits an instant photo. */
    src: "/images/sunday-trajectory-v2.webp",
    width: 1440,
    height: 1320,
    alt: "Aesthetic. Trajectory. Sunday, January 3, 11 AM. A pale gold sun rises under blue stars.",
  },
};

export const nextSeries = {
  /** The line over the weeks: before the series, on its first Sunday, between Sundays, on a later Sunday. */
  label: { before: "Up next, a new series:", first: "Our new series starts today:", between: "Next in our series:", today: "Today in our series:" },
  title: "Move to the Rhythm Remix",
  weeks: [
    { date: "2027-01-10", title: "Press Pause", sub: "Sabbath and rest" },
    { date: "2027-01-17", title: "Play Your Part", sub: "Time, talent, treasure and testimony" },
  ],
  poster: {
    /* The right half of ~/Desktop/Join Us Next Week New Series.png. */
    src: "/images/series-rhythm-remix-v1.webp",
    width: 960,
    height: 1080,
    alt: "Series poster: Move to the Rhythm Remix, simple practices for a life with God. A desk at night with an open Bible, headphones and a hand writing in a notebook, city lights behind.",
  },
};

const [h, m] = site.serviceHours.closes.split(":").map(Number);

/** The weeks of the series still to come at this moment in Austin: a Sunday goes when its service ends. */
export const seriesWeeks = (iso: string, min: number) =>
  nextSeries.weeks.filter((w) => iso < w.date || (iso === w.date && min < h * 60 + m));

export function seriesLabel(iso: string, min: number) {
  const { label, weeks } = nextSeries, next = seriesWeeks(iso, min)[0];
  if (next === weeks[0]) return iso === next.date ? label.first : label.before;
  return iso === next?.date ? label.today : label.between;
}

/**
 * The Events page (/events, built 2026-10-19). Every one-off gathering, newest last. The page shows the
 * next event that hasn't ended as the feature, any others still to come under "Coming up", and the
 * ones that have finished under "Earlier", all by the Austin calendar, so nothing needs moving by hand.
 *
 * Separate from data/events.ts on purpose: that file feeds What's happening on /groups, which needs a
 * run of show (set list) per event. An event can be listed here without one (user's call, 2026-10-19:
 * Next Gen is on /events only).
 *
 * Adding an event: copy an entry, put its poster in /public/images (versioned name) and its calendar
 * file in /public/events (UTC: Austin is UTC-5 in summer time, UTC-6 from the first Sunday of November).
 * Copy rules: sentence case for our own words, no em dashes.
 */
export type Panelist = { name: string; role: string; what: string };

export type CalendarEvent = {
  slug: string;
  name: string;
  /** Austin date, yyyy-mm-dd, and the clock in minutes after midnight. */
  date: string;
  /** Last day of a run of days (the fasting week); the event is on all day from `date` to here. */
  endDate?: string;
  /** Show the seven-day strip (components/FastingWeek) under the description. */
  week?: boolean;
  startMin: number;
  endMin: number;
  /** As printed: "1 to 3pm". */
  hours: string;
  /** ISO with the Austin offset, for search engines (Event schema). */
  startISO: string;
  endISO: string;
  place: string;
  street: string;
  /** Somewhere other than Sapien Center (an event we co-host elsewhere): its map link and full
   *  address. Left out, the church's own map, directions and address are used. */
  venue?: { mapsUrl: string; directionsUrl: string; city: string; region: string; postalCode: string };
  lead: string[];
  panel?: Panelist[];
  hosts?: string;
  signoff?: string;
  /** A short practical aside under the panel. */
  ps?: string;
  /** Null until the church sends the link. */
  rsvp: string | null;
  /** The button's words for that link; "RSVP" when left out. */
  rsvpLabel?: string;
  ics?: string;
  poster?: { src: string; width: number; height: number; alt: string };
  /** Snow falls over the page while this is the featured event (components/Snowfall). */
  snow?: boolean;
  /** One line for the Earlier list once it is over. */
  recap: string;
};

export const calendar: CalendarEvent[] = [
  {
    slug: "open-mic-night",
    name: "Open Mic Night",
    date: "2026-10-10", startMin: 18 * 60, endMin: 21 * 60, hours: "6 to 9pm",
    startISO: "2026-10-10T18:00:00-05:00", endISO: "2026-10-10T21:00:00-05:00",
    place: "Sapien Center", street: "2316 Morelos St",
    lead: ["A laid-back night of music, poetry and whatever else Austin's artists bring."],
    rsvp: null,
    recap: "Music, poetry and whatever else Austin's artists brought.",
  },
  {
    slug: "one-year",
    name: "One Year",
    date: "2026-10-18", startMin: 11 * 60, endMin: 12 * 60 + 30, hours: "11am",
    startISO: "2026-10-18T11:00:00-05:00", endISO: "2026-10-18T12:30:00-05:00",
    place: "Sapien Center", street: "2316 Morelos St",
    lead: ["Our first birthday as a church in Austin."],
    rsvp: null,
    recap: "Our first birthday: worship, stories from the year, a look ahead, and cake.",
  },
  {
    slug: "next-gen",
    name: "Next Gen: Building Kingdom Movements",
    date: "2026-11-08", startMin: 13 * 60, endMin: 15 * 60, hours: "1 to 3pm",
    startISO: "2026-11-08T13:00:00-06:00", endISO: "2026-11-08T15:00:00-06:00",
    place: "Sapien Center", street: "2316 Morelos St",
    /* From the church's Partiful page and Instagram post (2026-10). The ellipsis in "for the
       Kingdom... but" became a comma; nothing else changed in meaning. */
    lead: [
      "What does it actually look like to start something for Jesus in your 20s? Join us for a short time of worship, followed by a raw Q&A panel with four young adult leaders who've already done it.",
      "They're going to share their stories, the real lessons they've learned, and practical wisdom on how to kickstart communities, events, and ministries that actually impact people.",
      "If you've ever thought “I want to do something for the Kingdom, but I don't know where to start,” this afternoon is for you. Come ready to listen, ask questions, and leave with wisdom, clarity, and courage to start something of your own.",
    ],
    panel: [
      { name: "Reagan Popoff", role: "Popoff Ministries", what: "Cliff diver and creative evangelism." },
      { name: "Naven Dabria", role: "Founder of BSTUD, RVVL co-founder", what: "Co-ed Bible studies and worship gatherings sparking revival." },
      { name: "Keilani Francisco", role: "SALT, RVVL co-founder", what: "Community gatherings reclaiming spaces for Jesus." },
      { name: "Austin Huang", role: "GoodNewsRunClub, RVVL co-founder", what: "Hundreds of runners building community around Jesus." },
    ],
    hosts: "Hosted by @khoi_gg and @artbyjohnlee.",
    signoff: "Bring a friend. Come expectant. Come as you are.",
    ps: "Free that morning? Come earlier for the 11am service. Same address.",   // our line, not the Partiful page
    rsvp: "https://partiful.com/e/l6jU7VHP48VSxy1UpQGx",
    ics: "/events/next-gen-2026-11-08.ics",
    /* The original poster: the Partiful page's cover image at full size, with its white side strips trimmed. */
    poster: {
      src: "/images/poster-next-gen-v2.jpg", width: 1426, height: 1999,
      alt: "Next Gen: Building Kingdom Movements, at Aesthetic, 2316 Morelos St, Austin. Meet the panelists: Reagan Popoff of Popoff Ministries, Naven Dabria of BSTUD and RVVL, Keilani Francisco of SALT and RVVL, and Austin Huang of GoodNewsRunClub and RVVL. Stories, wisdom, how to kickstart ministry.",
    },
    recap: "Worship and a Q&A panel with four young leaders building movements around Jesus.",
  },
  {
    slug: "revival-holy-night",
    name: "Revival: Holy Night",
    /* Co-hosted with Sean Comma (user, 2026-12-16). From the Partiful page (partiful.com/e/xUH8Dex8932dWquLsQlp)
       and Sean's event page (gain.fm/seancomma/revival); tickets are on Eventbrite. Reworded in our voice,
       facts unchanged. Poster = the Partiful cover at full size (1254 square). */
    date: "2026-12-19", startMin: 17 * 60, endMin: 19 * 60, hours: "5 to 7pm",
    startISO: "2026-12-19T17:00:00-06:00", endISO: "2026-12-19T19:00:00-06:00",
    place: "Twins Nightclub", street: "315 Lavaca St",
    venue: {
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Twins+Nightclub+315+Lavaca+St+Austin+TX",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Twins+Nightclub+315+Lavaca+St+Austin+TX",
      city: "Austin", region: "TX", postalCode: "78701",
    },
    lead: [
      "A Christmas worship rave in downtown Austin, co-hosted by Aesthetic and Sean Comma. EDM and worship songs at Twins Nightclub, with a full sound system, lights and lasers.",
      "Alexander DiSaggio opens the night with a DJ set. Pastor John Lee preaches between the sets, and a prayer team is there all evening.",
      "Free DeSano pizza comes with every ticket, and tickets start at $20. Wear your Christmas best. All ages are welcome; anyone under 18 comes with a parent or guardian.",
      "10% of ticket sales go to the Salvation Army's Angel Tree program, which gives Christmas presents to children whose families are struggling financially this year.",
    ],
    signoff: "See you on the dance floor.",
    rsvp: "https://revivalholynight.eventbrite.com/",
    rsvpLabel: "Get tickets",
    ics: "/events/revival-holy-night-2026-12-19.ics",
    poster: {
      src: "/images/poster-revival-holy-night-v2.jpg", width: 1254, height: 1254,
      alt: "Sean Comma presents Revival: Holy Night, an electric worship experience, over a painting of Mary and Joseph with the baby Jesus in a stable at night. Twins Nightclub, Saturday, December 19, 5 to 7pm. Pizza by DeSano Pizzeria Napoletana.",
    },
    snow: true,
    recap: "A Christmas worship rave downtown with Sean Comma: EDM, worship and a word from Pastor John.",
  },
  {
    slug: "prayer-and-fasting",
    name: "Week of Prayer & Fasting",
    /* From the church's graphic (2026-12-11). The plan for each day is pending from John; it goes in
       data/holidays.ts (fasting.days) and shows in the strip here and on the homepage. */
    date: "2027-01-04", endDate: "2027-01-10", week: true,
    startMin: 0, endMin: 24 * 60, hours: "All week",
    startISO: "2027-01-04", endISO: "2027-01-10",
    place: "Sapien Center", street: "2316 Morelos St",
    lead: [
      "Join us as we seek God together. Seven days to start the year with prayer and fasting, ending with our Sunday service on January 10 at 11am.",
    ],
    rsvp: null,
    ics: "/events/prayer-and-fasting-2027-01-04.ics",
    poster: {
      /* Source: ~/Desktop/Week of Prayer and Fasting Square.png, supplied 2026-12-30. */
      src: "/images/poster-prayer-fasting-v3.png", width: 1080, height: 1080,
      alt: "Aesthetic. Starting the year together: Week of Prayer and Fasting. Join us as we seek God together. January 4 to 10, 2027. Seven days, Monday to Sunday.",
    },
    recap: "Seven days of prayer and fasting to start the year.",
  },
];

export type Phase = "ahead" | "today" | "live" | "over";
/** Where an event stands at an Austin date and minute. */
export function phaseOf(e: CalendarEvent, iso: string, min: number): Phase {
  if (iso < e.date) return "ahead";
  if (e.endDate) return iso > e.endDate ? "over" : "live";   // a run of days is on all day
  if (iso > e.date) return "over";
  return min >= e.endMin ? "over" : min >= e.startMin ? "live" : "today";
}
/** Whole days from `iso` to the event, by the calendar. */
export const daysTo = (e: CalendarEvent, iso: string) =>
  Math.round((Date.parse(e.date) - Date.parse(iso)) / 864e5);

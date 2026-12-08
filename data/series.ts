/**
 * The current sermon series: the homepage section under the About preview (replaces the weekly
 * message card, 2026-10-19). The ring has one tick per day of the series, the Sundays drawn
 * long; the browser marks this Sunday in green by the Austin calendar, so nothing needs bumping
 * week to week.
 *
 * New series: replace this object. Titles in sentence case; no em dashes in copy.
 */
export type SeriesWeek = {
  date: string;
  title: string | null;
  /** One line under the title: here, the last sentence of the church's weekly summary. */
  line?: string;
  /** The church's full summary for the week, printed under THIS SUNDAY. */
  gist?: string;
  /** The title as a crossword clue: the words before the blank, the answer, then any words after it. */
  clue?: [string, string, string?];
  /** The passage for the week. */
  ref?: string;
};

/* The Quest (Christmas at Aesthetic, Dec 6, 13 and 20; the user pasted it 2026-12-01). Titles,
   passages, one-line summaries, lead and blurb are the church's. `line` is the church's own closing
   sentence for that Sunday ("He came down. He came to save. He came for you."). The section is an
   invitation to the last Sunday (components/SeriesInvite.tsx, user's pick 2026-12-08, prototype
   round 5, J2). */
export const series = {
  kicker: "CHRISTMAS AT AESTHETIC",
  title: "The Quest",
  subtitle: "Love came looking for us.",
  weeks: [
    {
      date: "2026-12-06",
      title: "The distance love travels",
      ref: "Philippians 2:5–11",
      line: "He came down.",
      gist: "Jesus’ coming reveals a love willing to humble itself and give everything.",
    },
    {
      date: "2026-12-13",
      title: "A name and a mission",
      ref: "Matthew 1:18–25",
      line: "He came to save.",
      gist: "Before Jesus is born, his name announces his purpose: to save.",
    },
    {
      date: "2026-12-20",
      title: "A Savior for you",
      ref: "Luke 2:1–20",
      line: "He came for you.",
      gist: "The great announcement of Christmas becomes personal: a Savior has been born “for you.”",
    },
  ] satisfies SeriesWeek[],
  noteLabel: "ABOUT THE SERIES",
  note: [
    "Christmas is more than a beautiful birth story. It is the arrival of a Savior, a love that crossed the distance between heaven and earth to bring us close. This December, join us for The Quest, a three-week series exploring the wonder of Jesus coming into our world, the mission that led him from the manger to the cross, and the love that made him willing to give everything for us.",
  ],
  byline: null as string | null,
  /** Source: ~/Downloads/IMG_9763.PNG, 1672x941 (2026-12-08). Shown as the banner at the top of the section. */
  poster: {
    src: "/images/series-the-quest-v2.jpg",
    width: 1672,
    height: 941,
    alt: "Series poster: The Quest in glowing gold lettering over a night sky, a single star sending a beam of light down to a small hillside town. Love came looking for us. Christmas at Aesthetic, December 6, 13 and 20.",
  } as { src: string; width: number; height: number; alt: string } | null,
};

/** The invitation the homepage section makes (components/SeriesInvite.tsx), always to the series'
 *  last Sunday. My draft wording (2026-12-08), for John to approve. */
export const invite = {
  question: "Who are you looking for?",
  greeting: "love came looking for you. Come with me.",
};

/**
 * KEPT, NOT SHOWN since The Quest (2026-12-08): Good Company's grid. The crossword on the homepage (components/SeriesCrossword.tsx, user's pick 2026-11-09, prototype
 * round 4, concept L). GOOD and COMPANY run across; one word from each Sunday's title runs down
 * through them, and they do interlock. Columns 1 to 7, rows 1 to 9; x and y are where a word starts.
 * `n` is the clue number, counted the way a crossword counts (left to right, top to bottom).
 * `blocks` are the black squares: the cells that the letters round them close off.
 * A new series needs its own grid, or the ring (components/Series.tsx), which is kept for that.
 */
export const crossword = {
  cols: 7,
  rows: 9,
  across: [
    { n: 2, x: 1, y: 4, word: "GOOD" },
    { n: 4, x: 1, y: 6, word: "COMPANY" },
  ],
  /* COME starts on the C of COMPANY, so 4 across and 4 down share a square and a number. */
  down: [
    { week: 0, n: 1, x: 1, y: 1, word: "HANG" },
    { week: 1, n: 3, x: 5, y: 5, word: "TALK" },
    { week: 2, n: 4, x: 1, y: 6, word: "COME" },
  ],
  blocks: [[1, 5], [2, 5], [3, 5], [4, 5]],
};

/** The series is over once its last Sunday has passed (Austin date, "YYYY-MM-DD"). The homepage then
 *  leaves the section out until a new series replaces the object above (user's call, 2026-10-28). */
export const seriesOver = (todayIso: string) => todayIso > series.weeks[series.weeks.length - 1].date;

import { holidays } from "@/data/holidays";

/** Narrow plastic pieces: on a real board an I or a slash is a thin tile, not a full one. */
const NARROW = new Set(["I", "1", "/", "·", ".", ":", ",", "\u00a0"]);

/** Plastic letters, one <b> each, words kept whole (the footer board's letters, without the press-in). */
function Letters({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, w) => (
        <span className="lb-word" key={w}>
          {[...word].map((ch, i) => <b key={i} className={NARROW.has(ch) ? "n" : undefined}>{ch}</b>)}
        </span>
      ))}
    </>
  );
}

/**
 * The holiday schedule as a felt letterboard (variant H2, the user's pick, 2026-12-11): the footer
 * board's plastic letters on plain black felt, in an ink frame because it sits on the sheet. The
 * closed Sunday prints in grey and its letters lie fallen at the foot of the board. Rows whose date
 * has passed print grey too. Static: the homepage already has its motion moments.
 * The letters are decoration; the list under sr-only is what screen readers and search engines read.
 */
export function HolidayBoard({ today, compact = false }: { today: string; compact?: boolean }) {
  return (
    <div className={`hb${compact ? " hb-sm" : ""}`}>
      <h2 className="sr-only">Holiday schedule</h2>
      <ul className="sr-only">
        {holidays.rows.map((r) => <li key={r.date}>{r.label.replace("SUN", "Sunday")}: {r.note.toLowerCase()}</li>)}
        <li>Week of Prayer and Fasting, January 4 to 10</li>
      </ul>
      <div className="hb-felt" aria-hidden="true">
        <p className="hb-title"><Letters text={holidays.title} /></p>
        <div className="hb-list">
          {holidays.rows.map((r) => (
            <p key={r.date} className={`hb-row${r.closed || r.date < today ? " dim" : ""}`}>
              <span className="hb-date"><Letters text={r.label} /></span>
              <span className="hb-note"><Letters text={r.note} /></span>
            </p>
          ))}
        </div>
        <p className="hb-next"><Letters text={holidays.next} /></p>
        <p className="hb-fallen"><b>S</b><b>E</b><b>R</b><b>V</b></p>
      </div>
    </div>
  );
}

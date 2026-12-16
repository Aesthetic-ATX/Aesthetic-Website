import type { ReactNode } from "react";
import type { CalendarEvent, Phase } from "@/data/calendar";
import { site } from "@/data/site";

/**
 * When, where and the actions of the featured event (2026-12-16: the user found the old row of small caps
 * with underlined links generic, and asked for no underlines). Three takes, compared on the real page with
 * ?when=a|b|c until one is picked:
 *   a  Ticket: date, time and place as the cells of a ticket; the date cell adds it to your calendar, the
 *      place cell opens directions, and the tear-off stub is Get tickets.
 *   b  Leaf and sign: a calendar leaf (the holiday board's) for the date, a stamped time, a street sign for
 *      the place; each object is its own button.
 *   c  Spec sheet: three labelled rows, then three square buttons with icons.
 * Violet stays the only colour that means clickable; no underlines anywhere in the block.
 */
export type WhenVariant = "a" | "b" | "c";

const fmt = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", ...o });

const CalIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="5" width="18" height="16" /><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
  </svg>
);
const GoIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);
const TicketIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4Z" /><path d="M14 7v10" strokeDasharray="2 2" />
  </svg>
);

export function EventWhen({ e, ph, v, count }: { e: CalendarEvent; ph: Phase; v: WhenVariant; count: ReactNode }) {
  const directions = e.venue?.directionsUrl ?? site.directionsUrl;
  const ics = ph === "ahead" ? e.ics : undefined;
  const label = e.rsvpLabel ?? "RSVP";
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  const weekday = e.endDate ? "ALL WEEK" : fmt(e.date, { weekday: "long" }).toUpperCase();
  const dayNum = e.endDate ? `${fmt(e.date, { day: "numeric" })}–${fmt(e.endDate, { day: "numeric" })}` : fmt(e.date, { day: "numeric" });
  const month = fmt(e.date, { month: "long" }).toUpperCase(), monShort = fmt(e.date, { month: "short" }).toUpperCase();
  const year = fmt(e.date, { year: "numeric" });
  const longDate = e.endDate
    ? `${fmt(e.date, { month: "long", day: "numeric" })} to ${fmt(e.endDate, { day: "numeric" })}, ${year}`
    : fmt(e.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  /* What a cell says, read out whole, so "Add to calendar" is never announced without its date. */
  const DateInner = (
    <>
      <span className="tk-k">{weekday}</span>
      <span className="tk-big">{dayNum}</span>
      <span className="tk-k">{month} {year}</span>
    </>
  );

  if (v === "a") return (
    <>
      <div className="tk" role="group" aria-label="When and where">
        {ics ? (
          <a className="tk-cell tk-date" href={ics} download>
            {DateInner}<span className="tk-go"><CalIcon /> Add to calendar</span>
          </a>
        ) : <div className="tk-cell tk-date">{DateInner}</div>}
        <div className="tk-cell tk-time">
          <span className="tk-k">TIME</span>
          <span className="tk-mid">{e.hours}</span>
        </div>
        <a className="tk-cell tk-place" href={directions} {...ext}>
          <span className="tk-k">WHERE</span>
          <span className="tk-mid">{e.place}</span>
          <span className="tk-s">{e.street}, Austin</span>
          <span className="tk-go"><GoIcon /> Get directions</span>
        </a>
        {e.rsvp && (
          <a className="tk-stub" href={e.rsvp} {...ext}>
            <TicketIcon /> {label}
          </a>
        )}
      </div>
      {count}
    </>
  );

  if (v === "b") return (
    <>
      <div className="ls">
        {ics ? (
          <a className="ls-leaf" href={ics} download aria-label={`Add to calendar: ${longDate}`}>
            <span className="ls-m">{monShort}</span><span className="ls-d">{dayNum}</span><span className="ls-w">{weekday}</span>
            <span className="ls-go"><CalIcon /> Add</span>
          </a>
        ) : (
          <div className="ls-leaf"><span className="ls-m">{monShort}</span><span className="ls-d">{dayNum}</span><span className="ls-w">{weekday}</span></div>
        )}
        <p className="ls-stamp">{e.hours.toUpperCase()}</p>
        <a className="ls-sign" href={directions} {...ext} aria-label={`Get directions to ${e.place}, ${e.street}`}>
          <span className="ls-venue">{e.place.toUpperCase()}</span>
          <span className="ls-st">{e.street.toUpperCase()}</span>
          <span className="ls-go"><GoIcon /> Directions</span>
        </a>
      </div>
      {count}
      {e.rsvp && <div className="ev-acts"><a className="btn btn-v" href={e.rsvp} {...ext}>{label}</a></div>}
    </>
  );

  return (
    <>
      <dl className="ss">
        <div><dt>WHEN</dt><dd>{longDate}</dd></div>
        <div><dt>TIME</dt><dd>{e.hours}</dd></div>
        <div><dt>WHERE</dt><dd>{e.place}<span>{e.street}, Austin</span></dd></div>
      </dl>
      {count}
      <div className="ss-acts">
        {e.rsvp && <a className="btn btn-v ss-main" href={e.rsvp} {...ext}><TicketIcon /> {label}</a>}
        {ics && <a className="ss-btn" href={ics} download><CalIcon /> Add to calendar</a>}
        <a className="ss-btn" href={directions} {...ext}><GoIcon /> Get directions</a>
      </div>
    </>
  );
}

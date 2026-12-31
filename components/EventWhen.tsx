import type { CalendarEvent, Phase } from "@/data/calendar";
import { site } from "@/data/site";

/**
 * When, where and the actions of the featured event, as a ticket (2026-12-16: the user found the old row
 * of small caps with underlined links generic and asked for no underlines; picked "Ticket" over "Leaf and
 * sign" and "Spec sheet"). Date, time and place are the ticket's cells: the date cell adds the event to
 * your calendar, the place cell opens directions, and the tear-off stub is the RSVP or tickets link.
 * Violet stays the only colour that means clickable; no underlines anywhere in the block.
 */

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

export function EventWhen({ e, ph, count }: { e: CalendarEvent; ph: Phase; count: string }) {
  const directions = e.venue?.directionsUrl ?? site.directionsUrl;
  const ics = ph === "ahead" ? e.ics : undefined;
  const label = e.rsvpLabel ?? "RSVP";
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  /* a run of days names its first and last day (MON TO SUN); TIME already says "All week" */
  const weekday = (e.endDate
    ? `${fmt(e.date, { weekday: "short" })} to ${fmt(e.endDate, { weekday: "short" })}`
    : fmt(e.date, { weekday: "long" })).toUpperCase();
  /* "4 to 10", in words like MON TO SUN: no dashes on the ticket (user, 2026-12-30) */
  const dayNum = e.endDate
    ? <>{fmt(e.date, { day: "numeric" })}<small> to </small>{fmt(e.endDate, { day: "numeric" })}</>
    : fmt(e.date, { day: "numeric" });
  const month = fmt(e.date, { month: "long" }).toUpperCase();
  const year = fmt(e.date, { year: "numeric" });
  const DateInner = (
    <>
      <span className="tk-k">{weekday}</span>
      <span className="tk-big">{dayNum}</span>
      <span className="tk-k">{month} {year}</span>
    </>
  );

  return (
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
          <span className="tk-stamp">{count}</span>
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
    </>
  );
}

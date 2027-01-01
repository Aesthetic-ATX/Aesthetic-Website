import Image from "next/image";
import { nextSeries, seriesLabel, seriesWeeks, thisSunday } from "@/data/sunday";
import { site } from "@/data/site";
import { UntilServiceEnds } from "@/components/UntilServiceEnds";

const day = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric" });

/**
 * This Sunday's service, then the series that follows it (2026-12-31, the user's pick: "Window light",
 * prototypes/sunday-1231, with every shadow taken out at their ask). Two instant photos (white
 * paper, wide at the foot; the user's reference) lie a few degrees off true on a flat warm ground. The message's own question is the headline, because the
 * poster already says the title and the date. Static. Words and dates: data/sunday.ts.
 */
export function ThisSunday({ today, min }: { today: string; min: number }) {
  const s = thisSunday, n = nextSeries, weeks = seriesWeeks(today, min);
  const onTheDay = today === s.date;
  const showNow = today <= s.date;
  return (
    <div className="ts">
      {showNow && (
        <UntilServiceEnds date={s.date}>
          <section className="ts-words" aria-labelledby="ts-title">
            <p className="ts-lead">{onTheDay ? s.label.today : s.label.before}</p>
            <h2 className="ts-q sp" id="ts-title">{s.question}</h2>
            <p className="ts-body">{s.body}</p>
            <dl className="ts-list">
              {s.details.map((d) => (
                <div key={d.k}><dt>{d.k}</dt><dd><b>{d.v}</b>{d.note && <span>{d.note}</span>}</dd></div>
              ))}
            </dl>
            {onTheDay
              ? <a className="btn btn-v" href={site.directionsUrl} target="_blank" rel="noopener noreferrer">Get directions</a>
              : <a className="btn btn-v" href={s.ics} download>Add to calendar</a>}
          </section>
          <span className="ts-print ts-p1">
            <Image src={s.poster.src} alt={s.poster.alt} width={s.poster.width} height={s.poster.height} sizes="(max-width: 820px) 90vw, 460px" />
          </span>
        </UntilServiceEnds>
      )}
      {weeks.length > 0 && (
        <section className="ts-next" aria-labelledby="ts-next-title">
          <div className="ts-then">
            <p className="ts-lead">{seriesLabel(today, min)}</p>
            <h2 className="sr-only" id="ts-next-title">{n.title}</h2>
            <ol className="ts-weeks">
              {weeks.map((w) => (
                <li key={w.date}>
                  <time dateTime={w.date}>{day(w.date)}</time>
                  <b>{w.title}</b>
                  <span className="sp">{w.sub}</span>
                </li>
              ))}
            </ol>
          </div>
          <span className="ts-print ts-p2">
            <Image src={n.poster.src} alt={n.poster.alt} width={n.poster.width} height={n.poster.height} sizes="(max-width: 820px) 70vw, 340px" />
          </span>
        </section>
      )}
    </div>
  );
}

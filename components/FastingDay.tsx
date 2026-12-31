import Image from "next/image";
import Link from "next/link";
import { Readings } from "@/components/FastingPlan";
import { dayPart, devotionals, nivCredit } from "@/data/devotionals";

const days = devotionals.map((d) => ({
  n: d.n, href: d.href, theme: d.theme,
  weekday: dayPart(d.date, { weekday: "long" }), when: dayPart(d.date, { weekday: "long", month: "long", day: "numeric" }),
  short: dayPart(d.date, { weekday: "short" }), date: Number(d.date.slice(8)),
}));

/**
 * One day of the Week of Prayer & Fasting, for /fasting (today's) and /fasting/day-1 to day-7. The seven days, then the
 * day's poster beside its text and prayer. No motion and nothing to press before reading: the tear-off page and the
 * "Hold to pray" circle were taken out on 2026-12-31 (the user's and John's call). The posters are the church's own
 * (2026-12-30), saved as lossless WebP and served as they are, so the violet matches the site's exactly. The day's title
 * is on the poster, so the text opens with the question (user's call: no repeats).
 */
export function FastingDay({ n }: { n: number }) {
  const d = devotionals[n - 1], day = days[n - 1], next = days[n];
  return (
    <div className="dt">
      <h1 className="dt-sr">{d.theme}, {day.when}. Week of Prayer &amp; Fasting</h1>
      <nav className="dt-days" aria-label="The seven days">
        {days.map((x) => (
          <Link key={x.n} href={x.href} aria-current={x.n === n ? "page" : undefined} aria-label={`${x.when}: ${x.theme}`}>
            {x.short}<b>{x.date}</b>
          </Link>
        ))}
      </nav>
      <div className="dt-top">
        <div className="dt-poster">
          <Image src={`/images/fasting-day-${n}-v1.webp`} width={1080} height={1350} unoptimized loading="eager" fetchPriority="high"
            alt={`Day ${n}, ${d.theme}. ${d.verse.text} ${d.verse.ref}`} />
        </div>
        <div className="dt-text">
          <h2 className="dt-ask">{d.ask}</h2>
          {d.body.map((p) => <p key={p}>{p}</p>)}
          <div className="dt-do">
            <h3 className="lbl">TODAY</h3>
            <p>{d.todo}</p>
            <p className="dt-read">Read <Readings refs={d.read} /></p>
          </div>
          <div className="dt-do">
            <h3 className="lbl">PRAYER</h3>
            <p className="dt-prayer">{d.prayer}</p>
          </div>
          {next && <Link className="btn btn-v dt-next" href={next.href}>Next: {next.weekday}</Link>}
          <p className="sm dt-niv">{nivCredit}</p>
        </div>
      </div>
    </div>
  );
}

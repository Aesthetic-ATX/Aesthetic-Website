import Image from "next/image";
import { Readings } from "@/components/FastingPlan";
import { TearOffDay, type TearDay } from "@/components/TearOffDay";
import { dayPart, devotionals, nivCredit } from "@/data/devotionals";

const days: TearDay[] = devotionals.map((d) => ({
  n: d.n, href: d.href, theme: d.theme,
  weekday: dayPart(d.date, { weekday: "long" }), when: dayPart(d.date, { weekday: "long", month: "long", day: "numeric" }),
  short: dayPart(d.date, { weekday: "short" }), date: Number(d.date.slice(8)),
}));

/**
 * One day of the Week of Prayer & Fasting, for /fasting (today's) and /fasting/day-1 to day-7. The posters are the
 * church's own (2026-12-30), saved as lossless WebP and served as they are, so the violet matches the page exactly.
 * The day's title is on the poster, so the text opens with the question (user's call: no repeats).
 */
export function FastingDay({ n }: { n: number }) {
  const d = devotionals[n - 1], day = days[n - 1];
  return (
    <div className="dt">
      <h1 className="dt-sr">{d.theme}, {day.when}. Week of Prayer &amp; Fasting</h1>
      <noscript><style>{`.dt-stage{display:block!important;overflow:visible!important}.dt-under{position:static!important}.dt-page{min-height:0!important}.dt-cta,.dt-hold,.dt-how,.dt-back{display:none!important}.dt-words{color:#000!important}`}</style></noscript>
      <TearOffDay key={d.slug} day={day} days={days} prayer={d.prayer} after={<p className="sm dt-niv">{nivCredit}</p>}
        cover={
          <picture className="dt-week">
            <source media="(min-width:900px), (orientation:landscape) and (max-height:500px)" srcSet="/images/fasting-week-square-v1.webp" width={1080} height={1080} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/fasting-week-wide-v1.webp" width={1920} height={1080} draggable={false} fetchPriority="high"
              alt="Week of Prayer & Fasting. Join us as we seek God together. January 4-10, 2027." />
          </picture>
        }>
        <div className="dt-top">
          <div className="dt-poster">
            <Image src={`/images/fasting-day-${n}-v1.webp`} width={1080} height={1350} unoptimized loading="eager"
              alt={`Day ${n}, ${d.theme}. ${d.verse.text} ${d.verse.ref}`} />
          </div>
          <div className="dt-text">
            <h2 className="dt-ask">{d.ask}</h2>
            {d.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <div className="dt-do">
              <h3 className="lbl">TODAY</h3>
              <p>{d.todo}</p>
              <p className="dt-read">Read <Readings refs={d.read} /></p>
            </div>
          </div>
        </div>
      </TearOffDay>
    </div>
  );
}

import { FastingDay } from "@/components/FastingDay";
import { austinToday } from "@/components/today";
import { TodaysDevotional } from "@/components/TodaysDevotional";
import { devotionals } from "@/data/devotionals";
import { metaFor } from "@/data/meta";

export const metadata = metaFor("fasting");

/** Opens on today's devotional (John's request, 2026-12-30); before and after the week, on day 1. */
export default function Fasting() {
  const today = austinToday();
  return <TodaysDevotional server={today}><FastingDay n={devotionals.find((d) => d.date === today)?.n ?? 1} /></TodaysDevotional>;
}

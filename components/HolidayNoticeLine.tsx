"use client";

import { useEffect, useState } from "react";
import { austinNow } from "@/components/austin";
import { holidays } from "@/data/holidays";
import { site } from "@/data/site";

const [h, m] = site.serviceHours.closes.split(":").map(Number);
const CLOSES = h * 60 + m;

/**
 * Takes the notice down when the last service in the holiday window ends (12:30pm on Jan 3), so "We are
 * back today" doesn't stand all afternoon (2026-12-28). The server only knows the date and rebuilds
 * hourly, so the browser checks the time, every minute. ?now=2027-01-03T12:30 previews it.
 */
export function HolidayNoticeLine({ children }: { children: React.ReactNode }) {
  const [over, setOver] = useState(false);
  useEffect(() => {
    const read = () => {
      const n = austinNow();
      setOver(n.iso > holidays.to || (n.iso === holidays.to && n.min >= CLOSES));
    };
    read();
    const t = setInterval(read, 60_000);
    return () => clearInterval(t);
  }, []);
  return over ? null : <aside className="hn" aria-label="Holiday schedule">{children}</aside>;
}

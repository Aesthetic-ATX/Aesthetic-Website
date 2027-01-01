"use client";

import Link from "next/link";
import { holidayNotice } from "@/data/holidays";
import { HolidayNoticeLine } from "@/components/HolidayNoticeLine";
import { useAustin } from "@/components/useAustin";

/**
 * One line on a stone slip under the nav, on every page, while the holiday window is open
 * (2026-12-11). It catches people who land straight on /visit or /groups from a search. The dashed
 * edge is the site's tear line. The server's date is the first paint and the browser corrects it (useAustin),
 * and HolidayNoticeLine takes it down once the last service in the window is over.
 */
export function HolidayNotice({ server }: { server: string }) {
  const text = holidayNotice(useAustin(server).iso);
  if (!text) return null;
  return (
    <HolidayNoticeLine>
      <b className="hn-k">HOLIDAY SCHEDULE</b>
      <span>{text}</span>
      <Link href="/#holidays">See the schedule</Link>
    </HolidayNoticeLine>
  );
}

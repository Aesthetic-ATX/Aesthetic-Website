"use client";

import { useEffect, useState } from "react";
import { austinNow } from "@/components/austin";

/**
 * Today in Austin, as the browser sees it. The server's date is the first paint, but a page can be older than
 * that: it is rebuilt at most hourly, and only after someone has been handed the old copy, so the first visitor
 * of the day used to get yesterday's (audit, 2026-12-31). The browser corrects it on arrival, every minute, and
 * when a tab left open overnight comes back. `min` is minutes after midnight; the server always says 0.
 * ?now=2027-01-07T09:00 previews another moment.
 */
export function useAustin(server: string) {
  const [now, setNow] = useState({ iso: server, min: 0 });
  useEffect(() => {
    const read = () => {
      const n = austinNow();
      setNow((was) => (was.iso === n.iso && was.min === n.min ? was : { iso: n.iso, min: n.min }));
    };
    read();
    const t = setInterval(read, 60_000);
    document.addEventListener("visibilitychange", read);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", read); };
  }, []);
  return now;
}

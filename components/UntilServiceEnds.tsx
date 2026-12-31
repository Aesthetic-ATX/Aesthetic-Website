"use client";

import { useEffect, useState, type ReactNode } from "react";
import { austinNow } from "@/components/austin";
import { site } from "@/data/site";

const [h, m] = site.serviceHours.closes.split(":").map(Number);
const CLOSES = h * 60 + m;

/** Takes its children down when the service on `date` ends (12:30pm in Austin), so an invitation to this
 *  Sunday doesn't stand all afternoon. The server only knows the date. ?now=2027-01-03T12:30 previews it. */
export function UntilServiceEnds({ date, children }: { date: string; children: ReactNode }) {
  const [over, setOver] = useState(false);
  useEffect(() => {
    const read = () => {
      const n = austinNow();
      setOver(n.iso > date || (n.iso === date && n.min >= CLOSES));
    };
    read();
    const t = setInterval(read, 60_000);
    return () => clearInterval(t);
  }, [date]);
  return over ? null : children;
}

"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { useAustin } from "@/components/useAustin";
import { addDays, fasting } from "@/data/holidays";

/** Which devotional /fasting opens on: today's during the week, day 1 before and after it. */
export const devotionalFor = (iso: string) => {
  const i = fasting.plan.findIndex((_, k) => addDays(fasting.from, k) === iso);
  return i < 0 ? 1 : i + 1;
};

/** The server's page, unless the day has turned since it was built: then the right day is fetched and swapped in. */
export function TodaysDevotional({ server, children }: { server: string; children: ReactNode }) {
  const n = devotionalFor(useAustin(server).iso), built = devotionalFor(server);
  const [Day, setDay] = useState<ComponentType<{ n: number }> | null>(null);
  useEffect(() => {
    if (n !== built) import("@/components/FastingDay").then((m) => setDay(() => m.FastingDay)).catch(() => {});
  }, [n, built]);
  return n !== built && Day ? <Day n={n} /> : children;
}

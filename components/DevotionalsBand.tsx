"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAustin } from "@/components/useAustin";
import { fasting, inRange } from "@/data/holidays";

/**
 * Under the nav on every page, January 3 to 10 (fasting.bandFrom): below the holiday notice on Sunday the 3rd, when John
 * shows it at church, then alone in its place (user's call, 2026-12-30). John's request: a really noticeable button that opens the devotionals. Citron from the
 * poster, medium type, the site's violet button. Not shown on /fasting itself, where the button would lead nowhere new.
 */
export function DevotionalsBand({ server }: { server: string }) {
  const { iso } = useAustin(server), path = usePathname();
  if (!inRange(iso, fasting.bandFrom, fasting.to) || path.startsWith("/fasting")) return null;
  return (
    <aside className="dv-band" aria-label={fasting.name}>
      <p><b>{fasting.name}</b><span>January 4 to 10</span></p>
      <Link className="btn btn-v" href="/fasting">See the 7 devotionals</Link>
    </aside>
  );
}
